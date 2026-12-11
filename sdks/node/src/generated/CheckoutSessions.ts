// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  CheckoutSession,
  CheckoutSessionLineItem,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreateCheckoutSessionInput,
  ListCheckoutSessionLineItemsInput,
  ListCheckoutSessionsInput,
  RetrieveCheckoutSessionInput,
  UpdateCheckoutSessionInput,
} from './Inputs';

export class CheckoutSessions extends BaseResource {
  /**
   * Creates a Checkout Session object. After creating the Session, redirect your customer to its `url` to begin Checkout.
   *
   * @see https://docs.zoneless.com/checkout-sessions/create
   */
  create(options?: RequestExtraOptions): Promise<CheckoutSession>;
  create(
    params?: CreateCheckoutSessionInput,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession>;
  create(
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'POST',
      `/checkout/sessions`,
      params,
      options
    );
  }

  /**
   * Returns a list of Checkout Sessions.
   *
   * @see https://docs.zoneless.com/checkout-sessions/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<CheckoutSession>;
  list(
    params?: ListCheckoutSessionsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSession>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSession> {
    return this.SendList<CheckoutSession>(
      `/checkout/sessions`,
      params,
      options
    );
  }

  /**
   * Updates a Checkout Session object. You can only update Sessions that are in an `open` state.
   *
   * @see https://docs.zoneless.com/checkout-sessions/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<CheckoutSession>;
  update(
    id: string,
    params?: UpdateCheckoutSessionInput,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'POST',
      `/checkout/sessions/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves a Checkout Session object.
   *
   * @see https://docs.zoneless.com/checkout-sessions/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<CheckoutSession>;
  retrieve(
    id: string,
    params?: RetrieveCheckoutSessionInput,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<CheckoutSession> {
    return this.Send<CheckoutSession>(
      'GET',
      `/checkout/sessions/${id}`,
      params,
      options
    );
  }

  /**
   * Expires a Checkout Session that is in `open` status. Once a Session is expired, it can no longer be used to complete a payment and customers can no longer access its Checkout page.
   *
   * @see https://docs.zoneless.com/checkout-sessions/expire
   */
  expire(id: string, options?: RequestExtraOptions): Promise<CheckoutSession>;
  expire(
    id: string,
    params?: RetrieveCheckoutSessionInput,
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

  /**
   * Returns a Checkout Session's line items directly, without expanding `line_items` on the whole Session.
   *
   * @see https://docs.zoneless.com/checkout-sessions/list-line-items
   */
  listLineItems(
    id: string,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSessionLineItem>;
  listLineItems(
    id: string,
    params?: ListCheckoutSessionLineItemsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSessionLineItem>;
  listLineItems(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSessionLineItem> {
    return this.SendList<CheckoutSessionLineItem>(
      `/checkout/sessions/${id}/line_items`,
      params,
      options
    );
  }
}
