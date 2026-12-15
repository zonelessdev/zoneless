import type { Coupon } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

export const COUPON_EXAMPLE: Coupon = {
  id: 'HARVEST15',
  object: 'coupon',
  amount_off: null,
  created: 1779184320,
  currency: null,
  duration: 'once',
  duration_in_months: null,
  livemode: false,
  max_redemptions: 200,
  metadata: {},
  name: 'Harvest sale',
  percent_off: 15,
  redeem_by: null,
  times_redeemed: 0,
  valid: true,
  platform_account: 'acct_z_Platform123abc',
};

export const COUPON_RESOURCE: ApiResource = {
  tag: 'Coupons',
  name: 'Coupon',
  type: 'Coupon',
  description:
    'A coupon takes a percentage or an amount off what a customer pays. You can limit it to some of your products, to a number of redemptions, or to a date.\n\nGive a coupon to a [Checkout Session](https://docs.zoneless.com/checkout-sessions) in `discounts`, or create [promotion codes](https://docs.zoneless.com/promotion-codes) for it that customers enter at checkout.',
  notes: [
    {
      variant: 'info',
      title: 'One-time payments:',
      text: 'Coupons apply to Checkout Sessions in `payment` mode. Subscriptions, invoices and customers do not take them yet, so `duration` has no effect.',
    },
  ],
  example: COUPON_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/coupons/object',
};
