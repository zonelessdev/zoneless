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
  it('reads a sentence for each test, and which are gaps', () => {
    expect(ConformanceBehaviours(source)).toEqual([
      { name: 'A wallet that is frozen refuses a transfer', gap: false },
      {
        name: "A wallet that is frozen keeps the customer's balance",
        gap: true,
      },
      { name: 'A wallet that is closed is not listed', gap: false },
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
