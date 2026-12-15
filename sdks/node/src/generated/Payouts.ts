// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  Payout,
  PayoutBatchBroadcastResponse,
  PayoutBatchBuildResponse,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  BroadcastPayoutsBatchInput,
  BuildPayoutsBatchInput,
  CreatePayoutInput,
  ExpandableInput,
  ListPayoutsInput,
  UpdatePayoutInput,
} from './Inputs';

export class Payouts extends BaseResource {
  /**
   * Sends funds from a connected account's balance to their Solana wallet. The connected account's balance must cover the payout amount, or you receive an "Insufficient Funds" error.
   *
   * @see https://docs.zoneless.com/payouts/create
   */
  create(
    params: CreatePayoutInput,
    options?: RequestExtraOptions
  ): Promise<Payout> {
    return this.Send<Payout>('POST', `/payouts`, params, options);
  }

  /**
   * Returns a list of existing payouts sent to connected account wallets. The payouts are returned in sorted order, with the most recently created payouts appearing first.
   *
   * @see https://docs.zoneless.com/payouts/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Payout>;
  list(
    params?: ListPayoutsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Payout>;
  list(params?: object, options?: RequestExtraOptions): ApiListPromise<Payout> {
    return this.SendList<Payout>(`/payouts`, params, options);
  }

  /**
   * Builds an unsigned batch payout transaction for multiple pending payouts. This enables self-custodial payouts: sign the returned Solana transaction locally with your platform's wallet, then submit it with the broadcast endpoint.
   *
   * @see https://docs.zoneless.com/payouts/build
   */
  build(
    params: BuildPayoutsBatchInput,
    options?: RequestExtraOptions
  ): Promise<PayoutBatchBuildResponse> {
    return this.Send<PayoutBatchBuildResponse>(
      'POST',
      `/payouts/build`,
      params,
      options
    );
  }

  /**
   * Broadcasts a signed batch payout transaction to the Solana network, once it is checked to pay each payout and nobody else, and updates all included payouts to `paid` or `failed`. The transaction must be the signed form of the one returned by the build endpoint.
   *
   * @see https://docs.zoneless.com/payouts/broadcast
   */
  broadcast(
    params: BroadcastPayoutsBatchInput,
    options?: RequestExtraOptions
  ): Promise<PayoutBatchBroadcastResponse> {
    return this.Send<PayoutBatchBroadcastResponse>(
      'POST',
      `/payouts/broadcast`,
      params,
      options
    );
  }

  /**
   * Updates the specified payout. This request only accepts `metadata`.
   *
   * @see https://docs.zoneless.com/payouts/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Payout>;
  update(
    id: string,
    params?: UpdatePayoutInput,
    options?: RequestExtraOptions
  ): Promise<Payout>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Payout> {
    return this.Send<Payout>('POST', `/payouts/${id}`, params, options);
  }

  /**
   * Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list.
   *
   * @see https://docs.zoneless.com/payouts/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Payout>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Payout>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Payout> {
    return this.Send<Payout>('GET', `/payouts/${id}`, params, options);
  }

  /**
   * Cancels a previously created payout if its status is `pending`, and returns the funds to the connected account's available balance. Payouts that have already been sent to the blockchain cannot be canceled.
   *
   * @see https://docs.zoneless.com/payouts/cancel
   */
  cancel(id: string, options?: RequestExtraOptions): Promise<Payout>;
  cancel(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Payout>;
  cancel(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Payout> {
    return this.Send<Payout>('POST', `/payouts/${id}/cancel`, params, options);
  }
}
