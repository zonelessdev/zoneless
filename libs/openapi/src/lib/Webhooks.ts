import type { EventType } from '@zoneless/shared-types';

export interface WebhookEvent {
  /** The shared type that the event carries in `data.object`. */
  payload: string;
  description: string;
  /** True for an event Stripe does not send. */
  extension?: true;
}

/**
 * What each event sent to a webhook endpoint means and carries. Keyed by
 * event type, so adding one to `EVENT_TYPES` without describing it here is a
 * type error.
 */
export const WEBHOOK_EVENTS: Record<Exclude<EventType, '*'>, WebhookEvent> = {
  'account.created': {
    payload: 'Account',
    extension: true,
    description: 'Occurs whenever a connected account is created.',
  },
  'account.updated': {
    payload: 'Account',
    description: 'Occurs whenever an account status or property has changed.',
  },
  'api_key.created': {
    payload: 'ApiKey',
    extension: true,
    description: 'Occurs whenever a new API key is created for the platform.',
  },
  'api_key.updated': {
    payload: 'ApiKey',
    extension: true,
    description:
      'Occurs whenever an API key is updated (e.g., name changed or rolled).',
  },
  'api_key.deleted': {
    payload: 'ApiKey',
    extension: true,
    description: 'Occurs whenever an API key is deleted.',
  },
  'balance.available': {
    payload: 'Balance',
    description:
      'Occurs whenever funds are added to the available balance of your platform or of a connected account, such as when a payment is made, a transfer arrives or a payout is cancelled. It is not sent when funds leave a balance.',
  },
  'charge.captured': {
    payload: 'Charge',
    description: 'Occurs whenever a previously uncaptured charge is captured.',
  },
  'charge.expired': {
    payload: 'Charge',
    description: 'Occurs whenever an uncaptured charge expires.',
  },
  'charge.failed': {
    payload: 'Charge',
    description: 'Occurs whenever a failed charge attempt occurs.',
  },
  'charge.pending': {
    payload: 'Charge',
    description: 'Occurs whenever a pending charge is created.',
  },
  'charge.refund.updated': {
    payload: 'Refund',
    description:
      'Occurs whenever a refund of a charge is updated, which includes when it succeeds, fails or is canceled.',
  },
  'charge.refunded': {
    payload: 'Charge',
    description:
      'Occurs whenever a charge is refunded, including partial refunds. It is sent when the refund is created. Listen to `refund.updated` to know when the refund has succeeded.',
  },
  'charge.succeeded': {
    payload: 'Charge',
    description: 'Occurs whenever a charge is successful.',
  },
  'charge.updated': {
    payload: 'Charge',
    description:
      'Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture.',
  },
  'checkout.session.async_payment_failed': {
    payload: 'CheckoutSession',
    description: "Occurs when a Checkout Session's payment attempt fails.",
  },
  'checkout.session.async_payment_succeeded': {
    payload: 'CheckoutSession',
    description: "Occurs when a Checkout Session's payment attempt succeeds.",
  },
  'checkout.session.completed': {
    payload: 'CheckoutSession',
    description:
      'Occurs when a Checkout Session has been successfully completed.',
  },
  'checkout.session.expired': {
    payload: 'CheckoutSession',
    description: 'Occurs when a Checkout Session is expired.',
  },
  'coupon.created': {
    payload: 'Coupon',
    description: 'Occurs whenever a coupon is created.',
  },
  'coupon.deleted': {
    payload: 'Coupon',
    description: 'Occurs whenever a coupon is deleted.',
  },
  'coupon.updated': {
    payload: 'Coupon',
    description:
      'Occurs whenever a coupon is updated, and when it has been redeemed as often as it can be and so is no longer valid.',
  },
  'customer.created': {
    payload: 'Customer',
    description: 'Occurs whenever a new customer is created.',
  },
  'customer.updated': {
    payload: 'Customer',
    description: 'Occurs whenever any property of a customer changes.',
  },
  'customer.deleted': {
    payload: 'Customer',
    description: 'Occurs whenever a customer is deleted.',
  },
  'customer.subscription.created': {
    payload: 'Subscription',
    description:
      'Occurs whenever a customer is signed up for a new subscription.',
  },
  'customer.subscription.deleted': {
    payload: 'Subscription',
    description: "Occurs whenever a customer's subscription ends.",
  },
  'customer.subscription.paused': {
    payload: 'Subscription',
    description:
      "Occurs whenever a subscription's status becomes `paused` when a trial ends without a payment method.",
  },
  'customer.subscription.pending_update_applied': {
    payload: 'Subscription',
    description:
      'Occurs whenever a pending update is applied to a subscription after the latest invoice is paid.',
  },
  'customer.subscription.pending_update_expired': {
    payload: 'Subscription',
    description:
      'Occurs whenever a pending update expires before it can be applied.',
  },
  'customer.subscription.resumed': {
    payload: 'Subscription',
    description:
      'Occurs whenever a paused subscription is resumed and becomes `active` again.',
  },
  'customer.subscription.trial_will_end': {
    payload: 'Subscription',
    description:
      "Occurs three days before a subscription's trial period is scheduled to end, if the subscription has a trial period.",
  },
  'customer.subscription.updated': {
    payload: 'Subscription',
    description:
      'Occurs whenever a subscription changes (for example, switching from one price to another, or changing the status from trial to active).',
  },
  'customer.tax_id.created': {
    payload: 'TaxId',
    description:
      'Occurs whenever a tax ID is added to a customer, which includes each one a customer is created with.',
  },
  'customer.tax_id.deleted': {
    payload: 'TaxId',
    description:
      'Occurs whenever a tax ID is deleted from a customer. It is not sent when the customer is deleted.',
  },
  'customer.tax_id.updated': {
    payload: 'TaxId',
    description:
      "Occurs whenever the verification of a customer's tax ID changes. Zoneless does not look tax IDs up in a government register, so it does not send this event.",
  },
  'external_account.created': {
    payload: 'ExternalWallet',
    description:
      'Occurs whenever an external wallet is created (a Solana wallet address added to receive USDC payouts).',
  },
  'external_account.updated': {
    payload: 'ExternalWallet',
    description: 'Occurs whenever an external wallet is updated.',
  },
  'external_account.deleted': {
    payload: 'ExternalWallet',
    description: 'Occurs whenever an external wallet is deleted.',
  },
  'identity.verification_session.created': {
    payload: 'IdentityVerificationSession',
    description: 'Occurs whenever a verification session is created.',
  },
  'identity.verification_session.processing': {
    payload: 'IdentityVerificationSession',
    description:
      'Occurs whenever a verification session transitions to `processing`, once the seller submits their documents or moves through the flow.',
  },
  'identity.verification_session.requires_input': {
    payload: 'IdentityVerificationSession',
    description:
      'Occurs whenever a verification session transitions to `requires_input`, when the seller needs to provide more information or try again.',
  },
  'identity.verification_session.verified': {
    payload: 'IdentityVerificationSession',
    description:
      'Occurs whenever a verification session transitions to `verified`, once the check passes.',
  },
  'identity.verification_session.canceled': {
    payload: 'IdentityVerificationSession',
    description: 'Occurs whenever a verification session is canceled.',
  },
  'identity.verification_session.redacted': {
    payload: 'IdentityVerificationSession',
    description: 'Occurs whenever a verification session is redacted.',
  },
  'invoice.created': {
    payload: 'Invoice',
    description: 'Occurs whenever a new invoice is created.',
  },
  'invoice.deleted': {
    payload: 'Invoice',
    description: 'Occurs whenever a draft invoice is deleted.',
  },
  'invoice.finalized': {
    payload: 'Invoice',
    description:
      'Occurs whenever a draft invoice is finalized and updated to be an open invoice.',
  },
  'invoice.marked_uncollectible': {
    payload: 'Invoice',
    description: 'Occurs whenever an invoice is marked uncollectible.',
  },
  'invoice.paid': {
    payload: 'Invoice',
    description:
      'Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band.',
  },
  'invoice.payment_failed': {
    payload: 'Invoice',
    description:
      'Occurs whenever an invoice payment attempt fails, for example due to insufficient USDC or a missing payment method.',
  },
  'invoice.payment_succeeded': {
    payload: 'Invoice',
    description: 'Occurs whenever an invoice payment attempt succeeds.',
  },
  'invoice.updated': {
    payload: 'Invoice',
    description:
      'Occurs whenever an invoice changes (for example, the invoice amount).',
  },
  'invoice.voided': {
    payload: 'Invoice',
    description: 'Occurs whenever an invoice is voided.',
  },
  'invoiceitem.created': {
    payload: 'InvoiceItem',
    description: 'Occurs whenever an invoice item is created.',
  },
  'invoiceitem.deleted': {
    payload: 'InvoiceItem',
    description: 'Occurs whenever an invoice item is deleted.',
  },
  'payment_intent.created': {
    payload: 'PaymentIntent',
    description: 'Occurs when a new PaymentIntent is created.',
  },
  'payment_intent.updated': {
    payload: 'PaymentIntent',
    extension: true,
    description: 'Occurs when a PaymentIntent is updated.',
  },
  'payment_intent.canceled': {
    payload: 'PaymentIntent',
    description: 'Occurs when a PaymentIntent is canceled.',
  },
  'payment_intent.payment_failed': {
    payload: 'PaymentIntent',
    description:
      'Occurs when a PaymentIntent has failed the attempt to create a payment.',
  },
  'payment_intent.processing': {
    payload: 'PaymentIntent',
    description: 'Occurs when a PaymentIntent has started processing.',
  },
  'payment_intent.requires_action': {
    payload: 'PaymentIntent',
    description:
      'Occurs when a PaymentIntent transitions to `requires_action`.',
  },
  'payment_intent.succeeded': {
    payload: 'PaymentIntent',
    description:
      'Occurs when a PaymentIntent has successfully completed payment.',
  },
  'payment_link.created': {
    payload: 'PaymentLink',
    description: 'Occurs whenever a payment link is created.',
  },
  'payment_link.updated': {
    payload: 'PaymentLink',
    description: 'Occurs whenever a payment link is updated.',
  },
  'payout.created': {
    payload: 'Payout',
    description: 'Occurs whenever a payout is created.',
  },
  'payout.updated': {
    payload: 'Payout',
    description: 'Occurs whenever a payout is updated.',
  },
  'payout.paid': {
    payload: 'Payout',
    description:
      "Occurs whenever a payout is expected to be available in the destination wallet. The USDC has been sent on-chain to the connected account's Solana wallet.",
  },
  'payout.failed': {
    payload: 'Payout',
    description:
      "Occurs whenever a payout attempt fails. This can happen if the destination wallet is invalid or if there's an on-chain error.",
  },
  'payout.canceled': {
    payload: 'Payout',
    description: 'Occurs whenever a payout is canceled.',
  },
  'person.created': {
    payload: 'Person',
    description:
      'Occurs whenever a person associated with an account is created.',
  },
  'person.updated': {
    payload: 'Person',
    description:
      'Occurs whenever a person associated with an account is updated.',
  },
  'person.deleted': {
    payload: 'Person',
    description:
      'Occurs whenever a person associated with an account is deleted.',
  },
  'product.created': {
    payload: 'Product',
    description: 'Occurs whenever a product is created.',
  },
  'product.updated': {
    payload: 'Product',
    description: 'Occurs whenever a product is updated.',
  },
  'product.deleted': {
    payload: 'Product',
    description: 'Occurs whenever a product is deleted.',
  },
  'price.created': {
    payload: 'Price',
    description: 'Occurs whenever a price is created.',
  },
  'price.updated': {
    payload: 'Price',
    description: 'Occurs whenever a price is updated.',
  },
  'price.deleted': {
    payload: 'Price',
    description: 'Occurs whenever a price is deleted.',
  },
  'promotion_code.created': {
    payload: 'PromotionCode',
    description: 'Occurs whenever a promotion code is created.',
  },
  'promotion_code.updated': {
    payload: 'PromotionCode',
    description:
      'Occurs whenever a promotion code is updated, and when it can no longer be used because it, or its coupon, has been used as often as it can be.',
  },
  'refund.created': {
    payload: 'Refund',
    description: 'Occurs whenever a refund is created.',
  },
  'refund.failed': {
    payload: 'Refund',
    description:
      'Occurs whenever the transaction of a refund does not go through. The amount is back on your available balance.',
  },
  'refund.updated': {
    payload: 'Refund',
    description:
      'Occurs whenever a refund is updated, which includes when it is sent, succeeds or is canceled.',
  },
  'topup.created': {
    payload: 'TopUp',
    description:
      "Occurs whenever a top-up is created. Top-ups add USDC to your platform balance by sending USDC to your platform's Solana wallet.",
  },
  'topup.canceled': {
    payload: 'TopUp',
    description: 'Occurs whenever a top-up is canceled.',
  },
  'topup.failed': {
    payload: 'TopUp',
    description: 'Occurs whenever a top-up fails.',
  },
  'topup.reversed': {
    payload: 'TopUp',
    description: 'Occurs whenever a top-up is reversed.',
  },
  'topup.succeeded': {
    payload: 'TopUp',
    description:
      'Occurs whenever a top-up succeeds and the USDC is available in your platform balance.',
  },
  'transfer.created': {
    payload: 'Transfer',
    description:
      "Occurs whenever a transfer is created. Transfers move funds from your platform balance to a connected account's balance.",
  },
  'transfer.updated': {
    payload: 'Transfer',
    description:
      "Occurs whenever a transfer's description or metadata is updated.",
  },
  'transfer.reversed': {
    payload: 'Transfer',
    description: 'Occurs whenever a transfer is reversed, in whole or in part.',
  },
};
