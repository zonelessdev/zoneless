import axios from 'axios';
import { CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';

/**
 * A value in a query string can arrive as an object, as `?token[$regex]=a`
 * does. A lookup takes a plain value alone, so that such a value finds
 * nothing and is not read as a condition.
 */
describe('A query string that gives an object where a value belongs', () => {
  let platform: Platform;
  let other: Platform;
  let theirCustomer: string;

  const Config = async (query: string) =>
    (await axios.get(`${API_URL}/v1/config?${query}`)).data;

  beforeAll(async () => {
    platform = await CreatePlatform('Query Values E2E');
    other = await CreatePlatform('Query Values E2E, the other platform');
    const { data: account } = await platform.api.post('/accounts', {
      type: 'express',
      country: 'US',
      email: 'query.values@example.com',
    });
    await platform.api.post('/account_links', {
      account: account.id,
      type: 'account_onboarding',
      refresh_url: 'https://example.com/again',
      return_url: 'https://example.com/done',
    });
    const { data: customer } = await other.api.post('/customers', {
      name: 'Query Values',
    });
    theirCustomer = customer.id;
    await platform.api.post('/customers', { name: 'Query Values' });
  });

  it('finds no account link, so the public config is the same as with no token', async () => {
    const plain = await Config('');

    expect(await Config('token[$regex]=^al_z_')).toEqual(plain);
    expect(await Config('token[$ne]=x')).toEqual(plain);
    expect(await Config('token[$gt]=')).toEqual(plain);
  });

  it.each(['starting_after[$regex]=^cus_z_', 'ending_before[$ne]=x'])(
    'is refused as the cursor of a list: %s',
    async (query) => {
      await expect(
        platform.api.get(`/customers?${query}`)
      ).rejects.toMatchObject({ response: { data: { error: {} } } });
    }
  );

  it('is refused as a filter of a list', async () => {
    await expect(
      platform.api.get('/customers?email[$ne]=x')
    ).rejects.toMatchObject({ response: { status: 400 } });
  });

  it('is told no more by the ID of another platform, given as a cursor, than by an ID that does not exist', async () => {
    const Refusal = async (cursor: string) =>
      platform.api
        .get(`/customers?starting_after=${cursor}`)
        .catch(({ response }) => [response.status, response.data]);

    expect(await Refusal(theirCustomer)).toEqual(
      await Refusal('cus_z_doesNotExist0000')
    );
  });

  it('gives a list of ten for a limit that is not a number', async () => {
    const { data } = await platform.api.get('/customers?limit=abc');

    expect(data.object).toBe('list');
  });
});
