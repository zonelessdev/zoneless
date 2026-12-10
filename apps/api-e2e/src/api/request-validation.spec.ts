import axios, { AxiosInstance } from 'axios';
import { CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';

/**
 * Every route that reads a body checks it against the schema of the
 * endpoint, so a parameter of the wrong kind is refused and not ignored.
 */
describe('A request body that does not fit its endpoint', () => {
  let platform: Platform;
  let json: AxiosInstance;
  let invoice: string;

  const refused = {
    response: {
      status: 400,
      data: { error: { type: 'invalid_request_error' } },
    },
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Request validation E2E');
    // JSON, so that a number stays a number however the suite sends bodies.
    json = axios.create({
      baseURL: `${API_URL}/v1`,
      headers: { 'x-api-key': platform.apiKey },
    });
    const { data: customer } = await json.post('/customers', {
      email: 'request.validation@example.com',
    });
    const { data: created } = await json.post('/invoices', {
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 14,
    });
    invoice = created.id;
  });

  it.each(['mark_uncollectible', 'void'])(
    'is refused when an invoice is asked to %s',
    async (action) => {
      await expect(
        json.post(`/invoices/${invoice}/${action}`, { expand: 5 })
      ).rejects.toMatchObject(refused);

      // The invoice is as it was: the request did nothing.
      const { data } = await json.get(`/invoices/${invoice}`);
      expect(data.status).toBe('draft');
    }
  );

  it.each([
    ['a word', 'many'],
    ['zero', 0],
  ])(
    'is refused when a billing run is given %s as its batch size',
    async (_, batchSize) => {
      await expect(
        json.post('/billing/run_for_platform', { batch_size: batchSize })
      ).rejects.toMatchObject(refused);
    }
  );

  it('is accepted when it fits', async () => {
    const { data } = await json.post('/billing/run_for_platform', {
      batch_size: 5,
    });

    expect(data.object).toBe('billing.run');
  });
});

describe('A URL that is not the address of a web page', () => {
  let platform: Platform;

  const refused = { response: { status: 400 } };
  const Session = (url: string) =>
    platform.api.post('/checkout/sessions', {
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usdc',
            unit_amount: 500,
            product_data: { name: 'Bookmark' },
          },
          quantity: 1,
        },
      ],
      ...(url && { success_url: url }),
    });

  beforeAll(async () => {
    platform = await CreatePlatform('URL validation E2E');
  });

  it.each(['javascript:alert(1)', 'data:text/html,hello', 'ftp://example.com'])(
    'is refused as where a Checkout Session sends its buyer: %s',
    async (url) => {
      await expect(Session(url)).rejects.toMatchObject(refused);
    }
  );

  it('is refused as where an account link returns to, and as a webhook endpoint', async () => {
    const { data: account } = await platform.api.post('/accounts', {
      type: 'express',
      country: 'US',
      email: 'url.validation@example.com',
    });

    await expect(
      platform.api.post('/account_links', {
        account: account.id,
        type: 'account_onboarding',
        refresh_url: 'https://example.com/again',
        return_url: 'javascript:alert(1)',
      })
    ).rejects.toMatchObject(refused);
    await expect(
      platform.api.post('/webhook_endpoints', {
        url: 'javascript:alert(1)',
        enabled_events: ['charge.succeeded'],
      })
    ).rejects.toMatchObject(refused);
  });

  it('leaves an http or https URL as it was', async () => {
    const { data } = await Session('https://example.com/thanks');

    expect(data.success_url).toBe('https://example.com/thanks');
  });
});
