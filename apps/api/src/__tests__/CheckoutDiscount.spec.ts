import type { CheckoutSession, PromotionCode } from '@zoneless/shared-types';
import {
  CheckoutDiscountModule,
  DiscountedTerms,
  SessionDiscount,
} from '../modules/CheckoutDiscount';
import { CouponModule, CouponRecord } from '../modules/Coupon';
import type { CustomerModule } from '../modules/Customer';
import { Database } from '../modules/Database';
import type { EventService } from '../modules/EventService';
import type { ProductModule } from '../modules/Product';
import {
  PromotionCodeModule,
  PromotionCodeRecord,
} from '../modules/PromotionCode';
import { CreateMockDatabase, GetFixedTimestamp, ResetIdCounter } from './Setup';

const PLATFORM = 'acct_z_platform';
const NOW = GetFixedTimestamp();

const Coupon = (params: Partial<CouponRecord> = {}): CouponRecord => ({
  id: 'coupon_z_1',
  coupon_id: 'QUARTER',
  live_id: 'QUARTER',
  object: 'coupon',
  amount_off: null,
  created: NOW,
  currency: null,
  duration: 'once',
  duration_in_months: null,
  livemode: false,
  max_redemptions: null,
  metadata: {},
  name: null,
  percent_off: 25,
  redeem_by: null,
  times_redeemed: 0,
  platform_account: PLATFORM,
  ...params,
});

const Code = (
  params: Partial<PromotionCodeRecord> = {}
): PromotionCodeRecord => ({
  id: 'promo_z_1',
  object: 'promotion_code',
  active: true,
  code: 'QUARTEROFF',
  code_key: 'quarteroff',
  coupon_ref: 'coupon_z_1',
  created: NOW,
  customer: null,
  customer_account: null,
  expires_at: null,
  livemode: false,
  max_redemptions: null,
  metadata: {},
  promotion: { type: 'coupon', coupon: 'QUARTER' },
  restrictions: {
    first_time_transaction: false,
    minimum_amount: null,
    minimum_amount_currency: null,
  },
  times_redeemed: 0,
  platform_account: PLATFORM,
  ...params,
});

const Session = (amounts = [3000, 1000]): CheckoutSession =>
  ({
    id: 'cs_z_1',
    object: 'checkout.session',
    mode: 'payment',
    status: 'open',
    allow_promotion_codes: true,
    amount_subtotal: 4000,
    amount_total: 4000,
    currency: 'usdc',
    customer: null,
    discounts: null,
    platform_account: PLATFORM,
    line_items: {
      object: 'list',
      data: amounts.map((amount, index) => ({
        id: `li_z_${index + 1}`,
        amount_discount: 0,
        amount_subtotal: amount,
        amount_total: amount,
        discounts: null,
        price: { product: `prod_z_${index + 1}` },
      })),
    },
    total_details: { amount_discount: 0, amount_tax: 0, breakdown: null },
  } as unknown as CheckoutSession);

describe('CheckoutDiscountModule', () => {
  let db: jest.Mocked<Database>;
  let events: { Emit: jest.Mock };
  let module: CheckoutDiscountModule;
  /** What is stored, by collection and ID. */
  let stored: Record<string, Record<string, unknown>>;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    stored = { Coupons: {}, PromotionCodes: {}, CheckoutSessions: {} };
    db = CreateMockDatabase();
    db.Get.mockImplementation(
      async (collection, id) => (stored[collection]?.[id] ?? null) as never
    );
    db.Insert.mockImplementation(async (collection, id, data) => {
      (stored[collection] ??= {})[id] = data;
      return true;
    });
    db.Set.mockImplementation(async (collection, id, data) => {
      (stored[collection] ??= {})[id] = data;
    });
    db.Find.mockImplementation(
      async (collection, key, value) =>
        Object.values(stored[collection] ?? {}).filter(
          (each) => (each as Record<string, unknown>)[key] === value
        ) as never
    );
    db.FindOneAndUpdateByFilter.mockImplementation(
      async (collection, filter, update) => {
        const before = stored[collection]?.[filter.id as string] as Record<
          string,
          unknown
        >;
        if (!before) return null as never;
        const { $set, $inc } = update as {
          $set?: Record<string, unknown>;
          $inc?: Record<string, number>;
        };
        const after = { ...before, ...$set };
        for (const [key, by] of Object.entries($inc ?? {})) {
          after[key] = ((after[key] as number) ?? 0) + by;
        }
        stored[collection][filter.id as string] = after;
        return after as never;
      }
    );

    events = { Emit: jest.fn() };
    const eventService = events as unknown as EventService;
    const coupons = new CouponModule(db, eventService, {} as ProductModule);
    module = new CheckoutDiscountModule(
      db,
      coupons,
      new PromotionCodeModule(db, eventService, coupons, {} as CustomerModule)
    );
  });

  /** A session that has the discount of a code, or of a coupon alone. */
  async function Discounted(
    coupon: CouponRecord,
    code: PromotionCodeRecord | null = Code()
  ): Promise<CheckoutSession> {
    stored.Coupons[coupon.id] = coupon;
    if (code) stored.PromotionCodes[code.id] = code;
    // What a module gives a session comes from `FromCode`, which reads the codes.
    db.Query.mockResolvedValueOnce((code ? [code] : []) as never);
    const given = await module.FromCode(Session(), 'QUARTEROFF');
    const session = {
      ...Session(),
      ...DiscountedTerms(Session(), given),
    } as CheckoutSession;
    stored.CheckoutSessions[session.id] = session;
    return session;
  }

  const Redeemed = () =>
    (stored.Coupons['coupon_z_1'] as CouponRecord).times_redeemed;

  describe('DiscountedTerms', () => {
    const Given = (coupon: CouponRecord): SessionDiscount => ({
      coupon,
      code: null,
      discount: { id: 'di_z_1' } as SessionDiscount['discount'],
    });

    it('takes a discount off the line items its coupon is for', () => {
      const terms = DiscountedTerms(
        Session(),
        Given(Coupon({ applies_to: { products: ['prod_z_2'] } }))
      );
      expect(terms).toMatchObject({
        amount_subtotal: 4000,
        amount_total: 3750,
        total_details: { amount_discount: 250 },
        line_items: {
          data: [
            { amount_discount: 0, amount_total: 3000 },
            { amount_discount: 250, amount_total: 750 },
          ],
        },
      });
    });

    it('is what it was before once the discount is taken away', () => {
      const session = Session();
      const discounted = DiscountedTerms(session, Given(Coupon()));
      expect(discounted.amount_total).toBe(3000);
      expect(DiscountedTerms(discounted, null)).toMatchObject({
        amount_total: 4000,
        discounts: null,
        total_details: { amount_discount: 0, breakdown: null },
        line_items: session.line_items,
      });
    });
  });

  describe('Settle', () => {
    it('redeems the coupon and the code of a quoted price once', async () => {
      const session = await Discounted(Coupon());
      await module.Quote(session);

      const paid = { amount: 3000, at: NOW };
      expect(await module.Settle(session, paid)).toMatchObject({
        amount_total: 3000,
      });
      await module.Settle(session, paid);

      expect(Redeemed()).toBe(1);
      expect(
        (stored.PromotionCodes['promo_z_1'] as PromotionCode).times_redeemed
      ).toBe(1);
      expect(events.Emit).not.toHaveBeenCalled();
    });

    it('tells of a redemption when it is the last', async () => {
      const session = await Discounted(Coupon({ max_redemptions: 1 }));
      await module.Quote(session);
      await module.Settle(session, { amount: 3000, at: NOW });

      expect(events.Emit).toHaveBeenCalledWith(
        'coupon.updated',
        PLATFORM,
        expect.objectContaining({ valid: false, times_redeemed: 1 }),
        { previousAttributes: { valid: true, times_redeemed: 0 } }
      );
      expect(events.Emit).toHaveBeenCalledWith(
        'promotion_code.updated',
        PLATFORM,
        expect.objectContaining({ active: false, times_redeemed: 1 }),
        { previousAttributes: { active: true, times_redeemed: 0 } }
      );
    });

    it('honours a price that was quoted before the coupon was used up', async () => {
      const session = await Discounted(Coupon({ max_redemptions: 1 }));
      await module.Quote(session);
      Object.assign(stored.Coupons['coupon_z_1'] as CouponRecord, {
        times_redeemed: 1,
      });

      expect(
        await module.Settle(session, { amount: 3000, at: NOW })
      ).toMatchObject({ amount_total: 3000 });
    });

    it('refuses a price whose time has passed when the coupon is used up', async () => {
      const session = await Discounted(
        Coupon({ max_redemptions: 1, times_redeemed: 0 })
      );
      await module.Quote(session);
      Object.assign(stored.Coupons['coupon_z_1'] as CouponRecord, {
        times_redeemed: 1,
      });

      await expect(
        module.Settle(session, { amount: 3000, at: NOW + 301 })
      ).rejects.toThrow(/as many times as it can be/);
    });

    it('refuses less than the price, when that was not quoted', async () => {
      const session = Session();
      stored.CheckoutSessions[session.id] = session;
      await expect(
        module.Settle(session, { amount: 3999, at: NOW })
      ).rejects.toThrow(/has changed since it was paid/);
    });
  });
});
