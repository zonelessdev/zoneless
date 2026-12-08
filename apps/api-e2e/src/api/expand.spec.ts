import {
  AsAccount,
  CreateClient,
  CreatePayableAccount,
  CreatePlatform,
  Platform,
} from '../support/Api';
import { API_URL } from '../support/Config';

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

  it('expands the payment a Checkout Session took and the link it was opened from', async () => {
    const { api } = platform;
    const { data: paymentLink } = await api.post('/payment_links', {
      line_items: [{ price, quantity: 1 }],
    });
    const { data: opened } = await CreateClient(`${API_URL}/v1`).post(
      `/payment_pages/from_payment_link/${paymentLink.url_slug}`
    );
    await api.post(`/test_helpers/checkout/sessions/${opened.id}/complete`, {
      email: 'yusuf.adeyemi@example.com',
    });

    const { data: session } = await api.get(`/checkout/sessions/${opened.id}`, {
      params: {
        expand: ['payment_link', 'payment_intent.latest_charge.payment_intent'],
      },
    });

    expect(session.payment_link).toMatchObject({
      id: paymentLink.id,
      object: 'payment_link',
    });
    expect(session.payment_intent).toMatchObject({
      object: 'payment_intent',
      status: 'succeeded',
      latest_charge: {
        object: 'charge',
        amount: 3200,
        payment_intent: { id: session.payment_intent.id },
      },
    });
  });

  it('expands the subscription a Checkout Session started and its first invoice', async () => {
    const { api } = platform;
    const { data: recurring } = await api.post('/prices', {
      currency: 'usdc',
      unit_amount: 1200,
      product,
      recurring: { interval: 'month' },
    });
    const { data: created } = await api.post('/checkout/sessions', {
      mode: 'subscription',
      line_items: [{ price: recurring.id, quantity: 1 }],
      success_url: 'https://example.com/thanks',
    });
    await api.post(`/test_helpers/checkout/sessions/${created.id}/complete`, {
      email: 'yusuf.adeyemi@example.com',
    });

    const { data: session } = await api.get(
      `/checkout/sessions/${created.id}`,
      { params: { expand: ['subscription', 'invoice'] } }
    );

    expect(session.subscription).toMatchObject({
      object: 'subscription',
      status: 'active',
    });
    expect(session.invoice).toMatchObject({
      id: session.subscription.latest_invoice,
      object: 'invoice',
      status: 'paid',
      amount_paid: 1200,
    });
  });

  it('expands the invoice an invoice item belongs to', async () => {
    const { api } = platform;
    const { data: customer } = await api.post('/customers', {
      email: 'yusuf.adeyemi@example.com',
    });
    const { data: invoice } = await api.post('/invoices', {
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 14,
    });
    const { data: item } = await api.post('/invoiceitems', {
      customer: customer.id,
      invoice: invoice.id,
      amount: 700,
      currency: 'usdc',
      expand: ['invoice'],
    });

    expect(item.invoice).toMatchObject({ id: invoice.id, object: 'invoice' });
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

describe('Expanding what a transfer, a payout and a top-up refer to', () => {
  let platform: Platform;
  let account: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Expand Connect E2E');
    await platform.api.post('/test_helpers/treasury/topups', { amount: 9000 });
    account = await CreatePayableAccount(platform.api);
  });

  it('expands the account and the balance transaction of a transfer', async () => {
    const { api } = platform;
    const { data: created } = await api.post('/transfers', {
      amount: 4000,
      currency: 'usdc',
      destination: account,
      expand: ['destination', 'balance_transaction'],
    });
    const { data: listed } = await api.get('/transfers', {
      params: { expand: ['data.destination'] },
    });

    for (const transfer of [created, listed.data[0]]) {
      expect(transfer.destination).toMatchObject({
        id: account,
        object: 'account',
        individual: { first_name: 'Tomas' },
      });
    }
    expect(created.balance_transaction).toMatchObject({
      object: 'balance_transaction',
      amount: -4000,
      source: created.id,
    });
  });

  it('expands the wallet and the balance transaction of a payout', async () => {
    const { api } = platform;
    const { data: payout } = await api.post(
      '/payouts',
      {
        amount: 1500,
        currency: 'usdc',
        expand: ['destination', 'balance_transaction'],
      },
      AsAccount(account)
    );

    expect(payout.destination).toMatchObject({
      object: 'wallet',
      account,
    });
    expect(payout.balance_transaction).toMatchObject({
      object: 'balance_transaction',
      account,
      source: payout.id,
    });
  });

  it('expands an account that is nested in a payment intent and in an invoice', async () => {
    const { api } = platform;
    const { data: paymentIntent } = await api.post('/payment_intents', {
      amount: 2600,
      currency: 'usdc',
      transfer_data: { destination: account },
      expand: ['transfer_data.destination'],
    });
    const { data: listed } = await api.get('/payment_intents', {
      params: { expand: ['data.transfer_data.destination'] },
    });
    const { data: customer } = await api.post('/customers', {
      email: 'tomas.reyes@example.com',
    });
    const { data: invoice } = await api.post('/invoices', {
      customer: customer.id,
      collection_method: 'send_invoice',
      days_until_due: 14,
      issuer: { type: 'account', account },
      expand: ['issuer.account'],
    });

    for (const each of [paymentIntent, listed.data[0]]) {
      expect(each.transfer_data).toMatchObject({
        destination: { id: account, object: 'account' },
      });
    }
    expect(invoice.issuer).toMatchObject({
      type: 'account',
      account: { id: account, object: 'account' },
    });
  });

  it('refuses the part of an object a nested field is in', async () => {
    await expect(
      platform.api.get('/payment_intents', {
        params: { expand: ['data.transfer_data'] },
      })
    ).rejects.toMatchObject({
      response: {
        status: 400,
        data: {
          error: {
            message: expect.stringContaining(
              "'transfer_data' is not an expandable field of 'payment_intent'"
            ),
          },
        },
      },
    });
  });

  it('expands what each balance transaction is for', async () => {
    const { api } = platform;
    const { data: ours } = await api.get('/balance_transactions', {
      params: { expand: ['data.source.destination'], limit: 100 },
    });
    const { data: theirs } = await api.get('/balance_transactions', {
      params: { expand: ['data.source'], type: 'payout' },
      ...AsAccount(account),
    });
    const SourceOf = (type: string) =>
      ours.data.find((each: { type: string }) => each.type === type).source;

    expect(SourceOf('topup')).toMatchObject({ object: 'topup', amount: 9000 });
    expect(SourceOf('transfer')).toMatchObject({
      object: 'transfer',
      destination: { id: account, object: 'account' },
    });
    expect(theirs.data[0].source).toMatchObject({
      object: 'payout',
      amount: 1500,
    });
  });

  it('expands the balance transaction of a top-up', async () => {
    const { data } = await platform.api.get('/topups', {
      params: { expand: ['data.balance_transaction'] },
    });

    expect(data.data[0].balance_transaction).toMatchObject({
      object: 'balance_transaction',
      amount: 9000,
    });
  });
});
