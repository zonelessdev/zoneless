import {
  ChangeDetectionStrategy,
  Component,
  inject,
  ViewChild,
} from '@angular/core';

import {
  SlidePanelComponent,
  ConfirmDialogComponent,
} from '../../../../../shared';
import { CustomerFormComponent } from '../customer-form/customer-form.component';
import { MetadataEditModalComponent } from '../../../components';

import { CustomerActionsService } from '../../services/customer-actions.service';

@Component({
  selector: 'app-customer-actions-host',
  imports: [
    SlidePanelComponent,
    CustomerFormComponent,
    ConfirmDialogComponent,
    MetadataEditModalComponent,
  ],
  templateUrl: './customer-actions-host.component.html',
  styleUrl: './customer-actions-host.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerActionsHostComponent {
  readonly actions = inject(CustomerActionsService);
  @ViewChild('customerForm') customerForm!: CustomerFormComponent;

  GetPanelTitle(): string {
    return this.actions.panel.mode() === 'create'
      ? 'Add a customer'
      : 'Update a customer';
  }

  async OnSubmit(): Promise<void> {
    if (!this.customerForm) return;
    this.actions.panel.showErrors.set(true);
    if (!this.customerForm.ValidateAll()) return;
    const data =
      this.actions.panel.mode() === 'create'
        ? this.customerForm.CreateCustomerFormData()
        : {
            fields: this.customerForm.UpdateCustomerFormData(),
            taxIds: this.customerForm.taxIds(),
          };
    await this.actions.panel.Save(data);
  }

  OnValidationChange(isValid: boolean): void {
    this.actions.panel.showErrors.set(isValid);
  }
}
