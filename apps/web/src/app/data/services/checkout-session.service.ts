import { Injectable, inject, signal, WritableSignal } from '@angular/core';
import { ApiService } from '../../core';
import { CheckoutSession, ListResponse } from '@zoneless/shared-types';
import {
  CreateCheckoutSessionInput,
  UpdateCheckoutSessionInput,
} from '@zoneless/shared-schemas';

/** Unsigned payment transaction returned by the public prepare endpoint. */
export interface CheckoutPaymentTransaction {
  object: 'checkout.payment_transaction';
  checkout_session: string;
  amount_total: number;
  currency: string | null;
  merchant_wallet_address: string;
  unsigned_transaction: string;
  estimated_fee_lamports: number;
  blockhash: string;
  last_valid_block_height: number;
  min_context_slot: number;
  fee_sponsored?: boolean;
  already_subscribed?: boolean;
  subscription_delegation_pda?: string;
  subscription_step?: 'init_authority' | 'subscribe';
  payment_required?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class CheckoutSessionService {
  private readonly api = inject(ApiService);

  loading: WritableSignal<boolean> = signal(false);

  async CreateCheckoutSession(
    data: CreateCheckoutSessionInput
  ): Promise<CheckoutSession> {
    this.loading.set(true);
    try {
      const checkoutSession = await this.api.Call<CheckoutSession>(
        'POST',
        `checkout/sessions`,
        data
      );
      return checkoutSession;
    } finally {
      this.loading.set(false);
    }
  }

  async UpdateCheckoutSession(
    checkoutSessionId: string,
    data: UpdateCheckoutSessionInput
  ): Promise<CheckoutSession> {
    this.loading.set(true);
    try {
      const checkoutSession = await this.api.Call<CheckoutSession>(
        'POST',
        `checkout/sessions/${checkoutSessionId}`,
        data
      );
      return checkoutSession;
    } finally {
      this.loading.set(false);
    }
  }

  async GetCheckoutSession(
    checkoutSessionId: string
  ): Promise<CheckoutSession> {
    this.loading.set(true);
    try {
      const checkoutSession = await this.api.Call<CheckoutSession>(
        'GET',
        `checkout/sessions/${checkoutSessionId}`
      );
      return checkoutSession;
    } finally {
      this.loading.set(false);
    }
  }

  /**
   * The Checkout Session a payment was made in, with its products and its
   * discount in full, or null for a payment that was made without one.
   */
  async FindForPayment(
    paymentIntentId: string
  ): Promise<CheckoutSession | null> {
    const { data } = await this.api.Call<ListResponse<CheckoutSession>>(
      'GET',
      `checkout/sessions?limit=1&payment_intent=${paymentIntentId}`
    );
    if (data.length === 0) return null;

    const expand = [
      'line_items.data.price.product',
      'discounts.coupon',
      'discounts.promotion_code.promotion.coupon',
    ];
    return this.api.Call<CheckoutSession>(
      'GET',
      `checkout/sessions/${data[0].id}?expand[]=${expand.join('&expand[]=')}`
    );
  }

  /**
   * Open a payment link via the public payment pages endpoint.
   * `urlSlug` is the opaque slug from `/b/{url_slug}`.
   */
  async OpenPaymentLink(urlSlug: string): Promise<CheckoutSession> {
    this.loading.set(true);
    try {
      return await this.api.Call<CheckoutSession>(
        'POST',
        `payment_pages/from_payment_link/${urlSlug}`
      );
    } finally {
      this.loading.set(false);
    }
  }

  /**
   * Fetch a checkout session via the public payment pages endpoint.
   * `urlSlug` is the opaque slug from `/c/{url_slug}`.
   */
  async GetPublicCheckoutSession(urlSlug: string): Promise<CheckoutSession> {
    this.loading.set(true);
    try {
      const checkoutSession = await this.api.Call<CheckoutSession>(
        'GET',
        `payment_pages/${urlSlug}`
      );
      return checkoutSession;
    } finally {
      this.loading.set(false);
    }
  }

  /** Use the promotion code a buyer enters, or take it away with null. */
  ApplyPromotionCode(
    urlSlug: string,
    code: string | null
  ): Promise<CheckoutSession> {
    return this.api.Call<CheckoutSession>(
      'POST',
      `payment_pages/${urlSlug}/promotion_code`,
      { code }
    );
  }

  /**
   * Build an unsigned USDC payment transaction for a checkout session via
   * the public payment pages endpoint. The customer signs it in their wallet.
   * An order that comes to nothing has none, and needs no wallet.
   */
  async PreparePayment(
    urlSlug: string,
    payerWallet: string | undefined,
    customerDetails?: {
      email?: string;
      name?: string;
      business_name?: string;
      phone?: string;
      address?: {
        line1?: string;
        line2?: string;
        city?: string;
        state?: string;
        postal_code?: string;
        country?: string;
      };
      shipping_address?: {
        name?: string;
        line1?: string;
        line2?: string;
        city?: string;
        state?: string;
        postal_code?: string;
        country?: string;
      };
      tax_id?: string;
      custom_fields?: { key: string; value: string }[];
      terms_of_service_accepted?: boolean;
    }
  ): Promise<CheckoutPaymentTransaction> {
    return this.api.Call<CheckoutPaymentTransaction>(
      'POST',
      `payment_pages/${urlSlug}/prepare`,
      {
        payer_wallet: payerWallet,
        ...customerDetails,
      }
    );
  }

  /**
   * Confirm a checkout transaction. Fee-sponsored flows pass
   * `signed_transaction` for the API to validate and broadcast; buyer-pays
   * flows pass `signature` after the wallet has already sent the tx.
   */
  async ConfirmPayment(
    urlSlug: string,
    payload: {
      signature?: string;
      signed_transaction?: string;
      already_subscribed?: boolean;
      subscription_step?: 'init_authority' | 'subscribe';
    }
  ): Promise<CheckoutSession> {
    return this.api.Call<CheckoutSession>(
      'POST',
      `payment_pages/${urlSlug}/confirm`,
      payload
    );
  }
}
