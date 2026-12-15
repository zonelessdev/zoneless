import { BalanceTransaction, Charge, Refund } from '@zoneless/shared-types';
import { BalanceModule } from '../modules/Balance';
import { ChargeModule } from '../modules/Charge';
import { Database, IsDuplicateKey, SETTLED } from '../modules/Database';
import { EventService } from '../modules/EventService';
import { ExternalWalletModule } from '../modules/ExternalWallet';
import { PaymentIntentModule } from '../modules/PaymentIntent';
import { RefundModule } from '../modules/Refund';
import { AppError } from '../utils/AppError';
import { CreateMockDatabase, ResetIdCounter } from './Setup';

const settlement = {
  VerifySignedTransfers: jest.fn(),
  SettleTransaction: jest.fn(),
};

jest.mock('../modules/chains/Settlement', () => ({
  GetSettlement: () => settlement,
  IsSimulatedSettlement: () => false,
}));

const PLATFORM = 'acct_z_platform';
const CUSTOMER_WALLET = 'CustomerWallet';

describe('RefundModule', () => {
  let db: jest.Mocked<Database>;
  let rows: Record<string, Record<string, Record<string, unknown>>>;
  let emitted: string[];
  let refunds: RefundModule;

  const Available = () =>
    Object.values(rows.BalanceTransactions ?? {}).reduce(
      (total, { amount }) => total + (amount as number),
      0
    );

  /** A database that keeps what is written to it, and no more than that. */
  function KeepRows() {
    const Table = (collection: string) => (rows[collection] ??= {});
    db.Get.mockImplementation(
      async (collection, id) => (Table(collection)[id] ?? null) as never
    );
    db.Set.mockImplementation(async (collection, id, data) => {
      Table(collection)[id] = { ...(data as object) };
    });
    db.Update.mockImplementation(async (collection, id, data) => {
      Table(collection)[id] = { ...Table(collection)[id], ...(data as object) };
    });
    db.Find.mockImplementation(
      async (collection, field, value) =>
        Object.values(Table(collection)).filter(
          (row) => row[field] === value
        ) as never
    );
    db.Insert.mockImplementation(async (collection, id, data) => {
      if (Table(collection)[id]) {
        throw Object.assign(new Error('E11000 duplicate key'), { code: 11000 });
      }
      Table(collection)[id] = data;
      return true;
    });
  }

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    db = CreateMockDatabase();
    rows = {};
    emitted = [];
    KeepRows();
    jest
      .mocked(IsDuplicateKey)
      .mockImplementation(
        (error) => (error as { code?: number }).code === 11000
      );
    rows.Charges = {
      ch_z_1: {
        id: 'ch_z_1',
        amount: 5000,
        amount_captured: 5000,
        amount_refunded: 0,
        captured: true,
        currency: 'usdc',
        customer: null,
        payment_intent: 'pi_z_1',
        payment_method: null,
        payment_method_details: {
          type: 'crypto',
          crypto: { buyer_address: CUSTOMER_WALLET },
        },
        platform_account: PLATFORM,
        refunded: false,
        status: 'succeeded',
      } as unknown as Record<string, unknown>,
    };
    const balance = {
      Post: jest.fn(async (posting: { amount: number }) => {
        const entries = (rows.BalanceTransactions ??= {});
        const id = `txn_z_${Object.keys(entries).length}`;
        entries[id] = { id, ...posting };
        return { id } as BalanceTransaction;
      }),
    } as unknown as BalanceModule;
    refunds = new RefundModule(
      db,
      {
        Emit: jest.fn(async (type: string) => {
          emitted.push(type);
        }),
      } as unknown as EventService,
      {
        GetOwnedCharge: async (id: string) => rows.Charges[id],
        ListByPaymentIntent: async () => [],
      } as unknown as ChargeModule,
      {
        GetOwnedPaymentIntent: async () => ({}),
      } as unknown as PaymentIntentModule,
      balance,
      {
        GetDefaultWallet: async () => ({ wallet_address: 'PlatformWallet' }),
      } as unknown as ExternalWalletModule
    );
    settlement.VerifySignedTransfers.mockResolvedValue('sig_1');
    settlement.SettleTransaction.mockResolvedValue({ status: 'paid' });
  });

  const Create = (amount?: number) =>
    refunds.CreateRefund(PLATFORM, { charge: 'ch_z_1', amount });
  const Broadcast = (...each: Refund[]) =>
    refunds.BroadcastRefundsBatch(PLATFORM, {
      signed_transaction: 'signed',
      refunds: each.map(({ id }) => id),
    });
  const Stored = ({ id }: Refund) => rows.Refunds[id] as unknown as Refund;
  const StoredCharge = () => rows.Charges.ch_z_1 as unknown as Charge;

  it('checks that the transaction pays each refund to the wallet that paid', async () => {
    await Broadcast(await Create(1500), await Create(500));

    expect(settlement.VerifySignedTransfers).toHaveBeenCalledWith(
      'signed',
      'PlatformWallet',
      [
        { destinationAddress: CUSTOMER_WALLET, amountInCents: 1500 },
        { destinationAddress: CUSTOMER_WALLET, amountInCents: 500 },
      ]
    );
  });

  it('sends nothing, and leaves the refund waiting, when the transaction pays something else', async () => {
    const refund = await Create();
    settlement.VerifySignedTransfers.mockRejectedValue(
      new AppError('Not the transfers', 400, 'invalid_request_error')
    );

    await expect(Broadcast(refund)).rejects.toThrow('Not the transfers');
    expect(settlement.SettleTransaction).not.toHaveBeenCalled();
    expect(Stored(refund).status).toBe('requires_action');
  });

  it('keeps a refund pending, and its amount off the balance, while nobody can say if it was sent', async () => {
    const refund = await Create(1500);
    settlement.SettleTransaction.mockResolvedValue({ status: 'unknown' });

    const result = await Broadcast(refund);

    expect(result.status).toBe('pending');
    expect(result.refunds[0]).toMatchObject({
      status: 'pending',
      pending_reason: 'processing',
      destination_details: { crypto: { reference: 'sig_1' } },
    });
    expect(Available()).toBe(-1500);
    expect(StoredCharge().amount_refunded).toBe(1500);
    await expect(refunds.CancelRefund(refund.id, PLATFORM)).rejects.toThrow(
      /`pending`/
    );
  });

  it.each([
    ['paid' as const, 'succeeded', -1500, 1500],
    ['failed' as const, 'failed', 0, 0],
  ])(
    'settles a pending refund when its transaction is broadcast again and is %s',
    async (outcome, status, available, amountRefunded) => {
      const refund = await Create(1500);
      settlement.SettleTransaction.mockResolvedValueOnce({ status: 'unknown' });
      await Broadcast(refund);
      settlement.SettleTransaction.mockResolvedValueOnce({ status: outcome });

      const again = await Broadcast(refund);

      expect(settlement.SettleTransaction).toHaveBeenLastCalledWith(
        'signed',
        'sig_1',
        true
      );
      expect(again.status).toBe(status);
      expect(Stored(refund).status).toBe(status);
      expect(Available()).toBe(available);
      expect(StoredCharge().amount_refunded).toBe(amountRefunded);
    }
  );

  it('does not send another transaction for a refund that is pending', async () => {
    const refund = await Create();
    settlement.SettleTransaction.mockResolvedValue({ status: 'unknown' });
    await Broadcast(refund);
    settlement.VerifySignedTransfers.mockResolvedValue('sig_2');

    await expect(Broadcast(refund)).rejects.toThrow(/`pending`/);
    expect(settlement.SettleTransaction).toHaveBeenCalledTimes(1);
  });

  it('does not settle a second refund with the transaction of the first', async () => {
    const first = await Create(1500);
    const second = await Create(1500);
    await Broadcast(first);

    await expect(Broadcast(second)).rejects.toThrow(/already sent/);
    expect(settlement.SettleTransaction).toHaveBeenCalledTimes(1);
  });

  it('leaves the signature free to be the deposit it is to another platform', async () => {
    await Broadcast(await Create());

    expect(Object.keys(rows[SETTLED])).toEqual(['refund:sig_1']);
  });

  it('announces a refund from its creation to its failure', async () => {
    const refund = await Create();
    settlement.SettleTransaction.mockResolvedValue({ status: 'failed' });
    await Broadcast(refund);

    expect(emitted).toEqual([
      'refund.created',
      'charge.refunded',
      'refund.updated',
      'charge.refund.updated',
      'refund.failed',
      'charge.refund.updated',
    ]);
  });

  it('keeps the ten newest refunds on the charge, and says there are more', async () => {
    for (let count = 0; count < 11; count++) {
      await Create(100);
    }

    const { refunds: listed } = StoredCharge();
    expect(listed?.data).toHaveLength(10);
    expect(listed?.has_more).toBe(true);
  });
});
