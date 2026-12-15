// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Transfer, TransferReversal } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreateTransferInput,
  CreateTransferReversalInput,
  ExpandableInput,
  ListTransferReversalsInput,
  ListTransfersInput,
  UpdateTransferInput,
  UpdateTransferReversalInput,
} from './Inputs';

export class Transfers extends BaseResource {
  /**
   * Sends funds from your platform account to a connected account. Your platform balance must have sufficient funds to cover the transfer amount, or you receive an "Insufficient Funds" error.
   *
   * @see https://docs.zoneless.com/transfers/create
   */
  create(
    params: CreateTransferInput,
    options?: RequestExtraOptions
  ): Promise<Transfer> {
    return this.Send<Transfer>('POST', `/transfers`, params, options);
  }

  /**
   * Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.
   *
   * @see https://docs.zoneless.com/transfers/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Transfer>;
  list(
    params?: ListTransfersInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Transfer>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Transfer> {
    return this.SendList<Transfer>(`/transfers`, params, options);
  }

  /**
   * Updates the specified transfer by setting the values of the parameters passed. Only `description` and `metadata` can be updated after a transfer is created.
   *
   * @see https://docs.zoneless.com/transfers/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Transfer>;
  update(
    id: string,
    params?: UpdateTransferInput,
    options?: RequestExtraOptions
  ): Promise<Transfer>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Transfer> {
    return this.Send<Transfer>('POST', `/transfers/${id}`, params, options);
  }

  /**
   * Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list.
   *
   * @see https://docs.zoneless.com/transfers/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Transfer>;
  retrieve(
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<Transfer>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Transfer> {
    return this.Send<Transfer>('GET', `/transfers/${id}`, params, options);
  }

  /**
   * Reverses a transfer. Give an `amount` to reverse part of it. You can do so more than once, until the whole transfer has been reversed.
   *
   * @see https://docs.zoneless.com/transfer-reversals/create
   */
  createReversal(
    id: string,
    options?: RequestExtraOptions
  ): Promise<TransferReversal>;
  createReversal(
    id: string,
    params?: CreateTransferReversalInput,
    options?: RequestExtraOptions
  ): Promise<TransferReversal>;
  createReversal(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TransferReversal> {
    return this.Send<TransferReversal>(
      'POST',
      `/transfers/${id}/reversals`,
      params,
      options
    );
  }

  /**
   * Returns a list of the reversals of a transfer, the newest first. The transfer holds the 10 newest in its `reversals` property. Use this endpoint to page through the rest.
   *
   * @see https://docs.zoneless.com/transfer-reversals/list
   */
  listReversals(
    id: string,
    options?: RequestExtraOptions
  ): ApiListPromise<TransferReversal>;
  listReversals(
    id: string,
    params?: ListTransferReversalsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<TransferReversal>;
  listReversals(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<TransferReversal> {
    return this.SendList<TransferReversal>(
      `/transfers/${id}/reversals`,
      params,
      options
    );
  }

  /**
   * Updates the `metadata` of a reversal. Nothing else of a reversal can be changed.
   *
   * @see https://docs.zoneless.com/transfer-reversals/update
   */
  updateReversal(
    transfer: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<TransferReversal>;
  updateReversal(
    transfer: string,
    id: string,
    params?: UpdateTransferReversalInput,
    options?: RequestExtraOptions
  ): Promise<TransferReversal>;
  updateReversal(
    transfer: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TransferReversal> {
    return this.Send<TransferReversal>(
      'POST',
      `/transfers/${transfer}/reversals/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves a reversal of a transfer. The transfer itself holds its 10 newest.
   *
   * @see https://docs.zoneless.com/transfer-reversals/retrieve
   */
  retrieveReversal(
    transfer: string,
    id: string,
    options?: RequestExtraOptions
  ): Promise<TransferReversal>;
  retrieveReversal(
    transfer: string,
    id: string,
    params?: ExpandableInput,
    options?: RequestExtraOptions
  ): Promise<TransferReversal>;
  retrieveReversal(
    transfer: string,
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<TransferReversal> {
    return this.Send<TransferReversal>(
      'GET',
      `/transfers/${transfer}/reversals/${id}`,
      params,
      options
    );
  }
}
