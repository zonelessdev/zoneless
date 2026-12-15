import Stripe from 'stripe';
import { ConformanceClient, CURRENCY, Gap } from '../../support/Conformance';

describe('A Checkout Session of two of a product, with a promotion code', () => {
  let stripe: Stripe;
  let session: Stripe.Checkout.Session;
  let product: Stripe.Product;
  let coupon: Stripe.Coupon;

  beforeAll(async () => {
    stripe = await ConformanceClient('Checkout Expansion Conformance');
    product = await stripe.products.create({ name: 'Star Chart' });
    const price = await stripe.prices.create({
      product: product.id,
      currency: CURRENCY,
      unit_amount: 1900,
    });
    coupon = await stripe.coupons.create({ percent_off: 10 });
    const code = await stripe.promotionCodes.create({
      promotion: { type: 'coupon', coupon: coupon.id },
    });
    session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: price.id, quantity: 2 }],
      discounts: [{ promotion_code: code.id }],
      success_url: 'https://example.com/thanks',
    });
  });

  Gap('has no payment intent until its buyer pays', () => {
    expect(session.payment_intent).toBeNull();
  });

  it('gives the product of a line item in full when that is expanded', async () => {
    const { line_items } = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ['line_items.data.price.product'],
    });
    expect(line_items?.data).toMatchObject([
      { price: { product: { id: product.id, name: 'Star Chart' } } },
    ]);
  });

  it('gives the coupon of its promotion code in full when that is expanded', async () => {
    const { discounts } = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ['discounts.promotion_code.promotion.coupon'],
    });
    expect(discounts).toMatchObject([
      {
        promotion_code: {
          promotion: { coupon: { id: coupon.id, percent_off: 10 } },
        },
      },
    ]);
  });

  Gap('cannot be listed with more than four levels expanded', async () => {
    await expect(
      stripe.checkout.sessions.list({
        limit: 1,
        expand: ['data.line_items.data.price.product'],
      })
    ).rejects.toMatchObject({ statusCode: 400 });
  });
});
