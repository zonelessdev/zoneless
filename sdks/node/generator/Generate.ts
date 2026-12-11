import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import * as prettier from 'prettier';
import {
  BuildSdkServices,
  Camel,
  LowerCamel,
  NodeCall,
  NodeError,
  OPERATIONS,
  Singular,
  type SdkErrorRules,
  type SdkMethod,
  type SdkService,
} from '@zoneless/openapi';
import * as sharedSchemas from '@zoneless/shared-schemas';

/**
 * Generates the Node SDK's resource classes from the OpenAPI spec, in the
 * shape of Stripe's Node SDK: a method for every operation, each taking its
 * IDs, its parameters and the options of the request.
 *
 * Usage: npx nx run node-sdk:generate, or add --check to compare the files on
 * disk with what would be generated.
 */

interface Schema {
  $ref?: string;
  required?: string[];
  properties?: Record<string, Schema>;
}

interface Parameter {
  name: string;
  in: string;
  required: boolean;
  style?: string;
  schema: { type?: string };
}

interface Operation {
  description: string;
  /** The operation's page in the docs. */
  'x-zoneless-docs-url': string;
  tags?: string[];
  parameters?: (Parameter | { $ref: string })[];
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

const ROOT = join(__dirname, '../../..');
const OUTPUT = join(ROOT, 'sdks/node/src/generated');
const HAND_WRITTEN = join(ROOT, 'sdks/node/src/resources');
const INPUTS = 'Inputs.ts';
const HEADER = `// File generated from the OpenAPI spec. Do not edit.
// Run \`npx nx run node-sdk:generate\` after the spec changes.
`;
const JSON_CONTENT = 'application/json';

/** Classes whose name is not the service's, to stay clear of the type they return. */
const CLASS_NAMES: Record<string, string> = {
  balance: 'BalanceResource',
  topups: 'TopUps',
};

const spec: Spec = JSON.parse(
  readFileSync(join(ROOT, 'libs/openapi/openapi.json'), 'utf8')
);

/**
 * The input types of each schema an operation validates its parameters with:
 * `CreateCustomerInput`. Schemas that are the same object share theirs.
 */
const inputNames = new Map<unknown, string[]>();
for (const [name, schema] of Object.entries(sharedSchemas)) {
  if (name.endsWith('Schema')) {
    inputNames.set(schema, [
      ...(inputNames.get(schema) ?? []),
      name.replace(/Schema$/, 'Input'),
    ]);
  }
}

/**
 * The input type named after the method and its resource, where a schema has
 * several: `RetrieveInvoiceInput` for `invoices.retrieve`.
 */
function InputName(
  schema: unknown,
  service: Service,
  method: Method
): string | undefined {
  const names = [...(inputNames.get(schema) ?? [])].sort();
  const [verb] = method.name.split('_');
  const resources = [service, ...(service.parent ? [service.parent] : [])].map(
    ({ attribute }) => Singular(Camel(attribute))
  );
  const ofResource = names.filter((name) =>
    resources.some((each) => name.includes(each))
  );
  return (
    ofResource.find((name) => name.startsWith(Camel(verb))) ??
    ofResource[0] ??
    names[0]
  );
}

const declared = new Map(
  OPERATIONS.map((operation) => [
    `${operation.method} ${operation.path}`,
    operation,
  ])
);

function Declared(method: Method): (typeof OPERATIONS)[number] {
  const operation = declared.get(`${method.httpMethod} ${method.path}`);
  if (!operation) {
    throw new Error(`${method.httpMethod} ${method.path} is not declared`);
  }
  return operation;
}

/** `CheckoutSessions` for `checkout.sessions`. */
function ClassName(service: Service): string {
  const prefix =
    service.parent?.kind === 'namespace' ? Camel(service.parent.attribute) : '';
  return (
    CLASS_NAMES[service.attribute] ?? `${prefix}${Camel(service.attribute)}`
  );
}

/** The resource's own methods, then those of the services below it. */
function MethodsOf(service: Service): { service: Service; method: Method }[] {
  return [
    ...service.methods.map((method) => ({ service, method })),
    ...service.children
      .filter(
        (child) => child.kind !== 'resource' || service.kind === 'resource'
      )
      .flatMap((child) => MethodsOf(child)),
  ];
}

function QueryParameters(operation: Operation): Parameter[] {
  return (operation.parameters ?? []).filter(
    (parameter): parameter is Parameter =>
      'in' in parameter && parameter.in === 'query'
  );
}

function Body(operation: Operation): Schema | undefined {
  const schema = operation.requestBody?.content[JSON_CONTENT].schema;
  return schema?.$ref
    ? spec.components.schemas[schema.$ref.split('/').pop() ?? '']
    : schema;
}

/** True when a call cannot leave its parameters out. */
function NeedsParameters(operation: Operation): boolean {
  return (
    (Body(operation)?.required ?? []).length > 0 ||
    QueryParameters(operation).some(({ required }) => required)
  );
}

/** The query parameters the API reads as `name[0]=a&name[1]=b`. */
function IndexedArrays(operation: Operation): string[] {
  return QueryParameters(operation)
    .filter(
      ({ schema, style }) => schema.type === 'array' && style === 'deepObject'
    )
    .map(({ name }) => name);
}

/** What a method does, then its page in the docs, which an editor links to. */
function Comment(operation: Operation): string {
  const [first] = operation.description.split(/\n\s*\n/);
  return [
    '  /**',
    `   * ${first.replace(/\*\//g, '*\\/')}`,
    '   *',
    `   * @see ${operation['x-zoneless-docs-url']}`,
    '   */',
  ].join('\n');
}

/** The method's name in the SDK: `createPerson` of `accounts.createPerson`. */
function MethodName(service: Service, method: Method): string {
  return NodeCall(service, method).split('.').pop() as string;
}

interface Generated {
  code: string;
  inputs: string[];
  types: string[];
  hasNoParameters: boolean;
  isList: boolean;
}

function GenerateMethod(service: Service, method: Method): Generated {
  const { operation, pathParams } = method;
  const { body, query, response } = Declared(method);
  const schema = body ?? query;
  const input = schema && InputName(schema, service, method);
  if (schema && !input) {
    throw new Error(`No input type for ${method.httpMethod} ${method.path}`);
  }
  const type = 'list' in response ? response.list : response.type;
  const isList = 'list' in response;
  // The last ID is the object's own; the ones before it name what it belongs to.
  const ids = pathParams.map((name, index) =>
    index === pathParams.length - 1 ? 'id' : LowerCamel(name)
  );
  const path = pathParams.reduce(
    (filled, name, index) => filled.replace(`{${name}}`, `\${${ids[index]}}`),
    method.path.replace(/^\/v1/, '')
  );
  const indexed = IndexedArrays(operation);
  const name = MethodName(service, method);
  const idArgs = ids.map((id) => `${id}: string`);
  const options = 'options?: RequestExtraOptions';
  // A list's promise also walks its pages, so it is not an async function's.
  const result = isList ? `ApiListPromise<${type}>` : `Promise<${type}>`;
  const sent = [
    ...(isList ? [] : [`'${method.httpMethod.toUpperCase()}'`]),
    `\`${path}\``,
    'params',
    'options',
    ...(indexed.length > 0 ? [JSON.stringify(indexed)] : []),
  ];
  // An operation that needs no parameters also takes its options alone, as
  // it does in Stripe's SDK. One without parameters still takes them, empty.
  const optional = !NeedsParameters(operation);
  const signatures = optional
    ? [
        `  ${name}(${[...idArgs, options].join(', ')}): ${result};`,
        `  ${name}(${[
          ...idArgs,
          `params?: ${input ?? 'NoParameters'}`,
          options,
        ].join(', ')}): ${result};`,
      ]
    : [];
  const params = optional ? 'params?: object' : `params: ${input}`;

  return {
    code: [
      Comment(operation),
      ...signatures,
      `  ${name}(${[...idArgs, params, options].join(', ')}): ${result} {`,
      `    return this.${isList ? 'SendList' : 'Send'}<${type}>(${sent.join(
        ', '
      )});`,
      '  }',
    ].join('\n'),
    inputs: input ? [input] : [],
    types: [type],
    hasNoParameters: !input,
    isList,
  };
}

function Imports(names: string[], from: string): string[] {
  const unique = [...new Set(names)].sort();
  return unique.length > 0
    ? [`import type { ${unique.join(', ')} } from '${from}';`]
    : [];
}

function GenerateResource(service: Service): string {
  const methods = MethodsOf(service).map(({ service: owner, method }) =>
    GenerateMethod(owner, method)
  );
  return [
    HEADER,
    ...Imports(
      methods.flatMap(({ types }) => types),
      '@zoneless/shared-types'
    ),
    `import type { RequestExtraOptions } from '../HttpClient';`,
    ...(methods.some(({ isList }) => isList)
      ? [`import type { ApiListPromise } from '../ListPromise';`]
      : []),
    `import { BaseResource${
      methods.some(({ hasNoParameters }) => hasNoParameters)
        ? ', type NoParameters'
        : ''
    } } from '../resources/Base';`,
    ...Imports(
      methods.flatMap(({ inputs }) => inputs),
      './Inputs'
    ),
    '',
    `export class ${ClassName(service)} extends BaseResource {`,
    methods.map(({ code }) => code).join('\n\n'),
    '}',
  ].join('\n');
}

/** `checkout`, which only holds `checkout.sessions`. */
function GenerateNamespace(service: Service): string {
  const children = service.children.map((child) => ({
    attribute: LowerCamel(child.attribute),
    className: ClassName(child),
  }));
  return [
    HEADER,
    `import type { HttpClient } from '../HttpClient';`,
    ...children.map(({ className }) => Import(className)),
    '',
    `export class ${ClassName(service)} {`,
    ...children.map(
      ({ attribute, className }) => `  readonly ${attribute}: ${className};`
    ),
    '',
    '  constructor(client: HttpClient) {',
    ...children.map(
      ({ attribute, className }) =>
        `    this.${attribute} = new ${className}(client);`
    ),
    '  }',
    '}',
  ].join('\n');
}

/**
 * A class in `src/resources` with the name of a generated one extends it
 * with what the spec has no place for, and is the one the client uses.
 */
function Import(className: string): string {
  const isExtended = existsSync(join(HAND_WRITTEN, `${className}.ts`));
  return `import { ${className} } from '${
    isExtended ? '../resources' : '.'
  }/${className}';`;
}

/** The services of the client, for `Zoneless` to extend. */
function GenerateServices(roots: Service[]): string {
  const services = roots.map((service) => ({
    attribute: LowerCamel(service.attribute),
    className: ClassName(service),
  }));
  return [
    HEADER,
    `import type { HttpClient } from '../HttpClient';`,
    ...services.map(({ className }) => Import(className)),
    '',
    'export abstract class Services {',
    ...services.map(
      ({ attribute, className }) => `  readonly ${attribute}: ${className};`
    ),
    '',
    '  constructor(client: HttpClient) {',
    ...services.map(
      ({ attribute, className }) =>
        `    this.${attribute} = new ${className}(client);`
    ),
    '  }',
    '}',
  ].join('\n');
}

/** The rules that say which error a response is, with the names of the SDK's classes. */
function GenerateErrorRules({ rules, fallback }: SdkErrorRules): string {
  const names = [...new Set([...rules.map(({ error }) => error), fallback])]
    .map(NodeError)
    .sort();
  return [
    HEADER,
    '/** The errors a response from the API can be. */',
    `export type ResponseError = ${names
      .map((name) => `'${name}'`)
      .join(' | ')};`,
    '',
    '/**',
    ' * Which error a response is, by its status and the `type` of its error.',
    ' * The first rule that matches a response says so.',
    ' */',
    'export const ERROR_RULES: {',
    '  status?: number;',
    '  type?: string;',
    '  error: ResponseError;',
    `}[] = ${JSON.stringify(
      rules.map((rule) => ({ ...rule, error: NodeError(rule.error) }))
    )};`,
    '',
    '/** The error for a response that no rule matches. */',
    `export const FALLBACK_ERROR: ResponseError = '${NodeError(fallback)}';`,
  ].join('\n');
}

function Format(code: string): string {
  return prettier.format(code, { parser: 'typescript', singleQuote: true });
}

export function GenerateNodeSdk(): Map<string, string> {
  const { roots, all } = BuildSdkServices<Operation>(spec);
  const classes = all.filter(
    (service) =>
      service.kind === 'namespace' ||
      (service.kind === 'resource' && service.parent?.kind !== 'resource')
  );
  return new Map([
    ...classes.map((service): [string, string] => [
      `${ClassName(service)}.ts`,
      Format(
        service.kind === 'namespace'
          ? GenerateNamespace(service)
          : GenerateResource(service)
      ),
    ]),
    ['Services.ts', Format(GenerateServices(roots))],
    ['ErrorRules.ts', Format(GenerateErrorRules(spec['x-zoneless-errors']))],
  ]);
}

if (require.main === module) {
  const files = GenerateNodeSdk();
  const check = process.argv.includes('--check');
  const onDisk = existsSync(OUTPUT)
    ? readdirSync(OUTPUT).filter((file) => file !== INPUTS)
    : [];
  const stale = [
    ...[...files].filter(
      ([file, content]) =>
        !existsSync(join(OUTPUT, file)) ||
        readFileSync(join(OUTPUT, file), 'utf8') !== content
    ),
    ...onDisk.filter((file) => !files.has(file)).map((file) => [file]),
  ].map(([file]) => file);

  if (check && stale.length > 0) {
    console.error(
      `Out of date: ${stale.join(', ')}. Run npx nx run node-sdk:generate`
    );
    process.exit(1);
  }
  if (!check) {
    mkdirSync(OUTPUT, { recursive: true });
    for (const file of onDisk.filter((each) => !files.has(each))) {
      rmSync(join(OUTPUT, file));
    }
    for (const [file, content] of files) {
      writeFileSync(join(OUTPUT, file), content);
    }
  }
  console.log(check ? 'Node SDK is up to date' : 'Generated the Node SDK');
}
