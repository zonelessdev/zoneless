/**
 * @fileOverview Methods for the discount of a Checkout Session that takes a
 * one-time payment: whether a coupon or a promotion code can be used on it,
 * what it takes off, and how often it has been used
 *
 *
 * @module CheckoutDiscount
 */

import type { ClientSession } from 'mongoose';
import {
  Charge,
  CheckoutSession,
  CheckoutSessionLineItem,
  CustomerDiscount,
  Invoice,
  QueryOperators,
} from '@zoneless/shared-types';
import type { CreateCheckoutSessionInput } from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ShareDiscount } from '../utils/Discount';
import { ERRORS } from '../utils/Errors';
import { GenerateId } from '../utils/IdGenerator';
import { ParameterName } from '../utils/ParameterName';
import { Now } from '../utils/Timestamp';
import type { QuotedAmount } from './chains/Solana';
import { CouponModule, CouponRecord, IsRedeemable } from './Coupon';
import { Database, SETTLED } from './Database';
import {
  IsExpired,
  IsUsedUp,
  PromotionCodeModule,
  PromotionCodeRecord,
} from './PromotionCode';
import { ExpandableId } from './Util';

const SESSIONS = 'CheckoutSessions';
const QUOTES = 'CheckoutQuotes';

/**
 * How long a price stands for a buyer who was given a transaction to sign.
 * The network refuses the transaction after a minute or two, so that a
 * payment that arrives was sent while the price stood.
 */
const QUOTE_SECONDS = 5 * 60;

/** A discount, with the coupon and the promotion code it was given with. */
export interface SessionDiscount {
  discount: CustomerDiscount;
  coupon: CouponRecord;
  code: PromotionCodeRecord | null;
}

/** What a buyer pays, and what for: the fields a discount changes. */
type Terms = Pick<
  CheckoutSession,
  | 'amount_subtotal'
  | 'amount_total'
  | 'discounts'
  | 'line_items'
  | 'total_details'
>;

/** What a discount is used on. */
interface Order {
  platformAccountId: string;
  customer: string | null;
  currency: string | null;
  lineItems: CheckoutSessionLineItem[];
}

/**
 * The price a buyer was given a transaction for. The price of the session can
 * change while the buyer signs, and the limit of a coupon can be reached by
 * somebody else. The quote keeps both as they were: it holds one redemption,
 * and a payment of its total is taken on its terms.
 */
interface Quote extends Terms {
  id: string;
  session: string;
  coupon_ref: string | null;
  promotion_code: string | null;
  created: number;
  expires_at: number;
}

/** Why a discount cannot be used, as the API says it and as a buyer is told. */
interface Refusal {
  message: string;
  code?: string;
  buyer?: string;
}

const CANNOT_BE_USED = 'This code is not valid.';
export const BEING_PAID = 'This order is being paid.';

function TermsOf(session: CheckoutSession): Terms {
  const {
    amount_subtotal,
    amount_total,
    discounts,
    line_items,
    total_details,
  } = session;
  return {
    amount_subtotal,
    amount_total,
    discounts,
    line_items,
    total_details,
  };
}

function GivenDiscount({ total_details }: Terms): CustomerDiscount | undefined {
  return total_details?.breakdown?.discounts[0]?.discount;
}

/** Whether a session has a discount, or its buyer can give it one. */
export function TakesDiscount(session: CheckoutSession): boolean {
  return (
    session.mode === 'payment' &&
    (session.allow_promotion_codes === true ||
      GivenDiscount(session) !== undefined)
  );
}

/** Whether there is nothing to pay for a session that takes a one-time payment. */
export function IsFree(session: CheckoutSession): boolean {
  return session.mode === 'payment' && session.amount_total === 0;
}

/**
 * Whether the price of a session is quoted to its buyer. The price of any
 * other is what the platform has made it.
 */
function IsQuoted(session: CheckoutSession): boolean {
  return TakesDiscount(session) || IsFree(session);
}

/** The line items a coupon takes something off. */
function Eligible(
  lineItems: CheckoutSessionLineItem[],
  { applies_to }: CouponRecord
): CheckoutSessionLineItem[] {
  return applies_to
    ? lineItems.filter(({ price }) =>
        applies_to.products.includes(ExpandableId(price?.product) ?? '')
      )
    : lineItems;
}

const Subtotal = (lineItems: CheckoutSessionLineItem[]): number =>
  lineItems.reduce((sum, item) => sum + item.amount_subtotal, 0);

/** Each line item with what a discount takes off it, or with nothing taken off. */
function DiscountedItems(
  lineItems: CheckoutSessionLineItem[],
  given: SessionDiscount | null
): CheckoutSessionLineItem[] {
  const eligible = given ? Eligible(lineItems, given.coupon) : [];
  const shares = given
    ? ShareDiscount(
        eligible.map((item) => item.amount_subtotal),
        given.coupon
      )
    : [];
  return lineItems.map((item) => {
    const amount = shares[eligible.indexOf(item)] ?? 0;
    return {
      ...item,
      amount_discount: amount,
      amount_total: item.amount_subtotal - amount,
      discounts: given ? [{ amount, discount: given.discount }] : null,
    };
  });
}

/** The terms of a session with these line items and this discount, or none. */
export function DiscountedTerms(
  terms: Terms,
  given: SessionDiscount | null
): Terms {
  const lineItems = DiscountedItems(terms.line_items?.data ?? [], given);
  const subtotal = Subtotal(lineItems);
  const discount = lineItems.reduce(
    (sum, item) => sum + item.amount_discount,
    0
  );
  return {
    amount_subtotal: subtotal,
    amount_total: subtotal - discount,
    discounts: given
      ? [
          {
            coupon: given.code ? null : given.coupon.coupon_id,
            promotion_code: given.code?.id ?? null,
          },
        ]
      : null,
    line_items: terms.line_items && { ...terms.line_items, data: lineItems },
    total_details: terms.total_details && {
      ...terms.total_details,
      amount_discount: discount,
      breakdown: given
        ? {
            discounts: [{ amount: discount, discount: given.discount }],
            taxes: [],
          }
        : null,
    },
  };
}

export class CheckoutDiscountModule {
  constructor(
    private readonly db: Database,
    private readonly couponModule: CouponModule,
    private readonly promotionCodeModule: PromotionCodeModule
  ) {}

  /**
   * The discount a Checkout Session is created with. One it cannot have is
   * refused, with the code Stripe has for the reason.
   */
  async FromRequest(
    given: CreateCheckoutSessionInput['discounts'],
    order: Order
  ): Promise<SessionDiscount | null> {
    const { coupon: couponId, promotion_code: codeId } = given?.[0] ?? {};
    const field = codeId ? 'promotion_code' : 'coupon';
    if (!couponId && !codeId) {
      return null;
    }

    const code = codeId
      ? await this.promotionCodeModule.GetOwnedPromotionCode(
          codeId,
          order.platformAccountId
        )
      : null;
    const coupon = code
      ? await this.CouponOf(code)
      : await this.couponModule.GetOwnedCoupon(
          couponId as string,
          order.platformAccountId
        );
    const refusal = await this.WhyRefused(coupon, code, order);
    if (refusal) {
      const isOfCoupon = refusal.code === 'coupon_expired' && code;
      throw AppError.OfParameter(
        ParameterName([
          'discounts',
          0,
          field,
          ...(isOfCoupon ? ['coupon'] : []),
        ]),
        ERRORS.INVALID_REQUEST,
        refusal.message,
        refusal.code
      );
    }
    return this.Give(coupon, code);
  }

  /**
   * The discount a buyer gives a session with the code they enter. What
   * cannot be told from a code that does not exist is refused as one: a
   * buyer is not told of a code that is off, or that is another customer's.
   */
  async FromCode(
    session: CheckoutSession,
    text: string
  ): Promise<SessionDiscount> {
    const order = this.OrderOf(session);
    const code = await this.promotionCodeModule.FindActive(
      order.platformAccountId,
      text,
      order.customer
    );
    if (!code) {
      throw this.RefuseCode(CANNOT_BE_USED);
    }
    const coupon = await this.CouponOf(code);
    const refusal = await this.WhyRefused(coupon, code, order);
    if (refusal) {
      throw this.RefuseCode(refusal.buyer ?? CANNOT_BE_USED);
    }
    return this.Give(coupon, code);
  }

  /** The error of a code that a buyer entered and cannot use. */
  RefuseCode(message: string): AppError {
    return AppError.OfParameter('code', ERRORS.INVALID_REQUEST, message);
  }

  /**
   * The discount a session has. Its coupon can have been deleted since, or
   * have expired: the session was given the discount while it could be, and
   * keeps it.
   */
  async Of(terms: Terms): Promise<SessionDiscount | null> {
    const discount = GivenDiscount(terms);
    if (!discount) {
      return null;
    }
    const given = await this.db.Get<{ coupon_ref: string }>(
      'Discounts',
      discount.id
    );
    const coupon =
      given && (await this.couponModule.GetStored(given.coupon_ref));
    if (!coupon) {
      throw new Error(`The coupon of the discount ${discount.id} is missing`);
    }
    const codeId = discount.promotion_code;
    return {
      discount,
      coupon,
      code: codeId ? await this.promotionCodeModule.GetStored(codeId) : null,
    };
  }

  /**
   * The terms of a session whose line items have changed. A discount the
   * platform gave it that no longer fits is refused. One a buyer gave it is
   * taken away, so that a buyer cannot keep the platform from the change.
   */
  async AfterChange(
    session: CheckoutSession,
    lineItems: CheckoutSessionLineItem[]
  ): Promise<Terms> {
    const changed = {
      ...session,
      line_items: session.line_items && {
        ...session.line_items,
        data: lineItems,
      },
    };
    const given = await this.Of(session);
    const refusal =
      given && this.WhyUnfit(given.coupon, given.code, this.OrderOf(changed));
    if (!refusal) {
      return DiscountedTerms(TermsOf(changed), given);
    }
    if (!session.allow_promotion_codes) {
      throw AppError.OfParameter(
        'line_items',
        ERRORS.INVALID_REQUEST,
        refusal.message,
        refusal.code
      );
    }
    return DiscountedTerms(TermsOf(changed), null);
  }

  /** Changes the terms of a session that nobody has paid yet. */
  async Change(
    sessionId: string,
    given: SessionDiscount | null
  ): Promise<void> {
    await this.db.RunTransaction(async (mongoSession) => {
      const session = await this.Read(sessionId, mongoSession);
      if (await this.IsSettled(sessionId, mongoSession)) {
        throw this.RefuseCode(BEING_PAID);
      }
      await this.Write(
        sessionId,
        DiscountedTerms(TermsOf(session), given),
        mongoSession
      );
    });
  }

  /**
   * Quotes a session's price to a buyer who is about to sign for it, and
   * holds a redemption of its discount. A discount with none left is refused
   * here, before the buyer has paid.
   */
  async Quote(session: CheckoutSession): Promise<void> {
    if (!IsQuoted(session)) {
      return;
    }
    const given = await this.Of(session);
    const quote: Quote = {
      id: GenerateId('quote_z'),
      session: session.id,
      coupon_ref: given?.coupon.id ?? null,
      promotion_code: given?.code?.id ?? null,
      created: Now(),
      expires_at: Now() + QUOTE_SECONDS,
      ...TermsOf(session),
    };
    await this.db.RunTransaction(async (mongoSession) => {
      if (given) {
        await this.HoldAvailable(session, given, mongoSession);
      }
      await this.db.Set<Quote>(QUOTES, quote.id, quote, mongoSession);
    });
  }

  /** The prices that have been quoted for a session to be paid, the latest last. */
  async QuotedAmounts(session: CheckoutSession): Promise<QuotedAmount[]> {
    if (!IsQuoted(session)) {
      return [];
    }
    const quotes = await this.QuotesOf(session.id);
    return quotes.flatMap(({ amount_total, expires_at }) =>
      amount_total
        ? [{ amountInCents: amount_total, expiresAt: expires_at }]
        : []
    );
  }

  /** Forgets the prices quoted for a session, whose line items have changed. */
  async Withdraw(sessionId: string): Promise<void> {
    for (const { id } of await this.QuotesOf(sessionId)) {
      await this.db.Delete(QUOTES, id);
    }
  }

  /**
   * Fixes what a session was paid for, and redeems its discount. A payment of
   * a price that was quoted has the terms it was quoted with, whatever the
   * session has come to since. It is done once for a session: after it the
   * terms no longer change, and a request that is made again finds it done.
   */
  async Settle(
    session: CheckoutSession,
    paid: { amount: number; at: number }
  ): Promise<CheckoutSession> {
    if (!IsQuoted(session)) {
      return session;
    }
    return this.db.RunTransaction(async (mongoSession) => {
      const current = await this.Read(session.id, mongoSession);
      if (await this.IsSettled(session.id, mongoSession)) {
        return current;
      }

      const quotes = await this.QuotesOf(session.id);
      const quoted = quotes.filter(
        (quote) =>
          quote.amount_total === paid.amount && quote.expires_at >= paid.at
      );
      const quote =
        quoted.find(
          (each) => GivenDiscount(each)?.id === GivenDiscount(current)?.id
        ) ?? quoted.at(-1);
      if (!quote && paid.amount === 0) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          'Prepare this Checkout Session before you confirm it'
        );
      }
      if (!quote && paid.amount < (current.amount_total ?? 0)) {
        throw AppError.From(
          ERRORS.INVALID_REQUEST,
          'The price of this Checkout Session has changed since it was paid'
        );
      }

      const terms = TermsOf(quote ? { ...current, ...quote } : current);
      const given = await this.Of(terms);
      if (given) {
        await this.Redeem(current, given, quote !== undefined, mongoSession);
      }
      await this.db.Insert(
        SETTLED,
        this.SettledKey(session.id),
        {
          object: 'settled_transaction',
          settles: session.id,
          created: Now(),
        },
        mongoSession
      );
      const settled = await this.Write(session.id, terms, mongoSession);
      this.db.AfterCommit(mongoSession, () => this.Withdraw(session.id));
      return settled;
    });
  }

  /**
   * Counts a redemption of a coupon, and of the code it was given with. One
   * that was held is counted whatever has happened since; the others only
   * while there is one left.
   */
  private async Redeem(
    session: CheckoutSession,
    given: SessionDiscount,
    isHeld: boolean,
    mongoSession: ClientSession
  ): Promise<void> {
    const { coupon, code } = isHeld
      ? await this.Hold(given, mongoSession)
      : await this.HoldAvailable(session, given, mongoSession);

    const redeemed = { ...coupon, times_redeemed: coupon.times_redeemed + 1 };
    await this.db.FindOneAndUpdateByFilter(
      'Coupons',
      { id: coupon.id },
      { $inc: { times_redeemed: 1 } },
      mongoSession
    );
    // As on Stripe, a redemption is told of when it is the last there is.
    const isLast = IsRedeemable(coupon) && !IsRedeemable(redeemed);
    if (isLast) {
      this.db.AfterCommit(mongoSession, async () => {
        await this.couponModule.TurnOffCodes(coupon.id);
        await this.couponModule.Changed(coupon, redeemed);
      });
    }

    if (code) {
      const used = { ...code, times_redeemed: code.times_redeemed + 1 };
      used.active = code.active && !isLast && !IsUsedUp(used);
      await this.db.FindOneAndUpdateByFilter(
        'PromotionCodes',
        { id: code.id },
        { $inc: { times_redeemed: 1 }, $set: { active: used.active } },
        mongoSession
      );
      if (code.active !== used.active) {
        this.db.AfterCommit(mongoSession, async () => {
          await this.promotionCodeModule.Changed(code, used);
        });
      }
    }
  }

  /** The coupon and the code of a discount as they are, kept so until the transaction ends. */
  private async Hold(
    given: SessionDiscount,
    mongoSession: ClientSession
  ): Promise<Omit<SessionDiscount, 'discount'>> {
    const coupon = await this.couponModule.Hold(given.coupon.id, mongoSession);
    return {
      coupon,
      // Only a transaction that holds the coupon changes a count of its codes.
      code: given.code
        ? await this.promotionCodeModule.GetStored(given.code.id)
        : null,
    };
  }

  /**
   * Holds a discount that has a redemption left, beside those that other
   * buyers are paying with now.
   */
  private async HoldAvailable(
    session: CheckoutSession,
    given: SessionDiscount,
    mongoSession: ClientSession
  ): Promise<Omit<SessionDiscount, 'discount'>> {
    const held = await this.Hold(given, mongoSession);
    const { coupon, code } = held;
    if (
      coupon.max_redemptions === null &&
      (code?.max_redemptions ?? null) === null
    ) {
      return held;
    }

    const others = await this.db.Query<Quote>({
      collection: QUOTES,
      method: 'READ',
      parameters: [
        { key: 'coupon_ref', operator: QueryOperators['=='], value: coupon.id },
        { key: 'expires_at', operator: QueryOperators['>'], value: Now() },
        { key: 'session', operator: QueryOperators['!='], value: session.id },
      ],
    });
    const Buyers = (with_: Quote[]) =>
      new Set(with_.map((quote) => quote.session)).size;
    const IsFull = (
      { max_redemptions, times_redeemed }: CouponRecord | PromotionCodeRecord,
      buyers: number
    ) => max_redemptions !== null && times_redeemed + buyers >= max_redemptions;

    if (
      IsFull(coupon, Buyers(others)) ||
      (code &&
        IsFull(
          code,
          Buyers(others.filter((quote) => quote.promotion_code === code.id))
        ))
    ) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        session.allow_promotion_codes
          ? 'This promotion code has been used as many times as it can be, or somebody is paying with the last one now. Remove it, or try again in a few minutes.'
          : 'This discount has been used as many times as it can be, or somebody is paying with the last one now. Try again in a few minutes.',
        'coupon_expired'
      );
    }
    return held;
  }

  /** Why a coupon, and a code for it, cannot be used on an order. */
  private async WhyRefused(
    coupon: CouponRecord,
    code: PromotionCodeRecord | null,
    order: Order
  ): Promise<Refusal | null> {
    if (code) {
      if (IsExpired(code) && IsRedeemable(coupon)) {
        return {
          message: 'This promotion code has expired.',
          code: 'promotion_code_expired',
        };
      }
      if (IsUsedUp(code)) {
        return {
          message: 'This promotion code has been used as often as it can be.',
          code: 'promotion_code_used_up',
        };
      }
    }
    if (coupon.live_id !== undefined && !IsRedeemable(coupon)) {
      return {
        message:
          'This coupon has expired, or has been redeemed as often as it can be.',
        code: 'coupon_expired',
      };
    }
    if (code && !code.active) {
      return {
        message: 'This promotion code is not active.',
        code: 'promotion_code_inactive',
      };
    }
    if (code?.customer && code.customer !== order.customer) {
      return {
        message: 'This promotion code is for another customer.',
        code: 'promotion_code_customer_mismatch',
      };
    }
    const unfit = this.WhyUnfit(coupon, code, order);
    if (unfit) {
      return unfit;
    }
    if (
      code?.restrictions.first_time_transaction &&
      order.customer &&
      (await this.HasPaid(order.customer))
    ) {
      return {
        message:
          'This promotion code is for a first order, and the customer has paid before.',
        code: 'promotion_code_customer_not_first_time',
        buyer: 'This code is for a first order.',
      };
    }
    return null;
  }

  /** Why what is ordered cannot have a discount, whatever the time and the customer. */
  private WhyUnfit(
    coupon: CouponRecord,
    code: PromotionCodeRecord | null,
    { currency, lineItems }: Order
  ): Refusal | null {
    if (coupon.currency && currency && coupon.currency !== currency) {
      return {
        message: `This coupon takes off an amount in ${coupon.currency}, and the Checkout Session is in ${currency}.`,
      };
    }
    const minimum = code?.restrictions.minimum_amount ?? null;
    if (minimum !== null && Subtotal(lineItems) < minimum) {
      return {
        message: `This promotion code is for orders of at least ${minimum}, in the smallest currency unit.`,
        code: 'promotion_code_amount_insufficient',
        buyer: `This code is for orders of at least ${(minimum / 100).toFixed(
          2
        )} USDC.`,
      };
    }
    if (Eligible(lineItems, coupon).length === 0) {
      return {
        message: 'This coupon is for none of the products in the line items.',
        code: 'coupon_applies_to_nothing',
        buyer: 'This code is not for anything in this order.',
      };
    }
    return null;
  }

  /** Whether a customer has paid, or been asked to: a first order is then past. */
  private async HasPaid(customer: string): Promise<boolean> {
    const charges = await this.db.Find<Charge>('Charges', 'customer', customer);
    if (charges.some(({ status }) => status === 'succeeded')) {
      return true;
    }
    const invoices = await this.db.Find<Invoice>(
      'Invoices',
      'customer',
      customer
    );
    return invoices.some(
      ({ status }) => status !== 'draft' && status !== 'void'
    );
  }

  private async CouponOf(code: PromotionCodeRecord): Promise<CouponRecord> {
    const coupon = await this.couponModule.GetStored(code.coupon_ref);
    if (!coupon) {
      throw new Error(`The coupon of the promotion code ${code.id} is missing`);
    }
    return coupon;
  }

  /** A new discount, and a note of the coupon it was given with. */
  private async Give(
    coupon: CouponRecord,
    code: PromotionCodeRecord | null
  ): Promise<SessionDiscount> {
    const discount: CustomerDiscount = {
      id: GenerateId('di_z'),
      object: 'discount',
      checkout_session: null,
      customer: null,
      customer_account: null,
      end: null,
      invoice: null,
      invoice_item: null,
      promotion_code: code?.id ?? null,
      source: { coupon: coupon.coupon_id, type: 'coupon' },
      start: Now(),
      subscription: null,
      subscription_item: null,
    };
    await this.db.Insert('Discounts', discount.id, { coupon_ref: coupon.id });
    return { discount, coupon, code };
  }

  private OrderOf(session: CheckoutSession): Order {
    return {
      platformAccountId: session.platform_account,
      customer: ExpandableId(session.customer),
      currency: session.currency,
      lineItems: session.line_items?.data ?? [],
    };
  }

  private async QuotesOf(sessionId: string): Promise<Quote[]> {
    const quotes = await this.db.Find<Quote>(QUOTES, 'session', sessionId);
    return quotes.sort((one, other) => one.created - other.created);
  }

  private SettledKey(sessionId: string): string {
    return `checkout:${sessionId}`;
  }

  private async IsSettled(
    sessionId: string,
    mongoSession: ClientSession
  ): Promise<boolean> {
    const settled = await this.db.Get(
      SETTLED,
      this.SettledKey(sessionId),
      mongoSession
    );
    return settled !== null;
  }

  private async Read(
    sessionId: string,
    mongoSession: ClientSession
  ): Promise<CheckoutSession> {
    const session = await this.db.Get<CheckoutSession>(
      SESSIONS,
      sessionId,
      mongoSession
    );
    if (!session) {
      throw AppError.From(ERRORS.CHECKOUT_SESSION_NOT_FOUND);
    }
    return session;
  }

  /** Writes the terms of a session that is open. */
  private async Write(
    sessionId: string,
    terms: Terms,
    mongoSession: ClientSession
  ): Promise<CheckoutSession> {
    const session = await this.db.FindOneAndUpdateByFilter<CheckoutSession>(
      SESSIONS,
      { id: sessionId, status: 'open' },
      { $set: terms },
      mongoSession
    );
    if (!session) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'This Checkout Session is no longer accepting payments'
      );
    }
    return session;
  }
}
