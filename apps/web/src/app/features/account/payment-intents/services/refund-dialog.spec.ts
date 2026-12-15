/** @jest-environment node */

import { Injector, runInInjectionContext } from '@angular/core';
import type { Charge, Refund } from '@zoneless/shared-types';
import { SolanaWalletService } from '../../../../core';
import {
  BalanceService,
  ConfigService,
  RefundService,
  TopupService,
} from '../../../../data';
import { RefundDialog } from './refund-dialog';

describe('RefundDialog', () => {
  const charge = {
    id: 'ch_z_1',
    status: 'succeeded',
    amount: 500,
    amount_refunded: 100,
  } as Charge;
  const refund = {
    id: 're_z_1',
    amount: 400,
    status: 'requires_action',
    payment_intent: 'pi_z_1',
    destination_details: { crypto: { wallet_address: 'payer' } },
  } as Refund;

  const Sent = (status: Refund['status'], failure_message?: string) => ({
    status,
    failure_message,
    refunds: [{ ...refund, status }],
  });

  function Build(simulated = true) {
    const GetBalanceDetails = jest
      .fn()
      .mockResolvedValue({ wallet_sol: 0, wallet_address: 'w' });
    const api = {
      CreateRefund: jest.fn().mockResolvedValue(refund),
      GetRefund: jest.fn().mockResolvedValue(refund),
      CancelRefund: jest
        .fn()
        .mockResolvedValue({ ...refund, status: 'canceled' }),
      BuildRefundsBatch: jest
        .fn()
        .mockResolvedValue({ unsigned_transaction: 'sim_tx' }),
      BroadcastRefundsBatch: jest.fn().mockResolvedValue(Sent('succeeded')),
    };
    const changed = jest.fn();
    const injector = Injector.create({
      providers: [
        { provide: RefundService, useValue: api },
        { provide: BalanceService, useValue: { GetBalanceDetails } },
        {
          provide: SolanaWalletService,
          useValue: {
            GetAddress: () => 'w',
            SignUnsignedTransaction: async () => new Uint8Array(),
            BytesToBase64: () => 'signed_tx',
          },
        },
        {
          provide: ConfigService,
          useValue: {
            LoadConfig: jest.fn(),
            config: () => ({ livemode: false }),
            IsSimulatedSettlement: () => simulated,
          },
        },
        {
          provide: TopupService,
          useValue: { GetDepositInfo: async () => ({ wallet_address: 'w' }) },
        },
      ],
    });
    const dialog = runInInjectionContext(
      injector,
      () => new RefundDialog(changed)
    );
    return { dialog, api, changed, GetBalanceDetails };
  }

  it('refunds all that is left unless another amount is entered', async () => {
    const { dialog, api, changed } = Build();

    await dialog.Open(charge);
    expect(dialog.amount()).toBe('4.00');
    expect(dialog.canSubmit()).toBe(false);
    dialog.reason.set('duplicate');
    await dialog.Confirm();

    expect(api.CreateRefund).toHaveBeenCalledWith({
      charge: 'ch_z_1',
      amount: 400,
      reason: 'duplicate',
    });
    expect(api.BroadcastRefundsBatch).toHaveBeenCalledWith({
      refunds: ['re_z_1'],
      signed_transaction: 'sim_tx',
    });
    expect(dialog.open()).toBe(false);
    expect(changed).toHaveBeenCalledWith('pi_z_1');
    expect(api.CancelRefund).not.toHaveBeenCalled();
  });

  it('takes no more than is left, and asks for a note when the reason is other', async () => {
    const { dialog, api } = Build();

    await dialog.Open(charge);
    dialog.reason.set('duplicate');
    dialog.amount.set('4.01');
    expect(dialog.canSubmit()).toBe(false);
    dialog.amount.set('1.50');
    expect(dialog.canSubmit()).toBe(true);
    dialog.reason.set('other');
    expect(dialog.canSubmit()).toBe(false);
    dialog.note.set(' Arrived late ');
    await dialog.Confirm();

    expect(api.CreateRefund).toHaveBeenCalledWith({
      charge: 'ch_z_1',
      amount: 150,
      metadata: { note: 'Arrived late' },
    });
  });

  it('creates no refund until the wallet has the SOL to send it', async () => {
    const { dialog, api, changed, GetBalanceDetails } = Build(false);

    await dialog.Open(charge);
    dialog.reason.set('duplicate');
    await dialog.Confirm();
    expect(dialog.error()).toContain('Send 0.01 SOL to w');
    expect(dialog.open()).toBe(true);
    expect(api.CreateRefund).not.toHaveBeenCalled();
    expect(changed).not.toHaveBeenCalled();

    GetBalanceDetails.mockResolvedValue({ wallet_sol: 0.01 });
    await dialog.Confirm();
    expect(api.CreateRefund).toHaveBeenCalledTimes(1);
    expect(dialog.open()).toBe(false);
  });

  it('creates one refund however often sending it is tried', async () => {
    const { dialog, api } = Build();
    api.BuildRefundsBatch.mockRejectedValueOnce(new Error('No SOL'));

    await dialog.Open(charge);
    dialog.reason.set('duplicate');
    await dialog.Confirm();
    expect(dialog.error()).toBe('No SOL');
    expect(dialog.open()).toBe(true);
    await dialog.Confirm();

    expect(api.CreateRefund).toHaveBeenCalledTimes(1);
    expect(dialog.open()).toBe(false);
  });

  it('cancels a refund it created and did not send when it is closed', async () => {
    const { dialog, api, changed } = Build();
    api.BuildRefundsBatch.mockRejectedValueOnce(new Error('No SOL'));

    await dialog.Open(charge);
    dialog.reason.set('duplicate');
    await dialog.Confirm();
    changed.mockClear();
    await dialog.Close();

    expect(api.CancelRefund).toHaveBeenCalledWith('re_z_1');
    expect(changed).toHaveBeenCalledWith('pi_z_1');
    expect(dialog.open()).toBe(false);
  });

  it('leaves a refund that was waiting before it opened', async () => {
    const { dialog, api } = Build();

    await dialog.OpenWaiting(refund);
    await dialog.Close();

    expect(api.CancelRefund).not.toHaveBeenCalled();
  });

  it('broadcasts the same transaction again while the network does not answer', async () => {
    const { dialog, api } = Build();
    api.BroadcastRefundsBatch.mockResolvedValueOnce(Sent('pending'));

    await dialog.OpenWaiting(refund);
    await dialog.Confirm();
    expect(dialog.open()).toBe(true);
    expect(dialog.submitLabel()).toBe('Check again');
    await dialog.Confirm();

    expect(api.BuildRefundsBatch).toHaveBeenCalledTimes(1);
    expect(api.BroadcastRefundsBatch).toHaveBeenCalledTimes(2);
    expect(dialog.open()).toBe(false);
  });

  it('signs a new transaction only when the last one was not sent', async () => {
    const { dialog, api } = Build();
    const lost = new Error('Request timeout');

    await dialog.OpenWaiting(refund);
    api.BroadcastRefundsBatch.mockRejectedValueOnce(lost);
    api.GetRefund.mockResolvedValueOnce({ ...refund, status: 'pending' });
    await dialog.Confirm();
    api.BroadcastRefundsBatch.mockRejectedValueOnce(lost);
    await dialog.Confirm();
    expect(api.BuildRefundsBatch).toHaveBeenCalledTimes(1);

    await dialog.Confirm();
    expect(api.BuildRefundsBatch).toHaveBeenCalledTimes(2);
  });

  it('says that a refund failed, and does not send it again', async () => {
    const { dialog, api } = Build();
    api.BroadcastRefundsBatch.mockResolvedValueOnce(
      Sent('failed', 'The transaction was rejected.')
    );

    await dialog.OpenWaiting(refund);
    await dialog.Confirm();

    expect(dialog.error()).toBe(
      'The refund failed, and its amount is back on your balance. The transaction was rejected.'
    );
    expect(dialog.canSubmit()).toBe(false);
  });
});
