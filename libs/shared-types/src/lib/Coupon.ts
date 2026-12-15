/**
 * A percentage or an amount to take off what a customer pays.
 */
export interface Coupon {
  /**
   * Unique identifier for the object. It is the ID the coupon was created with, or one that was generated for it.
   */
  id: string;
  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'coupon';
  /**
   * Amount that the coupon takes off, in the smallest unit of `currency`. Null if it takes off a percentage.
   * @integer
   */
  amount_off: number | null;
  /**
   * The products the coupon applies to. Included when it is expanded, and the coupon does not apply to every product.
   */
  applies_to?: CouponAppliesTo;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** The currency of `amount_off`, in lowercase. */
  currency: string | null;
  /**
   * How long a customer who uses the coupon has the discount. A one-time payment has it once, whatever the duration.
   * @value forever The discount applies to every payment, for as long as the customer has it.
   * @value once The discount applies to the first payment.
   * @value repeating The discount applies to the payments of the first `duration_in_months` months.
   */
  duration: 'forever' | 'once' | 'repeating';
  /**
   * The number of months the coupon applies for. Null unless `duration` is `repeating`.
   * @integer
   */
  duration_in_months: number | null;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;
  /**
   * The number of times the coupon can be redeemed, by all customers together. After that it is no longer valid.
   * @integer
   */
  max_redemptions: number | null;
  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Record<string, string>;
  /** The name of the coupon, which a customer sees at checkout. */
  name: string | null;
  /** Percentage that the coupon takes off. Null if it takes off an amount. */
  percent_off: number | null;
  /**
   * Time after which the coupon can no longer be redeemed.
   * @timestamp
   */
  redeem_by: number | null;
  /**
   * The number of times the coupon has been redeemed.
   * @integer
   */
  times_redeemed: number;
  /**
   * Whether the coupon can still be redeemed, given `redeem_by`, `max_redemptions` and `times_redeemed`.
   */
  valid: boolean;
  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}

export interface CouponAppliesTo {
  /** The IDs of the products the coupon applies to. */
  products: string[];
}

/** What is left of a coupon that has been deleted. */
export interface CouponDeleted {
  /** Unique identifier for the object. */
  id: string;
  /** String representing the object's type. */
  object: 'coupon';
  /** Always true for a deleted object. */
  deleted: true;
}
