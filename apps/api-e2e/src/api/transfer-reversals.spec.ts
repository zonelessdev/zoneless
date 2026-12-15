import { TransferReversal } from '@zoneless/shared-types';
import {
  AsAccount,
  CreatePayableAccount,
  CreatePlatform,
  GetAvailable,
  GetLedgerTotal,
  Platform,
} from '../support/Api';

const FUNDING = 10000;
const SENT = 3000;

/** A platform that has sent a connected account a transfer. */
async function Send(name: string) {
  const platform = await CreatePlatform(name);
  const { api } = platform;
  const account = await CreatePayableAccount(api);
  await api.post('/test_helpers/treasury/topups', { amount: FUNDING });
  const { data: transfer } = await api.post('/transfers', {
    amount: SENT,
    currency: 'usdc',
    destination: account,
  });
  return {
    platform,
    account,
    transfer: transfer.id as string,
    reversals: `/transfers/${transfer.id}/reversals`,
  };
}

/** What each side has, which has to be what its ledger adds up to. */
async function ExpectBalances(
  { platform, account }: { platform: Platform; account: string },
  accountHas: number,
  paidOut = 0
): Promise<void> {
  const { api } = platform;
  const platformHas = FUNDING - accountHas - paidOut;
  expect(await GetAvailable(api)).toBe(platformHas);
  expect(await GetLedgerTotal(api)).toBe(platformHas);
  expect(await GetAvailable(api, account)).toBe(accountHas);
  expect(await GetLedgerTotal(api, account)).toBe(accountHas);
}

/** How many of some requests were answered, and what the others were refused with. */
async function Race(requests: Promise<unknown>[]) {
  const answers = await Promise.allSettled(requests);
  return {
    made: answers.filter(({ status }) => status === 'fulfilled').length,
    refusals: answers.flatMap((answer) =>
      answer.status === 'rejected' ? [answer.reason.response.status] : []
    ),
  };
}

describe('The balances after a transfer is reversed', () => {
  let sent: Awaited<ReturnType<typeof Send>>;

  beforeAll(async () => {
    sent = await Send('Reversals E2E');
    await sent.platform.api.post(sent.reversals, { amount: 1200 });
  });

  it('are what the ledger of each side adds up to', async () => {
    await ExpectBalances(sent, SENT - 1200);
  });

  it('are the same after the balance of the platform is synced', async () => {
    const { data } = await sent.platform.api.post('/balance/sync');

    expect(data).toMatchObject({
      platform_available: FUNDING - SENT + 1200,
      connected_accounts_owed: SENT - 1200,
      wallet_usdc: FUNDING / 100,
    });
    await ExpectBalances(sent, SENT - 1200);
  });

  it('have an entry of the transfer on each side', async () => {
    const { api } = sent.platform;
    const list = { params: { type: 'transfer_refund' } };
    const { data: platform } = await api.get('/balance_transactions', list);
    const { data: account } = await api.get('/balance_transactions', {
      ...list,
      ...AsAccount(sent.account),
    });

    expect(platform.data).toMatchObject([
      { amount: 1200, source: sent.transfer, account: sent.platform.id },
    ]);
    expect(account.data).toMatchObject([
      { amount: -1200, source: sent.transfer, account: sent.account },
    ]);
  });

  it('are announced with `balance.available` to the platform, which is paid', async () => {
    const { data } = await sent.platform.api.get('/events', {
      params: { type: 'balance.available' },
    });

    expect(data.data[0]).toMatchObject({
      account: sent.platform.id,
      data: { object: { available: [{ amount: FUNDING - SENT + 1200 }] } },
    });
  });
});

describe('A transfer whose account has been paid out', () => {
  it('is reversed only for what the account still has', async () => {
    const sent = await Send('Reversal After Payout E2E');
    const { api } = sent.platform;
    const { data: payout } = await api.post(
      '/payouts',
      { amount: 2000, currency: 'usdc' },
      AsAccount(sent.account)
    );

    await expect(api.post(sent.reversals)).rejects.toMatchObject({
      response: {
        status: 400,
        data: { error: { type: 'invalid_request_error' } },
      },
    });
    await ExpectBalances(sent, SENT - 2000, 2000);

    await api.post(sent.reversals, { amount: 1000 });
    await ExpectBalances(sent, 0, 2000);

    // The USDC of the payout is still in the wallet, and goes to nobody else.
    const { data: synced } = await api.post('/balance/sync');
    expect(synced).toMatchObject({
      platform_available: FUNDING - 2000,
      payouts_waiting: 2000,
    });

    await api.post(`/payouts/${payout.id}/cancel`);
    await api.post(sent.reversals);
    await ExpectBalances(sent, 0);
  });
});

describe('Reversals made at the same moment', () => {
  it('do not take back more than the transfer', async () => {
    const sent = await Send('Reversal Race E2E');
    const { api } = sent.platform;
    // A second transfer, so that the balance would cover what the first does not.
    await api.post('/transfers', {
      amount: SENT,
      currency: 'usdc',
      destination: sent.account,
    });

    const { made, refusals } = await Race(
      Array.from({ length: 5 }, () => api.post(sent.reversals, { amount: 900 }))
    );

    expect(made).toBe(3);
    expect(refusals).toEqual([400, 400]);
    await ExpectBalances(sent, SENT * 2 - 2700);
    const { data: transfer } = await api.get(`/transfers/${sent.transfer}`);
    expect(transfer).toMatchObject({ amount_reversed: 2700, reversed: false });
    expect(transfer.reversals.data).toHaveLength(3);
  });

  it('do not take the balance of the account below zero', async () => {
    const sent = await Send('Reversal Balance Race E2E');
    const { api } = sent.platform;
    const { data: second } = await api.post('/transfers', {
      amount: SENT,
      currency: 'usdc',
      destination: sent.account,
    });
    await api.post(
      '/payouts',
      { amount: SENT, currency: 'usdc' },
      AsAccount(sent.account)
    );

    const { made, refusals } = await Race([
      api.post(sent.reversals),
      api.post(`/transfers/${second.id}/reversals`),
      api.post(
        '/payouts',
        { amount: SENT, currency: 'usdc' },
        AsAccount(sent.account)
      ),
    ]);

    expect(made).toBe(1);
    expect(refusals).toEqual([400, 400]);
    expect(await GetAvailable(api, sent.account)).toBe(0);
    expect(await GetLedgerTotal(api, sent.account)).toBe(0);
    expect(await GetAvailable(api)).toBe(await GetLedgerTotal(api));
  });
});

describe('A transfer pulled from a connected account', () => {
  it('is reversed as that account, and goes back to it', async () => {
    const sent = await Send('Reversed Pull E2E');
    const { api } = sent.platform;
    const asAccount = AsAccount(sent.account);
    const { data: pulled } = await api.post(
      '/transfers',
      { amount: 500, currency: 'usdc', destination: sent.platform.id },
      asAccount
    );
    await ExpectBalances(sent, SENT - 500);

    const { data: reversal } = await api.post<TransferReversal>(
      `/transfers/${pulled.id}/reversals`,
      { amount: 200, expand: ['balance_transaction'] },
      asAccount
    );

    expect(reversal).toMatchObject({
      amount: 200,
      transfer: pulled.id,
      balance_transaction: { amount: 200, account: sent.account },
    });
    await ExpectBalances(sent, SENT - 300);
  });
});

describe('The reversals of a transfer of another platform', () => {
  it('are refused as those of one that does not exist, and the transfer is left', async () => {
    const sent = await Send('Owned Reversals E2E');
    const other = await CreatePlatform('Owned Reversals E2E, the other one');
    const { data: reversal } = await sent.platform.api.post(sent.reversals, {
      amount: 100,
    });
    const one = `${sent.reversals}/${reversal.id}`;

    for (const request of [
      () => other.api.post(sent.reversals),
      () => other.api.get(sent.reversals),
      () => other.api.get(one),
      () => other.api.post(one, { metadata: { seen: '1' } }),
    ]) {
      await expect(request()).rejects.toMatchObject({
        response: {
          status: 404,
          data: { error: { message: 'Transfer not found' } },
        },
      });
    }

    const { data: transfer } = await sent.platform.api.get(
      `/transfers/${sent.transfer}`
    );
    expect(transfer).toMatchObject({
      amount_reversed: 100,
      reversals: { data: [{ id: reversal.id, metadata: {} }] },
    });
    await ExpectBalances(sent, SENT - 100);
  });
});

describe('A request to reverse a transfer that is sent twice', () => {
  it('reverses it once, with the same idempotency key', async () => {
    const sent = await Send('Idempotent Reversal E2E');
    const { api } = sent.platform;
    const once = { headers: { 'Idempotency-Key': 'reverse-order-5512' } };

    const { data: first } = await api.post(
      sent.reversals,
      { amount: 400 },
      once
    );
    const { data: second } = await api.post(
      sent.reversals,
      { amount: 400 },
      once
    );

    expect(second.id).toBe(first.id);
    await ExpectBalances(sent, SENT - 400);
  });
});
