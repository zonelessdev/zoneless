import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

describe('A list of the refunds of a charge that does not exist', () => {
  let stripe: Stripe;

  const List = () => stripe.refunds.list({ charge: 'ch_missing' });

  beforeAll(async () => {
    stripe = await ConformanceClient('Refund List Conformance');
  });

  it('is refused with the code `resource_missing`, which names `charge`', async () => {
    await expect(List()).rejects.toMatchObject({
      rawType: 'invalid_request_error',
      code: 'resource_missing',
      param: 'charge',
    });
  });

  Gap('is refused with a 400, not a 404', async () => {
    await expect(List()).rejects.toMatchObject({ statusCode: 400 });
  });
});
