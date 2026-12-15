import { Injectable, inject } from '@angular/core';
import type {
  BroadcastRefundsBatchInput,
  BuildRefundsBatchInput,
  CreateRefundInput,
} from '@zoneless/shared-schemas';
import type {
  ListResponse,
  Refund,
  RefundBatchBroadcastResponse,
  RefundBatchBuildResponse,
} from '@zoneless/shared-types';
import { ApiService } from '../../core';

/** How long to wait for the network to confirm a refund, in milliseconds. */
const BROADCAST_TIMEOUT = 180000;

@Injectable({
  providedIn: 'root',
})
export class RefundService {
  private readonly api = inject(ApiService);

  async CreateRefund(input: CreateRefundInput): Promise<Refund> {
    return this.api.Call<Refund>('POST', 'refunds', input);
  }

  async GetRefund(refundId: string): Promise<Refund> {
    return this.api.Call<Refund>('GET', `refunds/${refundId}`);
  }

  /** The refunds of a payment, the newest first. */
  async ListRefunds(paymentIntentId: string): Promise<Refund[]> {
    const { data } = await this.api.Call<ListResponse<Refund>>(
      'GET',
      `refunds?limit=100&payment_intent=${paymentIntentId}`
    );
    return data;
  }

  async CancelRefund(refundId: string): Promise<Refund> {
    return this.api.Call<Refund>('POST', `refunds/${refundId}/cancel`);
  }

  async BuildRefundsBatch(
    input: BuildRefundsBatchInput
  ): Promise<RefundBatchBuildResponse> {
    return this.api.Call<RefundBatchBuildResponse>(
      'POST',
      'refunds/build',
      input
    );
  }

  async BroadcastRefundsBatch(
    input: BroadcastRefundsBatchInput
  ): Promise<RefundBatchBroadcastResponse> {
    return this.api.Call<RefundBatchBroadcastResponse>(
      'POST',
      'refunds/broadcast',
      input,
      { timeout: BROADCAST_TIMEOUT }
    );
  }
}
