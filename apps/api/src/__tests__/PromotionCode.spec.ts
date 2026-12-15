import { CouponModule, CouponRecord } from '../modules/Coupon';
import { CustomerModule } from '../modules/Customer';
import { Database } from '../modules/Database';
import type { EventService } from '../modules/EventService';
import type { ProductModule } from '../modules/Product';
import {
  PromotionCodeModule,
  PromotionCodeRecord,
  ToPromotionCode,
} from '../modules/PromotionCode';
import { CreateMockDatabase, GetFixedTimestamp, ResetIdCounter } from './Setup';

const PLATFORM = 'acct_z_platform';
const NOW = GetFixedTimestamp();
const promotion = { type: 'coupon' as const, coupon: 'AUTUMN' };

const coupon = {
  id: 'coupon_z_1',
  coupon_id: 'AUTUMN',
  live_id: 'AUTUMN',
  max_redemptions: null,
  redeem_by: null,
  times_redeemed: 0,
  platform_account: PLATFORM,
} as CouponRecord;

describe('PromotionCodeModule', () => {
  let db: jest.Mocked<Database>;
  let events: { Emit: jest.Mock };
  let module: PromotionCodeModule;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    db = CreateMockDatabase();
    events = { Emit: jest.fn() };
    const eventService = events as unknown as EventService;
    module = new PromotionCodeModule(
      db,
      eventService,
      new CouponModule(db, eventService, {} as ProductModule),
      new CustomerModule(db, eventService)
    );
  });

  /** Has the next request find the coupon, and the codes with the same text. */
  function Seed(record: CouponRecord, codes: PromotionCodeRecord[] = []) {
    db.Query.mockResolvedValueOnce([record] as never).mockResolvedValueOnce(
      codes as never
    );
    db.FindOneAndUpdateByFilter.mockResolvedValueOnce(record);
  }

  const Create = async (params: Record<string, unknown> = {}) => {
    await module.CreatePromotionCode(PLATFORM, { promotion, ...params });
    return db.Insert.mock.calls.at(-1)?.[2] as unknown as PromotionCodeRecord;
  };

  it('makes up a code that has none, and does not give out how it is kept', async () => {
    Seed(coupon);
    const created = await module.CreatePromotionCode(PLATFORM, { promotion });

    expect(created).toMatchObject({
      active: true,
      code: 'TESTCODE',
      promotion,
    });
    expect(created).not.toHaveProperty('code_key');
    expect(created).not.toHaveProperty('coupon_ref');
    expect(events.Emit).toHaveBeenCalledWith(
      'promotion_code.created',
      PLATFORM,
      created
    );
  });

  it('refuses a text that an active code has, unless each is for a customer of its own', async () => {
    Seed(coupon);
    const taken = await Create({ code: 'Maple' });

    Seed(coupon, [taken]);
    await expect(Create({ code: 'MAPLE' })).rejects.toThrow(/same code exists/);

    Seed(coupon, [{ ...taken, customer: 'cus_z_1' }]);
    await expect(Create({ code: 'MAPLE' })).rejects.toThrow(/same code exists/);

    Seed(coupon, [{ ...taken, expires_at: NOW }]);
    expect((await Create({ code: 'MAPLE' })).code).toBe('MAPLE');
  });

  it('refuses a coupon that can no longer be redeemed', async () => {
    Seed({ ...coupon, redeem_by: NOW });
    await expect(Create()).rejects.toMatchObject({ param: 'promotion.coupon' });
  });

  it('finds the code of a customer before the one for everybody', async () => {
    Seed(coupon);
    const general = await Create({ code: 'Maple' });
    const theirs = { ...general, id: 'promo_z_theirs', customer: 'cus_z_1' };
    db.Query.mockResolvedValue([general, theirs] as never);

    const Find = async (customer: string | null) =>
      (await module.FindActive(PLATFORM, 'maple', customer))?.id;
    expect(await Find('cus_z_1')).toBe('promo_z_theirs');
    expect(await Find('cus_z_2')).toBe(general.id);
    expect(await Find(null)).toBe(general.id);
  });

  it('is not active once its time has passed', async () => {
    Seed(coupon);
    const code = await Create({ expires_at: NOW + 60 });

    expect(ToPromotionCode(code).active).toBe(true);
    expect(ToPromotionCode({ ...code, expires_at: NOW }).active).toBe(false);
  });
});
