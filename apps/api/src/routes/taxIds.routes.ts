/**
 * @fileOverview Tax ID routes
 *
 * Handles creating, retrieving, deleting and listing the tax IDs of a
 * customer.
 */

import * as express from 'express';
import {
  CreateCustomerTaxIdSchema,
  ListCustomerTaxIdsSchema,
} from '@zoneless/shared-schemas';
import { RequirePlatform } from '../middleware/Authorization';
import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { AsyncHandler } from '../utils/AsyncHandler';
import { ExpansionField, RegisterExpansions } from '../utils/Expand';
import { Logger } from '../utils/Logger';
import { customerModule, taxIdModule } from '../Modules';

const router = express.Router();

const Customer = (sourcePath: string): ExpansionField => ({
  sourcePath,
  targetObject: 'customer',
  BatchLoad: (ids, ctx) => customerModule.BatchGet(ids, ctx.platformAccount),
});

RegisterExpansions('tax_id', {
  customer: Customer('customer'),
  'owner.customer': Customer('owner.customer'),
});

/**
 * POST /v1/customers/:customer/tax_ids
 * Create a customer tax ID
 */
router.post(
  '/:customer/tax_ids',
  RequirePlatform(),
  ValidateRequest(CreateCustomerTaxIdSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const taxId = await taxIdModule.CreateTaxId(
      req.params.customer,
      req.user.account,
      req.body
    );

    Logger.info('Tax ID created', {
      taxId: taxId.id,
      customerId: req.params.customer,
      type: taxId.type,
    });

    res.json(taxId);
  })
);

/**
 * GET /v1/customers/:customer/tax_ids
 * List all of a customer's tax IDs
 */
router.get(
  '/:customer/tax_ids',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const { limit, starting_after, ending_before } = ValidateQuery(
      ListCustomerTaxIdsSchema,
      req
    );

    res.json(
      await taxIdModule.ListTaxIds(req.params.customer, req.user.account, {
        limit,
        startingAfter: starting_after,
        endingBefore: ending_before,
      })
    );
  })
);

/**
 * GET /v1/customers/:customer/tax_ids/:id
 * Retrieve a customer tax ID
 */
router.get(
  '/:customer/tax_ids/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    res.json(
      await taxIdModule.GetOwnedTaxId(
        req.params.id,
        req.params.customer,
        req.user.account
      )
    );
  })
);

/**
 * DELETE /v1/customers/:customer/tax_ids/:id
 * Delete a customer tax ID
 */
router.delete(
  '/:customer/tax_ids/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const deleted = await taxIdModule.DeleteTaxId(
      req.params.id,
      req.params.customer,
      req.user.account
    );

    Logger.info('Tax ID deleted', {
      taxId: deleted.id,
      customerId: req.params.customer,
    });

    res.json(deleted);
  })
);

export default router;
