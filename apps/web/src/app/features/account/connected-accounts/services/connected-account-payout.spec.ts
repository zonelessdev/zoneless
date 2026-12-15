/** @jest-environment node */

import { Injector } from '@angular/core';
import type { Account, Balance, ExternalWallet } from '@zoneless/shared-types';
import { SolanaWalletService } from '../../../../core';
import {
  AccountLinkService,
  AccountService,
  BalanceService,
  ConfigService,
  ExternalWalletService,
  IdentityService,
  PayoutService,
  TopupService,
  TransferService,
} from '../../../../data';
import { ConnectedAccountActionsService } from './connected-account-actions.service';

describe('Paying out a connected account', () => {
  const account = { id: 'acct_z_1', payouts_enabled: true } as Account;

  async function Open() {
    const payouts = {
      CreatePayoutForConnectedAccount: jest
        .fn()
        .mockResolvedValue({ id: 'po_z_1' }),
      BuildPayoutsBatch: jest.fn().mockResolvedValue({
        unsigned_transaction: 'sim_tx',
        payouts: [{ id: 'po_z_1' }],
      }),
      BroadcastPayoutsBatch: jest.fn().mockResolvedValue({ status: 'paid' }),
      CancelPayout: jest.fn().mockResolvedValue({ id: 'po_z_1' }),
    };
    const unused = [AccountService, AccountLinkService, IdentityService];
    const actions = Injector.create({
      providers: [
        ConnectedAccountActionsService,
        ...unused.map((provide) => ({ provide, useValue: {} })),
        { provide: TransferService, useValue: {} },
        { provide: PayoutService, useValue: payouts },
        {
          provide: BalanceService,
          useValue: {
            GetBalance: async () =>
              ({
                available: [{ amount: 900, currency: 'usdc' }],
              } as Balance),
          },
        },
        {
          provide: ExternalWalletService,
          useValue: {
            GetExternalWallets: async () => [
              { id: 'wa_z_1', default_for_currency: true } as ExternalWallet,
            ],
          },
        },
        { provide: SolanaWalletService, useValue: { GetAddress: () => '' } },
        {
          provide: ConfigService,
          useValue: {
            LoadConfig: jest.fn(),
            IsSimulatedSettlement: () => true,
          },
        },
        {
          provide: TopupService,
          useValue: { GetDepositInfo: async () => ({ wallet_address: 'w' }) },
        },
      ],
    }).get(ConnectedAccountActionsService);
    await actions.OpenPayout(account);
    actions.payoutAmount.set('4.50');
    actions.payoutConfirmed.set(true);
    return { actions, payouts };
  }

  it('creates the payout, signs its transaction and broadcasts it', async () => {
    const { actions, payouts } = await Open();

    expect(actions.canSubmitPayout()).toBe(true);
    await actions.ConfirmPayout();

    expect(payouts.CreatePayoutForConnectedAccount).toHaveBeenCalledWith(
      'acct_z_1',
      expect.objectContaining({ amount: 450, destination: 'wa_z_1' })
    );
    expect(payouts.BroadcastPayoutsBatch).toHaveBeenCalledWith(
      expect.objectContaining({
        signed_transaction: 'sim_tx',
        payouts: ['po_z_1'],
      })
    );
    expect(actions.payoutOpen()).toBe(false);
    expect(payouts.CancelPayout).not.toHaveBeenCalled();
  });

  it('broadcasts the same payout again after a broadcast that was not answered', async () => {
    const { actions, payouts } = await Open();
    payouts.BroadcastPayoutsBatch.mockRejectedValueOnce(
      new Error('Request timeout')
    );

    await actions.ConfirmPayout();
    expect(actions.payoutError()).toBe('Request timeout');
    await actions.ConfirmPayout();

    expect(payouts.CreatePayoutForConnectedAccount).toHaveBeenCalledTimes(1);
    expect(payouts.BuildPayoutsBatch).toHaveBeenCalledTimes(1);
    expect(actions.payoutOpen()).toBe(false);
  });

  it('stays open while the network does not answer, and broadcasts the same transaction again', async () => {
    const { actions, payouts } = await Open();
    payouts.BroadcastPayoutsBatch.mockResolvedValueOnce({
      status: 'in_transit',
    });

    await actions.ConfirmPayout();
    expect(actions.payoutOpen()).toBe(true);
    expect(actions.payoutInTransit()).toBe(true);
    await actions.ConfirmPayout();

    expect(payouts.CreatePayoutForConnectedAccount).toHaveBeenCalledTimes(1);
    expect(payouts.BuildPayoutsBatch).toHaveBeenCalledTimes(1);
    expect(payouts.BroadcastPayoutsBatch).toHaveBeenCalledTimes(2);
    expect(actions.payoutOpen()).toBe(false);
  });

  it('does not cancel a payout in transit when it is closed', async () => {
    const { actions, payouts } = await Open();
    payouts.BroadcastPayoutsBatch.mockResolvedValueOnce({
      status: 'in_transit',
    });

    await actions.ConfirmPayout();
    await actions.ClosePayout();

    expect(payouts.CancelPayout).not.toHaveBeenCalled();
    expect(actions.payoutOpen()).toBe(false);
    expect(actions.payoutInTransit()).toBe(false);
  });
});
