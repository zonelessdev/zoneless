import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Generates the Python SDK's services, parameter types and resource classes
 * from the OpenAPI spec, in the shape of Stripe's Python SDK.
 *
 * Usage: tsx Generate.ts [--check]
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
  tags: string[];
  parameters?: Parameter[];
  requestBody?: { content: Record<string, { schema: Schema }> };
  responses: Record<string, { content?: Record<string, { schema: Schema }> }>;
}

interface Spec {
  paths: Record<string, Record<string, Operation>>;
  components: { schemas: Record<string, Schema> };
}

interface Method {
  name: string;
  httpMethod: string;
  path: string;
  pathParams: string[];
  operation: Operation;
  paramsClass: string;
  returns: string;
}

/** The spec tags to generate. Every other resource is left for later. */
const RESOURCES = ['Customers'];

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
  if (snake.endsWith('ies')) {
    return `${snake.slice(0, -3)}y`;
  }
  return snake.endsWith('s') && !snake.endsWith('ss')
    ? snake.slice(0, -1)
    : snake;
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
// Parameter types
// ─────────────────────────────────────────────────────────────────────────────

class ParamsFile {
  private readonly classes: string[] = [];

  constructor(rootName: string, schema: Schema) {
    this.AddClass(rootName, schema);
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

  private AddClass(name: string, schema: Schema): void {
    const required = schema.required ?? [];
    const index = this.classes.push('') - 1;
    const fields = Object.entries(schema.properties ?? {}).map(
      ([key, property]) => {
        const type = this.TypeOf(property, `${name}${Camel(key)}`, name, key);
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
    key: string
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
          key
        )}]`;
      }
      if (option.properties && Object.keys(option.properties).length > 0) {
        this.AddClass(nestedName, option);
        return `"${nestedName}"`;
      }
      if (typeof option.additionalProperties === 'object') {
        const value = this.TypeOf(
          option.additionalProperties,
          nestedName,
          parent,
          key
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

  constructor(
    private readonly name: string,
    private readonly generated: Map<string, string>
  ) {}

  Render(): string {
    const schema = spec.components.schemas[this.name];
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
    const body = this.ClassBody(
      schema,
      '    ',
      [
        `    OBJECT_NAME: ClassVar[Literal["${objectName}"]] = "${objectName}"\n`,
      ],
      [deleted]
    );
    return [
      HEADER,
      'from typing import ClassVar, Dict, List, Optional, Union',
      '',
      'from typing_extensions import Literal',
      '',
      'from zoneless._list_object import ListObject',
      'from zoneless._zoneless_object import ZonelessObject',
      ...[...this.imports].sort(),
      '',
      '',
      `class ${this.name}(ZonelessObject):`,
      `${Docstring(schema.description, '    ')}${body}`,
    ].join('\n');
  }

  /** Nested classes first, then the fields, then the map of nested classes. */
  private ClassBody(
    schema: Schema,
    indent: string,
    prelude: string[] = [],
    extraFields: string[] = []
  ): string {
    const nested: string[] = [];
    const inner: string[] = [];
    const fields = Object.entries(schema.properties ?? {}).map(
      ([key, property]) => {
        const type = this.TypeOf(property, key, indent, nested, inner);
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
    inner: string[]
  ): string {
    const { options, nullable } = Alternatives(schema);
    const types = options.map((option) =>
      this.OptionType(option, key, indent, nested, inner)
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
    inner: string[]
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
        []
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
      const body = this.ClassBody(resolved, `${indent}    `);
      nested.push(`${indent}class ${name}(ZonelessObject):\n${body}\n`);
      inner.push(`"${key}": ${name}`);
      return name;
    }
    if (typeof resolved.additionalProperties === 'object') {
      const value = this.TypeOf(
        resolved.additionalProperties,
        key,
        indent,
        nested,
        []
      );
      return `Dict[str, ${value}]`;
    }
    return PRIMITIVES[String(resolved.type)] ?? 'object';
  }

  /** Another resource's class when it is generated, and the base class when not. */
  private ResourceType(schema: Schema): string {
    const name = RefName(schema);
    if (name === this.name) {
      return `"${name}"`;
    }
    const module = name && this.generated.get(name);
    if (!name || !module) {
      return 'ZonelessObject';
    }
    this.imports.add(`from zoneless.${module} import ${name}`);
    return name;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Services
// ─────────────────────────────────────────────────────────────────────────────

/** `create`, `retrieve`, `update`, `list` and `delete`, or the action's own name. */
function MethodName(httpMethod: string, path: string): string {
  const segments = path.split('/').slice(2);
  const last = segments[segments.length - 1];
  const onItem = last.startsWith('{');
  if (segments.length > 2 && !onItem) {
    return last.replace(/-/g, '_');
  }
  const names: Record<string, string> = onItem
    ? { get: 'retrieve', post: 'update', delete: 'delete' }
    : { get: 'list', post: 'create' };
  return names[httpMethod];
}

function ResponseType(operation: Operation): string {
  const success = Object.entries(operation.responses).find(
    ([code]) => code !== 'default'
  );
  const schema = success?.[1].content?.[JSON_CONTENT].schema ?? {};
  const items = schema.properties?.['data']?.items;
  const item = items ?? schema;
  // A deleted object is returned as its resource's class, with `deleted` set.
  const objectName = ObjectName(item);
  const resource = Object.entries(spec.components.schemas).find(
    ([, candidate]) =>
      ObjectName(candidate) === objectName && !candidate.properties?.['deleted']
  )?.[0];
  const name = resource ?? RefName(item) ?? 'ZonelessObject';
  return items ? `ListObject[${name}]` : name;
}

function ServiceFile(resource: string, methods: Method[]): string {
  const paramsImports = methods.map(
    (method) =>
      `    from zoneless.params._${Snake(
        method.paramsClass
      )} import (\n        ${method.paramsClass},\n    )`
  );
  const rendered = methods.map((method) => {
    const ids = method.pathParams.map((name) => `        ${name}: str,\n`);
    const url =
      method.pathParams.length > 0
        ? `"${method.path}".format(\n${method.pathParams
            .map(
              (name) => `                    ${name}=sanitize_id(${name}),\n`
            )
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
      `    def ${method.name}(\n        self,\n${ids.join('')}${
        ids.length > 0 ? '        /,\n' : ''
      }        params: Optional["${
        method.paramsClass
      }"] = None,\n        options: Optional["RequestOptions"] = None,\n    ) -> "${
        method.returns
      }":\n`,
      Docstring(method.operation.description, '        '),
      `        return cast(\n            "${
        method.returns
      }",\n            self._request(\n                "${
        method.httpMethod
      }",\n                ${url},\n                base_address="api",\n                params=params,\n                options=options,\n${
        brackets.length > 0
          ? `                bracket_arrays=[${brackets.join(', ')}],\n`
          : ''
      }            ),\n        )\n`,
    ].join('');
  });
  return [
    HEADER,
    'from typing import Optional, cast',
    '',
    'from typing_extensions import TYPE_CHECKING',
    '',
    'from zoneless._service import ZonelessService',
    'from zoneless._util import sanitize_id',
    '',
    'if TYPE_CHECKING:',
    `    from zoneless._${Snake(resource)} import ${resource}`,
    '    from zoneless._list_object import ListObject',
    '    from zoneless._request_options import RequestOptions',
    ...paramsImports,
    '',
    '',
    `class ${resource}Service(ZonelessService):`,
    rendered.join('\n'),
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Package wiring
// ─────────────────────────────────────────────────────────────────────────────

function V1ServicesFile(services: Map<string, string>): string {
  const entries = [...services].map(
    ([attribute, resource]) =>
      `    "${attribute}": ["zoneless._${Snake(
        resource
      )}_service", "${resource}Service"],`
  );
  const annotations = [...services].map(
    ([attribute, resource]) => `    ${attribute}: "${resource}Service"`
  );
  const imports = [...services.values()].map(
    (resource) =>
      `    from zoneless._${Snake(resource)}_service import ${resource}Service`
  );
  return [
    HEADER,
    'from importlib import import_module',
    '',
    'from typing_extensions import TYPE_CHECKING',
    '',
    'from zoneless._service import ZonelessService',
    '',
    'if TYPE_CHECKING:',
    ...imports,
    '',
    '_subservices = {',
    ...entries,
    '}',
    '',
    '',
    'class V1Services(ZonelessService):',
    ...annotations,
    '',
    '    @staticmethod',
    '    def has_service(name: str) -> bool:',
    '        return name in _subservices',
    '',
    '    def __getattr__(self, name):',
    '        try:',
    '            import_from, service = _subservices[name]',
    '        except KeyError:',
    '            raise AttributeError(name) from None',
    '        service_class = getattr(import_module(import_from), service)',
    '        setattr(self, name, service_class(self._requestor))',
    '        return getattr(self, name)',
    '',
  ].join('\n');
}

function ObjectClassesFile(resources: Map<string, string>): string {
  const entries = [...resources].map(
    ([name, module]) =>
      `    "${ObjectName(
        spec.components.schemas[name]
      )}": ("zoneless.${module}", "${name}"),`
  );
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

function InitFile(resources: string[], services: string[]): string {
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
    ...resources,
    ...services.map((resource) => `${resource}Service`),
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
    ...resources.map(
      (resource) => `from zoneless._${Snake(resource)} import ${resource}`
    ),
    ...services.map(
      (resource) =>
        `from zoneless._${Snake(resource)}_service import ${resource}Service`
    ),
    '',
    `__all__ = [\n${exported.map((name) => `    "${name}",`).join('\n')}\n]`,
    '',
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────

function Build(): Map<string, string> {
  const files = new Map<string, string>();
  const services = new Map<string, string>();
  const resources = new Map<string, string>();
  const paramsClasses: string[] = [];
  const byTag = new Map<string, Method[]>();

  for (const [path, operations] of Object.entries(spec.paths)) {
    for (const [httpMethod, operation] of Object.entries(operations)) {
      const tag = operation.tags[0];
      if (!RESOURCES.includes(tag)) {
        continue;
      }
      const returns = ResponseType(operation);
      const resource = returns.replace(/^ListObject\[(.*)\]$/, '$1');
      const name = MethodName(httpMethod, path);
      byTag.set(tag, [
        ...(byTag.get(tag) ?? []),
        {
          name,
          httpMethod,
          path,
          pathParams: [...path.matchAll(/\{(\w+)\}/g)].map(([, id]) => id),
          operation,
          paramsClass: `${resource}${Camel(name)}Params`,
          returns,
        },
      ]);
    }
  }

  for (const methods of byTag.values()) {
    const resource = methods[0].returns.replace(/^ListObject\[(.*)\]$/, '$1');
    services.set(methods[0].path.split('/')[2], resource);
    resources.set(resource, `_${Snake(resource)}`);
    files.set(`_${Snake(resource)}_service.py`, ServiceFile(resource, methods));
    for (const method of methods) {
      paramsClasses.push(method.paramsClass);
      files.set(
        `params/_${Snake(method.paramsClass)}.py`,
        new ParamsFile(
          method.paramsClass,
          ParamsSchema(method.operation)
        ).Render()
      );
    }
  }
  for (const [resource, module] of resources) {
    files.set(`${module}.py`, new ResourceFile(resource, resources).Render());
  }

  files.set('_v1_services.py', V1ServicesFile(services));
  files.set('_object_classes.py', ObjectClassesFile(resources));
  files.set(
    'params/__init__.py',
    `${HEADER}\n${paramsClasses
      .sort()
      .map(
        (name) =>
          `from zoneless.params._${Snake(name)} import ${name} as ${name}`
      )
      .join('\n')}\n`
  );
  files.set(
    '__init__.py',
    InitFile([...resources.keys()], [...services.values()])
  );
  return files;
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
