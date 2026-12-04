import Stripe from 'stripe';
import { CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';

const COMMENT = 'Moving to a yearly plan';
const FEEDBACK = 'too_expensive';

interface Subscription {
  id: string;
  status: string;
  latest_invoice: string;
  cancellation_details: { comment: string | null; feedback: string | null };
  items: { data: { id: string }[] };
}

/**
 * Stripe's clients send the parameters of a DELETE in the query string. The
 * API reads them there as it reads them in a body.
 */
describe('The parameters of a DELETE', () => {
  let platform: Platform;
  let stripe: Stripe;
  let customer: string;
  let prices: string[];

  async function Subscribe(): Promise<Subscription> {
    const { data } = await platform.api.post<Subscription>('/subscriptions', {
      customer,
      items: prices.map((price) => ({ price })),
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
    return data;
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Delete parameters E2E');
    const { hostname, port, protocol } = new URL(API_URL);
    stripe = new Stripe(platform.apiKey, {
      host: hostname,
      port,
      protocol: protocol === 'https:' ? 'https' : 'http',
      maxNetworkRetries: 0,
      telemetry: false,
    });

    const { data: created } = await platform.api.post('/customers', {
      email: 'delete.parameters@example.com',
    });
    customer = created.id;
    prices = [];
    for (const name of ['Studio Plan', 'Extra Seat']) {
      const { data: price } = await platform.api.post('/prices', {
        currency: 'usdc',
        unit_amount: 1800,
        recurring: { interval: 'month' },
        product_data: { name },
      });
      prices.push(price.id);
    }
  });

  it('are read from the query string', async () => {
    const subscription = await Subscribe();

    const { data: canceled } = await platform.api.delete<Subscription>(
      `/subscriptions/${subscription.id}?invoice_now=true` +
        `&cancellation_details[comment]=${encodeURIComponent(COMMENT)}` +
        `&cancellation_details[feedback]=${FEEDBACK}`
    );

    expect(canceled).toMatchObject({
      status: 'canceled',
      cancellation_details: { comment: COMMENT, feedback: FEEDBACK },
    });
    // The final invoice asked for with `invoice_now`.
    expect(canceled.latest_invoice).not.toBe(subscription.latest_invoice);
  });

  it('are read from a body as before', async () => {
    const subscription = await Subscribe();

    const { data: canceled } = await platform.api.delete<Subscription>(
      `/subscriptions/${subscription.id}`,
      { data: { cancellation_details: { comment: COMMENT } } }
    );

    expect(canceled.cancellation_details.comment).toBe(COMMENT);
    expect(canceled.latest_invoice).toBe(subscription.latest_invoice);
  });

  it('are refused in the query string when one is not what it should be', async () => {
    const subscription = await Subscribe();
    const [item] = subscription.items.data;

    for (const path of [
      `/subscription_items/${item.id}?proration_date=soon`,
      `/subscriptions/${subscription.id}?invoice_now=perhaps`,
    ]) {
      await expect(platform.api.delete(path)).rejects.toMatchObject({
        response: {
          status: 400,
          data: { error: { type: 'invalid_request_error' } },
        },
      });
    }
  });

  describe("sent by Stripe's own Node client", () => {
    it('cancel a subscription with the options given', async () => {
      const subscription = await Subscribe();

      const canceled = await stripe.subscriptions.cancel(subscription.id, {
        invoice_now: true,
        cancellation_details: { comment: COMMENT, feedback: FEEDBACK },
      });

      expect(canceled).toMatchObject({
        status: 'canceled',
        cancellation_details: { comment: COMMENT, feedback: FEEDBACK },
      });
      expect(canceled.latest_invoice).not.toBe(subscription.latest_invoice);
    });

    it('delete an item of a subscription', async () => {
      const subscription = await Subscribe();
      const [kept, removed] = subscription.items.data;

      const deleted = await stripe.subscriptionItems.del(removed.id, {
        proration_behavior: 'none',
        clear_usage: true,
      });
      const { data: after } = await platform.api.get<Subscription>(
        `/subscriptions/${subscription.id}`
      );

      expect(deleted).toMatchObject({ id: removed.id, deleted: true });
      expect(after.items.data.map((item) => item.id)).toEqual([kept.id]);
    });
  });
});
