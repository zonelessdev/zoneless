import Stripe from 'stripe';
import { ConformanceClient, Eventually, Gap } from '../../support/Conformance';

describe('A tax ID added to a customer', () => {
  let stripe: Stripe;
  let customer: string;
  let taxId: Stripe.TaxId;

  beforeAll(async () => {
    stripe = await ConformanceClient('Added Tax ID Conformance');
    const created = await stripe.customers.create({ name: 'Brightwater Ltd' });
    customer = created.id;
    taxId = await stripe.customers.createTaxId(customer, {
      type: 'us_ein',
      value: '47-3916825',
    });
  });

  it('belongs to the customer', () => {
    expect(taxId).toMatchObject({
      object: 'tax_id',
      customer,
      owner: { type: 'customer', customer },
    });
  });

  it('has the type and the value it was given, and the country of its type', () => {
    expect(taxId).toMatchObject({
      type: 'us_ein',
      value: '47-3916825',
      country: 'US',
    });
  });

  it('has a verification that is `unavailable` when its type is one that is not looked up in a register', () => {
    expect(taxId.verification).toEqual({
      status: 'unavailable',
      verified_address: null,
      verified_name: null,
    });
  });

  it('is found by its ID', async () => {
    const found = await stripe.customers.retrieveTaxId(customer, taxId.id);

    expect(found).toMatchObject({
      id: taxId.id,
      value: '47-3916825',
      verification: { status: 'unavailable' },
    });
  });

  it('gives its customer in full when that is expanded', async () => {
    const found = await stripe.customers.retrieveTaxId(customer, taxId.id, {
      expand: ['customer', 'owner.customer'],
    });

    const full = { id: customer, object: 'customer', name: 'Brightwater Ltd' };
    expect(found).toMatchObject({ customer: full, owner: { customer: full } });
  });

  it('is among the tax IDs of the customer when those are expanded', async () => {
    const found = await stripe.customers.retrieve(customer, {
      expand: ['tax_ids'],
    });

    expect((found as Stripe.Customer).tax_ids?.data).toMatchObject([
      { id: taxId.id, type: 'us_ein', value: '47-3916825' },
    ]);
  });

  it('is announced by the event `customer.tax_id.created`', async () => {
    const { data } = await Eventually(
      () => stripe.events.list({ type: 'customer.tax_id.created', limit: 100 }),
      ({ data }) => data.some(({ data }) => IdIn(data) === taxId.id)
    );

    expect(data.map(({ data }) => IdIn(data))).toContain(taxId.id);
  });

  Gap(
    'is looked up in a register when it is a VAT number of the European Union',
    async () => {
      const vat = await stripe.customers.createTaxId(customer, {
        type: 'eu_vat',
        value: 'DE473916825',
      });

      expect(vat.verification?.status).not.toBe('unavailable');
    }
  );
});

const IdIn = (data: Stripe.Event.Data): string =>
  (data.object as Stripe.TaxId).id;
