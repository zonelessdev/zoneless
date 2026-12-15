import {
  AsAccount,
  CreatePayableAccount,
  CreatePlatform,
  Platform,
} from '../support/Api';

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

  it('is not found as the customer of a tax ID', async () => {
    const path = `/customers/${theirs.customer}/tax_ids`;
    const ein = { type: 'us_ein', value: '47-3916825' };
    const { data: taxId } = await other.api.post(path, ein);

    for (const Request of [
      () => platform.api.post(path, { ...ein, value: '47-3916826' }),
      () => platform.api.get(path),
      () => platform.api.get(`${path}/${taxId.id}`),
      () => platform.api.delete(`${path}/${taxId.id}`),
    ]) {
      await expect(Request()).rejects.toMatchObject(notFound);
    }
    const { data: taxIds } = await other.api.get(path);
    expect(taxIds.data).toMatchObject([{ id: taxId.id }]);
  });

  it('is not found as a coupon or a promotion code', async () => {
    const { data: coupon } = await other.api.post('/coupons', {
      percent_off: 10,
      applies_to: { products: [theirs.product] },
    });
    const promotion = { type: 'coupon', coupon: coupon.id };
    const { data: code } = await other.api.post('/promotion_codes', {
      promotion,
    });
    const Open = (discount: Record<string, string>) =>
      platform.api.post('/checkout/sessions', {
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: 'usdc',
              unit_amount: 900,
              product_data: { name: 'Almanac' },
            },
          },
        ],
        discounts: [discount],
        success_url: 'https://example.com/thanks',
      });

    const answers = await Promise.allSettled([
      platform.api.get(`/coupons/${coupon.id}`),
      platform.api.post(`/coupons/${coupon.id}`, { name: 'Ours' }),
      platform.api.delete(`/coupons/${coupon.id}`),
      platform.api.get(`/promotion_codes/${code.id}`),
      platform.api.post(`/promotion_codes/${code.id}`, { active: false }),
      platform.api.get('/promotion_codes', { params: { coupon: coupon.id } }),
      platform.api.post('/promotion_codes', { promotion }),
      platform.api.post('/promotion_codes', {
        promotion,
        customer: theirs.customer,
      }),
      platform.api.post('/coupons', {
        percent_off: 10,
        applies_to: { products: [theirs.product] },
      }),
      Open({ coupon: coupon.id }),
      Open({ promotion_code: code.id }),
    ]);
    for (const answer of answers) {
      expect(answer).toMatchObject({ status: 'rejected', reason: notFound });
    }
  });

  it('is not changed by a coupon of the platform that has its ID', async () => {
    const id = 'SHARED';
    await other.api.post('/coupons', { id, percent_off: 10, name: 'Theirs' });
    await platform.api.post('/coupons', { id, percent_off: 20, name: 'Ours' });
    await platform.api.delete(`/coupons/${id}`);

    expect((await other.api.get(`/coupons/${id}`)).data).toMatchObject({
      id,
      percent_off: 10,
      name: 'Theirs',
    });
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

describe('A payout, a transfer or a balance transaction of another platform', () => {
  type Send = (platform: Platform, id: string) => Promise<unknown>;

  let platform: Platform;
  let other: Platform;
  let theirs: Record<'payout' | 'transfer' | 'balanceTransaction', string>;

  /** What a request is refused with, or null if it is not refused. */
  const Refusal = (request: Promise<unknown>) =>
    request.then(
      () => null,
      ({ response }) => ({
        status: response.status,
        type: response.data.error.type,
        message: response.data.error.message,
      })
    );

  beforeAll(async () => {
    platform = await CreatePlatform('Ownership of Money E2E');
    other = await CreatePlatform('Ownership of Money E2E, the other platform');

    const { api } = other;
    await api.post('/test_helpers/treasury/topups', { amount: 5000 });
    const account = await CreatePayableAccount(api);
    const { data: transfer } = await api.post('/transfers', {
      amount: 2000,
      currency: 'usdc',
      destination: account,
    });
    const { data: payout } = await api.post(
      '/payouts',
      { amount: 1000, currency: 'usdc' },
      AsAccount(account)
    );
    theirs = {
      payout: payout.id,
      transfer: transfer.id,
      balanceTransaction: payout.balance_transaction,
    };
  });

  it.each<[string, keyof typeof theirs, string, Send]>([
    [
      'a payout that is retrieved',
      'payout',
      'po_z_nothing',
      ({ api }, id) => api.get(`/payouts/${id}`),
    ],
    [
      'a payout that is updated',
      'payout',
      'po_z_nothing',
      ({ api }, id) => api.post(`/payouts/${id}`, { metadata: { seen: '1' } }),
    ],
    [
      'a payout that is cancelled',
      'payout',
      'po_z_nothing',
      ({ api }, id) => api.post(`/payouts/${id}/cancel`),
    ],
    [
      'a transfer that is retrieved',
      'transfer',
      'tr_z_nothing',
      ({ api }, id) => api.get(`/transfers/${id}`),
    ],
    [
      'a transfer that is updated',
      'transfer',
      'tr_z_nothing',
      ({ api }, id) =>
        api.post(`/transfers/${id}`, { metadata: { seen: '1' } }),
    ],
    [
      'a balance transaction that is retrieved',
      'balanceTransaction',
      'txn_z_nothing',
      ({ api }, id) => api.get(`/balance_transactions/${id}`),
    ],
  ])(
    'is answered as one that does not exist is, for %s',
    async (_title, object, nothing, send) => {
      const refusal = await Refusal(send(platform, theirs[object]));

      expect(refusal).toMatchObject({ status: 404 });
      expect(refusal).toEqual(await Refusal(send(platform, nothing)));
    }
  );

  it('is left as it was', async () => {
    const { data: payout } = await other.api.get(`/payouts/${theirs.payout}`);
    const { data: transfer } = await other.api.get(
      `/transfers/${theirs.transfer}`
    );
    const { data: balanceTransaction } = await other.api.get(
      `/balance_transactions/${theirs.balanceTransaction}`
    );

    expect(payout).toMatchObject({ status: 'pending', metadata: {} });
    expect(transfer.metadata).toEqual({});
    expect(balanceTransaction.source).toBe(theirs.payout);
  });
});
