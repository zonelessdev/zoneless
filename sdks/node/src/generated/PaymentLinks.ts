// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  CheckoutSessionLineItem,
  PaymentLink,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreatePaymentLinkInput,
  ListPaymentLinkLineItemsInput,
  ListPaymentLinksInput,
  RetrievePaymentLinkInput,
  UpdatePaymentLinkInput,
} from './Inputs';

export class PaymentLinks extends BaseResource {
  /**
   * Creates a payment link.
   *
   * @see https://docs.zoneless.com/payment-links/create
   */
  create(
    params: CreatePaymentLinkInput,
    options?: RequestExtraOptions
  ): Promise<PaymentLink> {
    return this.Send<PaymentLink>('POST', `/payment_links`, params, options);
  }

  /**
   * Returns a list of your payment links.
   *
   * @see https://docs.zoneless.com/payment-links/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<PaymentLink>;
  list(
    params?: ListPaymentLinksInput,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentLink>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentLink> {
    return this.SendList<PaymentLink>(`/payment_links`, params, options);
  }

  /**
   * Updates a payment link.
   *
   * @see https://docs.zoneless.com/payment-links/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<PaymentLink>;
  update(
    id: string,
    params?: UpdatePaymentLinkInput,
    options?: RequestExtraOptions
  ): Promise<PaymentLink>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PaymentLink> {
    return this.Send<PaymentLink>(
      'POST',
      `/payment_links/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves a payment link.
   *
   * @see https://docs.zoneless.com/payment-links/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<PaymentLink>;
  retrieve(
    id: string,
    params?: RetrievePaymentLinkInput,
    options?: RequestExtraOptions
  ): Promise<PaymentLink>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PaymentLink> {
    return this.Send<PaymentLink>(
      'GET',
      `/payment_links/${id}`,
      params,
      options
    );
  }

  /**
   * Returns the full, paginated list of a payment link's line items. The payment link itself includes only the first few.
   *
   * @see https://docs.zoneless.com/payment-links/list-line-items
   */
  listLineItems(
    id: string,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSessionLineItem>;
  listLineItems(
    id: string,
    params?: ListPaymentLinkLineItemsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSessionLineItem>;
  listLineItems(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<CheckoutSessionLineItem> {
    return this.SendList<CheckoutSessionLineItem>(
      `/payment_links/${id}/line_items`,
      params,
      options
    );
  }
}
