import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as prettier from 'prettier';
import {
  BuildSdkServices,
  type SdkMethod,
  type SdkService,
} from '@zoneless/openapi';
import type {
  Attribute,
  DocPage,
  DocSubSection,
  EnumValue,
  LeftContentBlock,
} from '../src/app/pages/docs/data/types';

/**
 * Generates the API reference pages from the OpenAPI spec, as the page data
 * the docs app renders. A resource is generated once the spec describes it
 * with a tag; until then its pages are the hand-written ones.
 *
 * Usage: npx nx run docs:generate-reference
 */

interface Schema {
  $ref?: string;
  type?: string | string[];
  format?: string;
  description?: string;
  enum?: unknown[];
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  anyOf?: Schema[];
  additionalProperties?: boolean | Schema;
  examples?: unknown[];
  'x-zoneless-extension'?: boolean;
  'x-enumDescriptions'?: Record<string, string>;
}

interface Note {
  variant: 'info' | 'warning';
  title: string;
  text: string;
}

interface Parameter {
  $ref?: string;
  name: string;
  in: string;
  required: boolean;
  description?: string;
  schema: Schema;
  example?: unknown;
}

interface Operation {
  summary: string;
  description: string;
  tags: string[];
  'x-zoneless-notes'?: Note[];
  parameters?: Parameter[];
  requestBody?: {
    content: Record<string, { schema: Schema; example?: unknown }>;
  };
  responses: Record<string, { content?: Record<string, { schema: Schema }> }>;
}

interface Tag {
  name: string;
  description: string;
  externalDocs?: { url: string };
  'x-zoneless-object-name': string;
  'x-zoneless-notes'?: Note[];
}

interface Spec {
  tags: Tag[];
  paths: Record<string, Record<string, Operation>>;
  components: { schemas: Record<string, Schema> };
}

type Method = SdkMethod<Operation>;
type Service = SdkService<Operation>;

const ROOT = join(__dirname, '../../..');
const OUTPUT = join(ROOT, 'apps/docs/src/app/pages/docs/data/generated');
const HEADER = `// File generated from the OpenAPI spec. Do not edit.
// Run \`npx nx run docs:generate-reference\` after the spec changes.
`;
const JSON_CONTENT = 'application/json';
const DOCS_URL = 'https://docs.zoneless.com';
const API_KEY = 'sk_live_z_YOUR_API_KEY';
const CURL_URL = 'https://api.yourdomain.com';
const SDK_URL = 'https://api.zoneless.com';

function Camel(snake: string): string {
  return snake
    .split(/[_\s-]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function LowerCamel(snake: string): string {
  const camel = Camel(snake);
  return camel.charAt(0).toLowerCase() + camel.slice(1);
}

function Snake(pascal: string): string {
  return pascal.replace(/(?<!^)([A-Z])/g, '_$1').toLowerCase();
}

function Singular(plural: string): string {
  return plural.replace(/ies$/, 'y').replace(/s$/, '');
}

/** `Account Links` is the `account-links` group of pages. */
function GroupId(tag: string): string {
  return tag.toLowerCase().replace(/\s/g, '-');
}

/**
 * Descriptions in the spec are Markdown. The docs app shows HTML, and links
 * to its own pages by path.
 */
function Html(markdown: string): string {
  return markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text: string, url: string) => {
      const href = url.startsWith(DOCS_URL) ? url.slice(DOCS_URL.length) : url;
      return `<a href="${href}">${text}</a>`;
    });
}

function Paragraphs(markdown: string): string[] {
  return markdown.split(/\n\s*\n/).map(Html);
}

function Callouts(notes: Note[] = []): LeftContentBlock[] {
  return notes.map((note) => ({
    type: 'callout',
    variant: note.variant,
    title: `${note.title} `,
    text: Html(note.text),
    html: true,
  }));
}

// ─────────────────────────────────────────────────────────────────────────────
// Attributes
// ─────────────────────────────────────────────────────────────────────────────

class Attributes {
  constructor(private readonly schemas: Record<string, Schema>) {}

  /** The attributes of an object schema, in the order the spec lists them. */
  Of(schema: Schema, showRequired: boolean): Attribute[] {
    const { properties = {}, required = [] } = this.Resolve(schema);
    return Object.entries(properties).map(([name, property]) =>
      this.Attribute(name, property, showRequired && required.includes(name))
    );
  }

  Resolve(schema: Schema): Schema {
    const name = schema.$ref?.replace('#/components/schemas/', '');
    return name ? this.schemas[name] : schema;
  }

  private Attribute(
    name: string,
    property: Schema,
    isRequired: boolean
  ): Attribute {
    const options = (property.anyOf ?? [property]).flatMap((option) =>
      [option.type ?? []].flat().length > 1
        ? [option.type ?? []].flat().map((type) => ({ ...option, type }))
        : [option]
    );
    const isNullable = options.some((option) => option.type === 'null');
    const [value = {}] = options.filter((option) => option.type !== 'null');
    const resolved = this.Resolve(value);
    const values = (resolved.enum ?? []).filter(
      (item): item is string => typeof item === 'string'
    );
    const item = resolved.items && this.Resolve(resolved.items);
    const nested = item?.properties ? item : resolved;
    const description = property.description ?? resolved.description ?? '';

    return {
      name,
      type: this.TypeLabel(resolved),
      description: `${
        property['x-zoneless-extension']
          ? '<strong>Zoneless extension:</strong> '
          : ''
      }${Html(description)}`,
      ...(isNullable && { nullable: true }),
      ...(isRequired && { required: true }),
      // A field that can only hold one value says so in its description.
      ...(values.length > 1 && {
        enumValues: this.EnumValues(values, property['x-enumDescriptions']),
      }),
      ...(nested.properties && { children: this.Of(nested, isRequired) }),
    };
  }

  private EnumValues(
    values: string[],
    descriptions: Record<string, string> = {}
  ): (string | EnumValue)[] {
    return values.map((value) =>
      descriptions[value]
        ? { value, description: Html(descriptions[value]) }
        : value
    );
  }

  private TypeLabel(schema: Schema): string {
    if (schema.format === 'unix-time') {
      return 'timestamp';
    }
    if (schema.enum) {
      return schema.enum.length > 1 ? 'enum' : 'string';
    }
    if (schema.type === 'array') {
      const item = this.TypeLabel(this.Resolve(schema.items ?? {}));
      return `array of ${item}s`;
    }
    return typeof schema.type === 'string' ? schema.type : 'object';
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Code examples
// ─────────────────────────────────────────────────────────────────────────────

/** The example request of an operation: its IDs in path order, and its parameters. */
function Example(method: Method): { ids: string[]; params?: object } {
  const parameters = method.operation.parameters ?? [];
  const ids = method.pathParams.map((name) => {
    const example = parameters.find(
      (parameter) => parameter.in === 'path' && parameter.name === name
    )?.example;
    if (typeof example !== 'string') {
      throw new Error(`${method.path} has no example for {${name}}`);
    }
    return example;
  });
  const query = Object.fromEntries(
    parameters
      .filter((parameter) => parameter.in === 'query' && 'example' in parameter)
      .map((parameter) => [parameter.name, parameter.example])
  );
  const body = method.operation.requestBody?.content[JSON_CONTENT].example;
  const params = (body ?? query) as object;
  return { ids, ...(Object.keys(params).length > 0 && { params }) };
}

function Chain(service: Service): Service[] {
  return service.parent ? [...Chain(service.parent), service] : [service];
}

/**
 * `accounts.createLoginLink`. In the Node SDK a service below a resource is
 * a set of methods on that resource: `accounts.persons.create` is
 * `accounts.createPerson`, and `payment_links.line_items.list` is
 * `paymentLinks.listLineItems`.
 */
export function NodeCall(service: Service, method: Method): string {
  const chain = Chain(service);
  const isOnParent = service.parent && service.parent.kind !== 'namespace';
  const owner = (isOnParent ? chain.slice(0, -1) : chain)
    .map(({ attribute }) => LowerCamel(attribute))
    .join('.');
  if (!isOnParent) {
    return `${owner}.${
      method.name === 'delete' ? 'del' : LowerCamel(method.name)
    }`;
  }
  const noun =
    method.name === 'list' ? service.attribute : Singular(service.attribute);
  return `${owner}.${LowerCamel(method.name)}${Camel(noun)}`;
}

export function PythonCall(service: Service, method: Method): string {
  return [
    ...Chain(service).map(({ attribute }) => attribute),
    method.name,
  ].join('.');
}

function CurlExample(method: Method, path: string, params?: object): string {
  const verb = method.httpMethod.toUpperCase();
  const isGet = method.httpMethod === 'get';
  const query = isGet && params ? `?${Query(params)}` : '';
  const url = `${CURL_URL}${path}${query}`;
  // curl sends a GET unless told otherwise, and a POST when it has a body.
  const needsVerb = !isGet && (!params || verb !== 'POST');
  const lines = [
    `curl ${needsVerb ? `-X ${verb} ` : ''}${query ? `"${url}"` : url}`,
    `  -H "x-api-key: ${API_KEY}"`,
  ];
  if (!isGet && params) {
    const body = JSON.stringify(params, null, 2).replace(/\n/g, '\n  ');
    lines.push('  -H "Content-Type: application/json"', `  -d '${body}'`);
  }
  return lines.join(' \\\n');
}

/** `limit=3&created[gte]=1700000000`, as the API reads a query string. */
function Query(params: object, prefix = ''): string {
  return Object.entries(params)
    .map(([key, value]) => {
      const name = prefix ? `${prefix}[${key}]` : key;
      if (Array.isArray(value)) {
        return `${name}=${value.join(',')}`;
      }
      return typeof value === 'object' && value !== null
        ? Query(value, name)
        : `${name}=${value}`;
    })
    .join('&');
}

function NodeExample(
  call: string,
  variable: string,
  ids: string[],
  params?: object
): string {
  const args = [
    ...ids.map((id) => JSON.stringify(id)),
    ...(params ? [JSON.stringify(params)] : []),
  ];
  const statement = `const ${LowerCamel(
    variable
  )} = await zoneless.${call}(${args.join(', ')});`;
  return [
    `import { Zoneless } from '@zoneless/node';`,
    `const zoneless = new Zoneless('${API_KEY}', '${SDK_URL}');`,
    '',
    Format(statement).trim(),
  ].join('\n');
}

function PythonLiteral(value: unknown, indent: string): string {
  if (value === null) {
    return 'None';
  }
  if (typeof value === 'boolean') {
    return value ? 'True' : 'False';
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => PythonLiteral(item, indent)).join(', ')}]`;
  }
  if (typeof value === 'object') {
    const inner = `${indent}    `;
    const entries = Object.entries(value).map(
      ([key, item]) =>
        `${inner}${JSON.stringify(key)}: ${PythonLiteral(item, inner)},`
    );
    return ['{', ...entries, `${indent}}`].join('\n');
  }
  return JSON.stringify(value);
}

/** Laid out the way Black would: on one line if it fits, otherwise one argument per line. */
function PythonExample(
  call: string,
  variable: string,
  ids: string[],
  params?: object
): string {
  const start = `${variable} = client.v1.${call}(`;
  const oneLine = `${start}${ids.map((id) => JSON.stringify(id)).join(', ')})`;
  const args = [
    ...ids.map((id) => JSON.stringify(id)),
    ...(params ? [PythonLiteral(params, '    ')] : []),
  ];
  const statement =
    !params && oneLine.length <= 88
      ? oneLine
      : [
          start,
          args
            .map((arg) => `    ${arg}${args.length > 1 ? ',' : ''}`)
            .join('\n'),
          ')',
        ].join('\n');
  return [
    'from zoneless import ZonelessClient',
    '',
    `client = ZonelessClient("${API_KEY}", base_url="${SDK_URL}")`,
    '',
    statement,
  ].join('\n');
}

function Format(code: string): string {
  return prettier.format(code, { parser: 'typescript', singleQuote: true });
}

// ─────────────────────────────────────────────────────────────────────────────
// Pages
// ─────────────────────────────────────────────────────────────────────────────

class Reference {
  private readonly attributes: Attributes;
  private readonly services: Service[];

  constructor(private readonly spec: Spec) {
    this.attributes = new Attributes(spec.components.schemas);
    this.services = BuildSdkServices(spec).all;
  }

  /** One file of pages for each resource the spec describes. */
  Files(): Map<string, string> {
    return new Map(
      this.spec.tags.map((tag) => [`${GroupId(tag.name)}.ts`, this.File(tag)])
    );
  }

  private File(tag: Tag): string {
    const methods = this.services.flatMap((service) =>
      service.methods
        .filter((method) => method.operation.tags[0] === tag.name)
        .map((method) => ({ service, method }))
    );
    const component =
      methods[0].service.component ?? methods[0].method.component;
    const objectTitle = `The ${tag['x-zoneless-object-name']} object`;
    const subsection: DocSubSection = {
      id: GroupId(tag.name),
      title: tag.name,
      children: [
        { id: 'object', title: objectTitle },
        ...methods.map(({ method }) => ({
          id: method.name,
          title: method.operation.summary,
        })),
      ],
    };
    const pages = [
      this.ObjectPage(tag, component, objectTitle, methods),
      ...methods.map(({ service, method }) =>
        this.MethodPage(tag, service, method)
      ),
    ];
    const constant = Snake(Camel(tag.name)).toUpperCase();
    return Format(
      [
        HEADER,
        `import { DocPage, DocSubSection } from '../types';`,
        '',
        `export const ${constant}_SUBSECTION: DocSubSection = ${JSON.stringify(
          subsection
        )};`,
        '',
        `export const ${constant}_PAGES: DocPage[] = ${JSON.stringify(pages)};`,
      ].join('\n')
    );
  }

  private ObjectPage(
    tag: Tag,
    component: string,
    title: string,
    methods: { method: Method }[]
  ): DocPage {
    const [description, ...paragraphs] = Paragraphs(tag.description);
    const schema = this.spec.components.schemas[component];
    return {
      id: 'object',
      title,
      description,
      ...(tag.externalDocs && { stripeDocsUrl: tag.externalDocs.url }),
      endpoints: methods.map(({ method }) => ({
        method: Verb(method),
        path: DocsPath(method.path),
        pageId: method.name,
        title: method.operation.summary,
      })),
      sections: [
        {
          left: [
            ...Callouts(tag['x-zoneless-notes']),
            ...paragraphs.map(
              (text): LeftContentBlock => ({
                type: 'paragraph',
                text,
                html: true,
              })
            ),
            { type: 'heading', level: 2, text: 'Attributes' },
            {
              type: 'attributes',
              attributes: this.attributes.Of(schema, false),
            },
          ],
          right: [
            {
              type: 'object',
              title: title.toUpperCase(),
              code: this.Sample(component),
            },
          ],
        },
      ],
    };
  }

  private MethodPage(tag: Tag, service: Service, method: Method): DocPage {
    const { operation } = method;
    const [description, ...paragraphs] = Paragraphs(operation.description);
    const parameters = this.Parameters(operation);
    const { ids, params } = Example(method);
    const path = method.pathParams.reduce(
      (filled, name, index) => filled.replace(`{${name}}`, ids[index]),
      method.path
    );
    const name = tag['x-zoneless-object-name'];
    const variable = Snake(Camel(method.isList ? tag.name : name));
    const endpoint = { method: Verb(method), path: DocsPath(method.path) };

    return {
      id: method.name,
      title: operation.summary,
      description,
      endpoints: [endpoint],
      sections: [
        {
          left: [
            ...Callouts(operation['x-zoneless-notes']),
            ...paragraphs.map(
              (text): LeftContentBlock => ({
                type: 'paragraph',
                text,
                html: true,
              })
            ),
            { type: 'heading', level: 2, text: 'Parameters' },
            parameters.length > 0
              ? { type: 'attributes', attributes: parameters }
              : { type: 'paragraph', text: 'No parameters.' },
            { type: 'heading', level: 2, text: 'Returns' },
            { type: 'paragraph', text: Returns(method), html: true },
          ],
          right: [
            {
              type: 'code',
              endpoint,
              tabs: [
                {
                  id: 'curl',
                  label: 'cURL',
                  code: CurlExample(method, path, params),
                },
                {
                  id: 'node',
                  label: 'Node.js',
                  code: NodeExample(
                    NodeCall(service, method),
                    variable,
                    ids,
                    params
                  ),
                },
                {
                  id: 'python',
                  label: 'Python',
                  code: PythonExample(
                    PythonCall(service, method),
                    variable,
                    ids,
                    params
                  ),
                },
              ],
            },
            {
              type: 'object',
              title: 'RESPONSE',
              code: this.Sample(method.component),
            },
          ],
        },
      ],
    };
  }

  /** Query and body parameters, as one list. */
  private Parameters(operation: Operation): Attribute[] {
    const query = (operation.parameters ?? []).filter(
      (parameter) => parameter.in === 'query'
    );
    const body = operation.requestBody?.content[JSON_CONTENT].schema ?? {};
    return [
      ...this.attributes.Of(
        {
          properties: Object.fromEntries(
            query.map((parameter) => [
              parameter.name,
              { ...parameter.schema, description: parameter.description },
            ])
          ),
          required: query
            .filter((parameter) => parameter.required)
            .map((parameter) => parameter.name),
        },
        true
      ),
      ...this.attributes.Of(body, true),
    ];
  }

  private Sample(component: string): string {
    const [example] = this.spec.components.schemas[component].examples ?? [];
    if (!example) {
      throw new Error(`${component} has no example object`);
    }
    return JSON.stringify(example, null, 2);
  }
}

function Verb(method: Method): 'GET' | 'POST' | 'DELETE' {
  return method.httpMethod.toUpperCase() as 'GET' | 'POST' | 'DELETE';
}

/** `/v1/accounts/:account/login_links`, the way the docs write a path. */
function DocsPath(path: string): string {
  return path.replace(/\{(\w+)\}/g, ':$1');
}

function Returns(method: Method): string {
  const article = /^[AEIOU]/.test(method.component) ? 'an' : 'a';
  return `Returns ${article} <code>${method.component}</code> object if the call succeeds.`;
}

export function GenerateApiReference(): Map<string, string> {
  const spec: Spec = JSON.parse(
    readFileSync(join(ROOT, 'libs/openapi/openapi.json'), 'utf8')
  );
  return new Reference(spec).Files();
}

if (require.main === module) {
  mkdirSync(OUTPUT, { recursive: true });
  const files = GenerateApiReference();
  for (const [file, content] of files) {
    writeFileSync(join(OUTPUT, file), content);
  }
  console.log(`Generated ${files.size} reference files in ${OUTPUT}`);
}
