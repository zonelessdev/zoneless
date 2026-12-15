import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';

import { ValidateRequest } from '../middleware/ValidateRequest';
import { RateLimiters } from '../middleware/RateLimiter';
import {
  ApplyPromotionCodeInput,
  ApplyPromotionCodeSchema,
  ConfirmCheckoutPaymentInput,
  ConfirmCheckoutPaymentSchema,
  PrepareCheckoutPaymentSchema,
} from '@zoneless/shared-schemas';
import { checkoutPaymentModule, paymentLinkModule } from '../Modules';

const router = express.Router();

/**
 * POST /v1/payment_pages/from_payment_link/:urlSlug
 * Create a Checkout Session from a payment link
 */
router.post(
  '/from_payment_link/:urlSlug',
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const session = await paymentLinkModule.OpenPaymentLink(req.params.urlSlug);
    res.status(201).json(session);
  })
);

/**
 * GET /v1/payment_pages/:urlSlug
 * Retrieve the Checkout Session a hosted checkout page shows
 *
 * Public: the slug in the path cannot be guessed, and is the credential.
 */
router.get(
  '/:urlSlug',
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const session = await checkoutPaymentModule.GetPaymentPageSession(
      req.params.urlSlug
    );
    res.json(session);
  })
);

/**
 * POST /v1/payment_pages/:urlSlug/promotion_code
 * Use the promotion code a buyer enters, or take it away
 *
 * Limited as signing in is, so that codes cannot be guessed at.
 */
router.post(
  '/:urlSlug/promotion_code',
  RateLimiters.promotionCodes,
  ValidateRequest(ApplyPromotionCodeSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { code } = req.body as ApplyPromotionCodeInput;
    res.json(
      await checkoutPaymentModule.ApplyPromotionCode(req.params.urlSlug, code)
    );
  })
);

/**
 * POST /v1/payment_pages/:urlSlug/prepare
 * Build the unsigned transaction that pays a Checkout Session
 */
router.post(
  '/:urlSlug/prepare',
  ValidateRequest(PrepareCheckoutPaymentSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const {
      payer_wallet: payerWallet,
      email,
      name,
      business_name: businessName,
      phone,
      address,
      shipping_address: shippingAddress,
      tax_id: taxId,
      custom_fields: customFields,
      terms_of_service_accepted: termsOfServiceAccepted,
    } = req.body;

    const prepared = await checkoutPaymentModule.PreparePayment(
      req.params.urlSlug,
      payerWallet,
      {
        email,
        name,
        business_name: businessName,
        phone,
        address,
        shipping_address: shippingAddress,
        tax_id: taxId,
        custom_fields: customFields,
        terms_of_service_accepted: termsOfServiceAccepted,
      }
    );
    res.json(prepared);
  })
);

/**
 * POST /v1/payment_pages/:urlSlug/confirm
 * Complete a Checkout Session from the transaction that paid it
 */
router.post(
  '/:urlSlug/confirm',
  ValidateRequest(ConfirmCheckoutPaymentSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const {
      signature,
      signed_transaction: signedTransaction,
      already_subscribed: alreadySubscribed,
      subscription_step: subscriptionStep,
    } = req.body as ConfirmCheckoutPaymentInput;

    const session = await checkoutPaymentModule.ConfirmPayment(
      req.params.urlSlug,
      signature,
      {
        signed_transaction: signedTransaction,
        already_subscribed: alreadySubscribed,
        subscription_step: subscriptionStep,
      }
    );
    res.json(session);
  })
);

export default router;
