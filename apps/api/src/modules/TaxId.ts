/**
 * @fileOverview Methods for the tax IDs of a customer, which are kept on the
 * customer they belong to
 *
 *
 * @module TaxId
 */

import type {
  Customer as CustomerType,
  TaxId,
  TaxIdDeleted,
} from '@zoneless/shared-types';
import {
  CreateCustomerTaxIdInput,
  CreateCustomerTaxIdSchema,
  MAX_TAX_IDS,
  ReadTaxId,
} from '@zoneless/shared-schemas';
import { AppError } from '../utils/AppError';
import { ERRORS } from '../utils/Errors';
import { GenerateId } from '../utils/IdGenerator';
import { ListResult, PageOf, PageOptions } from '../utils/ListHelper';
import { Now } from '../utils/Timestamp';
import { GetAppConfig } from './AppConfig';
import type { CustomerModule } from './Customer';
import type { Database } from './Database';
import type { EventService } from './EventService';
import { ValidateUpdate } from './Util';

const NO_SUCH_CUSTOMER = {
  ...ERRORS.CUSTOMER_NOT_FOUND,
  pathParam: 'customer',
};

/** A tax ID to add. A buyer's at checkout has a type nobody has said. */
export type NewTaxId = Pick<TaxId, 'type' | 'value'>;

const IsSame =
  (one: NewTaxId) =>
  (other: NewTaxId): boolean =>
    one.type === other.type && one.value === other.value;

/**
 * A tax ID of a customer, written as its type is. `param` is the parameter
 * that holds its value, to name if the value is not one of the type.
 */
function TaxIdObject(
  customerId: string,
  { type, value }: NewTaxId,
  param: string
): TaxId {
  const read =
    type === 'unknown' ? { value, country: null } : ReadTaxId(type, value);
  if (!read) {
    throw AppError.OfParameter(
      param,
      ERRORS.TAX_ID_INVALID,
      `Invalid value for ${type}.`
    );
  }
  return {
    id: GenerateId('txi_z'),
    object: 'tax_id',
    country: read.country,
    created: Now(),
    customer: customerId,
    customer_account: null,
    livemode: GetAppConfig().livemode,
    owner: {
      account: null,
      application: null,
      customer: customerId,
      customer_account: null,
      type: 'customer',
    },
    type,
    value: read.value,
    verification: {
      status: 'unavailable',
      verified_address: null,
      verified_name: null,
    },
  };
}

/** The tax IDs a customer is created with. One given twice is added once. */
export function TaxIdsOfNewCustomer(
  customerId: string,
  given: NewTaxId[]
): TaxId[] {
  return given
    .map((each, index) =>
      TaxIdObject(customerId, each, `tax_id_data[${index}][value]`)
    )
    .filter((each, index, all) => all.findIndex(IsSame(each)) === index);
}

export class TaxIdModule {
  constructor(
    private readonly db: Database,
    private readonly eventService: EventService,
    private readonly customerModule: CustomerModule
  ) {}

  /**
   * Add a tax ID to a customer.
   * Emits a 'customer.tax_id.created' event.
   */
  async CreateTaxId(
    customerId: string,
    platformAccountId: string,
    input: CreateCustomerTaxIdInput
  ): Promise<TaxId> {
    const taxId = TaxIdObject(
      customerId,
      ValidateUpdate(CreateCustomerTaxIdSchema, input),
      'value'
    );
    await this.GetCustomer(customerId, platformAccountId);

    // Whether the customer can have the tax ID is part of the write, so that
    // two requests at once cannot both add one where there is room for one.
    const { type, value } = taxId;
    const added = await this.db.FindOneAndUpdateByFilter<CustomerType>(
      'Customers',
      {
        id: customerId,
        'tax_ids.data': { $not: { $elemMatch: { type, value } } },
        [`tax_ids.data.${MAX_TAX_IDS - 1}`]: { $exists: false },
      },
      { $push: { 'tax_ids.data': taxId } }
    );
    if (!added) {
      const customer = await this.GetCustomer(customerId, platformAccountId);
      throw customer.tax_ids?.data.some(IsSame(taxId))
        ? AppError.From(
            ERRORS.INVALID_REQUEST,
            'This customer already has a tax ID of the same type and value.',
            ERRORS.RESOURCE_ALREADY_EXISTS.code
          )
        : AppError.From(
            ERRORS.INVALID_REQUEST,
            `This customer already has ${MAX_TAX_IDS} tax IDs, which is the most it can have.`
          );
    }

    await this.eventService.Emit(
      'customer.tax_id.created',
      platformAccountId,
      taxId
    );
    return taxId;
  }

  /**
   * A tax ID of a customer of the platform. One that is missing, or another
   * customer's, is refused as not found.
   */
  async GetOwnedTaxId(
    id: string,
    customerId: string,
    platformAccountId: string
  ): Promise<TaxId> {
    const customer = await this.GetCustomer(customerId, platformAccountId);
    const taxId = customer.tax_ids?.data.find((each) => each.id === id);
    if (!taxId) {
      throw this.NotFound(id, customerId);
    }
    return taxId;
  }

  /**
   * Delete a tax ID of a customer.
   * Emits a 'customer.tax_id.deleted' event.
   */
  async DeleteTaxId(
    id: string,
    customerId: string,
    platformAccountId: string
  ): Promise<TaxIdDeleted> {
    const taxId = await this.GetOwnedTaxId(id, customerId, platformAccountId);
    const removed = await this.db.FindOneAndUpdateByFilter<CustomerType>(
      'Customers',
      { id: customerId, 'tax_ids.data.id': id },
      { $pull: { 'tax_ids.data': { id } } }
    );
    if (!removed) {
      throw this.NotFound(id, customerId);
    }

    await this.eventService.Emit(
      'customer.tax_id.deleted',
      platformAccountId,
      taxId
    );
    return { id, object: 'tax_id', deleted: true };
  }

  /** List the tax IDs of a customer, in the order they were added. */
  async ListTaxIds(
    customerId: string,
    platformAccountId: string,
    options: PageOptions
  ): Promise<ListResult<TaxId>> {
    const customer = await this.GetCustomer(customerId, platformAccountId);
    return PageOf(
      customer.tax_ids?.data ?? [],
      options,
      `/v1/customers/${customerId}/tax_ids`
    );
  }

  private GetCustomer(
    customerId: string,
    platformAccountId: string
  ): Promise<CustomerType> {
    return this.customerModule.GetOwnedCustomer(
      customerId,
      platformAccountId,
      NO_SUCH_CUSTOMER
    );
  }

  private NotFound(id: string, customerId: string): AppError {
    return AppError.Missing(
      ERRORS.TAX_ID_NOT_FOUND,
      id,
      `Customer ${customerId} does not have the tax ID ${id}`
    );
  }
}
