import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import {
  BuildSdkServices,
  PythonError,
  SdkErrorRules,
  SdkService,
} from '@zoneless/openapi';

/**
 * Generates the Python SDK's services, parameter types and resource classes
 * from the OpenAPI spec, in the shape of Stripe's Python SDK.
 *
 * Usage: npx nx run python-sdk:generate, or python-sdk:check to compare
 * the files on disk with what would be generated.
 */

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
  'x-zoneless-extension'?: boolean;
}

interface Parameter {
  $ref?: string;
  name: string;
  in: string;
  required: boolean;
  description?: string;
  schema: Schema;
  style?: string;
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

/** A generated class and its package: none, or a namespace such as `checkout`. */
interface Resource {
  name: string;
  package: string;
}

interface Endpoint {
  httpMethod: string;
  path: string;
  operation: Operation;
}

interface Method extends Endpoint {
  name: string;
  pathParams: string[];
  paramsClass: string;
  resource: Resource;
  returns: string;
}

interface Service {
  /** `persons` in `client.v1.accounts.persons`. */
  attribute: string;
  /** The class name without `Service`, which also starts its parameter classes. */
  name: string;
  package: string;
  methods: Method[];
  children: Service[];
}

/** Component schemas whose class has another name in Stripe's SDK. */
const CLASS_NAMES: Record<string, string> = {
  CheckoutSessionLineItem: 'LineItem',
  TopUp: 'Topup',
};

/** What a method returns when its response has no `object` value to tell its class by. */
const UNTYPED: Resource = { name: 'ZonelessObject', package: '' };

const ROOT = join(__dirname, '../../..');
const PACKAGE = join(ROOT, 'sdks/python/zoneless');
const HEADER = '# File generated from the OpenAPI spec. Do not edit.\n';
const JSON_CONTENT = 'application/json';

const spec: Spec = JSON.parse(
  readFileSync(join(ROOT, 'libs/openapi/openapi.json'), 'utf8')
);

function Camel(snake: string): string {
  return snake
    .split(/[_\s]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function Snake(pascal: string): string {
  return pascal.replace(/(?<!^)([A-Z])/g, '_$1').toLowerCase();
}

/** `custom_fields` holds `CustomField`s, and `tax_id_data` holds `TaxIdDatum`s. */
function Singular(snake: string): string {
  if (snake.endsWith('data')) {
    return `${snake.slice(0, -4)}datum`;
  }
  if (snake.endsWith('xes')) {
    return snake.slice(0, -2);
  }
  if (snake.endsWith('ies')) {
    return `${snake.slice(0, -3)}y`;
  }
  return snake.endsWith('s') && !snake.endsWith('ss')
    ? snake.slice(0, -1)
    : snake;
}

/** `zoneless._customer`, or `zoneless.checkout._session` inside a namespace. */
function Module(root: string, packageName: string, file: string): string {
  return [root, packageName, file].filter(Boolean).join('.');
}

function ResourceModule(resource: Resource): string {
  return Module('zoneless', resource.package, `_${Snake(resource.name)}`);
}

function ServiceModule(service: Service): string {
  return Module('zoneless', service.package, `_${Snake(service.name)}_service`);
}

function ParamsModule(method: Method, service: Service): string {
  return Module(
    'zoneless.params',
    service.package,
    `_${Snake(method.paramsClass)}`
  );
}

/** `zoneless.checkout._session` is written to `checkout/_session.py`. */
function FileOf(module: string): string {
  return `${module.split('.').slice(1).join('/')}.py`;
}

function Docstring(text: string | undefined, indent: string): string {
  if (!text) {
    return '';
  }
  const escaped = text.replace(/\\/g, '\\\\').replace(/"""/g, '\\"\\"\\"');
  return `${indent}"""\n${indent}${escaped
    .split('\n')
    .join(`\n${indent}`)}\n${indent}"""\n`;
}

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

function Literal(values: unknown[]): string {
  return `Literal[${values.map((value) => JSON.stringify(value)).join(', ')}]`;
}

/** Splits a schema into its non-null alternatives and whether null is allowed. */
function Alternatives(schema: Schema): {
  options: Schema[];
  nullable: boolean;
} {
  const options = (schema.anyOf ?? [schema]).flatMap((option) => {
    const types = [option.type ?? []].flat();
    if (types.length > 1) {
      return types.map((type) => ({
        ...option,
        type,
        enum: option.enum?.filter((value) => value !== null),
      }));
    }
    return [option];
  });
  return {
    options: options.filter((option) => option.type !== 'null'),
    nullable: options.some((option) => option.type === 'null'),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Extensions
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The parameters and fields the spec flags as Zoneless extensions, by the
 * class that has them. Everything inside a flagged object is one too. The
 * tests read them, to tell what Stripe's SDK is not expected to have.
 */
const extensionParams = new Map<string, Set<string>>();
const extensionFields = new Map<string, Set<string>>();

function NoteExtension(
  found: Map<string, Set<string>>,
  className: string,
  key: string
): void {
  found.set(className, (found.get(className) ?? new Set()).add(key));
}

function ExtensionsFile(): string {
  const Dict = (name: string, found: Map<string, Set<string>>): string[] => [
    `${name} = {`,
    ...[...found.keys()].sort().map(
      (className) =>
        `    "${className}": {${[...(found.get(className) ?? [])]
          .sort()
          .map((key) => `"${key}"`)
          .join(', ')}},`
    ),
    '}',
  ];
  return [
    HEADER,
    '# The parameters and fields the spec flags as Zoneless extensions, by the',
    '# class that has them. Everything inside a flagged object is one too.',
    ...Dict('EXTENSION_PARAMS', extensionParams),
    '',
    ...Dict('EXTENSION_FIELDS', extensionFields),
    '',
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Parameter types
// ─────────────────────────────────────────────────────────────────────────────

class ParamsFile {
  readonly names: string[] = [];
  private readonly classes: string[] = [];

  /** `packagePrefix` is `checkout.` for a class of the `checkout` package. */
  constructor(
    rootName: string,
    schema: Schema,
    private readonly packagePrefix = ''
  ) {
    this.AddClass(rootName, schema, false);
  }

  Render(): string {
    return [
      HEADER,
      'from typing import Dict, List, Union',
      '',
      'from typing_extensions import Literal, NotRequired, TypedDict',
      '',
      '',
      this.classes.join('\n\n'),
    ].join('\n');
  }

  private AddClass(name: string, schema: Schema, isExtension: boolean): void {
    if (this.names.includes(name)) {
      throw new Error(`Two parameter classes are named ${name}`);
    }
    this.names.push(name);
    const required = schema.required ?? [];
    const index = this.classes.push('') - 1;
    const fields = Object.entries(schema.properties ?? {}).map(
      ([key, property]) => {
        const flagged =
          isExtension || property['x-zoneless-extension'] === true;
        if (flagged) {
          NoteExtension(extensionParams, `${this.packagePrefix}${name}`, key);
        }
        const type = this.TypeOf(
          property,
          `${name}${Camel(key)}`,
          name,
          key,
          flagged
        );
        const annotation = required.includes(key)
          ? type
          : `NotRequired[${type}]`;
        return `    ${key}: ${annotation}\n${Docstring(
          property.description,
          '    '
        )}`;
      }
    );
    this.classes[index] = `class ${name}(TypedDict):\n${
      fields.length > 0 ? fields.join('') : '    pass\n'
    }`;
  }

  private TypeOf(
    schema: Schema,
    nestedName: string,
    parent: string,
    key: string,
    isExtension: boolean
  ): string {
    const { options } = Alternatives(schema);
    const types = options.map((option) => {
      if (option.const !== undefined) {
        return Literal([option.const]);
      }
      if (option.enum) {
        return Literal(option.enum);
      }
      if (option.type === 'array') {
        const itemName = `${parent}${Camel(Singular(key))}`;
        return `List[${this.TypeOf(
          option.items ?? {},
          itemName,
          parent,
          key,
          isExtension
        )}]`;
      }
      if (option.properties && Object.keys(option.properties).length > 0) {
        this.AddClass(nestedName, option, isExtension);
        return `"${nestedName}"`;
      }
      if (typeof option.additionalProperties === 'object') {
        const value = this.TypeOf(
          option.additionalProperties,
          nestedName,
          parent,
          key,
          isExtension
        );
        return `Dict[str, ${value}]`;
      }
      return PRIMITIVES[String(option.type)] ?? 'object';
    });
    const unique = [...new Set(types)];
    return unique.length === 1 ? unique[0] : `Union[${unique.join(', ')}]`;
  }
}

const PRIMITIVES: Record<string, string> = {
  string: 'str',
  integer: 'int',
  number: 'float',
  boolean: 'bool',
  object: 'Dict[str, object]',
};

/** Query parameters and body fields as one object schema. */
function ParamsSchema(operation: Operation): Schema {
  const body = operation.requestBody?.content[JSON_CONTENT].schema;
  const query = (operation.parameters ?? []).filter(
    (parameter) => parameter.in === 'query'
  );
  return {
    properties: {
      ...Object.fromEntries(
        query.map((parameter) => [
          parameter.name,
          { ...parameter.schema, description: parameter.description },
        ])
      ),
      ...body?.properties,
    },
    required: [
      ...query.filter((parameter) => parameter.required).map((p) => p.name),
      ...(body?.required ?? []),
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Resource classes
// ─────────────────────────────────────────────────────────────────────────────

class ResourceFile {
  private readonly imports = new Set<string>();

  /** `resources` maps each generated component schema to its class. */
  constructor(
    private readonly component: string,
    private readonly resources: Map<string, Resource>
  ) {}

  Render(): string {
    const name = this.resources.get(this.component)?.name;
    const schema = spec.components.schemas[this.component];
    const objectName = ObjectName(schema);
    const hasDeleted = Object.values(spec.components.schemas).some(
      (other) =>
        other !== schema &&
        ObjectName(other) === objectName &&
        other.properties?.['deleted']
    );
    const deleted = hasDeleted
      ? `    deleted: Optional[Literal[True]]\n${Docstring(
          'Always true for a deleted object',
          '    '
        )}`
      : '';
    const resource = this.resources.get(this.component);
    const body = this.ClassBody(
      schema,
      '    ',
      `${resource?.package ? `${resource.package}.` : ''}${name}`,
      false,
      [
        `    OBJECT_NAME: ClassVar[Literal["${objectName}"]] = "${objectName}"\n`,
      ],
      [deleted]
    );
    return [
      HEADER,
      'from typing import ClassVar, Dict, List, Optional, Union',
      '',
      'from typing_extensions import TYPE_CHECKING, Literal',
      '',
      'from zoneless._list_object import ListObject',
      'from zoneless._zoneless_object import ZonelessObject',
      ...(this.imports.size > 0
        ? ['', 'if TYPE_CHECKING:', ...[...this.imports].sort()]
        : []),
      '',
      '',
      `class ${name}(ZonelessObject):`,
      `${Docstring(schema.description, '    ')}${body}`,
    ].join('\n');
  }

  /** Nested classes first, then the fields, then the map of nested classes. */
  private ClassBody(
    schema: Schema,
    indent: string,
    path: string,
    isExtension: boolean,
    prelude: string[] = [],
    extraFields: string[] = []
  ): string {
    const nested: string[] = [];
    const inner: string[] = [];
    const fields = Object.entries(schema.properties ?? {}).map(
      ([key, property]) => {
        const flagged =
          isExtension || property['x-zoneless-extension'] === true;
        if (flagged) {
          NoteExtension(extensionFields, path, key);
        }
        const type = this.TypeOf(property, key, indent, nested, inner, {
          path,
          isExtension: flagged,
        });
        return `${indent}${key}: ${type}\n${Docstring(
          property.description,
          indent
        )}`;
      }
    );
    const innerTypes =
      inner.length > 0
        ? `${indent}_inner_class_types = {${inner.join(', ')}}\n`
        : '';
    return [...prelude, ...nested, ...fields, ...extraFields, innerTypes].join(
      ''
    );
  }

  private TypeOf(
    schema: Schema,
    key: string,
    indent: string,
    nested: string[],
    inner: string[],
    within: { path: string; isExtension: boolean }
  ): string {
    const { options, nullable } = Alternatives(schema);
    // One of several objects is told apart by its `object` field alone, so
    // an alternative without one has no class of its own.
    const isOneOfMany =
      options.filter((option) => Resolve(option).properties).length > 1;
    const types = options.map((option) =>
      isOneOfMany && !ObjectName(option)
        ? 'ZonelessObject'
        : this.OptionType(option, key, indent, nested, inner, within)
    );
    const unique = [...new Set(types)];
    const type =
      unique.length === 1 ? unique[0] : `Union[${unique.join(', ')}]`;
    return nullable ? `Optional[${type}]` : type;
  }

  private OptionType(
    option: Schema,
    key: string,
    indent: string,
    nested: string[],
    inner: string[],
    within: { path: string; isExtension: boolean }
  ): string {
    const resolved = Resolve(option);
    if (resolved.enum) {
      return Literal(resolved.enum);
    }
    if (resolved.type === 'array') {
      const item = this.TypeOf(
        resolved.items ?? {},
        Singular(key),
        indent,
        nested,
        [],
        within
      );
      if (item === Camel(Singular(key))) {
        inner.push(`"${key}": ${item}`);
      }
      return `List[${item}]`;
    }
    const objectName = ObjectName(resolved);
    if (objectName === 'list') {
      const items = resolved.properties?.['data']?.items ?? {};
      return `ListObject[${this.ResourceType(items)}]`;
    }
    if (objectName && RefName(option)) {
      return this.ResourceType(option);
    }
    if (resolved.properties && Object.keys(resolved.properties).length > 0) {
      const name = Camel(key);
      const body = this.ClassBody(
        resolved,
        `${indent}    `,
        `${within.path}.${name}`,
        within.isExtension
      );
      const rendered = `${indent}class ${name}(ZonelessObject):\n${body}\n`;
      if (nested.some((other) => other.startsWith(`${indent}class ${name}(`))) {
        if (!nested.includes(rendered)) {
          throw new Error(`${this.component} nests two classes named ${name}`);
        }
      } else {
        nested.push(rendered);
      }
      inner.push(`"${key}": ${name}`);
      return name;
    }
    if (typeof resolved.additionalProperties === 'object') {
      const value = this.TypeOf(
        resolved.additionalProperties,
        key,
        indent,
        nested,
        [],
        within
      );
      return `Dict[str, ${value}]`;
    }
    return PRIMITIVES[String(resolved.type)] ?? 'object';
  }

  /**
   * Another resource's class when it is generated, and the base class when not.
   * Resources refer to each other, so the class is imported for type checking
   * only and named in quotes.
   */
  private ResourceType(schema: Schema): string {
    const resource = this.resources.get(RefName(schema) ?? '');
    if (!resource) {
      return 'ZonelessObject';
    }
    if (resource !== this.resources.get(this.component)) {
      this.imports.add(
        `    from ${ResourceModule(resource)} import ${resource.name}`
      );
    }
    return `"${resource.name}"`;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Services
// ─────────────────────────────────────────────────────────────────────────────

/** The lines that give a service its child services, loaded on first use. */
function Subservices(children: Service[]): {
  imports: string[];
  table: string[];
  annotations: string[];
} {
  return {
    imports: children.map(
      (child) => `    from ${ServiceModule(child)} import ${child.name}Service`
    ),
    table: [
      '_subservices = {',
      ...children.map(
        (child) =>
          `    "${child.attribute}": ["${ServiceModule(child)}", "${
            child.name
          }Service"],`
      ),
      '}',
    ],
    annotations: children.map(
      (child) => `    ${child.attribute}: "${child.name}Service"`
    ),
  };
}

const SUBSERVICE_LOOKUP = [
  '    def __getattr__(self, name):',
  '        try:',
  '            import_from, service = _subservices[name]',
  '        except KeyError:',
  '            raise AttributeError(name) from None',
  '        service_class = getattr(import_module(import_from), service)',
  '        setattr(self, name, service_class(self._requestor))',
  '        return getattr(self, name)',
];

/** A method, or its `_async` twin, which awaits the same request. */
function MethodSource(method: Method, isAsync: boolean): string {
  const ids = method.pathParams.map((name) => `        ${name}: str,\n`);
  const url =
    method.pathParams.length > 0
      ? `"${method.path}".format(\n${method.pathParams
          .map((name) => `                    ${name}=sanitize_id(${name}),\n`)
          .join('')}                )`
      : `"${method.path}"`;
  const brackets = (method.operation.parameters ?? [])
    .filter(
      (parameter) =>
        parameter.in === 'query' &&
        parameter.schema.type === 'array' &&
        parameter.style === 'deepObject'
    )
    .map((parameter) => `"${parameter.name}"`);
  return [
    `    ${isAsync ? 'async ' : ''}def ${method.name}${
      isAsync ? '_async' : ''
    }(\n        self,\n${ids.join('')}${
      ids.length > 0 ? '        /,\n' : ''
    }        params: ${
      ParamsSchema(method.operation).required?.length
        ? `"${method.paramsClass}"`
        : `Optional["${method.paramsClass}"] = None`
    },\n        options: Optional["RequestOptions"] = None,\n    ) -> "${
      method.returns
    }":\n`,
    Docstring(
      `${method.operation.description}\n\nSee ${method.operation['x-zoneless-docs-url']}`,
      '        '
    ),
    `        return cast(\n            "${method.returns}",\n            ${
      isAsync ? 'await self._request_async' : 'self._request'
    }(\n                "${
      method.httpMethod
    }",\n                ${url},\n                base_address="api",\n                params=params,\n                options=options,\n${
      brackets.length > 0
        ? `                bracket_arrays=[${brackets.join(', ')}],\n`
        : ''
    }            ),\n        )\n`,
  ].join('');
}

function ServiceFile(service: Service): string {
  const { methods, children } = service;
  const subservices = Subservices(children);
  const resources = new Set(methods.map((method) => method.resource));
  const typeImports = [
    ...[...resources].map(
      (resource) =>
        `    from ${ResourceModule(resource)} import ${resource.name}`
    ),
    ...subservices.imports,
    ...(methods.length > 0
      ? [
          '    from zoneless._list_object import ListObject',
          '    from zoneless._request_options import RequestOptions',
        ]
      : []),
    ...methods.map(
      (method) =>
        `    from ${ParamsModule(method, service)} import (\n        ${
          method.paramsClass
        },\n    )`
    ),
  ];
  // What a service has beyond its endpoints is written by hand, in a class
  // the generated one inherits: `_payout_service_helpers.py`.
  const helpers = `${ServiceModule(service)}_helpers`;
  const hasHelpers = existsSync(join(PACKAGE, FileOf(helpers)));
  return [
    HEADER,
    ...(children.length > 0 ? ['from importlib import import_module'] : []),
    ...(methods.length > 0 ? ['from typing import Optional, cast'] : []),
    '',
    'from typing_extensions import TYPE_CHECKING',
    '',
    ...(hasHelpers
      ? [`from ${helpers} import ${service.name}ServiceHelpers`]
      : []),
    'from zoneless._service import ZonelessService',
    ...(methods.length > 0 ? ['from zoneless._util import sanitize_id'] : []),
    '',
    'if TYPE_CHECKING:',
    ...typeImports,
    ...(children.length > 0 ? ['', ...subservices.table] : []),
    '',
    '',
    `class ${service.name}Service(${
      hasHelpers ? `${service.name}ServiceHelpers, ` : ''
    }ZonelessService):`,
    ...(children.length > 0
      ? [...subservices.annotations, '', ...SUBSERVICE_LOOKUP, '']
      : []),
    methods
      .flatMap((method) => [
        MethodSource(method, false),
        MethodSource(method, true),
      ])
      .join('\n'),
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Package wiring
// ─────────────────────────────────────────────────────────────────────────────

function V1ServicesFile(services: Service[]): string {
  const subservices = Subservices(services);
  return [
    HEADER,
    'from importlib import import_module',
    '',
    'from typing_extensions import TYPE_CHECKING',
    '',
    'from zoneless._service import ZonelessService',
    '',
    'if TYPE_CHECKING:',
    ...subservices.imports,
    '',
    ...subservices.table,
    '',
    '',
    'class V1Services(ZonelessService):',
    ...subservices.annotations,
    '',
    '    @staticmethod',
    '    def has_service(name: str) -> bool:',
    '        return name in _subservices',
    '',
    ...SUBSERVICE_LOOKUP,
    '',
  ].join('\n');
}

function ObjectClassesFile(resources: Map<string, Resource>): string {
  const entries = [...resources].map(([component, resource]) => {
    const objectName = ObjectName(spec.components.schemas[component]);
    if (!objectName) {
      throw new Error(`${component} has no fixed \`object\` value`);
    }
    return `    "${objectName}": ("${ResourceModule(resource)}", "${
      resource.name
    }"),`;
  });
  return [
    HEADER,
    'from importlib import import_module',
    'from typing import Optional',
    '',
    "# Which class to build for each value of an object's `object` field.",
    '_OBJECT_CLASSES = {',
    '    "list": ("zoneless._list_object", "ListObject"),',
    ...entries,
    '}',
    '',
    '',
    'def get_object_class(name: str) -> Optional[type]:',
    '    entry = _OBJECT_CLASSES.get(name)',
    '    return getattr(import_module(entry[0]), entry[1]) if entry else None',
    '',
  ].join('\n');
}

/** `[module, class]` pairs as import lines, in the order of the class names. */
function Imports(classes: [string, string][]): string[] {
  return [...classes]
    .sort(([, a], [, b]) => a.localeCompare(b))
    .map(([module, name]) => `from ${module} import ${name} as ${name}`);
}

function InitFile(classes: [string, string][], namespaces: string[]): string {
  const exported = [
    'APIConnectionError',
    'APIError',
    'AuthenticationError',
    'CardError',
    'HTTPClient',
    'IdempotencyError',
    'InvalidRequestError',
    'ListObject',
    'PermissionError',
    'RateLimitError',
    'RequestOptions',
    'SignatureVerificationError',
    'Webhook',
    'WebhookSignature',
    'ZonelessClient',
    'ZonelessError',
    'ZonelessObject',
    ...classes.map(([, name]) => name),
    ...namespaces,
  ].sort();
  return [
    HEADER,
    'from zoneless import params as params',
    'from zoneless._client import ZonelessClient',
    'from zoneless._error import (',
    '    APIConnectionError,',
    '    APIError,',
    '    AuthenticationError,',
    '    CardError,',
    '    IdempotencyError,',
    '    InvalidRequestError,',
    '    PermissionError,',
    '    RateLimitError,',
    '    SignatureVerificationError,',
    '    ZonelessError,',
    ')',
    'from zoneless._http_client import HTTPClient',
    'from zoneless._list_object import ListObject',
    'from zoneless._request_options import RequestOptions',
    'from zoneless._webhook import Webhook, WebhookSignature',
    'from zoneless._zoneless_object import ZonelessObject',
    ...Imports(classes),
    ...namespaces.map((name) => `from zoneless import ${name} as ${name}`),
    '',
    `__all__ = [\n${exported.map((name) => `    "${name}",`).join('\n')}\n]`,
    '',
  ].join('\n');
}

/** A package's `params/__init__.py`: every class of each of its modules. */
function ParamsInitFile(
  modules: Map<string, string[]>,
  namespaces: string[]
): string {
  return `${HEADER}\n${[
    ...namespaces.map(
      (name) => `from zoneless.params import ${name} as ${name}`
    ),
    ...[...modules]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(
        ([module, names]) =>
          `from ${module} import (\n${names
            .map((name) => `    ${name} as ${name},\n`)
            .join('')})`
      ),
  ].join('\n')}\n`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The tree of services as Python classes, and the class of each component
 * schema they return. Where each service sits comes from `BuildSdkServices`.
 * This adds the names Stripe's Python SDK gives them:
 *
 * - `customers` is `CustomerService`, after the `Customer` it returns
 * - `checkout.sessions` is `SessionService`, in the `checkout` package
 * - `accounts.persons` is `AccountPersonService`
 * - `payment_links.line_items` is `PaymentLinkLineItemService`
 */
function BuildServices(): {
  services: Service[];
  resources: Map<string, Resource>;
} {
  const services: Service[] = [];
  const resources = new Map<string, Resource>();
  const built = new Map<SdkService<Operation>, Service>();

  const Register = (component: string, packageName: string): Resource => {
    const prefix = Camel(packageName);
    const name =
      CLASS_NAMES[component] ??
      (prefix && component.startsWith(prefix)
        ? component.slice(prefix.length)
        : component);
    const resource = resources.get(component) ?? {
      name,
      package: packageName,
    };
    resources.set(component, resource);
    return resource;
  };

  for (const sdk of BuildSdkServices(spec).all) {
    const parent = sdk.parent && built.get(sdk.parent);
    const service: Service = {
      attribute: sdk.attribute,
      name: Camel(Singular(sdk.attribute)),
      package: parent?.package ?? '',
      methods: [],
      children: [],
    };
    if (sdk.parent?.kind === 'namespace' && sdk.component) {
      service.package = sdk.parent.attribute;
      service.name = Register(sdk.component, service.package).name;
    } else if (parent) {
      // Below a resource: `AccountPerson`, `PaymentLinkLineItem`.
      service.name = `${parent.name}${service.name}`;
      if (sdk.component) {
        Register(sdk.component, '');
      }
    } else if (sdk.component) {
      service.name = Register(sdk.component, '').name;
    }
    (parent ? parent.children : services).push(service);
    built.set(sdk, service);

    for (const method of sdk.methods) {
      const resource = ObjectName(spec.components.schemas[method.component])
        ? resources.get(method.component) ?? Register(method.component, '')
        : UNTYPED;
      service.methods.push({
        ...method,
        paramsClass: `${service.name}${Camel(method.name)}Params`,
        resource,
        returns: method.isList ? `ListObject[${resource.name}]` : resource.name,
      });
    }
  }
  return { services, resources };
}

function Build(): Map<string, string> {
  const files = new Map<string, string>();
  const { services, resources } = BuildServices();
  const classes = new Map<string, [string, string][]>();
  const paramsModules = new Map<string, Map<string, string[]>>();
  const Export = (packageName: string, module: string, name: string): void => {
    classes.set(packageName, [
      ...(classes.get(packageName) ?? []),
      [module, name],
    ]);
  };

  const AddService = (service: Service): void => {
    const module = ServiceModule(service);
    files.set(FileOf(module), ServiceFile(service));
    Export(service.package, module, `${service.name}Service`);
    for (const method of service.methods) {
      const paramsModule = ParamsModule(method, service);
      const file = new ParamsFile(
        method.paramsClass,
        ParamsSchema(method.operation),
        service.package ? `${service.package}.` : ''
      );
      files.set(FileOf(paramsModule), file.Render());
      paramsModules.set(
        service.package,
        (paramsModules.get(service.package) ?? new Map()).set(
          paramsModule,
          file.names
        )
      );
    }
    service.children.forEach(AddService);
  };
  services.forEach(AddService);

  for (const [component, resource] of resources) {
    const module = ResourceModule(resource);
    files.set(FileOf(module), new ResourceFile(component, resources).Render());
    Export(resource.package, module, resource.name);
  }

  const namespaces = [...classes.keys()].filter(Boolean).sort();
  for (const namespace of namespaces) {
    files.set(
      `${namespace}/__init__.py`,
      `${HEADER}\n${Imports(classes.get(namespace) ?? []).join('\n')}\n`
    );
    files.set(
      `params/${namespace}/__init__.py`,
      ParamsInitFile(paramsModules.get(namespace) ?? new Map(), [])
    );
  }
  files.set('_error_rules.py', ErrorRulesFile(spec['x-zoneless-errors']));
  // Not part of the package: the tests read it.
  files.set('../tests/spec_extensions.py', ExtensionsFile());
  files.set('_v1_services.py', V1ServicesFile(services));
  files.set('_object_classes.py', ObjectClassesFile(resources));
  files.set(
    'params/__init__.py',
    ParamsInitFile(paramsModules.get('') ?? new Map(), namespaces)
  );
  files.set('__init__.py', InitFile(classes.get('') ?? [], namespaces));
  return files;
}

/** The rules that say which error a response is, with the names of the SDK's classes. */
function ErrorRulesFile({ rules, fallback }: SdkErrorRules): string {
  const Value = (value: number | string | undefined): string =>
    value === undefined ? 'None' : JSON.stringify(value);
  return [
    HEADER,
    '# Which error a response is, by its status and the type of its error:',
    '# (status, type, the name of the class). None stands for any status or',
    '# any type. The first rule that matches a response says so.',
    'ERROR_RULES = (',
    ...rules.map(
      ({ status, type, error }) =>
        `    (${Value(status)}, ${Value(type)}, "${PythonError(error)}"),`
    ),
    ')',
    '',
    '# The error for a response that no rule matches.',
    `FALLBACK_ERROR = "${PythonError(fallback)}"`,
    '',
  ].join('\n');
}

const check = process.argv.includes('--check');
const stale: string[] = [];
for (const [file, content] of Build()) {
  const path = join(PACKAGE, file);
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
    `Out of date: ${stale.join(', ')}. Run \`npx nx run python-sdk:generate\`.`
  );
  process.exit(1);
}
console.log(check ? 'Python SDK is up to date' : 'Generated the Python SDK');
