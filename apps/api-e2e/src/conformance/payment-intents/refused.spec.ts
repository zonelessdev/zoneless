import Stripe from 'stripe';
import { ConformanceClient } from '../../support/Conformance';

describe('A request for a PaymentIntent that does not exist', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('PaymentIntent Errors Conformance');
  });

  it('is refused with the code `resource_missing`, which names `intent`', async () => {
    await expect(
      stripe.paymentIntents.retrieve('pi_NoSuchPaymentIntent')
    ).rejects.toMatchObject({
      statusCode: 404,
      rawType: 'invalid_request_error',
      code: 'resource_missing',
      param: 'intent',
    });
  });
});
