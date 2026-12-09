import Stripe from 'stripe';
import {
  ConformanceClient,
  CURRENCY,
  Gap,
  Subscribe,
} from '../../support/Conformance';

const CHEAPER = 1900;
const DEARER = 4900;

describe('A paid subscription moved to a dearer price', () => {
  let stripe: Stripe;
  let customer: Stripe.Customer;
  let before: Stripe.Subscription;
  let after: Stripe.Subscription;
  let dearer: Stripe.Price;

  beforeAll(async () => {
    stripe = await ConformanceClient('Proration Conformance');
    customer = await stripe.customers.create({ name: 'Leopold Maddox' });
    const product = await stripe.products.create({ name: 'Signal' });
    const Monthly = (amount: number) =>
      stripe.prices.create({
        product: product.id,
        currency: CURRENCY,
        unit_amount: amount,
        recurring: { interval: 'month' },
      });
    const cheaper = await Monthly(CHEAPER);
    dearer = await Monthly(DEARER);
    before = await Subscribe(stripe, {
      customer: customer.id,
      price: cheaper.id,
    });
    after = await stripe.subscriptions.update(before.id, {
      items: [{ id: before.items.data[0].id, price: dearer.id }],
    });
  });

  it('is on the new price at once', () => {
    // Whether an item carries its price in full is checked with a paid
    // subscription, so that this says only which price it is.
    const price: string | Stripe.Price = after.items.data[0].price;

    expect(after.items.data).toHaveLength(1);
    expect(typeof price === 'string' ? price : price.id).toBe(dearer.id);
  });

  it('keeps the period it had', () => {
    expect(after.items.data[0].current_period_end).toBe(
      before.items.data[0].current_period_end
    );
  });

  Gap(
    'is owed the difference for the rest of the period, as pending invoice items',
    async () => {
      const { data } = await stripe.invoiceItems.list({
        customer: customer.id,
        pending: true,
      });
      const owed = data.reduce((total, item) => total + item.amount, 0);

      expect(data.every((item) => item.proration)).toBe(true);
      expect(owed).toBeGreaterThan(DEARER - CHEAPER - 100);
      expect(owed).toBeLessThanOrEqual(DEARER - CHEAPER);
    }
  );
});
