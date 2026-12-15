import type { TransferReversal } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

export const TRANSFER_REVERSAL_EXAMPLE: TransferReversal & {
  transfer: string;
} = {
  id: 'trr_z_5Wd8KnYb3RfQxT7m',
  object: 'transfer_reversal',
  amount: 1500,
  balance_transaction: 'txn_z_5Wd8KnYb3RfQgH2c',
  created: 1779213306,
  currency: 'usdc',
  destination_payment_refund: null,
  metadata: {},
  source_refund: null,
  transfer: 'tr_z_1MiN3gLkdIwHu7ixNCZvFdgA',
};

export const TRANSFER_REVERSAL_RESOURCE: ApiResource = {
  tag: 'Transfer Reversals',
  name: 'Transfer Reversal',
  type: 'TransferReversal',
  description:
    'A transfer reversal takes back all or part of a [transfer](https://docs.zoneless.com/transfers) you made to a connected account. You can reverse a transfer in parts, until its whole amount has been reversed.',
  notes: [
    {
      variant: 'info',
      title: 'Balances only:',
      text: "The amount moves from the connected account's balance back to yours. No USDC moves on-chain, so there is no transaction to sign and no network fee.",
    },
    {
      variant: 'warning',
      title: 'What you can take back:',
      text: "The connected account's available balance must cover the reversal. What it has been paid out to its wallet cannot be reversed.",
    },
    {
      variant: 'info',
      title: 'Refunds:',
      text: 'Refunding a customer does not reverse the transfers you made from the payment. Reverse each one yourself.',
    },
    {
      variant: 'info',
      title: 'Platform Dashboard:',
      text: 'Open a transfer on the Transactions page, or on the page of the connected account, to reverse it and to see what has been reversed.',
    },
  ],
  example: TRANSFER_REVERSAL_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/transfer_reversals',
};
