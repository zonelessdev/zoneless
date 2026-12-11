import { inject, Injectable } from '@angular/core';
import type { Customer } from '@zoneless/shared-types';
import { Subject } from 'rxjs';
import { CustomerService } from '../../../../data';
import {
  CreateCustomerInput,
  UpdateCustomerInput,
} from '@zoneless/shared-schemas';
import { DialogAction, FormPanel, MetadataEdit } from '../../util/actions';

export type CustomerActionEvent =
  | { type: 'created'; customer: Customer }
  | { type: 'updated'; customer: Customer }
  | { type: 'deleted'; customerId: string };

@Injectable()
export class CustomerActionsService {
  private readonly customerService = inject(CustomerService);

  /** Listen to this in a list (to reload it) or a detail page (to refetch or navigate away). */
  readonly events$ = new Subject<CustomerActionEvent>();

  readonly panel = new FormPanel<
    Customer,
    CreateCustomerInput,
    UpdateCustomerInput
  >({
    create: async (data) => {
      const customer = await this.customerService.CreateCustomer(data);
      this.events$.next({ type: 'created', customer });
    },
    update: async (editing, data) => {
      const customer = await this.customerService.UpdateCustomer(
        editing.id,
        data
      );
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
}
