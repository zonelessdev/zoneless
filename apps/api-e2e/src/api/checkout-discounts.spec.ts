import { AxiosInstance } from 'axios';
import { CheckoutSession, Coupon, PromotionCode } from '@zoneless/shared-types';
import {
  CreateClient,
  CreatePayableAccount,
  CreatePlatform,
  GetAvailable,
  GetLedgerTotal,
  NewWalletAddress,
  Platform,
} from '../support/Api';
import { API_URL } from '../support/Config';

const SUBTOTAL = 4000;

/** A buyer on the hosted page, who has no API key. */
const buyer = CreateClient(`${API_URL}/v1/payment_pages`);

const refused = (message: RegExp | string, error = {}) => ({
  response: {
    status: 400,
    data: {
      error: {
        type: 'invalid_request_error',
        message: expect.stringMatching(message),
        ...error,
      },
    },
  },
});

/** The path of the page a session or a payment link is opened at. */
const Slug = ({ url }: { url: string | null }) =>
  new URL(url as string).pathname.split('/').pop() as string;

/** What the simulated wallet sends for a transaction it was given to sign. */
const Signature = (session: { id: string }, wallet: string) =>
  `sim_sig:${session.id}:${wallet}`;

const Item = (amount = SUBTOTAL) => ({
  price_data: {
    currency: 'usdc',
    unit_amount: amount,
    product_data: { name: 'Canvas Tote' },
  },
  quantity: 1,
});

async function Post<T>(
  api: AxiosInstance,
  path: string,
  body: Record<string, unknown> = {}
): Promise<T> {
  return (await api.post(path, body)).data;
}

const Open = ({ api }: Platform, params: Record<string, unknown> = {}) =>
  Post<CheckoutSession>(api, '/checkout/sessions', {
    mode: 'payment',
    line_items: [Item()],
    success_url: 'https://example.com/thanks',
    ...params,
  });

const Enter = (session: CheckoutSession, code: string | null) =>
  Post<CheckoutSession>(buyer, `/${Slug(session)}/promotion_code`, { code });

const Prepare = (session: CheckoutSession, payer_wallet?: string) =>
  Post<{
    amount_total: number;
    unsigned_transaction: string;
    payment_required?: boolean;
  }>(buyer, `/${Slug(session)}/prepare`, {
    ...(payer_wallet && { payer_wallet }),
    email: 'ada.fenwick@example.com',
  });

const Confirm = (session: CheckoutSession, wallet?: string) =>
  Post<CheckoutSession>(
    buyer,
    `/${Slug(session)}/confirm`,
    wallet ? { signature: Signature(session, wallet) } : {}
  );

async function Buy(session: CheckoutSession): Promise<CheckoutSession> {
  const wallet = NewWalletAddress();
  await Prepare(session, wallet);
  return Confirm(session, wallet);
}

const NewCoupon = ({ api }: Platform, params: Record<string, unknown>) =>
  Post<Coupon>(api, '/coupons', params);

const NewCode = (
  { api }: Platform,
  coupon: Coupon,
  code: string,
  params: Record<string, unknown> = {}
) =>
  Post<PromotionCode>(api, '/promotion_codes', {
    promotion: { type: 'coupon', coupon: coupon.id },
    code,
    ...params,
  });

async function Redeemed({ api }: Platform, coupon: Coupon): Promise<number> {
  return (await api.get<Coupon>(`/coupons/${coupon.id}`)).data.times_redeemed;
}

/** What was recorded of the payment of a session. */
async function PaymentOf({ api }: Platform, session: CheckoutSession) {
  const { data: paid } = await api.get(`/checkout/sessions/${session.id}`, {
    params: { expand: ['payment_intent.latest_charge'] },
  });
  return { ...paid.payment_intent, charge: paid.payment_intent.latest_charge };
}

async function ExpectBalance({ api }: Platform, amount: number) {
  expect(await GetAvailable(api)).toBe(amount);
  expect(await GetLedgerTotal(api)).toBe(amount);
}

describe('A payment of a discounted total', () => {
  const TOTAL = 3000;
  let platform: Platform;
  let coupon: Coupon;
  let session: CheckoutSession;

  beforeAll(async () => {
    platform = await CreatePlatform('Discounted Payment E2E');
    coupon = await NewCoupon(platform, { percent_off: 25 });
    session = await Open(platform, { discounts: [{ coupon: coupon.id }] });
    await Buy(session);
  });

  it('is of one amount in the payment intent, the charge and the balance', async () => {
    const paymentIntent = await PaymentOf(platform, session);

    expect(paymentIntent).toMatchObject({
      status: 'succeeded',
      amount: TOTAL,
      amount_received: TOTAL,
      charge: { amount: TOTAL, amount_captured: TOTAL },
    });
    await ExpectBalance(platform, TOTAL);
  });

  it('counts one redemption of its coupon', async () => {
    expect(await Redeemed(platform, coupon)).toBe(1);
  });

  it('gives back no more than was paid', async () => {
    const { api } = platform;
    const { charge } = await PaymentOf(platform, session);

    await expect(
      api.post('/refunds', { charge: charge.id, amount: TOTAL + 1 })
    ).rejects.toMatchObject({ response: { status: 400 } });
    const refund = await Post(api, '/refunds', { charge: charge.id });
    expect(refund).toMatchObject({ amount: TOTAL });
    await ExpectBalance(platform, 0);
  });
});

describe('A discounted payment that is passed on to a connected account', () => {
  let platform: Platform;
  let destination: string;
  let coupon: Coupon;

  beforeAll(async () => {
    platform = await CreatePlatform('Discounted Destination E2E');
    destination = await CreatePayableAccount(platform.api);
    coupon = await NewCoupon(platform, { percent_off: 75 });
  });

  const PassOn = (payment_intent_data: Record<string, unknown>) =>
    Open(platform, {
      discounts: [{ coupon: coupon.id }],
      payment_intent_data,
    });

  it('has a fee of no more than was paid', async () => {
    const session = await PassOn({
      application_fee_amount: 1500,
      transfer_data: { destination },
    });
    await Buy(session);

    const { charge } = await PaymentOf(platform, session);
    expect(charge).toMatchObject({
      amount: 1000,
      application_fee_amount: 1000,
    });
  });

  it('is refused when more is to be passed on than is left to pay', async () => {
    await expect(
      PassOn({ transfer_data: { destination, amount: 1001 } })
    ).rejects.toMatchObject(
      refused(/more than the total/, {
        param: 'payment_intent_data[transfer_data][amount]',
      })
    );
  });

  it('cannot be had with a code that leaves too little to pass on', async () => {
    await NewCode(platform, coupon, 'PASSON');
    const session = await Open(platform, {
      allow_promotion_codes: true,
      payment_intent_data: { transfer_data: { destination, amount: 2000 } },
    });

    await expect(Enter(session, 'PASSON')).rejects.toMatchObject(
      refused(/cannot be used on this order/)
    );
    const { data } = await platform.api.get(`/checkout/sessions/${session.id}`);
    expect(data).toMatchObject({ amount_total: SUBTOTAL, discounts: null });
  });
});

describe('A promotion code that a buyer enters', () => {
  let platform: Platform;
  let coupon: Coupon;
  let code: PromotionCode;

  beforeAll(async () => {
    platform = await CreatePlatform('Promotion Code E2E');
    coupon = await NewCoupon(platform, { percent_off: 10, name: 'Spring' });
    code = await NewCode(platform, coupon, 'SPRING10');
  });

  const OpenWithBox = (params: Record<string, unknown> = {}) =>
    Open(platform, { allow_promotion_codes: true, ...params });

  it('takes its amount off, in any case, and can be removed', async () => {
    const session = await OpenWithBox();

    expect(await Enter(session, ' spring10 ')).toMatchObject({
      amount_subtotal: 4000,
      amount_total: 3600,
      total_details: { amount_discount: 400 },
      applied_discount: { code: 'SPRING10', name: 'Spring', percent_off: 10 },
    });
    const { data: paymentIntent } = await platform.api.get(
      `/payment_intents/${session.payment_intent}`
    );
    expect(paymentIntent.amount).toBe(3600);

    expect(await Enter(session, null)).toMatchObject({
      amount_total: 4000,
      total_details: { amount_discount: 0 },
      discounts: null,
      applied_discount: null,
    });
  });

  it('is paid, and counted for the code and for its coupon', async () => {
    const before = await Redeemed(platform, coupon);
    const session = await OpenWithBox();
    await Enter(session, 'SPRING10');

    expect(await Buy(session)).toMatchObject({
      status: 'complete',
      payment_status: 'paid',
      amount_total: 3600,
    });
    expect(await PaymentOf(platform, session)).toMatchObject({
      amount: 3600,
      charge: { amount: 3600 },
    });
    expect(await Redeemed(platform, coupon)).toBe(before + 1);
    const { data } = await platform.api.get(`/promotion_codes/${code.id}`);
    expect(data.times_redeemed).toBe(before + 1);
  });

  it('is refused as one that does not exist when it is off, or another customer’s', async () => {
    const { data: customer } = await platform.api.post('/customers', {
      name: 'Yusuf Demir',
    });
    await NewCode(platform, coupon, 'OFFNOW', { active: false });
    await NewCode(platform, coupon, 'YUSUF', { customer: customer.id });
    const session = await OpenWithBox();

    for (const entered of ['NOSUCH', 'OFFNOW', 'YUSUF']) {
      await expect(Enter(session, entered)).rejects.toMatchObject(
        refused(/^This code is not valid\.$/)
      );
    }
    const theirs = await OpenWithBox({ customer: customer.id });
    expect(await Enter(theirs, 'YUSUF')).toMatchObject({ amount_total: 3600 });
  });

  it('is refused for a smaller order than it is for, and says so', async () => {
    await NewCode(platform, coupon, 'BIGORDER', {
      restrictions: { minimum_amount: 5000, minimum_amount_currency: 'usdc' },
    });
    await expect(Enter(await OpenWithBox(), 'BIGORDER')).rejects.toMatchObject(
      refused(/at least 50\.00 USDC/)
    );
  });

  it('is not taken by a session that does not ask for one', async () => {
    await expect(Enter(await Open(platform), 'SPRING10')).rejects.toMatchObject(
      refused(/does not take promotion codes/)
    );
  });

  it('is taken by the session of a payment link', async () => {
    const { data: link } = await platform.api.post('/payment_links', {
      line_items: [Item()],
      allow_promotion_codes: true,
    });
    const { data: opened } = await buyer.post(
      `/from_payment_link/${Slug(link)}`
    );

    expect(await Enter(opened, 'SPRING10')).toMatchObject({
      amount_total: 3600,
    });
    expect(await Buy(opened)).toMatchObject({
      status: 'complete',
      amount_total: 3600,
    });
  });

  it('stays, with what it takes off, when the platform changes the line items', async () => {
    const session = await OpenWithBox();
    await Enter(session, 'SPRING10');
    const { data: changed } = await platform.api.post(
      `/checkout/sessions/${session.id}`,
      { line_items: [Item(6000)] }
    );
    expect(changed).toMatchObject({
      amount_subtotal: 6000,
      amount_total: 5400,
    });
  });

  it('is taken away when the line items change to what it is not for', async () => {
    await NewCode(platform, coupon, 'FORTY', {
      restrictions: { minimum_amount: 4000, minimum_amount_currency: 'usdc' },
    });
    const session = await OpenWithBox();
    await Enter(session, 'FORTY');
    const { data: changed } = await platform.api.post(
      `/checkout/sessions/${session.id}`,
      { line_items: [Item(3999)] }
    );
    expect(changed).toMatchObject({ amount_total: 3999, discounts: null });
  });
});

describe('A price that changes while a buyer signs', () => {
  let platform: Platform;
  let coupon: Coupon;

  beforeAll(async () => {
    platform = await CreatePlatform('Changing Price E2E');
    coupon = await NewCoupon(platform, { amount_off: 1000, currency: 'usdc' });
    await NewCode(platform, coupon, 'TENOFF');
  });

  it('is taken as it was when the transaction was built', async () => {
    const wallet = NewWalletAddress();
    const session = await Open(platform, { allow_promotion_codes: true });
    await Enter(session, 'TENOFF');
    expect(await Prepare(session, wallet)).toMatchObject({
      amount_total: 3000,
    });
    // In another tab, the code is removed before the transaction arrives.
    await Enter(session, null);

    expect(await Confirm(session, wallet)).toMatchObject({
      status: 'complete',
      amount_total: 3000,
      total_details: { amount_discount: 1000 },
    });
    expect(await PaymentOf(platform, session)).toMatchObject({
      amount: 3000,
      amount_received: 3000,
      charge: { amount: 3000 },
    });
    await ExpectBalance(platform, 3000);
    expect(await Redeemed(platform, coupon)).toBe(1);
  });

  it('keeps a discount whose coupon is deleted', async () => {
    const deleted = await NewCoupon(platform, { percent_off: 50 });
    const session = await Open(platform, {
      discounts: [{ coupon: deleted.id }],
    });
    await platform.api.delete(`/coupons/${deleted.id}`);

    expect(await Buy(session)).toMatchObject({
      status: 'complete',
      amount_total: 2000,
    });
  });

  it('is not changed once it is paid', async () => {
    const session = await Open(platform, { allow_promotion_codes: true });
    await Buy(session);
    await expect(Enter(session, 'TENOFF')).rejects.toMatchObject({
      response: { status: 400 },
    });
  });
});

describe('The last redemption of a coupon', () => {
  let platform: Platform;

  beforeAll(async () => {
    platform = await CreatePlatform('Last Redemption E2E');
  });

  it('goes to the buyer who was given a transaction first', async () => {
    const coupon = await NewCoupon(platform, {
      percent_off: 50,
      max_redemptions: 1,
    });
    const params = { discounts: [{ coupon: coupon.id }] };
    const [first, second] = [
      await Open(platform, params),
      await Open(platform, params),
    ];
    const wallet = NewWalletAddress();
    await Prepare(first, wallet);

    // Refused before paying, and not after.
    await expect(Prepare(second, NewWalletAddress())).rejects.toMatchObject(
      refused(/as many times as it can be/)
    );
    expect(await Confirm(first, wallet)).toMatchObject({
      status: 'complete',
      amount_total: 2000,
    });
    expect(await Redeemed(platform, coupon)).toBe(1);
  });

  it('is had by one of five buyers who pay at the same moment', async () => {
    const coupon = await NewCoupon(platform, {
      percent_off: 50,
      max_redemptions: 1,
    });
    const sessions = await Promise.all(
      Array.from({ length: 5 }, () =>
        Open(platform, { discounts: [{ coupon: coupon.id }] })
      )
    );
    const before = await GetAvailable(platform.api);
    const bought = await Promise.allSettled(sessions.map(Buy));

    expect(bought.filter(({ status }) => status === 'fulfilled')).toHaveLength(
      1
    );
    expect(await Redeemed(platform, coupon)).toBe(1);
    expect(await GetAvailable(platform.api)).toBe(before + 2000);
  });
});

describe('An order that comes to nothing', () => {
  let platform: Platform;
  let coupon: Coupon;

  beforeAll(async () => {
    platform = await CreatePlatform('Free Order E2E');
    coupon = await NewCoupon(platform, { percent_off: 100 });
    await NewCode(platform, coupon, 'GIFT');
  });

  async function ExpectFree(session: CheckoutSession) {
    const prepared = await Prepare(session);
    expect(prepared).toMatchObject({
      amount_total: 0,
      payment_required: false,
      unsigned_transaction: '',
    });
    await Confirm(session);
    const { data } = await platform.api.get(`/checkout/sessions/${session.id}`);
    expect(data).toMatchObject({
      status: 'complete',
      payment_status: 'no_payment_required',
      payment_intent: null,
      amount_total: 0,
      customer: expect.any(String),
    });
  }

  it('is completed without a wallet, and puts nothing on the balance', async () => {
    await ExpectFree(
      await Open(platform, { discounts: [{ coupon: coupon.id }] })
    );
    const { data: charges } = await platform.api.get('/charges');
    expect(charges.data).toEqual([]);
    await ExpectBalance(platform, 0);
    expect(await Redeemed(platform, coupon)).toBe(1);
  });

  it('has the payment intent of its session canceled when a code made it free', async () => {
    const session = await Open(platform, { allow_promotion_codes: true });
    await Enter(session, 'GIFT');
    await ExpectFree(session);

    const { data: paymentIntent } = await platform.api.get(
      `/payment_intents/${session.payment_intent}`
    );
    expect(paymentIntent).toMatchObject({
      status: 'canceled',
      amount_received: 0,
    });
  });

  it('is not completed before the buyer has given their details', async () => {
    const session = await Open(platform, {
      discounts: [{ coupon: coupon.id }],
    });
    await expect(Confirm(session)).rejects.toMatchObject(
      refused(/Prepare this Checkout Session/)
    );
  });

  it('is completed by the test helper', async () => {
    const session = await Open(platform, {
      discounts: [{ coupon: coupon.id }],
      customer_email: 'ada.fenwick@example.com',
    });
    expect(
      await Post(
        platform.api,
        `/test_helpers/checkout/sessions/${session.id}/complete`
      )
    ).toMatchObject({ status: 'complete', amount_total: 0 });
  });
});

describe('Five promotion codes with one text, created at the same moment', () => {
  it('are one code', async () => {
    const platform = await CreatePlatform('Same Code E2E');
    const coupon = await NewCoupon(platform, { percent_off: 5 });
    const created = await Promise.allSettled(
      ['Once', 'ONCE', 'once', 'oncE', 'ONce'].map((code) =>
        NewCode(platform, coupon, code)
      )
    );
    expect(created.filter(({ status }) => status === 'fulfilled')).toHaveLength(
      1
    );
  });
});
