/** @jest-environment node */

import { Injector } from '@angular/core';
import { Router } from '@angular/router';
import type { Customer } from '@zoneless/shared-types';
import { CustomerActionsService } from './customer-actions.service';
import { CustomerService } from '../../../../data';

describe('CustomerActionsService', () => {
  const customer = { id: 'cus_z_8Kd2', metadata: {} } as Customer;
  const refused = new Error('You cannot delete this customer.');

  function Build(customerService: Partial<CustomerService>) {
    return Injector.create({
      providers: [
        CustomerActionsService,
        { provide: CustomerService, useValue: customerService },
        { provide: Router, useValue: {} },
      ],
    }).get(CustomerActionsService);
  }

  it('keeps the delete dialog open with what the API said when it refuses', async () => {
    const actions = Build({
      DeleteCustomer: jest.fn().mockRejectedValue(refused),
    });
    const events: unknown[] = [];
    actions.events$.subscribe((event) => events.push(event));

    actions.OpenDelete(customer);
    await actions.ConfirmDelete();

    expect(actions.actionError()).toBe('You cannot delete this customer.');
    expect(actions.deleteDialogOpen()).toBe(true);
    expect(actions.deleting()).toBe(false);
    expect(events).toEqual([]);
  });

  it('keeps the panel open with what the API said when a save fails', async () => {
    const actions = Build({
      CreateCustomer: jest
        .fn()
        .mockRejectedValue(new Error('Invalid email address: nobody')),
    });

    actions.OpenCreate();
    await actions.Save({ email: 'nobody' });

    expect(actions.actionError()).toBe('Invalid email address: nobody');
    expect(actions.panelOpen()).toBe(true);
    expect(actions.panelLoading()).toBe(false);
  });

  it('shows no earlier failure in a dialog opened after it', async () => {
    const actions = Build({
      DeleteCustomer: jest.fn().mockRejectedValue(refused),
    });
    actions.OpenDelete(customer);
    await actions.ConfirmDelete();

    actions.OpenEditMetadata(customer);

    expect(actions.actionError()).toBe('');
  });

  it('closes the dialog and reports the customer deleted when the API agrees', async () => {
    const actions = Build({
      DeleteCustomer: jest.fn().mockResolvedValue({ id: customer.id }),
    });
    const events: unknown[] = [];
    actions.events$.subscribe((event) => events.push(event));

    actions.OpenDelete(customer);
    await actions.ConfirmDelete();

    expect(actions.actionError()).toBe('');
    expect(actions.deleteDialogOpen()).toBe(false);
    expect(events).toEqual([{ type: 'deleted', customerId: 'cus_z_8Kd2' }]);
  });
});
