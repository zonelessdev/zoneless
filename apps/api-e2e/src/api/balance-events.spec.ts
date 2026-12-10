import {
  AsAccount,
  CreatePayableAccount,
  CreatePlatform,
  Platform,
} from '../support/Api';

const FUNDING = 10000;
const TRANSFER = 3000;
const PAYOUT = 1200;
const PRICE = 2500;

describe('The event balance.available', () => {
  let platform: Platform;
  let accountId: string;

  /** The available balance each event carried, for one account, oldest first. */
  const Announced = async (account: string): Promise<number[]> => {
    const { data } = await platform.api.get('/events', {
      params: { type: 'balance.available', limit: 100 },
    });
    expect(data.has_more).toBe(false);
    return data.data
      .filter((event: { account: string }) => event.account === account)
      .map(
        (event: { data: { object: { available: { amount: number }[] } } }) =>
          event.data.object.available[0].amount
      )
      .reverse();
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Balance Events E2E');
    accountId = await CreatePayableAccount(platform.api);
  });

  it('is sent with the balance a top-up adds to', async () => {
    await platform.api.post('/test_helpers/treasury/topups', {
      amount: FUNDING,
    });

    expect(await Announced(platform.id)).toEqual([FUNDING]);
  });

  it('is sent for the account a transfer pays, and not for the one that pays it', async () => {
    await platform.api.post('/transfers', {
      amount: TRANSFER,
      currency: 'usdc',
      destination: accountId,
    });

    expect(await Announced(accountId)).toEqual([TRANSFER]);
    expect(await Announced(platform.id)).toEqual([FUNDING]);
  });

  it('is sent when a payout is cancelled, and not when it is created', async () => {
    const { data: payout } = await platform.api.post(
      '/payouts',
      { amount: PAYOUT, currency: 'usdc' },
      AsAccount(accountId)
    );
    expect(await Announced(accountId)).toEqual([TRANSFER]);

    await platform.api.post(`/payouts/${payout.id}/cancel`);

    expect(await Announced(accountId)).toEqual([TRANSFER, TRANSFER]);
  });

  it('is sent when a payout fails', async () => {
    const { data: payout } = await platform.api.post(
      '/payouts',
      { amount: PAYOUT, currency: 'usdc' },
      AsAccount(accountId)
    );

    await platform.api.post('/payouts/broadcast', {
      signed_transaction: 'sim_tx_fail',
      payouts: [payout.id],
    });

    expect(await Announced(accountId)).toEqual([TRANSFER, TRANSFER, TRANSFER]);
  });

  const Pay = async (recurring: boolean): Promise<void> => {
    const { api } = platform;
    const { data: product } = await api.post('/products', {
      name: 'Field Notebook',
    });
    const { data: price } = await api.post('/prices', {
      product: product.id,
      unit_amount: PRICE,
      currency: 'usdc',
      ...(recurring ? { recurring: { interval: 'month' } } : {}),
    });
    const { data: session } = await api.post('/checkout/sessions', {
      mode: recurring ? 'subscription' : 'payment',
      line_items: [{ price: price.id, quantity: 1 }],
      success_url: 'https://example.com/thanks',
    });
    await api.post(`/test_helpers/checkout/sessions/${session.id}/complete`, {
      email: 'ines.okafor@example.com',
    });
  };

  it('is sent with the balance a payment adds to', async () => {
    await Pay(false);

    expect(await Announced(platform.id)).toEqual([
      FUNDING,
      FUNDING - TRANSFER + PRICE,
    ]);
  });

  it('is sent with the balance the first payment of a subscription adds to', async () => {
    await Pay(true);

    expect(await Announced(platform.id)).toEqual([
      FUNDING,
      FUNDING - TRANSFER + PRICE,
      FUNDING - TRANSFER + PRICE * 2,
    ]);
  });
});
