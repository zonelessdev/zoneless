import type { PromotionCode } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { COUPON_EXAMPLE } from './coupons';

export const PROMOTION_CODE_EXAMPLE: PromotionCode = {
  id: 'promo_z_4Kd8WnYt2RsVq7Lm',
  object: 'promotion_code',
  active: true,
  code: 'ORCHARD',
  created: 1779184377,
  customer: null,
  customer_account: null,
  expires_at: null,
  livemode: false,
  max_redemptions: null,
  metadata: {},
  promotion: { type: 'coupon', coupon: COUPON_EXAMPLE.id },
  restrictions: {
    first_time_transaction: false,
    minimum_amount: null,
    minimum_amount_currency: null,
  },
  times_redeemed: 0,
  platform_account: 'acct_z_Platform123abc',
};

export const PROMOTION_CODE_RESOURCE: ApiResource = {
  tag: 'Promotion Codes',
  name: 'Promotion Code',
  type: 'PromotionCode',
  description:
    'A promotion code is what a customer enters at checkout to use a [coupon](https://docs.zoneless.com/coupons). A coupon can have many, each with its own limits: one customer, a first order, a minimum amount, a number of redemptions, or a date.\n\nSet `allow_promotion_codes` on a [Checkout Session](https://docs.zoneless.com/checkout-sessions) or a [payment link](https://docs.zoneless.com/payment-links) to let customers enter one.',
  example: PROMOTION_CODE_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/promotion_codes/object',
};
