/** @jest-environment node */

import { Injector, runInInjectionContext } from '@angular/core';
import type { Transfer } from '@zoneless/shared-types';
import { BalanceService, TransferService } from '../../../data';
import { ReverseTransferDialog } from './reverse-transfer-dialog';

describe('ReverseTransferDialog', () => {
  const transfer = {
    id: 'tr_z_1',
    amount: 500,
    amount_reversed: 100,
    currency: 'usdc',
    destination: 'acct_z_seller',
  } as Transfer;

  function Build(available = 1000) {
    const api = {
      CreateReversal: jest.fn().mockResolvedValue({}),
      GetTransfer: jest.fn().mockResolvedValue(transfer),
    };
    const GetBalance = jest.fn().mockResolvedValue({
      available: [{ currency: 'usdc', amount: available }],
    });
    const changed = jest.fn();
    const injector = Injector.create({
      providers: [
        { provide: TransferService, useValue: api },
        { provide: BalanceService, useValue: { GetBalance } },
      ],
    });
    const dialog = runInInjectionContext(
      injector,
      () => new ReverseTransferDialog(changed)
    );
    return { dialog, api, changed, GetBalance };
  }

  it('reverses all that is left unless another amount is entered', async () => {
    const { dialog, api, changed, GetBalance } = Build();

    await dialog.Open(transfer);
    expect(GetBalance).toHaveBeenCalledWith('acct_z_seller');
    expect(dialog.amount()).toBe('4.00');
    expect(dialog.submitLabel()).toBe('Reverse $4.00');
    await dialog.Confirm();

    expect(api.CreateReversal).toHaveBeenCalledWith('tr_z_1', { amount: 400 });
    expect(changed).toHaveBeenCalledWith('tr_z_1');
    expect(dialog.open()).toBe(false);
  });

  it.each([
    ['', false],
    ['0', false],
    ['4.01', false],
    ['1.50', true],
  ])('with %p entered, can be confirmed: %p', async (amount, canSubmit) => {
    const { dialog } = Build();

    await dialog.Open(transfer);
    dialog.amount.set(amount);

    expect(dialog.canSubmit()).toBe(canSubmit);
  });

  it('asks for no more than the account has available', async () => {
    const { dialog } = Build(250);

    await dialog.Open(transfer);
    expect(dialog.isShort()).toBe(true);
    expect(dialog.canSubmit()).toBe(false);

    dialog.amount.set('2.50');
    expect(dialog.isShort()).toBe(false);
    expect(dialog.canSubmit()).toBe(true);
  });

  it('leaves it to the API when the balance of the account is not known', async () => {
    const { dialog, GetBalance } = Build();
    GetBalance.mockRejectedValueOnce(new Error('Failed to fetch'));

    await dialog.Open(transfer);

    expect(dialog.error()).toBe('Failed to fetch');
    expect(dialog.canSubmit()).toBe(true);
  });

  it('stays open to say why the API refused', async () => {
    const { dialog, api, changed } = Build();
    api.CreateReversal.mockRejectedValueOnce(new Error('Refused'));

    await dialog.Open(transfer);
    await dialog.Confirm();

    expect(dialog.error()).toBe('Refused');
    expect(dialog.open()).toBe(true);
    expect(changed).not.toHaveBeenCalled();
  });

  it('says so when the transfer was reversed though no answer came', async () => {
    const { dialog, api, changed } = Build();
    api.CreateReversal.mockRejectedValueOnce(new Error('Request timeout'));
    api.GetTransfer.mockResolvedValueOnce({
      ...transfer,
      amount_reversed: 300,
    });

    await dialog.Open(transfer);
    dialog.amount.set('2.00');
    await dialog.Confirm();

    expect(dialog.error()).toContain('$3.00 of this transfer has now been');
    expect(dialog.left()).toBe(200);
    expect(changed).toHaveBeenCalledWith('tr_z_1');
  });
});
