import { Injectable, inject, signal, WritableSignal } from '@angular/core';
import { ApiService } from '../../core';
import {
  Customer,
  ListResponse,
  TaxId,
  TaxIdDeleted,
} from '@zoneless/shared-types';
import {
  CreateCustomerInput,
  CreateCustomerTaxIdInput,
  UpdateCustomerInput,
} from '@zoneless/shared-schemas';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private readonly api = inject(ApiService);

  loading: WritableSignal<boolean> = signal(false);

  async CreateCustomer(data: CreateCustomerInput): Promise<Customer> {
    this.loading.set(true);
    try {
      const customer = await this.api.Call<Customer>('POST', `customers`, data);
      return customer;
    } finally {
      this.loading.set(false);
    }
  }

  async UpdateCustomer(
    customerId: string,
    data: UpdateCustomerInput
  ): Promise<Customer> {
    this.loading.set(true);
    try {
      const customer = await this.api.Call<Customer>(
        'POST',
        `customers/${customerId}`,
        data
      );
      return customer;
    } finally {
      this.loading.set(false);
    }
  }

  async DeleteCustomer(customerId: string): Promise<void> {
    this.loading.set(true);
    try {
      await this.api.Call<void>('DELETE', `customers/${customerId}`);
    } finally {
      this.loading.set(false);
    }
  }

  async GetCustomer(customerId: string): Promise<Customer> {
    this.loading.set(true);
    try {
      const customer = await this.api.Call<Customer>(
        'GET',
        `customers/${customerId}`
      );
      return customer;
    } finally {
      this.loading.set(false);
    }
  }

  /** The customers of the platform, the latest first, or those with an email. */
  async ListCustomers(
    params: { limit?: number; email?: string } = {}
  ): Promise<Customer[]> {
    const query = new URLSearchParams(
      Object.entries(params).map(([key, value]) => [key, String(value)])
    );
    const { data } = await this.api.Call<ListResponse<Customer>>(
      'GET',
      `customers?${query}`
    );
    return data;
  }

  CreateTaxId(
    customerId: string,
    data: CreateCustomerTaxIdInput
  ): Promise<TaxId> {
    return this.api.Call<TaxId>(
      'POST',
      `customers/${customerId}/tax_ids`,
      data
    );
  }

  DeleteTaxId(customerId: string, taxIdId: string): Promise<TaxIdDeleted> {
    return this.api.Call<TaxIdDeleted>(
      'DELETE',
      `customers/${customerId}/tax_ids/${taxIdId}`
    );
  }
}
