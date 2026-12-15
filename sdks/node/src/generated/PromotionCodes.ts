// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { PromotionCode } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreatePromotionCodeInput,
  ExpandableInput,
  ListPromotionCodesInput,
  UpdatePromotionCodeInput,
} from './Inputs';

export class PromotionCodes extends BaseResource {
  /**
   * Creates a promotion code for a coupon. What you leave out has no limit, except that a code expires when its coupon does.
   *
   * @see https://docs.zoneless.com/promotion-codes/create
   */
  create(
    params: CreatePromotionCodeInput,
    options?: RequestExtraOptions
  ): Promise<PromotionCode> {
    return this.Send<PromotionCode>(
      'POST',
      `/promotion_codes`,
      params,
      options
    );
  }

  /**
   * Returns a list of your promotion codes, the newest first.
   *
   * @see https://docs.zoneless.com/promotion-codes/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<PromotionCode>;
  list(
    params?: ListPromotionCodesInput,
    options?: RequestExtraOptions
  ): ApiListPromise<PromotionCode>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<PromotionCode> {
    return this.SendList<PromotionCode>(`/promotion_codes`, params, options);
  }

  /**
   * Turns a promotion code off or on, or updates its metadata. Nothing else of it can be changed. A code that is off cannot be entered at checkout; a discount that was given with it stays.
   *
   * @see https://docs.zoneless.com/promotion-codes/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<PromotionCode>;
  update(
    id: string,
    params?: UpdatePromotionCodeInput,
    options?: RequestExtraOptions
  ): Promise<PromotionCode>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PromotionCode> {
    return this.Send<PromotionCode>(
      'POST',
      `/promotion_codes/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves the promotion code with the given ID. To find one by the code a customer enters, [list the promotion codes](https://docs.zoneless.com/promotion-codes/list) with that `code`.
   *
   * @see https://docs.zoneless.com/promotion-codes/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<PromotionCode>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<PromotionCode>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PromotionCode> {
    return this.Send<PromotionCode>(
      'GET',
      `/promotion_codes/${id}`,
      params,
      options
    );
  }
}
