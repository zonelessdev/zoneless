/**
 * Where each operation of the spec sits in an SDK: which service it belongs
 * to and what its method is called. The layout follows Stripe's SDKs, so
 * every SDK generator and the docs' code examples agree on it.
 *
 * Names here are snake_case, as in Stripe's Python SDK. A generator for
 * another language converts them.
 */

interface SchemaLike {
  $ref?: string;
  enum?: unknown[];
  properties?: Record<string, SchemaLike>;
  items?: SchemaLike;
}

interface OperationLike {
  description?: string;
  tags?: string[];
  'x-zoneless-extension'?: boolean;
  /** The operation's page in the docs. */
  'x-zoneless-docs-url'?: string;
  /** The path of the same endpoint that the SDKs call. */
  'x-zoneless-alternative-to'?: string;
  responses: Record<
    string,
    { content?: Record<string, { schema: SchemaLike }> }
  >;
}

interface SpecLike<TOperation extends OperationLike> {
  paths: Record<string, Record<string, TOperation>>;
  components: { schemas: Record<string, SchemaLike> };
}

export interface SdkMethod<TOperation> {
  /** `create`, `retrieve`, `finalize_invoice` and so on. */
  name: string;
  httpMethod: string;
  path: string;
  /** The `{placeholders}` of the path, in order. They are the method's first arguments. */
  pathParams: string[];
  operation: TOperation;
  /** The component schema the method returns, alone or in a list. */
  component: string;
  isList: boolean;
}

export interface SdkService<TOperation> {
  /** `persons` in `accounts.persons`. */
  attribute: string;
  /**
   * A `namespace` only groups other services, as `checkout` does. A `list`
   * holds the one method that lists the items below a resource. Every other
   * service is a `resource`.
   */
  kind: 'resource' | 'namespace' | 'list';
  parent?: SdkService<TOperation>;
  /** The component schema of the resource the service is for, if it has one. */
  component?: string;
  methods: SdkMethod<TOperation>[];
  children: SdkService<TOperation>[];
}

/** Methods that Stripe's SDKs do not name after the last part of the path. */
const METHOD_NAMES: Record<string, string> = {
  'get /v1/accounts/me': 'retrieve_current',
  'get /v1/balance': 'retrieve',
  'post /v1/invoices/{invoice}/finalize': 'finalize_invoice',
  'post /v1/invoices/{invoice}/void': 'void_invoice',
  'delete /v1/subscriptions/{subscription_exposed_id}': 'cancel',
};

const JSON_CONTENT = 'application/json';

/** `Top-ups` is the `topups` service, as it is in Stripe's SDKs. */
function ServiceAttribute(tag: string): string {
  return tag.toLowerCase().replace(/-/g, '').replace(/\s/g, '_');
}

/** Whether two segments of a path are the same, whatever a placeholder is called. */
const IsSameSegment = (one: string, other = ''): boolean =>
  one === other || (one.startsWith('{') && other.startsWith('{'));

/**
 * The path of a tag's collection: `/v1/accounts/{account}/persons`. Stripe
 * does not always call the resource above it by one name: a transfer is the
 * `{id}` of its reversals, and the `{transfer}` of one of them.
 */
function CollectionPath(paths: string[]): string {
  const [first, ...others] = paths.map((path) => path.split('/'));
  const shared = first.filter((segment, index) =>
    others.every((other) => IsSameSegment(segment, other[index]))
  );
  const length = first.findIndex((segment, index) => shared[index] !== segment);
  return first
    .slice(0, length < 0 ? first.length : length)
    .join('/')
    .replace(/\/\{\w+\}$/, '');
}

/**
 * `create`, `retrieve`, `update`, `list` and `delete`, or the action's own
 * name. `rest` is what follows the service's collection in the path.
 */
function MethodName(httpMethod: string, path: string, rest: string[]): string {
  const override = METHOD_NAMES[`${httpMethod} ${path}`];
  if (override) {
    return override;
  }
  const action = rest.filter((segment) => !segment.startsWith('{'));
  if (action.length > 0) {
    return action.join('_').replace(/-/g, '_');
  }
  const names: Record<string, string> =
    rest.length > 0
      ? { get: 'retrieve', post: 'update', delete: 'delete' }
      : { get: 'list', post: 'create' };
  return names[httpMethod];
}

/**
 * The tree of services below an SDK's client, with every service in the
 * order it was placed. Each tag is a service. Where it sits follows its path:
 *
 * - `/v1/customers` is `customers`
 * - `/v1/checkout/sessions` is `checkout.sessions`
 * - `/v1/accounts/{account}/persons` is `accounts.persons`
 * - a list below an item, `/v1/payment_links/{payment_link}/line_items`, is
 *   a service of its own with one method: `payment_links.line_items.list`
 *
 * A Zoneless extension is a method of the service its path belongs to:
 * `/v1/payouts/build` is `payouts.build`.
 */
export function BuildSdkServices<TOperation extends OperationLike>(
  spec: SpecLike<TOperation>
): { roots: SdkService<TOperation>[]; all: SdkService<TOperation>[] } {
  type Service = SdkService<TOperation>;
  type Endpoint = { httpMethod: string; path: string; operation: TOperation };

  const schemas = spec.components.schemas;
  const RefName = (schema: SchemaLike): string | undefined =>
    schema.$ref?.replace('#/components/schemas/', '');
  const Resolve = (schema: SchemaLike): SchemaLike =>
    schemas[RefName(schema) ?? ''] ?? schema;
  const ObjectName = (schema: SchemaLike): unknown =>
    Resolve(schema).properties?.['object']?.enum?.[0];

  const ResponseType = (
    operation: TOperation
  ): { component: string; isList: boolean } => {
    const success = Object.entries(operation.responses).find(
      ([code]) => code !== 'default'
    );
    const schema = success?.[1].content?.[JSON_CONTENT].schema ?? {};
    const items = schema.properties?.['data']?.items;
    const item = items ?? schema;
    // A deleted object is returned as its resource, with `deleted` set.
    const resource = Object.entries(schemas).find(
      ([, candidate]) =>
        ObjectName(candidate) === ObjectName(item) &&
        !candidate.properties?.['deleted']
    )?.[0];
    const component = Resolve(item).properties?.['deleted']
      ? resource
      : RefName(item);
    if (!component) {
      throw new Error(`No response type: ${operation.description}`);
    }
    return { component, isList: Boolean(items) };
  };

  const roots: Service[] = [];
  const all: Service[] = [];
  const collections = new Map<string, Service>();
  const byTag = new Map<string, Endpoint[]>();

  for (const [path, operations] of Object.entries(spec.paths)) {
    for (const [httpMethod, operation] of Object.entries(operations)) {
      // An SDK has one method for an endpoint, whatever paths it answers at.
      if (operation['x-zoneless-alternative-to']) {
        continue;
      }
      const tag = operation.tags?.[0] ?? '';
      byTag.set(tag, [
        ...(byTag.get(tag) ?? []),
        { httpMethod, path, operation },
      ]);
    }
  }

  const AddService = (
    attribute: string,
    kind: Service['kind'],
    parent?: Service,
    component?: string
  ): Service => {
    const service: Service = {
      attribute,
      kind,
      parent,
      component,
      methods: [],
      children: [],
    };
    (parent ? parent.children : roots).push(service);
    all.push(service);
    return service;
  };

  const AddMethod = (
    service: Service,
    endpoint: Endpoint,
    rest: string[]
  ): void => {
    service.methods.push({
      ...endpoint,
      ...ResponseType(endpoint.operation),
      name: MethodName(endpoint.httpMethod, endpoint.path, rest),
      pathParams: [...endpoint.path.matchAll(/\{(\w+)\}/g)].map(([, id]) => id),
    });
  };

  // Shorter paths first, so that a service is there before the ones below it.
  const tags = [...byTag]
    .map(([tag, endpoints]) => ({
      tag,
      endpoints,
      collection: CollectionPath(endpoints.map(({ path }) => path)),
    }))
    .sort(
      (a, b) =>
        a.collection.split('/').length - b.collection.split('/').length ||
        a.collection.localeCompare(b.collection)
    );

  for (const { tag, endpoints, collection } of tags) {
    const depth = collection.split('/').length;
    const Rest = ({ path }: Endpoint): string[] => path.split('/').slice(depth);
    const IsListBelowItem = (endpoint: Endpoint): boolean =>
      endpoint.httpMethod === 'get' &&
      Rest(endpoint).length === 2 &&
      Rest(endpoint)[0].startsWith('{');
    // The service is for the one resource its Stripe methods return.
    const components = new Set(
      endpoints
        .filter(
          (endpoint) =>
            !IsListBelowItem(endpoint) &&
            !endpoint.operation['x-zoneless-extension']
        )
        .map(({ operation }) => ResponseType(operation).component)
    );
    if (components.size > 1) {
      throw new Error(`${tag} returns ${[...components].join(' and ')}`);
    }
    const [component] = components;
    const [first, second, third, ...deeper] = collection.split('/').slice(2);
    let service: Service;

    if (!second) {
      service = AddService(
        ServiceAttribute(tag),
        'resource',
        undefined,
        component
      );
    } else if (!component) {
      throw new Error(`${tag} has no resource to be named after`);
    } else if (!third && !second.startsWith('{')) {
      const namespace =
        collections.get(`/v1/${first}`) ?? AddService(first, 'namespace');
      collections.set(`/v1/${first}`, namespace);
      service = AddService(second, 'resource', namespace, component);
    } else {
      const parent = collections.get(`/v1/${first}`);
      if (!parent || !third || deeper.length > 0) {
        throw new Error(`No place for the service at ${collection}`);
      }
      service = AddService(third, 'resource', parent, component);
    }
    collections.set(collection, service);

    for (const endpoint of endpoints) {
      const rest = Rest(endpoint);
      if (IsListBelowItem(endpoint)) {
        AddMethod(AddService(rest[1], 'list', service), endpoint, []);
      } else {
        AddMethod(service, endpoint, rest);
      }
    }
  }
  return { roots, all };
}
