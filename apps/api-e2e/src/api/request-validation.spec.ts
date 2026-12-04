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
