import type { ApiOperation } from '../OpenApi';
import { CUSTOMER_OPERATIONS } from './customers';

export { CUSTOMER_OPERATIONS };

export const OPERATIONS: ApiOperation[] = [...CUSTOMER_OPERATIONS];
