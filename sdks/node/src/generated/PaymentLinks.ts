// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  CheckoutSessionLineItem,
  ListResponse,
  PaymentLink,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import { BaseResource } from '../resources/Base';
import type {
  CreatePaymentLinkInput,
  ListPaymentLinkLineItemsInput,
  ListPaymentLinksInput,
  RetrievePaymentLinkInput,
  UpdatePaymentLinkInput,
} from './Inputs';

export class PaymentLinks extends BaseResource {
  /** Creates a payment link. */
  create(
    params: CreatePaymentLinkInput,
    options?: RequestExtraOptions
  ): Promise<PaymentLink> {
    return this.Send<PaymentLink>('POST', `/payment_links`, params, options);
  }

  /** Returns a list of your payment links. */
  list(
    params?: ListPaymentLinksInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<PaymentLink>> {
    return this.Send<ListResponse<PaymentLink>>(
      'GET',
      `/payment_links`,
      params,
      options
    );
  }

  /** Updates a payment link. */
  update(
    id: string,
    params?: UpdatePaymentLinkInput,
    options?: RequestExtraOptions
  ): Promise<PaymentLink> {
    return this.Send<PaymentLink>(
      'POST',
      `/payment_links/${id}`,
      params,
      options
    );
  }

  /** Retrieves a payment link. */
  retrieve(
    id: string,
    params?: RetrievePaymentLinkInput,
    options?: RequestExtraOptions
  ): Promise<PaymentLink> {
    return this.Send<PaymentLink>(
      'GET',
      `/payment_links/${id}`,
      params,
      options
    );
  }

  /** Returns the full, paginated list of a payment link's line items. The payment link itself includes only the first few. */
  listLineItems(
    id: string,
    params?: ListPaymentLinkLineItemsInput,
    options?: RequestExtraOptions
  ): Promise<ListResponse<CheckoutSessionLineItem>> {
    return this.Send<ListResponse<CheckoutSessionLineItem>>(
      'GET',
      `/payment_links/${id}/line_items`,
      params,
      options
    );
  }
}
