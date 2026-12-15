import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Transaction } from '@solana/web3.js';
import { Zoneless } from '../index';
import {
  BuildRefusedCases,
  BuildSigningCases,
  type SigningCase,
} from './fixtures/PayoutSigning';

/**
 * `payout-signing.json` holds transactions and what the SDK signs them into.
 * The PHP SDK tests its own `sign` against the same file, so every SDK signs
 * a batch of payouts into the same bytes.
 */
interface Fixture {
  cases: (SigningCase & { signed_transaction: string })[];
  refused: SigningCase[];
}

const fixture: Fixture = JSON.parse(
  readFileSync(join(__dirname, 'fixtures/payout-signing.json'), 'utf8')
);

describe('Signing a batch of payouts', () => {
  const zoneless = new Zoneless('sk_test_z_key', 'https://api.example.com', {
    maxNetworkRetries: 0,
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('has a fixture that holds the transactions the tests build', () => {
    const Unsigned = ({
      name,
      secret_key,
      unsigned_transaction,
    }: SigningCase) => ({
      name,
      secret_key,
      unsigned_transaction,
    });

    expect(fixture.cases.map(Unsigned)).toEqual(BuildSigningCases());
    expect(fixture.refused).toEqual(BuildRefusedCases());
  });

  it.each(fixture.cases)('signs $name', (each) => {
    const signed = zoneless.payouts.sign(
      each.unsigned_transaction,
      each.secret_key
    );

    expect(signed).toBe(each.signed_transaction);
    expect(
      Transaction.from(Buffer.from(signed, 'base64')).verifySignatures()
    ).toBe(true);
  });

  it.each(fixture.refused)('refuses $name', (each) => {
    expect(() =>
      zoneless.payouts.sign(each.unsigned_transaction, each.secret_key)
    ).toThrow();
  });

  it('leaves the transaction of a simulated batch as it is', () => {
    expect(zoneless.payouts.sign('sim_tx', 'no key needed')).toBe('sim_tx');
  });

  it('builds, signs and broadcasts the pending payouts', async () => {
    const [{ unsigned_transaction, signed_transaction, secret_key }] =
      fixture.cases;
    const requests: { line: string; body: unknown }[] = [];
    const answers = [
      {
        object: 'list',
        has_more: true,
        data: [{ id: 'po_z_1' }, { id: 'po_z_2' }],
      },
      {
        unsigned_transaction,
        blockhash: 'hash_1',
        last_valid_block_height: 12,
        total_amount: 3000,
      },
      {
        signature: 'sig_1',
        status: 'paid',
        viewer_url: 'https://explorer.example/sig_1',
        payouts: [{ id: 'po_z_1' }, { id: 'po_z_2' }],
      },
    ];
    jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
      const { pathname, search } = new URL(String(url));
      requests.push({
        line: `${init?.method} ${pathname}${search}`,
        body: init?.body ? JSON.parse(String(init.body)) : undefined,
      });
      return new Response(JSON.stringify(answers[requests.length - 1]));
    });

    const result = await zoneless.payouts.processBatch(secret_key);

    expect(requests).toEqual([
      { line: 'GET /v1/payouts?status=pending&limit=10', body: undefined },
      {
        line: 'POST /v1/payouts/build',
        body: { payouts: ['po_z_1', 'po_z_2'] },
      },
      {
        line: 'POST /v1/payouts/broadcast',
        body: {
          signed_transaction,
          payouts: ['po_z_1', 'po_z_2'],
          blockhash: 'hash_1',
          last_valid_block_height: 12,
        },
      },
    ]);
    expect(result).toMatchObject({
      signature: 'sig_1',
      status: 'paid',
      total_amount: 3000,
      has_more: true,
      signed_transaction,
    });
  });
});
