import * as express from 'express';
import { AsyncHandler } from '../utils/AsyncHandler';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { Logger } from '../utils/Logger';

import { ValidateQuery, ValidateRequest } from '../middleware/ValidateRequest';
import { RequirePlatform } from '../middleware/Authorization';

import {
  CreateCustomerSchema,
  ListCustomersSchema,
  UpdateCustomerSchema,
} from '@zoneless/shared-schemas';
import { RegisterExpansions } from '../utils/Expand';
import { customerModule, subscriptionModule } from '../Modules';

const router = express.Router();

RegisterExpansions('customer', {
  tax_ids: {
    sourcePath: 'tax_ids',
    targetObject: 'tax_id',
    embeddedList: true,
    BatchLoad: async () => new Map(),
  },
});

/**
 * POST /v1/customers
 * Create a customer
 */
router.post(
  '/',
  RequirePlatform(),
  ValidateRequest(CreateCustomerSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Creating customer', {
      platformAccountId,
      fields: Object.keys(req.body),
    });

    const customer = await customerModule.CreateCustomer(
      platformAccountId,
      req.body
    );

    Logger.info('Customer created successfully', {
      customerId: customer.id,
    });

    res.json(customer);
  })
);

/**
 * POST /v1/customers/:id
 * Update a customer
 */
router.post(
  '/:id',
  RequirePlatform(),
  ValidateRequest(UpdateCustomerSchema),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the API key exists and belongs to this platform
    await customerModule.GetOwnedCustomer(id, platformAccountId);

    Logger.info('Updating Customer', {
      customerId: id,
      fields: Object.keys(req.body),
    });

    const updatedCustomer = await customerModule.UpdateCustomer(id, req.body);

    Logger.info('Customer updated successfully', {
      customerId: updatedCustomer.id,
    });

    res.json(updatedCustomer);
  })
);

/**
 * GET /v1/customers/:id
 * Retrieve a customer
 */
router.get(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    const customer = await customerModule.GetCustomer(id);

    if (!customer) {
      const deleted = await customerModule.GetDeletedCustomer(
        id,
        platformAccountId
      );
      if (deleted) {
        res.json(deleted);
        return;
      }
      throw AppError.Missing(ERRORS.CUSTOMER_NOT_FOUND, id);
    }

    // Verify the API key belongs to this platform
    if (customer.platform_account !== platformAccountId) {
      throw AppError.Missing(ERRORS.CUSTOMER_NOT_FOUND, id);
    }

    res.json(customer);
  })
);

/**
 * DELETE /v1/customers/:id
 * Delete a customer
 */
router.delete(
  '/:id',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;
    const id = req.params.id;

    // Verify the API key exists and belongs to this platform
    await customerModule.GetOwnedCustomer(id, platformAccountId);

    Logger.info('Deleting Customer', { customerId: id });

    await subscriptionModule.CancelForCustomer(id);
    const result = await customerModule.DeleteCustomer(id);

    Logger.info('Customer deleted successfully', { customerId: id });

    res.json(result);
  })
);

/**
 * GET /v1/customers
 * List all customers
 */
router.get(
  '/',
  RequirePlatform(),
  AsyncHandler(async (req: express.Request, res: express.Response) => {
    const platformAccountId = req.user.account;

    Logger.info('Listing customers', { platformAccountId });

    const query = ValidateQuery(ListCustomersSchema, req);

    const result = await customerModule.ListCustomers({
      account: platformAccountId,
      limit: query.limit ?? 10,
      startingAfter: query.starting_after,
      endingBefore: query.ending_before,
      created: query.created,
      email: query.email,
      test_clock: query.test_clock,
    });

    Logger.info('Customers listed successfully', {
      platformAccountId,
      count: result.data.length,
      hasMore: result.has_more,
    });

    res.json(result);
  })
);

export default router;
