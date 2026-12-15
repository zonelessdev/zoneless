import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Zoneless } from '../index';

// Refunds are signed as payouts are, which Payouts.spec.ts tests case by case.
const [SIGNED] = JSON.parse(
  readFileSync(join(__dirname, 'fixtures/payout-signing.json'), 'utf8')
).cases;

describe('Sending a batch of refunds', () => {
  const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com', {
    maxNetworkRetries: 0,
  });
  const refunds = ['re_z_1', 're_z_2'];

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('signs the transaction it is given', () => {
    expect(
      zoneless.refunds.sign(SIGNED.unsigned_transaction, SIGNED.secret_key)
    ).toBe(SIGNED.signed_transaction);
  });

  /** Gives each request the next answer, and returns what was requested. */
  function Answer(...answers: unknown[]) {
    const requests: { line: string; body: unknown }[] = [];
    jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
      const { pathname, search } = new URL(String(url));
      requests.push({
        line: `${init?.method} ${pathname}${search}`,
        body: init?.body ? JSON.parse(String(init.body)) : undefined,
      });
      return new Response(JSON.stringify(answers[requests.length - 1]));
    });
    return requests;
  }

  it('builds, signs and broadcasts the refunds it is given', async () => {
    const requests = Answer(
      {
        unsigned_transaction: SIGNED.unsigned_transaction,
        total_amount: 3000,
      },
      { signature: 'sig_1', status: 'pending', refunds: [] }
    );

    const result = await zoneless.refunds.processBatch(SIGNED.secret_key, {
      refunds,
    });

    expect(requests).toEqual([
      { line: 'POST /v1/refunds/build', body: { refunds } },
      {
        line: 'POST /v1/refunds/broadcast',
        body: { signed_transaction: SIGNED.signed_transaction, refunds },
      },
    ]);
    expect(result).toMatchObject({
      signature: 'sig_1',
      status: 'pending',
      total_amount: 3000,
      has_more: false,
      signed_transaction: SIGNED.signed_transaction,
    });
  });

  it('sends no transaction when no refund waits', async () => {
    const requests = Answer({ data: [], has_more: false });

    const result = await zoneless.refunds.processBatch('no key needed', {
      limit: 25,
    });

    expect(requests).toEqual([
      { line: 'GET /v1/refunds?status=requires_action&limit=10' },
    ]);
    expect(result).toMatchObject({ refunds: [], has_more: false });
  });

  it('sends batch after batch until no refund waits', async () => {
    const Batch = (id: string, has_more: boolean) => [
      { data: [{ id }], has_more },
      { unsigned_transaction: 'sim_tx', total_amount: 1000 },
      { signature: `sig_${id}`, status: 'succeeded', refunds: [{ id }] },
    ];
    const requests = Answer(
      ...Batch('re_z_1', true),
      ...Batch('re_z_2', false)
    );

    const results = await zoneless.refunds.processAll('no key needed', {
      delayBetweenBatchesMs: 0,
    });

    expect(requests).toHaveLength(6);
    expect(results.map(({ signature }) => signature)).toEqual([
      'sig_re_z_1',
      'sig_re_z_2',
    ]);
    expect(requests[5].body).toEqual({
      signed_transaction: 'sim_tx',
      refunds: ['re_z_2'],
    });
  });
});
