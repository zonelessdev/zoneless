import { DocSection } from './types';
import { ACCOUNTS_SUBSECTION } from './generated/accounts';
import { ACCOUNT_LINKS_SUBSECTION } from './generated/account-links';
import { LOGIN_LINKS_SUBSECTION } from './generated/login-links';
import { PERSONS_SUBSECTION } from './generated/persons';
import { EXTERNAL_WALLETS_SUBSECTION } from './generated/external-wallets';
import { BALANCE_SUBSECTION } from './generated/balance';
import { BALANCE_TRANSACTIONS_SUBSECTION } from './generated/balance-transactions';
import { CHARGES_SUBSECTION } from './generated/charges';
import { CHECKOUT_SESSIONS_SUBSECTION } from './generated/checkout-sessions';
import { COUPONS_SUBSECTION } from './generated/coupons';
import { CUSTOMERS_SUBSECTION } from './generated/customers';
import { TAX_IDS_SUBSECTION } from './generated/tax-ids';
import { TRANSFER_REVERSALS_SUBSECTION } from './generated/transfer-reversals';
import { TRANSFERS_SUBSECTION } from './generated/transfers';
import { TOPUPS_SUBSECTION } from './generated/topups';
import { PAYOUTS_SUBSECTION } from './generated/payouts';
import { REFUNDS_SUBSECTION } from './generated/refunds';
import { PAYMENT_INTENTS_SUBSECTION } from './generated/payment-intents';
import { PAYMENT_LINKS_SUBSECTION } from './generated/payment-links';
import { PRICES_SUBSECTION } from './generated/prices';
import { PRODUCTS_SUBSECTION } from './generated/products';
import { PROMOTION_CODES_SUBSECTION } from './generated/promotion-codes';
import { SUBSCRIPTIONS_SUBSECTION } from './generated/subscriptions';
import { SUBSCRIPTIONITEMS_SUBSECTION } from './generated/subscriptionitems';
import { INVOICEITEMS_SUBSECTION } from './generated/invoiceitems';
import { INVOICES_SUBSECTION } from './generated/invoices';
import { BILLING_SUBSECTION } from './generated/billing';
import { EVENTS_SUBSECTION } from './generated/events';
import { IDENTITY_VERIFICATION_SESSIONS_SUBSECTION } from './generated/identity-verification-sessions';
import { WEBHOOK_ENDPOINTS_SUBSECTION } from './generated/webhook-endpoints';

export const CORE_RESOURCES_SECTION: DocSection = {
  id: 'core-resources',
  title: 'Core Resources',
  children: [
    BALANCE_SUBSECTION,
    BALANCE_TRANSACTIONS_SUBSECTION,
    CHARGES_SUBSECTION,
    CUSTOMERS_SUBSECTION,
    EVENTS_SUBSECTION,
    PAYMENT_INTENTS_SUBSECTION,
    PAYOUTS_SUBSECTION,
    REFUNDS_SUBSECTION,
  ],
};

export const PRODUCTS_SECTION: DocSection = {
  id: 'products-section',
  title: 'Products',
  children: [
    PRODUCTS_SUBSECTION,
    PRICES_SUBSECTION,
    COUPONS_SUBSECTION,
    PROMOTION_CODES_SUBSECTION,
  ],
};

export const CHECKOUT_SECTION: DocSection = {
  id: 'checkout',
  title: 'Checkout',
  children: [CHECKOUT_SESSIONS_SUBSECTION],
};

export const PAYMENT_LINKS_SECTION: DocSection = {
  id: 'payment-links-section',
  title: 'Payment Links',
  children: [PAYMENT_LINKS_SUBSECTION],
};

export const BILLING_SECTION: DocSection = {
  id: 'billing-section',
  title: 'Billing',
  children: [
    BILLING_SUBSECTION,
    INVOICES_SUBSECTION,
    INVOICEITEMS_SUBSECTION,
    SUBSCRIPTIONS_SUBSECTION,
    SUBSCRIPTIONITEMS_SUBSECTION,
    TAX_IDS_SUBSECTION,
  ],
};

export const CONNECT_SECTION: DocSection = {
  id: 'connect',
  title: 'Connect',
  children: [
    ACCOUNTS_SUBSECTION,
    LOGIN_LINKS_SUBSECTION,
    ACCOUNT_LINKS_SUBSECTION,
    EXTERNAL_WALLETS_SUBSECTION,
    PERSONS_SUBSECTION,
    TOPUPS_SUBSECTION,
    TRANSFERS_SUBSECTION,
    TRANSFER_REVERSALS_SUBSECTION,
  ],
};

export const IDENTITY_SECTION: DocSection = {
  id: 'identity',
  title: 'Identity',
  children: [IDENTITY_VERIFICATION_SESSIONS_SUBSECTION],
};

export const WEBHOOKS_SECTION: DocSection = {
  id: 'webhooks-section',
  title: 'Webhooks',
  children: [WEBHOOK_ENDPOINTS_SUBSECTION],
};

export const API_SECTIONS: DocSection[] = [
  CORE_RESOURCES_SECTION,
  PRODUCTS_SECTION,
  CHECKOUT_SECTION,
  PAYMENT_LINKS_SECTION,
  BILLING_SECTION,
  CONNECT_SECTION,
  IDENTITY_SECTION,
  WEBHOOKS_SECTION,
];
