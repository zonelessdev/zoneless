import { Zoneless } from '@zoneless/node';
import { CreatePlatform, NewWalletAddress, Platform } from '../support/Api';
import { API_URL } from '../support/Config';
import { WebhookListener } from '../support/WebhookListener';

const UNIT_AMOUNT = 2500;
const QUANTITY = 2;
const TOTAL = UNIT_AMOUNT * QUANTITY;
const FUNDING = 10_000;
const TRANSFER = 3000;

/**
 * Calls the running API through the Node SDK, to check what a fake HTTP layer
 * cannot: that the API accepts the requests the SDK sends, and that the SDK
 * returns what the API really answers.
 */
describe('Node SDK', () => {
  let platform: Platform;
  let zoneless: Zoneless;

  async function Available(account?: string): Promise<number> {
    const balance = await zoneless.balance.retrieve(
      account ? { zonelessAccount: account } : undefined
    );
    return balance.available.find((entry) => entry.currency === 'usdc')
      ?.amount as number;
  }

  /** Runs a test helper, which stands in for the customer or the chain. */
  async function RunTestHelper(path: string, body: object = {}): Promise<void> {
    await platform.api.post(`/test_helpers/${path}`, body);
  }

  async function Rejection(request: Promise<unknown>): Promise<unknown> {
    return request.then(
      () => undefined,
      (error) => error
    );
  }

  beforeAll(async () => {
    platform = await CreatePlatform('Node SDK E2E');
    zoneless = new Zoneless(platform.apiKey, API_URL);
  });

  it('creates, reads, updates, lists and deletes customers', async () => {
    const emails = ['ines.node@example.com', 'jorge.node@example.com'];
    const [first, second] = await Promise.all(
      emails.map((email) =>
        zoneless.customers.create({
          email,
          name: 'Customer',
          metadata: { plan: 'pro' },
        })
      )
    );

    const fetched = await zoneless.customers.retrieve(first.id);
    const updated = await zoneless.customers.update(first.id, {
      name: 'Ines Duarte',
      address: { city: 'Porto', country: 'PT' },
    });
    const byEmail = await zoneless.customers.list({ email: emails[1] });
    const since = await zoneless.customers.list({
      created: { gte: Math.min(first.created, second.created) },
      limit: 100,
    });
    const later = await zoneless.customers.list({
      created: { gte: first.created + 60, lte: first.created + 120 },
    });
    const deleted = await zoneless.customers.del(first.id);

    expect(fetched).toMatchObject({ id: first.id, email: emails[0] });
    expect(fetched.metadata).toEqual({ plan: 'pro' });
    expect(updated.name).toBe('Ines Duarte');
    expect(updated.address?.city).toBe('Porto');
    expect(byEmail.data.map(({ id }) => id)).toEqual([second.id]);
    expect(since.data.map(({ id }) => id)).toEqual(
      expect.arrayContaining([first.id, second.id])
    );
    expect(later.data).toEqual([]);
    expect(deleted).toMatchObject({ id: first.id, deleted: true });
  });

  it('reaches every customer when a list is iterated', async () => {
    const created = await Promise.all(
      [0, 1, 2].map((index) =>
        zoneless.customers.create({ email: `page${index}.node@example.com` })
      )
    );

    const paged: string[] = [];
    for await (const customer of zoneless.customers.list({ limit: 1 })) {
      paged.push(customer.id);
    }

    expect(paged).toEqual(expect.arrayContaining(created.map(({ id }) => id)));
    expect(new Set(paged).size).toBe(paged.length);
  });

  it("raises the SDK's error for a request the API rejects", async () => {
    const missing = await Rejection(
      zoneless.customers.retrieve('cus_z_missing')
    );
    const invalid = await Rejection(
      zoneless.customers.create({ email: 'not an email' })
    );
    const unauthorized = await Rejection(
      new Zoneless('sk_z_wrong', API_URL).customers.list()
    );

    const { errors } = Zoneless;
    expect(missing).toBeInstanceOf(errors.ZonelessInvalidRequestError);
    expect(missing).toMatchObject({
      statusCode: 404,
      requestId: expect.any(String),
    });
    expect(invalid).toBeInstanceOf(errors.ZonelessInvalidRequestError);
    expect(invalid).toMatchObject({ statusCode: 400 });
    expect(unauthorized).toBeInstanceOf(errors.ZonelessAuthenticationError);
    expect(unauthorized).toMatchObject({ statusCode: 401 });
  });

  it('replays the first response for a repeated idempotency key', async () => {
    const options = { idempotencyKey: `node-sdk-${Date.now()}` };

    const first = await zoneless.customers.create(
      { email: 'once.node@example.com' },
      options
    );
    const second = await zoneless.customers.create(
      { email: 'once.node@example.com' },
      options
    );

    expect(second.id).toBe(first.id);
  });

  it('filters and expands lists the way the API reads them', async () => {
    const product = await zoneless.products.create({ name: 'Trail Map' });
    const oneTime = await zoneless.prices.create({
      product: product.id,
      unit_amount: 900,
      currency: 'usdc',
    });
    const recurring = await zoneless.prices.create({
      product: product.id,
      unit_amount: 1200,
      currency: 'usdc',
      recurring: { interval: 'month' },
    });

    const byType = await zoneless.prices.list({
      product: product.id,
      type: 'recurring',
    });
    const byInterval = await zoneless.prices.list({
      product: product.id,
      recurring: { interval: 'month' },
    });
    const expanded = await zoneless.prices.list({
      product: product.id,
      expand: ['data.product'],
    });

    expect(byType.data.map(({ id }) => id)).toEqual([recurring.id]);
    expect(byInterval.data.map(({ id }) => id)).toEqual([recurring.id]);
    expect(expanded.data.map(({ id }) => id).sort()).toEqual(
      [oneTime.id, recurring.id].sort()
    );
    expect(expanded.data[0].product).toMatchObject({ id: product.id });
  });

  it('takes a checkout payment through to the balance', async () => {
    const before = await Available();
    const customer = await zoneless.customers.create({
      email: 'ada.fenwick.node@example.com',
    });
    const product = await zoneless.products.create({ name: 'Field Notebook' });
    const price = await zoneless.prices.create({
      product: product.id,
      unit_amount: UNIT_AMOUNT,
      currency: 'usdc',
    });
    const session = await zoneless.checkout.sessions.create({
      mode: 'payment',
      customer: customer.id,
      line_items: [{ price: price.id, quantity: QUANTITY }],
      success_url: 'https://example.com/thanks',
    });
    const items = await zoneless.checkout.sessions.listLineItems(session.id);

    await RunTestHelper(`checkout/sessions/${session.id}/complete`);
    const completed = await zoneless.checkout.sessions.retrieve(session.id);
    const intent = await zoneless.paymentIntents.retrieve(
      completed.payment_intent as string
    );
    const charge = await zoneless.charges.retrieve(
      intent.latest_charge as string
    );
    const events = await zoneless.events.list({
      types: ['checkout.session.completed', 'charge.succeeded'],
      limit: 2,
    });
    const transactions = await zoneless.balanceTransactions.list({
      limit: 100,
    });

    expect(session).toMatchObject({ status: 'open', amount_total: TOTAL });
    expect(items.data[0]).toMatchObject({
      quantity: QUANTITY,
      amount_total: TOTAL,
    });
    expect(completed).toMatchObject({
      status: 'complete',
      payment_status: 'paid',
    });
    expect(intent).toMatchObject({
      status: 'succeeded',
      amount_received: TOTAL,
    });
    expect(charge).toMatchObject({ paid: true, payment_intent: intent.id });
    expect(events.data.map(({ type }) => type).sort()).toEqual([
      'charge.succeeded',
      'checkout.session.completed',
    ]);
    expect((await Available()) - before).toBe(TOTAL);
    expect(transactions.data.length).toBeGreaterThan(0);
  });

  it('refunds a payment in one call, once it is created', async () => {
    const session = await zoneless.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usdc',
            unit_amount: UNIT_AMOUNT,
            product_data: { name: 'Trail Map' },
          },
          quantity: 1,
        },
      ],
      customer_email: 'ada.fenwick.node@example.com',
      success_url: 'https://example.com/thanks',
    });
    await RunTestHelper(`checkout/sessions/${session.id}/complete`);
    const { payment_intent } = await zoneless.checkout.sessions.retrieve(
      session.id
    );
    const before = await Available();

    const half = {
      payment_intent: payment_intent as string,
      amount: UNIT_AMOUNT / 2,
    };
    const refund = await zoneless.refunds.create(half);
    const other = await zoneless.refunds.create(half);
    const sent = await zoneless.refunds.processBatch('not used', {
      refunds: [refund.id],
    });
    const rest = await zoneless.refunds.processAll('not used');
    const refunded = await zoneless.refunds.retrieve(refund.id, {
      expand: ['charge'],
    });
    const spare = await zoneless.refunds.list({
      payment_intent: payment_intent as string,
    });

    expect(refund).toMatchObject({
      status: 'requires_action',
      amount: UNIT_AMOUNT / 2,
    });
    expect(sent).toMatchObject({
      status: 'succeeded',
      signed_transaction: 'sim_tx',
      has_more: false,
    });
    expect(sent.refunds.map(({ id }) => id)).toEqual([refund.id]);
    expect(rest.flatMap(({ refunds }) => refunds.map(({ id }) => id))).toEqual([
      other.id,
    ]);
    expect(refunded).toMatchObject({
      status: 'succeeded',
      charge: { refunded: true },
    });
    expect(spare.data.map(({ id }) => id)).toEqual([other.id, refund.id]);
    expect(before - (await Available())).toBe(UNIT_AMOUNT);
  });

  it('pays a connected account through a transfer and a payout', async () => {
    await RunTestHelper('treasury/topups', { amount: FUNDING });
    const before = await Available();
    const account = await zoneless.accounts.create({
      type: 'express',
      email: 'tomas.reyes.node@example.com',
      country: 'US',
    });
    const actingAsAccount = { zonelessAccount: account.id };
    const [person] = (await zoneless.accounts.listPersons(account.id)).data;
    await zoneless.accounts.updatePerson(account.id, person.id, {
      first_name: 'Tomas',
      last_name: 'Reyes',
      dob: { day: 9, month: 6, year: 1988 },
      address: {
        line1: '418 Alder Street',
        line2: null,
        city: 'Portland',
        state: 'OR',
        postal_code: '97204',
        country: 'US',
      },
      phone: '+14155552671',
    });
    const wallet = await zoneless.accounts.createExternalAccount(account.id, {
      wallet_address: NewWalletAddress(),
    });

    const transfer = await zoneless.transfers.create({
      amount: TRANSFER,
      currency: 'usdc',
      destination: account.id,
    });
    const payout = await zoneless.payouts.create(
      { amount: TRANSFER, currency: 'usdc' },
      actingAsAccount
    );
    const built = await zoneless.payouts.build({ payouts: [payout.id] });
    const sent = await zoneless.payouts.broadcast({
      signed_transaction: built.unsigned_transaction,
      payouts: [payout.id],
    });
    const paid = await zoneless.payouts.retrieve(payout.id);
    const arrived = await zoneless.payouts.list(
      { arrival_date: { gte: paid.arrival_date, lte: paid.arrival_date } },
      actingAsAccount
    );
    const ledger = await zoneless.balanceTransactions.list({}, actingAsAccount);

    expect(wallet.object).toBe('wallet');
    expect((await zoneless.accounts.retrieve(account.id)).payouts_enabled).toBe(
      true
    );
    expect(transfer.destination).toBe(account.id);
    expect(payout.status).toBe('pending');
    expect(built).toMatchObject({
      total_amount: TRANSFER,
      recipients_count: 1,
    });
    expect([sent.status, paid.status]).toEqual(['paid', 'paid']);
    expect(arrived.data.map(({ id }) => id)).toEqual([payout.id]);
    expect(ledger.data.map(({ type }) => type).sort()).toEqual([
      'payout',
      'transfer',
    ]);
    expect(before - (await Available())).toBe(TRANSFER);
    expect(await Available(account.id)).toBe(0);
  });

  it('finalizes an invoice, then voids it', async () => {
    const customer = await zoneless.customers.create({
      email: 'billing.node@example.com',
    });
    await zoneless.invoiceItems.create({
      customer: customer.id,
      amount: 1800,
      currency: 'usdc',
    });
    const draft = await zoneless.invoices.create({
      customer: customer.id,
      pending_invoice_items_behavior: 'include',
    });

    const finalized = await zoneless.invoices.finalizeInvoice(draft.id);
    const voided = await zoneless.invoices.voidInvoice(draft.id);

    expect([draft.status, finalized.status, voided.status]).toEqual([
      'draft',
      'open',
      'void',
    ]);
    expect(finalized.total).toBe(1800);
  });

  it('verifies a delivered webhook with constructEvent', async () => {
    const listener = new WebhookListener();
    const url = await listener.Start();
    try {
      const endpoint = await zoneless.webhookEndpoints.create({
        url,
        enabled_events: ['customer.created'],
      });
      const customer = await zoneless.customers.create({
        email: 'hooks.node@example.com',
      });

      const { payload, signature } = await listener.WaitFor('customer.created');
      const event = zoneless.webhooks.constructEvent(
        payload,
        signature,
        endpoint.secret as string
      );
      await zoneless.webhookEndpoints.del(endpoint.id);

      expect(event.type).toBe('customer.created');
      expect(event.data.object).toMatchObject({ id: customer.id });
      expect(() =>
        zoneless.webhooks.constructEvent(payload, signature, 'whsec_wrong')
      ).toThrow();
    } finally {
      await listener.Stop();
    }
  });

  it('returns a webhook endpoint secret only when creating the endpoint', async () => {
    const endpoint = await zoneless.webhookEndpoints.create({
      url: 'https://example.com/hooks/secret-check',
      enabled_events: ['payout.failed'],
    });
    const fetched = await zoneless.webhookEndpoints.retrieve(endpoint.id);
    const updated = await zoneless.webhookEndpoints.update(endpoint.id, {
      description: 'Secret check',
    });
    const listed = await zoneless.webhookEndpoints.list({ limit: 100 });
    await zoneless.webhookEndpoints.del(endpoint.id);

    expect(endpoint.secret).toMatch(/^whsec_z_/);
    const inList = listed.data.find((entry) => entry.id === endpoint.id);
    for (const response of [fetched, updated, inList]) {
      expect(response).toMatchObject({ id: endpoint.id });
      expect(response).not.toHaveProperty('secret');
    }
  });
});
