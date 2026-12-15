import { NextFunction, Request, Response } from 'express';
import { ExpandResponses } from '../middleware/ExpandResponses';
import { RegisterExpansions } from '../utils/Expand';

RegisterExpansions('transfer', {
  destination: {
    sourcePath: 'destination',
    targetObject: 'account',
    BatchLoad: async (ids, { platformAccount }) =>
      new Map(
        ids.map((id) => [
          id,
          {
            id,
            object: 'account',
            platformAccount,
            latest_transfer: 'tr_z_1',
          },
        ])
      ),
  },
});

RegisterExpansions('transfer', {
  source_transaction: {
    sourcePath: 'source_transaction',
    targetObject: 'charge',
    BatchLoad: async () => new Map(),
  },
});

RegisterExpansions('transfer', {
  'transfer_data.destination': {
    sourcePath: 'transfer_data.destination',
    targetObject: 'account',
    BatchLoad: async (ids) =>
      new Map(
        ids.map((id) => [
          id,
          { id, object: 'account', latest_transfer: 'tr_z_1' },
        ])
      ),
  },
});

RegisterExpansions('account', {
  latest_transfer: {
    sourcePath: 'latest_transfer',
    targetObject: 'transfer',
    BatchLoad: async (ids) =>
      new Map(
        ids.map((id) => [
          id,
          { id, object: 'transfer', destination: 'acct_z_2' },
        ])
      ),
  },
});

RegisterExpansions('balance_transaction', {
  source: {
    sourcePath: 'source',
    targetObject: ['transfer', 'payout'],
    BatchLoad: async (ids) =>
      new Map(
        ids.map((id) => [
          id,
          id.startsWith('tr_')
            ? { id, object: 'transfer', destination: 'acct_z_2' }
            : { id, object: 'payout', destination: 'wa_z_1' },
        ])
      ),
  },
});

RegisterExpansions('order', {
  // The items of a list, each of which names a transfer.
  'parts.transfer': {
    sourcePath: 'parts.transfer',
    targetObject: 'transfer',
    BatchLoad: async (ids) =>
      new Map(ids.map((id) => [id, { id, object: 'transfer' }])),
  },
  // A field that is left out of an order unless it is expanded.
  notes: {
    sourcePath: 'notes',
    idPath: 'id',
    targetObject: 'notes',
    BatchLoad: async (ids) =>
      new Map(ids.map((id) => [id, { text: `Notes of ${id}` }])),
  },
});

function Call(
  request: Partial<Request>,
  sent = jest.fn()
): {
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
        latest_transfer: 'tr_z_1',
      },
    });
  });

  it('expands a path that leads back to an object it has expanded', async () => {
    const { Answer } = Call({
      body: { expand: ['destination.latest_transfer.destination'] },
    });
    const answer = await Answer({ ...transfer });

    expect(() => JSON.stringify(answer)).not.toThrow();
    expect(answer).toMatchObject({
      destination: {
        latest_transfer: {
          id: 'tr_z_1',
          destination: { id: 'acct_z_2', latest_transfer: 'tr_z_1' },
        },
      },
    });
  });

  it('expands a field that is nested in the object, and a field of what it expands into', async () => {
    const routed = { ...transfer, transfer_data: { destination: 'acct_z_3' } };
    const { Answer } = Call({
      body: {
        expand: [
          'transfer_data.destination',
          'transfer_data.destination.latest_transfer',
        ],
      },
    });

    expect(await Answer(structuredClone(routed))).toMatchObject({
      destination: 'acct_z_2',
      transfer_data: {
        destination: {
          id: 'acct_z_3',
          latest_transfer: { id: 'tr_z_1', object: 'transfer' },
        },
      },
    });
  });

  it('expands a field of an object that the answer already holds in full', async () => {
    const withAccount = {
      ...transfer,
      destination: {
        id: 'acct_z_2',
        object: 'account',
        latest_transfer: 'tr_z_1',
      },
    };
    const { Answer } = Call({
      body: { expand: ['destination.latest_transfer'] },
    });

    expect(await Answer(structuredClone(withAccount))).toMatchObject({
      destination: {
        id: 'acct_z_2',
        latest_transfer: { id: 'tr_z_1', object: 'transfer' },
      },
    });
  });

  it('refuses the part of an object a nested field is in', () => {
    const run = () => Call({ body: { expand: ['transfer_data'] } });

    expect(run).toThrow(
      "'transfer_data' is not an expandable field of 'transfer'"
    );
  });

  it('counts a nested field as one level of a path', () => {
    const path = [
      'transfer_data.destination',
      'latest_transfer',
      'transfer_data.destination',
      'latest_transfer',
      'transfer_data.destination',
    ].join('.');

    expect(() => Call({ body: { expand: [path] } })).not.toThrow();
    expect(() =>
      Call({ body: { expand: [`${path}.latest_transfer`] } })
    ).toThrow('Expand paths cannot exceed 5 levels');
  });

  it('expands a field into whichever of several objects its ID is of', async () => {
    const { Answer } = Call({
      method: 'GET',
      path: '/balance_transactions',
      query: { expand: ['data.source.destination'] },
    });
    const Transaction = (source: string) => ({
      object: 'balance_transaction',
      source,
    });

    expect(
      await Answer({
        object: 'list',
        data: [Transaction('tr_z_1'), Transaction('po_z_1')],
      })
    ).toMatchObject({
      data: [
        // A transfer's destination can be expanded, and a payout's cannot here.
        { source: { object: 'transfer', destination: { id: 'acct_z_2' } } },
        { source: { object: 'payout', destination: 'wa_z_1' } },
      ],
    });
  });

  it('refuses a path that fits none of the objects a field can hold', () => {
    const run = () =>
      Call({
        method: 'GET',
        path: '/balance_transactions',
        query: { expand: ['data.source.currency'] },
      });

    expect(run).toThrow("'currency' is not an expandable field of 'transfer'");
  });

  it('leaves the ID of an object that cannot be loaded', async () => {
    const { Answer } = Call({ body: { expand: ['source_transaction'] } });
    const funded = { ...transfer, source_transaction: 'ch_z_gone' };

    expect(await Answer({ ...funded })).toEqual(funded);
  });

  it('passes on an error raised while the answer is sent', async () => {
    const failure = new Error('cannot send');
    const { next, Answer } = Call(
      { body: { expand: ['destination'] } },
      jest.fn(() => {
        throw failure;
      })
    );
    await Answer({ ...transfer });

    expect(next).toHaveBeenLastCalledWith(failure);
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

  it('expands a field in each item of a list an object holds', async () => {
    const order = {
      id: 'or_1',
      object: 'order',
      parts: [
        { transfer: 'tr_z_1' },
        { transfer: null },
        { transfer: 'tr_z_2' },
      ],
    };
    const { Answer } = Call({
      path: '/reporting/orders',
      body: { expand: ['parts.transfer'] },
    });

    expect(await Answer(order)).toMatchObject({
      parts: [
        { transfer: { id: 'tr_z_1', object: 'transfer' } },
        { transfer: null },
        { transfer: { id: 'tr_z_2', object: 'transfer' } },
      ],
    });
  });

  it('expands a field that is left out, by the ID of its object', async () => {
    const { Answer } = Call({
      path: '/reporting/orders',
      body: { expand: ['notes'] },
    });

    expect(await Answer({ id: 'or_1', object: 'order' })).toMatchObject({
      notes: { text: 'Notes of or_1' },
    });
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
