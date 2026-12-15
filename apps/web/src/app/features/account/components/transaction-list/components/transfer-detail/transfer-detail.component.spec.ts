import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { Transfer, TransferReversal } from '@zoneless/shared-types';
import { TransferDetailComponent } from './transfer-detail.component';

describe('TransferDetailComponent', () => {
  let fixture: ComponentFixture<TransferDetailComponent>;

  const Reversal = (id: string, amount: number) =>
    ({ id, amount, created: 1789000000 } as TransferReversal);

  function Show(transfer: Partial<Transfer>, isPlatform = true) {
    fixture = TestBed.createComponent(TransferDetailComponent);
    fixture.componentRef.setInput('isPlatform', isPlatform);
    fixture.componentRef.setInput('transfer', {
      id: 'tr_z_1',
      account: 'acct_z_platform',
      platform_account: 'acct_z_platform',
      destination: 'acct_z_seller',
      amount: 500,
      amount_reversed: 0,
      reversed: false,
      currency: 'usdc',
      created: 1789000000,
      metadata: {},
      reversals: { data: [], has_more: false },
      ...transfer,
    });
    fixture.detectChanges();
  }

  const Text = () =>
    (fixture.nativeElement as HTMLElement).textContent
      ?.replace(/\s+/g, ' ')
      .trim() ?? '';
  const OffersToReverse = () => Text().includes('Reverse transfer');

  it('shows what has been reversed and what is left of the transfer', () => {
    Show({
      amount_reversed: 200,
      reversals: {
        data: [Reversal('trr_z_2', 150), Reversal('trr_z_1', 50)],
        has_more: false,
      } as unknown as Transfer['reversals'],
    });

    expect(Text()).toContain('Partially reversed');
    expect(Text()).toContain('Reversed-$2.00 USDC');
    expect(Text()).toContain('Net$3.00 USDC');
    expect(Text()).toMatch(/\$1\.50 on .*trr_z_2.*\$0\.50 on .*trr_z_1/);
    expect(OffersToReverse()).toBe(true);
  });

  it('offers to reverse only what the platform sent and has not taken back', () => {
    Show({});
    expect(OffersToReverse()).toBe(true);

    Show({ amount_reversed: 500, reversed: true });
    expect(OffersToReverse()).toBe(false);

    Show({ account: 'acct_z_seller', destination: 'acct_z_platform' });
    expect(OffersToReverse()).toBe(false);

    Show({}, false);
    expect(OffersToReverse()).toBe(false);
  });
});
