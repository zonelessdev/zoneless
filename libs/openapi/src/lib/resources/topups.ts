import type { CheckDepositsResponse, TopUp } from '@zoneless/shared-types';
import type { ApiResource } from '../OpenApi';

const EXAMPLE: TopUp = {
  id: 'tu_z_1NG6yj2eZvKYlo2C1FOBiHya',
  object: 'topup',
  amount: 200000,
  balance_transaction: 'txn_z_1NG6yjLkdIwHu7ixNCZvFdgB',
  created: 1704067200,
  currency: 'usdc',
  description: 'Deposit from 8xK2Nv3F...',
  expected_availability_date: 1704067200,
  failure_code: null,
  failure_message: null,
  livemode: false,
  metadata: {
    blockchain_tx: '5xK9...abc123',
    network: 'solana',
    sender_address: '8xK2Nv3F...',
  },
  platform_account: 'acct_z_Platform123abc',
  source: {
    id: 'src_z_1NG6yjLkdIwHu7ixNCZvFdgC',
    object: 'source',
    type: 'crypto_deposit',
    metadata: {},
  },
  statement_descriptor: null,
  status: 'succeeded',
  transfer_group: null,
  account: 'acct_z_Platform123abc',
  arrival_date: 1704067200,
};

export const CHECK_DEPOSITS_EXAMPLE: CheckDepositsResponse = {
  object: 'check_deposits_result',
  processed: 1,
  errors: 0,
  topups: [EXAMPLE],
  message: 'Found and processed 1 new deposit(s)',
};

export const TOPUP_RESOURCE: ApiResource = {
  tag: 'Top-ups',
  name: 'Top-up',
  type: 'TopUp',
  description:
    "To top up your Zoneless balance in live mode, send USDC to your platform's Solana wallet. Once the funds are detected, a top-up object is created and your balance is increased. In test mode, add simulated USDC from the dashboard instead. You can retrieve individual top-ups, as well as list all top-ups. Top-ups are identified by a unique, random ID.",
  notes: [
    {
      variant: 'info',
      title: 'How top-ups work:',
      text: "In live mode, send USDC to the platform's Solana wallet, then call the [check-deposits endpoint](https://docs.zoneless.com/topups/check-deposits) to detect the transfer. In test mode, add simulated USDC from the dashboard (**Add test USDC**) or with `POST /v1/test_helpers/treasury/topups`.",
    },
  ],
  example: EXAMPLE,
  stripeDocsUrl: 'https://docs.stripe.com/api/topups',
};
