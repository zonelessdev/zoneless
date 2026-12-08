import {
  ConformanceBehaviours,
  ConformanceFolder,
  ConformanceHash,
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
