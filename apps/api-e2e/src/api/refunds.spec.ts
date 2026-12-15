import { Charge, Refund } from '@zoneless/shared-types';
import {
  CreatePlatform,
  GetAvailable,
  GetLedgerTotal,
  Platform,
} from '../support/Api';
import { WebhookListener } from '../support/WebhookListener';

const PAID = 6000;

/** What the test mode's network takes as a transaction that does not go through. */
const FAILING_TRANSACTION = 'sim_tx_fail';

/** Has a customer pay the platform through a Checkout Session. */
async function Pay({ api }: Platform, amount = PAID): Promise<Charge> {
  const { data: session } = await api.post('/checkout/sessions', {
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'usdc',
          unit_amount: amount,
          product_data: { name: 'Enamel Mug' },
        },
        quantity: 1,
      },
    ],
    success_url: 'https://example.com/thanks',
  });
  const { data: paid } = await api.post(
    `/test_helpers/checkout/sessions/${session.id}/complete`,
    { email: 'ada.fenwick@example.com' }
  );
  const { data: charges } = await api.get('/charges', {
    params: { payment_intent: paid.payment_intent },
  });
  return charges.data[0];
}

async function Create(
  { api }: Platform,
  params: Record<string, unknown>
): Promise<Refund> {
  return (await api.post('/refunds', params)).data;
}

async function Broadcast(
  { api }: Platform,
  refunds: string[],
  signedTransaction?: string
) {
  const { data: built } = await api.post('/refunds/build', { refunds });
  const { data } = await api.post('/refunds/broadcast', {
    refunds,
    signed_transaction: signedTransaction ?? built.unsigned_transaction,
  });
  return data;
}

const refused = (error: Record<string, unknown> = {}) => ({
  response: {
    status: 400,
    data: { error: { type: 'invalid_request_error', ...error } },
  },
});

/** The balance is what the ledger adds up to, and is this much. */
async function ExpectBalance({ api }: Platform, amount: number) {
  expect(await GetAvailable(api)).toBe(amount);
  expect(await GetLedgerTotal(api)).toBe(amount);
}

describe('A refund that waits to be signed', () => {
  let platform: Platform;
  let charge: Charge;
  let refund: Refund;

  beforeAll(async () => {
    platform = await CreatePlatform('Waiting Refund E2E');
    charge = await Pay(platform);
    refund = await Create(platform, { charge: charge.id, amount: 2500 });
  });

  it('goes back to the wallet that paid', () => {
    const wallet = charge.payment_method_details?.crypto?.buyer_address;

    expect(wallet).toEqual(expect.any(String));
    expect(refund).toMatchObject({
      status: 'requires_action',
      next_action: { type: 'sign_transaction' },
      destination_details: {
        type: 'crypto',
        crypto: { reference: null, wallet_address: wallet },
      },
    });
  });

  it('has its amount off the balance already', async () => {
    await ExpectBalance(platform, PAID - 2500);
  });

  it('keeps its amount off the balance when the balance is synced', async () => {
    const { data } = await platform.api.post('/balance/sync');

    expect(data).toMatchObject({
      platform_available: PAID - 2500,
      refunds_waiting: 2500,
    });
    await ExpectBalance(platform, PAID - 2500);
  });

  it('counts towards what is refunded of the charge', async () => {
    const { data } = await platform.api.get(`/charges/${charge.id}`);

    expect(data).toMatchObject({
      amount_refunded: 2500,
      refunded: false,
      refunds: { data: [{ id: refund.id, status: 'requires_action' }] },
    });
  });

  it('gives its amount back when it is canceled', async () => {
    const { data: canceled } = await platform.api.post(
      `/refunds/${refund.id}/cancel`
    );

    expect(canceled).toMatchObject({
      status: 'canceled',
      next_action: null,
      failure_reason: 'merchant_request',
      failure_balance_transaction: expect.any(String),
    });
    await ExpectBalance(platform, PAID);
    const { data } = await platform.api.get(`/charges/${charge.id}`);
    expect(data).toMatchObject({
      amount_refunded: 0,
      refunds: { data: [{ id: refund.id, status: 'canceled' }] },
    });
  });

  it('can be neither sent nor canceled again once it is canceled', async () => {
    const refunds = [refund.id];

    await expect(
      platform.api.post('/refunds/build', { refunds })
    ).rejects.toMatchObject(refused());
    await expect(
      platform.api.post('/refunds/broadcast', {
        refunds,
        signed_transaction: 'sim_tx',
      })
    ).rejects.toMatchObject(refused());
    await expect(
      platform.api.post(`/refunds/${refund.id}/cancel`)
    ).rejects.toMatchObject(refused());
    await ExpectBalance(platform, PAID);
  });
});

describe('Refunds sent in one transaction', () => {
  let platform: Platform;
  let refunds: Refund[];

  beforeAll(async () => {
    platform = await CreatePlatform('Refund Batch E2E');
    const charges = [await Pay(platform), await Pay(platform)];
    refunds = [
      await Create(platform, { charge: charges[0].id, amount: 1000 }),
      await Create(platform, { charge: charges[1].id }),
    ];
  });

  it('are built into a transaction of their total', async () => {
    const { data } = await platform.api.post('/refunds/build', {
      refunds: refunds.map(({ id }) => id),
    });

    expect(data).toMatchObject({
      object: 'refund_batch_build',
      total_amount: 1000 + PAID,
      recipients_count: 2,
    });
  });

  it('are listed with the status `requires_action` until they are sent', async () => {
    const ListIds = async (status: string) => {
      const { data } = await platform.api.get('/refunds', {
        params: { status },
      });
      return data.data.map(({ id }: Refund) => id);
    };

    expect(await ListIds('requires_action')).toEqual(
      expect.arrayContaining(refunds.map(({ id }) => id))
    );
    expect(await ListIds('succeeded')).toEqual([]);
  });

  it('succeed together, under the signature of the transaction', async () => {
    const broadcast = await Broadcast(
      platform,
      refunds.map(({ id }) => id)
    );

    expect(broadcast).toMatchObject({
      object: 'refund_batch_broadcast',
      status: 'succeeded',
    });
    expect(broadcast.refunds).toHaveLength(2);
    for (const refund of broadcast.refunds) {
      expect(refund).toMatchObject({
        status: 'succeeded',
        next_action: null,
        pending_reason: null,
        destination_details: { crypto: { reference: broadcast.signature } },
      });
    }
    await ExpectBalance(platform, PAID - 1000);
  });

  it('are not sent or canceled again', async () => {
    await expect(
      platform.api.post('/refunds/broadcast', {
        refunds: [refunds[0].id],
        signed_transaction: 'sim_tx',
      })
    ).rejects.toMatchObject(refused());
    await expect(
      platform.api.post(`/refunds/${refunds[0].id}/cancel`)
    ).rejects.toMatchObject(refused());
  });
});

describe('A refund whose transaction does not go through', () => {
  const listener = new WebhookListener();
  let platform: Platform;
  let charge: Charge;
  let refund: Refund;

  beforeAll(async () => {
    platform = await CreatePlatform('Failed Refund E2E');
    await platform.api.post('/webhook_endpoints', {
      url: await listener.Start(),
      enabled_events: ['refund.failed', 'charge.refund.updated'],
    });
    charge = await Pay(platform);
    const { id } = await Create(platform, { charge: charge.id });
    const broadcast = await Broadcast(platform, [id], FAILING_TRANSACTION);
    expect(broadcast).toMatchObject({
      status: 'failed',
      failure_message: expect.any(String),
    });
    [refund] = broadcast.refunds;
  });

  afterAll(() => listener.Stop());

  it('has failed, with its amount back on the balance', async () => {
    expect(refund).toMatchObject({
      status: 'failed',
      failure_reason: 'declined',
      failure_balance_transaction: expect.any(String),
    });
    await ExpectBalance(platform, PAID);
  });

  it('names the ledger entry that put its amount back', async () => {
    const { data } = await platform.api.get(`/refunds/${refund.id}`, {
      params: { expand: ['failure_balance_transaction.source'] },
    });

    expect(data.failure_balance_transaction).toMatchObject({
      amount: PAID,
      type: 'refund_failure',
      reporting_category: 'refund_failure',
      source: { id: refund.id, object: 'refund' },
    });
  });

  it('is announced with the event `refund.failed`', async () => {
    const { event } = await listener.WaitFor('refund.failed');

    expect(event.data).toMatchObject({
      object: { id: refund.id, status: 'failed' },
      previous_attributes: { status: 'pending', failure_reason: null },
    });
  });

  it('leaves the payment to be refunded again', async () => {
    const again = await Create(platform, { charge: charge.id });

    expect(again.amount).toBe(PAID);
    await ExpectBalance(platform, 0);
  });
});

describe('A refund that cannot be paid for or made', () => {
  let platform: Platform;
  let charge: Charge;

  beforeAll(async () => {
    platform = await CreatePlatform('Refused Refund E2E');
    charge = await Pay(platform);
  });

  it('is refused when the balance does not cover it', async () => {
    const { data: account } = await platform.api.post('/accounts', {
      type: 'express',
      email: 'tomas.reyes@example.com',
      country: 'US',
    });
    await platform.api.post('/transfers', {
      amount: 100,
      currency: 'usdc',
      destination: account.id,
    });

    await expect(Create(platform, { charge: charge.id })).rejects.toMatchObject(
      refused({ code: 'balance_insufficient' })
    );
    await ExpectBalance(platform, PAID - 100);
  });

  it('is refused for a charge no wallet paid', async () => {
    const { data: unpaid } = await platform.api.post('/charges', {
      amount: 900,
      currency: 'usdc',
      source: 'pm_z_wallet',
    });

    await expect(Create(platform, { charge: unpaid.id })).rejects.toMatchObject(
      refused()
    );
    await ExpectBalance(platform, PAID - 100);
  });

  it.each(['reverse_transfer', 'refund_application_fee'])(
    'is refused `%s`, which it would not act on',
    async (parameter) => {
      await expect(
        Create(platform, { charge: charge.id, amount: 100, [parameter]: true })
      ).rejects.toMatchObject(refused());
    }
  );

  it('is not found by another platform, nor is its payment', async () => {
    const refund = await Create(platform, { charge: charge.id, amount: 100 });
    const { api } = await CreatePlatform('Other Refund E2E');

    const answers = await Promise.allSettled([
      api.get(`/refunds/${refund.id}`),
      api.post(`/refunds/${refund.id}`, { metadata: { a: 'b' } }),
      api.post(`/refunds/${refund.id}/cancel`),
      api.post('/refunds/build', { refunds: [refund.id] }),
      api.post('/refunds/broadcast', {
        refunds: [refund.id],
        signed_transaction: 'sim_tx',
      }),
      api.post('/refunds', { charge: charge.id }),
      api.get('/refunds', { params: { charge: charge.id } }),
      api.get(`/charges/${charge.id}/refunds`),
    ]);

    for (const answer of answers) {
      expect(answer).toMatchObject({
        status: 'rejected',
        reason: {
          response: {
            status: 404,
            data: { error: { code: 'resource_missing' } },
          },
        },
      });
    }
    expect((await api.get('/refunds')).data.data).toEqual([]);
  });
});

describe('A payment that several requests refund at once', () => {
  let platform: Platform;

  beforeEach(async () => {
    platform = await CreatePlatform('Refund Races E2E');
    // So that the balance would cover more than the payment.
    await platform.api.post('/test_helpers/treasury/topups', { amount: PAID });
  });

  const Succeeded = (outcomes: PromiseSettledResult<unknown>[]) =>
    outcomes.filter(({ status }) => status === 'fulfilled').length;

  it('is refunded up to its amount and no further', async () => {
    const charge = await Pay(platform);
    const outcomes = await Promise.allSettled(
      Array.from({ length: 5 }, () =>
        Create(platform, { charge: charge.id, amount: PAID / 2 })
      )
    );

    const refunds = Succeeded(outcomes);
    expect(refunds).toBeGreaterThan(0);
    expect(refunds).toBeLessThanOrEqual(2);
    await ExpectBalance(platform, 2 * PAID - (refunds * PAID) / 2);
    const { data } = await platform.api.get(`/charges/${charge.id}`);
    expect(data.amount_refunded).toBe((refunds * PAID) / 2);
  });

  it('is given back once when its refund is canceled five times', async () => {
    const charge = await Pay(platform);
    const { id } = await Create(platform, { charge: charge.id });
    const outcomes = await Promise.allSettled(
      Array.from({ length: 5 }, () =>
        platform.api.post(`/refunds/${id}/cancel`)
      )
    );

    expect(Succeeded(outcomes)).toBe(1);
    await ExpectBalance(platform, 2 * PAID);
  });

  it('is either sent or canceled when both are asked for', async () => {
    const charge = await Pay(platform);
    const { id } = await Create(platform, { charge: charge.id });
    const outcomes = await Promise.allSettled([
      platform.api.post(`/refunds/${id}/cancel`),
      platform.api.post('/refunds/broadcast', {
        refunds: [id],
        signed_transaction: 'sim_tx',
      }),
      platform.api.post('/refunds/broadcast', {
        refunds: [id],
        signed_transaction: 'sim_tx',
      }),
    ]);

    expect(Succeeded(outcomes)).toBe(1);
    const { data: refund } = await platform.api.get(`/refunds/${id}`);
    const sent = refund.status === 'succeeded';
    expect(sent || refund.status === 'canceled').toBe(true);
    await ExpectBalance(platform, sent ? PAID : 2 * PAID);
  });
});
