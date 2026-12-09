import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  Gap,
} from '../../support/Conformance';

describe('A connected account that is deleted', () => {
  let stripe: Stripe;
  let account: Stripe.Account;
  let deleted: Stripe.DeletedAccount;

  beforeAll(async () => {
    stripe = await ConformanceClient('Deleted Account Conformance');
    account = await ConnectedAccount(stripe);
    await stripe.accounts.createPerson(account.id, {
      first_name: 'Tomas',
      last_name: 'Reyes',
    });
    deleted = await stripe.accounts.del(account.id);
  });

  it('is reported as deleted', () => {
    expect(deleted).toMatchObject({ id: account.id, deleted: true });
  });

  it('can no longer be retrieved', async () => {
    await expect(stripe.accounts.retrieve(account.id)).rejects.toBeInstanceOf(
      Stripe.errors.StripeError
    );
  });

  it('no longer lists its persons', async () => {
    await expect(
      stripe.accounts.listPersons(account.id)
    ).rejects.toBeInstanceOf(Stripe.errors.StripeError);
  });

  Gap('is refused as one the platform has no access to', async () => {
    await expect(stripe.accounts.retrieve(account.id)).rejects.toMatchObject({
      type: 'StripePermissionError',
    });
  });
});
