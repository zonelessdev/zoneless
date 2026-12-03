import type { Account } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';
import { PERSON_EXAMPLE } from './persons';

const ID = 'acct_z_1Nv0FGQ9RKHgCVdK';

const DUE = [
  'business_profile.mcc',
  'business_profile.url',
  'external_account',
  'individual.first_name',
  'individual.last_name',
  'tos_acceptance.date',
  'tos_acceptance.ip',
];

const EXAMPLE: Account = {
  id: ID,
  object: 'account',
  business_profile: {
    mcc: null,
    name: null,
    product_description: null,
    support_email: null,
    support_phone: null,
    support_url: null,
    url: null,
  },
  business_type: 'individual',
  capabilities: { transfers: 'pending', usdc_payouts: 'pending' },
  charges_enabled: false,
  controller: {
    fees: { payer: 'application_express' },
    is_controller: true,
    losses: { payments: 'application' },
    requirement_collection: 'zoneless',
    zoneless_dashboard: { type: 'express' },
    type: 'application',
  },
  country: 'US',
  created: 1704067200,
  default_currency: 'usdc',
  details_submitted: false,
  email: 'seller@example.com',
  external_accounts: {
    object: 'list',
    data: [],
    has_more: false,
    total_count: 0,
    url: `/v1/accounts/${ID}/external_accounts`,
  },
  future_requirements: {
    alternatives: [],
    current_deadline: null,
    currently_due: [],
    disabled_reason: null,
    errors: [],
    eventually_due: [],
    past_due: [],
    pending_verification: [],
  },
  individual: {
    ...PERSON_EXAMPLE,
    id: 'person_z_1Nv0FGQ9RKHgCVdK',
    account: ID,
    address: null,
    dob: null,
    email: 'seller@example.com',
    first_name: null,
    future_requirements: null,
    last_name: null,
    phone: null,
    relationship: { representative: true },
    requirements: null,
    ssn_last_4_provided: false,
  },
  login_links: {
    object: 'list',
    data: [],
    has_more: false,
    total_count: 0,
    url: `/v1/accounts/${ID}/login_links`,
  },
  metadata: {},
  payouts_enabled: false,
  platform_account: 'acct_z_Platform123abc',
  requirements: {
    alternatives: [],
    current_deadline: null,
    currently_due: DUE,
    disabled_reason: 'requirements.past_due',
    errors: [],
    eventually_due: DUE,
    past_due: [],
    pending_verification: [],
  },
  settings: {
    branding: {
      icon: null,
      logo: null,
      primary_color: null,
      secondary_color: null,
    },
    dashboard: { display_name: null, timezone: 'Etc/UTC' },
    payouts: {
      debit_negative_balances: true,
      schedule: { delay_days: 2, interval: 'daily' },
      statement_descriptor: null,
    },
  },
  tos_acceptance: {
    date: null,
    ip: null,
    service_agreement: null,
    user_agent: null,
  },
  type: 'express',
};

export const ACCOUNT_RESOURCE: ApiResource = {
  tag: 'Accounts',
  name: 'Account',
  type: 'Account',
  description:
    'This is an object representing a Zoneless account. You can retrieve it to see properties on the account like its current requirements or if the account is enabled to receive transfers and USDC payouts to their Solana wallet.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'Zoneless accounts receive USDC payouts to their Solana wallet. Create an account for each seller or recipient on your platform, then send them payouts.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/accounts',
};
