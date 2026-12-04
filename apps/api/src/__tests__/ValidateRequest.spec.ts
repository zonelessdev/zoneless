import { Request, Response } from 'express';
import { z } from 'zod';
import { ValidateRequest } from '../middleware/ValidateRequest';
import { AppError } from '../utils/AppError';
import { FORM_CONTENT_TYPE } from '../utils/FormBody';

const Schema = z.object({
  invoice_now: z.boolean().optional(),
  details: z.object({ comment: z.string().optional() }).optional(),
  note: z.string().nullable().optional(),
});

interface Sent {
  method: string;
  body?: unknown;
  query?: Record<string, unknown>;
  contentType?: string;
}

function Validate({ method, body = {}, query = {}, contentType }: Sent): {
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

  ValidateRequest(Schema)(req, {} as Response, next);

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

  it('reads the text of a form as what the schema says it is', () => {
    const { req, error } = Validate({
      method: 'POST',
      body: { invoice_now: 'true' },
      contentType: FORM_CONTENT_TYPE,
    });

    expect(error).toBeUndefined();
    expect(req.body).toEqual({ invoice_now: true });
  });
});
