import Stripe from 'stripe';
import { ConformanceClient, Gap } from '../../support/Conformance';

describe('A tax ID that a customer cannot have', () => {
  let stripe: Stripe;
  let customer: string;

  const refused = { statusCode: 400, rawType: 'invalid_request_error' };

  const Add = (params: object, to = customer) =>
    stripe.customers.createTaxId(
      to,
      params as Stripe.CustomerCreateTaxIdParams
    );

  beforeAll(async () => {
    stripe = await ConformanceClient('Tax ID Errors Conformance');
    const created = await stripe.customers.create({ name: 'Castellanos SA' });
    customer = created.id;
  });

  it.each(['47-391682', ''])(
    'is refused a value of "%s", which its type does not have, with the code `tax_id_invalid`',
    async (value) => {
      await expect(Add({ type: 'us_ein', value })).rejects.toMatchObject({
        ...refused,
        code: 'tax_id_invalid',
        param: 'value',
      });
    }
  );

  it('is refused a type there is not', async () => {
    await expect(
      Add({ type: 'us_vat', value: '47-3916825' })
    ).rejects.toMatchObject(refused);
  });

  it('is refused without a type or without a value', async () => {
    await expect(Add({ value: '47-3916825' })).rejects.toMatchObject(refused);
    await expect(Add({ type: 'us_ein' })).rejects.toMatchObject(refused);
  });

  Gap('is told which parameter held a type there is not', async () => {
    await expect(
      Add({ type: 'us_vat', value: '47-3916825' })
    ).rejects.toMatchObject({ param: 'type' });
  });

  it('is refused when the customer has it already, however it is written', async () => {
    const { id } = await stripe.customers.create({ name: 'Castellanos SL' });
    await Add({ type: 'eu_vat', value: 'ESK4739168M' }, id);

    await expect(
      Add({ type: 'eu_vat', value: 'es k-4739168-m' }, id)
    ).rejects.toMatchObject({ ...refused, code: 'resource_already_exists' });
  });

  it('is refused when the customer has five', async () => {
    const { id } = await stripe.customers.create({
      name: 'Castellanos Lda',
      tax_id_data: [1, 2, 3, 4, 5].map((digit) => ({
        type: 'us_ein',
        value: `47-391682${digit}`,
      })),
    });

    await expect(
      Add({ type: 'us_ein', value: '47-3916826' }, id)
    ).rejects.toMatchObject(refused);
    expect((await stripe.customers.listTaxIds(id)).data).toHaveLength(5);
  });

  it('is refused as not found for a customer there is not', async () => {
    await expect(
      Add({ type: 'us_ein', value: '47-3916825' }, 'cus_NoSuchCustomer')
    ).rejects.toMatchObject({
      statusCode: 404,
      code: 'resource_missing',
      param: 'customer',
    });
  });

  it('is not found when it belongs to another customer', async () => {
    const other = await stripe.customers.create({ name: 'Okonkwo GmbH' });
    const theirs = await Add(
      { type: 'eu_vat', value: 'DE473916825' },
      other.id
    );
    const missing = { statusCode: 404, code: 'resource_missing', param: 'id' };

    await expect(
      stripe.customers.retrieveTaxId(customer, theirs.id)
    ).rejects.toMatchObject(missing);
    await expect(
      stripe.customers.deleteTaxId(customer, theirs.id)
    ).rejects.toMatchObject(missing);
  });

  it('cannot be made of one it has by changing that', async () => {
    const { id } = await Add({ type: 'us_ein', value: '47-3916825' });

    await expect(
      stripe.rawRequest('POST', `/v1/customers/${customer}/tax_ids/${id}`, {
        value: '47-3916829',
      })
    ).rejects.toMatchObject({ statusCode: 404 });
  });
});
