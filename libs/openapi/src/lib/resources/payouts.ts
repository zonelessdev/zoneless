import type {
  Payout,
  PayoutBatchBroadcastResponse,
  PayoutBatchBuildResponse,
} from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const SIGNATURE = '5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d';

const PAID_METADATA: Payout['metadata'] = {
  network: 'solana-mainnet',
  blockchain_tx: SIGNATURE,
  viewer_url: `https://solscan.io/tx/${SIGNATURE}`,
  gas_fee: 0,
  gas_fee_currency: 'sol',
};

export const PAYOUT_EXAMPLE: Payout = {
  id: 'po_z_1Nv0FGQ9RKHgCVdK',
  object: 'payout',
  account: 'acct_z_1Nv0FGQ9RKHgCVdK',
  amount: 110000,
  arrival_date: 1704067200,
  automatic: false,
  balance_transaction: 'txn_z_1Nv0FGQ9RKHgCVdK',
  created: 1704067200,
  currency: 'usdc',
  description: 'Weekly seller payout',
  destination: 'wa_z_1Nv0FGQ9RKHgCVdK',
  failure_balance_transaction: null,
  failure_code: null,
  failure_message: null,
  livemode: true,
  metadata: PAID_METADATA,
  method: 'instant',
  source_type: 'wallet',
  statement_descriptor: null,
  status: 'paid',
  type: 'wallet',
  platform_account: 'acct_z_Platform123abc',
};

const SECOND_PAYOUT: Payout = {
  ...PAYOUT_EXAMPLE,
  id: 'po_z_2Xw1GHR0SKIiDWeL',
  account: 'acct_z_2Xw1GHR0SKIiDWeL',
  amount: 50000,
  balance_transaction: 'txn_z_2Xw1GHR0SKIiDWeL',
  description: null,
  destination: 'wa_z_2Xw1GHR0SKIiDWeL',
};

const BATCH = [PAYOUT_EXAMPLE, SECOND_PAYOUT];

export const PAYOUT_BATCH_IDS = BATCH.map(({ id }) => id);

export const PAYOUT_BATCH_BUILD_EXAMPLE: PayoutBatchBuildResponse = {
  object: 'payout_batch_build',
  unsigned_transaction:
    'AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAQAHDw...',
  estimated_fee_lamports: 5000,
  blockhash: 'GHtXQBsoZHVnNFa9YevAzFr17DJjgHXk3ycTKD5xD3Zi',
  last_valid_block_height: 158436852,
  payouts: BATCH.map((payout) => ({
    ...payout,
    metadata: {},
    status: 'pending',
  })),
  total_amount: 160000,
  recipients_count: 2,
};

export const PAYOUT_BATCH_BROADCAST_EXAMPLE: PayoutBatchBroadcastResponse = {
  object: 'payout_batch_broadcast',
  signature: SIGNATURE,
  status: 'paid',
  viewer_url: PAID_METADATA.viewer_url as string,
  payouts: BATCH,
};

export const PAYOUT_RESOURCE: ApiResource = {
  tag: 'Payouts',
  name: 'Payout',
  type: 'Payout',
  description:
    "A Payout object is created when you send funds from a connected account's Zoneless balance to their external Solana wallet. A payout stays `pending` until you process it, and then typically completes within seconds.",
  notes: [
    {
      variant: 'info',
      title: 'Key concept:',
      text: "Payouts track sending USDC from a connected account's balance to their Solana wallet. In live mode, processing a payout signs and broadcasts a Solana transaction from the platform wallet, which needs enough USDC to cover it and SOL for network fees.",
    },
    {
      variant: 'warning',
      title: 'Processing payouts:',
      text: 'Creating a payout does not send it. Process pending payouts with the [build](https://docs.zoneless.com/payouts/build) and [broadcast](https://docs.zoneless.com/payouts/broadcast) endpoints, or with the SDK helpers that wrap them. Live mode needs your platform wallet to sign the transaction. Simulated test mode uses the same endpoints without a real signature: pass the unsigned transaction through to broadcast.',
    },
    {
      variant: 'warning',
      title: 'Important:',
      text: 'Unlike bank transfers, blockchain transactions cannot be reversed. There is no `/reverse` endpoint. Ensure payouts are correct before creating them.',
    },
  ],
  example: PAYOUT_EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/payouts',
};
