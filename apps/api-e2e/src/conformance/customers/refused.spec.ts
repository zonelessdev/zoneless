import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

describe('A request for a customer', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Customer Errors Conformance');
  });

  it('is refused as an invalid request, with the code `resource_missing`, when no customer has the ID', async () => {
    await expect(
      stripe.customers.retrieve('cus_NoSuchCustomer')
    ).rejects.toMatchObject({
      statusCode: 404,
      rawType: 'invalid_request_error',
      code: 'resource_missing',
    });
  });

  Gap(
    'is told which parameter named the customer that is missing',
    async () => {
      await expect(
        stripe.customers.retrieve('cus_NoSuchCustomer')
      ).rejects.toMatchObject({ param: 'id' });
    }
  );

  Gap(
    'is refused a parameter no customer has, with the code `parameter_unknown`',
    async () => {
      await expect(
        stripe.customers.create({
          nickname: 'Ines',
        } as Stripe.CustomerCreateParams)
      ).rejects.toMatchObject({
        statusCode: 400,
        rawType: 'invalid_request_error',
        code: 'parameter_unknown',
        param: 'nickname',
      });
    }
  );

  Gap(
    'is refused as an idempotency error when its key was used with other parameters',
    async () => {
      const idempotencyKey = `customer-errors-${Date.now()}`;
      await stripe.customers.create(
        { name: 'Ines Okafor' },
        { idempotencyKey }
      );

      await expect(
        stripe.customers.create({ name: 'Ines Achebe' }, { idempotencyKey })
      ).rejects.toMatchObject({
        statusCode: 400,
        rawType: 'idempotency_error',
      });
    }
  );
});
