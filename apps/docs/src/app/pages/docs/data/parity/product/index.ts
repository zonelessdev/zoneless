import { CHECKOUT_LINKS_PRODUCT_AREA } from './checkout-links';
import { PAYMENTS_REST_PRODUCT_AREA } from './payments-rest';
import { BILLING_PRODUCT_AREA } from './billing';
import { INVOICING_PRODUCT_AREA } from './invoicing';
import { CONNECT_PRODUCT_AREA } from './connect';
import { REPORTS_MONEY_PRODUCT_AREA } from './reports-money';
import { ACCOUNT_DASHBOARD_PRODUCT_AREA } from './account-dashboard';
import type { ProductArea } from '../../types';

export { PRODUCT_CAPABILITIES } from './capabilities';

/** Everything Stripe offers outside its API, by area, with what Zoneless has. */
export const PRODUCT_CATALOG: ProductArea[] = [
  CHECKOUT_LINKS_PRODUCT_AREA,
  PAYMENTS_REST_PRODUCT_AREA,
  BILLING_PRODUCT_AREA,
  INVOICING_PRODUCT_AREA,
  CONNECT_PRODUCT_AREA,
  REPORTS_MONEY_PRODUCT_AREA,
  ACCOUNT_DASHBOARD_PRODUCT_AREA,
];
