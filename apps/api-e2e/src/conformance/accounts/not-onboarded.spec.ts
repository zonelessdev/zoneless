import Stripe from 'stripe';
import { ConformanceClient, ConnectedAccount } from '../../support/Conformance';

describe('A connected account that has not been onboarded', () => {
  let stripe: Stripe;
  let account: Stripe.Account;

  beforeAll(async () => {
    stripe = await ConformanceClient('New Account Conformance');
    account = await ConnectedAccount(stripe);
  });

  it('cannot yet take charges or be paid out', () => {
    expect(account).toMatchObject({
      charges_enabled: false,
      payouts_enabled: false,
      details_submitted: false,
    });
  });

  it('keeps metadata it is given', async () => {
    const updated = await stripe.accounts.update(account.id, {
      metadata: { tier: 'gold' },
    });

    expect(updated.metadata).toEqual({ tier: 'gold' });
  });

  it('can be given a link to be onboarded through', async () => {
    const link = await stripe.accountLinks.create({
      account: account.id,
      type: 'account_onboarding',
      refresh_url: 'https://example.com/again',
      return_url: 'https://example.com/done',
    });

    expect(() => new URL(link.url)).not.toThrow();
    expect(link.expires_at).toBeGreaterThan(link.created);
  });
});
