import type {
  Refund,
  RefundBatchBroadcastResponse,
  RefundBatchBuildResponse,
} from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const SIGNATURE =
  '3nVfYpQ8sLrXk2uTzWbC7mHdJ5aRgE9yNq4KvPx6MtSiB1oDwUjZc8hFeGrA7TkLmYp2XsQnVbJd5RuWz9CiHf4';

const WAITING: Refund = {
  id: 're_z_4Tq8NcVw2RyKjLmX',
  object: 'refund',
  amount: 1800,
  balance_transaction: 'txn_z_4Tq8NcVw2RyKpB6s',
  charge: 'ch_z_3NqR2xLkdIwHu7ix8kP4mQ2a',
  created: 1716321048,
  currency: 'usdc',
  customer: 'cus_z_NffrFeUfNV2Hib',
  destination_details: {
    type: 'crypto',
    crypto: {
      reference: null,
      wallet_address: 'Gq7RtW2yZpXcVb9NmKjHfDsA4eL6uTiP3oYxC8vB5nM1',
    },
  },
  failure_balance_transaction: null,
  failure_reason: null,
  metadata: {},
  next_action: { type: 'sign_transaction' },
  payment_intent: 'pi_z_3NqR2xLkdIwHu7ix1aK8vL3d',
  payment_method: 'pm_z_1NqR2xLkdIwHu7ixWallet9',
  pending_reason: null,
  reason: 'requested_by_customer',
  receipt_number: null,
  source_transfer_reversal: null,
  status: 'requires_action',
  transfer_reversal: null,
  platform_account: 'acct_z_Platform123abc',
};

const SECOND: Refund = {
  ...WAITING,
  id: 're_z_4Tq9FhZs5UbGdWqE',
  amount: 4200,
  balance_transaction: 'txn_z_4Tq9FhZs5UbGnC3v',
  charge: 'ch_z_3Np1VbTkdIwHu7ix6cW9sE5j',
  customer: null,
  payment_intent: 'pi_z_3Np1VbTkdIwHu7ix4dX2rF8k',
  reason: null,
};

const BATCH = [WAITING, SECOND];

const Sent = (refund: Refund): Refund => ({
  ...refund,
  destination_details: {
    type: 'crypto',
    crypto: {
      ...refund.destination_details.crypto,
      reference: SIGNATURE,
    },
  },
  next_action: null,
  status: 'succeeded',
});

export const REFUND_EXAMPLE = Sent(WAITING);

export const REFUND_BATCH_IDS = BATCH.map(({ id }) => id);

export const REFUND_BATCH_BUILD_EXAMPLE: RefundBatchBuildResponse = {
  object: 'refund_batch_build',
  unsigned_transaction:
    'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAMHpY...',
  estimated_fee_lamports: 5000,
  blockhash: '9fLw4XzQmT7sVbR2cYhKpN6gJdEuA8iW3tFoCxB5yMqP',
  last_valid_block_height: 271904418,
  refunds: BATCH,
  total_amount: 6000,
  recipients_count: 2,
};

export const REFUND_BATCH_BROADCAST_EXAMPLE: RefundBatchBroadcastResponse = {
  object: 'refund_batch_broadcast',
  signature: SIGNATURE,
  status: 'succeeded',
  viewer_url: `https://explorer.solana.com/tx/${SIGNATURE}`,
  refunds: BATCH.map(Sent),
};

export const REFUND_RESOURCE: ApiResource = {
  tag: 'Refunds',
  name: 'Refund',
  type: 'Refund',
  description:
    'A Refund object sends all or part of a payment back to the wallet that paid it. You can refund a payment in parts, until its whole amount has been refunded.',
  notes: [
    {
      variant: 'warning',
      title: 'Signing refunds:',
      text: 'Creating a refund does not send it. The refund has the status `requires_action` until your platform wallet signs its transaction, with the [build](https://docs.zoneless.com/refunds/build) and [broadcast](https://docs.zoneless.com/refunds/broadcast) endpoints or with the SDK helpers that wrap them. You can cancel it until then. The Refund button on the page of a payment in the Platform Dashboard creates a refund and sends it.',
    },
    {
      variant: 'info',
      title: 'Your balance:',
      text: 'The amount leaves your available balance when you create the refund, and comes back if the refund fails or you cancel it. Your wallet pays the network fee in SOL, which is not taken from the amount.',
    },
    {
      variant: 'info',
      title: 'Connected accounts:',
      text: 'A refund is paid from the balance of your platform. It does not take back what you transferred to a connected account.',
    },
  ],
  example: REFUND_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/refunds',
};
