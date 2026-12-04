/**
 * @fileOverview Reads a form-encoded request body as the JSON body it stands
 * for.
 *
 * Stripe's clients send `application/x-www-form-urlencoded` bodies, with
 * brackets for what is nested: `items[0][quantity]=2`. Parsed, every value of
 * such a body is text. The schema of the endpoint says what each field is, so
 * it is used to turn the text into the number, boolean, list or null it
 * stands for.
 *
 * An empty value is how Stripe unsets a field. It is read as null where the
 * schema lets the field be null, in a form and in a JSON body, and a null is
 * read as an empty string where the schema takes that and not null. Nothing
 * else of a JSON body is touched.
 */

import { z, ZodType } from 'zod';

interface JsonSchema {
  $ref?: string;
  $defs?: Record<string, JsonSchema>;
  type?: string | string[];
  properties?: Record<string, JsonSchema>;
  additionalProperties?: boolean | JsonSchema;
  items?: JsonSchema;
  const?: unknown;
  enum?: unknown[];
  anyOf?: JsonSchema[];
  oneOf?: JsonSchema[];
  allOf?: JsonSchema[];
}

export const FORM_CONTENT_TYPE = 'application/x-www-form-urlencoded';

const INTEGER = /^-?\d+$/;
const NUMBER = /^-?\d+(\.\d+)?$/;

/** The JSON Schema of each request schema, worked out the first time it is needed. */
const jsonSchemas = new WeakMap<ZodType, JsonSchema | null>();

function JsonSchemaOf(schema: ZodType): JsonSchema | null {
  if (!jsonSchemas.has(schema)) {
    try {
      jsonSchemas.set(
        schema,
        z.toJSONSchema(schema, {
          io: 'input',
          unrepresentable: 'any',
        }) as JsonSchema
      );
    } catch {
      // A schema that cannot be described is left to validate the body as it is.
      jsonSchemas.set(schema, null);
    }
  }
  return jsonSchemas.get(schema) ?? null;
}

/** Every plain schema a value may match: the alternatives of a union, with references followed. */
function Alternatives(schema: JsonSchema, root: JsonSchema): JsonSchema[] {
  if (schema.$ref) {
    const name = schema.$ref.replace('#/$defs/', '');
    const target = schema.$ref === '#' ? root : root.$defs?.[name];
    return target ? Alternatives(target, root) : [];
  }
  const nested = [
    ...(schema.anyOf ?? []),
    ...(schema.oneOf ?? []),
    ...(schema.allOf ?? []),
  ];
  return nested.length > 0
    ? nested.flatMap((each) => Alternatives(each, root))
    : [schema];
}

/** Whether a schema is the empty string that unsets a field. */
function TakesEmpty(schema: JsonSchema): boolean {
  return schema.const === '' || (schema.enum ?? []).includes('');
}

function IsPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The schema of a field of an object that may match any of the alternatives. */
function FieldSchema(
  alternatives: JsonSchema[],
  key: string
): JsonSchema | undefined {
  const schemas = alternatives.flatMap((alternative) => {
    const field =
      alternative.properties?.[key] ?? alternative.additionalProperties;
    return typeof field === 'object' ? [field] : [];
  });
  return schemas.length > 0 ? { anyOf: schemas } : undefined;
}

/** `text` is whether every value was sent as text, as the values of a form are. */
function Coerce(
  value: unknown,
  schema: JsonSchema,
  root: JsonSchema,
  text: boolean
): unknown {
  const alternatives = Alternatives(schema, root);
  const types = new Set(
    alternatives.flatMap(({ type }) => [type ?? []].flat())
  );
  const list = alternatives.find(({ type }) => type === 'array');
  const Items = (items: unknown[]): unknown[] =>
    items.map((item) =>
      list?.items ? Coerce(item, list.items, root, text) : item
    );

  // Some fields are unset by an empty string and cannot be null. Null is
  // read as the empty string for those.
  if (value === null && !types.has('null') && alternatives.some(TakesEmpty)) {
    return '';
  }

  if (typeof value === 'string') {
    // An empty value unsets a field.
    if (value === '' && types.has('null')) {
      return null;
    }
    if (!text) {
      return value;
    }
    if (types.has('boolean') && (value === 'true' || value === 'false')) {
      return value === 'true';
    }
    if (
      (types.has('integer') && INTEGER.test(value)) ||
      (types.has('number') && NUMBER.test(value))
    ) {
      return Number(value);
    }
    // One item may be written without brackets.
    return list && !types.has('string') && value !== ''
      ? Items([value])
      : value;
  }

  if (Array.isArray(value)) {
    return Items(value);
  }

  if (IsPlainObject(value)) {
    const keys = Object.keys(value);
    // A list with indexes far apart is parsed as an object.
    if (
      text &&
      list &&
      keys.length > 0 &&
      keys.every((key) => INTEGER.test(key))
    ) {
      return Items(
        keys.sort((a, b) => Number(a) - Number(b)).map((key) => value[key])
      );
    }
    const objects = alternatives.filter(
      ({ properties, additionalProperties }) =>
        properties || typeof additionalProperties === 'object'
    );
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => {
        const field = FieldSchema(objects, key);
        return [key, field ? Coerce(item, field, root, text) : item];
      })
    );
  }

  return value;
}

/**
 * The body of a form-encoded request, with each value turned into what the
 * schema of the endpoint says it is.
 */
export function CoerceFormBody(body: unknown, schema: ZodType): unknown {
  const jsonSchema = JsonSchemaOf(schema);
  return jsonSchema ? Coerce(body, jsonSchema, jsonSchema, true) : body;
}

/**
 * A JSON body, with each empty string read as null where the schema of the
 * endpoint lets the field be null.
 */
export function UnsetEmptyValues(body: unknown, schema: ZodType): unknown {
  const jsonSchema = JsonSchemaOf(schema);
  return jsonSchema ? Coerce(body, jsonSchema, jsonSchema, false) : body;
}
