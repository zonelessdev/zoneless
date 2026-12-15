/**
 * @fileOverview Methods for promotion codes
 *
 *
 * @module PromotionCode
 */

import type { ClientSession } from 'mongoose';
import {
  Coupon,
  CouponDeleted,
  PromotionCode as PromotionCodeType,
  QueryOperators,
} from '@zoneless/shared-types';
import {
  CreatePromotionCodeInput,
  CreatePromotionCodeSchema,
  UpdatePromotionCodeInput,
  UpdatePromotionCodeSchema,
} from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { GenerateId, GeneratePromotionCode } from '../utils/IdGenerator';
import { ListHelper, ListOptions, ListResult } from '../utils/ListHelper';
import { Now } from '../utils/Timestamp';
import { GetAppConfig } from './AppConfig';
import { CouponModule, CouponRecord, IsRedeemable, ToCoupon } from './Coupon';
import type { CustomerModule } from './Customer';
import type { Database } from './Database';
import { ExtractChangedFields } from './Event';
import type { EventService } from './EventService';
import { OwnedByPlatform } from './PlatformAccess';
import { MergeMetadata, ValidateUpdate } from './Util';

const COLLECTION = 'PromotionCodes';

/** A promotion code as it is stored. */
export interface PromotionCodeRecord extends PromotionCodeType {
  customer: string | null;
  /** The code as codes are compared, which is without regard to case. */
  code_key: string;
  /** The ID its coupon is stored under, which no later coupon has. */
  coupon_ref: string;
}

/** A promotion code as the API gives it. */
export function ToPromotionCode(
  record: PromotionCodeRecord
): PromotionCodeType {
  const code: PromotionCodeType & Partial<PromotionCodeRecord> = {
    ...record,
    metadata: record.metadata ?? {},
    active: record.active && !IsExpired(record),
  };
  delete code.code_key;
  delete code.coupon_ref;
  return code;
}

/** Whether the time a code could be used for has passed. A code expires no later than its coupon. */
export function IsExpired({ expires_at }: PromotionCodeRecord): boolean {
  return expires_at !== null && expires_at <= Now();
}

export function IsUsedUp({
  max_redemptions,
  times_redeemed,
}: PromotionCodeRecord): boolean {
  return max_redemptions !== null && times_redeemed >= max_redemptions;
}

const Refusal = (message: string, param?: string): AppError =>
  param
    ? AppError.OfParameter(param, ERRORS.INVALID_REQUEST, message)
    : AppError.From(ERRORS.INVALID_REQUEST, message);

/** Filters for `promotion_codes`, as the list endpoint takes them. */
export interface PromotionCodeFilters {
  active?: boolean;
  code?: string;
  coupon?: string;
  customer?: string;
}

export class PromotionCodeModule {
  private readonly listHelper: ListHelper<PromotionCodeRecord>;

  constructor(
    private readonly db: Database,
    private readonly eventService: EventService,
    private readonly couponModule: CouponModule,
    private readonly customerModule: CustomerModule
  ) {
    this.listHelper = new ListHelper<PromotionCodeRecord>(db, {
      collection: COLLECTION,
      urlPath: '/v1/promotion_codes',
      accountField: 'platform_account',
    });
  }

  /**
   * Create a promotion code for a coupon.
   * Emits a 'promotion_code.created' event.
   */
  async CreatePromotionCode(
    platformAccountId: string,
    input: CreatePromotionCodeInput
  ): Promise<PromotionCodeType> {
    const given = ValidateUpdate(CreatePromotionCodeSchema, input);
    const { coupon: couponId } = given.promotion;
    if (!couponId) {
      throw Refusal('Give the coupon the code is for.', 'promotion.coupon');
    }
    const { id: couponRef } = await this.couponModule.GetOwnedCoupon(
      couponId,
      platformAccountId
    );
    if (given.customer) {
      await this.customerModule.GetOwnedCustomer(
        given.customer,
        platformAccountId
      );
    }
    this.AssertRestrictions(given.restrictions);

    const code = given.code ?? GeneratePromotionCode();
    const record = await this.InTurn(platformAccountId, async (session) => {
      // Held, the coupon stays valid until the code is written.
      const coupon = await this.couponModule.Hold(couponRef, session);
      if (!IsRedeemable(coupon)) {
        throw Refusal('This coupon is no longer valid.', 'promotion.coupon');
      }
      this.AssertWithinCoupon(given, coupon);

      const created: PromotionCodeRecord = {
        id: GenerateId('promo_z'),
        object: 'promotion_code',
        active: given.active ?? true,
        code,
        code_key: code.toLowerCase(),
        coupon_ref: couponRef,
        created: Now(),
        customer: given.customer ?? null,
        customer_account: null,
        expires_at: given.expires_at ?? coupon.redeem_by,
        livemode: GetAppConfig().livemode,
        max_redemptions: given.max_redemptions ?? null,
        metadata: given.metadata ?? {},
        promotion: { type: 'coupon', coupon: couponId },
        restrictions: {
          first_time_transaction:
            given.restrictions?.first_time_transaction ?? false,
          minimum_amount: given.restrictions?.minimum_amount ?? null,
          minimum_amount_currency:
            given.restrictions?.minimum_amount_currency ?? null,
        },
        times_redeemed: 0,
        platform_account: platformAccountId,
      };
      if (created.active) {
        await this.AssertTextIsFree(created);
      }
      await this.db.Insert(COLLECTION, created.id, { ...created }, session);
      return created;
    });

    const promotionCode = ToPromotionCode(record);
    await this.eventService.Emit(
      'promotion_code.created',
      platformAccountId,
      promotionCode
    );
    return promotionCode;
  }

  /**
   * A promotion code of the platform, as it is stored. One that is missing,
   * or another's, is refused as not found.
   */
  async GetOwnedPromotionCode(
    id: string,
    platformAccountId: string
  ): Promise<PromotionCodeRecord> {
    return OwnedByPlatform(
      await this.GetStored(id),
      platformAccountId,
      ERRORS.PROMOTION_CODE_NOT_FOUND,
      id
    );
  }

  /** A promotion code by its ID, whose platform has been seen to. */
  GetStored(id: string): Promise<PromotionCodeRecord | null> {
    return this.db.Get<PromotionCodeRecord>(COLLECTION, id);
  }

  /**
   * The active code with a text that a customer can use: the one for that
   * customer alone before the one for everybody. There is at most one of each.
   */
  async FindActive(
    platformAccountId: string,
    text: string,
    customer: string | null
  ): Promise<PromotionCodeRecord | null> {
    const codes = await this.ActiveWithText(platformAccountId, text);
    return (
      codes.find((code) => customer !== null && code.customer === customer) ??
      codes.find((code) => code.customer === null) ??
      null
    );
  }

  /**
   * Update a promotion code.
   * Emits a 'promotion_code.updated' event.
   */
  async UpdatePromotionCode(
    id: string,
    platformAccountId: string,
    input: UpdatePromotionCodeInput
  ): Promise<PromotionCodeType> {
    const { active, metadata } = ValidateUpdate(
      UpdatePromotionCodeSchema,
      input
    );
    const before = await this.GetOwnedPromotionCode(id, platformAccountId);
    const turnsOn = active === true && !ToPromotionCode(before).active;

    const after = await this.InTurn(platformAccountId, async (session) => {
      if (turnsOn) {
        // Held, the coupon is not redeemed until the code is turned on. The
        // code is read again after that, as it may have been used since.
        const coupon = await this.couponModule.Hold(before.coupon_ref, session);
        await this.AssertCanTurnOn(
          await this.GetOwnedPromotionCode(id, platformAccountId),
          coupon
        );
      }
      return this.db.Update<PromotionCodeRecord>(
        COLLECTION,
        id,
        {
          ...(active !== undefined && { active }),
          ...(metadata !== undefined && {
            metadata: MergeMetadata(before.metadata, metadata),
          }),
        },
        session
      );
    });
    return this.Changed(before, after ?? before);
  }

  /** List the promotion codes of a platform, the newest first. */
  async ListPromotionCodes(
    platformAccountId: string,
    options: ListOptions & PromotionCodeFilters
  ): Promise<ListResult<PromotionCodeType>> {
    const { active, code, coupon, customer, ...page } = options;
    if (active !== undefined) {
      await this.TurnOffExpired(platformAccountId);
    }
    if (customer !== undefined) {
      await this.customerModule.GetOwnedCustomer(customer, platformAccountId);
    }
    const list = await this.listHelper.List({
      ...page,
      account: platformAccountId,
      filters: {
        active,
        code_key: code?.toLowerCase(),
        coupon_ref:
          coupon !== undefined
            ? (
                await this.couponModule.GetOwnedCoupon(
                  coupon,
                  platformAccountId
                )
              ).id
            : undefined,
        customer,
      },
    });
    return { ...list, data: list.data.map(ToPromotionCode) };
  }

  /** Batch-load promotion codes by ID, for the expansion engine. */
  async BatchGet(
    ids: string[],
    platformAccountId: string
  ): Promise<Map<string, PromotionCodeType>> {
    return new Map(
      (await this.ByIds(ids, platformAccountId)).map((record) => [
        record.id,
        ToPromotionCode(record),
      ])
    );
  }

  /**
   * The coupon of each of these promotion codes, by the ID of the code. It is
   * the one the code was made for, whatever has its ID now.
   */
  async BatchGetCoupons(
    ids: string[],
    platformAccountId: string
  ): Promise<Map<string, Coupon | CouponDeleted>> {
    const codes = await this.ByIds(ids, platformAccountId);
    const coupons = await Promise.all(
      codes.map(async (code): Promise<[string, Coupon | CouponDeleted][]> => {
        const coupon = await this.couponModule.GetStored(code.coupon_ref);
        if (!coupon) return [];
        return [
          [
            code.id,
            coupon.live_id !== undefined
              ? ToCoupon(coupon)
              : { id: coupon.coupon_id, object: 'coupon', deleted: true },
          ],
        ];
      })
    );
    return new Map(coupons.flat());
  }

  /**
   * Sends 'promotion_code.updated' for a code that has changed, with what it
   * was before, and gives it back as the API does.
   */
  async Changed(
    before: PromotionCodeRecord,
    after: PromotionCodeRecord
  ): Promise<PromotionCodeType> {
    const promotionCode = ToPromotionCode(after);
    await this.eventService.Emit(
      'promotion_code.updated',
      after.platform_account,
      promotionCode,
      {
        previousAttributes: ExtractChangedFields(
          { ...ToPromotionCode(before) },
          { ...promotionCode }
        ),
      }
    );
    return promotionCode;
  }

  private ByIds(
    ids: string[],
    platformAccountId: string
  ): Promise<PromotionCodeRecord[]> {
    return this.Query(platformAccountId, [
      { key: 'id', operator: QueryOperators['in'], value: ids },
    ]);
  }

  private Query(
    platformAccountId: string,
    parameters: { key: string; operator: QueryOperators; value: unknown }[]
  ): Promise<PromotionCodeRecord[]> {
    return this.db.Query<PromotionCodeRecord>({
      collection: COLLECTION,
      method: 'READ',
      parameters: [
        {
          key: 'platform_account',
          operator: QueryOperators['=='],
          value: platformAccountId,
        },
        ...parameters,
      ],
    });
  }

  /** Whether a text is taken is asked by one request at a time. */
  private InTurn<T>(
    platformAccountId: string,
    work: (session: ClientSession) => Promise<T>
  ): Promise<T> {
    return this.db.RunInTurn(`promotion_codes:${platformAccountId}`, work);
  }

  private async ActiveWithText(
    platformAccountId: string,
    text: string
  ): Promise<PromotionCodeRecord[]> {
    const codes = await this.Query(platformAccountId, [
      {
        key: 'code_key',
        operator: QueryOperators['=='],
        value: text.toLowerCase(),
      },
      { key: 'active', operator: QueryOperators['=='], value: true },
    ]);
    return codes.filter((code) => !IsExpired(code));
  }

  /**
   * Refuses a code that another active one would be taken for: one with the
   * same text, unless each is for a customer and they are not the same.
   */
  private async AssertTextIsFree(code: PromotionCodeRecord): Promise<void> {
    const others = await this.ActiveWithText(code.platform_account, code.code);
    const taken = others.some(
      (other) =>
        other.id !== code.id &&
        (other.customer === null ||
          code.customer === null ||
          other.customer === code.customer)
    );
    if (taken) {
      throw Refusal('An active promotion code with the same code exists.');
    }
  }

  private async AssertCanTurnOn(
    code: PromotionCodeRecord,
    coupon: CouponRecord
  ): Promise<void> {
    if (!IsRedeemable(coupon)) {
      throw Refusal('This promotion code’s coupon is no longer valid.');
    }
    if (IsExpired(code)) {
      throw Refusal('This promotion code has expired.');
    }
    if (IsUsedUp(code)) {
      throw Refusal(
        'This promotion code has been redeemed as many times as it can be.'
      );
    }
    await this.AssertTextIsFree(code);
  }

  private AssertRestrictions(
    restrictions: CreatePromotionCodeInput['restrictions']
  ): void {
    const { minimum_amount, minimum_amount_currency } = restrictions ?? {};
    if (
      (minimum_amount === undefined) !==
      (minimum_amount_currency === undefined)
    ) {
      throw Refusal(
        'Give restrictions[minimum_amount] and restrictions[minimum_amount_currency] together.'
      );
    }
  }

  /** A code can be limited further than its coupon is, and not less. */
  private AssertWithinCoupon(
    given: CreatePromotionCodeInput,
    coupon: CouponRecord
  ): void {
    const { expires_at: expiresAt, max_redemptions: limit } = given;
    if (expiresAt !== undefined && expiresAt <= Now()) {
      throw Refusal('expires_at has to be a time in the future.', 'expires_at');
    }
    if (
      expiresAt !== undefined &&
      coupon.redeem_by !== null &&
      expiresAt > coupon.redeem_by
    ) {
      throw Refusal(
        'expires_at cannot be later than the redeem_by of the coupon.',
        'expires_at'
      );
    }
    if (
      limit !== undefined &&
      coupon.max_redemptions !== null &&
      limit > coupon.max_redemptions
    ) {
      throw Refusal(
        'max_redemptions cannot be more than the max_redemptions of the coupon.',
        'max_redemptions'
      );
    }
  }

  /** Turns off the codes that have expired, so that a list can filter by `active`. */
  private async TurnOffExpired(platformAccountId: string): Promise<void> {
    await this.db.Query({
      collection: COLLECTION,
      method: 'UPDATE',
      parameters: [
        {
          key: 'platform_account',
          operator: QueryOperators['=='],
          value: platformAccountId,
        },
        { key: 'active', operator: QueryOperators['=='], value: true },
        { key: 'expires_at', operator: QueryOperators['<='], value: Now() },
      ],
      data: { active: false },
    });
  }
}
