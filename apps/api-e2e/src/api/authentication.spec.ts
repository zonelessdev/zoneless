import Stripe from 'stripe';
import { CreateClient, CreatePlatform, Platform } from '../support/Api';
import { API_URL } from '../support/Config';

function ClientWith(headers: Record<string, string>) {
  return CreateClient(`${API_URL}/v1`, headers);
}

describe('Authenticating a request', () => {
  let platform: Platform;

  beforeAll(async () => {
    platform = await CreatePlatform('Authentication E2E');
  });

  it('accepts an API key as a bearer token, as Stripe clients send theirs', async () => {
    const api = ClientWith({ Authorization: `Bearer ${platform.apiKey}` });

    const { data: customer } = await api.post('/customers', {
      email: 'bearer@example.com',
    });
    const { data: fetched } = await api.get(`/customers/${customer.id}`);

    expect(customer.object).toBe('customer');
    expect(fetched.email).toBe('bearer@example.com');
  });

  it("authenticates Stripe's own Node client, which sends its key as a bearer token", async () => {
    const { hostname, port, protocol } = new URL(API_URL);
    const stripe = new Stripe(platform.apiKey, {
      host: hostname,
      port,
      protocol: protocol === 'https:' ? 'https' : 'http',
      maxNetworkRetries: 0,
      telemetry: false,
    });
    const { data: customer } = await platform.api.post('/customers', {
      email: 'stripe.client@example.com',
    });

    const fetched = await stripe.customers.retrieve(customer.id);

    expect(fetched.id).toBe(customer.id);
  });

  it('accepts the same key in x-api-key', async () => {
    const withBearer = ClientWith({
      Authorization: `Bearer ${platform.apiKey}`,
    });
    const { data: customer } = await withBearer.post('/customers', {
      email: 'either@example.com',
    });

    // `platform.api` sends the key in x-api-key.
    const { data: fetched } = await platform.api.get(
      `/customers/${customer.id}`
    );

    expect(fetched.id).toBe(customer.id);
  });

  it('says a bearer token that is no key of ours is not a valid API key', async () => {
    const api = ClientWith({ Authorization: 'Bearer sk_test_z_not_a_key' });

    await expect(api.get('/customers')).rejects.toMatchObject({
      response: {
        status: 401,
        data: {
          error: { type: 'authentication_error', message: 'Invalid API key' },
        },
      },
    });
  });

  it('refuses a request with no credential', async () => {
    await expect(ClientWith({}).get('/customers')).rejects.toMatchObject({
      response: { status: 401 },
    });
  });
});
