import type { ParityAreaSpec } from './Parity';

/**
 * Stripe's features, by area, and the endpoints each is made of. A feature
 * is an object of Stripe's API, or a few that belong together, and has every
 * endpoint that returns it: searching customers belongs to Customers, and
 * the tax IDs of a customer to Tax IDs. The status of a feature is worked out
 * from its endpoints, so give one only to a feature Zoneless will not have,
 * or one the endpoints say nothing about.
 *
 * The comparison of the two specs sees what an endpoint takes and returns,
 * not what the API does with it. Where a parameter is stored and not acted
 * on, or a field is always empty, say so in `gaps`, and take the sentence
 * out when the code carries it out.
 */
export const PARITY_CATALOG: ParityAreaSpec[] = [
  {
    name: 'Payments',
    description: 'Taking a payment from a customer.',
    features: [
      {
        name: 'Payment Intents',
        paths: ['/v1/payment_intents'],
        gaps: [
          {
            text: 'A payment intent created through the API cannot be paid, as there is no way to confirm it. One is paid through a Checkout Session or an invoice.',
            reason: 'payment',
          },
          {
            text: 'receipt_email is stored, and no receipt is sent.',
            reason: 'sent',
          },
        ],
      },
      {
        name: 'Charges',
        paths: ['/v1/charges'],
        gaps: [
          {
            text: 'A charge created through the API is recorded without any money moving, and capturing one changes its status only. A real charge is made by a Checkout Session or an invoice.',
            reason: 'payment',
          },
        ],
      },
      {
        name: 'Refunds',
        paths: [
          '/v1/refunds',
          '/v1/charges/{}/refund',
          '/v1/charges/{}/refunds',
          '/v1/test_helpers/refunds',
        ],
        note: 'Zoneless does not hold the key of the platform wallet, so a refund has the status requires_action until the platform signs its transaction, and can be canceled until then.',
        gaps: [
          {
            text: 'A refund that the balance does not cover is refused. It is not kept pending until the balance does.',
            reason: 'payment',
          },
        ],
      },
      {
        name: 'Checkout Sessions',
        paths: ['/v1/checkout/sessions'],
        gaps: [
          {
            text: 'allow_promotion_codes is stored, and the page a buyer pays on takes no code.',
            reason: 'page',
          },
          {
            text: 'automatic_tax is stored, and no tax is worked out.',
            reason: 'setup',
          },
          {
            text: 'shipping_options are not shown on the page a buyer pays on.',
            reason: 'page',
          },
          {
            text: 'subscription_data is not passed on to the subscription the session starts.',
            reason: 'page',
          },
          {
            text: 'Only the hosted page works, in payment and subscription mode. setup mode and the embedded values of ui_mode are accepted and cannot be completed.',
            reason: 'page',
          },
          {
            text: 'A session is not expired when expires_at passes. It is refused when someone tries to pay it.',
            reason: 'time',
          },
          {
            text: 'invoice_creation, adjustable_quantity, optional_items, custom_text and locale have no effect.',
            reason: 'page',
          },
          {
            text: 'A custom field of any type is shown as a text input.',
            reason: 'page',
          },
        ],
      },
      {
        name: 'Payment Links',
        paths: ['/v1/payment_links'],
        gaps: [
          {
            text: 'A link opens a Checkout Session, and has the gaps of one.',
            reason: 'page',
          },
          {
            text: 'application_fee_amount, application_fee_percent, on_behalf_of and transfer_data are stored, and are not passed on to the session.',
            reason: 'page',
          },
        ],
      },
      {
        name: 'Customers',
        paths: ['/v1/customers'],
        gaps: [
          {
            text: 'preferred_locales, cash_balance and the default payment method of invoice_settings are stored and not used.',
            reason: 'payment',
          },
        ],
      },
      { name: 'Shipping rates', paths: ['/v1/shipping_rates'] },
      {
        name: 'Payment records',
        paths: ['/v1/payment_records', '/v1/payment_attempt_records'],
      },
    ],
  },
  {
    name: 'Billing',
    description: 'Products, subscriptions and invoices.',
    features: [
      { name: 'Products', paths: ['/v1/products'] },
      {
        name: 'Prices',
        paths: ['/v1/prices'],
        gaps: [
          { text: 'Metered usage is stored and not billed.', reason: 'time' },
        ],
      },
      {
        name: 'Subscriptions',
        paths: ['/v1/subscriptions', '/v1/subscription_items'],
        gaps: [
          {
            text: 'A subscription created through the API cannot collect payment. Collection needs the authorisation a customer gives in Checkout.',
            reason: 'payment',
          },
          {
            text: 'discounts, tax rates, application_fee_percent and transfer_data are stored, and are not applied to its invoices.',
            reason: 'time',
          },
          {
            text: 'pause_collection stops collection, but its behavior and resumes_at are not read.',
            reason: 'time',
          },
          {
            text: 'A subscription with collection_method send_invoice is not renewed.',
            reason: 'time',
          },
          {
            text: 'billing_thresholds, add_invoice_items and pending_invoice_item_interval have no effect.',
            reason: 'time',
          },
        ],
      },
      {
        name: 'Subscription schedules',
        paths: ['/v1/subscription_schedules'],
      },
      {
        name: 'Invoices',
        paths: ['/v1/invoices', '/v1/invoiceitems', '/v1/invoice_payments'],
        gaps: [
          {
            text: 'An invoice that does not belong to a subscription cannot be collected. It can be recorded as paid.',
            reason: 'payment',
          },
          {
            text: 'Nothing is sent to the customer: there is no email.',
            reason: 'sent',
          },
          { text: 'auto_advance does not finalise a draft.', reason: 'time' },
        ],
      },
      {
        name: 'Invoice PDFs and the hosted invoice page',
        paths: ['/v1/invoice_rendering_templates'],
        status: 'missing',
        note: 'An invoice has the invoice_pdf and hosted_invoice_url fields, and both are always null.',
      },
      {
        name: 'Coupons, promotion codes and discounts',
        paths: [
          '/v1/coupons',
          '/v1/promotion_codes',
          '/v1/customers/{}/discount',
          '/v1/customers/{}/subscriptions/{}/discount',
          '/v1/subscriptions/{}/discount',
        ],
      },
      { name: 'Customer portal', paths: ['/v1/billing_portal'] },
      { name: 'Credit notes', paths: ['/v1/credit_notes'] },
      { name: 'Quotes', paths: ['/v1/quotes'] },
      {
        name: 'Usage-based billing',
        paths: ['/v1/billing'],
      },
      {
        name: 'Customer credit balance',
        paths: [
          '/v1/customers/{}/balance_transactions',
          '/v1/customers/{}/cash_balance',
          '/v1/customers/{}/cash_balance_transactions',
          '/v1/customers/{}/funding_instructions',
          '/v1/test_helpers/customers',
        ],
      },
      {
        name: 'Tax IDs',
        paths: ['/v1/tax_ids', '/v1/customers/{}/tax_ids'],
      },
      {
        name: 'Tax',
        paths: ['/v1/tax', '/v1/tax_rates', '/v1/tax_codes'],
      },
      {
        name: 'Entitlements',
        paths: ['/v1/entitlements', '/v1/products/{}/features'],
      },
      { name: 'Trial offers', paths: ['/v1/product_catalog'] },
      {
        name: 'Plans and subscriptions nested in a customer',
        paths: ['/v1/plans', '/v1/customers/{}/subscriptions'],
        note: 'The older forms of prices and subscriptions, which Stripe keeps for integrations that use them.',
      },
      { name: 'Test clocks', paths: ['/v1/test_helpers/test_clocks'] },
    ],
  },
  {
    name: 'Connect',
    description: 'Paying the sellers of a platform.',
    features: [
      {
        name: 'Accounts',
        paths: ['/v1/accounts', '/v1/account'],
        gaps: [
          {
            text: 'The payout schedule is stored. A payout is created by the platform, never on a schedule.',
            reason: 'time',
          },
          {
            text: 'charges_enabled and capabilities are reported, and nothing checks them.',
            reason: 'test_mode',
          },
          {
            text: 'An account can be deleted while it holds a balance or has payouts pending.',
            reason: 'test_mode',
          },
          { text: 'future_requirements is always empty.', reason: 'test_mode' },
        ],
      },
      {
        name: 'Persons',
        paths: ['/v1/accounts/{}/persons', '/v1/accounts/{}/people'],
      },
      { name: 'Capabilities', paths: ['/v1/accounts/{}/capabilities'] },
      {
        name: 'Account links and login links',
        paths: ['/v1/account_links', '/v1/accounts/{}/login_links'],
      },
      {
        name: 'External accounts',
        paths: ['/v1/accounts/{}/external_accounts', '/v1/external_accounts'],
      },
      {
        name: 'Transfers',
        paths: ['/v1/transfers'],
        gaps: [
          {
            text: 'A transfer with source_transaction is made from the available balance at once, and does not wait for the funds of the charge.',
            reason: 'test_mode',
          },
        ],
      },
      {
        name: 'Payouts',
        paths: ['/v1/payouts'],
        note: 'Zoneless does not hold the key of the platform wallet, so a payout is sent when the platform signs its transaction.',
      },
      {
        name: 'Transfer reversals',
        paths: ['/v1/transfers/{}/reversals'],
      },
      {
        name: 'Top-ups',
        paths: ['/v1/topups'],
        gaps: [
          {
            text: 'A top-up created through the API stays pending. One is recorded as succeeded when a deposit reaches the platform wallet.',
            reason: 'payment',
          },
        ],
      },
      {
        name: 'Balance and balance transactions',
        paths: [
          '/v1/balance',
          '/v1/balance_transactions',
          '/v1/balance_settings',
        ],
      },
      { name: 'Application fees', paths: ['/v1/application_fees'] },
      { name: 'Embedded components', paths: ['/v1/account_sessions'] },
      { name: 'Country specs', paths: ['/v1/country_specs'] },
    ],
  },
  {
    name: 'Developer tools',
    description: 'What an integration is built with.',
    features: [
      { name: 'Events', paths: ['/v1/events'] },
      {
        name: 'Webhook endpoints',
        paths: ['/v1/webhook_endpoints'],
        gaps: [
          {
            text: 'connect is ignored. An endpoint receives the events of the platform and of its connected accounts.',
            reason: 'sent',
          },
        ],
      },
      {
        name: 'Identity verification',
        paths: ['/v1/identity'],
        gaps: [
          {
            text: 'type and options are stored. The checks made are those of the workflow the platform set up with its provider.',
            reason: 'setup',
          },
        ],
      },
      { name: 'Files', paths: ['/v1/files', '/v1/file_links'] },
      { name: 'Reporting and Sigma', paths: ['/v1/reporting', '/v1/sigma'] },
      { name: 'Exchange rates', paths: ['/v1/exchange_rates'] },
    ],
  },
  {
    name: 'API v2',
    description:
      'The second version of the API, which has conventions of its own for lists, timestamps, errors and events. Zoneless serves the v1 API.',
    features: [
      {
        name: 'Accounts, persons and account links',
        paths: [
          '/v2/core/accounts',
          '/v2/core/account_links',
          '/v2/core/account_tokens',
        ],
        note: 'One account that can be a customer, a merchant and a recipient. The accounts, persons and account links of the v1 API are supported.',
      },
      {
        name: 'Events and event destinations',
        paths: ['/v2/core/events', '/v2/core/event_destinations'],
        note: 'Events that carry the ID of what changed, sent to a webhook or to a cloud event bus. The events and webhook endpoints of the v1 API are supported.',
      },
      {
        name: 'Money management',
        paths: ['/v2/money_management', '/v2/test_helpers/money_management'],
        note: 'Paying recipients from a balance held in a financial account. Zoneless pays out through the transfers and payouts of the v1 API.',
      },
      { name: 'Meter events', paths: ['/v2/billing'] },
      {
        name: 'Product catalogue imports',
        paths: ['/v2/commerce/product_catalog'],
      },
      { name: 'Sandboxes', paths: ['/v2/core/claimable_sandboxes'] },
      {
        name: 'Bank account vault',
        paths: ['/v2/core/vault'],
        status: 'not_applicable',
      },
    ],
  },
  {
    name: 'Not applicable',
    description:
      'What belongs to cards, bank accounts and physical hardware, which Zoneless does not offer.',
    features: [
      {
        name: 'Cards, bank accounts and saved payment methods',
        paths: [
          '/v1/payment_methods',
          '/v1/payment_method_configurations',
          '/v1/payment_method_domains',
          '/v1/setup_intents',
          '/v1/setup_attempts',
          '/v1/sources',
          '/v1/tokens',
          '/v1/mandates',
          '/v1/confirmation_tokens',
          '/v1/test_helpers/confirmation_tokens',
          '/v1/customer_sessions',
          '/v1/ephemeral_keys',
          '/v1/apple_pay',
          '/v1/three_d_secure',
          '/v1/payment_intents/{}/increment_authorization',
          '/v1/payment_intents/{}/verify_microdeposits',
          '/v1/customers/{}/sources',
          '/v1/customers/{}/cards',
          '/v1/customers/{}/bank_accounts',
          '/v1/customers/{}/payment_methods',
          '/v1/accounts/{}/bank_accounts',
        ],
        status: 'not_applicable',
        note: 'A customer pays from a crypto wallet, so there is no card, bank account or mandate to save.',
      },
      {
        name: 'Disputes',
        paths: ['/v1/disputes', '/v1/charges/{}/dispute'],
        status: 'not_applicable',
        note: 'A payment made on-chain is final, so there is no chargeback.',
      },
      {
        name: 'Radar',
        paths: ['/v1/radar', '/v1/reviews'],
        status: 'not_applicable',
        note: 'Fraud screening for card payments.',
      },
      {
        name: 'Issuing',
        paths: ['/v1/issuing', '/v1/test_helpers/issuing'],
        status: 'not_applicable',
      },
      {
        name: 'Terminal',
        paths: ['/v1/terminal', '/v1/test_helpers/terminal'],
        status: 'not_applicable',
      },
      {
        name: 'Treasury',
        paths: ['/v1/treasury', '/v1/test_helpers/treasury'],
        status: 'not_applicable',
      },
      {
        name: 'Financial Connections',
        paths: [
          '/v1/financial_connections',
          '/v1/link_account_sessions',
          '/v1/linked_accounts',
        ],
        status: 'not_applicable',
      },
      { name: 'Climate', paths: ['/v1/climate'], status: 'not_applicable' },
      { name: 'Apps', paths: ['/v1/apps'], status: 'not_applicable' },
      {
        name: 'Forwarding',
        paths: ['/v1/forwarding'],
        status: 'not_applicable',
      },
    ],
  },
];

export const PARITY_OTHER = {
  name: 'Other',
  description: 'Endpoints of Stripe that belong to no feature above.',
};
