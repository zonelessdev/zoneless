import { join } from 'node:path';
import * as ts from 'typescript';
import type { JsonSchema } from './OpenApi';

const SHARED_TYPES_ENTRY = join(
  __dirname,
  '../../../shared-types/src/index.ts'
);

const EXTENSION_TAG = 'zoneless_extension';
/** TypeScript has one number type. These tags say which kind a field holds. */
const INTEGER_TAG = 'integer';
const TIMESTAMP_TAG = 'timestamp';
/** `@value name What the value means.` describes one value of an enum. */
const VALUE_TAG = 'value';
/** `@zoneless_extension_value name` says Stripe's enum does not have the value. */
const EXTENSION_VALUE_TAG = 'zoneless_extension_value';

/**
 * Turns the response interfaces in `@zoneless/shared-types` into JSON Schema
 * components, carrying each JSDoc comment across as the field description.
 */
export class TypeSchemas {
  readonly components: Record<string, JsonSchema> = {};

  private readonly checker: ts.TypeChecker;
  private readonly exported = new Map<string, ts.Symbol>();
  private readonly componentSymbols = new Map<string, ts.Symbol>();

  constructor(entry: string = SHARED_TYPES_ENTRY) {
    const program = ts.createProgram([entry], {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      strict: true,
      skipLibCheck: true,
      noEmit: true,
    });
    this.checker = program.getTypeChecker();

    const source = program.getSourceFile(entry);
    const moduleSymbol = source && this.checker.getSymbolAtLocation(source);
    if (!moduleSymbol) {
      throw new Error(`No exports found in ${entry}`);
    }
    for (const symbol of this.checker.getExportsOfModule(moduleSymbol)) {
      this.exported.set(symbol.name, this.Resolve(symbol));
    }
  }

  /** Registers an exported type as a component and returns a `$ref` to it. */
  Ref(name: string): JsonSchema {
    const symbol = this.exported.get(name);
    if (!symbol) {
      throw new Error(`Unknown shared type: ${name}`);
    }
    const alias = symbol.declarations?.find(ts.isTypeAliasDeclaration);
    return WithEnumOrder(
      this.Convert(this.checker.getDeclaredTypeOfSymbol(symbol)),
      this.DeclaredLiterals(alias?.type)
    );
  }

  private Resolve(symbol: ts.Symbol): ts.Symbol {
    return symbol.flags & ts.SymbolFlags.Alias
      ? this.checker.getAliasedSymbol(symbol)
      : symbol;
  }

  private Convert(type: ts.Type): JsonSchema {
    const flags = type.flags;
    if (flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) {
      return {};
    }
    if (flags & ts.TypeFlags.Null) {
      return { type: 'null' };
    }
    if (flags & ts.TypeFlags.Boolean) {
      return { type: 'boolean' };
    }
    if (type.isUnion()) {
      return this.ConvertUnion(type);
    }
    if (type.isStringLiteral()) {
      return { type: 'string', enum: [type.value] };
    }
    if (type.isNumberLiteral()) {
      return { type: 'number', enum: [type.value] };
    }
    if (flags & ts.TypeFlags.BooleanLiteral) {
      const value = this.checker.typeToString(type) === 'true';
      return { type: 'boolean', enum: [value] };
    }
    if (flags & ts.TypeFlags.String) {
      return { type: 'string' };
    }
    if (flags & ts.TypeFlags.Number) {
      return { type: 'number' };
    }
    if (flags & ts.TypeFlags.NonPrimitive) {
      return { type: 'object' };
    }
    if (this.checker.isTupleType(type) || this.checker.isArrayType(type)) {
      return this.ConvertArray(type as ts.TypeReference);
    }
    if (flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection)) {
      return this.ConvertObject(type);
    }
    throw new Error(
      `Cannot express type as JSON Schema: ${this.checker.typeToString(type)}`
    );
  }

  private ConvertUnion(type: ts.UnionType): JsonSchema {
    const members = type.types.filter(
      (member) => !(member.flags & ts.TypeFlags.Undefined)
    );
    const nullable = members.some((member) => member.flags & ts.TypeFlags.Null);
    const strings = members.filter((member) => member.isStringLiteral());
    const numbers = members.filter((member) => member.isNumberLiteral());
    const booleans = members.filter(
      (member) => member.flags & ts.TypeFlags.BooleanLiteral
    );
    const others = members.filter(
      (member) =>
        !(
          member.flags &
          (ts.TypeFlags.Null | ts.TypeFlags.Literal | ts.TypeFlags.Boolean)
        )
    );

    const variants: JsonSchema[] = [];
    if (strings.length > 0) {
      variants.push({
        type: 'string',
        enum: strings.map((member) => (member as ts.StringLiteralType).value),
      });
    }
    if (numbers.length > 0) {
      variants.push({
        type: 'number',
        enum: numbers.map((member) => (member as ts.NumberLiteralType).value),
      });
    }
    if (booleans.length === 2) {
      variants.push({ type: 'boolean' });
    } else if (booleans.length === 1) {
      variants.push(this.Convert(booleans[0]));
    }
    variants.push(...others.map((member) => this.Convert(member)));

    const distinct = [
      ...new Map(
        variants.map((variant) => [JSON.stringify(variant), variant])
      ).values(),
    ];
    if (distinct.length === 0) {
      return { type: 'null' };
    }
    const schema = distinct.length === 1 ? distinct[0] : { anyOf: distinct };
    return nullable ? Nullable(schema) : schema;
  }

  private ConvertArray(type: ts.TypeReference): JsonSchema {
    const elements = this.checker
      .getTypeArguments(type)
      .map((element) => this.Convert(element));
    return {
      type: 'array',
      items: elements.length === 1 ? elements[0] : { anyOf: elements },
    };
  }

  private ConvertObject(type: ts.Type): JsonSchema {
    // JSON Schema cannot make a referenced schema's fields optional, so a
    // `Partial<T>` is published as a free-form object.
    if (type.aliasSymbol?.name === 'Partial') {
      return { type: 'object' };
    }
    const symbol = this.ComponentSymbol(type);
    if (!symbol) {
      return this.ObjectSchema(type);
    }

    const name = symbol.name;
    const registered = this.componentSymbols.get(name);
    if (registered && registered !== symbol) {
      throw new Error(`Two shared types are named ${name}`);
    }
    if (!registered) {
      this.componentSymbols.set(name, symbol);
      // Reserve the slot first so self-referencing types terminate.
      this.components[name] = {};
      this.components[name] = WithDescription(
        { title: name, ...this.ObjectSchema(type) },
        this.Description(symbol)
      );
    }
    return { $ref: `#/components/schemas/${name}` };
  }

  /** The declaration a type should be published under, if it has its own name. */
  private ComponentSymbol(type: ts.Type): ts.Symbol | undefined {
    const symbol = type.aliasSymbol ?? type.getSymbol();
    const isReference =
      type.flags & ts.TypeFlags.Object &&
      (type as ts.ObjectType).objectFlags & ts.ObjectFlags.Reference;
    const isGeneric =
      (type.aliasTypeArguments?.length ?? 0) > 0 ||
      (isReference &&
        this.checker.getTypeArguments(type as ts.TypeReference).length > 0);
    const isNamed = symbol?.declarations?.some(
      (declaration) =>
        ts.isInterfaceDeclaration(declaration) ||
        ts.isTypeAliasDeclaration(declaration)
    );
    return isNamed && !isGeneric ? symbol : undefined;
  }

  private ObjectSchema(type: ts.Type): JsonSchema {
    if (type.getCallSignatures().length > 0) {
      throw new Error(
        `Cannot express function as JSON Schema: ${this.checker.typeToString(
          type
        )}`
      );
    }
    const schema: JsonSchema = { type: 'object' };
    const properties: Record<string, JsonSchema> = {};
    const required: string[] = [];

    for (const property of this.checker.getPropertiesOfType(type)) {
      const declaration = property.declarations?.find(ts.isPropertySignature);
      const converted = WithEnumOrder(
        this.WithNumberKind(
          this.Convert(this.checker.getTypeOfSymbol(property)),
          property
        ),
        this.DeclaredLiterals(declaration?.type)
      );
      const described = {
        ...WithDescription(converted, this.Description(property)),
        ...this.EnumDescriptions(property),
        ...this.ExtensionValues(property),
      };
      properties[property.name] = this.IsExtension(property)
        ? { ...described, 'x-zoneless-extension': true }
        : described;
      if (!(property.flags & ts.SymbolFlags.Optional)) {
        required.push(property.name);
      }
    }

    if (Object.keys(properties).length > 0) {
      schema.properties = properties;
    }
    if (required.length > 0) {
      schema.required = required;
    }
    const indexType = this.checker.getIndexTypeOfType(
      type,
      ts.IndexKind.String
    );
    if (indexType) {
      schema.additionalProperties = this.Convert(indexType);
    }
    return schema;
  }

  /**
   * The string literals of a type in the order its declaration writes them.
   * The compiler keeps the members of a union in the order it first met each
   * one anywhere, which changes when an unrelated type does.
   */
  private DeclaredLiterals(
    node: ts.TypeNode | undefined,
    seen = new Set<ts.Node>()
  ): string[] {
    if (!node || seen.has(node)) {
      return [];
    }
    seen.add(node);
    if (ts.isLiteralTypeNode(node)) {
      return ts.isStringLiteral(node.literal) ? [node.literal.text] : [];
    }
    if (ts.isUnionTypeNode(node) || ts.isTupleTypeNode(node)) {
      const members = ts.isUnionTypeNode(node) ? node.types : node.elements;
      return members.flatMap((member) => this.DeclaredLiterals(member, seen));
    }
    if (ts.isParenthesizedTypeNode(node)) {
      return this.DeclaredLiterals(node.type, seen);
    }
    if (ts.isArrayTypeNode(node)) {
      return this.DeclaredLiterals(node.elementType, seen);
    }
    if (ts.isTypeReferenceNode(node)) {
      const symbol = this.checker.getSymbolAtLocation(node.typeName);
      const alias =
        symbol &&
        this.Resolve(symbol).declarations?.find(ts.isTypeAliasDeclaration);
      return [alias?.type, ...(node.typeArguments ?? [])].flatMap((each) =>
        this.DeclaredLiterals(each, seen)
      );
    }
    return [];
  }

  /**
   * `@integer` makes a number an integer. `@timestamp` makes it an integer
   * that counts seconds since the Unix epoch.
   */
  private WithNumberKind(schema: JsonSchema, symbol: ts.Symbol): JsonSchema {
    const tags = symbol.getJsDocTags(this.checker).map((tag) => tag.name);
    const isTimestamp = tags.includes(TIMESTAMP_TAG);
    if (!isTimestamp && !tags.includes(INTEGER_TAG)) {
      return schema;
    }
    let isNumber = false;
    const Tagged = (option: JsonSchema): JsonSchema => {
      const types = [option.type ?? []].flat();
      if (!types.includes('number')) {
        return option;
      }
      isNumber = true;
      const integer = types.map((type) =>
        type === 'number' ? 'integer' : type
      );
      return {
        ...option,
        type: integer.length === 1 ? integer[0] : integer,
        ...(isTimestamp && { format: 'unix-time' }),
      };
    };
    const values = schema.additionalProperties;
    // A number that can also be a keyword, such as `up_to: number | 'inf'`,
    // or a map whose values are numbers, such as an amount for each currency.
    const tagged = schema.anyOf
      ? { ...schema, anyOf: schema.anyOf.map(Tagged) }
      : typeof values === 'object'
      ? { ...schema, additionalProperties: Tagged(values) }
      : Tagged(schema);
    if (!isNumber) {
      throw new Error(`${symbol.name} is tagged as a number and is not one`);
    }
    return tagged;
  }

  private EnumDescriptions(symbol: ts.Symbol): JsonSchema {
    const values = symbol
      .getJsDocTags(this.checker)
      .filter((tag) => tag.name === VALUE_TAG)
      .map((tag) => ts.displayPartsToString(tag.text).trim())
      .map((text) => text.replace(/\s*\n\s*/g, ' ').split(/ (.*)/, 2));
    return values.length > 0
      ? { 'x-enumDescriptions': Object.fromEntries(values) }
      : {};
  }

  private ExtensionValues(symbol: ts.Symbol): JsonSchema {
    const values = symbol
      .getJsDocTags(this.checker)
      .filter((tag) => tag.name === EXTENSION_VALUE_TAG)
      .map((tag) => ts.displayPartsToString(tag.text).trim());
    return values.length > 0 ? { 'x-zoneless-extension-values': values } : {};
  }

  private IsExtension(symbol: ts.Symbol): boolean {
    return symbol
      .getJsDocTags(this.checker)
      .some((tag) => tag.name === EXTENSION_TAG);
  }

  /** The JSDoc comment, followed by any `@zoneless_extension` and `@remarks` text. */
  private Description(symbol: ts.Symbol): string {
    const tags = symbol
      .getJsDocTags(this.checker)
      .filter((tag) => tag.name === EXTENSION_TAG || tag.name === 'remarks')
      .map((tag) => ts.displayPartsToString(tag.text));
    const comment = ts.displayPartsToString(
      symbol.getDocumentationComment(this.checker)
    );
    return [comment, ...tags]
      .map((part) => part.trim())
      .filter(Boolean)
      .join('\n\n')
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' '))
      .join('\n\n');
  }
}

function WithDescription(schema: JsonSchema, description: string): JsonSchema {
  return description ? { description, ...schema } : schema;
}

/** Puts the values of a schema's enum in the order given. A value not given goes last. */
function WithEnumOrder(schema: JsonSchema, order: string[]): JsonSchema {
  if (order.length === 0) {
    return schema;
  }
  const Rank = (value: unknown) =>
    order.includes(value as string)
      ? order.indexOf(value as string)
      : order.length;
  return {
    ...schema,
    ...(schema.enum && {
      enum: [...schema.enum].sort((a, b) => Rank(a) - Rank(b)),
    }),
    ...(schema.anyOf && {
      anyOf: schema.anyOf.map((variant) => WithEnumOrder(variant, order)),
    }),
    ...(schema.items && { items: WithEnumOrder(schema.items, order) }),
  };
}

function Nullable(schema: JsonSchema): JsonSchema {
  if (typeof schema.type === 'string') {
    return {
      ...schema,
      type: [schema.type, 'null'],
      ...(schema.enum && { enum: [...schema.enum, null] }),
    };
  }
  return { anyOf: [...(schema.anyOf ?? [schema]), { type: 'null' }] };
}
