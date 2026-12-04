import Stripe from 'stripe';
import {
  CreatePayableAccount,
  CreatePlatform,
  Platform,
} from '../support/Api';
import { StripeClient } from '../support/StripeClient';

/**
 * A platform rejects a connected account for one of the reasons Stripe
 * takes, and can take the rejection back.
 */
describe('Rejecting a connected account', () => {
  let platform: Platform;
  let stripe: Stripe;
  let account: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Account rejection E2E');
    stripe = StripeClient(platform.apiKey);
    account = await CreatePayableAccount(platform.api);
  });

  it('pauses the account for a reason Stripe has', async () => {
    const rejected = await stripe.accounts.reject(account, {
      reason: 'fraud_no_intent_to_fulfill',
    });

    expect(rejected).toMatchObject({
      id: account,
      charges_enabled: false,
      payouts_enabled: false,
      requirements: { disabled_reason: 'rejected.fraud_no_intent_to_fulfill' },
    });
  });

  it('is undone by unrejecting the account', async () => {
    const { data: unrejected } = await platform.api.post(
      `/accounts/${account}/unreject`
    );

    expect(unrejected.id).toBe(account);
    expect(unrejected.payouts_enabled).toBe(true);
    expect(unrejected.requirements.disabled_reason).toBeNull();
  });

  it('refuses to unreject an account that is not rejected', async () => {
    await expect(
      platform.api.post(`/accounts/${account}/unreject`)
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: { error: { type: 'invalid_request_error' } },
      },
    });
  });
});
