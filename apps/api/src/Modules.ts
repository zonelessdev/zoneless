/**
 * The modules of the API, each built once with everything it needs. A route
 * takes a module from here and does not build one of its own, so a module
 * does the same wherever it is used. Add a new module here.
 */
import { db } from './modules/Database';
import { AccountModule } from './modules/Account';
import { AccountLinkModule } from './modules/AccountLink';
import { ApiKeyModule } from './modules/ApiKey';
import { BalanceModule } from './modules/Balance';
import { BalanceTransactionModule } from './modules/BalanceTransaction';
import { ChargeModule } from './modules/Charge';
import { CheckoutDiscountModule } from './modules/CheckoutDiscount';
import { CheckoutPaymentModule } from './modules/CheckoutPayment';
import { CheckoutSessionModule } from './modules/CheckoutSession';
import { CouponModule } from './modules/Coupon';
import { CustomerModule } from './modules/Customer';
import { EventModule } from './modules/Event';
import { EventService } from './modules/EventService';
import { ExternalWalletModule } from './modules/ExternalWallet';
import { IdentityLiteModule } from './modules/identity/IdentityLite';
import { IdentityVerificationSessionModule } from './modules/IdentityVerificationSession';
import { InvoiceModule } from './modules/Invoice';
import { InvoiceItemModule } from './modules/InvoiceItem';
import { LoginLinkModule } from './modules/LoginLink';
import { PaymentIntentModule } from './modules/PaymentIntent';
import { PaymentLinkModule } from './modules/PaymentLink';
import { PayoutModule } from './modules/Payout';
import { PersonModule } from './modules/Person';
import { PriceModule } from './modules/Price';
import { ProductModule } from './modules/Product';
import { PromotionCodeModule } from './modules/PromotionCode';
import { ReferenceExpansions } from './modules/ReferenceExpansions';
import { RefundModule } from './modules/Refund';
import { ReportingModule } from './modules/Reporting';
import { SetupModule } from './modules/Setup';
import { SubscriptionModule } from './modules/Subscription';
import { TaxIdModule } from './modules/TaxId';
import { TopUpModule } from './modules/TopUp';
import { TransferModule } from './modules/Transfer';
import { TransferReversalModule } from './modules/TransferReversal';
import { UsageModule } from './modules/Usage';
import { WebhookEndpointModule } from './modules/WebhookEndpoint';

export const eventService = new EventService(db);

export const accountModule = new AccountModule(db, eventService);
export const accountLinkModule = new AccountLinkModule(db);
export const apiKeyModule = new ApiKeyModule(db, eventService);
export const balanceModule = new BalanceModule(db, eventService);
export const balanceTransactionModule = new BalanceTransactionModule(db);
export const eventModule = new EventModule(db);
export const externalWalletModule = new ExternalWalletModule(db, eventService);
export const identityLiteModule = new IdentityLiteModule(db, eventService);
export const loginLinkModule = new LoginLinkModule(db);
export const payoutModule = new PayoutModule(db, eventService);
export const personModule = new PersonModule(db, eventService);
export const reportingModule = new ReportingModule(db);
export const sessionModule = new IdentityVerificationSessionModule(
  db,
  eventService
);
export const setupModule = new SetupModule(db);
export const topUpModule = new TopUpModule(db, eventService);
export const transferModule = new TransferModule(db, eventService);
export const transferReversalModule = new TransferReversalModule(
  db,
  eventService,
  transferModule,
  balanceModule
);
export const usageModule = new UsageModule(db);
export const webhookEndpointModule = new WebhookEndpointModule(db);

export const customerModule = new CustomerModule(db, eventService);
export const taxIdModule = new TaxIdModule(db, eventService, customerModule);
export const productModule = new ProductModule(db, eventService);
export const priceModule = new PriceModule(db, eventService, productModule);
productModule.UsePriceModule(priceModule);
export const couponModule = new CouponModule(db, eventService, productModule);
export const promotionCodeModule = new PromotionCodeModule(
  db,
  eventService,
  couponModule,
  customerModule
);

export const paymentIntentModule = new PaymentIntentModule(
  db,
  eventService,
  customerModule
);
export const chargeModule = new ChargeModule(db, eventService, customerModule);
export const refundModule = new RefundModule(
  db,
  eventService,
  chargeModule,
  paymentIntentModule,
  balanceModule,
  externalWalletModule
);
export const references = new ReferenceExpansions(db, chargeModule);
export const invoiceItemModule = new InvoiceItemModule(
  db,
  eventService,
  customerModule,
  priceModule
);
export const invoiceModule = new InvoiceModule(
  db,
  eventService,
  customerModule,
  invoiceItemModule,
  paymentIntentModule,
  chargeModule,
  priceModule
);
export const subscriptionModule = new SubscriptionModule(
  db,
  eventService,
  customerModule,
  priceModule,
  invoiceModule
);
export const checkoutDiscountModule = new CheckoutDiscountModule(
  db,
  couponModule,
  promotionCodeModule
);
export const checkoutSessionModule = new CheckoutSessionModule(
  db,
  eventService,
  priceModule,
  productModule,
  customerModule,
  paymentIntentModule,
  checkoutDiscountModule
);
export const paymentLinkModule = new PaymentLinkModule(
  db,
  eventService,
  priceModule,
  productModule,
  checkoutSessionModule
);
export const checkoutPaymentModule = new CheckoutPaymentModule(
  db,
  checkoutSessionModule,
  externalWalletModule,
  productModule,
  paymentIntentModule,
  chargeModule,
  paymentLinkModule,
  undefined,
  customerModule,
  subscriptionModule,
  balanceModule,
  checkoutDiscountModule
);
