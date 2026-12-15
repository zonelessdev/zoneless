import { CouponModule, CouponRecord, ToCoupon } from '../modules/Coupon';
import { Database } from '../modules/Database';
import type { EventService } from '../modules/EventService';
import { ProductModule } from '../modules/Product';
import { CreateMockDatabase, GetFixedTimestamp, ResetIdCounter } from './Setup';

const PLATFORM = 'acct_z_platform';

describe('CouponModule', () => {
  let db: jest.Mocked<Database>;
  let events: { Emit: jest.Mock };
  let module: CouponModule;

  beforeEach(() => {
    jest.clearAllMocks();
    ResetIdCounter();
    db = CreateMockDatabase();
    events = { Emit: jest.fn() };
    const eventService = events as unknown as EventService;
    module = new CouponModule(
      db,
      eventService,
      new ProductModule(db, eventService)
    );
  });

  /** What was stored of the coupon that was created. */
  const Stored = () => db.Insert.mock.calls[0][2] as unknown as CouponRecord;

  it('gives a coupon by the ID its platform chose, and keeps it under another', async () => {
    const coupon = await module.CreateCoupon(PLATFORM, {
      id: 'AUTUMN',
      percent_off: 15,
    });

    expect(coupon).toMatchObject({
      id: 'AUTUMN',
      duration: 'once',
      valid: true,
    });
    expect(Stored()).toMatchObject({ coupon_id: 'AUTUMN', live_id: 'AUTUMN' });
    expect(Stored().id).not.toBe('AUTUMN');
    for (const field of ['coupon_id', 'live_id', 'held', 'applies_to']) {
      expect(coupon).not.toHaveProperty(field);
    }
    expect(events.Emit).toHaveBeenCalledWith(
      'coupon.created',
      PLATFORM,
      coupon
    );
  });

  it('refuses an ID that another coupon of the platform has', async () => {
    db.Insert.mockResolvedValue(false);

    await expect(
      module.CreateCoupon(PLATFORM, { id: 'AUTUMN', percent_off: 15 })
    ).rejects.toMatchObject({ code: 'resource_already_exists', param: 'id' });
    expect(events.Emit).not.toHaveBeenCalled();
  });

  it('keeps a coupon that is deleted, and turns its codes off', async () => {
    await module.CreateCoupon(PLATFORM, { id: 'AUTUMN', percent_off: 15 });
    const record = Stored();
    db.Query.mockResolvedValueOnce([record] as never);
    db.FindOneAndUpdateByFilter.mockResolvedValueOnce(record);

    expect(await module.DeleteCoupon('AUTUMN', PLATFORM)).toEqual({
      id: 'AUTUMN',
      object: 'coupon',
      deleted: true,
    });
    expect(db.Delete).not.toHaveBeenCalled();
    expect(db.FindOneAndUpdateByFilter).toHaveBeenCalledWith(
      'Coupons',
      { id: record.id, live_id: 'AUTUMN' },
      { $unset: { live_id: '' } }
    );
    expect(db.Query).toHaveBeenLastCalledWith(
      expect.objectContaining({
        collection: 'PromotionCodes',
        method: 'UPDATE',
        data: { active: false },
      })
    );
  });

  it.each<[string, Partial<CouponRecord>]>([
    ['its last day has passed', { redeem_by: GetFixedTimestamp() }],
    ['it is used up', { max_redemptions: 2, times_redeemed: 2 }],
    ['it is deleted', { live_id: undefined }],
  ])('is not valid once %s', async (_when, changed) => {
    await module.CreateCoupon(PLATFORM, { id: 'AUTUMN', percent_off: 15 });

    expect(ToCoupon({ ...Stored(), ...changed }).valid).toBe(false);
  });
});
