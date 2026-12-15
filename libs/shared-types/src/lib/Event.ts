import { Account } from './Account';
import { ApiKey } from './ApiKey';
import { Balance } from './Balance';
import { BalanceTransaction } from './BalanceTransaction';
import { Charge } from './Charge';
import { CheckoutSession } from './CheckoutSession';
import { Coupon } from './Coupon';
import { Customer } from './Customer';
import { ExternalWallet } from './ExternalWallet';
import { IdentityVerificationSession } from './IdentityVerificationSession';
import { Invoice } from './Invoice';
import { InvoiceItem } from './InvoiceItem';
import { PaymentIntent } from './PaymentIntent';
import { PaymentLink } from './PaymentLink';
import { Payout } from './Payout';
import { Person } from './Person';
import { Price } from './Price';
import { Product } from './Product';
import { PromotionCode } from './PromotionCode';
import { Refund } from './Refund';
import { Subscription } from './Subscription';
import { TaxId } from './TaxId';
import { TopUp } from './TopUp';
import { Transfer, TransferReversal } from './Transfer';

/**
 * All valid event types that can be emitted by Zoneless.
 * Each is named `resource.action`.
 *
 * Use '*' when subscribing to webhooks to receive all events.
 */
export const EVENT_TYPES = [
  // Wildcard for webhook subscriptions
  '*',

  // Account events
  'account.created',
  'account.updated',

  // API Key events
  'api_key.created',
  'api_key.updated',
  'api_key.deleted',

  // Balance events
  'balance.available',

  // Balance transaction events

  // Charge events
  'charge.captured',
  'charge.expired',
  'charge.failed',
  'charge.pending',
  'charge.refund.updated',
  'charge.refunded',
  'charge.succeeded',
  'charge.updated',

  // Checkout session events
  'checkout.session.async_payment_failed',
  'checkout.session.async_payment_succeeded',
  'checkout.session.completed',
  'checkout.session.expired',

  // Coupon events
  'coupon.created',
  'coupon.deleted',
  'coupon.updated',

  // Customer events
  'customer.created',
  'customer.updated',
  'customer.deleted',
  'customer.subscription.created',
  'customer.subscription.deleted',
  'customer.subscription.paused',
  'customer.subscription.pending_update_applied',
  'customer.subscription.pending_update_expired',
  'customer.subscription.resumed',
  'customer.subscription.trial_will_end',
  'customer.subscription.updated',
  'customer.tax_id.created',
  'customer.tax_id.deleted',
  'customer.tax_id.updated',

  // External account (wallet) events
  'external_account.created',
  'external_account.updated',
  'external_account.deleted',

  // Identity verification session events
  'identity.verification_session.created',
  'identity.verification_session.processing',
  'identity.verification_session.verified',
  'identity.verification_session.requires_input',
  'identity.verification_session.canceled',
  'identity.verification_session.redacted',

  // Invoice events
  'invoice.created',
  'invoice.deleted',
  'invoice.finalized',
  'invoice.marked_uncollectible',
  'invoice.paid',
  'invoice.payment_failed',
  'invoice.payment_succeeded',
  'invoice.updated',
  'invoice.voided',

  // Invoice item events
  'invoiceitem.created',
  'invoiceitem.deleted',

  // PaymentIntent events
  'payment_intent.created',
  'payment_intent.updated',
  'payment_intent.canceled',
  'payment_intent.payment_failed',
  'payment_intent.processing',
  'payment_intent.requires_action',
  'payment_intent.succeeded',

  // Payment Link events
  'payment_link.created',
  'payment_link.updated',

  // Payout events
  'payout.created',
  'payout.updated',
  'payout.paid',
  'payout.failed',
  'payout.canceled',

  // Person events
  'person.created',
  'person.updated',
  'person.deleted',

  // Product events
  'product.created',
  'product.updated',
  'product.deleted',

  // Price events
  'price.created',
  'price.updated',
  'price.deleted',

  // Promotion code events
  'promotion_code.created',
  'promotion_code.updated',

  // Refund events
  'refund.created',
  'refund.failed',
  'refund.updated',

  // Top-up events
  'topup.created',
  'topup.canceled',
  'topup.failed',
  'topup.reversed',
  'topup.succeeded',

  // Transfer events
  'transfer.created',
  'transfer.updated',
  'transfer.reversed',
] as const;

/**
 * Union type of all valid event types.
 * Use this for type-safe event handling.
 */
export type EventType = (typeof EVENT_TYPES)[number];

export type EventDataObject =
  | Account
  | ApiKey
  | Balance
  | BalanceTransaction
  | Charge
  | CheckoutSession
  | Coupon
  | Customer
  | ExternalWallet
  | IdentityVerificationSession
  | Invoice
  | InvoiceItem
  | PaymentIntent
  | PaymentLink
  | Payout
  | Person
  | Price
  | Product
  | PromotionCode
  | Refund
  | Subscription
  | TaxId
  | TopUp
  | Transfer
  | TransferReversal
  | Record<string, unknown>;

export interface Event {
  /** Unique identifier for the object. Zoneless event IDs are prefixed with `evt_z_`. */
  id: string;
  /**
   * String representing the object's type. Objects of the same type share the same value. Always `event`.
   */
  object: 'event';
  /** The connected account that originates the event. */
  account: string | null;
  /** The API version used to render `data` when the event was created. */
  api_version: string | null;
  /** Authentication context needed to fetch the event or related object. */
  context: string | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;
  /** Object containing data associated with the event. */
  data: {
    /**
     * Object containing the API resource relevant to the event. For example, an `account.updated` event contains a full [Account object](https://docs.zoneless.com/accounts/object).
     */
    object: EventDataObject;
    /**
     * Object containing the names of the updated attributes and their values prior to the event. Only included in events of type `*.updated`. If an array attribute has any updated elements, this object contains the entire array.
     */
    previous_attributes: Partial<EventDataObject> | null;
  };
  /**
   * Number of webhooks that haven't been successfully delivered (for example, to return a 2xx response) to the URLs you specify.
   * @integer
   */
  pending_webhooks: number;
  /** Information on the API request that triggers the event. */
  request: {
    /**
     * ID of the API request that caused the event. If null, the event was automatic (e.g., a scheduled payout).
     */
    id: string | null;
    /** The idempotency key transmitted during the request, if any. */
    idempotency_key: string | null;
  } | null;
  /**
   * Description of the event (for example, `account.updated` or `payout.paid`). See the [types of events](https://docs.zoneless.com/events/types).
   */
  type: EventType;

  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}
