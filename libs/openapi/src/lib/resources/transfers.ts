import type { Transfer } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const ID = 'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA';

const EXAMPLE: Transfer = {
  id: ID,
  object: 'transfer',
  account: 'acct_z_Platform123abc',
  amount: 40000,
  amount_reversed: 0,
  balance_transaction: 'txn_z_1MiN3gLkdIwHu7ixxapQrznl',
  created: 1678043844,
  currency: 'usdc',
  description: null,
  destination: 'acct_z_1MTfjCQ9PRzxEwkZ',
  destination_payment: 'py_z_1MiN3gQ9PRzxEwkZWTPGNq9o',
  livemode: false,
  metadata: {},
  platform_account: 'acct_z_Platform123abc',
  reversals: {
    object: 'list',
    data: [],
    has_more: false,
    url: `/v1/transfers/${ID}/reversals`,
  },
  reversed: false,
  source_transaction: null,
  source_type: 'wallet',
  transfer_group: 'ORDER_95',
};

export const TRANSFER_RESOURCE: ApiResource = {
  tag: 'Transfers',
  name: 'Transfer',
  type: 'Transfer',
  description:
    'A Transfer object is created when you move funds between Zoneless accounts as part of Connect. Transfers allow platforms to send funds to their connected accounts.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: "Transfers move USDC from your platform's balance to a connected account's balance. The connected account can then receive payouts to their Solana wallet.",
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/transfers',
};
