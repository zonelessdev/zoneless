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
  PhpCall,
  Singular,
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
  schema: Schema;
}

interface Operation {
  description: string;
  tags: string[];
  'x-zoneless-extension'?: boolean;
  parameters?: Parameter[];
  requestBody?: { content: Record<string, { schema: Schema }> };
  responses: Record<string, { content?: Record<string, { schema: Schema }> }>;
}

interface Spec {
  paths: Record<string, Record<string, Operation>>;
  components: { schemas: Record<string, Schema> };
}

type Service = SdkService<Operation>;
type Method = SdkMethod<Operation>;

const ROOT = join(__dirname, '../../..');
const LIB = join(ROOT, 'sdks/php/lib');
const HEADER =
  '<?php\n\n// File generated from the OpenAPI spec. Do not edit.\n';
const JSON_CONTENT = 'application/json';
const LINE_WIDTH = 80;

/** The services generated so far. The others follow. */
const SERVICES = ['customers'];

/** Resources no generated service returns: a webhook delivers an event. */
const OTHER_RESOURCES = ['Event'];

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

/** The components that get a class, by their name in the spec. */
function Resources(services: Service[]): string[] {
  const returned = services.flatMap((service) =>
    service.methods.map((method) => method.component)
  );
  return [...new Set([...returned, ...OTHER_RESOURCES])]
    .filter((component) => ObjectName(spec.components.schemas[component]))
    .sort();
}

/** The PHPDoc type of a field of a resource. */
function PropertyType(schema: Schema, resources: string[]): string {
  const { options, nullable } = Alternatives(schema);
  const types = options.map((option) => {
    const component = RefName(option);
    if (component && resources.includes(component)) {
      return `\\Zoneless\\${component}`;
    }
    const resolved = Resolve(option);
    if (resolved.type === 'array') {
      return ListOf(PropertyType(resolved.items ?? {}, resources));
    }
    return PRIMITIVES[String(resolved.type)] ?? '\\Zoneless\\ZonelessObject';
  });
  return Union(types, nullable);
}

function ResourceFile(component: string, resources: string[]): string {
  const schema = spec.components.schemas[component];
  const properties = Object.entries(schema.properties ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, property]) => {
      const description = (Resolve(property).description ?? '')
        .split(/\n\s*\n/)[0]
        .replace(/\s+/g, ' ')
        .trim();
      const type = PropertyType(property, resources);
      return ` * @property ${type} $${name}${
        description ? ` ${description}` : ''
      }`;
    });
  return [
    HEADER,
    'namespace Zoneless;',
    '',
    '/**',
    ...DocLines(schema.description, ''),
    ...(schema.description ? [' *'] : []),
    ...properties,
    ' */',
    `class ${component} extends ApiResource`,
    '{',
    `    public const OBJECT_NAME = '${ObjectName(schema)}';`,
    '}',
    '',
  ].join('\n');
}

function ObjectTypesFile(resources: string[]): string {
  const classes = [
    ['list', 'Collection'],
    ...resources.map((component) => [
      ObjectName(spec.components.schemas[component]),
      component,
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
      ([name, className]) =>
        `        '${name}' => \\Zoneless\\${className}::class,`
    ),
    '    ];',
    '}',
    '',
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Services
// ─────────────────────────────────────────────────────────────────────────────

function ServiceClass(service: Service): string {
  return `${Camel(Singular(service.attribute))}Service`;
}

/** `create` in `customers->create`. */
function MethodName(service: Service, method: Method): string {
  return PhpCall(service, method).split('->').pop() as string;
}

function MethodSource(
  service: Service,
  method: Method,
  resources: string[]
): string {
  const ids = method.pathParams.map((_, index) =>
    index === method.pathParams.length - 1 ? '$id' : '$parentId'
  );
  const path = `'${method.path.replace(/\{\w+\}/g, '%s')}'`;
  const resource = resources.includes(method.component)
    ? `\\Zoneless\\${method.component}`
    : '\\Zoneless\\ZonelessObject';
  const args = [
    `'${method.httpMethod}'`,
    ids.length > 0 ? `$this->buildPath(${[path, ...ids].join(', ')})` : path,
    '$params',
    '$opts',
  ];
  return [
    '    /**',
    ...DocLines(method.operation.description, '    '),
    '     *',
    ...ids.map((id) => `     * @param string ${id}`),
    `     * @param null|${ParamsType(method.operation)} $params`,
    '     * @param null|RequestOptionsArray|\\Zoneless\\Util\\RequestOptions $opts',
    '     *',
    `     * @return ${
      method.isList ? `\\Zoneless\\Collection<${resource}>` : resource
    }`,
    '     *',
    '     * @throws \\Zoneless\\Exception\\ApiErrorException if the request fails',
    '     */',
    `    public function ${MethodName(service, method)}(${[
      ...ids,
      '$params = null',
      '$opts = null',
    ].join(', ')})`,
    '    {',
    `        return $this->${
      method.isList ? 'requestCollection' : 'request'
    }(${args.join(', ')});`,
    '    }',
  ].join('\n');
}

function ServiceFile(service: Service, resources: string[]): string {
  const methods = [...service.methods]
    .sort((a, b) =>
      MethodName(service, a).localeCompare(MethodName(service, b))
    )
    .map((method) => MethodSource(service, method, resources));
  return [
    HEADER,
    'namespace Zoneless\\Service;',
    '',
    '/**',
    ' * @phpstan-import-type RequestOptionsArray from \\Zoneless\\Util\\RequestOptions',
    ' *',
    ' * @psalm-import-type RequestOptionsArray from \\Zoneless\\Util\\RequestOptions',
    ' */',
    `class ${ServiceClass(service)} extends AbstractService`,
    '{',
    methods.join('\n\n'),
    '}',
    '',
  ].join('\n');
}

function CoreServiceFactoryFile(services: Service[]): string {
  return [
    HEADER,
    'namespace Zoneless\\Service;',
    '',
    '/**',
    ' * Gives out the services of the client.',
    ' *',
    ...services.map(
      (service) =>
        ` * @property ${ServiceClass(service)} $${PropertyName(service)}`
    ),
    ' */',
    'class CoreServiceFactory extends AbstractServiceFactory',
    '{',
    '    private const CLASS_MAP = [',
    ...services.map(
      (service) =>
        `        '${PropertyName(service)}' => ${ServiceClass(service)}::class,`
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

/** `customers` in `$client->customers`. */
function PropertyName(service: Service): string {
  return PhpCall(service, service.methods[0]).split('->')[0];
}

function ClientFile(services: Service[]): string {
  return [
    HEADER,
    'namespace Zoneless;',
    '',
    '/**',
    ' * The client of the Zoneless API. Each of its properties is a service:',
    ' * `$client->customers->create([...])`.',
    ' *',
    ...services.map(
      (service) =>
        ` * @property \\Zoneless\\Service\\${ServiceClass(
          service
        )} $${PropertyName(service)}`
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

// ─────────────────────────────────────────────────────────────────────────────
// Files
// ─────────────────────────────────────────────────────────────────────────────

function Build(): Map<string, string> {
  const services = BuildSdkServices(spec)
    .roots.filter((service) => SERVICES.includes(service.attribute))
    .sort((a, b) => PropertyName(a).localeCompare(PropertyName(b)));
  const resources = Resources(services);

  const files = new Map<string, string>();
  for (const service of services) {
    files.set(
      `Service/${ServiceClass(service)}.php`,
      ServiceFile(service, resources)
    );
  }
  for (const component of resources) {
    files.set(`${component}.php`, ResourceFile(component, resources));
  }
  files.set('Service/CoreServiceFactory.php', CoreServiceFactoryFile(services));
  files.set('Util/ObjectTypes.php', ObjectTypesFile(resources));
  files.set('ZonelessClient.php', ClientFile(services));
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
