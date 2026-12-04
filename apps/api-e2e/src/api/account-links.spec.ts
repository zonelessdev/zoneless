import { CreatePayableAccount, CreatePlatform, Platform } from '../support/Api';

/**
 * Stripe lets a request for an account link leave out where the seller is
 * sent back to. The link is made all the same.
 */
describe('An account link', () => {
  let platform: Platform;
  let account: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Account links E2E');
    account = await CreatePayableAccount(platform.api);
  });

  it('is created without a refresh or a return URL', async () => {
    const { data: link } = await platform.api.post('/account_links', {
      account,
      type: 'account_onboarding',
    });

    expect(link.object).toBe('account_link');
    expect(link.url).toContain('/onboard?token=');
  });

  it('is refused when a URL it is given is not one', async () => {
    await expect(
      platform.api.post('/account_links', {
        account,
        type: 'account_onboarding',
        return_url: 'not a url',
      })
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: { error: { type: 'invalid_request_error' } },
      },
    });
  });
});
