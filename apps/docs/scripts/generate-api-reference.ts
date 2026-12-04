import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as prettier from 'prettier';
import {
  BuildSdkServices,
  Camel,
  LowerCamel,
  NodeCall,
  NodeError,
  PhpCall,
  PhpError,
  PythonCall,
  PythonError,
  SDK_ERROR_DESCRIPTIONS,
  Singular,
  type SdkError,
  type SdkErrorRules,
  type SdkMethod,
  type SdkService,
} from '@zoneless/openapi';
import { NODE_INIT } from '../src/app/pages/docs/data/shared';
import type {
  Attribute,
  AttributesBlock,
  CodeBlock,
  DocPage,
  DocPageSection,
  DocSubSection,
  EnumValue,
  LeftContentBlock,
} from '../src/app/pages/docs/data/types';
import { GUIDE_EXAMPLES } from './guide-examples';
import {
  EXTRA_SECTIONS,
  PAGE_IDS,
  PRIMARY_ATTRIBUTES,
  SHOWN_FIELDS,
} from './reference-layout';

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
  allOf?: Schema[];
  additionalProperties?: boolean | Schema;
  examples?: unknown[];
  'x-zoneless-extension'?: boolean;
  /** When a parameter is needed only some of the time: `Required unless …`. */
  'x-zoneless-required'?: string;
  'x-enumDescriptions'?: Record<string, string>;
  /** Values of the enum that Stripe does not have. */
  'x-zoneless-extension-values'?: string[];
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

type Content = Record<string, { schema: Schema; example?: unknown }>;

/**
 * A request to show: its IDs in path order, its parameters, who it acts as,
 * and the key that makes it safe to send again.
 */
interface Request {
  ids: string[];
  params?: object;
  account?: string;
  idempotencyKey?: string;
}

/** The options of a request, under the names one SDK gives them. */
function Options(
  { account, idempotencyKey }: Request,
  names: { account: string; idempotencyKey: string }
): Record<string, string> | undefined {
  const options = {
    ...(account && { [names.account]: account }),
    ...(idempotencyKey && { [names.idempotencyKey]: idempotencyKey }),
  };
  return Object.keys(options).length > 0 ? options : undefined;
}

interface TitledExample {
  title: string;
  description: string;
  path?: Record<string, string>;
  params?: object;
  account?: string;
}

interface Operation {
  summary: string;
  description: string;
  tags: string[];
  externalDocs?: { url: string };
  'x-zoneless-extension'?: boolean;
  'x-zoneless-notes'?: Note[];
  'x-zoneless-examples'?: TitledExample[];
  parameters?: Parameter[];
  requestBody?: { content: Content };
  responses: Record<string, { description?: string; content?: Content }>;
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
  'x-zoneless-errors': SdkErrorRules;
  paths: Record<string, Record<string, Operation>>;
  webhooks?: Record<string, { post: Operation }>;
  components: { schemas: Record<string, Schema> };
}

type Method = SdkMethod<Operation>;
type Service = SdkService<Operation>;

const ROOT = join(__dirname, '../../..');
const OUTPUT = join(ROOT, 'apps/docs/src/app/pages/docs/data/generated');
const HEADER = `// File generated from the OpenAPI spec. Do not edit.
// Run \`npx nx run docs:generate-reference\` after the spec changes.
`;
/** The file of the examples the guides show. The others are a resource's pages. */
/** What a field, a value or an event that Stripe does not have is marked with. */
const EXTENSION_LABEL = '<strong>Zoneless extension:</strong>';

export const GUIDE_EXAMPLES_FILE = 'guide-examples.ts';
export const SDK_ERRORS_FILE = 'sdk-errors.ts';
const JSON_CONTENT = 'application/json';
const ACCOUNT_HEADER = 'Zoneless-Account';
/** The schema of an event. Its resource has a page that lists the types of event. */
const EVENT_COMPONENT = 'Event';
const DOCS_URL = 'https://docs.zoneless.com';
const API_KEY = 'sk_live_z_YOUR_API_KEY';
const CURL_URL = 'https://api.yourdomain.com';
const SDK_URL = 'https://api.zoneless.com';
/** The response description the spec gives an operation that does not say what it returns. */
const NO_RETURNS = 'Successful response.';
/** A longer enum, such as the type of an event, is a string whose description says where its values are listed. */
const MAX_ENUM_VALUES = 40;
/** Shown beside a field that holds an ID and can hold the object instead. */
const EXPAND_TOOLTIP = {
  label: 'Expandable',
  content:
    'This can be <a href="/expanding-responses">expanded</a> into an object with the <code>expand</code> request parameter.',
};

function Snake(pascal: string): string {
  return pascal.replace(/(?<!^)([A-Z])/g, '_$1').toLowerCase();
}

/** The tags whose pages are not at the address their name would give. */
const GROUP_IDS: Record<string, string> = {
  'External Accounts': 'external-wallets',
  'Invoice Items': 'invoiceitems',
  'Subscription Items': 'subscriptionitems',
  'Top-ups': 'topups',
};

/** `Account Links` is the `account-links` group of pages. */
function GroupId(tag: string): string {
  return GROUP_IDS[tag] ?? tag.toLowerCase().replace(/\s/g, '-');
}

function RefName(schema: Schema): string | undefined {
  return schema.$ref?.replace('#/components/schemas/', '');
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
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text: string, url: string) => {
      const href = url.startsWith(DOCS_URL) ? url.slice(DOCS_URL.length) : url;
      return `<a href="${href}">${text}</a>`;
    });
}

function Paragraphs(markdown: string): string[] {
  return markdown.split(/\n\s*\n/).map(Html);
}

function ParagraphBlocks(paragraphs: string[]): LeftContentBlock[] {
  return paragraphs.map((text) => ({ type: 'paragraph', text, html: true }));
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
  /**
   * `resources` are the component schemas with reference pages of their
   * own, each with a sentence that links to its object page.
   */
  constructor(
    private readonly schemas: Record<string, Schema>,
    private readonly resources: Map<string, string>
  ) {}

  /**
   * The attributes of an object schema, in the order the spec lists them.
   * `ancestors` are the components the schema is nested inside.
   */
  Of(
    schema: Schema,
    showRequired: boolean,
    ancestors: string[] = []
  ): Attribute[] {
    const { properties = {}, required = [] } = this.Resolve(schema);
    const shown = SHOWN_FIELDS[RefName(schema) ?? ''];
    const unknown = (shown ?? []).filter((name) => !(name in properties));
    if (unknown.length > 0) {
      throw new Error(
        `reference-layout.ts shows ${unknown.join(', ')} of ${RefName(
          schema
        )}, which the spec does not have`
      );
    }
    return Object.entries(properties)
      .filter(([name]) => !shown || shown.includes(name))
      .map(([name, property]) =>
        this.Attribute(
          name,
          property,
          showRequired,
          required.includes(name),
          ancestors
        )
      );
  }

  Resolve(schema: Schema): Schema {
    return this.schemas[RefName(schema) ?? ''] ?? schema;
  }

  private Attribute(
    name: string,
    property: Schema,
    showRequired: boolean,
    isRequired: boolean,
    ancestors: string[]
  ): Attribute {
    const options = (property.anyOf ?? [property]).flatMap((option) =>
      [option.type ?? []].flat().length > 1
        ? [option.type ?? []].flat().map((type) => ({ ...option, type }))
        : [option]
    );
    const values = options.filter((option) => option.type !== 'null');
    // An ID that the `expand` parameter turns into the object it names.
    const isExpandable =
      values.some((option) => option.type === 'string') &&
      values.some((option) => this.IsApiObject(option));
    // A field that holds any one of several objects has no fields of its own.
    const isAnyObject =
      values.filter((option) => this.IsApiObject(option)).length > 1;
    // A filter that takes one number or a range of them: the range has the
    // fields to show.
    const range =
      values.length === 2 &&
      values.some((option) => option.type === 'integer') &&
      values.find((option) => this.Resolve(option).properties);
    const value: Schema = isExpandable
      ? { type: 'string' }
      : isAnyObject
      ? { type: 'object' }
      : range || (values[0] ?? {});
    const resolved = this.Resolve(value);
    // `string | integer`, for a field that takes a keyword or a number.
    const labels = [
      ...new Set(values.map((option) => this.TypeLabel(this.Resolve(option)))),
    ];
    const isEitherPrimitive =
      !isExpandable &&
      values.every((option) => !this.Resolve(option).properties) &&
      !labels.includes('object');
    // An array's items, a map's values, or the value itself. An object with
    // fields of its own is not a map, even where it allows other keys too.
    const mapValues = resolved.properties
      ? undefined
      : resolved.additionalProperties;
    const item =
      resolved.items ?? (typeof mapValues === 'object' ? mapValues : value);
    const enumValues = (this.Resolve(item).enum ?? []).filter(
      (each): each is string => typeof each === 'string'
    );
    const [description = '', ...remarks] = Paragraphs(
      property.description ?? resolved.description ?? ''
    );
    const children = this.Children(item, showRequired, ancestors);
    // Another resource's fields are on its own pages.
    const elsewhere = this.resources.get(RefName(item) ?? '');
    const notes = [
      ...remarks,
      ...(elsewhere && !ancestors.includes(RefName(item) ?? '')
        ? [elsewhere]
        : []),
    ];

    return {
      name,
      type:
        isEitherPrimitive || range
          ? labels.join(' | ')
          : this.TypeLabel(resolved),
      description: `${
        property['x-zoneless-extension'] ? `${EXTENSION_LABEL} ` : ''
      }${description}`,
      ...(values.length < options.length && { nullable: true }),
      ...(showRequired && isRequired && { required: true }),
      ...(property['x-zoneless-required'] && {
        required: true,
        requiredText: property['x-zoneless-required'],
      }),
      ...(isExpandable && { tooltip: EXPAND_TOOLTIP }),
      // A field that can only hold one value says so in its description.
      ...(enumValues.length > 1 &&
        enumValues.length <= MAX_ENUM_VALUES && {
          enumValues: this.EnumValues(
            enumValues,
            property['x-enumDescriptions'],
            property['x-zoneless-extension-values']
          ),
        }),
      ...(notes.length > 0 && { enumNote: notes.join('<br/><br/>') }),
      ...(children.length > 0 && { children }),
    };
  }

  /**
   * The fields of a nested object, or of each item of an array. A resource
   * with pages of its own is not repeated inside another, and neither is an
   * object inside itself.
   */
  private Children(
    item: Schema,
    showRequired: boolean,
    ancestors: string[]
  ): Attribute[] {
    const name = RefName(item);
    const isElsewhere =
      name !== undefined &&
      (this.resources.has(name) || ancestors.includes(name));
    if (isElsewhere || !this.Resolve(item).properties) {
      return [];
    }
    return this.Of(item, showRequired, name ? [...ancestors, name] : ancestors);
  }

  private IsApiObject(schema: Schema): boolean {
    return (
      schema.$ref !== undefined &&
      this.Resolve(schema).properties?.['object']?.enum?.length === 1
    );
  }

  private EnumValues(
    values: string[],
    descriptions: Record<string, string> = {},
    extensions: string[] = []
  ): (string | EnumValue)[] {
    return values.map((value) => {
      const description = [
        ...(extensions.includes(value) ? [EXTENSION_LABEL] : []),
        ...(descriptions[value] ? [Html(descriptions[value])] : []),
      ].join(' ');
      return description ? { value, description } : value;
    });
  }

  private TypeLabel(schema: Schema): string {
    if (schema.format === 'unix-time') {
      return 'timestamp';
    }
    if (schema.enum) {
      return schema.enum.length > 1 && schema.enum.length <= MAX_ENUM_VALUES
        ? 'enum'
        : 'string';
    }
    if (schema.type === 'array') {
      const item = this.TypeLabel(this.Resolve(schema.items ?? {}));
      return `array of ${item}s`;
    }
    if (schema.type === 'number') {
      return 'float';
    }
    return typeof schema.type === 'string' ? schema.type : 'object';
  }
}

/**
 * Splits a page's attributes into the ones shown first and the ones under
 * "More attributes", where `reference-layout.ts` says which come first.
 */
function AttributesBlockOf(
  attributes: Attribute[],
  group: string,
  pageId: string
): AttributesBlock {
  const primary = PRIMARY_ATTRIBUTES[group]?.[pageId];
  if (!primary) {
    return { type: 'attributes', attributes };
  }
  const byName = new Map(
    attributes.map((attribute) => [attribute.name, attribute])
  );
  const unknown = primary.filter((name) => !byName.has(name));
  if (unknown.length > 0) {
    throw new Error(
      `reference-layout.ts lists ${unknown.join(
        ', '
      )} for ${group}/${pageId}, which the spec does not have`
    );
  }
  return {
    type: 'attributes',
    attributes: primary.map((name) => byName.get(name) as Attribute),
    moreAttributes: attributes.filter(({ name }) => !primary.includes(name)),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Code examples
// ─────────────────────────────────────────────────────────────────────────────

/** The request an operation's own example describes. */
function MainRequest(method: Method): Request {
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
  const account = parameters.find(
    (parameter) =>
      parameter.in === 'header' && parameter.name === ACCOUNT_HEADER
  )?.example;
  return {
    ids,
    ...(Object.keys(params).length > 0 && { params }),
    ...(typeof account === 'string' && { account }),
  };
}

function RequestOf(method: Method, example: TitledExample): Request {
  return {
    ids: method.pathParams.map((name) => {
      const id = example.path?.[name];
      if (!id) {
        throw new Error(`"${example.title}" has no value for {${name}}`);
      }
      return id;
    }),
    ...(example.params && { params: example.params }),
    ...(example.account && { account: example.account }),
  };
}

function CurlExample(
  method: Method,
  { ids, params, account, idempotencyKey }: Request
): string {
  const verb = method.httpMethod.toUpperCase();
  const isGet = method.httpMethod === 'get';
  const path = method.pathParams.reduce(
    (filled, name, index) => filled.replace(`{${name}}`, ids[index]),
    method.path
  );
  const query = isGet && params ? `?${Query(params)}` : '';
  const url = `${CURL_URL}${path}${query}`;
  // curl sends a GET unless told otherwise, and a POST when it has a body.
  const needsVerb = !isGet && (!params || verb !== 'POST');
  const lines = [
    `curl ${needsVerb ? `-X ${verb} ` : ''}${query ? `"${url}"` : url}`,
    `  -H "x-api-key: ${API_KEY}"`,
    ...(account ? [`  -H "${ACCOUNT_HEADER}: ${account}"`] : []),
    ...(idempotencyKey ? [`  -H "Idempotency-Key: ${idempotencyKey}"`] : []),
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

const INDENT = '  ';
const NODE_LINE_LENGTH = 80;

/** A string or a number as JavaScript writes it. */
function NodeScalar(value: unknown): string {
  return typeof value === 'string'
    ? `'${value.replace(/[\\']/g, '\\$&')}'`
    : JSON.stringify(value);
}

/**
 * A value as JavaScript writes it at an indent, laid out as the examples of
 * Stripe's docs are: an object has a key on each line, and a list has an
 * item on each line when it holds objects.
 */
function NodeLiteral(value: unknown, indent: string): string {
  if (typeof value !== 'object' || value === null) {
    return NodeScalar(value);
  }
  const inner = `${indent}${INDENT}`;
  const isList = Array.isArray(value);
  const items = isList
    ? value.map((item) => NodeLiteral(item, inner))
    : Object.entries(value).map(([key, item]) => {
        const name = /^[A-Za-z_$][\w$]*$/.test(key) ? key : NodeScalar(key);
        return `${name}: ${NodeLiteral(item, inner)}`;
      });
  const [open, close] = isList ? '[]' : '{}';
  if (items.length === 0) {
    return `${open}${close}`;
  }
  if (isList && items.every((item) => !item.includes('\n'))) {
    return `[${items.join(', ')}]`;
  }
  return [
    open,
    ...items.map((item) => `${inner}${item},`),
    `${indent}${close}`,
  ].join('\n');
}

/**
 * The Node SDK takes the IDs, then the parameters where the method has any,
 * then the options. A method that takes parameters needs them, even empty,
 * before it can be given options. A call with its parameters alone opens
 * their object, and a call that does not fit on a line has an argument on
 * each line.
 */
function NodeExample(
  call: string,
  variable: string,
  method: Method,
  request: Request
): string {
  const { ids, params } = request;
  const options = Options(request, {
    account: 'zonelessAccount',
    idempotencyKey: 'idempotencyKey',
  });
  const takesParams =
    method.httpMethod === 'post'
      ? Boolean(method.operation.requestBody)
      : method.isList;
  const args: unknown[] = [
    ...ids,
    ...(params || (options && takesParams) ? [params ?? {}] : []),
    ...(options ? [options] : []),
  ];
  const start = `const ${LowerCamel(variable)} = await zoneless.${call}(`;
  const together = `${start}${args
    .map((arg) => NodeLiteral(arg, ''))
    .join(', ')});`;
  const fits =
    together.split('\n')[0].length <= NODE_LINE_LENGTH &&
    (args.length === 1 || !together.includes('\n'));
  const statement = fits
    ? together
    : [
        start,
        args.map((arg) => `${INDENT}${NodeLiteral(arg, INDENT)}`).join(',\n'),
        ');',
      ].join('\n');
  return [NODE_INIT, '', statement].join('\n');
}

const PYTHON_LINE_LENGTH = 88;

/** A value as Python writes it, on one line. */
function PythonInline(value: unknown): string {
  if (value === null) {
    return 'None';
  }
  if (typeof value === 'boolean') {
    return value ? 'True' : 'False';
  }
  if (Array.isArray(value)) {
    return `[${value.map(PythonInline).join(', ')}]`;
  }
  if (typeof value !== 'object') {
    return JSON.stringify(value);
  }
  const entries = Object.entries(value).map(
    ([key, item]) => `${JSON.stringify(key)}: ${PythonInline(item)}`
  );
  return `{${entries.join(', ')}}`;
}

/**
 * A value as Python writes it at an indent: on one line if what comes before
 * it on the line leaves room, and otherwise with an item on each line.
 */
function PythonLiteral(value: unknown, indent: string, before = 0): string {
  const inline = PythonInline(value);
  const isCollection = typeof value === 'object' && value !== null;
  // The comma after the value is on its line too.
  return !isCollection ||
    indent.length + before + inline.length < PYTHON_LINE_LENGTH
    ? inline
    : PythonOpened(value, indent);
}

/** A dictionary or a list with an item on each line. */
function PythonOpened(value: object, indent: string): string {
  const inner = `${indent}${INDENT}`;
  const items = Array.isArray(value)
    ? value.map((item) => PythonLiteral(item, inner))
    : Object.entries(value).map(([key, item]) => {
        const start = `${JSON.stringify(key)}: `;
        return `${start}${PythonLiteral(item, inner, start.length)}`;
      });
  const [open, close] = Array.isArray(value) ? '[]' : '{}';
  return [
    open,
    ...items.map((item) => `${inner}${item},`),
    `${indent}${close}`,
  ].join('\n');
}

/**
 * Laid out as the examples of Stripe's docs are: on one line if it fits.
 * Otherwise a call with its parameters alone opens their dictionary, and a
 * call with more has an argument on each line.
 */
function PythonExample(
  call: string,
  variable: string,
  request: Request
): string {
  const { ids, params } = request;
  const start = `${variable} = client.v1.${call}(`;
  const given = Options(request, {
    account: 'zoneless_account',
    idempotencyKey: 'idempotency_key',
  });
  const options = given && PythonInline(given);
  const args = [
    ...ids.map((id) => JSON.stringify(id)),
    ...(params ? [PythonInline(params)] : []),
    // Options follow the parameters, or are passed by name when there are none.
    ...(options ? [params ? options : `options=${options}`] : []),
  ];
  const oneLine = `${start}${args.join(', ')})`;
  const opened = `${start}${PythonOpened(params ?? {}, '')})`;
  const stacked = [
    start,
    ...ids.map((id) => `${INDENT}${JSON.stringify(id)},`),
    ...(params ? [`${INDENT}${PythonLiteral(params, INDENT)},`] : []),
    ...(options
      ? [`${INDENT}${params ? options : `options=${options}`},`]
      : []),
    ')',
  ].join('\n');
  const statement =
    oneLine.length <= PYTHON_LINE_LENGTH
      ? oneLine
      : params && args.length === 1
      ? opened
      : stacked;
  return [
    `client = ZonelessClient("${API_KEY}", base_url="${SDK_URL}")`,
    '',
    statement,
  ].join('\n');
}

const PHP_LINE_LENGTH = 80;

/** A string or a number as PHP writes it. */
function PhpScalar(value: unknown): string {
  return typeof value === 'string'
    ? `'${value.replace(/[\\']/g, '\\$&')}'`
    : JSON.stringify(value);
}

/**
 * A value as PHP writes it at an indent, laid out as the examples of
 * Stripe's docs are: an array with more than one item has an item on each
 * line, and so has an array that holds one, or that does not fit on its line.
 */
function PhpLiteral(value: unknown, indent: string, before = 0): string {
  if (typeof value !== 'object' || value === null) {
    return PhpScalar(value);
  }
  const inner = `${indent}${INDENT}`;
  const Items = (at: string, taken: number): string[] =>
    Array.isArray(value)
      ? value.map((item) => PhpLiteral(item, at, taken))
      : Object.entries(value).map(([key, item]) => {
          const start = `${PhpScalar(key)} => `;
          return `${start}${PhpLiteral(item, at, taken + start.length)}`;
        });
  // The brackets and what follows the array are on its line too.
  const [only, ...others] = Items(indent, before + 1);
  if (only === undefined) {
    return '[]';
  }
  const fits =
    indent.length + before + only.length + 4 <= PHP_LINE_LENGTH &&
    !only.includes('\n');
  return others.length === 0 && fits
    ? `[${only}]`
    : [
        '[',
        ...Items(inner, 0).map((item) => `${inner}${item},`),
        `${indent}]`,
      ].join('\n');
}

/**
 * The PHP SDK takes the IDs, then an array of parameters, then an array of
 * options. A call that does not fit on a line has an argument on each line.
 */
function PhpExample(call: string, variable: string, request: Request): string {
  const { ids, params } = request;
  const options = Options(request, {
    account: 'zoneless_account',
    idempotencyKey: 'idempotency_key',
  });
  const start = `$${LowerCamel(variable)} = $zoneless->${call}(`;
  const args: unknown[] = [
    ...ids,
    ...(params || options ? [params ?? {}] : []),
    ...(options ? [options] : []),
  ];
  const together = `${start}${args
    .map((arg) => PhpLiteral(arg, '', start.length))
    .join(', ')});`;
  const firstLine = together.split('\n')[0];
  // A call with its parameters alone opens their array on its own line.
  const fits =
    firstLine.length <= PHP_LINE_LENGTH &&
    (args.length === 1 || !together.includes('\n'));
  const statement = fits
    ? together
    : [
        start,
        args.map((arg) => `${INDENT}${PhpLiteral(arg, INDENT)}`).join(',\n'),
        ');',
      ].join('\n');
  return [
    `$zoneless = new \\Zoneless\\ZonelessClient(${PhpLiteral(
      { api_key: API_KEY, api_base: SDK_URL },
      ''
    )});`,
    '',
    statement,
  ].join('\n');
}

/** One request in every language the docs show: cURL, and each SDK. */
function ExampleTabs(
  service: Service,
  method: Method,
  variable: string,
  request: Request
): CodeBlock['tabs'] {
  return [
    { id: 'curl', label: 'cURL', code: CurlExample(method, request) },
    {
      id: 'node',
      label: 'Node.js',
      code: NodeExample(NodeCall(service, method), variable, method, request),
    },
    {
      id: 'python',
      label: 'Python',
      code: PythonExample(PythonCall(service, method), variable, request),
    },
    {
      id: 'php',
      label: 'PHP',
      code: PhpExample(PhpCall(service, method), variable, request),
    },
  ];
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
  /** The page of each object that has one, by its schema in the spec. */
  private readonly objectPages: Map<string, { name: string; href: string }>;

  constructor(private readonly spec: Spec) {
    this.services = BuildSdkServices(spec).all;
    this.objectPages = new Map(
      this.services.flatMap((service) => {
        const [tag] = service.methods[0]?.operation.tags ?? [];
        return service.kind === 'resource' && service.component && tag
          ? [[service.component, this.ObjectPageOf(tag)] as const]
          : [];
      })
    );
    this.attributes = new Attributes(
      spec.components.schemas,
      // `See the Subscription object.`, linked to that object's page.
      new Map(
        [...this.objectPages].map(([component, { name, href }]) => [
          component,
          `See the <a href="${href}">${name} object</a>.`,
        ])
      )
    );
  }

  private ObjectPageOf(tag: string): { name: string; href: string } {
    const described = this.spec.tags.find(({ name }) => name === tag);
    return {
      name: described?.['x-zoneless-object-name'] ?? Singular(tag),
      href: `/${GroupId(tag)}/object`,
    };
  }

  /**
   * One file of pages for each resource the spec describes, one of the
   * examples the guides show, and one of the errors the SDKs raise.
   */
  Files(): Map<string, string> {
    return new Map([
      ...this.spec.tags.map((tag): [string, string] => [
        `${GroupId(tag.name)}.ts`,
        this.File(tag),
      ]),
      [GUIDE_EXAMPLES_FILE, this.GuideExamplesFile()],
      [SDK_ERRORS_FILE, this.SdkErrorsFile()],
    ]);
  }

  /** The error each SDK raises for a response, in the order the rules of the spec try them. */
  private SdkErrorsFile(): string {
    const { rules, fallback } = this.spec['x-zoneless-errors'];
    const List = (items: (number | string)[]): string =>
      items.length > 1
        ? `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`
        : String(items[0]);
    const When = (error: SdkError): string => {
      const mine = rules.filter((rule) => rule.error === error);
      const types = mine.flatMap(({ type }) =>
        type ? [`<code>${type}</code>`] : []
      );
      const statuses = mine.flatMap(({ status }) => (status ? [status] : []));
      const response = `${List(statuses)} response`;
      const parts = [
        ...(types.length > 0 ? [`an error of type ${List(types)}`] : []),
        ...(statuses.length > 0
          ? [types.length > 0 ? `any other ${response}` : `a ${response}`]
          : []),
        ...(error === fallback ? ['any other response'] : []),
      ];
      return `Raised for ${parts.join(', and for ')}.`;
    };
    const errors = [...new Set([...rules.map(({ error }) => error), fallback])];
    const attributes: Attribute[] = errors.map((error) => ({
      name: NodeError(error),
      type: 'class',
      description: `${SDK_ERROR_DESCRIPTIONS[error]} ${When(
        error
      )} In Python it is <code>zoneless.${PythonError(
        error
      )}</code>, and in PHP <code>\\Zoneless\\Exception\\${PhpError(
        error
      )}</code>.`,
    }));
    return Format(
      [
        HEADER,
        `import type { Attribute } from '../types';`,
        '',
        '/** The error an SDK raises for a response. An SDK raises the first that fits. */',
        `export const SDK_ERRORS: Attribute[] = ${JSON.stringify(attributes)};`,
      ].join('\n')
    );
  }

  /** The requests of `guide-examples.ts`, each in every language. */
  private GuideExamplesFile(): string {
    const examples = Object.entries(GUIDE_EXAMPLES).map(([id, example]) => {
      const [httpMethod, path] = example.operation.split(' ');
      const found = this.services
        .flatMap((service) =>
          service.methods.map((method) => ({ service, method }))
        )
        .find(
          ({ method }) =>
            method.httpMethod === httpMethod && method.path === path
        );
      if (!found) {
        throw new Error(
          `${id} is for ${example.operation}, which is not in the spec`
        );
      }
      const { service, method } = found;
      if ((example.ids ?? []).length !== method.pathParams.length) {
        throw new Error(`${id} needs an ID for each of ${method.pathParams}`);
      }
      const { variable, ids = [], params, account, idempotencyKey } = example;
      const request = { ids, params, account, idempotencyKey };
      const tabs = ExampleTabs(service, method, variable, request);
      // An SDK's example builds the client, leaves a line empty, then calls.
      const CallAlone = (code: string): string =>
        code.slice(code.indexOf('\n\n') + 2);
      return [
        id,
        tabs.map((tab) => ({
          ...tab,
          code:
            example.continues && tab.id !== 'curl'
              ? CallAlone(tab.code)
              : tab.code,
        })),
      ] as const;
    });
    return Format(
      [
        HEADER,
        `import type { CodeTab } from '../../../../components/code-snippet/code-snippet';`,
        '',
        '/** The examples of the guides that are one request, by the name each has in `guide-examples.ts`. */',
        `export const GUIDE_EXAMPLES = ${JSON.stringify(
          Object.fromEntries(examples)
        )} satisfies Record<string, CodeTab[]>;`,
      ].join('\n')
    );
  }

  private File(tag: Tag): string {
    const methods = this.services
      .flatMap((service) =>
        service.methods
          .filter((method) => method.operation.tags[0] === tag.name)
          .map((method) => ({ service, method }))
      )
      .sort((a, b) => PageOrder(a.method) - PageOrder(b.method));
    const component =
      methods[0].service.component ?? methods[0].method.component;
    const objectTitle = `The ${tag['x-zoneless-object-name']} object`;
    const subsection: DocSubSection = {
      id: GroupId(tag.name),
      title: tag.name,
      children: [
        { id: 'object', title: objectTitle },
        ...methods.map(({ service, method }) => ({
          id: PageId(tag, service, method),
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
    // The events resource also lists the types of event there are.
    if (component === EVENT_COMPONENT) {
      const types = this.EventTypesPage();
      subsection.children?.push({ id: types.id, title: types.title });
      pages.push(types);
    }
    const missing = Object.keys(EXTRA_SECTIONS[subsection.id] ?? {}).filter(
      (pageId) => !pages.some((page) => page.id === pageId)
    );
    if (missing.length > 0) {
      throw new Error(
        `reference-layout.ts has sections for ${subsection.id}/${missing.join(
          ', '
        )}, which is not a page`
      );
    }
    const constant = GroupId(tag.name).replace(/-/g, '_').toUpperCase();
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
    methods: { service: Service; method: Method }[]
  ): DocPage {
    const [description, ...paragraphs] = Paragraphs(tag.description);
    const events = this.Events(component);
    return {
      id: 'object',
      title,
      description,
      ...(tag.externalDocs && { stripeDocsUrl: tag.externalDocs.url }),
      endpoints: methods.map(({ service, method }) => ({
        method: Verb(method),
        path: DocsPath(method.path),
        pageId: PageId(tag, service, method),
        title: method.operation.summary,
      })),
      ...(events.length > 0 && { events }),
      sections: [
        {
          left: [
            ...Callouts(tag['x-zoneless-notes']),
            ...ParagraphBlocks(paragraphs),
            { type: 'heading', level: 2, text: 'Attributes' },
            AttributesBlockOf(
              this.attributes.Of({ $ref: component }, false, [component]),
              GroupId(tag.name),
              'object'
            ),
          ],
          right: [
            {
              type: 'object',
              title: title.toUpperCase(),
              code: JSON.stringify(this.Sample(component), null, 2),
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
    const pageId = PageId(tag, service, method);
    // An endpoint Stripe does not have can return an object of its own.
    const returnsOwnObject =
      !this.spec.components.schemas[method.component].examples;
    const variable = this.ReturnsDeleted(method)
      ? 'deleted'
      : service.kind === 'list'
      ? service.attribute
      : returnsOwnObject
      ? 'result'
      : Snake(Camel(method.isList ? tag.name : tag['x-zoneless-object-name']));
    const endpoint = { method: Verb(method), path: DocsPath(method.path) };
    const Code = (request: Request): CodeBlock => ({
      type: 'code',
      endpoint,
      tabs: ExampleTabs(service, method, variable, request),
    });
    const more = (operation['x-zoneless-examples'] ?? []).map(
      (example): DocPageSection => ({
        left: [
          { type: 'heading', level: 3, text: example.title },
          ...ParagraphBlocks(Paragraphs(example.description)),
        ],
        right: [Code(RequestOf(method, example))],
      })
    );

    return {
      id: pageId,
      title: operation.summary,
      description,
      ...(operation.externalDocs && {
        stripeDocsUrl: operation.externalDocs.url,
      }),
      endpoints: [endpoint],
      sections: [
        {
          left: [
            ...Callouts(operation['x-zoneless-notes']),
            ...ParagraphBlocks(paragraphs),
            { type: 'heading', level: 2, text: 'Parameters' },
            parameters.length > 0
              ? {
                  ...AttributesBlockOf(parameters, GroupId(tag.name), pageId),
                  parameters: true,
                }
              : { type: 'paragraph', text: 'No parameters.' },
            { type: 'heading', level: 2, text: 'Returns' },
            ...ParagraphBlocks(this.Returns(method)),
            ...(returnsOwnObject
              ? [
                  {
                    type: 'heading',
                    level: 3,
                    text: method.isList
                      ? 'Item attributes'
                      : 'Response attributes',
                  } as const,
                  AttributesBlockOf(
                    this.attributes.Of({ $ref: method.component }, false, [
                      method.component,
                    ]),
                    GroupId(tag.name),
                    `${pageId}:response`
                  ),
                ]
              : []),
          ],
          right: [
            Code(MainRequest(method)),
            {
              type: 'object',
              title: 'RESPONSE',
              code: JSON.stringify(this.Response(method), null, 2),
            },
          ],
        },
        ...more,
        ...(EXTRA_SECTIONS[GroupId(tag.name)]?.[pageId] ?? []),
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

  /** The events whose payload is this object. */
  private Events(component: string): Attribute[] {
    return Object.entries(this.spec.webhooks ?? {})
      .filter(([, { post }]) => EventPayload(post) === component)
      .map(([name, { post }]) => ({
        name,
        type: 'event',
        description: Html(post.description),
      }));
  }

  /** Every type of event, with the object it carries in `data.object`. */
  private EventTypesPage(): DocPage {
    const attributes = Object.entries(this.spec.webhooks ?? {}).map(
      ([name, { post }]): Attribute => {
        const payload = EventPayload(post) ?? 'object';
        const page = this.objectPages.get(payload);
        const article = /^[AEIOU]/.test(page?.name ?? '') ? 'an' : 'a';
        const carries = page
          ? ` <code>data.object</code> is ${article} <a href="${page.href}">${page.name}</a>.`
          : '';
        return {
          name,
          type: page?.name ?? payload,
          description: `${
            post['x-zoneless-extension'] ? `${EXTENSION_LABEL} ` : ''
          }${Html(post.description)}${carries}`,
        };
      }
    );
    return {
      id: 'types',
      title: 'Types of events',
      description:
        'This is a list of all the event types currently supported by Zoneless. Events use the resource.event naming convention.',
      sections: [
        {
          left: [
            { type: 'heading', level: 2, text: 'Event types' },
            { type: 'attributes', title: 'Event types', attributes },
          ],
        },
      ],
    };
  }

  /** What the spec says the call returns, or a sentence naming the object. */
  private Returns(method: Method): string[] {
    const description = this.SuccessResponse(method).description;
    if (description && description !== NO_RETURNS) {
      return Paragraphs(description);
    }
    const article = /^[AEIOU]/.test(method.component) ? 'an' : 'a';
    return [
      `Returns ${article} <code>${method.component}</code> object if the call succeeds.`,
    ];
  }

  private SuccessResponse(method: Method): Operation['responses'][string] {
    const [, response] =
      Object.entries(method.operation.responses).find(
        ([code]) => code !== 'default'
      ) ?? [];
    return response ?? {};
  }

  /** True for a delete that answers with the object's ID and `deleted: true`. */
  private ReturnsDeleted(method: Method): boolean {
    const schema = this.SuccessResponse(method).content?.[JSON_CONTENT].schema;
    return Boolean(
      this.attributes.Resolve(schema ?? {}).properties?.['deleted']
    );
  }

  private Response(method: Method): object {
    const own = this.SuccessResponse(method).content?.[JSON_CONTENT].example;
    if (own) {
      return own as object;
    }
    const sample = this.Sample(method.component);
    if (method.isList) {
      return {
        object: 'list',
        url: method.path,
        has_more: false,
        data: [sample],
      };
    }
    return this.ReturnsDeleted(method)
      ? { id: sample['id'], object: sample['object'], deleted: true }
      : sample;
  }

  private Sample(component: string): Record<string, unknown> {
    const [example] = this.spec.components.schemas[component].examples ?? [];
    if (!example) {
      throw new Error(`${component} has no example object`);
    }
    return example as Record<string, unknown>;
  }
}

/** The schema of the object an event carries in `data.object`. */
function EventPayload(event: Operation): string | undefined {
  const parts = event.requestBody?.content[JSON_CONTENT].schema.allOf ?? [];
  return parts
    .map((part) =>
      RefName(part.properties?.['data']?.properties?.['object'] ?? {})
    )
    .find(Boolean);
}

function Verb(method: Method): 'GET' | 'POST' | 'DELETE' {
  return method.httpMethod.toUpperCase() as 'GET' | 'POST' | 'DELETE';
}

const PAGE_ORDER = ['create', 'update', 'retrieve', 'list', 'delete'];

/**
 * Where a method's page comes among its resource's pages: the usual five
 * first, then the resource's other actions, then what only Zoneless has.
 */
function PageOrder(method: Method): number {
  // Canceling a subscription is how it is deleted.
  const usual = PAGE_ORDER.indexOf(
    method.httpMethod === 'delete' ? 'delete' : method.name
  );
  if (usual >= 0) {
    return usual;
  }
  return PAGE_ORDER.length + (method.operation['x-zoneless-extension'] ? 1 : 0);
}

/**
 * The page of a method: its name, unless the page has long had another
 * address. A list below an item is named after what it lists.
 */
function PageId(tag: Tag, service: Service, method: Method): string {
  const name =
    service.kind === 'list'
      ? service.attribute.replace(/_/g, '-')
      : method.name;
  return PAGE_IDS[GroupId(tag.name)]?.[name] ?? name;
}

/** `/v1/accounts/:account/login_links`, the way the docs write a path. */
function DocsPath(path: string): string {
  return path.replace(/\{(\w+)\}/g, ':$1');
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
