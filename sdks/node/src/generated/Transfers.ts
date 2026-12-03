// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { ListResponse, Transfer } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateTransferInput,
  ListTransfersInput,
  UpdateTransferInput,
} from './Inputs';

export class Transfers extends BaseResource {
  /** Sends funds from your platform account to a connected account. Your platform balance must have sufficient funds to cover the transfer amount, or you receive an "Insufficient Funds" error. */
  create(
    params: CreateTransferInput,
    options?: RequestExtraOptions
  ): Promise<Transfer> {
    return this.Send<Transfer>('POST', `/transfers`, params, options);
  }

  /** Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first. */
  list(
    params?: ListTransfersInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<Transfer>> {
    return this.Send<ListResponse<Transfer>>(
      'GET',
      `/transfers`,
      params,
      options
    );
  }

  /** Updates the specified transfer by setting the values of the parameters passed. Only `description` and `metadata` can be updated after a transfer is created. */
  update(
    id: string,
    params?: UpdateTransferInput,
    options?: RequestExtraOptions
  ): Promise<Transfer> {
    return this.Send<Transfer>('POST', `/transfers/${id}`, params, options);
  }

  /** Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list. */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Transfer>;
  retrieve(
    id: string,
    params?: NoParameters,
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
