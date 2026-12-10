import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Account, Person } from '@zoneless/shared-types';

import { MetaService } from '../../core';
import {
  AccountLinkService,
  AccountService,
  ConfigService,
  ExternalWalletService,
  PersonService,
} from '../../data';
import { OnboardComponent } from './onboard.component';

describe('OnboardComponent validation errors', () => {
  const person = {
    id: 'person_z1onboard',
    first_name: 'Asha',
    last_name: 'K',
    email: 'asha@example',
    phone: '+91 9876543210',
    dob: { day: 14, month: 8, year: 1994 },
    address: {
      line1: '12 Temple Road',
      line2: null,
      city: 'Bengaluru',
      state: null,
      postal_code: '560001',
      country: 'IN',
    },
  } as unknown as Person;
  const account = {
    id: 'acct_z1onboard',
    business_type: 'individual',
    individual: person,
  } as unknown as Account;

  const accountService = {
    account: signal<Account | null>(account),
    GetAccount: jest.fn().mockResolvedValue(account),
    UpdateAccount: jest.fn(),
  };
  const personService = {
    person: signal<Person | null>(person),
    SetPerson: jest.fn(),
    UpdatePerson: jest.fn(),
  };
  const externalWalletService = {
    wallet: signal(null),
    GetExternalWallets: jest.fn().mockResolvedValue([]),
    SaveExternalWallet: jest.fn(),
  };
  const scrollIntoView = jest.fn();
  let fixture: ComponentFixture<OnboardComponent>;

  function ContinueButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.form-navigation button');
  }

  function ErrorMessages(): string[] {
    return Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('.right-panel .error')
    ).map((element) => element.textContent?.trim() ?? '');
  }

  beforeEach(async () => {
    Element.prototype.scrollIntoView = scrollIntoView;
    TestBed.configureTestingModule({
      imports: [OnboardComponent],
      providers: [
        { provide: MetaService, useValue: { SetMetaTitle: jest.fn() } },
        { provide: Router, useValue: { navigateByUrl: jest.fn() } },
        { provide: AccountService, useValue: accountService },
        {
          provide: AccountLinkService,
          useValue: { linkContext: signal(null), linkError: signal(null) },
        },
        { provide: PersonService, useValue: personService },
        { provide: ExternalWalletService, useValue: externalWalletService },
        {
          provide: ConfigService,
          useValue: {
            LoadConfig: jest.fn().mockResolvedValue({}),
            IsTestMode: () => false,
            HasPrivacyUrl: () => false,
            HasTermsUrl: () => false,
            GetPlatformName: () => 'Kestrel Market',
          },
        },
      ],
    });
    fixture = TestBed.createComponent(OnboardComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('shows why the person step cannot continue', async () => {
    expect(ContinueButton().disabled).toBe(false);
    expect(ErrorMessages()).toEqual([]);

    ContinueButton().click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(ErrorMessages()).toEqual(['Please enter a valid email address']);
    expect(scrollIntoView).toHaveBeenCalled();
    expect(personService.UpdatePerson).not.toHaveBeenCalled();
    expect(fixture.componentInstance.step()).toBe(
      fixture.componentInstance.STEPS.PERSON
    );
  });

  it('shows why the wallet step cannot continue', async () => {
    fixture.componentInstance.step.set(fixture.componentInstance.STEPS.WALLET);
    fixture.detectChanges();

    ContinueButton().click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(ErrorMessages()).toEqual(['Please enter a wallet address']);
    expect(externalWalletService.SaveExternalWallet).not.toHaveBeenCalled();
  });

  it('shows in a panel why its save was refused', async () => {
    accountService.UpdateAccount.mockRejectedValue(
      new Error('The account type can no longer be changed.')
    );

    fixture.componentInstance.OnEditAccountTypeClick();
    fixture.detectChanges();
    const save: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.slide-panel-footer button:last-of-type'
    );
    save.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(accountService.UpdateAccount).toHaveBeenCalled();
    expect(
      fixture.nativeElement.querySelector('.slide-panel-error')?.textContent
    ).toContain('The account type can no longer be changed.');
    expect(fixture.componentInstance.editAccountTypePanelOpen()).toBe(true);
  });
});
