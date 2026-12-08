import {
  HTTP_METHODS,
  type HttpMethod,
  type JsonSchema,
  type OpenApiDocument,
  type OpenApiOperation,
  type OpenApiParameter,
} from './OpenApi';

export interface FieldChange {
  path: string;
  differences: string[];
}

export interface ShapeDiff {
  stripeOnly: string[];
  /** Stripe-only fields for payment methods Zoneless does not offer, such as cards. */
  notApplicable: number;
  zonelessOnly: string[];
  /** Zoneless-only fields that are declared as extensions, so are expected. */
  extensions: string[];
  changed: FieldChange[];
}

export interface OperationDiff {
  method: HttpMethod;
  path: string;
  status: { stripe: string[]; zoneless: string[] };
  response: { stripe: string; zoneless: string };
  parameters: ShapeDiff;
  /** The parameters both take, each by its path, as in `items[].price`. */
  shared: string[];
}

export interface ParityReport {
  prefix: string;
  stripeVersion: string;
  encoding: { stripe: string[]; zoneless: string[] };
  operations: OperationDiff[];
  objects: { name: string; fields: ShapeDiff }[];
  /** Stripe endpoints Zoneless lacks, on resources Zoneless does have. */
  stripeOnly: string[];
  /** As `stripeOnly`, but for cards, bank accounts and sources. */
  notApplicable: string[];
  /** Stripe resources with no Zoneless endpoint at all, and how many endpoints each has. */
  missingResources: { resource: string; endpoints: number }[];
  zonelessOnly: string[];
  /** Zoneless-only endpoints that are declared as extensions. */
  extensions: string[];
  events: {
    stripeOnly: string[];
    zonelessOnly: string[];
    /** Zoneless-only events that are declared as extensions. */
    extensions: string[];
  };
}

/**
 * Zoneless settles in USDC from Solana wallets, so Stripe's card, bank and
 * legacy source surface is left out by design. These are counted separately
 * so they do not bury the gaps that matter.
 */
const NOT_APPLICABLE_ENDPOINT = /\/(cards|bank_accounts|sources)(\/|$)/;
const NOT_APPLICABLE_FIELD =
  /(^|[.\]])(card|card_present|cards|bank_account|bank_accounts|us_bank_account|default_card|default_bank_account|default_alipay_account)($|[.[])/;
/** Stripe has one option bag per payment method type under each of these. */
const PAYMENT_METHOD_BAG =
  /(^|\.)(payment_method_options|payment_method_data|payment_method_details)\.([a-z0-9_]+)/;
/** One account capability per payment method type, such as `klarna_payments`. */
const PAYMENT_METHOD_CAPABILITY =
  /(^|\.)capabilities\.[a-z0-9_]+_payments($|\.)/;
/** Lists of payment method types, where Zoneless only ever has `crypto`. */
const PAYMENT_METHOD_LIST =
  /(^|\.)((excluded_)?payment_method_types(\[\])?|payment_method_data\.type|payment_method_options\.crypto)$/;
/** Fields under those parents that are not specific to one payment method. */
const SHARED_PAYMENT_METHOD_FIELDS = [
  'allow_redisplay',
  'billing_details',
  'crypto',
  'metadata',
  'type',
];

function IsNotApplicableField(path: string): boolean {
  const bag = PAYMENT_METHOD_BAG.exec(path)?.[3];
  return (
    NOT_APPLICABLE_FIELD.test(path) ||
    PAYMENT_METHOD_CAPABILITY.test(path) ||
    PAYMENT_METHOD_LIST.test(path) ||
    (bag !== undefined && !SHARED_PAYMENT_METHOD_FIELDS.includes(bag))
  );
}

const PRIMITIVES = [
  'any',
  'array',
  'boolean',
  'enum',
  'map',
  'number',
  'object',
  'recursive',
  'string',
];

interface Field {
  types: string[];
  enumValues: string[];
  nullable: boolean;
  required: boolean;
  extension: boolean;
  /** Values of the enum that are declared as extensions. */
  extensionValues: string[];
}

/** One alternative of a schema, with `source` kept for identity checks. */
interface Variant {
  schema: JsonSchema;
  source: JsonSchema;
}

/** Requests are compared on what must be sent, responses on what can come back. */
type ShapeKind = 'request' | 'response';

function Deref(spec: OpenApiDocument, schema: JsonSchema): JsonSchema {
  let current = schema;
  while (current.$ref) {
    const name = current.$ref.replace('#/components/schemas/', '');
    current = spec.components.schemas[name];
    if (!current) {
      throw new Error(`Unresolved reference: ${schema.$ref}`);
    }
  }
  return current;
}

/**
 * The alternatives a schema allows, with every way of saying "or nothing"
 * (3.0 `nullable`, a 3.1 `null` type, Stripe's empty-string unset) folded
 * into one flag.
 */
function Variants(
  spec: OpenApiDocument,
  schema: JsonSchema
): { variants: Variant[]; nullable: boolean } {
  const resolved = Deref(spec, schema);
  const variants: Variant[] = [];
  let nullable = resolved.nullable === true;

  const alternatives = (resolved.anyOf ?? resolved['oneOf']) as
    | JsonSchema[]
    | undefined;
  if (alternatives) {
    for (const alternative of alternatives) {
      const nested = Variants(spec, alternative);
      variants.push(...nested.variants);
      nullable = nullable || nested.nullable;
    }
    return { variants, nullable };
  }

  const types = [resolved.type ?? []].flat();
  const values =
    resolved.enum ?? ('const' in resolved ? [resolved['const']] : undefined);
  const isUnsetMarker =
    values?.length === 1 && values[0] === '' && !resolved.nullable;
  if (types.includes('null') || isUnsetMarker) {
    nullable = true;
  }
  const type = types.find((candidate) => candidate !== 'null');
  if (!isUnsetMarker && (type || types.length === 0)) {
    variants.push({
      schema: { ...resolved, type, ...(values && { enum: values }) },
      source: resolved,
    });
  }
  return { variants, nullable };
}

/**
 * `customer` for an API resource, which is compared on its own and not
 * inline. A resource is anything whose `object` field has one fixed value.
 */
function ResourceName(schema: JsonSchema): string | undefined {
  const { object, deleted } = schema.properties ?? {};
  const name = object?.enum?.[0];
  if (typeof name !== 'string' || name === 'list') {
    return undefined;
  }
  return deleted ? `deleted_${name}` : name;
}

function Flatten(spec: OpenApiDocument, root: JsonSchema): Map<string, Field> {
  const fields = new Map<string, Field>();
  const walking = new Set<JsonSchema>();

  const Walk = (schema: JsonSchema, path: string, required: boolean) => {
    const { variants, nullable } = Variants(spec, schema);
    const types = new Set<string>();
    const enumValues = new Set<string>();

    for (const { schema: variant, source } of variants) {
      const resource = ResourceName(variant);
      if (resource && path !== '') {
        types.add(resource);
      } else if (walking.has(source)) {
        types.add('recursive');
      } else if (variant.enum) {
        types.add('enum');
        variant.enum
          .filter((value) => value !== '' && value !== null)
          .forEach((value) => enumValues.add(String(value)));
      } else if (variant.type === 'array') {
        types.add('array');
        Walk(variant.items ?? {}, `${path}[]`, false);
      } else if (variant.properties) {
        types.add('object');
        walking.add(source);
        for (const [name, child] of Object.entries(variant.properties)) {
          Walk(
            child,
            path ? `${path}.${name}` : name,
            variant.required?.includes(name) ?? false
          );
        }
        walking.delete(source);
      } else if (variant.type === 'object' || variant.additionalProperties) {
        types.add('map');
      } else {
        const type = typeof variant.type === 'string' ? variant.type : 'any';
        types.add(type === 'integer' ? 'number' : type);
      }
    }

    if (path !== '') {
      fields.set(path, {
        types: [...types].sort(),
        enumValues: [...enumValues].sort(),
        nullable,
        required,
        extension: schema['x-zoneless-extension'] === true,
        extensionValues: [
          ...new Set(
            [schema, ...variants.map(({ source }) => source)]
              .flatMap((each) => each['x-zoneless-extension-values'] ?? [])
              .map(String)
          ),
        ],
      });
    }
  };

  Walk(root, '', false);
  return fields;
}

function ParentPath(path: string): string {
  return path.endsWith('[]')
    ? path.slice(0, -2)
    : path.slice(0, Math.max(path.lastIndexOf('.'), 0));
}

function Preview(values: string[]): string {
  const shown = values.slice(0, 8).join(', ');
  return values.length > 8 ? `${shown} and ${values.length - 8} more` : shown;
}

function Differences(
  stripe: Field,
  zoneless: Field,
  kind: ShapeKind
): string[] {
  const differences: string[] = [];
  const stripeTypes = stripe.types.join(' | ');
  const zonelessTypes = zoneless.types.join(' | ');
  const expansions = stripe.types.filter(
    (type) => !zoneless.types.includes(type)
  );
  const isOnlyExpansion =
    expansions.length > 0 &&
    expansions.every((type) => !PRIMITIVES.includes(type)) &&
    zoneless.types.every((type) => stripe.types.includes(type));
  if (isOnlyExpansion) {
    differences.push(`cannot be expanded to ${expansions.join(' | ')}`);
  } else if (stripeTypes !== zonelessTypes) {
    differences.push(`type is ${zonelessTypes}, Stripe has ${stripeTypes}`);
  }
  const missingValues = stripe.enumValues.filter(
    (value) => !zoneless.enumValues.includes(value)
  );
  // A value declared as an extension is expected, and listed with the others.
  const extraValues = zoneless.enumValues.filter(
    (value) =>
      !stripe.enumValues.includes(value) &&
      !zoneless.extensionValues.includes(value)
  );
  if (missingValues.length > 0 && zoneless.enumValues.length > 0) {
    differences.push(`missing enum values: ${Preview(missingValues)}`);
  }
  if (extraValues.length > 0 && stripe.enumValues.length > 0) {
    differences.push(`extra enum values: ${Preview(extraValues)}`);
  }
  if (kind === 'request' && stripe.required !== zoneless.required) {
    differences.push(
      zoneless.required
        ? 'required, but optional in Stripe'
        : 'optional, but required in Stripe'
    );
  }
  if (kind === 'response') {
    if (zoneless.nullable && !stripe.nullable) {
      differences.push(
        stripe.required
          ? 'nullable, but never null in Stripe'
          : 'nullable, but left out rather than null in Stripe'
      );
    } else if (!zoneless.nullable && stripe.nullable) {
      differences.push('not nullable, but nullable in Stripe');
    } else if (!zoneless.required && stripe.required) {
      differences.push('optional, but always present in Stripe');
    }
  }
  return differences;
}

function DiffShapes(
  stripe: Map<string, Field>,
  zoneless: Map<string, Field>,
  kind: ShapeKind
): ShapeDiff {
  // A missing object is reported once, not once per field inside it.
  const IsTopmostMissing = (path: string) => {
    const parent = ParentPath(path);
    return parent === '' || (stripe.has(parent) && zoneless.has(parent));
  };
  const diff: ShapeDiff = {
    stripeOnly: [],
    notApplicable: 0,
    zonelessOnly: [],
    extensions: [],
    changed: [],
  };

  for (const [path, field] of stripe) {
    const other = zoneless.get(path);
    if (!other) {
      if (!IsTopmostMissing(path)) {
        continue;
      }
      if (IsNotApplicableField(path)) {
        diff.notApplicable++;
      } else {
        diff.stripeOnly.push(path);
      }
      continue;
    }
    diff.extensions.push(
      ...other.extensionValues
        .filter((value) => !field.enumValues.includes(value))
        .map((value) => `${path}: ${value}`)
    );
    const differences = Differences(field, other, kind);
    if (differences.length === 0) {
      continue;
    }
    if (IsNotApplicableField(path)) {
      diff.notApplicable++;
    } else {
      diff.changed.push({ path, differences });
    }
  }
  for (const [path, field] of zoneless) {
    if (stripe.has(path) || !IsTopmostMissing(path)) {
      continue;
    }
    if (IsNotApplicableField(path)) {
      diff.notApplicable++;
    } else {
      (field.extension ? diff.extensions : diff.zonelessOnly).push(path);
    }
  }
  return diff;
}

export function NormalizePath(path: string): string {
  return path.replace(/\{[^}]+\}/g, '{}');
}

export function OperationKeys(spec: OpenApiDocument, prefix: string) {
  const operations = new Map<
    string,
    { method: HttpMethod; path: string; operation: OpenApiOperation }
  >();
  for (const [path, methods] of Object.entries(spec.paths)) {
    if (path !== prefix && !path.startsWith(`${prefix}/`)) {
      continue;
    }
    for (const method of HTTP_METHODS) {
      const operation = methods[method];
      if (operation) {
        operations.set(`${method} ${NormalizePath(path)}`, {
          method,
          path,
          operation,
        });
      }
    }
  }
  return operations;
}

/** Query parameters and body fields as one object, since a request has only one of them. */
function ParameterSchema(operation: OpenApiOperation): JsonSchema {
  const body = Object.values(operation.requestBody?.content ?? {})[0]?.schema;
  const query = (operation.parameters ?? []).filter(
    (parameter): parameter is OpenApiParameter =>
      'in' in parameter && parameter.in === 'query'
  );
  return {
    type: 'object',
    properties: {
      ...Object.fromEntries(
        query.map((parameter) => [parameter.name, parameter.schema])
      ),
      ...body?.properties,
    },
    required: [
      ...query.filter((parameter) => parameter.required).map((p) => p.name),
      ...(body?.required ?? []),
    ],
  };
}

function SuccessStatuses(operation: OpenApiOperation): string[] {
  return Object.keys(operation.responses).filter((code) => code !== 'default');
}

/** The resources an operation can return, keyed by name; list items count too. */
function ResponseResources(
  spec: OpenApiDocument,
  operation: OpenApiOperation
): { label: string; resources: Map<string, JsonSchema> } {
  const resources = new Map<string, JsonSchema>();
  const labels: string[] = [];
  for (const code of SuccessStatuses(operation)) {
    const schema = Object.values(operation.responses[code].content ?? {})[0]
      ?.schema;
    if (!schema) {
      continue;
    }
    for (const { schema: variant } of Variants(spec, schema).variants) {
      const items = variant.properties?.['data']?.items;
      const isList = variant.properties?.['object']?.enum?.[0] === 'list';
      const targets =
        isList && items
          ? Variants(spec, items).variants.map((item) => item.schema)
          : [variant];
      for (const target of targets) {
        const name = ResourceName(target) ?? 'object';
        resources.set(name, target);
        labels.push(isList ? `list of ${name}` : name);
      }
    }
  }
  return { label: [...new Set(labels)].sort().join(' | '), resources };
}

/**
 * `customers` for `/v1/customers/{customer}/sources`, and `checkout/sessions`
 * for `/v1/checkout/sessions`, where `checkout` is only a namespace.
 */
function ResourceOf(path: string, prefix: string, namespaces: Set<string>) {
  const [first, second] = path.slice(prefix.length + 1).split('/');
  return namespaces.has(first) && second && !second.startsWith('{')
    ? `${first}/${second}`
    : first;
}

/** First path segments that never appear as an endpoint of their own. */
function Namespaces(specs: OpenApiDocument[], prefix: string): Set<string> {
  const paths = specs.flatMap((spec) => Object.keys(spec.paths));
  const firsts = new Set(
    paths
      .filter((path) => path.startsWith(`${prefix}/`))
      .map((path) => path.slice(prefix.length + 1).split('/')[0])
  );
  return new Set(
    [...firsts].filter((first) => !paths.includes(`${prefix}/${first}`))
  );
}

/** The event types an endpoint can subscribe to, or that the spec sends. */
function EventTypes(spec: OpenApiDocument): string[] {
  if (spec.webhooks) {
    return Object.keys(spec.webhooks);
  }
  const create = spec.paths['/v1/webhook_endpoints']?.post;
  const body = Object.values(create?.requestBody?.content ?? {})[0]?.schema;
  const values = body?.properties?.['enabled_events']?.items?.enum ?? [];
  return values.map(String).filter((value) => value !== '*');
}

export function CompareSpecs(
  zoneless: OpenApiDocument,
  stripe: OpenApiDocument,
  prefix: string
): ParityReport {
  const zonelessOperations = OperationKeys(zoneless, prefix);
  const stripeOperations = OperationKeys(stripe, prefix);
  const namespaces = Namespaces([zoneless, stripe], '/v1');
  const Resource = (path: string) => ResourceOf(path, '/v1', namespaces);
  const Label = (entry: { method: HttpMethod; path: string }) =>
    `${entry.method.toUpperCase()} ${entry.path}`;

  const zonelessResources = new Set(
    [...zonelessOperations.values()].map((entry) => Resource(entry.path))
  );
  const stripeOnly = [...stripeOperations]
    .filter(([key]) => !zonelessOperations.has(key))
    .map(([, entry]) => entry);
  const shared = stripeOnly.filter((entry) =>
    zonelessResources.has(Resource(entry.path))
  );
  const missing = new Map<string, number>();
  for (const entry of stripeOnly) {
    const resource = Resource(entry.path);
    if (!zonelessResources.has(resource)) {
      missing.set(resource, (missing.get(resource) ?? 0) + 1);
    }
  }
  const zonelessOnly = [...zonelessOperations]
    .filter(([key]) => !stripeOperations.has(key))
    .map(([, entry]) => entry);
  const zonelessEvents = EventTypes(zoneless);
  const stripeEvents = EventTypes(stripe);
  const IsExtensionEvent = (event: string): boolean =>
    zoneless.webhooks?.[event]?.post['x-zoneless-extension'] === true;
  // Stripe events are only a gap for resources Zoneless emits events about.
  const eventResources = new Set(
    zonelessEvents.map((event) => event.split('.')[0])
  );

  const report: ParityReport = {
    prefix,
    stripeVersion: stripe.info.version,
    encoding: { stripe: [], zoneless: [] },
    operations: [],
    objects: [],
    stripeOnly: shared
      .filter((entry) => !NOT_APPLICABLE_ENDPOINT.test(entry.path))
      .map(Label),
    notApplicable: shared
      .filter((entry) => NOT_APPLICABLE_ENDPOINT.test(entry.path))
      .map(Label),
    missingResources: [...missing]
      .map(([resource, endpoints]) => ({ resource, endpoints }))
      .sort((a, b) => a.resource.localeCompare(b.resource)),
    zonelessOnly: zonelessOnly
      .filter((entry) => !entry.operation['x-zoneless-extension'])
      .map(Label),
    extensions: zonelessOnly
      .filter((entry) => entry.operation['x-zoneless-extension'])
      .map(Label),
    events: {
      stripeOnly: stripeEvents.filter(
        (event) =>
          !zonelessEvents.includes(event) &&
          eventResources.has(event.split('.')[0])
      ),
      zonelessOnly: zonelessEvents.filter(
        (event) => !stripeEvents.includes(event) && !IsExtensionEvent(event)
      ),
      extensions: zonelessEvents.filter(
        (event) => !stripeEvents.includes(event) && IsExtensionEvent(event)
      ),
    },
  };
  const objectPairs = new Map<string, [JsonSchema, JsonSchema]>();
  const encodings = { stripe: new Set<string>(), zoneless: new Set<string>() };

  for (const [key, entry] of zonelessOperations) {
    const match = stripeOperations.get(key);
    if (!match) {
      continue;
    }
    const zonelessResponse = ResponseResources(zoneless, entry.operation);
    const stripeResponse = ResponseResources(stripe, match.operation);
    for (const [name, schema] of zonelessResponse.resources) {
      const stripeSchema = stripeResponse.resources.get(name);
      if (stripeSchema) {
        objectPairs.set(name, [stripeSchema, schema]);
      }
    }
    Object.keys(entry.operation.requestBody?.content ?? {}).forEach((type) =>
      encodings.zoneless.add(type)
    );
    Object.keys(match.operation.requestBody?.content ?? {}).forEach((type) =>
      encodings.stripe.add(type)
    );

    const stripeParameters = Flatten(stripe, ParameterSchema(match.operation));
    const parameters = Flatten(zoneless, ParameterSchema(entry.operation));
    report.operations.push({
      method: entry.method,
      path: entry.path,
      status: {
        stripe: SuccessStatuses(match.operation),
        zoneless: SuccessStatuses(entry.operation),
      },
      response: {
        stripe: stripeResponse.label,
        zoneless: zonelessResponse.label,
      },
      parameters: DiffShapes(stripeParameters, parameters, 'request'),
      shared: [...stripeParameters.keys()].filter((path) =>
        parameters.has(path)
      ),
    });
  }

  report.encoding = {
    stripe: [...encodings.stripe],
    zoneless: [...encodings.zoneless],
  };
  report.objects = [...objectPairs]
    .map(([name, [stripeSchema, schema]]) => ({
      name,
      fields: DiffShapes(
        Flatten(stripe, stripeSchema),
        Flatten(zoneless, schema),
        'response'
      ),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return report;
}

const Code = (text: string) => `\`${text}\``;

function Bullets(title: string, items: string[]): string[] {
  return items.length === 0
    ? []
    : [`**${title} (${items.length})**`, '', ...items.map((i) => `- ${i}`), ''];
}

function IsEmpty(diff: ShapeDiff): boolean {
  return (
    diff.stripeOnly.length +
      diff.zonelessOnly.length +
      diff.extensions.length +
      diff.changed.length +
      diff.notApplicable ===
    0
  );
}

function FormatShape(diff: ShapeDiff, noun: string): string[] {
  return [
    ...Bullets(`${noun} only in Stripe`, diff.stripeOnly.map(Code)),
    ...Bullets(`${noun} only in Zoneless`, diff.zonelessOnly.map(Code)),
    ...Bullets(`Declared Zoneless extensions`, diff.extensions.map(Code)),
    ...Bullets(
      `${noun} that differ`,
      diff.changed.map(
        (change) => `${Code(change.path)}: ${change.differences.join('; ')}`
      )
    ),
    ...(diff.notApplicable > 0
      ? [
          `Also ${
            diff.notApplicable
          } differences in ${noun.toLowerCase()} specific to a payment method, such as cards or bank accounts.`,
          '',
        ]
      : []),
  ];
}

export function FormatReport(report: ParityReport): string {
  const differing = report.operations.filter(
    (operation) =>
      !IsEmpty(operation.parameters) ||
      operation.status.stripe.join() !== operation.status.zoneless.join() ||
      operation.response.stripe !== operation.response.zoneless
  );
  const lines = [
    `# Stripe parity: ${report.prefix}`,
    '',
    `Compared with Stripe API version ${report.stripeVersion}.`,
    '',
    '## Summary',
    '',
    `- ${report.operations.length} endpoints match a Stripe endpoint; ${differing.length} of them differ in parameters, status code or response.`,
    `- ${report.stripeOnly.length} Stripe endpoints are missing on resources Zoneless has.`,
    `- ${report.notApplicable.length} more are for cards, bank accounts and sources.`,
    `- ${report.missingResources.length} Stripe resources have no Zoneless endpoint at all.`,
    `- ${report.extensions.length} Zoneless endpoints are declared extensions; ${report.zonelessOnly.length} others have no Stripe equivalent.`,
    `- ${report.events.stripeOnly.length} Stripe events are missing for resources Zoneless emits events about.`,
    '',
  ];

  const { stripe, zoneless } = report.encoding;
  if (stripe.join() !== zoneless.join()) {
    lines.push(
      `Request bodies are ${zoneless.join(', ')} in Zoneless and ${stripe.join(
        ', '
      )} in Stripe.`,
      ''
    );
  }

  lines.push(
    '## Endpoints',
    '',
    ...Bullets('Only in Stripe', report.stripeOnly.map(Code)),
    ...Bullets('Only in Zoneless', report.zonelessOnly.map(Code)),
    ...Bullets('Declared Zoneless extensions', report.extensions.map(Code)),
    ...Bullets(
      'Only in Stripe, for cards, bank accounts and sources',
      report.notApplicable.map(Code)
    ),
    '## Requests',
    ''
  );
  for (const operation of differing) {
    lines.push(`### ${operation.method.toUpperCase()} ${operation.path}`, '');
    const { status, response } = operation;
    if (status.stripe.join() !== status.zoneless.join()) {
      lines.push(
        `Returns status ${status.zoneless.join(
          ', '
        )}; Stripe returns ${status.stripe.join(', ')}.`,
        ''
      );
    }
    if (response.stripe !== response.zoneless) {
      lines.push(
        `Returns ${response.zoneless}; Stripe returns ${response.stripe}.`,
        ''
      );
    }
    lines.push(...FormatShape(operation.parameters, 'Parameters'));
  }

  lines.push('## Objects', '');
  for (const object of report.objects) {
    lines.push(
      `### ${object.name}`,
      '',
      ...(IsEmpty(object.fields)
        ? ['No differences.', '']
        : FormatShape(object.fields, 'Fields'))
    );
  }

  lines.push(
    '## Events',
    '',
    ...Bullets('Only in Stripe', report.events.stripeOnly.map(Code)),
    ...Bullets('Only in Zoneless', report.events.zonelessOnly.map(Code)),
    ...Bullets(
      'Declared Zoneless extensions',
      report.events.extensions.map(Code)
    ),
    '## Stripe resources with no Zoneless endpoint',
    '',
    ...report.missingResources.map(
      ({ resource, endpoints }) => `- ${Code(resource)} (${endpoints})`
    ),
    ''
  );
  return `${lines.join('\n').trimEnd()}\n`;
}
