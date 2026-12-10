import { CreatePlatform, Platform } from '../support/Api';

interface Catalogue {
  customer: string;
  product: string;
  subscription: string;
  item: string;
}

/** A customer subscribed to a monthly price of a product, on a platform. */
async function Subscribe({ api }: Platform): Promise<Catalogue> {
  const { data: customer } = await api.post('/customers', { name: 'Owner' });
  const { data: product } = await api.post('/products', { name: 'Almanac' });
  const { data: price } = await api.post('/prices', {
    product: product.id,
    currency: 'usdc',
    unit_amount: 900,
    recurring: { interval: 'month' },
  });
  const { data: subscription } = await api.post('/subscriptions', {
    customer: customer.id,
    items: [{ price: price.id }],
  });
  return {
    customer: customer.id,
    product: product.id,
    subscription: subscription.id,
    item: subscription.items.data[0].id,
  };
}

describe('An object of another platform, named in a request', () => {
  let platform: Platform;
  let other: Platform;
  let mine: Catalogue;
  let theirs: Catalogue;

  const notFound = { response: { status: 404 } };

  beforeAll(async () => {
    platform = await CreatePlatform('Ownership E2E');
    other = await CreatePlatform('Ownership E2E, the other platform');
    mine = await Subscribe(platform);
    theirs = await Subscribe(other);
  });

  it('is not found as the subscription of an invoice', async () => {
    await expect(
      platform.api.post('/invoices', {
        customer: mine.customer,
        subscription: theirs.subscription,
      })
    ).rejects.toMatchObject(notFound);
  });

  it('is not found as the subscription of an invoice item', async () => {
    await expect(
      platform.api.post('/invoiceitems', {
        customer: mine.customer,
        subscription: theirs.subscription,
        amount: 500,
        currency: 'usdc',
      })
    ).rejects.toMatchObject(notFound);
  });

  it('is not found as the product of a price', async () => {
    await expect(
      platform.api.post('/prices', {
        product: theirs.product,
        currency: 'usdc',
        unit_amount: 500,
      })
    ).rejects.toMatchObject(notFound);
  });

  it('is not removed as an item of a subscription that is updated', async () => {
    await expect(
      platform.api.post(`/subscriptions/${mine.subscription}`, {
        items: [{ id: theirs.item, deleted: true }],
      })
    ).rejects.toMatchObject({ response: { status: 400 } });

    const { data } = await other.api.get(
      `/subscriptions/${theirs.subscription}`
    );
    expect(data.items.data.map((item: { id: string }) => item.id)).toEqual([
      theirs.item,
    ]);
  });

  it('is taken when it is the platform’s own', async () => {
    const { data: invoice } = await platform.api.post('/invoices', {
      customer: mine.customer,
      subscription: mine.subscription,
    });
    const { data: price } = await platform.api.post('/prices', {
      product: mine.product,
      currency: 'usdc',
      unit_amount: 500,
    });

    expect(invoice.parent.subscription_details.subscription).toBe(
      mine.subscription
    );
    expect(price.product).toBe(mine.product);
  });
});
