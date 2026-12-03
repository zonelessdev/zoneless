import type { BalanceTransaction } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: BalanceTransaction = {
  id: 'txn_z_1MiN3gLkdIwHu7ixxapQrznl',
  object: 'balance_transaction',
  account: 'acct_z_Platform123abc',
  amount: -40000,
  available_on: 1678043844,
  balance_type: 'payments',
  created: 1678043844,
  currency: 'usdc',
  description: null,
  fee: 0,
  fee_details: [],
  net: -40000,
  platform_account: 'acct_z_Platform123abc',
  reporting_category: 'transfer',
  source: 'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',
  status: 'available',
  type: 'transfer',
};

export const BALANCE_TRANSACTION_RESOURCE: ApiResource = {
  tag: 'Balance Transactions',
  name: 'Balance Transaction',
  type: 'BalanceTransaction',
  description:
    'Balance transactions represent funds moving through your Zoneless account. Zoneless creates them for every type of transaction that enters or leaves your Zoneless account balance.',
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: 'Balance transactions provide an audit trail of all funds movement. Every transfer, payout, and topup creates a corresponding balance transaction, making it easy to reconcile your USDC balances.',
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/balance_transactions',
};
