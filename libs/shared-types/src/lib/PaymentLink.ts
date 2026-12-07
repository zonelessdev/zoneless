import type { Account } from './Account';
import {
  CheckoutAfterCompletion,
  CheckoutCustomField,
  CheckoutSessionLineItemList,
} from './CheckoutSession';

/**
 * Stripe-compatible Payment Link object for Zoneless.
 * A shareable URL that customers can use to pay, creating a Checkout Session when visited.
 *
 * @see https://docs.stripe.com/api/payment_links/object
 */
export interface PaymentLink {
  /** Unique identifier for the object. Zoneless Payment Link IDs are prefixed with `plink_z_`. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'payment_link';
  /**
   * Whether the payment link's `url` is active. If `false`, customers visiting the URL see a page saying that the link has been deactivated.
   */
  active: boolean;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @remarks Not documented on Stripe's Payment Link object; stored for list pagination.
   * @timestamp
   * @zoneless_extension
   */
  created: number;
  /** Behavior after the purchase is complete. */
  after_completion: CheckoutAfterCompletion;
  /** Whether user redeemable promotion codes are enabled. */
  allow_promotion_codes: boolean;
  /** The ID of the Connect application that created the Payment Link. */
  application: string | null;
  /**
   * The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's account.
   * @integer
   */
  application_fee_amount: number | null;
  /**
   * The percentage of the subscription invoice total that will be transferred to the application owner's account.
   */
  application_fee_percent: number | null;
  /** Configuration details for automatic tax collection. */
  automatic_tax: {
    /** If `true`, tax is calculated automatically using the customer's location. */
    enabled: boolean;
    /** The account that's liable for tax. */
    liability: {
      /** The connected account being referenced when type is account. */
      account: string | Account | null;
      /** Type of the account referenced. */
      type: 'account' | 'self';
    } | null;
  };
  /**
   * Configuration for collecting the customer's billing address. Defaults to `auto`.
   * @value auto Checkout only collects the billing address when necessary.
   * @value required Checkout always collects the customer's billing address.
   */
  billing_address_collection: 'auto' | 'required';
  /** When set, provides configuration to gather active consent from customers. */
  consent_collection: {
    /** Settings related to the payment method reuse text shown in the Checkout UI. */
    payment_method_reuse_agreement: {
      /** Determines the position and visibility of the payment method reuse agreement in the UI. */
      position: 'auto' | 'hidden';
    } | null;
    /** If set to `auto`, enables collection of customer consent for promotional communications. */
    promotions: 'auto' | 'none' | null;
    /**
     * If set to `required`, customers must accept the terms of service before paying. If set to `none`, no checkbox is shown.
     */
    terms_of_service: 'none' | 'required' | null;
  } | null;
  /**
   * Three-letter ISO currency code, in lowercase. For Zoneless, this is `usdc`.
   * @remarks **Difference from Stripe:** Zoneless settles in USDC on Solana rather than fiat currencies.
   */
  currency: string;
  /**
   * Collect additional information from your customer using custom fields. Up to 3 fields are supported.
   */
  custom_fields: CheckoutCustomField[];
  /** Display additional text for your customers using custom text. */
  custom_text: {
    /** Custom text displayed after the payment confirmation button. */
    after_submit: {
      /** Text to display. */
      message: string;
    } | null;
    /** Custom text displayed alongside shipping address collection. */
    shipping_address: {
      /** Text to display. */
      message: string;
    } | null;
    /** Custom text displayed alongside the payment confirmation button. */
    submit: {
      /** Text to display. */
      message: string;
    } | null;
    /** Custom text displayed in place of the default terms of service agreement text. */
    terms_of_service_acceptance: {
      /** Text to display. */
      message: string;
    } | null;
  };
  /**
   * Configuration for Customer creation during checkout.
   * @value always The Checkout Session always creates a Customer when confirmation is attempted.
   * @value if_required (Default) The Checkout Session only creates a Customer if one is required for confirmation.
   */
  customer_creation: 'always' | 'if_required';
  /** The custom message displayed to a customer when a payment link is no longer active. */
  inactive_message: string | null;
  /** Configuration for creating an invoice for payment-mode payment links. */
  invoice_creation: {
    /** Enable creating an invoice on successful payment. */
    enabled: boolean;
    /** Configuration for the invoice. Default invoice values are used if unspecified. */
    invoice_data: {
      /** The account tax IDs associated with the invoice. */
      account_tax_ids: string[] | null;
      /** Custom fields displayed on the invoice. */
      custom_fields:
        | {
            /** The name of the custom field. */
            name: string;
            /** The value of the custom field. */
            value: string;
          }[]
        | null;
      /** An arbitrary string attached to the object. */
      description: string | null;
      /** Footer displayed on the invoice. */
      footer: string | null;
      /** The connected account that issues the invoice. */
      issuer: {
        /** The connected account being referenced when type is account. */
        account: string | Account | null;
        /** Type of the account referenced. */
        type: 'account' | 'self';
      } | null;
      /** Set of key-value pairs that you can attach to an object. */
      metadata: Record<string, string> | null;
      /** Options for invoice PDF rendering. */
      rendering_options: {
        /** How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. */
        amount_tax_display: string | null;
        /** ID of the invoice rendering template to be used for the generated invoice. */
        template: string | null;
      } | null;
    } | null;
  } | null;
  /**
   * The line items representing what is being sold. To page through all of them, use the line items endpoint.
   */
  line_items: CheckoutSessionLineItemList | null;
  /** If the object exists in live mode, the value is true. If the object exists in test mode, the value is false. */
  livemode: boolean;
  /** Settings for Managed Payments for this Payment Link and resulting Checkout Sessions, Payment Intents, Invoices, and Subscriptions. */
  managed_payments: {
    /** Indicates whether Managed Payments is enabled for this transaction. */
    enabled: boolean;
  } | null;
  /**
   * Set of key-value pairs that you can attach to an object. Useful for storing additional information in a structured format.
   */
  metadata: Record<string, string>;
  /** Details on the state of name collection for the payment link. */
  name_collection: {
    /** The settings applied for collecting a business's name. */
    business: {
      /** Indicates whether business name collection is enabled. */
      enabled: boolean;
      /** Whether the customer is required to complete the field before checking out. Defaults to false. */
      optional: boolean;
    } | null;
    /** The settings applied for collecting an individual's name. */
    individual: {
      /** Indicates whether individual name collection is enabled. */
      enabled: boolean;
      /** Whether the customer is required to complete the field before checking out. Defaults to false. */
      optional: boolean;
    } | null;
  } | null;
  /** The account on behalf of which to charge. */
  on_behalf_of: string | Account | null;
  /**
   * The optional items presented to the customer at checkout.
   * @remarks Stripe does not publicly document the nested shape of this field.
   */
  optional_items: object[] | null;
  /** Parameters passed to PaymentIntent creation during checkout. */
  payment_intent_data: PaymentLinkPaymentIntentData | null;
  /**
   * Configuration for collecting a payment method during checkout. Defaults to `always`.
   * @value always The Checkout Session always collects a PaymentMethod.
   * @value if_required The Checkout Session only collects a PaymentMethod if there is an amount due.
   */
  payment_method_collection: 'always' | 'if_required';
  /**
   * Payment-method-specific configuration.
   * @remarks Stripe defines many per-payment-method-type option bags here that are specific to
   * fiat payment rails. Zoneless only accepts USDC wallet payments; the documented `card`
   * restrictions shape is retained for API parity.
   */
  payment_method_options: {
    /** Configuration for `card` payment methods, retained for API parity. */
    card: {
      /** Restrictions to apply to the card payment method. */
      restrictions: {
        /** The card brands to block. */
        brands_blocked: (
          | 'american_express'
          | 'discover_global_network'
          | 'mastercard'
          | 'visa'
        )[];
      } | null;
    } | null;
  } | null;
  /**
   * The list of payment method types that customers can use. When `null`, relevant payment methods enabled in your payment method settings are shown dynamically.
   * @remarks **Difference from Stripe:** Zoneless currently accepts `crypto` (USDC on Solana) rather than cards or other fiat rails.
   */
  payment_method_types: string[] | null;
  /** Controls phone number collection settings during checkout. */
  phone_number_collection: {
    /** If `true`, a phone number is collected during checkout. */
    enabled: boolean;
  };
  /** Settings that restrict the usage of a payment link. */
  restrictions: {
    /** Configuration for the completed_sessions restriction type. */
    completed_sessions: {
      /**
       * The current number of checkout sessions that have been completed on the payment link toward the restriction limit.
       * @integer
       */
      count: number;
      /**
       * The maximum number of checkout sessions that can be completed for this restriction.
       * @integer
       */
      limit: number;
    };
  } | null;
  /** Configuration for collecting the customer's shipping address. */
  shipping_address_collection: {
    /**
     * Two-letter ISO country codes representing which countries Checkout should offer as shipping locations.
     * @remarks Stripe defines ~240 supported country codes here; kept as a plain string array for maintainability.
     */
    allowed_countries: string[];
  } | null;
  /** The shipping rate options applied to sessions created by this payment link. */
  shipping_options: {
    /**
     * A non-negative integer in the smallest currency unit representing how much to charge.
     * @integer
     */
    shipping_amount: number;
    /** The ID of the Shipping Rate to use for this shipping option. */
    shipping_rate: string;
  }[];
  /**
   * Indicates the type of transaction being performed, which customizes relevant text on the page such as the submit button.
   * @value auto Default value. `pay` is used in all scenarios.
   * @value book Recommended when offering bookings.
   * @value donate Recommended when accepting donations.
   * @value pay Submit button uses a buy-style label.
   * @value subscribe Submit button uses a subscribe-style label.
   */
  submit_type: 'auto' | 'book' | 'donate' | 'pay' | 'subscribe';
  /**
   * When creating a subscription, the specified configuration data is used. There must be at least one line item with a recurring price to use `subscription_data`.
   */
  subscription_data: PaymentLinkSubscriptionData | null;
  /** Details on the state of tax ID collection for the payment link. */
  tax_id_collection: {
    /** Indicates whether tax ID collection is enabled for the session. */
    enabled: boolean;
  };
  /**
   * The account (if any) the payments are attributed to for tax reporting, and where funds from each payment are transferred.
   */
  transfer_data: {
    /**
     * The amount in the smallest currency unit that will be transferred to the destination account. By default, the entire amount is transferred.
     * @integer
     */
    amount: number | null;
    /** The connected account receiving the transfer. */
    destination: string | Account;
  } | null;
  /** The public URL that can be shared with customers. */
  url: string;

  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;

  /**
   * Opaque slug used in the public payment link URL (`/b/{url_slug}`). Distinct from `id` so shareable links do not expose the API object ID.
   * @zoneless_extension
   */
  url_slug: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Payment Intent Data
// ─────────────────────────────────────────────────────────────────────────────

/** Parameters passed to PaymentIntent creation during checkout. */
export interface PaymentLinkPaymentIntentData {
  /** Indicates when funds will be captured from the customer's account. */
  capture_method: 'automatic' | 'automatic_async' | 'manual' | null;
  /** An arbitrary string attached to the object. */
  description: string | null;
  /** Set of key-value pairs that will set metadata on Payment Intents generated from this payment link. */
  metadata: Record<string, string>;
  /** Indicates that you intend to make future payments with the payment method collected during checkout. */
  setup_future_usage: 'off_session' | 'on_session' | null;
  /** Text retained for API compatibility as a statement descriptor. */
  statement_descriptor: string | null;
  /** Suffix retained for API compatibility with statement descriptors. */
  statement_descriptor_suffix: string | null;
  /** A string that identifies the resulting payment as part of a group. */
  transfer_group: string | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Subscription Data
// ─────────────────────────────────────────────────────────────────────────────

/** Configuration data used when creating a subscription from this payment link. */
export interface PaymentLinkSubscriptionData {
  /** The subscription's description, meant to be displayable to the customer. */
  description: string | null;
  /** All invoices are billed using the specified settings. */
  invoice_settings: {
    /** The connected account that issues the invoice. */
    issuer: {
      /** The connected account being referenced when type is account. */
      account: string | Account | null;
      /** Type of the account referenced. */
      type: 'account' | 'self';
    };
  };
  /** Set of key-value pairs that will set metadata on Subscriptions generated from this payment link. */
  metadata: Record<string, string>;
  /**
   * Integer representing the number of trial period days before the customer is charged for the first time.
   * @integer
   */
  trial_period_days: number | null;
  /** Settings related to subscription trials. */
  trial_settings: {
    /** Defines how the subscription should behave when the free trial ends. */
    end_behavior: {
      /** Indicates how the subscription should change when the trial ends if the user did not provide a payment method. */
      missing_payment_method: 'cancel' | 'create_invoice' | 'pause';
    };
  } | null;
}
