import {
  CreateSubscriptionItemSchema,
  DeleteSubscriptionItemSchema,
  ListSubscriptionItemsSchema,
  RetrieveSubscriptionItemSchema,
  UpdateSubscriptionItemSchema,
} from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';

const TAG = 'Subscription Items';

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
  },
  {
    method: 'get',
    path: '/v1/subscription_items/{item}',
    tag: TAG,
    summary: 'Retrieve a subscription item',
    description: 'Retrieves the subscription item with the given ID.',
    query: RetrieveSubscriptionItemSchema,
    response: { type: 'SubscriptionItem' },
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
  },
];
