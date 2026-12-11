import Stripe from 'stripe';
import {
  ConformanceClient,
  ConnectedAccount,
  CURRENCY,
} from '../../support/Conformance';

// More than a platform that runs these tests has ever been funded with.
const TOO_MUCH = 99_999_999;

describe('A transfer of more than the platform has', () => {
  let stripe: Stripe;
  let account: Stripe.Account;

  beforeAll(async () => {
    stripe = await ConformanceClient('Transfer Errors Conformance');
    account = await ConnectedAccount(stripe);
  });

  it('is refused as an invalid request, with the code `balance_insufficient`', async () => {
    await expect(
      stripe.transfers.create({
        amount: TOO_MUCH,
        currency: CURRENCY,
        destination: account.id,
      })
    ).rejects.toMatchObject({
      statusCode: 400,
      rawType: 'invalid_request_error',
      code: 'balance_insufficient',
    });
  });
});
