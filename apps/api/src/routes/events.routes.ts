import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { Logger } from '../utils/Logger';
import { ParseCreatedFilter, ParseQueryArray } from '../utils/ListHelper';
import { RequirePlatform } from '../middleware/Authorization';

import { eventModule } from '../Modules';

const router = express.Router();

/**
 * GET /v1/events/:id
 * Retrieve an event
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const eventId = req.params.id;
    const platformAccountId = req.user.account;

    Logger.info('Retrieving event', { eventId, accountId: platformAccountId });

    const event = await eventModule.GetOwnedEvent(eventId, platformAccountId);

    Logger.info('Event retrieved successfully', { eventId });
    res.json(event);
  })
);

/**
 * GET /v1/events
 * List all events
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const startingAfter = req.query.starting_after as string | undefined;
    const endingBefore = req.query.ending_before as string | undefined;
    const created = ParseCreatedFilter(req.query as Record<string, unknown>);
    const relatedObject =
      (req.query.related_object as string | undefined) || undefined;
    const type = req.query.type as string | undefined;
    const types = ParseQueryArray(req.query.types);

    Logger.info('Listing events', {
      accountId: platformAccountId,
      limit,
      startingAfter,
      endingBefore,
      relatedObject,
      type,
      types,
    });

    // Query events directly by platform_account
    const result = await eventModule.ListEventsByPlatform({
      platformAccount: platformAccountId,
      limit,
      startingAfter,
      endingBefore,
      created,
      relatedObject,
      type,
      types,
    });

    res.json(result);
  })
);

export default router;
