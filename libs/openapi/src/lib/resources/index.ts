import type { ApiResource } from '../OpenApi';
import { ACCOUNT_LINK_RESOURCE } from './accountLinks';
import { ACCOUNT_RESOURCE } from './accounts';
import { BALANCE_RESOURCE } from './balance';
import { BALANCE_TRANSACTION_RESOURCE } from './balanceTransactions';
import { BILLING_RESOURCE } from './billing';
import { CHARGE_RESOURCE } from './charges';
import { CHECKOUT_SESSION_RESOURCE } from './checkoutSessions';
import { COUPON_RESOURCE } from './coupons';
import { CUSTOMER_RESOURCE } from './customers';
import { EVENT_RESOURCE } from './events';
import { EXTERNAL_ACCOUNT_RESOURCE } from './externalAccounts';
import { IDENTITY_VERIFICATION_SESSION_RESOURCE } from './identityVerificationSessions';
import { INVOICE_ITEM_RESOURCE } from './invoiceItems';
import { INVOICE_RESOURCE } from './invoices';
import { LOGIN_LINK_RESOURCE } from './loginLinks';
import { PAYMENT_INTENT_RESOURCE } from './paymentIntents';
import { PAYMENT_LINK_RESOURCE } from './paymentLinks';
import { PAYOUT_RESOURCE } from './payouts';
import { PERSON_RESOURCE } from './persons';
import { PRICE_RESOURCE } from './prices';
import { PRODUCT_RESOURCE } from './products';
import { PROMOTION_CODE_RESOURCE } from './promotionCodes';
import { REFUND_RESOURCE } from './refunds';
import { SUBSCRIPTION_ITEM_RESOURCE } from './subscriptionItems';
import { SUBSCRIPTION_RESOURCE } from './subscriptions';
import { TAX_ID_RESOURCE } from './taxIds';
import { TOPUP_RESOURCE } from './topups';
import { TRANSFER_REVERSAL_RESOURCE } from './transferReversals';
import { TRANSFER_RESOURCE } from './transfers';
import { WEBHOOK_ENDPOINT_RESOURCE } from './webhookEndpoints';

export const RESOURCES: ApiResource[] = [
  ACCOUNT_LINK_RESOURCE,
  ACCOUNT_RESOURCE,
  BALANCE_RESOURCE,
  BALANCE_TRANSACTION_RESOURCE,
  BILLING_RESOURCE,
  CHARGE_RESOURCE,
  CHECKOUT_SESSION_RESOURCE,
  COUPON_RESOURCE,
  CUSTOMER_RESOURCE,
  EVENT_RESOURCE,
  EXTERNAL_ACCOUNT_RESOURCE,
  IDENTITY_VERIFICATION_SESSION_RESOURCE,
  INVOICE_ITEM_RESOURCE,
  INVOICE_RESOURCE,
  LOGIN_LINK_RESOURCE,
  PAYMENT_INTENT_RESOURCE,
  PAYMENT_LINK_RESOURCE,
  PAYOUT_RESOURCE,
  PERSON_RESOURCE,
  PRICE_RESOURCE,
  PRODUCT_RESOURCE,
  PROMOTION_CODE_RESOURCE,
  REFUND_RESOURCE,
  SUBSCRIPTION_ITEM_RESOURCE,
  SUBSCRIPTION_RESOURCE,
  TAX_ID_RESOURCE,
  TOPUP_RESOURCE,
  TRANSFER_RESOURCE,
  TRANSFER_REVERSAL_RESOURCE,
  WEBHOOK_ENDPOINT_RESOURCE,
];
