import axios, { AxiosInstance } from 'axios';
import Stripe from 'stripe';
import { CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';
import { FORM_CONTENT_TYPE } from '../support/FormBody';

const UNIT_AMOUNT = 2500;
const QUANTITY = 2;

/**
 * Stripe's clients send their parameters as a form, with brackets for what
 * is nested. The API reads one as it reads the JSON body it stands for.
 */
describe('A form-encoded request', () => {
  let platform: Platform;
  let forms: AxiosInstance;
  let stripe: Stripe;

  beforeAll(async () => {
    platform = await CreatePlatform('Form bodies E2E');
    forms = axios.create({
      baseURL: `${API_URL}/v1`,
      headers: {
        'x-api-key': platform.apiKey,
        'Content-Type': FORM_CONTENT_TYPE,
      },
    });
    const { hostname, port, protocol } = new URL(API_URL);
    stripe = new Stripe(platform.apiKey, {
      host: hostname,
      port,
      protocol: protocol === 'https:' ? 'https' : 'http',
      maxNetworkRetries: 0,
      telemetry: false,
    });
  });

  it('is read with its numbers, its booleans and what it nests', async () => {
    const { data: price } = await forms.post(
      '/prices',
      'currency=usdc&unit_amount=1500&active=true' +
        '&recurring[interval]=month&recurring[interval_count]=3' +
        '&product_data[name]=Pro%20Plan&metadata[tier]=2'
    );

    expect(price).toMatchObject({
      object: 'price',
      unit_amount: 1500,
      active: true,
      recurring: { interval: 'month', interval_count: 3 },
      // A value of metadata is text, even when it is all digits.
      metadata: { tier: '2' },
    });
  });

  it('is read with its lists, in brackets with an index or without', async () => {
    const { data: endpoint } = await forms.post(
      '/webhook_endpoints',
      'url=https%3A%2F%2Fexample.com%2Fhooks' +
        '&enabled_events[0]=customer.created&enabled_events[1]=payout.paid'
    );
    const { data: updated } = await forms.post(
      `/webhook_endpoints/${endpoint.id}`,
      'enabled_events[]=payout.failed'
    );

    expect(endpoint.enabled_events).toEqual([
      'customer.created',
      'payout.paid',
    ]);
    expect(updated.enabled_events).toEqual(['payout.failed']);
  });

  it('unsets a field that may be null when it gives no value for it', async () => {
    const { data: endpoint } = await forms.post(
      '/webhook_endpoints',
      'url=https%3A%2F%2Fexample.com%2Fnotes&enabled_events[]=payout.paid' +
        '&description=A%20note'
    );

    const { data: updated } = await forms.post(
      `/webhook_endpoints/${endpoint.id}`,
      'description='
    );

    expect(endpoint.description).toBe('A note');
    expect(updated).toMatchObject({
      description: null,
      url: 'https://example.com/notes',
    });
  });

  it('is refused when a number in it is no number', async () => {
    await expect(
      forms.post(
        '/prices',
        'currency=usdc&unit_amount=plenty&product_data[name]=Pro'
      )
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: { error: { type: 'invalid_request_error' } },
      },
    });
  });

  describe("sent by Stripe's own Node client", () => {
    it('creates, updates, lists and deletes a customer', async () => {
      const created = await stripe.customers.create({
        email: 'stripe.forms@example.com',
        name: 'Form Sender',
        metadata: { plan: 'pro' },
        address: { city: 'Lisbon', country: 'PT' },
      });
      const updated = await stripe.customers.update(created.id, {
        name: 'Form Sender II',
        metadata: { plan: 'team' },
      });
      const listed = await stripe.customers.list({
        email: 'stripe.forms@example.com',
      });
      const deleted = await stripe.customers.del(created.id);

      expect(created).toMatchObject({
        object: 'customer',
        metadata: { plan: 'pro' },
        address: { city: 'Lisbon', country: 'PT' },
      });
      expect(updated).toMatchObject({
        name: 'Form Sender II',
        metadata: { plan: 'team' },
      });
      expect(listed.data.map((customer) => customer.id)).toEqual([created.id]);
      expect(deleted).toMatchObject({ id: created.id, deleted: true });
    });

    it('creates a recurring price and a Checkout Session for it', async () => {
      const product = await stripe.products.create({ name: 'Field Notebook' });
      const price = await stripe.prices.create({
        product: product.id,
        // The API takes one currency, which Stripe's types do not know.
        currency: 'usdc',
        unit_amount: UNIT_AMOUNT,
        recurring: { interval: 'month', interval_count: 3 },
      });
      const oneTime = await stripe.prices.create({
        product: product.id,
        currency: 'usdc',
        unit_amount: UNIT_AMOUNT,
      });
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [{ price: oneTime.id, quantity: QUANTITY }],
        success_url: 'https://example.com/thanks',
        metadata: { order: '6735' },
      });
      const items = await stripe.checkout.sessions.listLineItems(session.id);

      expect(price).toMatchObject({
        unit_amount: UNIT_AMOUNT,
        recurring: { interval: 'month', interval_count: 3 },
      });
      expect(session).toMatchObject({
        object: 'checkout.session',
        amount_total: UNIT_AMOUNT * QUANTITY,
        metadata: { order: '6735' },
      });
      expect(items.data[0]).toMatchObject({ quantity: QUANTITY });
    });
  });
});
