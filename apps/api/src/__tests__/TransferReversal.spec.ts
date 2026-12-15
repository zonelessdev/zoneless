import { Transfer, TransferReversal } from '@zoneless/shared-types';
import { BalanceModule } from '../modules/Balance';
import { Database } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { TransferModule } from '../modules/Transfer';
import { TransferReversalModule } from '../modules/TransferReversal';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { CreateMockDatabase, ResetIdCounter } from './Setup';

const PLATFORM = 'acct_z_platform';
const SELLER = 'acct_z_seller';
const OWNER = { platform: PLATFORM };

describe('TransferReversalModule', () => {
  let db: jest.Mocked<Database>;
  let rows: Record<string, Record<string, Record<string, unknown>>>;
  let reversals: TransferReversalModule;
  const Emit = jest.fn();
  const Post = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    db = CreateMockDatabase();
    rows = {
      Transfers: {
        tr_z_1: {
          id: 'tr_z_1',
          object: 'transfer',
          account: PLATFORM,
          amount: 1000,
          amount_reversed: 0,
          currency: 'usdc',
          destination: SELLER,
          platform_account: PLATFORM,
          reversed: false,
          reversals: {
            object: 'list',
            data: [],
            has_more: false,
            url: '/v1/transfers/tr_z_1/reversals',
          },
        },
        tr_z_2: { id: 'tr_z_2', account: PLATFORM, platform_account: PLATFORM },
      },
      TransferReversals: {},
    };
    db.Get.mockImplementation(
      async (collection, id) => (rows[collection][id] ?? null) as never
    );
    db.Set.mockImplementation(async (collection, id, data) => {
      rows[collection][id] = { ...(data as object) };
    });
    db.Update.mockImplementation(async (collection, id, data) => {
      rows[collection][id] = { ...rows[collection][id], ...(data as object) };
    });
    Post.mockImplementation(async ({ account }) => ({ id: `txn_${account}` }));
    reversals = new TransferReversalModule(
      db,
      { Emit } as unknown as EventService,
      new TransferModule(db),
      { Post } as unknown as BalanceModule
    );
  });

  const Reverse = (input = {}, owner = OWNER) =>
    reversals.CreateReversal('tr_z_1', owner, input);
  const Stored = () => rows.Transfers.tr_z_1 as unknown as Transfer;

  it('takes the amount from the account that was paid and gives it to the sender', async () => {
    const reversal = await Reverse({ amount: 300 });

    expect(Post.mock.calls.map(([posting]) => posting)).toEqual([
      expect.objectContaining({
        account: SELLER,
        amount: -300,
        type: 'transfer_refund',
        source: 'tr_z_1',
        insufficientFunds: expect.stringContaining('does not cover'),
      }),
      expect.objectContaining({
        account: PLATFORM,
        amount: 300,
        type: 'transfer_refund',
        source: 'tr_z_1',
      }),
    ]);
    expect(reversal).toMatchObject({
      object: 'transfer_reversal',
      amount: 300,
      balance_transaction: `txn_${PLATFORM}`,
      transfer: 'tr_z_1',
    });
  });

  it('reverses what is left when no amount is given', async () => {
    await Reverse({ amount: 300 });
    expect(Stored()).toMatchObject({ amount_reversed: 300, reversed: false });

    const { amount } = await Reverse();

    expect(amount).toBe(700);
    expect(Stored()).toMatchObject({ amount_reversed: 1000, reversed: true });
  });

  it('tells of the transfer as it was and as it is', async () => {
    const reversal = await Reverse();

    expect(Emit).toHaveBeenCalledTimes(1);
    expect(Emit).toHaveBeenCalledWith(
      'transfer.reversed',
      PLATFORM,
      expect.objectContaining({ id: 'tr_z_1', reversed: true }),
      {
        previousAttributes: {
          amount_reversed: 0,
          reversed: false,
          reversals: expect.objectContaining({ data: [] }),
        },
      }
    );
    expect(Stored().reversals.data).toEqual([reversal]);
  });

  it.each([
    ['more than is left', { amount: 701 }, '7.00'],
    ['no amount', { amount: 0 }, ''],
    ['part of a cent', { amount: 1.5 }, ''],
    ['a parameter it does not act on', { refund_application_fee: true }, ''],
  ])('refuses %s, and moves nothing', async (_what, input, message) => {
    await Reverse({ amount: 300 });
    Post.mockClear();
    Emit.mockClear();

    await expect(Reverse(input)).rejects.toMatchObject({
      statusCode: 400,
      message: expect.stringContaining(message),
    });

    expect(Post).not.toHaveBeenCalled();
    expect(Emit).not.toHaveBeenCalled();
    expect(Stored().amount_reversed).toBe(300);
  });

  it('refuses a transfer that was reversed in full', async () => {
    await Reverse();

    await expect(Reverse()).rejects.toThrow('already been reversed in full');
    await expect(Reverse({ amount: 1 })).rejects.toThrow('already been');
  });

  it('keeps the transfer as it was when the account cannot pay it back', async () => {
    Post.mockRejectedValueOnce(AppError.From(ERRORS.BALANCE_INSUFFICIENT));

    await expect(Reverse()).rejects.toThrow();

    expect(Stored()).toMatchObject({ amount_reversed: 0, reversed: false });
    expect(rows.TransferReversals).toEqual({});
    expect(Emit).not.toHaveBeenCalled();
  });

  it('keeps the ten newest reversals on the transfer, the newest first', async () => {
    for (let amount = 1; amount <= 11; amount++) {
      await Reverse({ amount });
    }

    const { data, has_more } = Stored().reversals;
    expect(data.map(({ amount }) => amount)).toEqual([
      11, 10, 9, 8, 7, 6, 5, 4, 3, 2,
    ]);
    expect(has_more).toBe(true);
  });

  it('changes the metadata of a reversal, and of the copy on its transfer', async () => {
    const first = await Reverse({ amount: 1, metadata: { a: '1', b: '2' } });
    const second = await Reverse({ amount: 1, metadata: { a: '1' } });
    Emit.mockClear();

    const updated = await reversals.UpdateReversal(first.id, 'tr_z_1', OWNER, {
      metadata: { a: '', c: '3' },
    });

    expect(updated.metadata).toEqual({ b: '2', c: '3' });
    expect(rows.TransferReversals[first.id]).toEqual(updated);
    expect(Stored().reversals.data).toEqual([second, updated]);
    expect(Emit).not.toHaveBeenCalled();
  });

  it.each([
    ['another platform', { platform: 'acct_z_other' }],
    ['an account that did not send it', { ...OWNER, sender: SELLER }],
  ])('is as if missing for %s', async (_who, owner) => {
    const { id } = await Reverse({ amount: 1 });
    Post.mockClear();

    const requests: Promise<unknown>[] = [
      Reverse({}, owner),
      reversals.GetOwnedReversal(id, 'tr_z_1', owner),
      reversals.ListReversals('tr_z_1', owner, { limit: 10 }),
      reversals.UpdateReversal(id, 'tr_z_1', owner, { metadata: { a: '1' } }),
    ];

    for (const request of await Promise.allSettled(requests)) {
      expect(request).toMatchObject({
        status: 'rejected',
        reason: { statusCode: 404, missing: { id: 'tr_z_1' } },
      });
    }
    expect(Post).not.toHaveBeenCalled();
  });

  it('is not found under a transfer it is not of', async () => {
    const { id }: TransferReversal = await Reverse();

    await expect(
      reversals.GetOwnedReversal(id, 'tr_z_2', OWNER)
    ).rejects.toMatchObject({ statusCode: 404, missing: { id } });
  });
});
