import Stripe from 'stripe';
import { ConformanceClient, Eventually, Gap } from '../../support/Conformance';

const EIN = { type: 'us_ein', value: '47-3916825' } as const;
const VAT = { type: 'eu_vat', value: 'FRK7473916825' } as const;

describe('A customer created with tax IDs', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;

  beforeAll(async () => {
    stripe = await ConformanceClient('Customer Tax IDs Conformance');
    customer = await stripe.customers.create({
      name: 'Delacroix SARL',
      tax_id_data: [EIN, VAT],
      expand: ['tax_ids'],
    });
  });

  it('has them all', () => {
    const { data, ...list } = customer.tax_ids as Stripe.ApiList<Stripe.TaxId>;

    expect(list).toMatchObject({
      object: 'list',
      url: `/v1/customers/${customer.id}/tax_ids`,
    });
    expect(data).toHaveLength(2);
    expect(data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ ...EIN, customer: customer.id }),
        expect.objectContaining({ ...VAT, customer: customer.id }),
      ])
    );
  });

  it('has one that was given twice once', async () => {
    const { tax_ids } = await stripe.customers.create({
      tax_id_data: [EIN, { ...EIN, value: '473916825' }],
      expand: ['tax_ids'],
    });

    expect(tax_ids?.data).toHaveLength(1);
  });

  it('sends the event `customer.tax_id.created` for each', async () => {
    const Mine = ({ data }: Stripe.ApiList<Stripe.Event>) =>
      data
        .map(({ data }) => data.object as Stripe.TaxId)
        .filter((taxId) => taxId.customer === customer.id)
        .map(({ value }) => value);
    const events = await Eventually(
      () => stripe.events.list({ type: 'customer.tax_id.created', limit: 100 }),
      (list) => Mine(list).length === 2
    );

    expect(Mine(events).sort()).toEqual([EIN.value, VAT.value]);
  });

  it('is refused when one of them has not the format of its type, and told which', async () => {
    await expect(
      stripe.customers.create({
        tax_id_data: [EIN, { ...VAT, value: '473916825' }],
      })
    ).rejects.toMatchObject({
      statusCode: 400,
      code: 'tax_id_invalid',
      param: 'tax_id_data[1][value]',
    });
  });

  it('is refused more than five', async () => {
    await expect(
      stripe.customers.create({
        tax_id_data: [1, 2, 3, 4, 5, 6].map((digit) => ({
          type: 'us_ein',
          value: `47-391682${digit}`,
        })),
      })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  Gap('is given without them unless they are expanded', async () => {
    const found = await stripe.customers.retrieve(customer.id);

    expect(found).not.toHaveProperty('tax_ids');
  });
});
