import { CreatePayableAccount, CreatePlatform, Platform } from '../support/Api';

const REFUSED = {
  response: {
    status: 400,
    data: { error: { type: 'invalid_request_error' } },
  },
};

/**
 * A list is paged from an item of it. A cursor that is no item of the list,
 * or one given in both directions, is a mistake in the request: it is
 * refused as one, on every list.
 */
describe('A list given a cursor it cannot page from', () => {
  let platform: Platform;
  let lists: string[];

  beforeAll(async () => {
    platform = await CreatePlatform('List cursors E2E');
    const account = await CreatePayableAccount(platform.api);
    lists = [
      '/accounts',
      `/accounts/${account}/persons`,
      `/accounts/${account}/external_accounts`,
      '/api_keys',
      '/balance_transactions',
      '/charges',
      '/checkout/sessions',
      '/customers',
      '/events',
      '/identity/verification_sessions',
      '/invoiceitems',
      '/invoices',
      '/payment_intents',
      '/payment_links',
      '/payouts',
      '/prices',
      '/products',
      '/subscriptions',
      '/topups',
      '/transfers',
      '/webhook_endpoints',
    ];
  });

  const Refusals = async (query: string) => {
    const answers = await Promise.all(
      lists.map(async (list) => {
        const status = await platform.api.get(`${list}?${query}`).then(
          () => 200,
          (error) => error.response?.status
        );
        return [list, status];
      })
    );
    return answers.filter(([, status]) => status !== 400);
  };

  it('is refused when the cursor is no item of the list', async () => {
    expect(await Refusals('starting_after=nothing_of_the_list')).toEqual([]);
    expect(await Refusals('ending_before=nothing_of_the_list')).toEqual([]);
  });

  it('is refused when it is given a cursor in both directions', async () => {
    expect(await Refusals('starting_after=one&ending_before=other')).toEqual(
      []
    );
  });

  it('says the request is the mistake', async () => {
    await expect(
      platform.api.get('/customers?starting_after=nothing_of_the_list')
    ).rejects.toMatchObject(REFUSED);
  });

  it('refuses a list of events that names its types in two ways', async () => {
    await expect(
      platform.api.get('/events?type=payout.paid&types[]=payout.failed')
    ).rejects.toMatchObject(REFUSED);
  });
});
