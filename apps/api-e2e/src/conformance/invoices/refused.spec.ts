import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

describe('An invoice for a customer that does not exist', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Invoice Errors Conformance');
  });

  it('is refused with the code `resource_missing`, which names `customer`', async () => {
    await expect(
      stripe.invoices.create({ customer: 'cus_NoSuchCustomer' })
    ).rejects.toMatchObject({
      rawType: 'invalid_request_error',
      code: 'resource_missing',
      param: 'customer',
    });
  });

  Gap('is refused with a 400, not a 404', async () => {
    await expect(
      stripe.invoices.create({ customer: 'cus_NoSuchCustomer' })
    ).rejects.toMatchObject({ statusCode: 400 });
  });
});

describe('A request for an invoice that does not exist', () => {
  let stripe: Stripe;

  beforeAll(async () => {
    stripe = await ConformanceClient('Missing Invoice Conformance');
  });

  it('is refused with the code `resource_missing`, which names `invoice`, when it retrieves the invoice', async () => {
    await expect(
      stripe.invoices.retrieve('in_NoSuchInvoice')
    ).rejects.toMatchObject({
      statusCode: 404,
      code: 'resource_missing',
      param: 'invoice',
    });
  });

  Gap(
    'is refused with an error that names `id`, when it finalizes the invoice',
    async () => {
      await expect(
        stripe.invoices.finalizeInvoice('in_NoSuchInvoice')
      ).rejects.toMatchObject({ statusCode: 404, param: 'id' });
    }
  );
});
