import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import { ModalComponent } from './modal/modal.component';
import { SlidePanelComponent } from './slide-panel/slide-panel.component';

@Component({
  imports: [ModalComponent, ConfirmDialogComponent, SlidePanelComponent],
  template: `
    <app-modal [isOpen]="true" [error]="error"></app-modal>
    <app-confirm-dialog [isOpen]="true" [error]="error"></app-confirm-dialog>
    <app-slide-panel [isOpen]="true" [error]="error"></app-slide-panel>
  `,
})
class HostComponent {
  error = '';
}

describe('A panel or dialog whose action failed', () => {
  function Render(error: string): HTMLElement {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.error = error;
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('says why, in the modal, the confirm dialog and the slide panel', () => {
    const element = Render('No such price: price_z_4Qm1');

    for (const selector of [
      'app-modal',
      'app-confirm-dialog',
      'app-slide-panel',
    ]) {
      const alert = element.querySelector(
        `:scope > ${selector} [role="alert"]`
      );
      expect(alert?.textContent?.trim()).toBe('No such price: price_z_4Qm1');
    }
    expect(element.querySelectorAll('[role="alert"]')).toHaveLength(3);
  });

  it('says nothing when there is no failure', () => {
    expect(Render('').querySelectorAll('[role="alert"]')).toHaveLength(0);
  });
});
