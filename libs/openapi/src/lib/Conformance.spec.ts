import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  ConformanceBehaviours,
  ConformanceFolder,
  ConformanceHash,
  ConformanceRecordPath,
  ConformanceRequest,
  MergeConformanceRequests,
  ReadConformanceTests,
} from './Conformance';

const source = `
describe('A wallet that is frozen', () => {
  it('refuses a transfer', () => {});
  Gap("keeps the customer's balance", () => {});
});
describe('A wallet that is closed', () => {
  it(\`is not listed\`, () => {});
});
`;

describe('ConformanceBehaviours', () => {
  it('reads the situation and the check of each test, and which are gaps', () => {
    const frozen = 'A wallet that is frozen';
    expect(ConformanceBehaviours(source)).toEqual([
      { subject: frozen, name: 'refuses a transfer', gap: false },
      { subject: frozen, name: "keeps the customer's balance", gap: true },
      { subject: 'A wallet that is closed', name: 'is not listed', gap: false },
    ]);
  });
});

describe('ConformanceHash', () => {
  it('changes when the test does', () => {
    expect(ConformanceHash(source)).toBe(ConformanceHash(source));
    expect(ConformanceHash(`${source} `)).not.toBe(ConformanceHash(source));
  });
});

describe('ConformanceFolder', () => {
  it('names the folder of a feature', () => {
    expect(ConformanceFolder('Checkout Sessions')).toBe('checkout-sessions');
    expect(ConformanceFolder('Coupons, promotion codes and discounts')).toBe(
      'coupons-promotion-codes-and-discounts'
    );
  });
});

describe('ConformanceRequest', () => {
  it('keeps the endpoint without its IDs and the names of the parameters', () => {
    expect(
      ConformanceRequest('post', '/v1/payment_intents/pi_3Sa9Lk/capture', [
        'items[0][price]',
        'items[1][price]',
        'automatic_tax[enabled]',
        'expand[0]',
        'limit',
      ])
    ).toEqual({
      method: 'POST',
      path: '/v1/payment_intents/{}/capture',
      parameters: [
        'automatic_tax',
        'automatic_tax.enabled',
        'expand',
        'expand[]',
        'items',
        'items[]',
        'items[].price',
        'limit',
      ],
    });
  });
});

describe('MergeConformanceRequests', () => {
  it('gives each endpoint once, with every parameter it was given', () => {
    expect(
      MergeConformanceRequests([
        { method: 'POST', path: '/v1/wallets', parameters: ['label'] },
        { method: 'GET', path: '/v1/wallets', parameters: [] },
        { method: 'POST', path: '/v1/wallets', parameters: ['memo', 'label'] },
      ])
    ).toEqual([
      { method: 'GET', path: '/v1/wallets', parameters: [] },
      { method: 'POST', path: '/v1/wallets', parameters: ['label', 'memo'] },
    ]);
  });
});

describe('ReadConformanceTests', () => {
  let root: string;

  const Write = (path: string, text: string) =>
    writeFileSync(join(root, path), text);
  const Record = (test: string, hash: string) =>
    Write(
      ConformanceRecordPath(test),
      JSON.stringify({ checked: '2026-12-01', hash, requests: [] })
    );

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'conformance-'));
    mkdirSync(join(root, 'wallets'));
  });

  afterEach(() => rmSync(root, { recursive: true }));

  it('keeps the record of a test beside it', () => {
    expect(ConformanceRecordPath('wallets/frozen.spec.ts')).toBe(
      'wallets/frozen.stripe.json'
    );
  });

  it('gives the day a test passed against Stripe, from the record beside it', () => {
    Write('wallets/frozen.spec.ts', source);
    Record('wallets/frozen.spec.ts', ConformanceHash(source));

    expect(ReadConformanceTests(root)).toMatchObject([
      {
        path: 'wallets/frozen.spec.ts',
        folder: 'wallets',
        checked: '2026-12-01',
      },
    ]);
  });

  it('counts a test as unchecked when it has changed since, or has no record', () => {
    Write('wallets/frozen.spec.ts', source);
    Record('wallets/frozen.spec.ts', ConformanceHash('an older text'));
    Write('wallets/closed.spec.ts', source);

    expect(
      ReadConformanceTests(root).map(({ path, checked }) => ({ path, checked }))
    ).toEqual([
      { path: 'wallets/closed.spec.ts', checked: undefined },
      { path: 'wallets/frozen.spec.ts', checked: undefined },
    ]);
  });
});
