import {
  InvoiceDiscountAmount,
  InvoiceItem,
  InvoicePeriod,
  InvoicePretaxCreditAmount,
  InvoicePricing,
  InvoiceTax,
} from './InvoiceItem';

/**
 * Stripe-compatible Invoice Line Item object for Zoneless.
 * Represents a line item on an invoice, covering subscription items, invoice items, and prorations.
 *
 * @see https://docs.stripe.com/api/invoice-line-item/object
 */
export interface InvoiceLineItem {
  /** Unique identifier for the object. */
  id: string;
  /** String representing the object's type. Objects of the same type share the same value. */
  object: 'line_item';
  /**
   * The amount, in the smallest currency unit. For USDC, this is cents (e.g., 100 = $1 USDC).
   * @integer
   */
  amount: number;
  /**
   * Three-letter currency code, in lowercase. For Zoneless, this is `usdc`.
   * @remarks **Difference from Stripe:** Uses `usdc` instead of fiat currency codes like `usd`.
   */
  currency: 'usdc';
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The amount of discount calculated per discount for this line item. */
  discount_amounts: InvoiceDiscountAmount[] | null;
  /** If true, discounts will apply to this line item. Always false for prorations. */
  discountable: boolean;
  /**
   * The discounts applied to the invoice line item. Line item discounts are applied before invoice discounts.
   */
  discounts: string[];
  /** The ID of the invoice that contains this line item. */
  invoice: string | null;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;
  /**
   * Set of key-value pairs that you can attach to an object. For subscription line items, this reflects the current metadata from the subscription unless the line was updated directly.
   */
  metadata: Record<string, string>;
  /** The parent that generated this line item. */
  parent: InvoiceLineItemParent | null;
  /**
   * The period this line item covers. For subscription line items, this is the subscription period. For invoice items, this is the time at which the invoice item was created or the period of the item.
   */
  period: InvoicePeriod;
  /** Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this line item. */
  pretax_credit_amounts: InvoicePretaxCreditAmount[] | null;
  /** The pricing information of the line item. */
  pricing: InvoicePricing | null;
  /**
   * Quantity of units for the invoice line item in integer format. For full-precision quantity, use `quantity_decimal`.
   * @integer
   */
  quantity: number | null;
  /** Non-negative decimal with at most 12 decimal places. The quantity of units for the line item. */
  quantity_decimal: string | null;
  /**
   * The subtotal of the line item, in the smallest currency unit, before any discounts or taxes.
   * @integer
   */
  subtotal: number;
  /** The tax information of the line item. */
  taxes: InvoiceTax[] | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Parent
// ─────────────────────────────────────────────────────────────────────────────

/** The parent that generated this line item. */
export interface InvoiceLineItemParent {
  /** Details about the invoice item that generated this line item. Present when type is invoice_item_details. */
  invoice_item_details: InvoiceLineItemInvoiceItemDetails | null;
  /** Details about the subscription item that generated this line item. Present when type is subscription_item_details. */
  subscription_item_details: InvoiceLineItemSubscriptionItemDetails | null;
  /** The type of parent that generated this line item. */
  type: 'invoice_item_details' | 'subscription_item_details';
}

/** Details about the invoice item that generated this line item. */
export interface InvoiceLineItemInvoiceItemDetails {
  /** The invoice item that generated this line item. Expandable. */
  invoice_item: string | InvoiceItem;
  /** Whether this is a proration. */
  proration: boolean;
  /** Additional details for proration line items. */
  proration_details: InvoiceLineItemProrationDetails | null;
  /** The subscription that the invoice item belongs to. */
  subscription: string | null;
}

/** Details about the subscription item that generated this line item. */
export interface InvoiceLineItemSubscriptionItemDetails {
  /** The invoice item that generated this line item. Expandable. */
  invoice_item: string | InvoiceItem | null;
  /** Whether this is a proration. */
  proration: boolean;
  /** Additional details for proration line items. */
  proration_details: InvoiceLineItemProrationDetails | null;
  /** The subscription that the subscription item belongs to. */
  subscription: string | null;
  /** The subscription item that generated this line item. */
  subscription_item: string;
}

/** Additional details for proration line items. */
export interface InvoiceLineItemProrationDetails {
  /**
   * For a credit proration line_item, the original debit line_items to which the credit proration applies.
   */
  credited_items: InvoiceLineItemProrationCreditedItems | null;
}

/** Credited invoice line items for a credit proration. */
export interface InvoiceLineItemProrationCreditedItems {
  /** Invoice containing the credited invoice line items. */
  invoice: string;
  /** Credited invoice line items. */
  invoice_line_items: string[];
}
