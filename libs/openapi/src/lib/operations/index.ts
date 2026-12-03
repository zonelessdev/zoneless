import type { ApiOperation } from '../OpenApi';
import { CUSTOMER_OPERATIONS } from './customers';
import { PRICE_OPERATIONS } from './prices';
import { PRODUCT_OPERATIONS } from './products';
import { SUBSCRIPTION_ITEM_OPERATIONS } from './subscriptionItems';
import { SUBSCRIPTION_OPERATIONS } from './subscriptions';

export const OPERATIONS: ApiOperation[] = [
  ...CUSTOMER_OPERATIONS,
  ...PRICE_OPERATIONS,
  ...PRODUCT_OPERATIONS,
  ...SUBSCRIPTION_ITEM_OPERATIONS,
  ...SUBSCRIPTION_OPERATIONS,
];
