import { CreatePayableAccount, CreatePlatform, Platform } from '../support/Api';

interface Listed {
  data: { id: string }[];
}

/**
 * Stripe serves some resources at two paths. The API answers at both: the
 * people of an account at `/persons` and `/people`, and balance transactions
 * at `/balance_transactions` and `/balance/history`.
 */
describe('A path Stripe also serves a resource at', () => {
  let platform: Platform;
  let account: string;

  async function Ids(path: string): Promise<string[]> {
    const { data } = await platform.api.get<Listed>(path);
    return data.data.map((item) => item.id);
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Alternative paths E2E');
    await platform.api.post('/test_helpers/treasury/topups', { amount: 4000 });
    account = await CreatePayableAccount(platform.api);
  });

  it('lists, creates, updates and deletes the people of an account', async () => {
    const people = `/accounts/${account}/people`;
    const persons = `/accounts/${account}/persons`;

    const { data: created } = await platform.api.post(people, {
      first_name: 'Noor',
      last_name: 'Haddad',
    });
    const { data: updated } = await platform.api.post(
      `${people}/${created.id}`,
      { first_name: 'Nour' }
    );
    const { data: fetched } = await platform.api.get(`${people}/${created.id}`);
    const listed = await Ids(people);
    const { data: deleted } = await platform.api.delete(
      `${people}/${created.id}`
    );

    expect(created).toMatchObject({ object: 'person', last_name: 'Haddad' });
    expect(updated.first_name).toBe('Nour');
    expect(fetched.id).toBe(created.id);
    expect(listed).toContain(created.id);
    expect(listed).toEqual(
      expect.arrayContaining(
        (await Ids(persons)).filter((id) => id !== created.id)
      )
    );
    expect(deleted).toMatchObject({ id: created.id, deleted: true });
    expect(await Ids(persons)).not.toContain(created.id);
  });

  it('lists and retrieves balance transactions as the history of the balance', async () => {
    const transactions = await Ids('/balance_transactions?limit=5');

    const history = await Ids('/balance/history?limit=5');
    const { data: one } = await platform.api.get(
      `/balance/history/${transactions[0]}`
    );

    expect(transactions.length).toBeGreaterThan(0);
    expect(history).toEqual(transactions);
    expect(one).toMatchObject({
      id: transactions[0],
      object: 'balance_transaction',
    });
  });
});
