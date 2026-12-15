/**
 * What every unit test of the API starts from, so that a spec does not write
 * it out: a database that reads and writes nothing, IDs and a clock that give
 * the same values each run, and a configuration that reads no environment.
 * Jest runs this file before each spec.
 *
 * A spec that tests one of these for real takes it back with `jest.unmock`,
 * and one that needs other values mocks the module itself, which replaces
 * what is here.
 *
 * This file imports nothing: a module it loaded would be loaded before the
 * spec had said what to mock.
 */

type Setup = typeof import('./Setup');

jest.mock('../modules/Database');

jest.mock('../utils/IdGenerator', () => {
  const { DeterministicId, DeterministicUrlSlug } =
    jest.requireActual<Setup>('./Setup');
  return {
    GenerateId: jest.fn((prefix: string) => DeterministicId(prefix)),
    GenerateUrlSlug: jest.fn(() => DeterministicUrlSlug()),
    GenerateInvoicePrefix: jest.fn(() => 'TESTPREF'),
    GenerateCouponId: jest.fn(() => 'TESTCOUP'),
    GeneratePromotionCode: jest.fn(() => 'TESTCODE'),
  };
});

jest.mock('../utils/Timestamp', () => {
  const { GetFixedTimestamp } = jest.requireActual<Setup>('./Setup');
  return { Now: jest.fn(() => GetFixedTimestamp()) };
});

jest.mock('../modules/AppConfig', () => ({
  GetDailyFeeLimitLamports: jest.fn(() => 20_000_000),
  GetAppConfig: jest.fn(() => ({
    dashboardUrl: 'http://localhost:4200',
    checkoutUrl: 'http://localhost:4200',
    paymentLinkUrl: 'http://localhost:4200',
    livemode: false,
    appSecret: 'test-secret',
  })),
  GetCheckoutFeePayerSecretKey: jest.fn(() => null),
  IsOperatorMode: jest.fn(() => false),
  IsCheckoutFeeSponsored: jest.fn(() => false),
}));
