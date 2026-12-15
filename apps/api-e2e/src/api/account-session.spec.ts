import type { AxiosInstance } from 'axios';
import {
  CreateClient,
  CreatePayableAccount,
  CreatePlatform,
  GetAvailable,
  Platform,
} from '../support/Api';
import { API_URL } from '../support/Config';

/**
 * A seller is signed in to their own account from an account link. What the
 * platform keeps on that account in `metadata` is the platform's.
 */
describe('A seller signed in from an account link', () => {
  let platform: Platform;
  let account: string;
  let seller: AxiosInstance;

  beforeAll(async () => {
    platform = await CreatePlatform('Account session E2E');
    account = await CreatePayableAccount(platform.api);
    await platform.api.post(`/accounts/${account}`, {
      metadata: { seller_ref: 'seller_8841' },
    });

    const { data: link } = await platform.api.post('/account_links', {
      account,
      type: 'account_onboarding',
    });
    const baseURL = `${API_URL}/v1`;
    const { data: session } = await CreateClient(baseURL).post(
      '/auth/exchange',
      { token: new URL(link.url).searchParams.get('token') }
    );
    seller = CreateClient(baseURL, {
      authorization: `Bearer ${session.token}`,
    });
  });

  it('changes what onboarding asks of its account', async () => {
    const { data } = await seller.post(`/accounts/${account}`, {
      business_type: 'company',
    });

    expect(data.business_type).toBe('company');
  });

  it('cannot change the metadata the platform keeps on its account', async () => {
    await expect(
      seller.post(`/accounts/${account}`, {
        metadata: { seller_ref: 'seller_1', note: 'added' },
      })
    ).rejects.toMatchObject({
      response: {
        status: 403,
        data: { error: { type: 'invalid_request_error' } },
      },
    });

    const { data } = await platform.api.get(`/accounts/${account}`);
    expect(data.metadata).toEqual({ seller_ref: 'seller_8841' });
  });

  it('cannot reverse a transfer its account was paid', async () => {
    await platform.api.post('/test_helpers/treasury/topups', { amount: 1000 });
    const { data: transfer } = await platform.api.post('/transfers', {
      amount: 1000,
      currency: 'usdc',
      destination: account,
    });

    await expect(
      seller.post(`/transfers/${transfer.id}/reversals`)
    ).rejects.toMatchObject({ response: { status: 403 } });
    expect(await GetAvailable(platform.api, account)).toBe(1000);
  });
});
