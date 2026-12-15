import * as express from 'express';
import { ServeAlternativePaths } from '../middleware/AlternativePaths';
import { ValidateApiKey } from '../middleware/AuthMiddleware';
import { ExpandResponses } from '../middleware/ExpandResponses';
import { IdempotencyMiddleware } from '../middleware/IdempotencyMiddleware';
import { UsageMiddleware } from '../middleware/UsageMiddleware';

import accountsRouter from './accounts.routes';
import personsRouter from './persons.routes';
import externalAccountsRouter from './externalAccounts.routes';
import accountLinksRouter from './accountLinks.routes';
import loginLinksRouter from './loginLinks.routes';
import transfersRouter from './transfers.routes';
import transferReversalsRouter from './transferReversals.routes';
import payoutsRouter from './payouts.routes';
import balanceRouter from './balance.routes';
import balanceTransactionsRouter from './balanceTransactions.routes';
import topupsRouter from './topups.routes';
import webhookEndpointsRouter from './webhookEndpoints.routes';
import apiKeysRouter from './apiKeys.routes';
import eventsRouter from './events.routes';
import authExchangeRouter from './exchange.routes';
import configRouter from './config.routes';
import setupRouter from './setup.routes';
import operatorRouter from './operator.routes';
import subscriptionsRouter from './subscriptions.routes';
import subscriptionItemsRouter from './subscriptionItems.routes';
import productsRouter from './products.routes';
import pricesRouter from './prices.routes';
import couponsRouter from './coupons.routes';
import promotionCodesRouter from './promotionCodes.routes';
import refundsRouter from './refunds.routes';
import customersRouter from './customers.routes';
import taxIdsRouter from './taxIds.routes';
import checkoutSessionsRouter from './checkoutSessions.routes';
import paymentPagesRouter from './paymentPages.routes';
import paymentLinksRouter from './paymentLinks.routes';
import paymentIntentsRouter from './paymentIntents.routes';
import chargesRouter from './charges.routes';
import invoiceItemsRouter from './invoiceItems.routes';
import invoicesRouter from './invoices.routes';
import reportingRouter from './reporting.routes';
import billingRouter from './billing.routes';
import webhookDeliveriesRouter from './webhookDeliveries.routes';
import telemetryRouter from './telemetry.routes';
import identityVerificationSessionsRouter from './identityVerificationSessions.routes';
import identityWebhooksRouter from './identityWebhooks.routes';
import testHelpersRouter from './testHelpers.routes';

const router = express.Router();

// A path Stripe also serves a resource at is answered by the routes below.
router.use(ServeAlternativePaths);

// --- Public Routes ---
router.use('/auth', authExchangeRouter);
router.use('/config', configRouter);
router.use('/setup', setupRouter);
// Hosted checkout page bootstrap - the unguessable session ID is the credential
router.use('/payment_pages', paymentPagesRouter);
// Inbound identity provider webhooks (signature-verified; no API key)
router.use('/identity/webhooks', identityWebhooksRouter);

// --- Operator Routes ---
// Guarded by the operator API key (managed hosting only)
router.use('/operator', operatorRouter);

// Billing run: operator key (Cloud Scheduler) or platform API key endpoints.
router.use('/billing', billingRouter);

// Webhook delivery retries: operator key (Cloud Scheduler) or platform API key endpoints.
router.use('/webhook_deliveries', webhookDeliveriesRouter);

// --- Authenticated Routes ---
// All routes below this line require an API Key
router.use(ValidateApiKey);

// Record per-platform API usage (operator mode only)
router.use(UsageMiddleware);

// Apply Idempotency to all authenticated routes
router.use(IdempotencyMiddleware);

// Expand what a request names in `expand`, in the response of every route below
router.use(ExpandResponses);

// Account routes (core account operations)
router.use('/accounts', accountsRouter);
// Sub-resources mounted under /accounts
router.use('/accounts', personsRouter);
router.use('/accounts', externalAccountsRouter);
router.use('/accounts', loginLinksRouter);

router.use('/account_links', accountLinksRouter);
router.use('/transfers', transfersRouter);
router.use('/transfers', transferReversalsRouter);
router.use('/payouts', payoutsRouter);
router.use('/balance', balanceRouter);
router.use('/balance_transactions', balanceTransactionsRouter);
router.use('/topups', topupsRouter);
router.use('/webhook_endpoints', webhookEndpointsRouter);
router.use('/api_keys', apiKeysRouter);
router.use('/events', eventsRouter);
router.use('/subscriptions', subscriptionsRouter);
router.use('/subscription_items', subscriptionItemsRouter);
router.use('/products', productsRouter);
router.use('/prices', pricesRouter);
router.use('/coupons', couponsRouter);
router.use('/promotion_codes', promotionCodesRouter);
router.use('/customers', customersRouter);
router.use('/customers', taxIdsRouter);
router.use('/checkout/sessions', checkoutSessionsRouter);
router.use('/payment_links', paymentLinksRouter);
router.use('/payment_intents', paymentIntentsRouter);
router.use('/charges', chargesRouter);
router.use('/refunds', refundsRouter);
router.use('/invoiceitems', invoiceItemsRouter);
router.use('/invoices', invoicesRouter);
router.use('/reporting', reportingRouter);
router.use('/telemetry', telemetryRouter);
router.use('/test_helpers', testHelpersRouter);
router.use(
  '/identity/verification_sessions',
  identityVerificationSessionsRouter
);
export default router;
