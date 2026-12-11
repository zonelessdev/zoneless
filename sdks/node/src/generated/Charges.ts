// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Charge } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CaptureChargeInput,
  CreateChargeInput,
  ListChargesInput,
  RetrieveChargeInput,
  UpdateChargeInput,
} from './Inputs';

export class Charges extends BaseResource {
  /**
   * Creates a charge directly. This is retained for API compatibility; for new integrations, create and confirm a PaymentIntent, which creates the Charge for you.
   *
   * @see https://docs.zoneless.com/charges/create
   */
  create(
    params: CreateChargeInput,
    options?: RequestExtraOptions
  ): Promise<Charge> {
    return this.Send<Charge>('POST', `/charges`, params, options);
  }

  /**
   * Returns a list of charges you've previously created. The charges are returned in sorted order, with the most recent charges appearing first.
   *
   * @see https://docs.zoneless.com/charges/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<Charge>;
  list(
    params?: ListChargesInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Charge>;
  list(params?: object, options?: RequestExtraOptions): ApiListPromise<Charge> {
    return this.SendList<Charge>(`/charges`, params, options);
  }

  /**
   * Captures the payment of an existing, uncaptured charge that was created with `capture` set to `false`. Uncaptured payments expire a set number of days after they are created (7 by default), after which capture attempts fail.
   *
   * @see https://docs.zoneless.com/charges/capture
   */
  capture(id: string, options?: RequestExtraOptions): Promise<Charge>;
  capture(
    id: string,
    params?: CaptureChargeInput,
    options?: RequestExtraOptions
  ): Promise<Charge>;
  capture(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Charge> {
    return this.Send<Charge>('POST', `/charges/${id}/capture`, params, options);
  }

  /**
   * Updates the specified charge by setting the values of the parameters passed. Any parameters not provided are left unchanged.
   *
   * @see https://docs.zoneless.com/charges/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<Charge>;
  update(
    id: string,
    params?: UpdateChargeInput,
    options?: RequestExtraOptions
  ): Promise<Charge>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Charge> {
    return this.Send<Charge>('POST', `/charges/${id}`, params, options);
  }

  /**
   * Retrieves the details of a charge that has previously been created.
   *
   * @see https://docs.zoneless.com/charges/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Charge>;
  retrieve(
    id: string,
    params?: RetrieveChargeInput,
    options?: RequestExtraOptions
  ): Promise<Charge>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Charge> {
    return this.Send<Charge>('GET', `/charges/${id}`, params, options);
  }
}
