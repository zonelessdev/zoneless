// What Zoneless would have to build for the features outside the API that it
// lacks. A feature names those it needs, so that the list can be read by what
// building one of them would bring.
import type { ProductCapability } from '../../types';

export const PRODUCT_CAPABILITIES: ProductCapability[] = [
  {
    id: 'email',
    name: 'Email sending',
    description:
      'Any email to a customer, a seller or a team member: receipts, invoices, reminders, notices, notification settings for them, email domains',
  },
  {
    id: 'pdf',
    name: 'PDF documents',
    description:
      'Generating a PDF: invoices, receipts, credit notes, quotes, statements',
  },
  {
    id: 'refunds',
    name: 'Refunds',
    description:
      'Refunding a payment from the dashboard, where the platform signs it, and everything shown about refunds. The API has them',
  },
  {
    id: 'discounts',
    name: 'Coupons and promotion codes',
    description: 'Coupons, promotion codes, discounts applied anywhere',
  },
  {
    id: 'tax',
    name: 'Tax',
    description:
      'Calculating tax, tax rates, tax settings, tax IDs on documents, tax reporting',
  },
  {
    id: 'customer-portal',
    name: 'Customer portal',
    description:
      'A hosted page where a customer manages their own subscriptions, invoices and details, and its settings',
  },
  {
    id: 'hosted-invoice',
    name: 'Hosted invoice page',
    description:
      'The page a customer opens to view and pay an invoice, and its options',
  },
  {
    id: 'invoice-editor',
    name: 'Invoice management',
    description:
      'Creating, editing, sending and managing invoices and credit notes in the dashboard: editor, templates, numbering, memo and footer, payment terms, status actions',
  },
  {
    id: 'subscription-editor',
    name: 'Subscription management',
    description:
      'Creating, editing, pausing, scheduling and changing subscriptions in the dashboard',
  },
  {
    id: 'billing-logic',
    name: 'Billing engine behaviour',
    description:
      'Rules of the billing engine that are not a screen: proration, billing cycle anchors, trial options, retry and dunning configuration, thresholds, billing modes, pricing models such as tiers',
  },
  {
    id: 'usage-billing',
    name: 'Usage-based billing',
    description: 'Meters, usage records, credits, alerts for metered usage',
  },
  { id: 'quotes', name: 'Quotes', description: 'Quotes and their templates' },
  {
    id: 'dashboard-crud',
    name: 'Dashboard create and edit screens',
    description:
      'Creating, editing or deleting payments, customers, products and prices by hand in the dashboard, bulk actions, detail-page actions not covered by another block',
  },
  {
    id: 'search-filters',
    name: 'Search, filters and views',
    description:
      'Global search, list filters, saved views, column choices, sorting',
  },
  {
    id: 'reports-analytics',
    name: 'Reports, analytics and exports',
    description:
      'Financial reports, analytics pages, charts, metrics, CSV and scheduled exports, data products',
  },
  {
    id: 'branding',
    name: 'Branding and appearance',
    description:
      'Colours, fonts, logo and icon upload, appearance of hosted pages and documents, previews',
  },
  {
    id: 'custom-domains',
    name: 'Custom domains',
    description: 'Own domain for hosted pages or email',
  },
  {
    id: 'checkout-behaviour',
    name: 'Checkout page behaviour',
    description:
      'What a buyer can do or sees on the hosted checkout or payment link page beyond paying: quantities, upsells, optional items, saved details, shipping options, custom text, policies, recovery of abandoned checkouts, link editor options',
  },
  {
    id: 'embedded-ui',
    name: 'Embeddable components',
    description:
      'Payment forms and other components a site embeds: embedded checkout, payment element, pricing table, buy button, Connect embedded components, mobile SDK UI',
  },
  {
    id: 'localisation',
    name: 'Languages and local currencies',
    description:
      'Translated pages and emails, local currency display, number and date formats',
  },
  {
    id: 'team-access',
    name: 'Team, roles and security',
    description:
      'Team members, roles, single sign-on, two-step authentication, sessions, security history, approvals, organisations and multiple accounts',
  },
  {
    id: 'developer-tools',
    name: 'Developer tools',
    description:
      'Request and event logs, Workbench-style inspectors, webhook tooling, API key extras, sandboxes, CLI features',
  },
  {
    id: 'automation',
    name: 'Workflows and automations',
    description:
      'Rule-based automations, workflows, scheduled actions a user configures',
  },
  {
    id: 'connect-money',
    name: 'Connect fees and fund flows',
    description:
      'Application fees, destination charges, transfers tied to a payment, reversals, negative balance handling',
  },
  {
    id: 'payouts-automation',
    name: 'Payout schedules and automation',
    description:
      'Scheduled, automatic or instant payouts, payout timing rules, payout reconciliation, payout notices',
  },
  {
    id: 'connect-seller',
    name: 'Seller onboarding and dashboard',
    description:
      'What a connected account sees and does: onboarding options and customisation, seller dashboard features, requirement and verification flows, platform tools for managing sellers',
  },
  {
    id: 'identity',
    name: 'Identity verification',
    description:
      'Verification options, document and selfie checks, review pages',
  },
  {
    id: 'fiat-ramp',
    name: 'Fiat on-ramp, off-ramp and conversion',
    description:
      'Buying crypto with fiat, converting stablecoins to fiat, fiat balances and settlement',
  },
  {
    id: 'stablecoin-extras',
    name: 'More chains, tokens and wallet features',
    description:
      'Other blockchains or tokens, wallet features, crypto-specific behaviour not covered by another block',
  },
  {
    id: 'mobile-app',
    name: 'Mobile app',
    description: 'A mobile app for the dashboard',
  },
  {
    id: 'test-tooling',
    name: 'Testing tools',
    description: 'Test clocks, simulators, test data tools',
  },
];
