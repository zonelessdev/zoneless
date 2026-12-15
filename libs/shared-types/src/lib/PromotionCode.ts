import type { Coupon, CouponDeleted } from './Coupon';
import type { Customer } from './Customer';

/**
 * A code a customer enters to use a coupon.
 */
export interface PromotionCode {
  /**
   * Unique identifier for the object. Zoneless promotion code IDs are prefixed with `promo_z_`.
   */
  id: string;
  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'promotion_code';
  /**
   * Whether the code can be used. It cannot once it has expired or been used as often as it can be, or once its coupon is no longer valid.
   */
  active: boolean;
  /**
   * The code a customer enters, in any case. No two active codes for the same customer have the same text.
   */
  code: string;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** The customer who can use the code. Null if every customer can. */
  customer: string | Customer | null;
  /** Always null: a code for an account is given the account's customer. */
  customer_account: string | null;
  /**
   * Time at which the code can no longer be used.
   * @timestamp
   */
  expires_at: number | null;
  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;
  /**
   * The number of times the code can be used, by all customers together.
   * @integer
   */
  max_redemptions: number | null;
  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Record<string, string>;
  /** What the code gives to a customer who uses it. */
  promotion: {
    /** The coupon the code is for. */
    coupon: string | Coupon | CouponDeleted | null;
    /**
     * The type of promotion.
     * @value coupon The code is for a coupon.
     */
    type: 'coupon';
  };
  /** What an order has to be for the code to be used on it. */
  restrictions: {
    /** Whether the code is only for customers who have not paid before. */
    first_time_transaction: boolean;
    /**
     * The least an order can come to before the discount, in the smallest unit of `minimum_amount_currency`.
     * @integer
     */
    minimum_amount: number | null;
    /** The currency of `minimum_amount`, in lowercase. */
    minimum_amount_currency: string | null;
  };
  /**
   * The number of times the code has been used.
   * @integer
   */
  times_redeemed: number;
  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}
