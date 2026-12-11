// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { CheckDepositsResponse, TopUp } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateTopUpInput,
  ExpandableInput,
  ListTopUpsInput,
  UpdateTopUpInput,
} from './Inputs';

export class TopUps extends BaseResource {
  /**
   * Checks the Solana blockchain for new incoming USDC deposits to your platform wallet, and creates a top-up for each new deposit found.
   *
   * @see https://docs.zoneless.com/topups/check-deposits
   */
  checkDeposits(options?: RequestExtraOptions): Promise<CheckDepositsResponse>;
  checkDeposits(
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<CheckDepositsResponse>;
  checkDeposits(
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CheckDepositsResponse> {
    return this.Send<CheckDepositsResponse>(
      'POST',
      `/topups/check-deposits`,
      params,
      options
    );
  }

  /**
   * Creates a new top-up in `pending` status. Most top-ups are created automatically when the check-deposits endpoint detects incoming USDC transfers to your platform wallet.
   *
   * @see https://docs.zoneless.com/topups/create
   */
  create(
    params: CreateTopUpInput,
    options?: RequestExtraOptions
  ): Promise<TopUp> {
    return this.Send<TopUp>('POST', `/topups`, params, options);
  }

  /**
   * Returns a list of top-ups. The top-ups are returned in sorted order, with the most recently created top-ups appearing first.
   *
   * @see https://docs.zoneless.com/topups/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<TopUp>;
  list(
    params?: ListTopUpsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<TopUp>;
  list(params?: object, options?: RequestExtraOptions): ApiListPromise<TopUp> {
    return this.SendList<TopUp>(`/topups`, params, options);
  }

  /**
   * Retrieves the details of a top-up that has previously been created.
   *
   * @see https://docs.zoneless.com/topups/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<TopUp>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<TopUp>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TopUp> {
    return this.Send<TopUp>('GET', `/topups/${id}`, params, options);
  }

  /**
   * Updates the description and metadata of a top-up. Other top-up details are not editable by design.
   *
   * @see https://docs.zoneless.com/topups/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<TopUp>;
  update(
    id: string,
    params?: UpdateTopUpInput,
    options?: RequestExtraOptions
  ): Promise<TopUp>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TopUp> {
    return this.Send<TopUp>('POST', `/topups/${id}`, params, options);
  }

  /**
   * Cancels a top-up. Only pending top-ups can be canceled.
   *
   * @see https://docs.zoneless.com/topups/cancel
   */
  cancel(id: string, options?: RequestExtraOptions): Promise<TopUp>;
  cancel(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<TopUp>;
  cancel(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TopUp> {
    return this.Send<TopUp>('POST', `/topups/${id}/cancel`, params, options);
  }
}
