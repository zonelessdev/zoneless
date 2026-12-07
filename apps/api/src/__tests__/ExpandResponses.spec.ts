import { NextFunction, Request, Response } from 'express';
import { ExpandResponses } from '../middleware/ExpandResponses';
import { RegisterExpansions } from '../utils/Expand';

RegisterExpansions('transfer', {
  destination: {
    sourcePath: 'destination',
    targetObject: 'account',
    BatchLoad: async (ids, { platformAccount }) =>
      new Map(
        ids.map((id) => [id, { id, object: 'account', platformAccount }])
      ),
  },
});

function Call(request: Partial<Request>): {
  req: Request;
  next: jest.Mock;
  Answer: (body: unknown) => Promise<unknown>;
} {
  const req = {
    method: 'POST',
    path: '/transfers',
    query: {},
    body: {},
    user: { account: 'acct_z_platform' },
    ...request,
  } as Request;
  const sent = jest.fn();
  const res = { json: sent } as unknown as Response;
  const next = jest.fn();
  ExpandResponses(req, res, next as NextFunction);
  return {
    req,
    next,
    Answer: async (body) => {
      res.json(body);
      await new Promise(setImmediate);
      return sent.mock.calls[0]?.[0];
    },
  };
}

describe('ExpandResponses', () => {
  const transfer = {
    id: 'tr_z_1',
    object: 'transfer',
    destination: 'acct_z_2',
  };

  it('expands a field the request names in what the route answers with', async () => {
    const { next, Answer } = Call({ body: { expand: ['destination'] } });

    expect(next).toHaveBeenCalledWith();
    expect(await Answer({ ...transfer })).toEqual({
      ...transfer,
      destination: {
        id: 'acct_z_2',
        object: 'account',
        platformAccount: 'acct_z_platform',
      },
    });
  });

  it('expands the fields of each object in a list', async () => {
    const { Answer } = Call({
      method: 'GET',
      query: { expand: ['data.destination'] },
    });

    expect(await Answer({ object: 'list', data: [{ ...transfer }] })).toEqual({
      object: 'list',
      data: [
        expect.objectContaining({
          destination: expect.objectContaining({ id: 'acct_z_2' }),
        }),
      ],
    });
  });

  it('takes the parameter off the body, so that a route does not store it', () => {
    const { req } = Call({ body: { amount: 500, expand: ['destination'] } });

    expect(req.body).toEqual({ amount: 500 });
  });

  it('leaves an answer as it is when the request names no field', async () => {
    const { Answer } = Call({});

    expect(await Answer({ ...transfer })).toEqual(transfer);
  });

  it('refuses a field that cannot be expanded before the route runs', () => {
    const run = () => Call({ body: { expand: ['currency'] } });

    expect(run).toThrow("'currency' is not an expandable field of 'transfer'");
  });

  it('refuses a field of a list that is not under `data`', () => {
    const run = () =>
      Call({ method: 'GET', query: { expand: ['destination'] } });

    expect(run).toThrow("Expand paths on a list must start with 'data'");
  });

  it('refuses a field after a route the spec does not have has answered', async () => {
    const { next, Answer } = Call({
      path: '/reporting/transfers',
      body: { expand: ['currency'] },
    });

    expect(next).toHaveBeenCalledWith();
    expect(await Answer({ ...transfer })).toBeUndefined();
    expect(next).toHaveBeenLastCalledWith(
      expect.objectContaining({ statusCode: 400 })
    );
  });

  it.each([5, [5], null, { 0: {} }])(
    'refuses %j, which is not a list of fields',
    (expand) => {
      expect(() => Call({ body: { expand } })).toThrow('expand');
    }
  );
});
