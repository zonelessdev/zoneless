import type {
  CreateChargeInput,
  CreateCheckoutSessionInput,
  CreateIdentityVerificationSessionInput,
  CreatePaymentIntentInput,
  CreatePayoutInput,
  UpdateCustomerInput,
} from '../generated/Inputs';

/**
 * The types of what a method is given are checked when this file is
 * compiled: a field that is required again fails the test run.
 */
describe('What a method is given', () => {
  it('can leave out a field the API has a default for', () => {
    const charge: CreateChargeInput = { amount: 1200 };
    const intent: CreatePaymentIntentInput = { amount: 1200 };
    const payout: CreatePayoutInput = { amount: 1200 };
    const session: CreateCheckoutSessionInput = {};
    const verification: CreateIdentityVerificationSessionInput = {
      related_account: 'acct_z_4Hq8',
    };

    expect([charge, intent, payout, session, verification]).toHaveLength(5);
  });

  it('can unset a key of metadata with null', () => {
    const update: UpdateCustomerInput = { metadata: { order: null } };

    expect(update.metadata).toEqual({ order: null });
  });
});
