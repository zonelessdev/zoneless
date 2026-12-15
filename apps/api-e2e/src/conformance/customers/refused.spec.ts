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

  it('is told which parameter named the customer that is missing', async () => {
    await expect(
      stripe.customers.retrieve('cus_NoSuchCustomer')
    ).rejects.toMatchObject({ param: 'id' });
  });

  Gap(
    'is told that `starting_after` named a customer that is missing when it lists the customers after one',
    async () => {
      await expect(
        stripe.customers.list({ starting_after: 'cus_NoSuchCustomer' })
      ).rejects.toMatchObject({
        statusCode: 400,
        code: 'resource_missing',
        param: 'starting_after',
      });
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

  it('is refused as an idempotency error when its key was used with other parameters', async () => {
    const idempotencyKey = `customer-errors-${Date.now()}`;
    await stripe.customers.create({ name: 'Ines Okafor' }, { idempotencyKey });

    await expect(
      stripe.customers.create({ name: 'Ines Achebe' }, { idempotencyKey })
    ).rejects.toMatchObject({
      statusCode: 400,
      rawType: 'idempotency_error',
    });
  });

  it('is refused as an idempotency error when its key was used at another endpoint', async () => {
    const idempotencyKey = `customer-endpoint-${Date.now()}`;
    const customer = await stripe.customers.create(
      { name: 'Ines Okafor' },
      { idempotencyKey }
    );

    await expect(
      stripe.customers.update(
        customer.id,
        { name: 'Ines Okafor' },
        { idempotencyKey }
      )
    ).rejects.toMatchObject({
      statusCode: 400,
      rawType: 'idempotency_error',
    });
  });

  it('is given the customer the first request created when it is sent again with its key', async () => {
    const idempotencyKey = `customer-again-${Date.now()}`;
    const first = await stripe.customers.create(
      { name: 'Ines Okafor' },
      { idempotencyKey }
    );

    const again = await stripe.customers.create(
      { name: 'Ines Okafor' },
      { idempotencyKey }
    );

    expect(again.id).toBe(first.id);
  });

  it('takes no notice of an idempotency key when it only reads', async () => {
    const idempotencyKey = `customer-read-${Date.now()}`;
    const customer = await stripe.customers.create({ name: 'Ines Okafor' });
    await stripe.customers.retrieve(customer.id, {}, { idempotencyKey });

    const created = await stripe.customers.create(
      { name: 'Ines Achebe' },
      { idempotencyKey }
    );

    expect(created.id).not.toBe(customer.id);
    expect(created.name).toBe('Ines Achebe');
  });
});
