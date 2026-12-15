import Stripe from 'stripe';
import { ConformanceClient, Eventually } from '../../support/Conformance';

describe('A tax ID deleted from a customer', () => {
  let stripe: Stripe;
  let customer: string;
  let taxId: Stripe.TaxId;
  let deleted: Stripe.DeletedTaxId;

  const missing = {
    statusCode: 404,
    rawType: 'invalid_request_error',
    code: 'resource_missing',
    param: 'id',
  };

  beforeAll(async () => {
    stripe = await ConformanceClient('Deleted Tax ID Conformance');
    const created = await stripe.customers.create({ name: 'Osei & Daughters' });
    customer = created.id;
    taxId = await stripe.customers.createTaxId(customer, {
      type: 'ch_vat',
      value: 'CHE-473.916.825 TVA',
    });
    deleted = await stripe.customers.deleteTaxId(customer, taxId.id);
  });

  it('is reported as deleted', () => {
    expect(deleted).toMatchObject({
      id: taxId.id,
      object: 'tax_id',
      deleted: true,
    });
  });

  it('is no longer listed', async () => {
    const { data } = await stripe.customers.listTaxIds(customer);

    expect(data).toEqual([]);
  });

  it('is not found when it is read or deleted again', async () => {
    await expect(
      stripe.customers.retrieveTaxId(customer, taxId.id)
    ).rejects.toMatchObject(missing);
    await expect(
      stripe.customers.deleteTaxId(customer, taxId.id)
    ).rejects.toMatchObject(missing);
  });

  it('is announced by the event `customer.tax_id.deleted`, which still has its value', async () => {
    const Deleted = ({ data }: Stripe.Event) =>
      (data.object as Stripe.TaxId).id === taxId.id;
    const { data } = await Eventually(
      () => stripe.events.list({ type: 'customer.tax_id.deleted' }),
      ({ data }) => data.some(Deleted)
    );

    expect(data.find(Deleted)?.data.object).toMatchObject({
      customer,
      type: 'ch_vat',
      value: 'CHE-473.916.825 TVA',
    });
  });

  it('can be added again', async () => {
    const again = await stripe.customers.createTaxId(customer, {
      type: 'ch_vat',
      value: 'CHE-473.916.825 TVA',
    });

    expect(again.id).not.toBe(taxId.id);
  });
});
