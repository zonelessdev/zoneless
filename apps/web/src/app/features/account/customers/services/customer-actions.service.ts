import { inject, Injectable } from '@angular/core';
import type { Customer } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { CustomerService } from '../../../../data';
import {
  CreateCustomerInput,
  UpdateCustomerInput,
} from '@zoneless/shared-schemas';
import { NewTaxIds, type TaxIdRow } from '../util/tax-ids';
import { DialogAction, FormPanel, MetadataEdit } from '../../util/actions';

export type CustomerActionEvent =
  | { type: 'created'; customer: Customer }
  | { type: 'updated'; customer: Customer }
  | { type: 'deleted'; customerId: string };

/** What a person entered to change a customer, whose tax IDs are not fields of it. */
export interface CustomerEdit {
  fields: UpdateCustomerInput;
  taxIds: TaxIdRow[];
}

@Injectable()
export class CustomerActionsService {
  private readonly customerService = inject(CustomerService);

  /** Listen to this in a list (to reload it) or a detail page (to refetch or navigate away). */
  readonly events$ = new Subject<CustomerActionEvent>();

  readonly panel = new FormPanel<Customer, CreateCustomerInput, CustomerEdit>({
    create: async (data) => {
      const customer = await this.customerService.CreateCustomer(data);
      this.events$.next({ type: 'created', customer });
    },
    update: async (editing, { fields, taxIds }) => {
      let customer = await this.customerService.UpdateCustomer(
        editing.id,
        fields
      );
      if (await this.SaveTaxIds(editing, customer, taxIds)) {
        customer = await this.customerService.GetCustomer(editing.id);
      }
      this.events$.next({ type: 'updated', customer });
    },
  });

  readonly delete = new DialogAction<Customer>(async (customer) => {
    await this.customerService.DeleteCustomer(customer.id);
    this.events$.next({ type: 'deleted', customerId: customer.id });
  });

  readonly metadata = new MetadataEdit<Customer>(async (target, metadata) => {
    const customer = await this.customerService.UpdateCustomer(target.id, {
      metadata,
    });
    this.events$.next({ type: 'updated', customer });
  });

  /**
   * Adds and deletes tax IDs so that the customer has those entered, and gives
   * back whether there were any to. What it compares with is the customer as
   * it is now, so saving again after a failure goes on from where it stopped.
   */
  private async SaveTaxIds(
    editing: Customer,
    now: Customer,
    entered: TaxIdRow[]
  ): Promise<boolean> {
    const current = now.tax_ids?.data ?? [];
    const shown = editing.tax_ids?.data ?? [];
    const removed = current.filter(
      ({ id }) =>
        shown.some((taxId) => taxId.id === id) &&
        !entered.some((row) => row.id === id)
    );
    const kept = current.filter((taxId) => !removed.includes(taxId));
    const added = NewTaxIds(entered).filter(
      ({ type, value }) =>
        !kept.some((taxId) => taxId.type === type && taxId.value === value)
    );

    for (const { id } of removed) {
      await this.customerService.DeleteTaxId(editing.id, id);
    }
    for (const taxId of added) {
      await this.customerService.CreateTaxId(editing.id, taxId);
    }
    return removed.length + added.length > 0;
  }
}
