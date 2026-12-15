// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  Refund,
  RefundBatchBroadcastResponse,
  RefundBatchBuildResponse,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  BroadcastRefundsBatchInput,
  BuildRefundsBatchInput,
  CreateRefundInput,
  ExpandableInput,
  ListRefundsInput,
  UpdateRefundInput,
} from './Inputs';

export class Refunds extends BaseResource {
  /**
   * Refunds a payment that has succeeded, named by its charge or its PaymentIntent. Give an `amount` to refund part of it. You can do so more than once, until the whole payment has been refunded.
   *
   * @see https://docs.zoneless.com/refunds/create
   */
  create(options?: RequestExtraOptions): Promise<Refund>;
  create(
    params?: CreateRefundInput,
    options?: RequestExtraOptions
  ): Promise<Refund>;
  create(params?: object, options?: RequestExtraOptions): Promise<Refund> {
    return this.Send<Refund>('POST', `/refunds`, params, options);
  }

  /**
   * Returns a list of your refunds, the newest first. A charge also holds its 10 newest refunds in its `refunds` property.
   *
   * @see https://docs.zoneless.com/refunds/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Refund>;
  list(
    params?: ListRefundsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Refund>;
  list(params?: object, options?: RequestExtraOptions): ApiListPromise<Refund> {
    return this.SendList<Refund>(`/refunds`, params, options);
  }

  /**
   * Builds the unsigned transaction that sends up to 10 refunds from your platform wallet to the wallets that paid. Each refund must have the status `requires_action`.
   *
   * @see https://docs.zoneless.com/refunds/build
   */
  build(
    params: BuildRefundsBatchInput,
    options?: RequestExtraOptions
  ): Promise<RefundBatchBuildResponse> {
    return this.Send<RefundBatchBuildResponse>(
      'POST',
      `/refunds/build`,
      params,
      options
    );
  }

  /**
   * Sends the signed transaction of a batch of refunds to the Solana network, and waits for it to be confirmed. The transaction must make the transfers it was built with. Otherwise the request is refused, and the refunds still wait to be signed.
   *
   * @see https://docs.zoneless.com/refunds/broadcast
   */
  broadcast(
    params: BroadcastRefundsBatchInput,
    options?: RequestExtraOptions
  ): Promise<RefundBatchBroadcastResponse> {
    return this.Send<RefundBatchBroadcastResponse>(
      'POST',
      `/refunds/broadcast`,
      params,
      options
    );
  }

  /**
   * Updates the `metadata` of a refund. Nothing else of a refund can be changed.
   *
   * @see https://docs.zoneless.com/refunds/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Refund>;
  update(
    id: string,
    params?: UpdateRefundInput,
    options?: RequestExtraOptions
  ): Promise<Refund>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Refund> {
    return this.Send<Refund>('POST', `/refunds/${id}`, params, options);
  }

  /**
   * Retrieves the details of an existing refund.
   *
   * @see https://docs.zoneless.com/refunds/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Refund>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Refund>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Refund> {
    return this.Send<Refund>('GET', `/refunds/${id}`, params, options);
  }

  /**
   * Cancels a refund that has the status `requires_action`, and puts its amount back on your available balance. A refund that has been sent cannot be canceled.
   *
   * @see https://docs.zoneless.com/refunds/cancel
   */
  cancel(id: string, options?: RequestExtraOptions): Promise<Refund>;
  cancel(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Refund>;
  cancel(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Refund> {
    return this.Send<Refund>('POST', `/refunds/${id}/cancel`, params, options);
  }
}
