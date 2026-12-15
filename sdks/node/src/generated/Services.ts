// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run node-sdk:generate` after the spec changes.

import type { HttpClient } from '../HttpClient';
import { AccountLinks } from './AccountLinks';
import { Accounts } from '../resources/Accounts';
import { BalanceResource } from './BalanceResource';
import { BalanceTransactions } from './BalanceTransactions';
import { Billing } from './Billing';
import { Charges } from './Charges';
import { Coupons } from './Coupons';
import { Customers } from './Customers';
import { Events } from './Events';
import { InvoiceItems } from './InvoiceItems';
import { Invoices } from './Invoices';
import { PaymentIntents } from './PaymentIntents';
import { PaymentLinks } from './PaymentLinks';
import { Payouts } from '../resources/Payouts';
import { Prices } from './Prices';
import { Products } from './Products';
import { PromotionCodes } from './PromotionCodes';
import { Refunds } from '../resources/Refunds';
import { SubscriptionItems } from './SubscriptionItems';
import { Subscriptions } from './Subscriptions';
import { TopUps } from './TopUps';
import { Transfers } from './Transfers';
import { WebhookEndpoints } from './WebhookEndpoints';
import { Checkout } from './Checkout';
import { Identity } from './Identity';

export abstract class Services {
  readonly accountLinks: AccountLinks;
  readonly accounts: Accounts;
  readonly balance: BalanceResource;
  readonly balanceTransactions: BalanceTransactions;
  readonly billing: Billing;
  readonly charges: Charges;
  readonly coupons: Coupons;
  readonly customers: Customers;
  readonly events: Events;
  readonly invoiceItems: InvoiceItems;
  readonly invoices: Invoices;
  readonly paymentIntents: PaymentIntents;
  readonly paymentLinks: PaymentLinks;
  readonly payouts: Payouts;
  readonly prices: Prices;
  readonly products: Products;
  readonly promotionCodes: PromotionCodes;
  readonly refunds: Refunds;
  readonly subscriptionItems: SubscriptionItems;
  readonly subscriptions: Subscriptions;
  readonly topups: TopUps;
  readonly transfers: Transfers;
  readonly webhookEndpoints: WebhookEndpoints;
  readonly checkout: Checkout;
  readonly identity: Identity;

  constructor(client: HttpClient) {
    this.accountLinks = new AccountLinks(client);
    this.accounts = new Accounts(client);
    this.balance = new BalanceResource(client);
    this.balanceTransactions = new BalanceTransactions(client);
    this.billing = new Billing(client);
    this.charges = new Charges(client);
    this.coupons = new Coupons(client);
    this.customers = new Customers(client);
    this.events = new Events(client);
    this.invoiceItems = new InvoiceItems(client);
    this.invoices = new Invoices(client);
    this.paymentIntents = new PaymentIntents(client);
    this.paymentLinks = new PaymentLinks(client);
    this.payouts = new Payouts(client);
    this.prices = new Prices(client);
    this.products = new Products(client);
    this.promotionCodes = new PromotionCodes(client);
    this.refunds = new Refunds(client);
    this.subscriptionItems = new SubscriptionItems(client);
    this.subscriptions = new Subscriptions(client);
    this.topups = new TopUps(client);
    this.transfers = new Transfers(client);
    this.webhookEndpoints = new WebhookEndpoints(client);
    this.checkout = new Checkout(client);
    this.identity = new Identity(client);
  }
}
