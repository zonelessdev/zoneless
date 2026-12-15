import {
  AsAccount,
  CreatePayableAccount,
  CreatePlatform,
  GetAvailable,
  GetLedgerTotal,
  Platform,
} from '../support/Api';

const FUNDING = 10000;
const TRANSFER = 3000;

describe('Transfer and payout to a connected account', () => {
  let platform: Platform;
  let accountId: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Payouts E2E');
    const { api } = platform;

    await api.post('/test_helpers/treasury/topups', { amount: FUNDING });
    accountId = await CreatePayableAccount(api);
  });

  it('enables payouts once the account is onboarded', async () => {
    const { data } = await platform.api.get(`/accounts/${accountId}`);

    expect(data.payouts_enabled).toBe(true);
  });

  it('moves funds from the platform to the connected account', async () => {
    const { api } = platform;

    await api.post('/transfers', {
      amount: TRANSFER,
      currency: 'usdc',
      destination: accountId,
    });

    expect(await GetAvailable(api)).toBe(FUNDING - TRANSFER);
    expect(await GetAvailable(api, accountId)).toBe(TRANSFER);
  });

  it('leaves the balance as it is when it is synced while an account is owed', async () => {
    const { data: synced } = await platform.api.post('/balance/sync');

    expect(synced).toMatchObject({
      wallet_usdc: FUNDING / 100,
      platform_available: FUNDING - TRANSFER,
      connected_accounts_owed: TRANSFER,
    });
    expect(await GetAvailable(platform.api)).toBe(FUNDING - TRANSFER);
  });

  it('rejects a transfer larger than the platform balance', async () => {
    const { api } = platform;

    await expect(
      api.post('/transfers', {
        amount: FUNDING,
        currency: 'usdc',
        destination: accountId,
      })
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: {
          error: {
            type: 'invalid_request_error',
            code: 'balance_insufficient',
          },
        },
      },
    });
    expect(await GetAvailable(api)).toBe(FUNDING - TRANSFER);
    expect(await GetAvailable(api, accountId)).toBe(TRANSFER);
  });

  it('pays the connected account out through build and broadcast', async () => {
    const { api } = platform;

    const { data: payout } = await api.post(
      '/payouts',
      { amount: TRANSFER, currency: 'usdc' },
      AsAccount(accountId)
    );
    expect(payout.status).toBe('pending');
    expect(await GetAvailable(api, accountId)).toBe(0);

    const { data: synced } = await api.post('/balance/sync');
    expect(synced).toMatchObject({
      platform_available: FUNDING - TRANSFER,
      payouts_waiting: TRANSFER,
    });

    const { data: built } = await api.post('/payouts/build', {
      payouts: [payout.id],
    });
    expect(built).toMatchObject({
      total_amount: TRANSFER,
      recipients_count: 1,
    });

    const { data: broadcast } = await api.post('/payouts/broadcast', {
      signed_transaction: built.unsigned_transaction,
      payouts: [payout.id],
    });
    expect(broadcast.status).toBe('paid');

    const { data: paid } = await api.get(`/payouts/${payout.id}`);
    expect(paid).toMatchObject({
      status: 'paid',
      amount: TRANSFER,
      failure_balance_transaction: null,
    });
  });

  it('rejects a payout larger than the connected balance', async () => {
    await expect(
      platform.api.post(
        '/payouts',
        { amount: 1, currency: 'usdc' },
        AsAccount(accountId)
      )
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: {
          error: {
            type: 'invalid_request_error',
            code: 'balance_insufficient',
          },
        },
      },
    });
  });

  it('keeps both ledgers equal to their balances', async () => {
    const { api } = platform;

    expect(await GetLedgerTotal(api)).toBe(FUNDING - TRANSFER);
    expect(await GetAvailable(api)).toBe(FUNDING - TRANSFER);
    expect(await GetLedgerTotal(api, accountId)).toBe(0);
    expect(await GetAvailable(api, accountId)).toBe(0);
  });
});

// The first payout arrives a second before the others, so a filter for it
// has to look past the newer payouts.
describe('Filtering payouts by arrival date', () => {
  let platform: Platform;
  let accountId: string;
  let payouts: { id: string; arrival_date: number }[];

  beforeAll(async () => {
    platform = await CreatePlatform('Payout filters E2E');
    const { api } = platform;
    await api.post('/test_helpers/treasury/topups', { amount: FUNDING });
    accountId = await CreatePayableAccount(api);
    await api.post('/transfers', {
      amount: TRANSFER,
      currency: 'usdc',
      destination: accountId,
    });

    payouts = [];
    for (const pause of [0, 1100, 0]) {
      await new Promise((resolve) => setTimeout(resolve, pause));
      const { data } = await api.post(
        '/payouts',
        { amount: 100, currency: 'usdc' },
        AsAccount(accountId)
      );
      payouts.push(data);
    }
  });

  async function ListPayouts(arrivalDate: object | number, limit: number) {
    const { data } = await platform.api.get('/payouts', {
      params: { limit, arrival_date: arrivalDate },
      ...AsAccount(accountId),
    });
    return {
      ids: data.data.map((payout: { id: string }) => payout.id),
      hasMore: data.has_more,
    };
  }

  it('finds an older payout behind newer ones', async () => {
    const [first] = payouts;

    expect(await ListPayouts({ lte: first.arrival_date }, 1)).toEqual({
      ids: [first.id],
      hasMore: false,
    });
    expect(await ListPayouts(first.arrival_date, 1)).toEqual({
      ids: [first.id],
      hasMore: false,
    });
  });

  it('applies both ends of a range', async () => {
    const [first, second, third] = payouts;

    const later = await ListPayouts(
      { gt: first.arrival_date, lte: third.arrival_date },
      10
    );

    expect(later.ids.sort()).toEqual([second.id, third.id].sort());
  });

  it('finds payouts by their status', async () => {
    const { data } = await platform.api.get('/payouts', {
      params: { status: 'pending' },
      ...AsAccount(accountId),
    });

    expect(data.data).toHaveLength(payouts.length);
  });

  it.each([
    ['a status that payouts do not have', { status: 'bogus' }],
    ['a limit that is not a number', { limit: 'ten' }],
    ['an arrival date that is not a number', { arrival_date: 'soon' }],
  ])('is refused %s', async (_title, params) => {
    await expect(
      platform.api.get('/payouts', { params, ...AsAccount(accountId) })
    ).rejects.toMatchObject({ response: { status: 400 } });
  });
});

describe('A payout that several requests act on at once', () => {
  const AMOUNT = 1200;
  let platform: Platform;
  let accountId: string;

  const Payout = async (): Promise<string> => {
    const { data } = await platform.api.post(
      '/payouts',
      { amount: AMOUNT, currency: 'usdc' },
      AsAccount(accountId)
    );
    return data.id;
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Payout Races E2E');
    await platform.api.post('/test_helpers/treasury/topups', {
      amount: FUNDING,
    });
    accountId = await CreatePayableAccount(platform.api);
    await platform.api.post('/transfers', {
      amount: TRANSFER,
      currency: 'usdc',
      destination: accountId,
    });
  });

  it('is refunded once when it is cancelled five times at the same moment', async () => {
    const payout = await Payout();
    expect(await GetAvailable(platform.api, accountId)).toBe(TRANSFER - AMOUNT);

    const outcomes = await Promise.allSettled(
      Array.from({ length: 5 }, () =>
        platform.api.post(`/payouts/${payout}/cancel`)
      )
    );

    expect(
      outcomes.filter((outcome) => outcome.status === 'fulfilled')
    ).toHaveLength(1);
    // The others see the payout is no longer pending, rather than a failure of the server.
    expect(
      outcomes.flatMap((outcome) =>
        outcome.status === 'rejected' ? [outcome.reason.response?.status] : []
      )
    ).toEqual([400, 400, 400, 400]);
    expect(await GetAvailable(platform.api, accountId)).toBe(TRANSFER);
    expect(await GetLedgerTotal(platform.api, accountId)).toBe(TRANSFER);
  });

  it('is refused when a batch names it twice', async () => {
    const payout = await Payout();

    await expect(
      platform.api.post('/payouts/build', { payouts: [payout, payout] })
    ).rejects.toMatchObject({ response: { status: 400 } });
    await expect(
      platform.api.post('/payouts/broadcast', {
        signed_transaction: 'sim_tx',
        payouts: [payout, payout],
      })
    ).rejects.toMatchObject({ response: { status: 400 } });
    expect(await GetAvailable(platform.api, accountId)).toBe(TRANSFER - AMOUNT);
  });
});

describe('A payout whose amount comes back to the balance', () => {
  const AMOUNT = 1200;
  let platform: Platform;
  let accountId: string;

  const Payout = async (): Promise<string> => {
    const { data } = await platform.api.post(
      '/payouts',
      { amount: AMOUNT, currency: 'usdc' },
      AsAccount(accountId)
    );
    return data.id;
  };

  const EntriesOf = async (payout: string) => {
    const { data } = await platform.api.get('/balance_transactions', {
      params: { source: payout },
      ...AsAccount(accountId),
    });
    return data.data.map(
      (entry: { type: string; amount: number; status: string }) => ({
        type: entry.type,
        amount: entry.amount,
        status: entry.status,
      })
    );
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Payout Returns E2E');
    await platform.api.post('/test_helpers/treasury/topups', {
      amount: FUNDING,
    });
    accountId = await CreatePayableAccount(platform.api);
    await platform.api.post('/transfers', {
      amount: TRANSFER,
      currency: 'usdc',
      destination: accountId,
    });
  });

  it('has an entry on the ledger for what a cancelled payout gives back', async () => {
    const payout = await Payout();

    await platform.api.post(`/payouts/${payout}/cancel`);

    expect(await EntriesOf(payout)).toEqual(
      expect.arrayContaining([
        { type: 'payout', amount: -AMOUNT, status: 'available' },
        { type: 'payout_cancel', amount: AMOUNT, status: 'available' },
      ])
    );
    expect(await GetAvailable(platform.api, accountId)).toBe(TRANSFER);
    expect(await GetLedgerTotal(platform.api, accountId)).toBe(TRANSFER);
  });

  it('has an entry on the ledger for what a failed payout gives back', async () => {
    const payout = await Payout();

    const { data: broadcast } = await platform.api.post('/payouts/broadcast', {
      signed_transaction: 'sim_tx_fail',
      payouts: [payout],
    });
    expect(broadcast.status).toBe('failed');

    const { data: failed } = await platform.api.get(`/payouts/${payout}`);
    expect(failed.status).toBe('failed');
    expect(await EntriesOf(payout)).toEqual(
      expect.arrayContaining([
        { type: 'payout', amount: -AMOUNT, status: 'available' },
        { type: 'payout_failure', amount: AMOUNT, status: 'available' },
      ])
    );
    expect(await GetAvailable(platform.api, accountId)).toBe(TRANSFER);
    expect(await GetLedgerTotal(platform.api, accountId)).toBe(TRANSFER);
  });
});

describe('A payout that is cancelled or fails', () => {
  const AMOUNT = 1200;
  let platform: Platform;
  let accountId: string;

  const Payout = async (): Promise<string> => {
    const { data } = await platform.api.post(
      '/payouts',
      { amount: AMOUNT, currency: 'usdc' },
      AsAccount(accountId)
    );
    expect(data.failure_balance_transaction).toBeNull();
    return data.id;
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Payout Failure Entry E2E');
    await platform.api.post('/test_helpers/treasury/topups', {
      amount: FUNDING,
    });
    accountId = await CreatePayableAccount(platform.api);
    await platform.api.post('/transfers', {
      amount: TRANSFER,
      currency: 'usdc',
      destination: accountId,
    });
  });

  it('names the balance transaction that returns its amount, when it is cancelled', async () => {
    const payout = await Payout();

    const { data: canceled } = await platform.api.post(
      `/payouts/${payout}/cancel`
    );
    const { data: returned } = await platform.api.get(
      `/balance_transactions/${canceled.failure_balance_transaction}`
    );

    expect(returned).toMatchObject({
      type: 'payout_cancel',
      amount: AMOUNT,
      source: payout,
    });
  });

  it('gives that balance transaction in full when asked to expand it, when it fails', async () => {
    const payout = await Payout();
    await platform.api.post('/payouts/broadcast', {
      signed_transaction: 'sim_tx_fail',
      payouts: [payout],
    });

    const { data: failed } = await platform.api.get(`/payouts/${payout}`, {
      params: { expand: ['failure_balance_transaction'] },
    });

    expect(failed.failure_balance_transaction).toMatchObject({
      object: 'balance_transaction',
      type: 'payout_failure',
      amount: AMOUNT,
      source: payout,
    });
  });
});
