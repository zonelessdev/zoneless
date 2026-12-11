import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter } from '../utils/ListHelper';

import { ValidateRequest } from '../middleware/ValidateRequest';
import { RequirePlatform } from '../middleware/Authorization';

import {
  CreateApiKeySchema,
  UpdateApiKeySchema,
} from '@zoneless/shared-schemas';
import { apiKeyModule } from '../Modules';

const router = express.Router();

/**
 * POST /v1/api_keys
 * Create an API key
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateApiKeySchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Creating API key', {
      name: req.body.name,
    });

    const result = await apiKeyModule.CreateApiKeyFromInput(
      platformAccountId,
      req.body
    );

    Logger.info('API key created successfully', {
      apiKeyId: result.api_key.id,
    });

    // Return the API key with the plaintext token (shown only once)
    res.status(201).json({
      ...result.api_key,
      plaintext_token: result.plaintext_token,
    });
  })
);

/**
 * GET /v1/api_keys
 * List all API keys
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Listing API keys', {
      accountId: platformAccountId,
    });

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);

    const result = await apiKeyModule.ListApiKeys({
      account: platformAccountId,
      limit,
      startingAfter,
      endingBefore,
      created,
    });

    Logger.info('API keys listed successfully', {
      accountId: platformAccountId,
      count: result.data.length,
      hasMore: result.has_more,
    });

    res.json(result);
  })
);

/**
 * GET /v1/api_keys/:id
 * Retrieve an API key
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    const apiKey = await apiKeyModule.GetOwnedApiKey(id, platformAccountId);

    res.json(apiKey);
  })
);

/**
 * POST /v1/api_keys/:id
 * Update an API key
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateApiKeySchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the API key exists and belongs to this platform
    await apiKeyModule.GetOwnedApiKey(id, platformAccountId);

    Logger.info('Updating API key', {
      apiKeyId: id,
      fields: Object.keys(req.body),
    });

    const updatedApiKey = await apiKeyModule.UpdateApiKey(id, req.body);

    Logger.info('API key updated successfully', {
      apiKeyId: updatedApiKey.id,
    });

    res.json(updatedApiKey);
  })
);

/**
 * DELETE /v1/api_keys/:id
 * Delete an API key
 */
router.delete(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the API key exists and belongs to this platform
    await apiKeyModule.GetOwnedApiKey(id, platformAccountId);

    // Check if this is the last active API key
    const allApiKeysResult = await apiKeyModule.ListApiKeys({
      account: platformAccountId,
      limit: 100, // Get all keys to check
    });
    const activeKeys = allApiKeysResult.data.filter(
      (k) => k.status === 'active'
    );

    if (activeKeys.length === 1 && activeKeys[0].id === id) {
      throw AppError.From(
        ERRORS.INVALID_REQUEST,
        'Cannot delete the last active API key. Create a new key first or deactivate this one instead.'
      );
    }

    Logger.info('Deleting API key', { apiKeyId: id });

    const result = await apiKeyModule.DeleteApiKey(id);

    Logger.info('API key deleted successfully', { apiKeyId: id });

    res.json(result);
  })
);

/**
 * POST /v1/api_keys/:id/roll
 * Roll an API key
 */
router.post(
  '/:id/roll',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the API key exists and belongs to this platform
    const existingApiKey = await apiKeyModule.GetOwnedApiKey(
      id,
      platformAccountId
    );

    Logger.info('Rolling API key', { apiKeyId: id });

    // Create a new API key with the same name, metadata, and livemode
    const result = await apiKeyModule.CreateApiKeyFromInput(
      platformAccountId,
      {
        name: existingApiKey.name,
        metadata: existingApiKey.metadata,
      },
      existingApiKey.livemode
    );

    // Delete the old key
    await apiKeyModule.DeleteApiKey(id);

    Logger.info('API key rolled successfully', {
      oldApiKeyId: id,
      newApiKeyId: result.api_key.id,
    });

    // Return the new API key with the plaintext token
    res.status(201).json({
      ...result.api_key,
      plaintext_token: result.plaintext_token,
      rolled_from: id,
    });
  })
);

export default router;
