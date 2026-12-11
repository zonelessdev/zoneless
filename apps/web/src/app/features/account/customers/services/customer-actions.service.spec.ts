/** @jest-environment node */

import { Injector } from '@angular/core';
import type { Customer } from '@zoneless/shared-types';
import { CustomerActionsService } from './customer-actions.service';
import { CustomerService } from '../../../../data';

describe('CustomerActionsService', () => {
  const customer = {
    id: 'cus_z_8Kd2',
    metadata: { tier: 'gold' },
  } as Partial<Customer> as Customer;

  function Build(customerService: Partial<CustomerService>) {
    const actions = Injector.create({
      providers: [
        CustomerActionsService,
        { provide: CustomerService, useValue: customerService },
      ],
    }).get(CustomerActionsService);
    const events: unknown[] = [];
    actions.events$.subscribe((event) => events.push(event));
    return { actions, events };
  }

  it('reports the customer deleted when the API agrees', async () => {
    const { actions, events } = Build({
      DeleteCustomer: jest.fn().mockResolvedValue({ id: customer.id }),
    });

    actions.delete.Open(customer);
    await actions.delete.Confirm();

    expect(actions.delete.open()).toBe(false);
    expect(events).toEqual([{ type: 'deleted', customerId: 'cus_z_8Kd2' }]);
  });

  it('reports nothing, and keeps the dialog open, when the API refuses', async () => {
    const { actions, events } = Build({
      DeleteCustomer: jest
        .fn()
        .mockRejectedValue(new Error('You cannot delete this customer.')),
    });

    actions.delete.Open(customer);
    await actions.delete.Confirm();

    expect(actions.delete.error()).toBe('You cannot delete this customer.');
    expect(actions.delete.open()).toBe(true);
    expect(events).toEqual([]);
  });

  it('reports the customer its panel created', async () => {
    const created = { id: 'cus_z_5Tq9' } as Customer;
    const { actions, events } = Build({
      CreateCustomer: jest.fn().mockResolvedValue(created),
    });

    actions.panel.OpenCreate();
    await actions.panel.Save({ email: 'rosa@example.com' });

    expect(events).toEqual([{ type: 'created', customer: created }]);
  });

  it('sends the metadata that was entered and reports the customer updated', async () => {
    const updated = { ...customer, metadata: { order: '6735' } } as Customer;
    const UpdateCustomer = jest.fn().mockResolvedValue(updated);
    const { actions, events } = Build({ UpdateCustomer });

    actions.metadata.Open(customer);
    actions.metadata.draft.set({ order: '6735' });
    await actions.metadata.Confirm();

    expect(UpdateCustomer).toHaveBeenCalledWith('cus_z_8Kd2', {
      metadata: { tier: '', order: '6735' },
    });
    expect(events).toEqual([{ type: 'updated', customer: updated }]);
  });
});
