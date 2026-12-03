import type { Product } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: Product = {
  id: 'prod_z_r3CvnB12vYj7exHh',
  object: 'product',
  active: true,
  created: 1778510761,
  default_price: null,
  description: null,
  images: [],
  marketing_features: [],
  livemode: false,
  metadata: {},
  name: 'Pro Plan',
  package_dimensions: null,
  shippable: null,
  statement_descriptor: null,
  tax_code: null,
  unit_label: null,
  updated: 1778510761,
  url: null,
  platform_account: 'acct_z_Platform123abc',
};

export const PRODUCT_RESOURCE: ApiResource = {
  tag: 'Products',
  name: 'Product',
  type: 'Product',
  description:
    'Products describe the specific goods or services you offer to your customers. For example, you might offer a Standard and Premium version of your goods or service; each version would be a separate Product. They can be used in conjunction with Prices to configure pricing in Payment Links, Checkout, and Subscriptions.',
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/products',
};
