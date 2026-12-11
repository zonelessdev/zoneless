import { Request, Response } from 'express';
import { z } from 'zod';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { AppError } from '../utils/AppError';
import { FORM_CONTENT_TYPE } from '../utils/FormBody';

const Schema = z.object({
  invoice_now: z.boolean().optional(),
  details: z.object({ comment: z.string().optional() }).optional(),
  note: z.string().nullable().optional(),
  name: z.string().min(1).optional(),
  amount: z.number().int().optional(),
  items: z.array(z.object({ price: z.string().min(1) })).optional(),
});

const SchemaThatChangesValues = z.object({
  name: z.string().optional(),
  currency: z
    .string()
    .transform((value) => value.toLowerCase())
    .default('usdc'),
});

interface Sent {
  schema?: z.ZodType;
  method: string;
  body?: unknown;
  query?: Record<string, unknown>;
  contentType?: string;
}

function Validate({
  schema = Schema,
  method,
  body = {},
  query = {},
  contentType,
}: Sent): {
  req: Request;
  error: AppError | undefined;
} {
  const req = {
    method,
    body,
    query,
    is: (type: string) => (type === contentType ? type : false),
  } as unknown as Request;
  const next = jest.fn();

  ValidateRequest(schema)(req, {} as Response, next);

  return { req, error: next.mock.calls[0][0] };
}

describe('ValidateRequest', () => {
  it('reads the parameters of a DELETE from the query string', () => {
    const { req, error } = Validate({
      method: 'DELETE',
      query: { invoice_now: 'true', details: { comment: 'Too dear' } },
    });

    expect(error).toBeUndefined();
    expect(req.body).toEqual({
      invoice_now: true,
      details: { comment: 'Too dear' },
    });
  });

  it('reads the body of a DELETE that has one, and not the query', () => {
    const { req } = Validate({
      method: 'DELETE',
      body: { invoice_now: false },
      query: { invoice_now: 'true' },
    });

    expect(req.body).toEqual({ invoice_now: false });
  });

  it('refuses a DELETE whose query holds a value the schema does not allow', () => {
    const { error } = Validate({
      method: 'DELETE',
      query: { invoice_now: 'perhaps' },
    });

    expect(error).toMatchObject({
      statusCode: 400,
      type: 'invalid_request_error',
    });
  });

  it('leaves the query of a POST out of its body', () => {
    const { req } = Validate({
      method: 'POST',
      query: { invoice_now: 'true' },
    });

    expect(req.body).toEqual({});
  });

  it('reads an empty string of a JSON body as null where the field may be null', () => {
    const { req, error } = Validate({
      method: 'POST',
      body: { note: '', details: { comment: '' } },
    });

    expect(error).toBeUndefined();
    expect(req.body).toEqual({ note: null, details: { comment: '' } });
  });

  it.each([
    ['an empty string in JSON', { name: '' }, undefined],
    ['null in JSON', { name: null }, undefined],
    ['an empty value in a form', { name: '' }, FORM_CONTENT_TYPE],
  ])(
    'says a field cannot be unset when it is given %s',
    (_, body, contentType) => {
      const { error } = Validate({ method: 'POST', body, contentType });

      expect(error).toMatchObject({
        statusCode: 400,
        type: 'invalid_request_error',
        message: expect.stringContaining("'name' cannot be unset"),
      });
    }
  );

  it('names a nested field that cannot be unset as a form writes it', () => {
    const { error } = Validate({
      method: 'POST',
      body: { amount: '', items: [{ price: 'price_z_1' }, { price: '' }] },
      contentType: FORM_CONTENT_TYPE,
    });
    const nested = Validate({
      method: 'POST',
      body: { items: [{ price: 'price_z_1' }, { price: '' }] },
    });

    expect(error?.message).toContain("'amount' cannot be unset");
    expect(nested.error?.message).toContain(
      "'items[1][price]' cannot be unset"
    );
  });

  it('says what a value lacks when the value is not empty', () => {
    const { error } = Validate({ method: 'POST', body: { amount: 'plenty' } });

    expect(error?.message).toContain('Validation Error: amount:');
  });

  it('reads the text of a form as what the schema says it is', () => {
    const { req, error } = Validate({
      method: 'POST',
      body: { invoice_now: 'true' },
      contentType: FORM_CONTENT_TYPE,
    });

    expect(error).toBeUndefined();
    expect(req.body).toEqual({ invoice_now: true });
  });

  it('gives the route what the schema made of the body', () => {
    const { req } = Validate({
      schema: SchemaThatChangesValues,
      method: 'POST',
      body: { name: 'Ada', unlisted: 'value' },
    });

    expect(req.body).toEqual({ name: 'Ada', currency: 'usdc' });
  });

  it('gives the route a value as the schema changed it', () => {
    const { req } = Validate({
      schema: SchemaThatChangesValues,
      method: 'POST',
      body: { currency: 'USDC' },
    });

    expect(req.body).toEqual({ currency: 'usdc' });
  });
});

describe('ValidateQuery', () => {
  const ListSchema = z.object({
    limit: z.number().int().optional(),
    active: z.boolean().optional(),
    status: z.enum(['open', 'paid']).optional(),
    created: z
      .union([z.number().int(), z.object({ gt: z.number().int().optional() })])
      .optional(),
  });

  const Read = (query: Record<string, unknown>) =>
    ValidateQuery(ListSchema, { query } as unknown as Request);

  it('reads the text of a query as what the schema says it is', () => {
    expect(
      Read({ limit: '3', active: 'true', status: 'open', created: { gt: '5' } })
    ).toEqual({ limit: 3, active: true, status: 'open', created: { gt: 5 } });
  });

  it('leaves out what the schema does not name', () => {
    expect(Read({ limit: '3', unlisted: 'value' })).toEqual({ limit: 3 });
  });

  it.each([
    ['a limit that is not a number', { limit: 'ten' }],
    ['a limit that is not whole', { limit: '2.5' }],
    ['a value its list of values does not hold', { status: 'bogus' }],
    ['a time that is not a number', { created: { gt: 'yesterday' } }],
    ['an object where one value belongs', { limit: { $gt: '1' } }],
  ])('refuses %s', (_title, query) => {
    expect(() => Read(query)).toThrow(
      expect.objectContaining({ statusCode: 400 })
    );
  });
});
