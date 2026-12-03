import type { ApiOperation } from '../OpenApi';
import { CHARGE_OPERATIONS } from './charges';
import { CHECKOUT_SESSION_OPERATIONS } from './checkoutSessions';
import { CUSTOMER_OPERATIONS } from './customers';
import { INVOICE_ITEM_OPERATIONS } from './invoiceItems';
import { INVOICE_OPERATIONS } from './invoices';
import { PAYMENT_INTENT_OPERATIONS } from './paymentIntents';
import { PAYMENT_LINK_OPERATIONS } from './paymentLinks';
import { PRICE_OPERATIONS } from './prices';
import { PRODUCT_OPERATIONS } from './products';
import { SUBSCRIPTION_ITEM_OPERATIONS } from './subscriptionItems';
import { SUBSCRIPTION_OPERATIONS } from './subscriptions';

export const OPERATIONS: ApiOperation[] = [
  ...CHARGE_OPERATIONS,
  ...CHECKOUT_SESSION_OPERATIONS,
  ...CUSTOMER_OPERATIONS,
  ...INVOICE_ITEM_OPERATIONS,
  ...INVOICE_OPERATIONS,
  ...PAYMENT_INTENT_OPERATIONS,
  ...PAYMENT_LINK_OPERATIONS,
  ...PRICE_OPERATIONS,
  ...PRODUCT_OPERATIONS,
  ...SUBSCRIPTION_ITEM_OPERATIONS,
  ...SUBSCRIPTION_OPERATIONS,
];
