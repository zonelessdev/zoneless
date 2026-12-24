import { CreatePlatform, Platform } from '../support/Api';

/**
 * Stripe lets a price or default price leave out `unit_amount` when
 * `unit_amount_decimal` is given, `flat_amount` on a tier, and the bounds
 * of a `custom_unit_amount`.
 */
describe('Prices and default prices', () => {
  let platform: Platform;
  let productId: string;

  const RefusedWithParam = (param: string) => ({
    response: {
      status: 400,
      data: {
        error: {
          type: 'invalid_request_error',
          message: expect.stringContaining(param),
        },
      },
    },
  });

  beforeAll(async () => {
    platform = await CreatePlatform('Prices E2E');
    const { data: product } = await platform.api.post('/products', {
      name: 'Flexible Item',
    });
    productId = product.id;
  });

  it('creates a price with unit_amount_decimal and no unit_amount', async () => {
    const { data: price } = await platform.api.post('/prices', {
      currency: 'usdc',
      product: productId,
      unit_amount_decimal: '1050',
    });

    expect(price.object).toBe('price');
    expect(price.unit_amount).toBe(1050);
    expect(price.unit_amount_decimal).toBe('1050');
  });

  it('creates a price with custom_unit_amount omitting its optional bounds', async () => {
    const { data: price } = await platform.api.post('/prices', {
      currency: 'usdc',
      product: productId,
      unit_amount: 1000,
      custom_unit_amount: { enabled: true },
    });

    expect(price.object).toBe('price');
    expect(price.unit_amount).toBe(1000);
    expect(price.custom_unit_amount).toEqual({
      enabled: true,
      maximum: null,
      minimum: null,
      preset: null,
    });
  });

  it('creates a tiered price without tier flat_amount', async () => {
    const { data: price } = await platform.api.post('/prices', {
      currency: 'usdc',
      product: productId,
      unit_amount: 1000,
      billing_scheme: 'tiered',
      tiers_mode: 'graduated',
      tiers: [{ up_to: 10, unit_amount: 500 }],
    });

    expect(price.object).toBe('price');
    expect(price.billing_scheme).toBe('tiered');
    expect(price.tiers).toEqual([
      { flat_amount: null, unit_amount: 500, up_to: 10 },
    ]);
  });

  it('creates a product with default_price_data omitting unit_amount and bounds', async () => {
    const { data: product } = await platform.api.post('/products', {
      name: 'Tip Jar',
      default_price_data: {
        currency: 'usdc',
        unit_amount_decimal: '1500',
        custom_unit_amount: { enabled: true },
      },
    });

    expect(product.object).toBe('product');
    expect(product.default_price).toMatch(/^price_z_/);

    const { data: price } = await platform.api.get(
      `/prices/${product.default_price}`
    );
    expect(price.unit_amount).toBe(1500);
    expect(price.unit_amount_decimal).toBe('1500');
    expect(price.custom_unit_amount).toEqual({
      enabled: true,
      maximum: null,
      minimum: null,
      preset: null,
    });
  });

  it('refuses a price or default_price_data missing an amount', async () => {
    await expect(
      platform.api.post('/prices', {
        currency: 'usdc',
        product: productId,
        custom_unit_amount: { enabled: true },
      })
    ).rejects.toMatchObject(RefusedWithParam('unit_amount'));

    await expect(
      platform.api.post('/products', {
        name: 'Incomplete Default Price',
        default_price_data: {
          currency: 'usdc',
        },
      })
    ).rejects.toMatchObject(RefusedWithParam('default_price_data.unit_amount'));
  });

  it('keeps a fractional unit_amount_decimal in the price_data of other objects', async () => {
    const priceData = {
      currency: 'usdc',
      product: productId,
      unit_amount_decimal: '1250.5',
    };
    const { data: customer } = await platform.api.post('/customers', {
      name: 'Fractional Buyer',
    });

    const { data: invoiceItem } = await platform.api.post('/invoiceitems', {
      customer: customer.id,
      price_data: priceData,
    });
    expect(invoiceItem.pricing.unit_amount_decimal).toBe('1250.5');

    const lineItems = [{ price_data: priceData, quantity: 1 }];
    const { data: session } = await platform.api.post('/checkout/sessions', {
      mode: 'payment',
      success_url: 'https://example.com/thanks',
      line_items: lineItems,
    });
    expect(session.object).toBe('checkout.session');

    const { data: paymentLink } = await platform.api.post('/payment_links', {
      line_items: lineItems,
    });
    expect(paymentLink.object).toBe('payment_link');

    const { data: subscription } = await platform.api.post('/subscriptions', {
      customer: customer.id,
      items: [
        { price_data: { ...priceData, recurring: { interval: 'month' } } },
      ],
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
    const { data: price } = await platform.api.get(
      `/prices/${subscription.items.data[0].price.id}`
    );
    expect(price.unit_amount_decimal).toBe('1250.5');
  });

  it.each(['1050.5', '0x10', '1e3', '0', 'abc'])(
    'refuses non-whole or non-digit unit_amount_decimal %s',
    async (decimal) => {
      await expect(
        platform.api.post('/prices', {
          currency: 'usdc',
          product: productId,
          unit_amount_decimal: decimal,
        })
      ).rejects.toMatchObject(RefusedWithParam('unit_amount_decimal'));

      await expect(
        platform.api.post('/products', {
          name: 'Bad Default Decimal',
          default_price_data: {
            currency: 'usdc',
            unit_amount_decimal: decimal,
          },
        })
      ).rejects.toMatchObject(
        RefusedWithParam('default_price_data.unit_amount_decimal')
      );
    }
  );
});

describe('A lookup key that prices ask for at the same moment', () => {
  let platform: Platform;
  let productId: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Lookup Key E2E');
    const { data: product } = await platform.api.post('/products', {
      name: 'Almanac',
    });
    productId = product.id;
  });

  it('is given to one price, and the others are refused', async () => {
    const lookupKey = 'standard_weekly';

    const outcomes = await Promise.allSettled(
      Array.from({ length: 5 }, () =>
        platform.api.post('/prices', {
          currency: 'usdc',
          product: productId,
          unit_amount: 300,
          lookup_key: lookupKey,
        })
      )
    );

    const refused = outcomes.filter((each) => each.status === 'rejected');
    expect(refused).toHaveLength(4);
    for (const { reason } of refused as PromiseRejectedResult[]) {
      expect(reason).toMatchObject({
        response: {
          status: 400,
          data: {
            error: {
              type: 'invalid_request_error',
              message: expect.stringContaining('already has this lookup key'),
            },
          },
        },
      });
    }
    const { data: prices } = await platform.api.get<{ data: unknown[] }>(
      `/prices?lookup_keys[]=${lookupKey}`
    );
    expect(prices.data).toHaveLength(1);
  });
});
