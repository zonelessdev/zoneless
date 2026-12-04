import { ServedUrl } from '../middleware/AlternativePaths';

describe('ServedUrl', () => {
  it.each([
    ['/accounts/acct_z_1/people', '/accounts/acct_z_1/persons'],
    [
      '/accounts/acct_z_1/people/person_z_2',
      '/accounts/acct_z_1/persons/person_z_2',
    ],
    [
      '/accounts/acct_z_1/people?limit=3&relationship[owner]=true',
      '/accounts/acct_z_1/persons?limit=3&relationship[owner]=true',
    ],
    ['/balance/history', '/balance_transactions'],
    ['/balance/history/txn_z_3', '/balance_transactions/txn_z_3'],
    ['/balance/history?limit=5', '/balance_transactions?limit=5'],
  ])('answers %s at %s', (url, served) => {
    expect(ServedUrl(url)).toBe(served);
  });

  it.each([
    '/accounts/acct_z_1/persons',
    '/accounts/acct_z_1/peoples',
    '/balance',
    '/balance/historic',
    '/balance_transactions',
    '/customers/people',
  ])('leaves %s as it is', (url) => {
    expect(ServedUrl(url)).toBe(url);
  });
});
