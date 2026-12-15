// What Stripe offers outside its API in this area, and what Zoneless has of
// it. Written by hand: change a status or a note when a feature is built.
import type { ProductArea } from '../../types';

export const PAYMENTS_REST_PRODUCT_AREA: ProductArea = {
  name: 'Payments and customers in the dashboard',
  description:
    'Seeing and acting on payments and customers by hand, and the payment forms a site can embed.',
  groups: [
    {
      name: 'Payments list and detail',
      features: [
        {
          id: 'payments.payments-list-and-detail.payments-list-with-a-status-filter',
          name: 'Payments list with a status filter',
          status: 'supported',
          description: 'See every payment in one list and narrow it by status',
          note: 'Transactions > Payments has status pills: All, Succeeded, Incomplete, Canceled, Uncaptured',
          docs: 'payments/payment-intents/verifying-status',
        },
        {
          id: 'payments.payments-list-and-detail.plain-payment-statuses',
          name: 'Plain payment statuses',
          status: 'partial',
          needs: ['dashboard-crud'],
          description:
            'Read a simple status on each payment instead of the raw API state',
          note: 'Rows show Succeeded, Incomplete, Canceled, Refunded, Partial refund or Refund pending; no Pending, Failed or Uncaptured labels',
          docs: 'payments/payment-intents/verifying-status',
        },
        {
          id: 'payments.payments-list-and-detail.tabs-for-payments-payouts-top-ups-and-all-activi',
          name: 'Tabs for payments, payouts, top-ups and all activity',
          status: 'supported',
          description:
            'Switch the transactions page between kinds of money movement',
          note: 'Transactions has Payments, Payouts, Top-ups, Transfers and All activity tabs',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.payments-list-and-detail.transfers-and-collected-fees-beside-payments',
          name: 'Transfers and collected fees beside payments',
          status: 'partial',
          needs: ['connect-money'],
          description:
            'See transfers and the fees a platform collected next to its payments',
          note: "A Transfers tab lists transfers; application fees show only in a payment's breakdown, not as a list",
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.payments-list-and-detail.filter-payments-by-date-amount-method-or-custome',
          name: 'Filter payments by date, amount, method or customer',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Narrow the payments list by more than status',
          note: 'Status pills are the only filter',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.payments-list-and-detail.export-payments-to-csv',
          name: 'Export payments to CSV',
          status: 'supported',
          description: 'Download the payments list to use the data elsewhere',
          note: 'Download button on Transactions exports the current tab and status filter; fixed columns, no date range',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.payments-list-and-detail.payments-across-the-accounts-of-an-organization',
          name: 'Payments across the accounts of an organization',
          status: 'missing',
          needs: ['team-access', 'search-filters'],
          description:
            'List payments from several accounts together and filter by account',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.payments-list-and-detail.standalone-3d-secure-tab',
          name: 'Standalone 3D Secure tab',
          status: 'not_applicable',
          description:
            'List card authentications that were run without a payment',
          note: 'Card authentication',
        },
        {
          id: 'payments.payments-list-and-detail.create-a-payment-by-hand',
          name: 'Create a payment by hand',
          status: 'missing',
          needs: ['dashboard-crud'],
          description:
            'Take a one-time payment from the dashboard by typing in the amount and payment details',
          note: 'The "Create Payment" button on a customer is dimmed and does nothing',
          docs: 'payments/place-a-hold-on-a-payment-method',
        },
        {
          id: 'payments.payments-list-and-detail.authorize-now-capture-later',
          name: 'Authorize now, capture later',
          status: 'not_applicable',
          description:
            'Hold an amount when creating a payment by hand and collect it later',
          note: 'A hold on funds is a card concept',
          docs: 'payments/place-a-hold-on-a-payment-method',
        },
        {
          id: 'payments.payments-list-and-detail.capture-a-held-payment',
          name: 'Capture a held payment',
          status: 'not_applicable',
          description:
            'Collect all or part of a held amount from the payment page',
          note: 'A card hold. The API can capture a charge and the list filters Uncaptured, but there is no Capture button',
          docs: 'payments/place-a-hold-on-a-payment-method',
        },
        {
          id: 'payments.payments-list-and-detail.cancel-a-payment',
          name: 'Cancel a payment',
          status: 'missing',
          needs: ['dashboard-crud'],
          description: 'Stop a payment that has not completed, giving a reason',
          note: 'API only (POST /v1/payment_intents/:id/cancel); the dashboard has no Cancel button',
          docs: 'refunds',
        },
        {
          id: 'payments.payments-list-and-detail.activity-timeline-on-a-payment',
          name: 'Activity timeline on a payment',
          status: 'partial',
          needs: ['dashboard-crud', 'developer-tools'],
          description:
            'Follow each step a payment went through and open an entry for more detail',
          note: 'Recent activity shows when the payment started and its current state; no step-by-step history',
          docs: 'refunds',
        },
        {
          id: 'payments.payments-list-and-detail.metadata-on-the-payment-page',
          name: 'Metadata on the payment page',
          status: 'supported',
          description:
            'See and edit the key-value data attached to a payment, such as an order ID',
          note: 'Payment detail lists metadata and edits it in a key-value dialog; it is the only editable field',
          docs: 'payments/payment-intents',
        },
        {
          id: 'payments.payments-list-and-detail.add-a-note-to-a-payment',
          name: 'Add a note to a payment',
          status: 'missing',
          needs: ['dashboard-crud'],
          description:
            'Leave an internal note on a payment for the rest of the team',
        },
        {
          id: 'payments.payments-list-and-detail.inspect-the-raw-object-behind-a-payment',
          name: 'Inspect the raw object behind a payment',
          status: 'missing',
          needs: ['developer-tools'],
          description:
            "Open a payment's underlying object as JSON to see its exact state",
          note: 'The page lists the five latest events, without their payloads',
          docs: 'payments/payment-intents/verifying-status',
        },
        {
          id: 'payments.payments-list-and-detail.linked-objects-on-the-payment-page',
          name: 'Linked objects on the payment page',
          status: 'partial',
          needs: ['dashboard-crud', 'tax'],
          description:
            'From a payment, reach the product, invoice and subscription behind it and see its tax',
          note: 'Links the customer and, for a payment made at checkout, its products and coupon; shows charge, balance transaction and statement descriptor. No invoice, subscription or tax',
          docs: 'payments/managed-payments/set-up',
        },
        {
          id: 'payments.payments-list-and-detail.payment-breakdown',
          name: 'Payment breakdown',
          status: 'partial',
          needs: ['tax'],
          description:
            "See how a payment's amount splits into fees, tax and what is left",
          note: 'Payment detail shows the items, subtotal, discount and total of the checkout, then the application fee, refunds and net; no tax lines',
          docs: 'payments/managed-payments/changelog',
        },
        {
          id: 'payments.payments-list-and-detail.receipt-history-view-and-resend',
          name: 'Receipt history, view and resend',
          status: 'missing',
          needs: ['email'],
          description:
            'Open the receipt for a payment and send it to the customer again',
          docs: 'payments/managed-payments/set-up',
        },
        {
          id: 'payments.payments-list-and-detail.automatic-email-receipt',
          name: 'Automatic email receipt',
          status: 'missing',
          needs: ['email'],
          description:
            'Email the customer a branded receipt when a payment succeeds',
          note: 'No email is sent; receipt_email is stored only',
          docs: 'payments/quickstart-payment-intents',
        },
        {
          id: 'payments.payments-list-and-detail.payment-emails-to-the-merchant',
          name: 'Payment emails to the merchant',
          status: 'missing',
          needs: ['email'],
          description:
            'Choose to be emailed about payment events such as a successful payment',
          docs: 'payments/payment-intents/verifying-status',
        },
        {
          id: 'payments.payments-list-and-detail.run-payments-by-hand-instead-of-webhooks',
          name: 'Run payments by hand instead of webhooks',
          status: 'partial',
          needs: ['email', 'dashboard-crud'],
          description:
            'At low volume, watch payments, send receipts and handle payouts from the dashboard with no code',
          note: 'Payments can be watched and connected accounts paid out by hand, and payments refunded; no receipts or retries',
          docs: 'payments/payment-methods',
        },
        {
          id: 'payments.payments-list-and-detail.statement-descriptor-prefix',
          name: 'Statement descriptor prefix',
          status: 'not_applicable',
          description:
            'Set the text customers see on their card or bank statement',
          note: 'A wallet transfer has no statement line',
          docs: 'payments/payment-intents',
        },
      ],
    },
    {
      name: 'Refunds',
      features: [
        {
          id: 'payments.refunds.refund-a-payment-in-full',
          name: 'Refund a payment in full',
          status: 'supported',
          description:
            'Send the whole amount of a payment back from the payments list or the payment page',
          note: 'The platform signs each refund with its wallet',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.refund-part-of-a-payment',
          name: 'Refund part of a payment',
          status: 'supported',
          description:
            'Send back less than the full amount, more than once if needed',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.give-a-reason-for-a-refund',
          name: 'Give a reason for a refund',
          status: 'supported',
          description:
            'Pick a reason when refunding, with a written note when the reason is Other',
          note: 'The note is kept in the metadata of the refund',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.refund-several-payments-at-once',
          name: 'Refund several payments at once',
          status: 'missing',
          needs: ['dashboard-crud'],
          description:
            'Tick payments across pages of the list and refund them all in full',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.see-refunded-payments-in-the-list',
          name: 'See refunded payments in the list',
          status: 'partial',
          needs: ['search-filters'],
          description:
            'Filter the payments list to refunded, partly refunded and refund-pending payments',
          note: 'Each payment in the list says whether it is refunded, partly refunded or waiting on a refund; no filter for them',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.refund-state-on-the-payment',
          name: 'Refund state on the payment',
          status: 'supported',
          description:
            'See whether each refund on a payment is pending, succeeded, failed or canceled',
          docs: 'payments/customer-balance/refunding',
        },
        {
          id: 'payments.refunds.email-the-customer-about-a-refund',
          name: 'Email the customer about a refund',
          status: 'missing',
          needs: ['email'],
          description:
            'Turn on an email that tells the customer their refund is on its way',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.see-why-a-refund-failed',
          name: 'See why a refund failed',
          status: 'supported',
          description:
            'Read the failure reason when a refund bounces and the money returns to the balance',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.let-connected-accounts-issue-refunds',
          name: 'Let connected accounts issue refunds',
          status: 'missing',
          needs: ['embedded-ui', 'connect-seller'],
          description:
            "Give connected accounts a refund button inside the platform's own site",
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.cancel-a-refund',
          name: 'Cancel a refund',
          status: 'supported',
          description:
            'Stop a refund before it reaches the customer, choosing which partial refund to cancel',
          note: 'Until the platform has signed it',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.check-whether-a-refund-was-a-reversal',
          name: 'Check whether a refund was a reversal',
          status: 'not_applicable',
          description:
            'Open the refund entry in the timeline to see if the charge was reversed instead',
          note: 'A card network reversal',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.trace-a-refund-by-reference-number',
          name: 'Trace a refund by reference number',
          status: 'not_applicable',
          description:
            'Find the reference a customer can give their bank to locate a refund',
          note: 'Card and bank reference numbers (ARN, STAN, RRN)',
          docs: 'refunds',
        },
        {
          id: 'payments.refunds.choose-where-a-refund-goes',
          name: 'Choose where a refund goes',
          status: 'not_applicable',
          description:
            "Return a bank transfer payment to the customer's bank account or to their held balance",
          note: 'Bank transfer refunds only',
          docs: 'payments/customer-balance/refunding',
        },
        {
          id: 'payments.refunds.refund-email-and-bank-details-page',
          name: 'Refund email and bank details page',
          status: 'not_applicable',
          description:
            'Ask the customer by email for the bank account a refund should be paid into',
          note: 'Collects a bank account for the refund',
          docs: 'payments/customer-balance/refunding',
        },
      ],
    },
    {
      name: 'Customers',
      features: [
        {
          id: 'payments.customers.customers-list-and-customer-page',
          name: 'Customers list and customer page',
          status: 'supported',
          description:
            'Browse customers and open one to see its details and activity',
          note: 'Customers lists name, email, description, country and created date, ten per page, and opens a detail page',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.add-a-customer-by-hand',
          name: 'Add a customer by hand',
          status: 'supported',
          description: 'Create a customer profile from the dashboard',
          note: 'Add customer: individual or company, contact, billing and shipping address, language, tax status, tax IDs, metadata',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.edit-a-customer',
          name: 'Edit a customer',
          status: 'supported',
          description: "Change a customer's details after it was created",
          note: 'A slide panel edits the same fields and metadata',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.delete-a-customer',
          name: 'Delete a customer',
          status: 'supported',
          description: 'Remove a customer from the account',
          note: "From the list's row menu or the customer page, with a warning that it cancels their subscriptions",
        },
        {
          id: 'payments.customers.search-customers-by-name-or-email',
          name: 'Search customers by name or email',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Find a customer from a search box on the customers page',
        },
        {
          id: 'payments.customers.filter-the-customers-list',
          name: 'Filter the customers list',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Narrow customers by email, creation date, type or payment standing',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.export-customers',
          name: 'Export customers',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Download the customers list as a file',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.customers-across-the-accounts-of-an-organization',
          name: 'Customers across the accounts of an organization',
          status: 'missing',
          needs: ['team-access'],
          description:
            'List shared and unshared customers from several accounts in one place',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.payments-on-the-customer-page',
          name: 'Payments on the customer page',
          status: 'partial',
          needs: ['dashboard-crud', 'search-filters'],
          description:
            'Open a customer and see all the payments that customer has made',
          note: 'The customer page lists the five latest payments; no paging and no link to the full list',
          docs: 'payments/machine/mpp/collect-customer-information',
        },
        {
          id: 'payments.customers.subscriptions-invoices-and-quotes-on-the-custome',
          name: 'Subscriptions, invoices and quotes on the customer page',
          status: 'partial',
          needs: ['quotes'],
          description:
            'See what a customer subscribes to and has been billed or quoted',
          note: 'Shows the five latest subscriptions and invoices; Quotes is an empty placeholder',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.customers.payment-methods-section',
          name: 'Payment methods section',
          status: 'missing',
          needs: ['dashboard-crud', 'checkout-behaviour'],
          description:
            'See the payment methods saved to a customer and add one',
          note: 'An empty placeholder on the customer page',
          docs: 'payments/customer-balance',
        },
        {
          id: 'payments.customers.customer-credit-invoice-balance',
          name: 'Customer credit (invoice) balance',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Keep a credit or debit per customer that offsets their future invoices',
          note: '"Customer invoice balance" is an empty placeholder',
          docs: 'payments/customer-balance',
        },
        {
          id: 'payments.customers.customers-with-remaining-balances',
          name: 'Customers with remaining balances',
          status: 'not_applicable',
          description:
            'Filter customers to those holding unmatched funds and see when the funds go back',
          note: 'Lists unmatched bank transfer funds',
          docs: 'payments/customer-balance/reconciliation',
        },
      ],
    },
    {
      name: 'Crypto and stablecoin payments',
      features: [
        {
          id: 'payments.crypto-and-stablecoin-payments.enable-the-crypto-payment-method',
          name: 'Enable the crypto payment method',
          status: 'supported',
          description:
            'Request stablecoin payments in settings and wait for them to become active',
          note: 'USDC on Solana is the only method and is always on; there is nothing to request or review',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.hosted-crypto-payment-page',
          name: 'Hosted crypto payment page',
          status: 'supported',
          description:
            'Send the buyer to a hosted page to connect a wallet and confirm, then back to the site',
          note: 'Hosted checkout at /c/:id: connect a Solana wallet, approve the USDC payment, then a confirmation or redirect',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.tokens-and-networks',
          name: 'Tokens and networks',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description:
            'Take USDC on several blockchains, plus other dollar stablecoins',
          note: 'USDC on Solana only; no Ethereum, Base, Polygon or Tempo, and no USDP or USDG',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.crypto-across-products',
          name: 'Crypto across products',
          status: 'partial',
          needs: ['embedded-ui', 'hosted-invoice', 'customer-portal'],
          description:
            'Offer the crypto method in checkout, payment links, embedded forms, invoices and subscriptions',
          note: 'USDC works in hosted checkout, payment links and subscriptions; no embedded form, invoice page or portal',
          docs: 'payments/payment-methods/payment-method-support',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.on-chain-details-of-a-payment',
          name: 'On-chain details of a payment',
          status: 'supported',
          description:
            'Read the transaction hash, buyer wallet, network and token of a payment',
          note: 'Payment detail shows wallet address, network, token and transaction hash, with a Solana Explorer link',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.no-disputes',
          name: 'No disputes',
          status: 'supported',
          description: 'Stablecoin payments cannot be disputed or charged back',
          note: 'On-chain USDC payments are final; there is no dispute or chargeback path',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.per-transaction-limit',
          name: 'Per-transaction limit',
          status: 'supported',
          description: 'A single stablecoin payment is capped at 10,000 USD',
          note: 'No 10,000 USD cap: the API takes amounts up to 999,999.99 USDC',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.test-with-testnet-assets',
          name: 'Test with testnet assets',
          status: 'supported',
          description:
            'Pay in a test environment with faucet tokens from a real wallet, or simulate the payment',
          note: 'Test instances take devnet USDC from a real wallet, or a built-in Test wallet when settlement is simulated',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.crypto-for-connected-accounts',
          name: 'Crypto for connected accounts',
          status: 'partial',
          needs: ['connect-seller'],
          description:
            'Turn on crypto payments for a connected account from its page in the platform dashboard',
          note: 'Accounts are paid in USDC with nothing to request; only the Transfers capability can be set, at creation',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.refund-to-the-original-wallet',
          name: 'Refund to the original wallet',
          status: 'supported',
          description:
            'Refund all or part of a stablecoin payment back to the wallet that paid',
          docs: 'payments/stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.deposit-address-payments',
          name: 'Deposit-address payments',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Show the buyer an address and exact amount to send, and complete when the funds arrive',
          note: 'Buyers pay by signing in a connected wallet; deposit addresses exist only for platform top-ups',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.awaiting-deposit-status',
          name: 'Awaiting-deposit status',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'See a payment waiting on an on-chain deposit as incomplete, then processing, then succeeded',
          note: 'No deposit mode; an unpaid checkout payment shows as Incomplete',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.unmatched-deposits',
          name: 'Unmatched deposits',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Deposits on the wrong network, late or of the wrong amount stay unmatched and unreturned',
          note: 'No deposit mode, so there are no deposits to match',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.refund-of-a-deposit-payment',
          name: 'Refund of a deposit payment',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Refund a deposit payment to the address that sent the funds',
          docs: 'payments/deposit-mode-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.tax-on-crypto-payments',
          name: 'Tax on crypto payments',
          status: 'missing',
          needs: ['tax'],
          description:
            'Calculate tax on a stablecoin payment the same way as on any other',
          note: 'There is no tax feature',
          docs: 'payments/accept-stablecoin-payments',
        },
        {
          id: 'payments.crypto-and-stablecoin-payments.fiat-settlement',
          name: 'Fiat settlement',
          status: 'not_applicable',
          description:
            'Receive stablecoin payments in the balance as local currency',
          note: "Payments settle as USDC in the platform's own wallet; fiat needs a bank account",
          docs: 'payments/stablecoin-payments',
        },
      ],
    },
    {
      name: 'Embeddable payment UI',
      features: [
        {
          id: 'payments.embeddable-payment-ui.payment-element',
          name: 'Payment Element',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Drop one component into a page that lists payment methods and collects what each needs',
          note: 'No embeddable components; buyers pay on the hosted checkout page',
          docs: 'payments/payment-element',
        },
        {
          id: 'payments.embeddable-payment-ui.payment-element-layouts',
          name: 'Payment Element layouts',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Show payment methods as tabs or as an accordion and set how many are visible',
          docs: 'payments/payment-element',
        },
        {
          id: 'payments.embeddable-payment-ui.appearance-api',
          name: 'Appearance API',
          status: 'missing',
          needs: ['embedded-ui', 'branding'],
          description:
            'Restyle every embedded component at once with a theme and colour, font and spacing variables',
          docs: 'payments/payment-element',
        },
        {
          id: 'payments.embeddable-payment-ui.payment-element-options',
          name: 'Payment Element options',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Prefill customer details, hide fields, make the form read-only and order the methods',
          docs: 'payments/payment-element',
        },
        {
          id: 'payments.embeddable-payment-ui.built-in-error-messages',
          name: 'Built-in error messages',
          status: 'partial',
          needs: ['localisation'],
          description:
            'Show the buyer a translated message when their payment fails',
          note: 'Hosted checkout shows an error when a wallet payment fails and lets the buyer retry; English only',
          docs: 'payments/payment-element',
        },
        {
          id: 'payments.embeddable-payment-ui.billing-details-collection-modes',
          name: 'Billing details collection modes',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Choose whether the form never, sometimes or always asks for billing details',
          docs: 'payments/payment-element/control-billing-details-collection',
        },
        {
          id: 'payments.embeddable-payment-ui.address-element',
          name: 'Address Element',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Collect a shipping or billing address with autocomplete, prefill and validation',
          note: 'Hosted checkout collects billing and shipping addresses; there is no embeddable element',
          docs: 'payments/collect-addresses',
        },
        {
          id: 'payments.embeddable-payment-ui.contact-details-element',
          name: 'Contact Details Element',
          status: 'missing',
          needs: ['embedded-ui'],
          description: "Collect the buyer's email in one embeddable field",
          docs: 'payments/elements/contact-details-element',
        },
        {
          id: 'payments.embeddable-payment-ui.elements-that-work-together',
          name: 'Elements that work together',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Combine several components on a page so they share data and confirm one payment',
          docs: 'payments/elements/build-a-payment-page',
        },
        {
          id: 'payments.embeddable-payment-ui.tax-id-currency-selector-and-pay-later-messaging',
          name: 'Tax ID, currency selector and pay-later messaging elements',
          status: 'missing',
          needs: ['embedded-ui', 'tax', 'localisation'],
          description:
            'Embed components that collect a tax ID, switch currency or promote pay-later plans',
          note: 'Hosted checkout can collect a tax ID; there is no embeddable element',
          docs: 'payments/elements',
        },
        {
          id: 'payments.embeddable-payment-ui.review-step-before-paying',
          name: 'Review step before paying',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Collect payment details, show a summary page, and take payment only on confirmation',
          docs: 'payments/build-a-two-step-confirmation',
        },
        {
          id: 'payments.embeddable-payment-ui.mobile-sdks',
          name: 'Mobile SDKs',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Build payment screens into iOS, Android and React Native apps with native components',
          note: "Hosted checkout can reopen inside a mobile Solana wallet's browser; there is no native SDK",
          docs: 'payments/mobile',
        },
        {
          id: 'payments.embeddable-payment-ui.express-checkout-element',
          name: 'Express Checkout Element',
          status: 'not_applicable',
          description:
            'Show one-click wallet buttons such as Apple Pay and Google Pay above the form',
          note: 'Buttons for card and bank wallets',
          docs: 'payments/link/express-checkout-element-link',
        },
        {
          id: 'payments.embeddable-payment-ui.limit-and-filter-what-the-form-shows',
          name: 'Limit and filter what the form shows',
          status: 'not_applicable',
          description:
            'Cap and reorder the methods shown and block card brands or funding types',
          note: 'Orders several methods and filters cards',
          docs: 'payments/customize-payment-methods',
        },
      ],
    },
    {
      name: 'Search',
      features: [
        {
          id: 'payments.search.search-across-the-dashboard',
          name: 'Search across the dashboard',
          status: 'partial',
          needs: ['search-filters'],
          description:
            'Type in one box to find payments, customers, invoices, payouts, products and accounts',
          note: 'Top-bar search finds connected accounts by name, email or account ID only',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.go-straight-to-an-object-by-its-id',
          name: 'Go straight to an object by its ID',
          status: 'partial',
          needs: ['search-filters'],
          description: "Paste an object's ID into search to open that object",
          note: 'Works for connected account IDs only',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.search-filters-and-operators',
          name: 'Search filters and operators',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Refine a search by field, object type, state, or a range of amounts or dates',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.find-payments-by-metadata',
          name: 'Find payments by metadata',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Search for an object by a metadata key or value, such as an order ID',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.search-by-receipt-number',
          name: 'Search by receipt number',
          status: 'missing',
          needs: ['search-filters', 'email'],
          description:
            'Find a payment or refund from the number on its email receipt',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.full-results-page-with-sortable-columns',
          name: 'Full results page with sortable columns',
          status: 'missing',
          needs: ['search-filters'],
          description:
            'Expand a group of results into a table and sort it by column',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.bookmark-or-share-a-search',
          name: 'Bookmark or share a search',
          status: 'missing',
          needs: ['search-filters'],
          description: 'Keep or pass on a search by its URL',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.search-across-an-organization',
          name: 'Search across an organization',
          status: 'missing',
          needs: ['search-filters', 'team-access'],
          description:
            'Search every account in an organization at once, or only the current one',
          docs: 'dashboard/search',
        },
        {
          id: 'payments.search.search-by-card-or-bank-details',
          name: 'Search by card or bank details',
          status: 'not_applicable',
          description:
            'Find payments by the last four digits, brand or expiry of a card',
          note: 'Card and bank account numbers',
          docs: 'dashboard/search',
        },
      ],
    },
    {
      name: 'Home page',
      features: [
        {
          id: 'payments.home-page.today-s-balance-and-gross-volume',
          name: "Today's balance and gross volume",
          status: 'supported',
          description:
            "See today's takings against yesterday's and the current balance on the home page",
          note: "Home's Today panel charts gross volume against yesterday, beside available and payable balance cards",
        },
        {
          id: 'payments.home-page.overview-charts-with-date-range-and-comparison',
          name: 'Overview charts with date range and comparison',
          status: 'supported',
          description:
            'View business charts over a chosen period and interval, compared with the previous period',
          note: 'Gross volume, Net volume and New customers charts with date range, interval and previous-period comparison',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.home-page.add-or-remove-overview-widgets',
          name: 'Add or remove overview widgets',
          status: 'missing',
          needs: ['reports-analytics'],
          description: 'Choose which charts the home page shows',
          note: 'The three charts are fixed',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.home-page.notices-on-the-home-page',
          name: 'Notices on the home page',
          status: 'partial',
          description:
            'See things that need attention, such as a pending identity check',
          note: "Connected accounts see a banner for identity checks or paused payouts; the platform's Home shows none",
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.home-page.pay-out-funds-from-the-home-page',
          name: 'Pay out funds from the home page',
          status: 'missing',
          needs: ['payouts-automation'],
          description: 'Start a payout of the balance from the home page',
          note: 'Platform funds already sit in its own wallet; connected accounts are paid out from their page',
        },
        {
          id: 'payments.home-page.api-keys-on-the-home-page',
          name: 'API keys on the home page',
          status: 'missing',
          needs: ['developer-tools'],
          description: "Copy the account's API keys from the home page",
          note: 'Keys are on the Developers page and shown in full only once',
        },
        {
          id: 'payments.home-page.setup-guide-and-recommendations',
          name: 'Setup guide and recommendations',
          status: 'partial',
          description:
            'Follow a checklist of setup steps and suggestions from the home page',
          note: 'A first-run wizard sets business details, wallet and API key; no checklist or recommendations afterwards',
        },
      ],
    },
    {
      name: 'Balances',
      features: [
        {
          id: 'payments.balances.balances-page',
          name: 'Balances page',
          status: 'supported',
          description:
            'See the balance with its top-ups, payouts and transaction history',
          note: 'Balances shows total, available and incoming USDC, with Payouts, Top-ups and All activity tabs',
          docs: 'dashboard/basics',
        },
        {
          id: 'payments.balances.pending-and-available-funds',
          name: 'Pending and available funds',
          status: 'supported',
          description:
            'Tell money that is still settling from money that can be paid out',
          note: 'Balances and Home show available and incoming (pending) USDC',
          docs: 'payments/balances',
        },
        {
          id: 'payments.balances.balance-types',
          name: 'Balance types',
          status: 'partial',
          description:
            'Hold money in separate balances for payments, future refunds, reserves and stored value',
          note: 'One USDC payments balance, split into available and incoming; no refund reserve or stored-value account',
          docs: 'payments/balances',
        },
        {
          id: 'payments.balances.add-funds-to-the-balance',
          name: 'Add funds to the balance',
          status: 'supported',
          description:
            'Top up the balance from the balances page to cover refunds or payouts',
          note: 'Balances > Add funds gives a USDC deposit address on Solana and watches for the deposit; no bank or wire',
          docs: 'get-started/account/add-funds',
        },
        {
          id: 'payments.balances.see-added-funds-on-the-balances-page',
          name: 'See added funds on the balances page',
          status: 'supported',
          description: 'Check that a top-up arrived and view its details',
          note: 'Top-ups tab, with a panel showing the sender wallet and the on-chain transaction',
          docs: 'get-started/account/add-funds',
        },
        {
          id: 'payments.balances.simulate-adding-funds-in-a-sandbox',
          name: 'Simulate adding funds in a sandbox',
          status: 'supported',
          description:
            'Enter an amount in a test environment to pretend a top-up arrived',
          note: 'With simulated settlement, Add funds credits a typed amount of test USDC; otherwise it links devnet faucets',
          docs: 'get-started/account/add-funds',
        },
        {
          id: 'payments.balances.fund-a-reserve-for-future-refunds-and-disputes',
          name: 'Fund a reserve for future refunds and disputes',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Add money to a separate balance that automatic payouts never touch',
          docs: 'get-started/account/add-funds',
        },
        {
          id: 'payments.balances.move-or-send-money-from-the-balance',
          name: 'Move or send money from the balance',
          status: 'partial',
          needs: ['dashboard-crud', 'connect-money'],
          description:
            'Transfer funds or send money to someone straight from the balances page',
          note: "On a connected account's page: add funds to it, pull funds back, or pay out to its wallet. Nothing on Balances",
        },
        {
          id: 'payments.balances.upcoming-payouts-and-transfers',
          name: 'Upcoming payouts and transfers',
          status: 'missing',
          needs: ['payouts-automation'],
          description: 'See the payouts and transfers that are scheduled next',
          note: 'There is no payout schedule',
        },
        {
          id: 'payments.balances.statements-and-reports',
          name: 'Statements and reports',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Open balance statements and reports from the balances page',
          note: 'All balance activity exports as CSV from Transactions; no statements or reports',
        },
        {
          id: 'payments.balances.accounting-integration',
          name: 'Accounting integration',
          status: 'missing',
          description: 'Connect the balance to accounting software',
        },
        {
          id: 'payments.balances.connect-ai-tools',
          name: 'Connect AI tools',
          status: 'partial',
          needs: ['developer-tools'],
          description: "Link an AI assistant to the account's balance data",
          note: "The CLI's agent setup installs an agent skill and API keys; nothing in the dashboard",
        },
        {
          id: 'payments.balances.minimum-balance',
          name: 'Minimum balance',
          status: 'missing',
          needs: ['payouts-automation'],
          description:
            'Keep a set amount in the balance so automatic payouts never drain it',
          note: 'There are no automatic payouts',
          docs: 'payments/balances',
        },
        {
          id: 'payments.balances.set-a-connected-account-s-minimum-balance',
          name: "Set a connected account's minimum balance",
          status: 'missing',
          needs: ['payouts-automation', 'connect-seller'],
          description:
            'View the dashboard as a connected account and make it keep a minimum balance',
          docs: 'payments/pay-with-balance',
        },
        {
          id: 'payments.balances.charge-a-connected-account-s-balance',
          name: "Charge a connected account's balance",
          status: 'partial',
          needs: ['connect-money'],
          description:
            "Collect a platform's fees straight from a connected account's available balance",
          note: '"Pull funds" on a connected account moves USDC to the platform by hand; not a payment method for subscriptions',
          docs: 'payments/pay-with-balance',
        },
        {
          id: 'payments.balances.consent-wording-for-balance-debits',
          name: 'Consent wording for balance debits',
          status: 'missing',
          needs: ['connect-money', 'connect-seller'],
          description:
            'Show connected accounts suggested text that authorises debiting their balance',
          docs: 'payments/pay-with-balance',
        },
        {
          id: 'payments.balances.retries-for-insufficient-balance',
          name: 'Retries for insufficient balance',
          status: 'missing',
          needs: ['connect-money', 'billing-logic'],
          description:
            'Retry a failed balance payment automatically a day later and again that Sunday',
          docs: 'payments/pay-with-balance',
        },
        {
          id: 'payments.balances.add-funds-from-a-linked-bank-account',
          name: 'Add funds from a linked bank account',
          status: 'not_applicable',
          description:
            'Pull a top-up from a bank account linked to the account',
          note: 'Bank debit',
          docs: 'get-started/account/add-funds',
        },
        {
          id: 'payments.balances.upload-proof-of-a-transfer',
          name: 'Upload proof of a transfer',
          status: 'not_applicable',
          description:
            "Attach a bank's confirmation so a top-up is credited faster",
          note: 'Bank or wire confirmation',
          docs: 'get-started/account/add-funds',
        },
        {
          id: 'payments.balances.create-a-card-from-the-balance',
          name: 'Create a card from the balance',
          status: 'not_applicable',
          description: 'Issue a spending card funded by the balance',
          note: 'Card issuing',
        },
      ],
    },
    {
      name: 'Saved payment details and off-session payments',
      features: [
        {
          id: 'payments.saved-payment-details-and-off-se.off-session-payments',
          name: 'Off-session payments',
          status: 'partial',
          needs: ['stablecoin-extras', 'billing-logic'],
          description:
            'Charge a saved payment method while the customer is away and let the platform retry',
          note: 'Subscription renewals are collected from a wallet approval with no new signature; no one-off charge or retries',
          docs: 'payments/off-session-payments',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.save-details-during-a-payment',
          name: 'Save details during a payment',
          status: 'missing',
          needs: ['checkout-behaviour'],
          description:
            'Show a checkbox so the buyer agrees to keep their payment details for next time',
          docs: 'payments/save-customer-payment-methods',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.offer-saved-details-at-checkout',
          name: 'Offer saved details at checkout',
          status: 'missing',
          needs: ['checkout-behaviour'],
          description:
            'Let a returning customer pick a saved payment method instead of entering it again',
          docs: 'payments/save-customer-payment-methods',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.remove-or-update-saved-details',
          name: 'Remove or update saved details',
          status: 'missing',
          needs: ['checkout-behaviour', 'embedded-ui'],
          description:
            'Let the customer delete or change saved payment methods inside the payment form',
          docs: 'payments/save-customer-payment-methods',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.save-details-without-paying',
          name: 'Save details without paying',
          status: 'missing',
          needs: ['checkout-behaviour'],
          description:
            "Collect and verify a customer's payment details now and charge them later",
          docs: 'payments/setup-intents',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.payment-retries-settings',
          name: 'Payment retries settings',
          status: 'missing',
          needs: ['billing-logic'],
          description:
            'Pick an automatic retry policy or a custom schedule for failed off-session payments',
          docs: 'payments/off-session-payments/smart-retries',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.pause-resume-or-cancel-a-retrying-payment',
          name: 'Pause, resume or cancel a retrying payment',
          status: 'missing',
          needs: ['billing-logic', 'dashboard-crud'],
          description:
            'Halt the scheduled retries of a payment, restart them, or cancel it',
          docs: 'payments/off-session-payments/integrate-with-off-session-payments',
        },
        {
          id: 'payments.saved-payment-details-and-off-se.re-collect-the-card-security-code',
          name: 'Re-collect the card security code',
          status: 'not_applicable',
          description:
            'Ask for the CVC again when a customer pays with a saved card',
          note: 'Card security code',
          docs: 'payments/save-customer-payment-methods',
        },
      ],
    },
    {
      name: 'Payment method settings',
      features: [
        {
          id: 'payments.payment-method-settings.payment-methods-settings-page',
          name: 'Payment methods settings page',
          status: 'missing',
          description:
            'See every payment method the account can take and switch each on or off',
          note: 'USDC on Solana is the only method; there is no settings page',
          docs: 'payments/dashboard-payment-methods',
        },
        {
          id: 'payments.payment-method-settings.dynamic-payment-methods',
          name: 'Dynamic payment methods',
          status: 'missing',
          description:
            'Let the platform choose which enabled methods each buyer sees, and in what order',
          docs: 'payments/payment-methods/dynamic-payment-methods',
        },
        {
          id: 'payments.payment-method-settings.payment-method-configurations',
          name: 'Payment method configurations',
          status: 'missing',
          description:
            'Keep several named sets of enabled methods and choose one per checkout',
          docs: 'payments/payment-method-configurations',
        },
        {
          id: 'payments.payment-method-settings.payment-method-rules',
          name: 'Payment method rules',
          status: 'missing',
          description:
            'Show or hide a method by order amount, buyer country or currency',
          docs: 'payments/payment-method-rules',
        },
        {
          id: 'payments.payment-method-settings.a-b-test-a-payment-method',
          name: 'A/B test a payment method',
          status: 'missing',
          description:
            'Offer extra methods to a share of traffic and start, pause or end the experiment',
          docs: 'payments/a-b-testing',
        },
        {
          id: 'payments.payment-method-settings.experiment-report',
          name: 'Experiment report',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Compare revenue, conversion and order value between test and control groups',
          docs: 'payments/a-b-testing',
        },
        {
          id: 'payments.payment-method-settings.review-displayed-payment-methods',
          name: 'Review displayed payment methods',
          status: 'missing',
          description:
            'Look up which methods were offered for a transaction, or preview what a buyer would see',
          docs: 'payments/payment-element/best-practices',
        },
        {
          id: 'payments.payment-method-settings.platform-template-for-connected-accounts',
          name: 'Platform template for connected accounts',
          status: 'missing',
          needs: ['connect-seller'],
          description:
            'Set the method defaults and rules that connected accounts inherit',
          docs: 'payments/payment-method-rules',
        },
        {
          id: 'payments.payment-method-settings.embedded-payment-method-settings',
          name: 'Embedded payment method settings',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            "Put a payment method settings screen inside the platform's own site",
          docs: 'payments/payment-methods/dynamic-payment-methods',
        },
        {
          id: 'payments.payment-method-settings.payment-method-domains',
          name: 'Payment method domains',
          status: 'not_applicable',
          description:
            'Register and manage the web domains on which wallet-style methods may appear',
          note: 'Needed for Apple Pay, Google Pay, Link, PayPal and similar',
          docs: 'payments/payment-methods/pmd-registration',
        },
      ],
    },
    {
      name: 'Machine payments',
      features: [
        {
          id: 'payments.machine-payments.sponsored-network-fees',
          name: 'Sponsored network fees',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description:
            "Have the platform pay the buyer's network fee so they need no gas token",
          note: "Hosted checkout pays the buyer's fee when the instance sets TRANSACTION_FEE_PAYER_KEY, up to a limit for each platform and day; no agent payments",
          docs: 'payments/machine/mpp',
        },
        {
          id: 'payments.machine-payments.micropayments',
          name: 'Micropayments',
          status: 'partial',
          needs: ['stablecoin-extras'],
          description: 'Accept payments as small as 0.01 USDC',
          note: 'The API accepts amounts from 0.01 USDC; there is no agent payment protocol',
          docs: 'payments/machine',
        },
        {
          id: 'payments.machine-payments.pay-per-request-for-agents-mpp',
          name: 'Pay-per-request for agents (MPP)',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Charge software agents per API call through a payment challenge they pay in stablecoins',
          docs: 'payments/machine/mpp',
        },
        {
          id: 'payments.machine-payments.x402-payments',
          name: 'x402 payments',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Accept the x402 protocol for agent payments and record each one as a payment',
          docs: 'payments/machine/x402',
        },
        {
          id: 'payments.machine-payments.reusable-deposit-addresses',
          name: 'Reusable deposit addresses',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Create and list on-chain addresses that agents send payments to',
          docs: 'payments/machine/mpp',
        },
        {
          id: 'payments.machine-payments.streaming-payments-sessions',
          name: 'Streaming payments (sessions)',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'Let an agent deposit a maximum up front and be charged in tiny steps as it uses a service',
          docs: 'payments/machine/mpp/sessions',
        },
        {
          id: 'payments.machine-payments.agent-payments-in-the-dashboard',
          name: 'Agent payments in the dashboard',
          status: 'missing',
          needs: ['stablecoin-extras'],
          description:
            'See agent payments in the payments list, refund them, and group them under a customer',
          docs: 'payments/machine/mpp/collect-customer-information',
        },
        {
          id: 'payments.machine-payments.directory-listing',
          name: 'Directory listing',
          status: 'missing',
          description:
            'Submit an integration to a catalogue that agents use to find services',
          docs: 'payments/machine',
        },
        {
          id: 'payments.machine-payments.tax-on-agent-payments',
          name: 'Tax on agent payments',
          status: 'missing',
          needs: ['tax', 'stablecoin-extras'],
          description:
            'Collect an address from the agent, calculate tax and record it with the payment',
          docs: 'payments/machine/mpp/tax',
        },
      ],
    },
    {
      name: 'Checkout studio and analytics',
      features: [
        {
          id: 'payments.checkout-studio-and-analytics.performance-metrics',
          name: 'Performance metrics',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Track payment volume, sessions, conversion rate and average order value as daily trends',
          note: 'Home charts gross volume by day; no session counts, conversion rate or order value',
          docs: 'payments/checkout-studio/analytics',
        },
        {
          id: 'payments.checkout-studio-and-analytics.filters-and-period-comparison',
          name: 'Filters and period comparison',
          status: 'partial',
          needs: ['reports-analytics'],
          description:
            'Filter charts by country, checkout type and period, and overlay the previous period',
          note: 'Home charts take a date range and a previous-period overlay; no country or checkout filter',
          docs: 'payments/checkout-studio/analytics',
        },
        {
          id: 'payments.checkout-studio-and-analytics.shipping-rates-on-a-payment-link',
          name: 'Shipping rates on a payment link',
          status: 'partial',
          needs: ['checkout-behaviour'],
          description:
            'Collect addresses, pick the countries shipped to and attach shipping rates to a link',
          note: 'The payment link builder can collect a shipping address (all countries or none); no shipping rates',
          docs: 'payments/no-code/charge-shipping',
        },
        {
          id: 'payments.checkout-studio-and-analytics.checkout-studio',
          name: 'Checkout studio',
          status: 'missing',
          needs: ['checkout-behaviour', 'reports-analytics'],
          description:
            'Create, configure and monitor checkout integrations from one area without code',
          docs: 'payments/checkout-studio',
        },
        {
          id: 'payments.checkout-studio-and-analytics.visual-checkout-editor',
          name: 'Visual checkout editor',
          status: 'missing',
          needs: ['checkout-behaviour', 'branding'],
          description:
            'Build a checkout in an editor: its capabilities, design and methods, then a go-live checklist',
          note: 'The payment link builder has a live preview; there is no checkout editor',
          docs: 'payments/checkout-studio/how-it-works',
        },
        {
          id: 'payments.checkout-studio-and-analytics.active-integrations-and-session-review',
          name: 'Active integrations and session review',
          status: 'missing',
          needs: ['reports-analytics', 'developer-tools'],
          description:
            'List launched checkouts and replay individual sessions and transactions',
          docs: 'payments/checkout-studio/how-it-works',
        },
        {
          id: 'payments.checkout-studio-and-analytics.conversion-funnel',
          name: 'Conversion funnel',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See how many sessions loaded, how many buyers pressed pay and how many completed',
          docs: 'payments/checkout-studio/analytics',
        },
        {
          id: 'payments.checkout-studio-and-analytics.conversion-benchmarks',
          name: 'Conversion benchmarks',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Compare the conversion rate with a peer group of similar businesses',
          docs: 'payments/checkout-studio/analytics',
        },
        {
          id: 'payments.checkout-studio-and-analytics.payment-rules-and-experiments-tabs',
          name: 'Payment rules and experiments tabs',
          status: 'missing',
          description:
            'Show different method sets to different buyers and run experiments on them',
          docs: 'payments/checkout-studio/how-it-works',
        },
        {
          id: 'payments.checkout-studio-and-analytics.payment-method-adoption-view',
          name: 'Payment method adoption view',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'See which methods buyers choose, where, and the volume each brings',
          docs: 'payments/checkout-studio',
        },
        {
          id: 'payments.checkout-studio-and-analytics.ai-recommendations',
          name: 'AI recommendations',
          status: 'missing',
          description:
            'Ask the dashboard assistant for ways to improve a checkout',
          docs: 'payments/checkout-studio',
        },
        {
          id: 'payments.checkout-studio-and-analytics.payments-acceptance-analytics',
          name: 'Payments acceptance analytics',
          status: 'missing',
          needs: ['reports-analytics'],
          description:
            'Study the overall payment success rate and where payments fail',
          docs: 'payments/orchestration/route-payments',
        },
      ],
    },
    {
      name: 'Link',
      features: [
        {
          id: 'payments.link.link-wallet',
          name: 'Link wallet',
          status: 'missing',
          description:
            'A buyer saves payment and shipping details once and reuses them at any merchant',
          note: 'Buyers pay from their own Solana wallet; no contact or shipping details are remembered',
          docs: 'payments/link',
        },
        {
          id: 'payments.link.link-customer-site',
          name: 'Link customer site',
          status: 'missing',
          description:
            'Buyers change saved details, see purchase history and contact support on one website',
          docs: 'payments/link',
        },
        {
          id: 'payments.link.stablecoins-on-link',
          name: 'Stablecoins on Link',
          status: 'missing',
          needs: ['checkout-behaviour', 'stablecoin-extras'],
          description:
            "A buyer's crypto wallet is remembered, so next time it is prefilled and they only confirm",
          note: 'A returning buyer connects their wallet again each time',
          docs: 'payments/link/stablecoins',
        },
        {
          id: 'payments.link.turn-link-on-or-off',
          name: 'Turn Link on or off',
          status: 'not_applicable',
          description:
            'Enable or disable Link in payment method settings or the invoice template',
          note: 'A wallet for saved cards and bank accounts',
          docs: 'payments/link/checkout-link',
        },
        {
          id: 'payments.link.link-settings',
          name: 'Link settings',
          status: 'not_applicable',
          description:
            'Set whether the save-my-information box starts ticked, and toggle prefill and fast sign-up',
          note: 'A wallet for saved cards and bank accounts',
          docs: 'payments/link/payment-element-link',
        },
        {
          id: 'payments.link.backup-payment-source',
          name: 'Backup payment source',
          status: 'not_applicable',
          description:
            'Link suggests a second saved source and retries with it if the first fails',
          note: 'Falls back between saved cards and bank accounts',
          docs: 'payments/link/link-payment-integrations',
        },
        {
          id: 'payments.link.link-funding-groups',
          name: 'Link funding groups',
          status: 'not_applicable',
          description:
            'Turning Link on also enables Pix, UPI, instant bank payments and Klarna through it',
          note: 'Bank and pay-later methods inside Link',
          docs: 'payments/link/link-payment-methods',
        },
      ],
    },
    {
      name: 'Custom methods and payment records',
      features: [
        {
          id: 'payments.custom-methods-and-payment-recor.custom-payment-method-types',
          name: 'Custom payment method types',
          status: 'missing',
          description:
            'Define a payment method processed elsewhere so it can be offered beside the built-in ones',
          docs: 'payments/payment-methods/custom-payment-methods',
        },
        {
          id: 'payments.custom-methods-and-payment-recor.custom-methods-in-the-payment-form',
          name: 'Custom methods in the payment form',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Show a custom method in the embedded form and choose its position',
          docs: 'payments/payment-element/custom-payment-methods',
        },
        {
          id: 'payments.custom-methods-and-payment-recor.redirect-based-custom-methods',
          name: 'Redirect-based custom methods',
          status: 'missing',
          needs: ['checkout-behaviour'],
          description:
            'Let hosted checkout send the buyer to an outside provider that reports the result back',
          docs: 'payments/payment-methods/custom-payment-methods/redirect',
        },
        {
          id: 'payments.custom-methods-and-payment-recor.record-payments-taken-elsewhere',
          name: 'Record payments taken elsewhere',
          status: 'missing',
          description:
            'Report payments and refunds made outside the platform so one history holds them all',
          docs: 'payments/payment-records',
        },
        {
          id: 'payments.custom-methods-and-payment-recor.external-payment-methods-deprecated',
          name: 'External payment methods (deprecated)',
          status: 'missing',
          needs: ['embedded-ui'],
          description:
            'Older way to list an outside method in the payment form',
          docs: 'payments/external-payment-methods',
        },
      ],
    },
    {
      name: 'Managed Payments',
      features: [
        {
          id: 'payments.managed-payments.merchant-of-record-service',
          name: 'Merchant of record service',
          status: 'missing',
          needs: ['tax'],
          description:
            'Sell digital products with the provider as seller of record, handling tax, fraud and support',
          docs: 'payments/managed-payments',
        },
        {
          id: 'payments.managed-payments.activation-and-settings-page',
          name: 'Activation and settings page',
          status: 'missing',
          needs: ['tax'],
          description:
            'Activate the service, see its status and usage, and edit tax and refund approval settings',
          docs: 'payments/managed-payments/changelog',
        },
        {
          id: 'payments.managed-payments.enable-on-a-payment-link',
          name: 'Enable on a payment link',
          status: 'missing',
          description:
            'Tick a box when creating a payment link to sell through the service',
          docs: 'payments/managed-payments/use-payment-links',
        },
        {
          id: 'payments.managed-payments.standardised-checkout-page',
          name: 'Standardised checkout page',
          status: 'missing',
          needs: ['localisation', 'checkout-behaviour'],
          description:
            'Buyers get a fixed checkout with standard terms, local prices and guest checkout',
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.emails-sent-on-the-merchant-s-behalf',
          name: "Emails sent on the merchant's behalf",
          status: 'missing',
          needs: ['email'],
          description:
            'Buyers always get receipts, invoices, refund notices and trial emails from the service',
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.renewal-reminder-settings',
          name: 'Renewal reminder settings',
          status: 'missing',
          needs: ['email'],
          description:
            'Choose whether buyers are emailed before each renewal and how far ahead',
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.buyer-order-management',
          name: 'Buyer order management',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Buyers view orders, change or cancel subscriptions and update details on a hosted site',
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.support-and-refunds-handled-for-the-merchant',
          name: 'Support and refunds handled for the merchant',
          status: 'missing',
          needs: ['customer-portal'],
          description:
            'Buyers ask the service for help or a refund, which it may grant on its own',
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.reports-with-withheld-tax',
          name: 'Reports with withheld tax',
          status: 'missing',
          needs: ['reports-analytics', 'tax'],
          description:
            'Filter these transactions by type and split fees from tax withheld in reports',
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.buyer-data-deletion',
          name: 'Buyer data deletion',
          status: 'missing',
          description:
            "On a buyer's request their subscriptions end, their data is removed and the merchant is told",
          docs: 'payments/managed-payments/how-it-works',
        },
        {
          id: 'payments.managed-payments.eligibility-rules',
          name: 'Eligibility rules',
          status: 'missing',
          description:
            'Only direct accounts in supported countries selling eligible digital products can join',
          docs: 'payments/managed-payments/eligibility',
        },
        {
          id: 'payments.managed-payments.disputes-handled-for-the-merchant',
          name: 'Disputes handled for the merchant',
          status: 'not_applicable',
          description:
            'The service reviews each dispute and submits evidence itself',
          note: 'Card disputes; USDC payments have none',
          docs: 'payments/managed-payments/how-it-works',
        },
      ],
    },
    {
      name: 'Customer balances and bank transfers',
      features: [
        {
          id: 'payments.customer-balances-and-bank-trans.bank-transfer-payments',
          name: 'Bank transfer payments',
          status: 'not_applicable',
          description:
            'Let a customer pay by sending money from their bank to an account number issued for them',
          note: 'Bank transfers',
          docs: 'payments/bank-transfers',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.customer-cash-balance',
          name: 'Customer cash balance',
          status: 'not_applicable',
          description:
            'Hold money a customer sent that is not yet matched to a payment and use it later',
          note: 'Holds unmatched bank transfers; a wallet payment is signed for its exact amount',
          docs: 'payments/customer-balance',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.see-a-customer-s-balance',
          name: "See a customer's balance",
          status: 'not_applicable',
          description:
            'Read the funds held for a customer on the customer page',
          note: 'Balance of unmatched bank transfers',
          docs: 'payments/customer-balance',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.add-a-bank-transfer-account-to-a-customer',
          name: 'Add a bank transfer account to a customer',
          status: 'not_applicable',
          description:
            'Issue bank details for a customer from their page before any payment exists',
          note: 'Bank account details',
          docs: 'payments/customer-balance/funding-instructions',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.view-funding-instructions',
          name: 'View funding instructions',
          status: 'not_applicable',
          description:
            "Open a customer's balance to read the bank details they must pay into",
          note: 'Bank account details',
          docs: 'payments/customer-balance/funding-instructions',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.bank-account-ownership-letter',
          name: 'Bank account ownership letter',
          status: 'not_applicable',
          description:
            'Download a PDF confirming the merchant owns the virtual account',
          note: 'Virtual bank accounts',
          docs: 'payments/customer-balance/funding-instructions/account-ownership-letter',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.balance-transactions-and-sender-details',
          name: 'Balance transactions and sender details',
          status: 'not_applicable',
          description:
            "List money in and out of a customer's balance and see who sent each transfer",
          note: "Bank transfer ledger; a payment's sending wallet is on its detail page",
          docs: 'payments/bank-transfers',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.automatic-matching-of-incoming-funds',
          name: 'Automatic matching of incoming funds',
          status: 'not_applicable',
          description:
            'Apply incoming money to open invoices and payments by reference, amount, then age',
          note: 'Matches bank transfers; a wallet payment is tied to one payment when signed',
          docs: 'payments/customer-balance/reconciliation',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.account-wide-matching-setting',
          name: 'Account-wide matching setting',
          status: 'not_applicable',
          description:
            'Switch all customers between automatic and manual matching',
          note: 'Bank transfer matching',
          docs: 'payments/customer-balance/reconciliation',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.per-customer-matching-override',
          name: 'Per-customer matching override',
          status: 'not_applicable',
          description:
            'Change the matching mode for one customer, or remove the override',
          note: 'Bank transfer matching',
          docs: 'payments/customer-balance/reconciliation',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.fund-a-payment-from-the-balance',
          name: 'Fund a payment from the balance',
          status: 'not_applicable',
          description: "Apply a customer's held funds to an incomplete payment",
          note: 'Uses funds held from bank transfers',
          docs: 'payments/customer-balance/reconciliation',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.pay-an-invoice-from-the-balance',
          name: 'Pay an invoice from the balance',
          status: 'not_applicable',
          description:
            "Pay an invoice in full or in part from a customer's held funds",
          note: 'Uses funds held from bank transfers',
          docs: 'payments/customer-balance/reconciliation',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.underpayment-and-overpayment-handling',
          name: 'Underpayment and overpayment handling',
          status: 'not_applicable',
          description:
            "Keep a short payment open and hold any excess on the customer's balance",
          note: 'Bank transfers of any amount; a wallet payment is signed for its exact amount',
          docs: 'payments/bank-transfers/accept-a-payment',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.return-unspent-balance-to-the-customer',
          name: 'Return unspent balance to the customer',
          status: 'not_applicable',
          description:
            "Send a customer's held funds back from the customer page",
          note: 'Returns funds held from bank transfers',
          docs: 'payments/customer-balance/refunding',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.cancel-a-balance-return',
          name: 'Cancel a balance return',
          status: 'not_applicable',
          description: 'Cancel a return the customer has not yet acted on',
          note: 'The return waits on bank details',
          docs: 'payments/customer-balance/refunding',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.reminders-and-automatic-return-of-stale-funds',
          name: 'Reminders and automatic return of stale funds',
          status: 'not_applicable',
          description:
            'Email the merchant about unmatched balances and send old funds back automatically',
          note: "A policy for holding customers' bank funds",
          docs: 'payments/customer-balance/reconciliation',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.move-funds-between-customers',
          name: 'Move funds between customers',
          status: 'not_applicable',
          description:
            "Correct a transfer that was sent to the wrong customer's account",
          note: 'Bank transfers to virtual accounts',
          docs: 'payments/customer-balance/move-balance',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.approve-or-decline-incoming-transfers',
          name: 'Approve or decline incoming transfers',
          status: 'not_applicable',
          description:
            "Review a pending incoming transfer's sender and accept it or send it back",
          note: 'Bank transfers; on-chain funds cannot be refused before they arrive',
          docs: 'payments/customer-balance/verify-incoming-funds',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.hosted-transfer-instructions-page',
          name: 'Hosted transfer instructions page',
          status: 'not_applicable',
          description:
            'Show the customer where to send the money and the live status of the payment',
          note: 'Shows bank details to pay into',
          docs: 'payments/bank-transfers/accept-a-payment',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.payment-instruction-emails',
          name: 'Payment instruction emails',
          status: 'not_applicable',
          description: 'Email the customer the amount due and where to send it',
          note: 'Carries bank details to pay into',
          docs: 'payments/bank-transfers/accept-a-payment',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.simulate-an-incoming-transfer-in-a-sandbox',
          name: 'Simulate an incoming transfer in a sandbox',
          status: 'not_applicable',
          description:
            "Pretend money arrived on a customer's balance in a test environment",
          note: 'Simulates a bank transfer',
          docs: 'payments/bank-transfers/accept-a-payment',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.cross-border-and-wire-transfers',
          name: 'Cross-border and wire transfers',
          status: 'not_applicable',
          description:
            'Give customers abroad local account numbers and accept wires',
          note: 'Bank and wire transfers',
          docs: 'payments/bank-transfers',
        },
        {
          id: 'payments.customer-balances-and-bank-trans.virtual-account-numbers',
          name: 'Virtual account numbers',
          status: 'not_applicable',
          description:
            'Each customer keeps a permanent bank account number to pay into',
          note: 'Bank account numbers',
          docs: 'payments/customer-balance/virtual-bank-account-numbers',
        },
      ],
    },
    {
      name: 'Multi-currency and conversion',
      features: [
        {
          id: 'payments.multi-currency-and-conversion.simulate-a-buyer-s-country',
          name: "Simulate a buyer's country",
          status: 'missing',
          needs: ['test-tooling', 'localisation'],
          description:
            'Use a special test email to see the currency and methods a buyer in a country would get',
          note: 'Checkout is the same in every country',
          docs: 'payments/payment-method-rules',
        },
        {
          id: 'payments.multi-currency-and-conversion.adaptive-pricing',
          name: 'Adaptive Pricing',
          status: 'not_applicable',
          description:
            'Show each buyer the price in their local currency while the merchant is paid in its own',
          note: 'Fiat currency conversion',
          docs: 'payments/currencies/localize-prices/adaptive-pricing',
        },
        {
          id: 'payments.multi-currency-and-conversion.adaptive-pricing-setting',
          name: 'Adaptive Pricing setting',
          status: 'not_applicable',
          description:
            'Turn automatic local-currency pricing on or off for checkout',
          note: 'Fiat currency conversion',
          docs: 'payments/currencies/localize-prices/adaptive-pricing',
        },
        {
          id: 'payments.multi-currency-and-conversion.currency-selector',
          name: 'Currency selector',
          status: 'not_applicable',
          description:
            "Let the buyer switch between local currency and the merchant's before paying",
          note: 'Fiat currency conversion',
          docs: 'payments/currencies/localize-prices/adaptive-pricing',
        },
        {
          id: 'payments.multi-currency-and-conversion.manual-prices-per-currency',
          name: 'Manual prices per currency',
          status: 'not_applicable',
          description: 'Add a fixed price for each extra currency on a product',
          note: 'Fiat presentment currencies',
          docs: 'payments/custom/localize-prices/manual-currency-prices',
        },
        {
          id: 'payments.multi-currency-and-conversion.locked-exchange-rate-quotes',
          name: 'Locked exchange rate quotes',
          status: 'not_applicable',
          description:
            'Fetch an exchange rate and hold it for minutes, an hour or a day',
          note: 'Fiat currency conversion',
          docs: 'payments/currencies/localize-prices/fx-quotes-api',
        },
        {
          id: 'payments.multi-currency-and-conversion.settle-in-extra-currencies',
          name: 'Settle in extra currencies',
          status: 'not_applicable',
          description:
            'Keep balances in several currencies and pay each out to a matching bank account',
          note: 'Fiat settlement to bank accounts',
          docs: 'payments/currencies/settlement-payouts',
        },
        {
          id: 'payments.multi-currency-and-conversion.refunds-on-converted-payments',
          name: 'Refunds on converted payments',
          status: 'not_applicable',
          description:
            'The buyer gets back exactly what they paid, in the currency they paid in',
          note: 'Fiat currency conversion',
          docs: 'payments/currencies/localize-prices',
        },
      ],
    },
    {
      name: 'Orchestration',
      features: [
        {
          id: 'payments.orchestration.route-payments-across-processors',
          name: 'Route payments across processors',
          status: 'not_applicable',
          description:
            'Send card payments to other processors by rule without changing integration code',
          note: 'Routes card payments between card processors',
          docs: 'payments/orchestration',
        },
        {
          id: 'payments.orchestration.routing-rules-editor',
          name: 'Routing rules editor',
          status: 'not_applicable',
          description:
            'Build ordered rules that name a main and a retry processor for matching payments',
          note: 'Rules on card number, issuer and card type',
          docs: 'payments/orchestration/rules',
        },
        {
          id: 'payments.orchestration.rule-lifecycle',
          name: 'Rule lifecycle',
          status: 'not_applicable',
          description:
            'Draft, test, activate, duplicate and deactivate sets of routing rules',
          note: 'Card processor routing',
          docs: 'payments/orchestration/rules',
        },
        {
          id: 'payments.orchestration.retry-on-another-processor',
          name: 'Retry on another processor',
          status: 'not_applicable',
          description:
            'Try a payment that failed on the main processor once more on a second one',
          note: 'Card processor routing',
          docs: 'payments/orchestration/retries',
        },
        {
          id: 'payments.orchestration.processor-on-the-payment-page',
          name: 'Processor on the payment page',
          status: 'not_applicable',
          description:
            'See which processor handled a payment and the rules that sent it there',
          note: 'Card processor routing',
          docs: 'payments/orchestration/route-payments',
        },
        {
          id: 'payments.orchestration.processor-performance-pages',
          name: 'Processor performance pages',
          status: 'not_applicable',
          description: 'Compare success rates and volume across processors',
          note: 'Card processor routing',
          docs: 'payments/orchestration/route-payments',
        },
        {
          id: 'payments.orchestration.fall-back-when-a-feature-is-unsupported',
          name: 'Fall back when a feature is unsupported',
          status: 'not_applicable',
          description:
            'Send a payment to the main processor when the chosen one lacks a needed feature',
          note: 'Card processor routing',
          docs: 'payments/orchestration/feature-support',
        },
      ],
    },
    {
      name: 'Card and bank payment methods',
      features: [
        {
          id: 'payments.card-and-bank-payment-methods.cards-and-card-features',
          name: 'Cards and card features',
          status: 'not_applicable',
          description:
            'Card brands, 3D Secure, installments, surcharges and the many ways to authorize and capture',
          note: 'Cards',
          docs: 'payments/cards',
        },
        {
          id: 'payments.card-and-bank-payment-methods.bank-debits',
          name: 'Bank debits',
          status: 'not_applicable',
          description:
            'Pull payments from bank accounts by ACH, SEPA, Bacs, BECS, PayTo and similar, with mandates',
          note: 'Bank accounts',
          docs: 'payments/bank-debits',
        },
        {
          id: 'payments.card-and-bank-payment-methods.bank-redirects',
          name: 'Bank redirects',
          status: 'not_applicable',
          description:
            'Send buyers to their bank to approve a payment, as with iDEAL, BLIK or Bancontact',
          note: 'Bank accounts',
          docs: 'payments/bank-redirects',
        },
        {
          id: 'payments.card-and-bank-payment-methods.buy-now-pay-later',
          name: 'Buy now, pay later',
          status: 'not_applicable',
          description:
            'Offer instalment providers such as Klarna, Affirm and Afterpay, with on-site messaging',
          note: 'Credit from pay-later providers',
          docs: 'payments/buy-now-pay-later',
        },
        {
          id: 'payments.card-and-bank-payment-methods.third-party-wallets',
          name: 'Third-party wallets',
          status: 'not_applicable',
          description:
            'Accept PayPal, Amazon Pay, Cash App Pay, Alipay, WeChat Pay and other wallets',
          note: 'Wallets funded by cards and bank accounts',
          docs: 'payments/paypal',
        },
        {
          id: 'payments.card-and-bank-payment-methods.vouchers-real-time-payments-and-local-schemes',
          name: 'Vouchers, real-time payments and local schemes',
          status: 'not_applicable',
          description:
            'Accept cash vouchers, instant bank schemes such as Pix and UPI, and gift cards',
          note: 'Cash vouchers and local bank schemes',
          docs: 'payments/vouchers',
        },
        {
          id: 'payments.card-and-bank-payment-methods.link-with-specific-methods',
          name: 'Link with specific methods',
          status: 'not_applicable',
          description:
            'Use Link with Klarna, Pix, UPI, instant bank payments and the card form',
          note: 'Card and bank methods inside Link',
          docs: 'payments/link/klarna',
        },
        {
          id: 'payments.card-and-bank-payment-methods.forward-stored-card-details',
          name: 'Forward stored card details',
          status: 'not_applicable',
          description:
            'Send card details held in the vault to another processor',
          note: 'Stored card numbers',
          docs: 'payments/vault-and-forward',
        },
        {
          id: 'payments.card-and-bank-payment-methods.card-authentication-guidance',
          name: 'Card authentication guidance',
          status: 'not_applicable',
          description:
            'Decide when buyers must authenticate with their bank and which 3D Secure flow to use',
          note: 'Card authentication',
          docs: 'payments/compliance-and-security',
        },
        {
          id: 'payments.card-and-bank-payment-methods.line-items-on-a-payment',
          name: 'Line items on a payment',
          status: 'not_applicable',
          description:
            'Attach item-level detail to a payment to qualify for lower card network rates',
          note: 'The benefit is card interchange; the API still accepts line items',
          docs: 'payments/payment-line-items',
        },
        {
          id: 'payments.card-and-bank-payment-methods.legacy-and-migration-guides',
          name: 'Legacy and migration guides',
          status: 'not_applicable',
          description: 'Move off older card and bank APIs to the current ones',
          note: 'Older card and bank APIs; nothing to migrate from',
          docs: 'payments/migrations',
        },
      ],
    },
  ],
};
