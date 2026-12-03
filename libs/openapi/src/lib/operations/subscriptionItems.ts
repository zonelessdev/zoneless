import {
  CreateSubscriptionItemSchema,
  DeleteSubscriptionItemSchema,
  ListSubscriptionItemsSchema,
  RetrieveSubscriptionItemSchema,
  UpdateSubscriptionItemSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { PRICE_EXAMPLE } from '../resources/prices';

const TAG = 'Subscription Items';
const EXAMPLE_PATH = { item: 'si_z_9Km2pQxR4vL8nHw' };
const SUBSCRIPTION = 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w';

export const SUBSCRIPTION_ITEM_OPERATIONS: ApiOperation[] = [
  {
    method: 'post',
    path: '/v1/subscription_items',
    tag: TAG,
    summary: 'Create a subscription item',
    description:
      'Adds a new item to an existing subscription. No existing items will be changed or replaced.',
    body: CreateSubscriptionItemSchema,
    response: { type: 'SubscriptionItem' },
    status: 201,
    example: {
      params: {
        subscription: SUBSCRIPTION,
        price: PRICE_EXAMPLE.id,
        quantity: 3,
      },
    },
    returns:
      'The created subscription item object is returned if successful. Otherwise, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/create',
  },
  {
    method: 'post',
    path: '/v1/subscription_items/{item}',
    tag: TAG,
    summary: 'Update a subscription item',
    description:
      'Updates the price or quantity of an item on a current subscription. Metadata is merged into the values already on the item; every other field is replaced.',
    body: UpdateSubscriptionItemSchema,
    response: { type: 'SubscriptionItem' },
    example: { path: EXAMPLE_PATH, params: { quantity: 3 } },
    returns:
      'The updated subscription item object is returned upon success. Otherwise, this call raises an error.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/update',
  },
  {
    method: 'get',
    path: '/v1/subscription_items/{item}',
    tag: TAG,
    summary: 'Retrieve a subscription item',
    description: 'Retrieves the subscription item with the given ID.',
    query: RetrieveSubscriptionItemSchema,
    response: { type: 'SubscriptionItem' },
    example: { path: EXAMPLE_PATH },
    returns:
      'Returns a subscription item if a valid subscription item ID was provided. Raises an error otherwise.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/retrieve',
  },
  {
    method: 'delete',
    path: '/v1/subscription_items/{item}',
    tag: TAG,
    summary: 'Delete a subscription item',
    description:
      'Removes an item from the subscription. Removing an item does not cancel the subscription.',
    body: DeleteSubscriptionItemSchema,
    response: { type: 'SubscriptionItemDeleted' },
    example: { path: EXAMPLE_PATH },
    returns:
      "An object with the deleted subscription item's ID and a deleted flag upon success. Otherwise, this call raises an error, such as if the subscription item has already been deleted.",
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/delete',
  },
  {
    method: 'get',
    path: '/v1/subscription_items',
    tag: TAG,
    summary: 'List all subscription items',
    description:
      'Returns the items on a subscription. Items are returned sorted by creation date, with the earliest created items appearing first.',
    query: ListSubscriptionItemsSchema,
    response: { list: 'SubscriptionItem' },
    example: { params: { subscription: SUBSCRIPTION, limit: 3 } },
    returns:
      'A dictionary with a `data` property that contains an array of up to `limit` subscription items, starting after subscription item `starting_after`. Each entry in the array is a separate subscription item object. If no more items are available, the resulting array is empty.',
    stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items/list',
  },
];
