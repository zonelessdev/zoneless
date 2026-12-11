import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { Logger } from '../utils/Logger';

import { sessionModule } from '../Modules';

const router = express.Router();

/**
 * POST /v1/identity/webhooks/didit
 * Receive a webhook from Didit
 *
 * Public: the signature is checked against the webhook secret the platform
 * gave for Didit.
 */
router.post(
  '/didit',
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    Logger.info('Received Didit identity webhook', {
      sessionId: body.session_id,
      status: body.status,
      webhookType: body.webhook_type,
      trigger: body.trigger,
    });

    await sessionModule.HandleDiditWebhook(body, {
      signatureV2:
        (req.get('X-Signature-V2') as string | undefined) ??
        (req.get('x-signature-v2') as string | undefined) ??
        null,
      signatureSimple:
        (req.get('X-Signature-Simple') as string | undefined) ??
        (req.get('x-signature-simple') as string | undefined) ??
        null,
      timestamp:
        (req.get('X-Timestamp') as string | undefined) ??
        (req.get('x-timestamp') as string | undefined) ??
        null,
    });

    res.status(200).json({ received: true });
  })
);

export default router;
