import { CreatePlatform, Platform } from '../support/Api';

/**
 * Stripe answers a request that creates an object with 200, not 201, and a
 * client written for Stripe may check for exactly that.
 */
describe('A request that creates an object', () => {
  let platform: Platform;

  beforeAll(async () => {
    platform = await CreatePlatform('Create status E2E');
  });

  it('is answered with 200', async () => {
    const { api } = platform;
    const statuses: Record<string, number> = {};
    const Create = async (path: string, body: object) => {
      const { data, status } = await api.post(path, body);
      statuses[path.replace(/_z_\w+/g, '')] = status;
      return data;
    };

    const customer = await Create('/customers', {
      email: 'ines.moreau@example.com',
    });
    const product = await Create('/products', { name: 'Field Guide' });
    const price = await Create('/prices', {
      currency: 'usdc',
      unit_amount: 1800,
      product: product.id,
    });
    const lineItems = [{ price: price.id, quantity: 1 }];
    await Create('/payment_intents', { amount: 1800, currency: 'usdc' });
    await Create('/payment_links', { line_items: lineItems });
    await Create('/checkout/sessions', {
      line_items: lineItems,
      success_url: 'https://example.com/thanks',
    });
    await Create('/invoiceitems', {
      customer: customer.id,
      amount: 1800,
      currency: 'usdc',
    });
    await Create('/invoices', {
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 30,
    });
    await Create('/webhook_endpoints', {
      url: 'https://example.com/hooks',
      enabled_events: ['customer.created'],
    });
    const account = await Create('/accounts', {
      type: 'express',
      email: 'ines.moreau@example.com',
      country: 'FR',
    });
    await Create(`/accounts/${account.id}/persons`, {
      first_name: 'Ines',
      last_name: 'Moreau',
    });

    expect(Object.keys(statuses)).toHaveLength(11);
    expect(new Set(Object.values(statuses))).toEqual(new Set([200]));
  });
});
