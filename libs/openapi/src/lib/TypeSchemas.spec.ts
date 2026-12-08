import { join } from 'node:path';
import type { JsonSchema } from './OpenApi';
import { TypeSchemas } from './TypeSchemas';

describe('TypeSchemas', () => {
  const types = new TypeSchemas(join(__dirname, '__fixtures__/Types.ts'));
  const ref = types.Ref('Wallet');
  const wallet = types.components['Wallet'];
  const properties = wallet.properties as Record<string, JsonSchema>;

  it('publishes a named interface as a component', () => {
    expect(ref).toEqual({ $ref: '#/components/schemas/Wallet' });
    expect(wallet.title).toBe('Wallet');
    expect(wallet.description).toBe('A wallet a customer can pay from.');
    expect(Object.keys(types.components).sort()).toEqual(['Owner', 'Wallet']);
  });

  it('uses the JSDoc comment as the description, unwrapping lines', () => {
    expect(properties['id'].description).toBe(
      'Unique identifier for the object.'
    );
    expect(properties['status'].description).toBe(
      "The wallet's status, wrapped over two lines.\n\nSecond paragraph."
    );
    expect(types.components['Owner'].properties?.['name'].description).toBe(
      "The owner's name.\n\nTaken from the connected account."
    );
  });

  it('marks optional properties as not required', () => {
    expect(wallet.required).toContain('id');
    expect(wallet.required).not.toContain('balance');
    expect(properties['balance']).toEqual({ type: 'number' });
  });

  it('converts literals and unions', () => {
    expect(properties['object']).toEqual({ type: 'string', enum: ['wallet'] });
    expect(properties['status'].enum).toEqual(['new', 'verified']);
    expect(properties['frozen']).toEqual({ type: 'boolean' });
    expect(properties['owner']).toEqual({
      anyOf: [{ type: 'string' }, { $ref: '#/components/schemas/Owner' }],
    });
  });

  it('lists the values of an enum in the order its type declares them', () => {
    // `payout_methods` and `status` write the same values first, the other way round.
    expect(properties['speed'].enum).toEqual(['instant', 'standard', null]);
    expect(properties['speeds'].items?.enum).toEqual(['instant', 'standard']);
    expect(properties['review'].enum).toEqual(['verified', 'new']);
    expect(properties['status'].enum).toEqual(['new', 'verified']);
  });

  it('expresses null as a type', () => {
    expect(properties['nickname']).toEqual({ type: ['string', 'null'] });
    expect(properties['mode']).toEqual({
      type: ['string', 'null'],
      enum: ['hot', 'cold', null],
    });
    expect(properties['limits']).toEqual({
      type: ['object', 'null'],
      properties: { daily: { type: 'number' } },
      required: ['daily'],
    });
  });

  it('terminates on a type that references itself', () => {
    expect(properties['previous']).toEqual({
      anyOf: [{ $ref: '#/components/schemas/Wallet' }, { type: 'null' }],
    });
  });

  it('converts records, tuples and generic types inline', () => {
    expect(properties['metadata']).toEqual({
      type: 'object',
      additionalProperties: { type: 'string' },
    });
    expect(properties['payout_methods']).toEqual({
      type: ['array', 'null'],
      items: { type: 'string', enum: ['standard', 'instant'] },
    });
    expect(properties['history']).toEqual({
      type: 'object',
      properties: {
        object: { type: 'string', enum: ['list'] },
        data: { type: 'array', items: { $ref: '#/components/schemas/Owner' } },
      },
      required: ['object', 'data'],
    });
  });

  it('publishes a partial type as a free-form object', () => {
    expect(properties['changes']).toEqual({ type: ['object', 'null'] });
  });

  it('makes a tagged number an integer or a timestamp', () => {
    expect(properties['payments']).toEqual({
      description: 'How many payments the wallet has made.',
      type: 'integer',
    });
    expect(properties['last_used']).toEqual({
      description: 'When the wallet was last used.',
      type: ['integer', 'null'],
      format: 'unix-time',
    });
    expect(properties['balance']).toEqual({ type: 'number' });
  });

  it('tags a number inside a union and the values of a map', () => {
    expect(properties['ceiling'].anyOf).toEqual(
      expect.arrayContaining([{ type: 'integer' }])
    );
    expect(properties['holdings']).toMatchObject({
      type: ['object', 'null'],
      additionalProperties: { type: 'integer' },
    });
  });

  it('describes the values of an enum from its `@value` tags', () => {
    expect(properties['status']['x-enumDescriptions']).toEqual({
      new: 'Nothing has checked the wallet yet.',
      verified: 'Its owner has proved they hold it.',
    });
    expect(properties['mode']['x-enumDescriptions']).toBeUndefined();
  });

  it('flags the values of an enum that Stripe does not have', () => {
    expect(properties['status']['x-zoneless-extension-values']).toEqual([
      'verified',
    ]);
    expect(properties['mode']['x-zoneless-extension-values']).toBeUndefined();
  });

  it('flags Zoneless extensions', () => {
    expect(properties['network']).toEqual({
      description: 'The Solana network the wallet is on.',
      type: 'string',
      'x-zoneless-extension': true,
    });
    expect(properties['provider']).toEqual({
      description: 'Name of the wallet provider.',
      type: ['string', 'null'],
      'x-zoneless-extension': true,
    });
    expect(properties['id']['x-zoneless-extension']).toBeUndefined();
  });

  it('rejects a type that is not exported', () => {
    expect(() => types.Ref('Missing')).toThrow('Unknown shared type: Missing');
  });
});
