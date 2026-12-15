import Stripe from 'stripe';
import { ConformanceClient } from '../../support/Conformance';

describe('A list of the tax IDs of a customer', () => {
  let stripe: Stripe;
  let customer: string;
  let added: string[];

  const Ids = ({ data }: Stripe.ApiList<Stripe.TaxId>) =>
    data.map(({ id }) => id);

  beforeAll(async () => {
    stripe = await ConformanceClient('Tax ID List Conformance');
    const created = await stripe.customers.create({ name: 'Palmgren AB' });
    customer = created.id;
    added = [];
    for (const value of ['47-3916825', '47-3916826', '47-3916827']) {
      const { id } = await stripe.customers.createTaxId(customer, {
        type: 'us_ein',
        value,
      });
      added.push(id);
    }
  });

  it('has them in the order they were added', async () => {
    const list = await stripe.customers.listTaxIds(customer);

    expect(Ids(list)).toEqual(added);
    expect(list).toMatchObject({
      object: 'list',
      has_more: false,
      url: `/v1/customers/${customer}/tax_ids`,
    });
  });

  it('holds as many as its limit, and says whether there are more', async () => {
    const list = await stripe.customers.listTaxIds(customer, { limit: 2 });

    expect(Ids(list)).toEqual(added.slice(0, 2));
    expect(list.has_more).toBe(true);
  });

  it('goes on from the tax ID that `starting_after` names', async () => {
    const list = await stripe.customers.listTaxIds(customer, {
      starting_after: added[0],
      limit: 1,
    });

    expect(Ids(list)).toEqual([added[1]]);
    expect(list.has_more).toBe(true);
  });

  it('has the tax IDs just before the one that `ending_before` names', async () => {
    const list = await stripe.customers.listTaxIds(customer, {
      ending_before: added[2],
      limit: 1,
    });

    expect(Ids(list)).toEqual([added[1]]);
    expect(list.has_more).toBe(true);
  });

  it('gives each with its customer in full when that is expanded', async () => {
    const { data } = await stripe.customers.listTaxIds(customer, {
      expand: ['data.customer'],
    });

    expect(data[0].customer).toMatchObject({ name: 'Palmgren AB' });
  });

  it('is refused two cursors at once', async () => {
    await expect(
      stripe.customers.listTaxIds(customer, {
        starting_after: added[0],
        ending_before: added[2],
      })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it('is refused a cursor that is no tax ID, and told which it was', async () => {
    await expect(
      stripe.customers.listTaxIds(customer, { starting_after: 'txi_missing' })
    ).rejects.toMatchObject({
      statusCode: 400,
      code: 'resource_missing',
      param: 'starting_after',
    });
  });

  it('is empty for a customer who has none', async () => {
    const { id } = await stripe.customers.create({ name: 'Palmgren Oy' });

    expect((await stripe.customers.listTaxIds(id)).data).toEqual([]);
  });

  it('is not found for a customer there is not', async () => {
    await expect(
      stripe.customers.listTaxIds('cus_NoSuchCustomer')
    ).rejects.toMatchObject({
      statusCode: 404,
      code: 'resource_missing',
      param: 'customer',
    });
  });
});
