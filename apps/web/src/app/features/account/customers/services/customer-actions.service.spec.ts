/** @jest-environment node */

import { Injector } from '@angular/core';
import type { Customer } from '@zoneless/shared-types';
import { CustomerActionsService } from './customer-actions.service';
import type { TaxIdRow } from '../util/tax-ids';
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

  describe('saving the tax IDs of a customer', () => {
    const TaxIds = (...values: string[]) =>
      ({
        ...customer,
        tax_ids: {
          data: values.map((value) => ({
            id: `txi_z_${value}`,
            type: 'us_ein',
            value,
          })),
        },
      } as unknown as Customer);
    const editing = TaxIds('47-3916825', '47-3916826');
    const [first] = editing.tax_ids?.data ?? [];

    function Save(now: Customer, entered: TaxIdRow[]) {
      const service = {
        UpdateCustomer: jest.fn().mockResolvedValue(now),
        GetCustomer: jest.fn().mockResolvedValue(customer),
        CreateTaxId: jest.fn(),
        DeleteTaxId: jest.fn(),
      };
      const { actions } = Build(service);
      actions.panel.OpenEdit(editing);
      const saved = actions.panel.Save({ fields: {}, taxIds: entered });
      return saved.then(() => service);
    }

    it('deletes those taken out and adds those entered', async () => {
      const service = await Save(editing, [
        first,
        { type: 'us_ein', value: '473916827' },
        { type: '', value: '' },
      ]);

      expect(service.DeleteTaxId.mock.calls).toEqual([
        [customer.id, 'txi_z_47-3916826'],
      ]);
      expect(service.CreateTaxId.mock.calls).toEqual([
        [customer.id, { type: 'us_ein', value: '47-3916827' }],
      ]);
      expect(service.GetCustomer).toHaveBeenCalled();
    });

    it('does again only what a failure left to do', async () => {
      const service = await Save(TaxIds('47-3916825', '47-3916827'), [
        first,
        { type: 'us_ein', value: '47-3916827' },
        { type: 'us_ein', value: '47-3916828' },
      ]);

      expect(service.DeleteTaxId).not.toHaveBeenCalled();
      expect(service.CreateTaxId.mock.calls).toEqual([
        [customer.id, { type: 'us_ein', value: '47-3916828' }],
      ]);
    });

    it('changes nothing when they are as they were', async () => {
      const service = await Save(editing, editing.tax_ids?.data ?? []);

      expect(service.DeleteTaxId).not.toHaveBeenCalled();
      expect(service.CreateTaxId).not.toHaveBeenCalled();
    });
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
