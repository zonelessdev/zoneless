import type { SubscriptionItem } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { PRICE_EXAMPLE } from './prices';

export const SUBSCRIPTION_ITEM_EXAMPLE: SubscriptionItem = {
  id: 'si_z_9Km2pQxR4vL8nHw',
  object: 'subscription_item',
  billed_until: null,
  billing_thresholds: null,
  created: 1784745601,
  current_period_end: 1787424000,
  current_period_start: 1784745600,
  discounts: [],
  metadata: {},
  price: PRICE_EXAMPLE.id,
  quantity: 1,
  subscription: 'sub_z_1QvK9mR2eZvKYlo2CxH4pN8w',
  tax_rates: [],
  platform_account: 'acct_z_Platform123abc',
};

export const SUBSCRIPTION_ITEM_RESOURCE: ApiResource = {
  tag: 'Subscription Items',
  name: 'Subscription Item',
  type: 'SubscriptionItem',
  description:
    'Subscription items let a subscription hold more than one price. Each item pairs a price with a quantity, and the subscription bills for all of its items on the same cycle. Items are also added and changed through the `items` parameter when you create or update a subscription.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'Adding, changing or removing an item emits `customer.subscription.updated` on the parent subscription. Zoneless does not emit `subscription_item.*` events.',
    },
  ],
  example: SUBSCRIPTION_ITEM_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/subscription_items',
};
