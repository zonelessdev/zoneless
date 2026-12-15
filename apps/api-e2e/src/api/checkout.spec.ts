import { CheckoutSession } from '@zoneless/shared-types';
import {
  CreatePlatform,
  GetAvailable,
  GetLedgerTotal,
  Platform,
} from '../support/Api';
import { IsValidSignature, WebhookListener } from '../support/WebhookListener';

const UNIT_AMOUNT = 2500;
const QUANTITY = 2;
const TOTAL = UNIT_AMOUNT * QUANTITY;

describe('One-time checkout payment', () => {
  const listener = new WebhookListener();
  let platform: Platform;
  let webhookSecret: string;
  let session: CheckoutSession;

  beforeAll(async () => {
    platform = await CreatePlatform('Checkout E2E');
    const { api } = platform;

    const { data: endpoint } = await api.post('/webhook_endpoints', {
      url: await listener.Start(),
      enabled_events: ['checkout.session.completed'],
    });
    webhookSecret = endpoint.secret;

    const { data: customer } = await api.post('/customers', {
      email: 'ada.fenwick@example.com',
      name: 'Ada Fenwick',
    });
    const { data: product } = await api.post('/products', {
      name: 'Field Notebook',
    });
    const { data: price } = await api.post('/prices', {
      product: product.id,
      unit_amount: UNIT_AMOUNT,
      currency: 'usdc',
    });
    const { data: created } = await api.post('/checkout/sessions', {
      mode: 'payment',
      customer: customer.id,
      line_items: [{ price: price.id, quantity: QUANTITY }],
      success_url: 'https://example.com/thanks',
    });
    expect(created).toMatchObject({
      status: 'open',
      payment_status: 'unpaid',
      amount_total: TOTAL,
    });
    expect(await GetAvailable(api)).toBe(0);

    ({ data: session } = await api.post(
      `/test_helpers/checkout/sessions/${created.id}/complete`
    ));
  });

  afterAll(() => listener.Stop());

  it('marks the session complete and paid', async () => {
    const { data } = await platform.api.get(`/checkout/sessions/${session.id}`);

    expect(data).toMatchObject({
      status: 'complete',
      payment_status: 'paid',
      amount_total: TOTAL,
    });
  });

  it('records a succeeded payment intent and charge', async () => {
    const { api } = platform;
    const { data: paymentIntent } = await api.get(
      `/payment_intents/${session.payment_intent}`
    );
    const { data: charge } = await api.get(
      `/charges/${paymentIntent.latest_charge}`
    );

    expect(paymentIntent).toMatchObject({
      status: 'succeeded',
      amount: TOTAL,
      amount_received: TOTAL,
    });
    expect(charge).toMatchObject({
      status: 'succeeded',
      paid: true,
      amount: TOTAL,
      payment_intent: paymentIntent.id,
    });
  });

  it('credits the platform balance with the session total', async () => {
    const { api } = platform;

    expect(await GetAvailable(api)).toBe(TOTAL);
    expect(await GetLedgerTotal(api)).toBe(TOTAL);
  });

  it('names the charge as the source of the balance transaction', async () => {
    const { api } = platform;
    const { data: paymentIntent } = await api.get(
      `/payment_intents/${session.payment_intent}`
    );
    const { data: transactions } = await api.get('/balance_transactions', {
      params: { type: 'payment', expand: ['data.source'] },
    });

    expect(transactions.data).toHaveLength(1);
    expect(transactions.data[0].source).toMatchObject({
      id: paymentIntent.latest_charge,
      object: 'charge',
      amount: TOTAL,
      balance_transaction: transactions.data[0].id,
    });
  });

  it('refuses to take payment for the same session twice', async () => {
    const { api } = platform;

    await expect(
      api.post(`/test_helpers/checkout/sessions/${session.id}/complete`)
    ).rejects.toMatchObject({ response: { status: 400 } });
    expect(await GetAvailable(api)).toBe(TOTAL);
  });

  it('delivers a signed checkout.session.completed webhook', async () => {
    const webhook = await listener.WaitFor('checkout.session.completed');

    expect(webhook.event.data.object).toMatchObject({
      id: session.id,
      payment_status: 'paid',
    });
    expect(IsValidSignature(webhook, webhookSecret)).toBe(true);
  });
});

describe('Completing a session with the test helper', () => {
  let platform: Platform;
  let priceId: string;

  async function CreateSession(
    options: Record<string, unknown> = {}
  ): Promise<CheckoutSession> {
    const { data } = await platform.api.post('/checkout/sessions', {
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: 'https://example.com/thanks',
      ...options,
    });
    return data;
  }

  async function Complete(
    session: CheckoutSession,
    body?: Record<string, unknown>
  ): Promise<CheckoutSession> {
    const { data } = await platform.api.post(
      `/test_helpers/checkout/sessions/${session.id}/complete`,
      body
    );
    return data;
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Test Helper E2E');
    const { data: product } = await platform.api.post('/products', {
      name: 'Trail Map',
    });
    const { data: price } = await platform.api.post('/prices', {
      product: product.id,
      unit_amount: UNIT_AMOUNT,
      currency: 'usdc',
    });
    priceId = price.id;
  });

  it('uses the email the session was created with', async () => {
    const session = await CreateSession({
      customer_email: 'noor.haddad@example.com',
    });

    const completed = await Complete(session);

    expect(completed.payment_status).toBe('paid');
    expect(completed.customer_details?.email).toBe('noor.haddad@example.com');
  });

  it('takes the email from the request', async () => {
    const session = await CreateSession();

    const completed = await Complete(session, {
      email: 'ilse.brandt@example.com',
    });

    expect(completed.payment_status).toBe('paid');
    expect(completed.customer_details?.email).toBe('ilse.brandt@example.com');
  });

  it('requires an email when neither has one', async () => {
    const session = await CreateSession();

    await expect(Complete(session)).rejects.toMatchObject({
      response: { data: { error: { message: 'Email is required' } } },
    });
  });

  it('passes on the other details a session requires', async () => {
    const session = await CreateSession({
      customer_email: 'noor.haddad@example.com',
      phone_number_collection: { enabled: true },
    });

    await expect(Complete(session)).rejects.toMatchObject({
      response: { data: { error: { message: 'Phone number is required' } } },
    });
    const completed = await Complete(session, { phone: '+14155552671' });

    expect(completed.payment_status).toBe('paid');
  });

  it('puts the customer the session creates on its payment intent and its charge', async () => {
    const session = await CreateSession({
      customer_email: 'noor.haddad@example.com',
      customer_creation: 'always',
    });

    const completed = await Complete(session);

    const { data: paymentIntent } = await platform.api.get(
      `/payment_intents/${completed.payment_intent}`
    );
    const { data: charge } = await platform.api.get(
      `/charges/${paymentIntent.latest_charge}`
    );
    expect(completed.customer).toMatch(/^cus_z_/);
    expect(paymentIntent.customer).toBe(completed.customer);
    expect(charge.customer).toBe(completed.customer);
  });

  it('keeps the tax ID a buyer enters on the customer the session creates', async () => {
    const session = await CreateSession({
      customer_email: 'noor.haddad@example.com',
      customer_creation: 'always',
      tax_id_collection: { enabled: true },
    });

    const { customer } = await Complete(session, { tax_id: 'de 473 916 825' });

    const { data: taxIds } = await platform.api.get(
      `/customers/${customer}/tax_ids`
    );
    expect(taxIds.data).toMatchObject([
      { type: 'unknown', value: 'de 473 916 825', country: null },
    ]);
  });
});

describe('Paying an invoice', () => {
  const AMOUNT = 4200;
  let platform: Platform;
  let invoiceId: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Invoice Payment E2E');
    const { api } = platform;

    const { data: product } = await api.post('/products', { name: 'Almanac' });
    const { data: price } = await api.post('/prices', {
      currency: 'usdc',
      unit_amount: AMOUNT,
      product: product.id,
      recurring: { interval: 'month' },
    });
    const { data: session } = await api.post('/checkout/sessions', {
      mode: 'subscription',
      line_items: [{ price: price.id, quantity: 1 }],
      success_url: 'https://example.com/thanks',
    });
    const { data: completed } = await api.post(
      `/test_helpers/checkout/sessions/${session.id}/complete`,
      { email: 'rosalind.marsh@example.com' }
    );
    invoiceId = completed.invoice;
  });

  it('credits the balance and names the charge as the source', async () => {
    const { api } = platform;
    const { data: invoice } = await api.get(`/invoices/${invoiceId}`);
    const { data: transactions } = await api.get('/balance_transactions', {
      params: { type: 'payment', expand: ['data.source'] },
    });

    expect(invoice).toMatchObject({ status: 'paid', amount_paid: AMOUNT });
    expect(transactions.data).toHaveLength(1);
    expect(transactions.data[0].source).toMatchObject({
      object: 'charge',
      amount: AMOUNT,
      balance_transaction: transactions.data[0].id,
    });
    expect(await GetAvailable(api)).toBe(AMOUNT);
    expect(await GetLedgerTotal(api)).toBe(AMOUNT);
  });

  it('refuses to take payment for the same invoice twice', async () => {
    await expect(
      platform.api.post(`/invoices/${invoiceId}/pay`)
    ).rejects.toMatchObject({ response: { status: 400 } });
    expect(await GetAvailable(platform.api)).toBe(AMOUNT);
  });

  it('does not take a signature from the caller as proof of payment', async () => {
    const { api } = platform;
    const { data: customer } = await api.post('/customers', {
      name: 'Lucian Ferreira',
    });
    await api.post('/invoiceitems', {
      customer: customer.id,
      amount: 9900,
      currency: 'usdc',
    });
    const { data: draft } = await api.post('/invoices', {
      customer: customer.id,
      pending_invoice_items_behavior: 'include',
    });
    await api.post(`/invoices/${draft.id}/finalize`);

    await api
      .post(`/invoices/${draft.id}/pay`, {
        settlement_signature: 'not-a-real-signature',
      })
      .catch(() => undefined);

    const { data: invoice } = await api.get(`/invoices/${draft.id}`);
    expect(invoice).toMatchObject({ status: 'open', amount_paid: 0 });
    expect(await GetAvailable(api)).toBe(AMOUNT);
  });
});

describe('A recurring line item', () => {
  let platform: Platform;
  let lineItems: { price: string; quantity: number }[];

  const Refused = {
    response: {
      status: 400,
      data: {
        error: {
          type: 'invalid_request_error',
          message: expect.stringContaining('quantity of 1'),
        },
      },
    },
  };

  beforeAll(async () => {
    platform = await CreatePlatform('Recurring Quantity E2E');
    const { data: product } = await platform.api.post('/products', {
      name: 'Seats',
    });
    const { data: price } = await platform.api.post('/prices', {
      currency: 'usdc',
      unit_amount: 1200,
      product: product.id,
      recurring: { interval: 'month' },
    });
    lineItems = [{ price: price.id, quantity: 3 }];
  });

  it('is refused a quantity above 1 by a Checkout Session, which would collect one unit', async () => {
    await expect(
      platform.api.post('/checkout/sessions', {
        mode: 'subscription',
        line_items: lineItems,
        success_url: 'https://example.com/thanks',
      })
    ).rejects.toMatchObject(Refused);
  });

  it('is refused a quantity above 1 by a payment link', async () => {
    await expect(
      platform.api.post('/payment_links', { line_items: lineItems })
    ).rejects.toMatchObject(Refused);
  });

  it('is taken with a quantity of 1', async () => {
    const { data: session } = await platform.api.post('/checkout/sessions', {
      mode: 'subscription',
      line_items: [{ ...lineItems[0], quantity: 1 }],
      success_url: 'https://example.com/thanks',
    });

    expect(session.amount_total).toBe(1200);
  });
});

describe('A Checkout Session that is completed five times at the same moment', () => {
  const AMOUNT = 1700;
  let platform: Platform;
  let outcomes: PromiseSettledResult<unknown>[];
  let id: string;

  beforeAll(async () => {
    platform = await CreatePlatform('Checkout Races E2E');
    const { data: created } = await platform.api.post('/checkout/sessions', {
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usdc',
            unit_amount: AMOUNT,
            product_data: { name: 'Sextant' },
          },
          quantity: 1,
        },
      ],
      success_url: 'https://example.com/thanks',
    });
    id = created.id;
    outcomes = await Promise.allSettled(
      Array.from({ length: 5 }, () =>
        platform.api.post(`/test_helpers/checkout/sessions/${id}/complete`, {
          email: 'buyer@example.com',
        })
      )
    );
  });

  it('is completed by at least one of the requests', async () => {
    const { data } = await platform.api.get(`/checkout/sessions/${id}`);

    expect(outcomes.some((outcome) => outcome.status === 'fulfilled')).toBe(
      true
    );
    expect(data).toMatchObject({ status: 'complete', payment_status: 'paid' });
  });

  it('is put on the balance once', async () => {
    expect(await GetAvailable(platform.api)).toBe(AMOUNT);
    expect(await GetLedgerTotal(platform.api)).toBe(AMOUNT);
  });

  it('has one payment on the ledger', async () => {
    const { data } = await platform.api.get('/balance_transactions', {
      params: { limit: 100 },
    });

    expect(
      data.data.filter((each: { type: string }) => each.type === 'payment')
    ).toHaveLength(1);
  });
});

describe('Five subscriptions that are paid for at the same moment', () => {
  const AMOUNT = 900;
  const SUBSCRIPTIONS = 5;
  let platform: Platform;

  beforeAll(async () => {
    platform = await CreatePlatform('Invoice Races E2E');
    const { api } = platform;

    const { data: product } = await api.post('/products', { name: 'Gazette' });
    const { data: price } = await api.post('/prices', {
      currency: 'usdc',
      unit_amount: AMOUNT,
      product: product.id,
      recurring: { interval: 'month' },
    });
    const sessions = [];
    for (let index = 0; index < SUBSCRIPTIONS; index++) {
      const { data: session } = await api.post('/checkout/sessions', {
        mode: 'subscription',
        line_items: [{ price: price.id, quantity: 1 }],
        success_url: 'https://example.com/thanks',
      });
      sessions.push(session.id);
    }

    await Promise.all(
      sessions.map((id, index) =>
        api.post(`/test_helpers/checkout/sessions/${id}/complete`, {
          email: `reader${index}@example.com`,
        })
      )
    );
  });

  it('are each put on the balance', async () => {
    expect(await GetLedgerTotal(platform.api)).toBe(AMOUNT * SUBSCRIPTIONS);
    expect(await GetAvailable(platform.api)).toBe(AMOUNT * SUBSCRIPTIONS);
  });
});

describe('Five payments that are made to one platform at the same moment', () => {
  const AMOUNT = 700;
  const PAYMENTS = 5;
  let platform: Platform;
  let outcomes: PromiseSettledResult<unknown>[];

  beforeAll(async () => {
    platform = await CreatePlatform('Payment Races E2E');
    const { api } = platform;

    const sessions = [];
    for (let index = 0; index < PAYMENTS; index++) {
      const { data: session } = await api.post('/checkout/sessions', {
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: 'usdc',
              unit_amount: AMOUNT,
              product_data: { name: 'Barometer' },
            },
            quantity: 1,
          },
        ],
        success_url: 'https://example.com/thanks',
      });
      sessions.push(session.id);
    }

    outcomes = await Promise.allSettled(
      sessions.map((id, index) =>
        api.post(`/test_helpers/checkout/sessions/${id}/complete`, {
          email: `buyer${index}@example.com`,
        })
      )
    );
  });

  it('are each taken', () => {
    expect(outcomes.map((outcome) => outcome.status)).toEqual(
      Array(PAYMENTS).fill('fulfilled')
    );
  });

  it('are each put on the balance', async () => {
    expect(await GetLedgerTotal(platform.api)).toBe(AMOUNT * PAYMENTS);
    expect(await GetAvailable(platform.api)).toBe(AMOUNT * PAYMENTS);
  });
});
