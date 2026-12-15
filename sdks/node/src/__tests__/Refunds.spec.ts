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

  it('builds, signs and broadcasts the refunds it is given', async () => {
    const requests: { line: string; body: unknown }[] = [];
    const answers = [
      { unsigned_transaction: SIGNED.unsigned_transaction },
      { signature: 'sig_1', status: 'pending', refunds: [] },
    ];
    jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
      requests.push({
        line: `${init?.method} ${new URL(String(url)).pathname}`,
        body: JSON.parse(String(init?.body)),
      });
      return new Response(JSON.stringify(answers[requests.length - 1]));
    });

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
      signed_transaction: SIGNED.signed_transaction,
    });
  });
});
