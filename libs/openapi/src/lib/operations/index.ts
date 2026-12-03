import type { ApiOperation } from '../OpenApi';
import { CUSTOMER_OPERATIONS } from './customers';
import { PRICE_OPERATIONS } from './prices';
import { PRODUCT_OPERATIONS } from './products';

export const OPERATIONS: ApiOperation[] = [
  ...CUSTOMER_OPERATIONS,
  ...PRICE_OPERATIONS,
  ...PRODUCT_OPERATIONS,
];
