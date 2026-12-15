import { AsyncLocalStorage } from 'node:async_hooks';
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import Stripe from 'stripe';
import { ConformanceRequest } from '@zoneless/openapi';
import { CreatePlatform } from './Api';
import { StripeClient } from './StripeClient';

/** True when the conformance tests run against Stripe and not the API under test. */
export const AGAINST_STRIPE = process.env.CONFORMANCE_TARGET === 'stripe';

/** The currency a price is in on the side the tests run against. */
export const CURRENCY = AGAINST_STRIPE ? 'usd' : 'usdc';

/**
 * Stripe's own client for the side a conformance test runs against: a new
 * platform on the API under test, or Stripe's test mode. A test that passes
 * against both shows the API behaving as Stripe does. A live key is refused,
 * so a test can never touch real money.
 */
export async function ConformanceClient(name: string): Promise<Stripe> {
  if (!AGAINST_STRIPE) {
    const platform = await CreatePlatform(name);
    return StripeClient(platform.apiKey);
  }
  return StripeTestMode();
}

function StripeTestMode(): Stripe {
  const key = process.env.STRIPE_TEST_KEY ?? '';
  if (!/^(sk|rk)_test_/.test(key)) {
    throw new Error(
      'Set STRIPE_TEST_KEY to a test-mode key of Stripe. A live key is refused.'
    );
  }
  return new Stripe(key, {
    maxNetworkRetries: 2,
    telemetry: false,
    httpClient: Stripe.createFetchHttpClient(LoggedFetch),
  });
}

const CONFORMANCE_ROOT = join(__dirname, '../conformance');

/** Where a run against Stripe writes the requests its tests made, a line each. */
export const REQUEST_LOG = join(
  __dirname,
  '../../../../dist/conformance/requests.jsonl'
);

const unrecorded = new AsyncLocalStorage<true>();

/**
 * Makes requests that are no part of what a test checks: those that pay on
 * one side in a way the other side does not have, and those that clear up
 * after a run. They are left out of what the page counts as checked.
 */
function Unrecorded<T>(work: () => Promise<T>): Promise<T> {
  return unrecorded.run(true, work);
}

/** What a run leaves in Stripe's test mode, by the path that creates it. */
const LEFT_BEHIND: Record<string, (stripe: Stripe, id: string) => unknown> = {
  // Deleting a customer cancels its subscriptions too.
  '/v1/customers': (stripe, id) => stripe.customers.del(id),
  // A product that has a price cannot be deleted, so it is archived.
  '/v1/products': (stripe, id) => stripe.products.update(id, { active: false }),
  '/v1/coupons': (stripe, id) => stripe.coupons.del(id),
  '/v1/accounts': (stripe, id) => stripe.accounts.del(id),
  // A tax rate cannot be deleted either.
  '/v1/tax_rates': (stripe, id) =>
    stripe.taxRates.update(id, { active: false }),
};
const leftBehind: { path: string; id: string }[] = [];

/**
 * Sends a request to Stripe and notes which test made it, to which endpoint
 * and with which parameters: what the page on Stripe parity counts as
 * checked. Nothing of what was sent or returned is kept but those names,
 * and the ID of what has to be cleared up when the run ends.
 */
const LoggedFetch: typeof fetch = async (input, init) => {
  const url = new URL(String(input));
  const method = init?.method ?? 'GET';
  if (!unrecorded.getStore()) {
    const sent = new URLSearchParams(
      typeof init?.body === 'string' ? init.body : ''
    );
    const request = ConformanceRequest(method, url.pathname, [
      ...url.searchParams.keys(),
      ...sent.keys(),
    ]);
    mkdirSync(dirname(REQUEST_LOG), { recursive: true });
    appendFileSync(
      REQUEST_LOG,
      `${JSON.stringify({
        test: relative(CONFORMANCE_ROOT, expect.getState().testPath ?? ''),
        ...request,
      })}\n`
    );
  }

  const response = await fetch(input, init);
  if (method === 'POST' && response.ok && url.pathname in LEFT_BEHIND) {
    const { id } = await response.clone().json();
    leftBehind.push({ path: url.pathname, id });
  }
  return response;
};

/**
 * Removes from Stripe's test mode what the tests of a file created there, so
 * that runs do not fill the account. Stripe keeps a payment and an invoice
 * for good; the customer they belonged to is deleted.
 */
export async function ClearUpStripe(): Promise<void> {
  if (!AGAINST_STRIPE || leftBehind.length === 0) {
    return;
  }
  const stripe = StripeTestMode();
  await Unrecorded(() =>
    Promise.allSettled(
      leftBehind.splice(0).map(({ path, id }) => LEFT_BEHIND[path](stripe, id))
    )
  );
}

/**
 * Reads something until it is `ready`, for what Stripe fills in a moment
 * after the request that causes it, such as the balance transaction of a
 * charge. Gives back the last reading if it never is, for the test to fail on.
 */
export async function Eventually<T>(
  read: () => Promise<T>,
  ready: (value: T) => boolean
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    const value = await read();
    if (ready(value) || attempt === 10) {
      return value;
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

const PAID_URL = 'https://example.com/paid';

/** Has the buyer of a Checkout Session pay it, as the API's test mode allows. */
async function CompleteCheckout(
  stripe: Stripe,
  session: Stripe.Checkout.Session
): Promise<Stripe.Checkout.Session> {
  const completed = await stripe.rawRequest(
    'POST',
    `/v1/test_helpers/checkout/sessions/${session.id}/complete`,
    { email: 'payer@example.com' }
  );
  return completed as unknown as Stripe.Checkout.Session;
}

/**
 * A payment that has succeeded. The two sides take one in different ways,
 * and a test of what follows a payment does not care which: Stripe is paid
 * with its test card, and the API through a Checkout Session that its test
 * mode completes. What comes back is the payment intent, read from the side
 * it is on.
 */
export async function Pay(
  stripe: Stripe,
  payment: {
    amount: number;
    customer?: string;
    capture?: 'manual';
    /** The connected account the payment is for, and what the platform keeps. */
    destination?: { account: string; fee: number };
  }
): Promise<Stripe.PaymentIntent> {
  const forAccount = payment.destination && {
    application_fee_amount: payment.destination.fee,
    transfer_data: { destination: payment.destination.account },
  };
  if (AGAINST_STRIPE) {
    return Unrecorded(() =>
      stripe.paymentIntents.create({
        amount: payment.amount,
        currency: CURRENCY,
        customer: payment.customer,
        capture_method: payment.capture,
        ...forAccount,
        payment_method: 'pm_card_visa',
        // Keeps the card from needing a page to return to.
        automatic_payment_methods: { enabled: true, allow_redirects: 'never' },
        confirm: true,
      })
    );
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer: payment.customer,
    payment_intent_data: (payment.capture || forAccount) && {
      capture_method: payment.capture,
      ...forAccount,
    },
    line_items: [
      {
        price_data: {
          currency: CURRENCY,
          unit_amount: payment.amount,
          product_data: { name: 'Payment' },
        },
        quantity: 1,
      },
    ],
    success_url: PAID_URL,
  });
  const completed = await CompleteCheckout(stripe, session);
  return stripe.paymentIntents.retrieve(completed.payment_intent as string);
}

/**
 * Refunds a payment, with the money on its way back. Stripe sends it when the
 * refund is created. On the API a refund waits for the platform to sign its
 * transaction, which its test mode takes unsigned.
 */
export async function Refund(
  stripe: Stripe,
  params: Stripe.RefundCreateParams
): Promise<Stripe.Refund> {
  const refund = await stripe.refunds.create(params);
  if (AGAINST_STRIPE) {
    return refund;
  }
  const refunds = [refund.id];
  const built = await stripe.rawRequest('POST', '/v1/refunds/build', {
    refunds,
  });
  await stripe.rawRequest('POST', '/v1/refunds/broadcast', {
    refunds,
    signed_transaction: (built as unknown as { unsigned_transaction: string })
      .unsigned_transaction,
  });
  return stripe.refunds.retrieve(refund.id);
}

/**
 * Gives the platform a balance it can spend at once, of at least `amount`.
 * Stripe takes it from a test card whose funds do not wait to be available,
 * and keeps a fee, so the card is charged twice the amount. The API's test
 * mode adds it to the balance.
 */
export async function Fund(stripe: Stripe, amount: number): Promise<void> {
  if (AGAINST_STRIPE) {
    await Unrecorded(() =>
      stripe.paymentIntents.create({
        amount: amount * 2,
        currency: CURRENCY,
        payment_method: 'pm_card_bypassPending',
        automatic_payment_methods: { enabled: true, allow_redirects: 'never' },
        confirm: true,
      })
    );
    return;
  }
  await stripe.rawRequest('POST', '/v1/test_helpers/treasury/topups', {
    amount,
  });
}

/**
 * A connected account as it is before its owner has been onboarded. The two
 * sides name the kinds of account differently, and Stripe's test mode makes
 * a new platform only the kind whose details Stripe collects itself.
 */
export async function ConnectedAccount(
  stripe: Stripe
): Promise<Stripe.Account> {
  const owner = { country: 'US', email: 'tomas.reyes@example.com' };
  if (AGAINST_STRIPE) {
    return Unrecorded(() =>
      stripe.accounts.create({
        ...owner,
        controller: {
          losses: { payments: 'stripe' },
          fees: { payer: 'account' },
          requirement_collection: 'stripe',
          stripe_dashboard: { type: 'full' },
        },
      })
    );
  }
  return stripe.accounts.create({ ...owner, type: 'express' });
}

/**
 * Has a connected account spend a little of its balance, which then no longer
 * covers what the platform sent it. On Stripe the account takes a payment and
 * refunds it, and is out the fee. On the API it pays the platform.
 */
export async function SpendFrom(
  stripe: Stripe,
  account: string
): Promise<void> {
  const asAccount = { stripeAccount: account };
  if (AGAINST_STRIPE) {
    await Unrecorded(async () => {
      const paid = await stripe.paymentIntents.create(
        {
          amount: 100,
          currency: CURRENCY,
          payment_method: 'pm_card_bypassPending',
          automatic_payment_methods: {
            enabled: true,
            allow_redirects: 'never',
          },
          confirm: true,
        },
        asAccount
      );
      await stripe.refunds.create({ payment_intent: paid.id }, asAccount);
    });
    return;
  }
  const platform = await stripe.balance.retrieve();
  await stripe.transfers.create(
    {
      amount: 1,
      currency: CURRENCY,
      destination: (platform as unknown as { account: string }).account,
    },
    asAccount
  );
}

/**
 * A subscription of a customer who can pay for it, whose first payment has
 * been taken. Stripe charges a test card kept for the customer, and the API
 * collects under what the customer authorises in a Checkout Session.
 */
export async function Subscribe(
  stripe: Stripe,
  subscription: { customer: string; price: string }
): Promise<Stripe.Subscription> {
  const { customer, price } = subscription;
  if (AGAINST_STRIPE) {
    return Unrecorded(async () => {
      const card = await stripe.paymentMethods.attach('pm_card_visa', {
        customer,
      });
      return stripe.subscriptions.create({
        customer,
        items: [{ price }],
        default_payment_method: card.id,
      });
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer,
    line_items: [{ price, quantity: 1 }],
    success_url: PAID_URL,
  });
  const completed = await CompleteCheckout(stripe, session);
  return stripe.subscriptions.retrieve(completed.subscription as string);
}

/**
 * Uses a coupon or a promotion code once. Stripe counts it as redeemed by a
 * subscription that starts with it, and the API by a Checkout Session that a
 * buyer completes.
 */
export async function Redeem(
  stripe: Stripe,
  discount: { coupon: string } | { promotion_code: string }
): Promise<void> {
  if (AGAINST_STRIPE) {
    await Unrecorded(async () => {
      const customer = await stripe.customers.create({ name: 'Ines Varga' });
      const product = await stripe.products.create({ name: 'Membership' });
      await stripe.subscriptions.create({
        customer: customer.id,
        items: [
          {
            price_data: {
              currency: CURRENCY,
              unit_amount: 2000,
              product: product.id,
              recurring: { interval: 'month' },
            },
          },
        ],
        // Keeps the subscription from needing a card.
        trial_period_days: 7,
        discounts: [discount],
      });
    });
    return;
  }
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: CURRENCY,
          unit_amount: 2000,
          product_data: { name: 'Membership' },
        },
        quantity: 1,
      },
    ],
    discounts: [discount],
    success_url: PAID_URL,
  });
  await CompleteCheckout(stripe, session);
}

/**
 * A test of something the API does not do yet. Against Stripe it has to
 * pass, which shows the test is right. Against the API it has to fail: when
 * it passes, the gap is closed, and the test becomes an ordinary one.
 */
export function Gap(name: string, test: jest.ProvidesCallback): void {
  if (AGAINST_STRIPE) {
    it(name, test);
  } else {
    it.failing(`${name} (a known gap)`, test);
  }
}
