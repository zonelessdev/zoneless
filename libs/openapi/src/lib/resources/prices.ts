import type { Price } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

export const PRICE_EXAMPLE: Price = {
  id: 'price_z_yXmLn04Bpw9Wbjx2',
  object: 'price',
  active: true,
  billing_scheme: 'per_unit',
  created: 1778605292,
  currency: 'usdc',
  custom_unit_amount: null,
  livemode: false,
  lookup_key: null,
  metadata: {},
  nickname: 'Pro Plan Price',
  product: 'prod_z_oJaYlHpf6YmRzCMm',
  recurring: {
    interval: 'month',
    interval_count: 1,
    meter: null,
    trial_period_days: null,
    usage_type: 'licensed',
  },
  tax_behavior: 'unspecified',
  tiers_mode: null,
  transform_quantity: null,
  type: 'recurring',
  unit_amount: 1000,
  unit_amount_decimal: '1000',
  platform_account: 'acct_z_Platform123abc',
  subscription_plan_pda: null,
};

export const PRICE_RESOURCE: ApiResource = {
  tag: 'Prices',
  name: 'Price',
  type: 'Price',
  description:
    'Prices define the unit cost, currency, and (optional) billing cycle for both recurring and one-time purchases of products. Products help you track inventory or provisioning, and prices help you track payment terms. Different physical goods or levels of service should be represented by products, and pricing options should be represented by prices. This approach lets you change prices without having to change your provisioning scheme. For example, you might have a single "Pro pass" product that has prices for $10 USDC/month, $100 USDC/year, and $9 USDC once-off.',
  example: PRICE_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/prices',
};
