// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  CheckoutSession,
  CheckoutSessionLineItem,
  ListResponse,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource, type NoParameters } from '../resources/Base';
import type {
  CreateCheckoutSessionInput,
  ListCheckoutSessionLineItemsInput,
  ListCheckoutSessionsInput,
  RetrieveCheckoutSessionInput,
  UpdateCheckoutSessionInput,
} from './Inputs';

export class CheckoutSessions extends BaseResource {
  /** Creates a Checkout Session object. After creating the Session, redirect your customer to its `url` to begin Checkout. */
  create(
    params: CreateCheckoutSessionInput,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'POST',
      `/checkout/sessions`,
      params,
      options
    );
  }

  /** Returns a list of Checkout Sessions. */
  list(
    params?: ListCheckoutSessionsInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<CheckoutSession>> {
    return this.Send<ListResponse<CheckoutSession>>(
      'GET',
      `/checkout/sessions`,
      params,
      options
    );
  }

  /** Updates a Checkout Session object. You can only update Sessions that are in an `open` state. */
  update(
    id: string,
    params?: UpdateCheckoutSessionInput,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'POST',
      `/checkout/sessions/${id}`,
      params,
      options
    );
  }

  /** Retrieves a Checkout Session object. */
  retrieve(
    id: string,
    params?: RetrieveCheckoutSessionInput,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'GET',
      `/checkout/sessions/${id}`,
      params,
      options
    );
  }

  /** Expires a Checkout Session that is in `open` status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page. */
  expire(id: string, options?: RequestExtraOptions): Promise<CheckoutSession>;
  expire(
    id: string,
    params?: NoParameters,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession>;
  expire(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'POST',
      `/checkout/sessions/${id}/expire`,
      params,
      options
    );
  }

  /** Returns a Checkout Session's line items directly, without expanding `line_items` on the whole Session. */
  listLineItems(
    id: string,
    params?: ListCheckoutSessionLineItemsInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<CheckoutSessionLineItem>> {
    return this.Send<ListResponse<CheckoutSessionLineItem>>(
      'GET',
      `/checkout/sessions/${id}/line_items`,
      params,
      options
    );
  }
}
