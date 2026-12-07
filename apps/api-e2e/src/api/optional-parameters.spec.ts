import { CreatePlatform, Platform } from '../support/Api';

/**
 * Parameters Stripe lets a request leave out, and what the API takes each to
 * be when it is.
 */
describe('A parameter Stripe lets a request leave out', () => {
  let platform: Platform;
  let customer: string;
  let oneTime: string;
  let recurring: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Optional parameters E2E');
    const { api } = platform;
    const { data: created } = await api.post('/customers', {
      email: 'optional.parameters@example.com',
    });
    customer = created.id;
    const prices: string[] = [];
    for (const recurs of [false, true]) {
      const { data: price } = await api.post('/prices', {
        currency: 'usdc',
        unit_amount: 2200,
        product_data: { name: recurs ? 'Workshop Pass' : 'Workshop Ticket' },
        ...(recurs && { recurring: { interval: 'month' } }),
      });
      prices.push(price.id);
    }
    [oneTime, recurring] = prices;
  });

  it('makes a Checkout Session take a payment when it gives no mode', async () => {
    const { data: session } = await platform.api.post('/checkout/sessions', {
      customer,
      line_items: [{ price: oneTime, quantity: 1 }],
      success_url: 'https://example.com/thanks',
    });

    expect(session).toMatchObject({ mode: 'payment', amount_total: 2200 });
    expect(session.payment_intent).toEqual(expect.any(String));
  });

  it('makes a trial end in an invoice when its settings do not say how', async () => {
    const { data: subscription } = await platform.api.post('/subscriptions', {
      customer,
      items: [{ price: recurring }],
      trial_period_days: 7,
      trial_settings: { end_behavior: {} },
    });

    expect(subscription).toMatchObject({
      status: 'trialing',
      trial_settings: {
        end_behavior: { missing_payment_method: 'create_invoice' },
      },
    });
  });

  it('keeps the way a customer reconciles cash when its settings do not say', async () => {
    const { data: created } = await platform.api.post('/customers', {
      email: 'cash.balance@example.com',
      cash_balance: { settings: {} },
    });
    const { data: updated } = await platform.api.post(
      `/customers/${created.id}`,
      { cash_balance: { settings: {} } }
    );

    for (const each of [created, updated]) {
      expect(each.cash_balance.settings).toMatchObject({
        reconciliation_mode: 'automatic',
        using_merchant_default: true,
      });
    }
  });

  it('takes a shipping rate to be a fixed amount when it gives no type', async () => {
    const { data: invoice } = await platform.api.post('/invoices', {
      customer,
      collection_method: 'send_invoice',
      days_until_due: 14,
      shipping_cost: {
        shipping_rate_data: {
          display_name: 'Courier',
          fixed_amount: { amount: 600, currency: 'usdc' },
        },
      },
    });

    expect(invoice).toMatchObject({ object: 'invoice', status: 'draft' });
  });

  it('still refuses a subscription that has no items', async () => {
    await expect(
      platform.api.post('/subscriptions', { customer })
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: { error: { type: 'invalid_request_error' } },
      },
    });
  });
});
