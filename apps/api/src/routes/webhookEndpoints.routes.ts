import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter } from '../utils/ListHelper';

import { ValidateRequest } from '../middleware/ValidateRequest';
import { RequirePlatform } from '../middleware/Authorization';

import {
  CreateWebhookEndpointSchema,
  UpdateWebhookEndpointSchema,
} from '@zoneless/shared-schemas';
import { webhookEndpointModule } from '../Modules';

const router = express.Router();

/**
 * POST /v1/webhook_endpoints
 * Create a webhook endpoint
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateWebhookEndpointSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Creating webhook endpoint', {
      url: req.body.url,
      events: req.body.enabled_events,
    });

    const webhookEndpoint = await webhookEndpointModule.CreateWebhookEndpoint(
      platformAccountId,
      req.body
    );

    Logger.info('Webhook endpoint created successfully', {
      webhookEndpointId: webhookEndpoint.id,
    });

    res.json(webhookEndpoint);
  })
);

/**
 * GET /v1/webhook_endpoints
 * List all webhook endpoints
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Listing webhook endpoints', {
      accountId: platformAccountId,
    });

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);

    const result = await webhookEndpointModule.ListWebhookEndpoints({
      account: platformAccountId,
      limit,
      startingAfter,
      endingBefore,
      created,
    });

    Logger.info('Webhook endpoints listed successfully', {
      accountId: platformAccountId,
      count: result.data.length,
      hasMore: result.has_more,
    });

    res.json(result);
  })
);

/**
 * GET /v1/webhook_endpoints/:id
 * Retrieve a webhook endpoint
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Get internal record for authorization check
    await webhookEndpointModule.GetOwnedWebhookEndpoint(id, platformAccountId);

    // Return public type (without internal fields or secret)
    const publicEndpoint = await webhookEndpointModule.GetWebhookEndpointPublic(
      id
    );
    res.json(publicEndpoint);
  })
);

/**
 * POST /v1/webhook_endpoints/:id
 * Update a webhook endpoint
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateWebhookEndpointSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the endpoint exists and belongs to this platform
    await webhookEndpointModule.GetOwnedWebhookEndpoint(id, platformAccountId);

    Logger.info('Updating webhook endpoint', {
      webhookEndpointId: id,
      fields: Object.keys(req.body),
    });

    const updatedEndpoint = await webhookEndpointModule.UpdateWebhookEndpoint(
      id,
      req.body
    );

    Logger.info('Webhook endpoint updated successfully', {
      webhookEndpointId: updatedEndpoint.id,
    });

    res.json(updatedEndpoint);
  })
);

/**
 * DELETE /v1/webhook_endpoints/:id
 * Delete a webhook endpoint
 */
router.delete(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the endpoint exists and belongs to this platform
    await webhookEndpointModule.GetOwnedWebhookEndpoint(id, platformAccountId);

    Logger.info('Deleting webhook endpoint', { webhookEndpointId: id });

    const result = await webhookEndpointModule.DeleteWebhookEndpoint(id);

    Logger.info('Webhook endpoint deleted successfully', {
      webhookEndpointId: id,
    });

    res.json(result);
  })
);

export default router;
