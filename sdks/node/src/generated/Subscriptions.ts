// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { Subscription } from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CancelSubscriptionInput,
  CreateSubscriptionInput,
  ListSubscriptionsInput,
  MigrateSubscriptionInput,
  ResumeSubscriptionInput,
  RetrieveSubscriptionInput,
  UpdateSubscriptionInput,
} from './Inputs';

export class Subscriptions extends BaseResource {
  /** Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions. With `collection_method=charge_automatically`, the first invoice is finalized as part of the request, and `payment_behavior` controls what happens if that initial payment fails. */
  create(
    params: CreateSubscriptionInput,
    options?: RequestExtraOptions
  ): Promise<Subscription> {
    return this.Send<Subscription>('POST', `/subscriptions`, params, options);
  }

  /** By default, returns a list of subscriptions that have not been canceled. To list canceled subscriptions, specify `status=canceled`. */
  list(options?: RequestExtraOptions): ApiListPromise<Subscription>;
  list(
    params?: ListSubscriptionsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<Subscription>;
  list(
    params?: object,
    options?: RequestExtraOptions
  ): ApiListPromise<Subscription> {
    return this.SendList<Subscription>(`/subscriptions`, params, options);
  }

  /** Upgrades a subscription's billing mode from classic to flexible. */
  migrate(
    id: string,
    params: MigrateSubscriptionInput,
    options?: RequestExtraOptions
  ): Promise<Subscription> {
    return this.Send<Subscription>(
      'POST',
      `/subscriptions/${id}/migrate`,
      params,
      options
    );
  }

  /** Resumes a paused subscription. Only subscriptions with `collection_method=charge_automatically` can be resumed, and the subscription must be in the `paused` status. */
  resume(id: string, options?: RequestExtraOptions): Promise<Subscription>;
  resume(
    id: string,
    params?: ResumeSubscriptionInput,
    options?: RequestExtraOptions
  ): Promise<Subscription>;
  resume(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Subscription> {
    return this.Send<Subscription>(
      'POST',
      `/subscriptions/${id}/resume`,
      params,
      options
    );
  }

  /** Retrieves the subscription with the given ID. */
  retrieve(id: string, options?: RequestExtraOptions): Promise<Subscription>;
  retrieve(
    id: string,
    params?: RetrieveSubscriptionInput,
    options?: RequestExtraOptions
  ): Promise<Subscription>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Subscription> {
    return this.Send<Subscription>(
      'GET',
      `/subscriptions/${id}`,
      params,
      options
    );
  }

  /** Updates an existing subscription to match the specified parameters. When changing prices or quantities, prorations are created by default; use `proration_behavior` to control or disable this. */
  update(id: string, options?: RequestExtraOptions): Promise<Subscription>;
  update(
    id: string,
    params?: UpdateSubscriptionInput,
    options?: RequestExtraOptions
  ): Promise<Subscription>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Subscription> {
    return this.Send<Subscription>(
      'POST',
      `/subscriptions/${id}`,
      params,
      options
    );
  }

  /** Cancels a customer's subscription immediately. The customer will not be charged again for the subscription. After cancellation, any outstanding invoices remain open and must be paid separately. */
  cancel(id: string, options?: RequestExtraOptions): Promise<Subscription>;
  cancel(
    id: string,
    params?: CancelSubscriptionInput,
    options?: RequestExtraOptions
  ): Promise<Subscription>;
  cancel(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<Subscription> {
    return this.Send<Subscription>(
      'DELETE',
      `/subscriptions/${id}`,
      params,
      options
    );
  }
}
