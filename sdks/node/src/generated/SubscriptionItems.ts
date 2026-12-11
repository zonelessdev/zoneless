// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type {
  SubscriptionItem,
  SubscriptionItemDeleted,
} from '@zoneless/shared-types';
import type { RequestExtraOptions } from '../HttpClient';
import type { ApiListPromise } from '../ListPromise';
import { BaseResource } from '../resources/Base';
import type {
  CreateSubscriptionItemInput,
  DeleteSubscriptionItemInput,
  ListSubscriptionItemsInput,
  RetrieveSubscriptionItemInput,
  UpdateSubscriptionItemInput,
} from './Inputs';

export class SubscriptionItems extends BaseResource {
  /**
   * Adds a new item to an existing subscription. No existing items will be changed or replaced.
   *
   * @see https://docs.zoneless.com/subscriptionitems/create
   */
  create(
    params: CreateSubscriptionItemInput,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItem> {
    return this.Send<SubscriptionItem>(
      'POST',
      `/subscription_items`,
      params,
      options
    );
  }

  /**
   * Returns the items on a subscription. Items are returned sorted by creation date, with the earliest created items appearing first.
   *
   * @see https://docs.zoneless.com/subscriptionitems/list
   */
  list(
    params: ListSubscriptionItemsInput,
    options?: RequestExtraOptions
  ): ApiListPromise<SubscriptionItem> {
    return this.SendList<SubscriptionItem>(
      `/subscription_items`,
      params,
      options
    );
  }

  /**
   * Updates the price or quantity of an item on a current subscription. Metadata is merged into the values already on the item; every other field is replaced.
   *
   * @see https://docs.zoneless.com/subscriptionitems/update
   */
  update(id: string, options?: RequestExtraOptions): Promise<SubscriptionItem>;
  update(
    id: string,
    params?: UpdateSubscriptionItemInput,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItem>;
  update(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItem> {
    return this.Send<SubscriptionItem>(
      'POST',
      `/subscription_items/${id}`,
      params,
      options
    );
  }

  /**
   * Retrieves the subscription item with the given ID.
   *
   * @see https://docs.zoneless.com/subscriptionitems/retrieve
   */
  retrieve(
    id: string,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItem>;
  retrieve(
    id: string,
    params?: RetrieveSubscriptionItemInput,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItem>;
  retrieve(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItem> {
    return this.Send<SubscriptionItem>(
      'GET',
      `/subscription_items/${id}`,
      params,
      options
    );
  }

  /**
   * Removes an item from the subscription. Removing an item does not cancel the subscription.
   *
   * @see https://docs.zoneless.com/subscriptionitems/delete
   */
  del(
    id: string,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItemDeleted>;
  del(
    id: string,
    params?: DeleteSubscriptionItemInput,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItemDeleted>;
  del(
    id: string,
    params?: object,
    options?: RequestExtraOptions
  ): Promise<SubscriptionItemDeleted> {
    return this.Send<SubscriptionItemDeleted>(
      'DELETE',
      `/subscription_items/${id}`,
      params,
      options
    );
  }
}
