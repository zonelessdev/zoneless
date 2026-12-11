/**
 * Generates the PHP SDK's services and resource classes from the OpenAPI spec.
 *
 * The library has the shape of Stripe's PHP SDK: `$client->customers->all()`,
 * `\Zoneless\Customer`, an array of parameters and an array of options. Where
 * a method sits and what it is called comes from the service tree every SDK
 * generator shares.
 *
 * Run it with `npx nx run php-sdk:generate`. With `--check` it writes nothing
 * and fails if a generated file is out of date.
 */

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import {
  BuildSdkServices,
  Camel,
  LowerCamel,
  PhpCall,
  PhpError,
  Singular,
  type SdkErrorRules,
  type SdkMethod,
  type SdkService,
} from '@zoneless/openapi';

interface Schema {
  $ref?: string;
  type?: string | string[];
  description?: string;
  enum?: unknown[];
  const?: unknown;
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  anyOf?: Schema[];
  additionalProperties?: boolean | Schema;
}

interface Parameter {
  name: string;
  in: string;
  required: boolean;
  description?: string;
  style?: string;
  schema: Schema;
}

interface Operation {
  description: string;
  /** The operation's page in the docs. */
  'x-zoneless-docs-url': string;
  tags: string[];
  'x-zoneless-extension'?: boolean;
  parameters?: Parameter[];
  requestBody?: { content: Record<string, { schema: Schema }> };
  responses: Record<string, { content?: Record<string, { schema: Schema }> }>;
}

interface Spec {
  'x-zoneless-errors': SdkErrorRules;
  paths: Record<string, Record<string, Operation>>;
  components: { schemas: Record<string, Schema> };
}

type Service = SdkService<Operation>;
type Method = SdkMethod<Operation>;

/** A PHP class: `Checkout` and `Session` for `\Zoneless\Checkout\Session`. */
interface PhpClass {
  namespace: string;
  name: string;
}

/** One service class, with the methods of the services placed on it. */
interface Group {
  service: Service;
  namespace: string;
  methods: { service: Service; method: Method }[];
}

type Resources = Map<string, PhpClass>;

const ROOT = join(__dirname, '../../..');
const LIB = join(ROOT, 'sdks/php/lib');
const HEADER =
  '<?php\n\n// File generated from the OpenAPI spec. Do not edit.\n';
const JSON_CONTENT = 'application/json';
const LINE_WIDTH = 80;

/** The classes Stripe's SDK names otherwise than the spec names the component. */
const CLASS_NAMES: Record<string, string> = {
  CheckoutSessionLineItem: 'LineItem',
  TopUp: 'Topup',
};

/**
 * The lists below a resource whose ID Stripe's SDK calls `$parentId`. For the
 * others it is `$id`, as for a method of the resource itself.
 */
const PARENT_ID_LISTS = ['amount_details_line_items'];

const PRIMITIVES: Record<string, string> = {
  string: 'string',
  integer: 'int',
  number: 'float',
  boolean: 'bool',
};

const spec: Spec = JSON.parse(
  readFileSync(join(ROOT, 'libs/openapi/openapi.json'), 'utf8')
);

function RefName(schema: Schema): string | undefined {
  return schema.$ref?.replace('#/components/schemas/', '');
}

function Resolve(schema: Schema): Schema {
  const name = RefName(schema);
  return name ? spec.components.schemas[name] : schema;
}

/** `customer` for a schema whose `object` field has that one fixed value. */
function ObjectName(schema: Schema): string | undefined {
  const value = Resolve(schema).properties?.['object']?.enum?.[0];
  return typeof value === 'string' ? value : undefined;
}

/** Splits a schema into its non-null alternatives and whether null is allowed. */
function Alternatives(schema: Schema): {
  options: Schema[];
  nullable: boolean;
} {
  const options = (schema.anyOf ?? [schema]).flatMap((option) => {
    const types = [option.type ?? []].flat();
    return types.length > 1
      ? types.map((type) => ({ ...option, type }))
      : [option];
  });
  return {
    options: options.filter((option) => option.type !== 'null'),
    nullable: options.some((option) => option.type === 'null'),
  };
}

/** `null|int|string` for the types of a value's alternatives. */
function Union(types: string[], nullable: boolean): string {
  const unique = [...new Set(types)].sort();
  return [...(nullable ? ['null'] : []), ...unique].join('|');
}

/** `(int|string)[]`: a union needs brackets before it can be a list's item. */
function ListOf(item: string): string {
  return item.includes('|') ? `(${item})[]` : `${item}[]`;
}

/** Wraps a description into the lines of a docblock. */
function DocLines(text: string | undefined, indent: string): string[] {
  const width = LINE_WIDTH - indent.length - 3;
  return (text ?? '')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .flatMap((paragraph, index) => {
      const lines: string[] = [];
      for (const word of paragraph.split(' ')) {
        const last = lines[lines.length - 1];
        if (last !== undefined && `${last} ${word}`.length <= width) {
          lines[lines.length - 1] = `${last} ${word}`;
        } else {
          lines.push(word);
        }
      }
      return [...(index > 0 ? [''] : []), ...lines];
    })
    .map((line) => `${indent} *${line ? ` ${line}` : ''}`);
}

// ─────────────────────────────────────────────────────────────────────────────
// Parameters
// ─────────────────────────────────────────────────────────────────────────────

/** Query parameters and body fields as one object schema. */
function ParamsSchema(operation: Operation): Schema {
  const body = operation.requestBody?.content[JSON_CONTENT].schema;
  const query = (operation.parameters ?? []).filter(
    (parameter) => parameter.in === 'query'
  );
  return {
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

/** The type of a method's parameters: plain `array` when it takes none. */
function ParamsType(operation: Operation): string {
  const schema = ParamsSchema(operation);
  return Object.keys(schema.properties ?? {}).length > 0
    ? Shape(schema)
    : 'array';
}

/** `array{email?: string, name: string}` for the fields of an object. */
function Shape(schema: Schema): string {
  const required = schema.required ?? [];
  const fields = Object.entries(schema.properties ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([key, property]) =>
        `${key}${required.includes(key) ? '' : '?'}: ${ParamType(property)}`
    );
  return `array{${fields.join(', ')}}`;
}

/** The PHPDoc type of a parameter. */
function ParamType(schema: Schema): string {
  const { options, nullable } = Alternatives(schema);
  const types = options.map((option) => {
    if (option.type === 'array') {
      return ListOf(ParamType(option.items ?? {}));
    }
    if (option.properties && Object.keys(option.properties).length > 0) {
      return Shape(option);
    }
    if (typeof option.additionalProperties === 'object') {
      return `array<string, ${ParamType(option.additionalProperties)}>`;
    }
    return (
      PRIMITIVES[String(option.type)] ??
      (option.type === 'object' ? 'array<string, mixed>' : 'mixed')
    );
  });
  return Union(types, nullable);
}

// ─────────────────────────────────────────────────────────────────────────────
// Resources
// ─────────────────────────────────────────────────────────────────────────────

/** `\Zoneless\Checkout\Session` */
function FullName({ namespace, name }: PhpClass, root = 'Zoneless'): string {
  return ['', root, ...(namespace ? [namespace] : []), name].join('\\');
}

/** `Checkout/Session.php` */
function FileOf({ namespace, name }: PhpClass): string {
  return `${namespace ? `${namespace}/` : ''}${name}.php`;
}

/**
 * The class of a component a service returns. One returned below a namespace
 * and named for it sits in that namespace: `CheckoutSession` is
 * `Checkout\Session`.
 */
function ResourceClass(component: string, namespace: string): PhpClass {
  if (CLASS_NAMES[component]) {
    return { namespace: '', name: CLASS_NAMES[component] };
  }
  return namespace && component.startsWith(namespace)
    ? { namespace, name: component.slice(namespace.length) }
    : { namespace: '', name: component };
}

/** The components that get a class: the ones a method returns that say what object they are. */
function BuildResources(groups: Group[]): Resources {
  const resources: Resources = new Map();
  for (const group of groups) {
    for (const { method } of group.methods) {
      const { component } = method;
      if (
        ObjectName(spec.components.schemas[component]) &&
        !resources.has(component)
      ) {
        resources.set(component, ResourceClass(component, group.namespace));
      }
    }
  }
  const names = [...resources.keys()].map((component) =>
    ObjectName(spec.components.schemas[component])
  );
  const repeated = names.find((name, index) => names.indexOf(name) !== index);
  if (repeated) {
    throw new Error(`Two resources are the object ${repeated}`);
  }
  return new Map([...resources].sort(([a], [b]) => a.localeCompare(b)));
}

/** The PHPDoc type of a field of a resource. */
function PropertyType(schema: Schema, resources: Resources): string {
  const { options, nullable } = Alternatives(schema);
  const types = options.map((option) => {
    const resource = resources.get(RefName(option) ?? '');
    if (resource) {
      return FullName(resource);
    }
    const resolved = Resolve(option);
    if (resolved.type === 'array') {
      return ListOf(PropertyType(resolved.items ?? {}, resources));
    }
    return PRIMITIVES[String(resolved.type)] ?? '\\Zoneless\\ZonelessObject';
  });
  return Union(types, nullable);
}

function ResourceFile(component: string, resources: Resources): string {
  const schema = spec.components.schemas[component];
  const { namespace, name } = resources.get(component) as PhpClass;
  const properties = Object.entries(schema.properties ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([field, property]) => {
      const description = (Resolve(property).description ?? '')
        .split(/\n\s*\n/)[0]
        .replace(/\s+/g, ' ')
        .trim();
      const type = PropertyType(property, resources);
      return ` * @property ${type} $${field}${
        description ? ` ${description}` : ''
      }`;
    });
  return [
    HEADER,
    `namespace Zoneless${namespace ? `\\${namespace}` : ''};`,
    '',
    '/**',
    ...DocLines(schema.description, ''),
    ...(schema.description ? [' *'] : []),
    ...properties,
    ' */',
    `class ${name} extends ${namespace ? '\\Zoneless\\' : ''}ApiResource`,
    '{',
    `    public const OBJECT_NAME = '${ObjectName(schema)}';`,
    '}',
    '',
  ].join('\n');
}

function ObjectTypesFile(resources: Resources): string {
  const classes = [
    ['list', '\\Zoneless\\Collection'],
    ...[...resources].map(([component, resource]) => [
      ObjectName(spec.components.schemas[component]),
      FullName(resource),
    ]),
  ].sort(([a], [b]) => String(a).localeCompare(String(b)));
  return [
    HEADER,
    'namespace Zoneless\\Util;',
    '',
    'class ObjectTypes',
    '{',
    "    /** The class for each value of an object's `object` field. */",
    '    public const MAPPING = [',
    ...classes.map(
      ([name, className]) => `        '${name}' => ${className}::class,`
    ),
    '    ];',
    '}',
    '',
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Services
// ─────────────────────────────────────────────────────────────────────────────

/**
 * One group for each service class. A service below a resource has no class
 * of its own: its methods are on the class of that resource, as
 * `accounts->createPerson` is.
 */
function BuildGroups(): Group[] {
  const groups = new Map<Service, Group>();
  for (const service of BuildSdkServices(spec).all) {
    if (service.kind === 'namespace') {
      continue;
    }
    const parent = service.parent && groups.get(service.parent);
    const group = parent ?? {
      service,
      namespace: service.parent ? Camel(service.parent.attribute) : '',
      methods: [],
    };
    groups.set(parent ? group.service : service, group);
    group.methods.push(
      ...service.methods.map((method) => ({ service, method }))
    );
  }
  return [...groups.values()];
}

function ServiceClass({ service, namespace }: Group): PhpClass {
  return { namespace, name: `${Camel(Singular(service.attribute))}Service` };
}

/** `Checkout` and `CheckoutServiceFactory` for the services below `checkout`. */
function FactoryClass(namespace: string): PhpClass {
  return { namespace, name: `${namespace}ServiceFactory` };
}

/** `create` in `customers->create`. */
function MethodName(service: Service, method: Method): string {
  return PhpCall(service, method).split('->').pop() as string;
}

/** `customers` in `$client->customers`, or `sessions` in `$client->checkout->sessions`. */
function PropertyName({ service }: Group): string {
  return LowerCamel(service.attribute);
}

/** The IDs a method takes, as Stripe's SDK names them. */
function Ids(group: Group, service: Service, method: Method): string[] {
  const count = method.pathParams.length;
  if (count > 2 || (count === 2 && service === group.service)) {
    throw new Error(`No names for the IDs of ${method.path}`);
  }
  if (count === 0) {
    return [];
  }
  if (count === 2) {
    return ['$parentId', '$id'];
  }
  const isBelow =
    service !== group.service &&
    (service.kind === 'resource' ||
      PARENT_ID_LISTS.includes(service.attribute));
  return [isBelow ? '$parentId' : '$id'];
}

function RequestCall(method: Method, ids: string[]): string {
  const path = `'${method.path.replace(/\{\w+\}/g, '%s')}'`;
  const args = [
    `'${method.httpMethod}'`,
    ids.length > 0 ? `$this->buildPath(${[path, ...ids].join(', ')})` : path,
    '$params',
    '$opts',
  ];
  return `return $this->${
    method.isList ? 'requestCollection' : 'request'
  }(${args.join(', ')});`;
}

function MethodSource(
  group: Group,
  service: Service,
  method: Method,
  resources: Resources
): string {
  const ids = Ids(group, service, method);
  const resource = resources.get(method.component);
  const returned = resource ? FullName(resource) : '\\Zoneless\\ZonelessObject';
  // As in Stripe's SDK, `retrieve()` with no ID retrieves the current one.
  const current =
    service === group.service && method.name === 'retrieve'
      ? service.methods.find((each) => each.name === 'retrieve_current')
      : undefined;
  return [
    '    /**',
    ...DocLines(method.operation.description, '    '),
    ...(current
      ? [
          '     *',
          `     * Without an ID, it does what \`${MethodName(
            service,
            current
          )}\` does.`,
        ]
      : []),
    '     *',
    `     * @see ${method.operation['x-zoneless-docs-url']}`,
    '     *',
    ...ids.map((id) => `     * @param ${current ? 'null|' : ''}string ${id}`),
    `     * @param null|${ParamsType(method.operation)} $params`,
    '     * @param null|RequestOptionsArray|\\Zoneless\\Util\\RequestOptions $opts',
    '     *',
    `     * @return ${
      method.isList ? `\\Zoneless\\Collection<${returned}>` : returned
    }`,
    '     *',
    '     * @throws \\Zoneless\\Exception\\ApiErrorException if the request fails',
    '     */',
    `    public function ${MethodName(service, method)}(${[
      ...ids.map((id) => (current ? `${id} = null` : id)),
      '$params = null',
      '$opts = null',
    ].join(', ')})`,
    '    {',
    ...(current
      ? [
          '        if (null === $id) {',
          `            ${RequestCall(current, [])}`,
          '        }',
          '',
        ]
      : []),
    `        ${RequestCall(method, ids)}`,
    '    }',
  ].join('\n');
}

function ServiceFile(group: Group, resources: Resources): string {
  const { namespace, name } = ServiceClass(group);
  const methods = group.methods
    .map(({ service, method }) => ({
      name: MethodName(service, method),
      source: MethodSource(group, service, method, resources),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return [
    HEADER,
    `namespace Zoneless\\Service${namespace ? `\\${namespace}` : ''};`,
    '',
    '/**',
    ' * @phpstan-import-type RequestOptionsArray from \\Zoneless\\Util\\RequestOptions',
    ' *',
    ' * @psalm-import-type RequestOptionsArray from \\Zoneless\\Util\\RequestOptions',
    ' */',
    `class ${name} extends ${
      namespace ? '\\Zoneless\\Service\\' : ''
    }AbstractService`,
    '{',
    // What a service has beyond its endpoints is written by hand, in a trait.
    ...(existsSync(join(LIB, 'Service', namespace, `${name}Trait.php`))
      ? [`    use ${name}Trait;`, '']
      : []),
    methods.map(({ source }) => source).join('\n\n'),
    '}',
    '',
  ].join('\n');
}

/** A property of the client or of a namespace, and the class it gives out. */
type Entry = [property: string, className: PhpClass];

/** A factory: the class that gives out the services of the client, or of a namespace. */
function FactoryFile(
  factory: PhpClass,
  description: string,
  entries: Entry[]
): string {
  const Relative = (target: PhpClass): string =>
    target.namespace === factory.namespace
      ? target.name
      : FullName(target, 'Zoneless\\Service').replace(
          '\\Zoneless\\Service\\',
          ''
        );
  return [
    HEADER,
    `namespace Zoneless\\Service${
      factory.namespace ? `\\${factory.namespace}` : ''
    };`,
    '',
    '/**',
    ` * ${description}`,
    ' *',
    ...entries.map(
      ([property, target]) => ` * @property ${Relative(target)} $${property}`
    ),
    ' */',
    `class ${factory.name} extends ${
      factory.namespace ? '\\Zoneless\\Service\\' : ''
    }AbstractServiceFactory`,
    '{',
    '    private const CLASS_MAP = [',
    ...entries.map(
      ([property, target]) =>
        `        '${property}' => ${Relative(target)}::class,`
    ),
    '    ];',
    '',
    '    protected function getServiceClass($name)',
    '    {',
    '        return self::CLASS_MAP[$name] ?? null;',
    '    }',
    '}',
    '',
  ].join('\n');
}

function ClientFile(entries: Entry[]): string {
  return [
    HEADER,
    'namespace Zoneless;',
    '',
    '/**',
    ' * The client of the Zoneless API. Each of its properties is a service:',
    ' * `$client->customers->create([...])`.',
    ' *',
    ...entries.map(
      ([property, target]) =>
        ` * @property ${FullName(target, 'Zoneless\\Service')} $${property}`
    ),
    ' */',
    'class ZonelessClient extends BaseZonelessClient',
    '{',
    '    /** @var null|Service\\CoreServiceFactory */',
    '    private $coreServiceFactory;',
    '',
    '    /**',
    '     * @param string $name',
    '     *',
    '     * @return null|Service\\AbstractService|Service\\AbstractServiceFactory',
    '     */',
    '    public function __get($name)',
    '    {',
    '        return $this->getService($name);',
    '    }',
    '',
    '    /**',
    '     * @param string $name',
    '     *',
    '     * @return null|Service\\AbstractService|Service\\AbstractServiceFactory',
    '     */',
    '    public function getService($name)',
    '    {',
    '        if (null === $this->coreServiceFactory) {',
    '            $this->coreServiceFactory = new Service\\CoreServiceFactory($this);',
    '        }',
    '',
    '        return $this->coreServiceFactory->getService($name);',
    '    }',
    '}',
    '',
  ].join('\n');
}

/**
 * The query parameters a route reads as `types[]=a&types[]=b`, by the path of
 * the route. Every other list in a query is separated by commas.
 */
/** The rules that say which error a response is, with the SDK's exception classes. */
function ErrorRulesFile({ rules, fallback }: SdkErrorRules): string {
  const Value = (value: number | string | undefined): string =>
    value === undefined
      ? 'null'
      : typeof value === 'number'
      ? String(value)
      : `'${value}'`;
  const Class = (error: SdkErrorRules['fallback']): string =>
    `Exception\\${PhpError(error)}::class`;
  return [
    HEADER,
    'namespace Zoneless\\Util;',
    '',
    'use Zoneless\\Exception;',
    '',
    'class ErrorRules',
    '{',
    '    /**',
    '     * Which exception a response is, by its status and the type of its error:',
    '     * [status, type, class]. Null stands for any status or any type. The first',
    '     * rule that matches a response says so.',
    '     */',
    '    public const RULES = [',
    ...rules.map(
      ({ status, type, error }) =>
        `        [${Value(status)}, ${Value(type)}, ${Class(error)}],`
    ),
    '    ];',
    '',
    '    /** The exception for a response that no rule matches. */',
    `    public const FALLBACK = ${Class(fallback)};`,
    '}',
    '',
  ].join('\n');
}

function QueryArraysFile(groups: Group[]): string {
  const bracketed = groups
    .flatMap(({ methods }) => methods)
    .map(({ method }) => ({
      path: method.path,
      names: (method.operation.parameters ?? [])
        .filter(
          (parameter) =>
            parameter.in === 'query' &&
            parameter.schema.type === 'array' &&
            parameter.style === 'deepObject'
        )
        .map((parameter) => `'${parameter.name}'`),
    }))
    .filter(({ names }) => names.length > 0);
  const withId = bracketed.find(({ path }) => path.includes('{'));
  if (withId) {
    throw new Error(`No way yet to send the lists of ${withId.path}`);
  }
  return [
    HEADER,
    'namespace Zoneless\\Util;',
    '',
    'class QueryArrays',
    '{',
    '    /** The lists a route reads as `types[]=a&types[]=b`, by its path. */',
    '    public const BRACKETED = [',
    ...bracketed.map(
      ({ path, names }) => `        '${path}' => [${names.join(', ')}],`
    ),
    '    ];',
    '}',
    '',
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Files
// ─────────────────────────────────────────────────────────────────────────────

function Build(): Map<string, string> {
  const groups = BuildGroups();
  const resources = BuildResources(groups);
  const ByProperty = (a: Entry, b: Entry): number => a[0].localeCompare(b[0]);

  const files = new Map<string, string>();
  for (const group of groups) {
    files.set(
      `Service/${FileOf(ServiceClass(group))}`,
      ServiceFile(group, resources)
    );
  }
  for (const [component, resource] of resources) {
    files.set(FileOf(resource), ResourceFile(component, resources));
  }

  const namespaces = [
    ...new Set(groups.map(({ namespace }) => namespace).filter(Boolean)),
  ];
  for (const namespace of namespaces) {
    const factory = FactoryClass(namespace);
    files.set(
      `Service/${FileOf(factory)}`,
      FactoryFile(
        factory,
        `Gives out the services below \`${LowerCamel(namespace)}\`.`,
        groups
          .filter((group) => group.namespace === namespace)
          .map((group): Entry => [PropertyName(group), ServiceClass(group)])
          .sort(ByProperty)
      )
    );
  }

  const roots = [
    ...groups
      .filter(({ namespace }) => !namespace)
      .map((group): Entry => [PropertyName(group), ServiceClass(group)]),
    ...namespaces.map(
      (namespace): Entry => [LowerCamel(namespace), FactoryClass(namespace)]
    ),
  ].sort(ByProperty);
  files.set(
    'Service/CoreServiceFactory.php',
    FactoryFile(
      { namespace: '', name: 'CoreServiceFactory' },
      'Gives out the services of the client.',
      roots
    )
  );
  files.set('Util/ObjectTypes.php', ObjectTypesFile(resources));
  files.set('Util/QueryArrays.php', QueryArraysFile(groups));
  files.set('Util/ErrorRules.php', ErrorRulesFile(spec['x-zoneless-errors']));
  files.set('ZonelessClient.php', ClientFile(roots));
  return files;
}

/** The generated files in the library, which may include ones no longer generated. */
function GeneratedFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      return GeneratedFiles(path);
    }
    return readFileSync(path, 'utf8').startsWith(HEADER)
      ? [relative(LIB, path)]
      : [];
  });
}

const check = process.argv.includes('--check');
const files = Build();
const stale: string[] = [];
for (const file of GeneratedFiles(LIB).filter((each) => !files.has(each))) {
  if (check) {
    stale.push(file);
  } else {
    rmSync(join(LIB, file));
  }
}
for (const [file, content] of files) {
  const path = join(LIB, file);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== content) {
      stale.push(file);
    }
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
}
if (stale.length > 0) {
  console.error(
    `Out of date: ${stale.join(', ')}. Run \`npx nx run php-sdk:generate\`.`
  );
  process.exit(1);
}
console.log(check ? 'PHP SDK is up to date' : 'Generated the PHP SDK');
