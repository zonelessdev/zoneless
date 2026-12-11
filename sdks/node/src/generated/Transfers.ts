// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Transfer } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreateTransferInput,
  ExpandableInput,
  ListTransfersInput,
  UpdateTransferInput,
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
}
