import { CreatePlatform, Platform } from '../support/Api';

/**
 * Every request that reads or writes an object takes `expand`, and one
 * mechanism applies it to what the route answers with.
 */
describe('The expand parameter', () => {
  let platform: Platform;
  let product: string;
  let price: string;

  const refused = (message: string) => ({
    response: {
      status: 400,
      data: {
        error: {
          type: 'invalid_request_error',
          message: expect.stringContaining(message),
        },
      },
    },
  });

  beforeAll(async () => {
    platform = await CreatePlatform('Expand E2E');
    const { data } = await platform.api.post('/prices', {
      currency: 'usdc',
      unit_amount: 3200,
      product_data: { name: 'Trail Map' },
    });
    price = data.id;
    product = data.product;
  });

  it('expands a field in the answer to a create, a retrieve and a list', async () => {
    const { api } = platform;
    const { data: created } = await api.post('/prices', {
      currency: 'usdc',
      unit_amount: 900,
      product,
      expand: ['product'],
    });
    const { data: retrieved } = await api.get(`/prices/${price}`, {
      params: { expand: ['product'] },
    });
    const { data: listed } = await api.get('/prices', {
      params: { expand: ['data.product'] },
    });

    for (const each of [created, retrieved, ...listed.data]) {
      expect(each.product).toMatchObject({ id: product, name: 'Trail Map' });
    }
  });

  it('is not stored on the object a request writes', async () => {
    const { api } = platform;
    const { data: updated } = await api.post(`/prices/${price}`, {
      nickname: 'Standard',
      expand: ['product'],
    });
    const { data: retrieved } = await api.get(`/prices/${price}`);

    expect(updated.product).toMatchObject({ id: product });
    expect(updated).not.toHaveProperty('expand');
    expect(retrieved).toMatchObject({ nickname: 'Standard', product });
    expect(retrieved).not.toHaveProperty('expand');
  });

  it('refuses a field that cannot be expanded before the request acts', async () => {
    const { api } = platform;

    await expect(
      api.post('/webhook_endpoints', {
        url: 'https://example.com/hooks',
        enabled_events: ['customer.created'],
        expand: ['url'],
      })
    ).rejects.toMatchObject(
      refused("'url' is not an expandable field of 'webhook_endpoint'")
    );

    // The request did nothing: no endpoint was created.
    const { data } = await api.get('/webhook_endpoints');
    expect(data.data).toEqual([]);
  });

  it('expands a path that leads back to an object it has expanded', async () => {
    const { api } = platform;
    await api.post(`/products/${product}`, { default_price: price });

    const { data } = await api.get(`/prices/${price}`, {
      params: { expand: ['product.default_price.product'] },
    });

    expect(data.product.default_price).toMatchObject({
      id: price,
      product: { id: product, default_price: price },
    });
    // The API still answers: the request did not bring it down.
    const { data: again } = await api.get(`/prices/${price}`);
    expect(again.product).toBe(product);
  });

  it('is read by a route that has no parameters of its own', async () => {
    const { api } = platform;
    const { data: account } = await api.post('/accounts', {
      type: 'express',
      email: 'noor.haddad@example.com',
      country: 'GB',
    });

    await expect(
      api.get(`/accounts/${account.id}`, { params: { expand: ['email'] } })
    ).rejects.toMatchObject(
      refused("'email' is not an expandable field of 'account'")
    );
    await expect(
      api.get('/payouts', { params: { expand: ['destination'] } })
    ).rejects.toMatchObject(refused("must start with 'data'"));
  });
});
