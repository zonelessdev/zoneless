// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  PaymentIntent,
  PaymentIntentAmountDetailsLineItem,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CancelPaymentIntentInput,
  CreatePaymentIntentInput,
  ListPaymentIntentLineItemsInput,
  ListPaymentIntentsInput,
  RetrievePaymentIntentInput,
  UpdatePaymentIntentInput,
} from './Inputs';

export class PaymentIntents extends BaseResource {
  /**
   * Creates a PaymentIntent object. After creation, attach a payment method and confirm the PaymentIntent to continue the payment. Create exactly one PaymentIntent per order or checkout session.
   *
   * @see https://docs.zoneless.com/payment-intents/create
   */
  create(
    params: CreatePaymentIntentInput,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent> {
    return this.Send<PaymentIntent>(
      'POST',
      `/payment_intents`,
      params,
      options
    );
  }

  /**
   * Returns a list of PaymentIntents.
   *
   * @see https://docs.zoneless.com/payment-intents/list
   */
  list(options?: RequestExtraOptions): ApiListPromise<PaymentIntent>;
  list(
    params?: ListPaymentIntentsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentIntent>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentIntent> {
    return this.SendList<PaymentIntent>(`/payment_intents`, params, options);
  }

  /**
   * Updates properties on a PaymentIntent object without confirming. A PaymentIntent can only be updated while its status is `requires_payment_method`, `requires_confirmation`, or `requires_action`.
   *
   * @see https://docs.zoneless.com/payment-intents/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<PaymentIntent>;
  update(
    id: string,
    params?: UpdatePaymentIntentInput,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent> {
    return this.Send<PaymentIntent>(
      'POST',
      `/payment_intents/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves the details of a PaymentIntent that has previously been created.
   *
   * @see https://docs.zoneless.com/payment-intents/retrieve
   */
  retrieve(id: string, options?: RequestExtraOptions): Promise<PaymentIntent>;
  retrieve(
    id: string,
    params?: RetrievePaymentIntentInput,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent> {
    return this.Send<PaymentIntent>(
      'GET',
      `/payment_intents/${id}`,
      params,
      options
    );
  }

  /**
   * Cancels a PaymentIntent whose status is `requires_payment_method`, `requires_capture`, `requires_confirmation`, `requires_action`, or (in rare cases) `processing`. After cancellation, no additional charges are made and operations on the PaymentIntent fail with an error.
   *
   * @see https://docs.zoneless.com/payment-intents/cancel
   */
  cancel(id: string, options?: RequestExtraOptions): Promise<PaymentIntent>;
  cancel(
    id: string,
    params?: CancelPaymentIntentInput,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent>;
  cancel(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<PaymentIntent> {
    return this.Send<PaymentIntent>(
      'POST',
      `/payment_intents/${id}/cancel`,
      params,
      options
    );
  }

  /**
   * Lists all line items under `amount_details` for a given PaymentIntent.
   *
   * @see https://docs.zoneless.com/payment-intents/amount-details-line-items
   */
  listAmountDetailsLineItems(
    id: string,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentIntentAmountDetailsLineItem>;
  listAmountDetailsLineItems(
    id: string,
    params?: ListPaymentIntentLineItemsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentIntentAmountDetailsLineItem>;
  listAmountDetailsLineItems(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<PaymentIntentAmountDetailsLineItem> {
    return this.SendList<PaymentIntentAmountDetailsLineItem>(
      `/payment_intents/${id}/amount_details_line_items`,
      params,
      options
    );
  }
}
