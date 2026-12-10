/** @jest-environment node */

import { Injector, runInInjectionContext, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import type { Account } from '@zoneless/shared-types';
import { AuthService, MetaService } from '../../../core';
import {
  AccountService,
  ApiKeyService,
  BalanceService,
  ConfigService,
  ExternalWalletService,
  IdentityService,
  PersonService,
  TelemetryService,
  TopupService,
  TransactionService,
  WebhookEndpointService,
} from '../../../data';
import type { ExternalWalletFormComponent } from '../../../shared';
import { SettingsComponent } from './settings.component';

describe('SettingsComponent panels', () => {
  const account = { id: 'acct_z_5Tn3', country: 'PT' } as Account;
  const saveExternalWallet = jest.fn();

  function Build(): SettingsComponent {
    const unused = [
      AuthService,
      BalanceService,
      TransactionService,
      WebhookEndpointService,
      ApiKeyService,
      TopupService,
      ConfigService,
      TelemetryService,
      IdentityService,
      Router,
      ActivatedRoute,
      MetaService,
    ].map((provide) => ({ provide, useValue: {} }));
    const injector = Injector.create({
      providers: [
        ...unused,
        {
          provide: AccountService,
          useValue: { account: signal<Account | null>(account) },
        },
        { provide: PersonService, useValue: { person: signal(null) } },
        {
          provide: ExternalWalletService,
          useValue: { SaveExternalWallet: saveExternalWallet },
        },
      ],
    });
    const component = runInInjectionContext(
      injector,
      () => new SettingsComponent()
    );
    component.editWalletForm = {
      ValidateAll: () => true,
      GetFormData: () => ({
        walletAddress: '7Yc1mQ2vDkq3bE8nRfX5uH9sWtZ4aJ6pLgN0oKiVhCxB',
        network: 'solana',
        currency: 'usdc',
      }),
    } as unknown as ExternalWalletFormComponent;
    return component;
  }

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('keep the wallet panel open with what the API said when it refuses the wallet', async () => {
    saveExternalWallet.mockRejectedValue(
      new Error('This wallet cannot receive USDC.')
    );
    const component = Build();

    component.OnEditWalletClick();
    await component.OnEditWalletSubmit();

    expect(component.panelError()).toBe('This wallet cannot receive USDC.');
    expect(component.editWalletPanelOpen()).toBe(true);
    expect(component.editWalletLoading()).toBe(false);
  });

  it('show no earlier failure in a panel opened after it', async () => {
    saveExternalWallet.mockRejectedValue(new Error('Request timeout'));
    const component = Build();
    component.OnEditWalletClick();
    await component.OnEditWalletSubmit();

    component.OnEditPersonClick();

    expect(component.panelError()).toBe('');
  });

  it('close the wallet panel when the API takes the wallet', async () => {
    saveExternalWallet.mockResolvedValue({ id: 'ba_z_2Lw9' });
    const component = Build();

    component.OnEditWalletClick();
    await component.OnEditWalletSubmit();

    expect(saveExternalWallet).toHaveBeenCalledWith('acct_z_5Tn3', {
      wallet_address: '7Yc1mQ2vDkq3bE8nRfX5uH9sWtZ4aJ6pLgN0oKiVhCxB',
      network: 'solana',
      country: 'PT',
      currency: 'usdc',
    });
    expect(component.panelError()).toBe('');
    expect(component.editWalletPanelOpen()).toBe(false);
  });
});
