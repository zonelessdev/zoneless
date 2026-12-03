import type { Balance } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: Balance = {
  id: 'bal_z_1NG6yjLkdIwHu7ixqR4mTz8e',
  object: 'balance',
  account: 'acct_z_Platform123abc',
  available: [
    { amount: 666670, currency: 'usdc', source_types: { wallet: 666670 } },
  ],
  livemode: false,
  pending: [
    { amount: 61414, currency: 'usdc', source_types: { wallet: 61414 } },
  ],
  platform_account: 'acct_z_Platform123abc',
};

export const BALANCE_RESOURCE: ApiResource = {
  tag: 'Balance',
  name: 'Balance',
  type: 'Balance',
  description:
    'This is an object representing your Zoneless balance. You can retrieve it to see the balance currently on your Zoneless account or a connected account.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: "Zoneless balances are denominated in USDC. The `available` balance can be paid out to connected accounts' Solana wallets immediately, while `pending` funds are waiting for clearance.",
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/balance',
};
