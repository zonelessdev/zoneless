import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter } from '../utils/ListHelper';

import { ValidateRequest } from '../middleware/ValidateRequest';
import { RequirePlatform } from '../middleware/Authorization';

import {
  CreateCheckoutSessionSchema,
  UpdateCheckoutSessionSchema,
  ExpireCheckoutSessionSchema,
} from '@zoneless/shared-schemas';
import { ExpansionField, RegisterExpansions } from '../utils/Expand';
import {
  checkoutSessionModule,
  couponModule,
  customerModule,
  invoiceModule,
  paymentIntentModule,
  paymentLinkModule,
  priceModule,
  promotionCodeModule,
  references,
  subscriptionModule,
} from '../Modules';

const router = express.Router();

const Included = (
  sourcePath: string,
  targetObject: string
): ExpansionField => ({
  sourcePath,
  targetObject,
  embeddedList: true,
  BatchLoad: async () => new Map(),
});

// The line item of a Checkout Session.
RegisterExpansions('item', {
  discounts: Included('discounts', 'discount'),
  price: {
    sourcePath: 'price',
    targetObject: 'price',
    BatchLoad: (ids, ctx) => priceModule.BatchGet(ids, ctx.platformAccount),
  },
});

RegisterExpansions('checkout.session', {
  'automatic_tax.liability.account': references.Account(
    'automatic_tax.liability.account'
  ),
  'invoice_creation.invoice_data.issuer.account': references.Account(
    'invoice_creation.invoice_data.issuer.account'
  ),
  // A response always has these in full. They are named for what is in them.
  line_items: Included('line_items', 'item'),
  'total_details.breakdown': Included('total_details.breakdown', 'breakdown'),
  'discounts.coupon': {
    sourcePath: 'discounts.coupon',
    targetObject: 'coupon',
    BatchLoad: (ids, ctx) => couponModule.BatchGet(ids, ctx.platformAccount),
  },
  'discounts.promotion_code': {
    sourcePath: 'discounts.promotion_code',
    targetObject: 'promotion_code',
    BatchLoad: (ids, ctx) =>
      promotionCodeModule.BatchGet(ids, ctx.platformAccount),
  },
  customer: {
    sourcePath: 'customer',
    targetObject: 'customer',
    BatchLoad: (ids, ctx) => customerModule.BatchGet(ids, ctx.platformAccount),
  },
  invoice: {
    sourcePath: 'invoice',
    targetObject: 'invoice',
    BatchLoad: (ids, ctx) => invoiceModule.BatchGet(ids, ctx.platformAccount),
  },
  payment_intent: {
    sourcePath: 'payment_intent',
    targetObject: 'payment_intent',
    BatchLoad: (ids, ctx) =>
      paymentIntentModule.BatchGet(ids, ctx.platformAccount),
  },
  payment_link: {
    sourcePath: 'payment_link',
    targetObject: 'payment_link',
    BatchLoad: (ids, ctx) =>
      paymentLinkModule.BatchGet(ids, ctx.platformAccount),
  },
  subscription: {
    sourcePath: 'subscription',
    targetObject: 'subscription',
    BatchLoad: (ids, ctx) =>
      subscriptionModule.BatchGet(ids, ctx.platformAccount),
  },
});

/**
 * POST /v1/checkout/sessions
 * Create a Checkout Session
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateCheckoutSessionSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Creating checkout session', {
      platformAccountId,
      fields: Object.keys(req.body),
    });

    const session = await checkoutSessionModule.CreateCheckoutSession(
      platformAccountId,
      req.body
    );

    Logger.info('Checkout session created successfully', {
      checkoutSessionId: session.id,
    });

    res.json(session);
  })
);

/**
 * POST /v1/checkout/sessions/:id
 * Update a Checkout Session
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateCheckoutSessionSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    await checkoutSessionModule.GetOwnedCheckoutSession(id, platformAccountId);

    Logger.info('Updating checkout session', {
      checkoutSessionId: id,
      fields: Object.keys(req.body),
    });

    const updatedSession = await checkoutSessionModule.UpdateCheckoutSession(
      id,
      req.body
    );

    Logger.info('Checkout session updated successfully', {
      checkoutSessionId: updatedSession.id,
    });

    res.json(updatedSession);
  })
);

/**
 * GET /v1/checkout/sessions/:id
 * Retrieve a Checkout Session
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    const session = await checkoutSessionModule.GetOwnedCheckoutSession(
      id,
      platformAccountId
    );

    res.json(session);
  })
);

/**
 * POST /v1/checkout/sessions/:id/expire
 * Expire a Checkout Session
 */
router.post(
  '/:id/expire',
  RequirePlatform(),
  ValidateRequest(ExpireCheckoutSessionSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    await checkoutSessionModule.GetOwnedCheckoutSession(id, platformAccountId);

    Logger.info('Expiring checkout session', { checkoutSessionId: id });

    const expiredSession = await checkoutSessionModule.ExpireCheckoutSession(
      id
    );

    Logger.info('Checkout session expired successfully', {
      checkoutSessionId: id,
    });

    res.json(expiredSession);
  })
);

/**
 * GET /v1/checkout/sessions/:id/line_items
 * Retrieve a Checkout Session's line items
 */
router.get(
  '/:id/line_items',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    const session = await checkoutSessionModule.GetOwnedCheckoutSession(
      id,
      platformAccountId
    );

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;

    const result = checkoutSessionModule.ListLineItems(session, {
      limit,
      startingAfter,
      endingBefore,
    });

    res.json(result);
  })
);

/**
 * GET /v1/checkout/sessions
 * List all Checkout Sessions
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Listing checkout sessions', { platformAccountId });

    //Parse query parameters
    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);

    const customer = req.query.customer as string | undefined;
    const customerAccount = req.query.customer_account as string | undefined;
    const customerDetailsEmail = (
      req.query.customer_details as { email?: string } | undefined
    )?.email;
    const paymentIntent = req.query.payment_intent as string | undefined;
    const paymentLink = req.query.payment_link as string | undefined;
    const status = req.query.status as
      | 'complete'
      | 'expired'
      | 'open'
      | undefined;
    const subscription = req.query.subscription as string | undefined;

    const result = await checkoutSessionModule.ListCheckoutSessions({
      account: platformAccountId,
      limit,
      startingAfter,
      endingBefore,
      created,
      customer,
      customer_account: customerAccount,
      customer_details: customerDetailsEmail
        ? { email: customerDetailsEmail }
        : undefined,
      payment_intent: paymentIntent,
      payment_link: paymentLink,
      status,
      subscription,
    });

    Logger.info('Checkout sessions listed successfully', {
      platformAccountId,
      count: result.data.length,
      hasMore: result.has_more,
    });

    res.json(result);
  })
);

export default router;
