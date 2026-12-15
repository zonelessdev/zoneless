/**
 * @fileOverview Methods for coupons
 *
 *
 * @module Coupon
 */

import type { ClientSession } from 'mongoose';
import {
  Coupon as CouponType,
  CouponDeleted,
  QueryOperators,
} from '@zoneless/shared-types';
import {
  CreateCouponInput,
  CreateCouponSchema,
  UpdateCouponInput,
  UpdateCouponSchema,
} from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { GenerateCouponId, GenerateId } from '../utils/IdGenerator';
import { ListHelper, ListOptions, ListResult } from '../utils/ListHelper';
import { Now } from '../utils/Timestamp';
import { GetAppConfig } from './AppConfig';
import type { Database } from './Database';
import { ExtractChangedFields } from './Event';
import type { EventService } from './EventService';
import type { ProductModule } from './Product';
import { MergeMetadata, ValidateUpdate } from './Util';

const COLLECTION = 'Coupons';

/** How far away the last day of a coupon can be. */
const FIVE_YEARS = 5 * 366 * 24 * 60 * 60;

/**
 * A coupon as it is stored. A platform chooses the ID of a coupon, which
 * another platform can choose too, and can give it to a new coupon once the
 * first is deleted. So a coupon is kept under an ID of its own, which what
 * was made with it goes on naming, and it is kept when it is deleted: an open
 * Checkout Session has its discount still.
 */
export interface CouponRecord extends Omit<CouponType, 'id' | 'valid'> {
  id: string;
  /** The ID the platform knows the coupon by. */
  coupon_id: string;
  /** The same ID, until the coupon is deleted. No two coupons of a platform have one. */
  live_id?: string;
  /** How many transactions have rested on it. Each writes it, to take its turn. */
  held?: number;
}

/** Whether a coupon can still be redeemed. */
export function IsRedeemable(record: CouponRecord): boolean {
  return (
    record.live_id !== undefined &&
    (record.redeem_by === null || record.redeem_by > Now()) &&
    (record.max_redemptions === null ||
      record.times_redeemed < record.max_redemptions)
  );
}

/**
 * A coupon as the API gives it. Which products it applies to is left out, as
 * a request has to ask for it with `expand`.
 */
export function ToCoupon(record: CouponRecord): CouponType {
  const coupon: CouponType & Partial<CouponRecord> = {
    ...record,
    id: record.coupon_id,
    metadata: record.metadata ?? {},
    valid: IsRedeemable(record),
  };
  delete coupon.coupon_id;
  delete coupon.live_id;
  delete coupon.held;
  delete coupon.applies_to;
  return coupon;
}

export class CouponModule {
  private readonly listHelper: ListHelper<CouponRecord>;

  constructor(
    private readonly db: Database,
    private readonly eventService: EventService,
    private readonly productModule: ProductModule
  ) {
    this.listHelper = new ListHelper<CouponRecord>(db, {
      collection: COLLECTION,
      urlPath: '/v1/coupons',
      accountField: 'platform_account',
    });
  }

  /**
   * Create a coupon.
   * Emits a 'coupon.created' event.
   */
  async CreateCoupon(
    platformAccountId: string,
    input: CreateCouponInput
  ): Promise<CouponType> {
    const given = ValidateUpdate(CreateCouponSchema, input);
    this.AssertTerms(given);
    const products = [...new Set(given.applies_to?.products ?? [])];
    for (const product of products) {
      await this.productModule.GetOwnedProduct(product, platformAccountId);
    }

    const couponId = given.id ?? GenerateCouponId();
    const record: CouponRecord = {
      id: GenerateId('coupon_z'),
      coupon_id: couponId,
      live_id: couponId,
      object: 'coupon',
      amount_off: given.amount_off ?? null,
      ...(products.length > 0 && { applies_to: { products } }),
      created: Now(),
      currency: given.currency ?? null,
      duration: given.duration ?? 'once',
      duration_in_months: given.duration_in_months ?? null,
      livemode: GetAppConfig().livemode,
      max_redemptions: given.max_redemptions ?? null,
      metadata: given.metadata ?? {},
      name: given.name ?? null,
      percent_off: given.percent_off ?? null,
      redeem_by: given.redeem_by ?? null,
      times_redeemed: 0,
      platform_account: platformAccountId,
    };
    const created = await this.db.Insert(COLLECTION, record.id, { ...record });
    if (!created) {
      throw AppError.OfParameter(
        'id',
        ERRORS.INVALID_REQUEST,
        `A coupon with the ID ${couponId} already exists.`,
        ERRORS.RESOURCE_ALREADY_EXISTS.code
      );
    }

    const coupon = ToCoupon(record);
    await this.eventService.Emit('coupon.created', platformAccountId, coupon);
    return coupon;
  }

  /**
   * A coupon of the platform, as it is stored. One that is missing, deleted
   * or another's is refused as not found.
   */
  async GetOwnedCoupon(
    couponId: string,
    platformAccountId: string
  ): Promise<CouponRecord> {
    const [record] = await this.Find(platformAccountId, [couponId]);
    if (!record) {
      throw AppError.Missing(ERRORS.COUPON_NOT_FOUND, couponId);
    }
    return record;
  }

  /** A coupon by the ID it is kept under, which finds one that is deleted too. */
  GetStored(ref: string): Promise<CouponRecord | null> {
    return this.db.Get<CouponRecord>(COLLECTION, ref);
  }

  /**
   * Reads a coupon for a transaction that rests on it. Until that ends no
   * other can change the coupon, or redeem it.
   */
  async Hold(ref: string, session: ClientSession): Promise<CouponRecord> {
    const record = await this.db.FindOneAndUpdateByFilter<CouponRecord>(
      COLLECTION,
      { id: ref },
      { $inc: { held: 1 } },
      session
    );
    if (!record) {
      throw new Error(`There is no coupon stored as ${ref}`);
    }
    return record;
  }

  /**
   * Update a coupon.
   * Emits a 'coupon.updated' event.
   */
  async UpdateCoupon(
    couponId: string,
    platformAccountId: string,
    input: UpdateCouponInput
  ): Promise<CouponType> {
    const { name, metadata } = ValidateUpdate(UpdateCouponSchema, input);
    const record = await this.GetOwnedCoupon(couponId, platformAccountId);
    const updated = await this.db.Update<CouponRecord>(COLLECTION, record.id, {
      ...(name !== undefined && { name }),
      ...(metadata !== undefined && {
        metadata: MergeMetadata(record.metadata, metadata),
      }),
    });
    return this.Changed(record, updated ?? record);
  }

  /**
   * Delete a coupon, which turns its promotion codes off. A discount that was
   * given with it stays.
   * Emits a 'coupon.deleted' event.
   */
  async DeleteCoupon(
    couponId: string,
    platformAccountId: string
  ): Promise<CouponDeleted> {
    const { id } = await this.GetOwnedCoupon(couponId, platformAccountId);
    const record = await this.db.FindOneAndUpdateByFilter<CouponRecord>(
      COLLECTION,
      { id, live_id: couponId },
      { $unset: { live_id: '' } }
    );
    if (!record) {
      throw AppError.Missing(ERRORS.COUPON_NOT_FOUND, couponId);
    }
    await this.TurnOffCodes(id);

    await this.eventService.Emit(
      'coupon.deleted',
      platformAccountId,
      ToCoupon(record)
    );
    return { id: couponId, object: 'coupon', deleted: true };
  }

  /** Turns off the promotion codes of a coupon that can no longer be redeemed. */
  async TurnOffCodes(ref: string): Promise<void> {
    await this.db.Query({
      collection: 'PromotionCodes',
      method: 'UPDATE',
      parameters: [
        { key: 'coupon_ref', operator: QueryOperators['=='], value: ref },
        { key: 'active', operator: QueryOperators['=='], value: true },
      ],
      data: { active: false },
    });
  }

  /** List the coupons of a platform, the newest first. */
  async ListCoupons(
    platformAccountId: string,
    options: ListOptions
  ): Promise<ListResult<CouponType>> {
    const { startingAfter, endingBefore } = options;
    const cursors = [startingAfter, endingBefore].filter(
      (cursor): cursor is string => cursor !== undefined
    );
    const stored = new Map(
      (await this.Find(platformAccountId, cursors)).map((record) => [
        record.coupon_id,
        record.id,
      ])
    );
    // A cursor that is no coupon is left as it is, for the list to refuse.
    const Stored = (cursor?: string) =>
      cursor && (stored.get(cursor) ?? cursor);

    const list = await this.listHelper.List({
      ...options,
      account: platformAccountId,
      startingAfter: Stored(startingAfter),
      endingBefore: Stored(endingBefore),
      filters: { live_id: { operator: QueryOperators.exists, value: true } },
    });
    return { ...list, data: list.data.map(ToCoupon) };
  }

  /** The products each of these coupons is for, of those that are for some alone. */
  async BatchGetAppliesTo(
    couponIds: string[],
    platformAccountId: string
  ): Promise<Map<string, CouponType['applies_to']>> {
    const records = await this.Find(platformAccountId, couponIds);
    return new Map(
      records
        .filter(({ applies_to }) => applies_to)
        .map(({ coupon_id, applies_to }) => [coupon_id, applies_to])
    );
  }

  /** Coupons by the IDs they are known by. One that is deleted says only that. */
  async BatchGet(
    couponIds: string[],
    platformAccountId: string
  ): Promise<Map<string, CouponType | CouponDeleted>> {
    const records = await this.Find(platformAccountId, couponIds);
    const live = new Map(
      records.map((record) => [record.coupon_id, ToCoupon(record)])
    );
    return new Map(
      couponIds.map((id) => [
        id,
        live.get(id) ?? { id, object: 'coupon', deleted: true },
      ])
    );
  }

  /**
   * Sends 'coupon.updated' for a coupon that has changed, with what it was
   * before, and gives it back as the API does.
   */
  async Changed(
    before: CouponRecord,
    after: CouponRecord
  ): Promise<CouponType> {
    const coupon = ToCoupon(after);
    await this.eventService.Emit(
      'coupon.updated',
      after.platform_account,
      coupon,
      {
        previousAttributes: ExtractChangedFields(
          { ...ToCoupon(before) },
          { ...coupon }
        ),
      }
    );
    return coupon;
  }

  private Find(
    platformAccountId: string,
    couponIds: string[]
  ): Promise<CouponRecord[]> {
    return couponIds.length === 0
      ? Promise.resolve([])
      : this.db.Query<CouponRecord>({
          collection: COLLECTION,
          method: 'READ',
          parameters: [
            {
              key: 'platform_account',
              operator: QueryOperators['=='],
              value: platformAccountId,
            },
            {
              key: 'live_id',
              operator: QueryOperators['in'],
              value: couponIds,
            },
          ],
        });
  }

  /** Refuses a coupon whose parameters do not go together, as Stripe does. */
  private AssertTerms(given: CreateCouponInput): void {
    const Refuse = (param: string, message: string): never => {
      throw AppError.OfParameter(param, ERRORS.INVALID_REQUEST, message);
    };
    const hasAmount = given.amount_off !== undefined;
    const hasPercentage = given.percent_off !== undefined;
    if (hasAmount === hasPercentage) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Give either percent_off or amount_off, and not both.'
      );
    }
    if (hasAmount && !given.currency) {
      Refuse('currency', 'Give the currency that amount_off is in.');
    }
    if (
      (given.duration === 'repeating') !==
      (given.duration_in_months !== undefined)
    ) {
      Refuse(
        'duration',
        'Give duration_in_months when duration is repeating, and only then.'
      );
    }
    const { redeem_by: redeemBy } = given;
    if (redeemBy !== undefined) {
      if (redeemBy <= Now()) {
        Refuse('redeem_by', 'redeem_by has to be a time in the future.');
      }
      if (redeemBy > Now() + FIVE_YEARS) {
        Refuse('redeem_by', 'redeem_by can be at most five years away.');
      }
    }
  }
}
