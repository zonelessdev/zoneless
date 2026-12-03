import type { ExternalWallet } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: ExternalWallet = {
  id: 'wa_z_1Nv0FGQ9RKHgCVdK',
  object: 'wallet',
  account: 'acct_z_1Nv0FGQ9RKHgCVdK',
  account_holder_name: 'Tom Jones',
  account_holder_type: 'individual',
  available_payout_methods: ['standard', 'instant'],
  country: 'US',
  created: 1704067200,
  currency: 'usdc',
  customer: null,
  default_for_currency: true,
  fingerprint: null,
  future_requirements: null,
  last4: 'gAsD',
  metadata: {},
  network: 'solana',
  platform_account: 'acct_z_Platform123abc',
  requirements: null,
  status: 'new',
  wallet_address: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsD',
};

export const EXTERNAL_ACCOUNT_RESOURCE: ApiResource = {
  tag: 'External Accounts',
  name: 'External Wallet',
  type: 'ExternalWallet',
  description:
    'External wallets are Solana wallet addresses associated with a connected account for receiving USDC payouts. They are the crypto equivalent of bank accounts in traditional payment systems.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'An external wallet takes the place of a bank account. Instead of routing numbers and account numbers, you provide a Solana wallet address to receive USDC payouts.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/external_accounts',
};
