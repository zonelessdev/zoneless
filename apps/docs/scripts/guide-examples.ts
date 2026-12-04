/**
 * The examples of the guides that are one request to the API. Each is written
 * here once, and the generator writes it in cURL and for every SDK, as it
 * does the examples of the API reference.
 *
 * A guide shows one with `tabs: GUIDE_EXAMPLES['create-account']`. Run
 * `npx nx run docs:generate-reference` after changing this file.
 */

export interface GuideExample {
  /** The operation the example calls, as the spec has it: `post /v1/accounts`. */
  operation: string;
  /** What the example calls the result, in snake_case: `account_link`. */
  variable: string;
  /** A value for each ID in the path, in order. */
  ids?: string[];
  params?: object;
  /** The connected account the request is made as. */
  account?: string;
  idempotencyKey?: string;
  /**
   * True for a step of a guide that has already built the client: the SDK
   * examples then show the call alone.
   */
  continues?: boolean;
}

const ACCOUNT = 'acct_z_1Nv0FGQ9RKHgCVdK';

export const GUIDE_EXAMPLES: Record<string, GuideExample> = {
  'create-account': {
    operation: 'post /v1/accounts',
    variable: 'account',
    continues: true,
    params: {
      type: 'express',
      country: 'US',
      email: 'seller@example.com',
      capabilities: { transfers: { requested: true } },
    },
  },
  'create-account-link': {
    operation: 'post /v1/account_links',
    variable: 'account_link',
    continues: true,
    params: {
      account: ACCOUNT,
      refresh_url: 'https://yoursite.com/reauth',
      return_url: 'https://yoursite.com/return',
      type: 'account_onboarding',
    },
  },
  'create-transfer': {
    operation: 'post /v1/transfers',
    variable: 'transfer',
    continues: true,
    params: {
      amount: 1,
      currency: 'usdc',
      destination: ACCOUNT,
      description: 'Payment for services',
    },
  },
  'create-payout': {
    operation: 'post /v1/payouts',
    variable: 'payout',
    continues: true,
    params: { amount: 1, currency: 'usdc' },
    account: ACCOUNT,
  },
  'create-checkout-session': {
    operation: 'post /v1/checkout/sessions',
    variable: 'session',
    params: {
      success_url: 'https://yoursite.com/success',
      cancel_url: 'https://yoursite.com/cancel',
      line_items: [
        {
          price_data: {
            currency: 'usdc',
            unit_amount: 1000,
            product_data: { name: 'My first product' },
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
    },
  },
  'retrieve-balance-as-account': {
    operation: 'get /v1/balance',
    variable: 'balance',
    account: ACCOUNT,
  },
  'idempotent-request': {
    operation: 'post /v1/accounts',
    variable: 'account',
    params: { type: 'express', country: 'US', email: 'seller@example.com' },
    idempotencyKey: 'KG5LxwFBepaKHyUD',
  },
  'paginated-request': {
    operation: 'get /v1/accounts',
    variable: 'accounts',
    params: { limit: 3, starting_after: ACCOUNT },
  },
  'expanded-request': {
    operation: 'get /v1/prices/{price}',
    variable: 'price',
    ids: ['price_z_yXmLn04Bpw9Wbjx2'],
    params: { expand: ['product', 'product.default_price'] },
  },
  'unset-field': {
    operation: 'post /v1/customers/{customer}',
    variable: 'customer',
    ids: ['cus_z_Hk2pV8sQ4nTbW7dM'],
    params: { description: '' },
  },
  'create-webhook-endpoint': {
    operation: 'post /v1/webhook_endpoints',
    variable: 'webhook_endpoint',
    params: {
      url: 'https://yoursite.com/webhook',
      enabled_events: [
        'checkout.session.completed',
        'invoice.paid',
        'customer.subscription.updated',
      ],
    },
  },
};
