import { ExpandableSchema } from '@zoneless/shared-schemas';
import type { ApiOperation } from '../OpenApi';
import { ACCOUNT_LINK_OPERATIONS } from './accountLinks';
import { ACCOUNT_OPERATIONS } from './accounts';
import { BALANCE_OPERATIONS, BALANCE_TRANSACTION_OPERATIONS } from './balance';
import { BILLING_OPERATIONS } from './billing';
import { CHARGE_OPERATIONS } from './charges';
import { CHECKOUT_SESSION_OPERATIONS } from './checkoutSessions';
import { COUPON_OPERATIONS } from './coupons';
import { CUSTOMER_OPERATIONS } from './customers';
import { EVENT_OPERATIONS } from './events';
import { EXTERNAL_ACCOUNT_OPERATIONS } from './externalAccounts';
import { IDENTITY_VERIFICATION_SESSION_OPERATIONS } from './identityVerificationSessions';
import { INVOICE_ITEM_OPERATIONS } from './invoiceItems';
import { INVOICE_OPERATIONS } from './invoices';
import { LOGIN_LINK_OPERATIONS } from './loginLinks';
import { PAYMENT_INTENT_OPERATIONS } from './paymentIntents';
import { PAYMENT_LINK_OPERATIONS } from './paymentLinks';
import { PAYOUT_OPERATIONS } from './payouts';
import { PERSON_OPERATIONS } from './persons';
import { PRICE_OPERATIONS } from './prices';
import { PRODUCT_OPERATIONS } from './products';
import { PROMOTION_CODE_OPERATIONS } from './promotionCodes';
import { REFUND_OPERATIONS } from './refunds';
import { SUBSCRIPTION_ITEM_OPERATIONS } from './subscriptionItems';
import { SUBSCRIPTION_OPERATIONS } from './subscriptions';
import { TAX_ID_OPERATIONS } from './taxIds';
import { TOPUP_OPERATIONS } from './topups';
import { TRANSFER_REVERSAL_OPERATIONS } from './transferReversals';
import { TRANSFER_OPERATIONS } from './transfers';
import { WEBHOOK_ENDPOINT_OPERATIONS } from './webhookEndpoints';

/**
 * An operation that declares no parameters still takes `expand`, as every
 * request of Stripe's that reads or writes an object does.
 */
function WithExpand(operation: ApiOperation): ApiOperation {
  const { body, extension, method, query } = operation;
  if (method === 'delete' || extension || body || query) {
    return operation;
  }
  return {
    ...operation,
    [method === 'get' ? 'query' : 'body']: ExpandableSchema,
  };
}

export const OPERATIONS: ApiOperation[] = [
  ...ACCOUNT_LINK_OPERATIONS,
  ...ACCOUNT_OPERATIONS,
  ...BALANCE_OPERATIONS,
  ...BALANCE_TRANSACTION_OPERATIONS,
  ...BILLING_OPERATIONS,
  ...CHARGE_OPERATIONS,
  ...CHECKOUT_SESSION_OPERATIONS,
  ...COUPON_OPERATIONS,
  ...CUSTOMER_OPERATIONS,
  ...EVENT_OPERATIONS,
  ...EXTERNAL_ACCOUNT_OPERATIONS,
  ...IDENTITY_VERIFICATION_SESSION_OPERATIONS,
  ...INVOICE_ITEM_OPERATIONS,
  ...INVOICE_OPERATIONS,
  ...LOGIN_LINK_OPERATIONS,
  ...PAYMENT_INTENT_OPERATIONS,
  ...PAYMENT_LINK_OPERATIONS,
  ...PAYOUT_OPERATIONS,
  ...PERSON_OPERATIONS,
  ...PRICE_OPERATIONS,
  ...PRODUCT_OPERATIONS,
  ...PROMOTION_CODE_OPERATIONS,
  ...REFUND_OPERATIONS,
  ...SUBSCRIPTION_ITEM_OPERATIONS,
  ...SUBSCRIPTION_OPERATIONS,
  ...TAX_ID_OPERATIONS,
  ...TOPUP_OPERATIONS,
  ...TRANSFER_OPERATIONS,
  ...TRANSFER_REVERSAL_OPERATIONS,
  ...WEBHOOK_ENDPOINT_OPERATIONS,
].map(WithExpand);
