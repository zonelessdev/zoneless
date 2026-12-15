/**
 * Jest stand-in for `modules/chains/Solana`.
 * Keeps unit tests from loading @solana/kit / @solana/subscriptions.
 */

export interface IncomingDeposit {
  signature: string;
  amount: number;
  amountCents: number;
  senderAddress: string;
  timestamp: number;
  slot: number;
}

export function PlanIdFromPriceId(_priceId: string): bigint {
  return BigInt(1);
}

export function SolanaExplorerUrl(
  type: 'tx' | 'address',
  value: string
): string {
  return `https://explorer.solana.com/${type}/${value}?cluster=devnet`;
}

export class Solana {
  CreateSubscriptionPlan = jest.fn().mockResolvedValue('PlanPda_test');
  CheckWalletExists = jest.fn().mockResolvedValue(true);
  GetUSDCBalance = jest.fn().mockResolvedValue(100);
  GetSOLBalance = jest.fn().mockResolvedValue(1);
  GetTokenAccountCents = jest.fn().mockResolvedValue(1_000_000);
  CanAfford = jest.fn().mockResolvedValue(true);
  TokenAccountCost = jest.fn().mockResolvedValue(759475);
  SubscriptionPlanCost = jest.fn().mockResolvedValue(1600000);
  GetSponsorPublicKey = jest.fn().mockReturnValue('Sponsor111');
  OpenTokenAccount = jest.fn().mockResolvedValue({ ok: true });
  GetPlanDestination = jest.fn().mockResolvedValue('Merchant111');
  GetUSDCMintAddress = jest.fn().mockReturnValue('UsdcMint_test');
  GetPlanOwnerPublicKey = jest.fn().mockReturnValue('PlanOwner111');
  GetIncomingDeposits = jest.fn().mockResolvedValue([]);
  GetIncomingUSDCDeposits = jest.fn().mockResolvedValue([]);
  BuildCheckoutPaymentTransaction = jest.fn().mockResolvedValue({
    unsigned_transaction: 'base64tx',
    estimated_fee_lamports: 5000,
    blockhash: 'blockhash123',
    last_valid_block_height: 100000,
    min_context_slot: 99990,
    cost_lamports: 10000,
  });
  BuildSubscribeTransaction = jest.fn().mockResolvedValue({
    unsigned_transaction: 'base64subscribe',
    estimated_fee_lamports: 5000,
    blockhash: 'blockhash123',
    last_valid_block_height: 100000,
    min_context_slot: 99990,
    cost_lamports: 10000,
  });
  BuildInitSubscriptionAuthorityTransaction = jest.fn().mockResolvedValue(null);
  WaitForSubscriptionAuthority = jest.fn().mockResolvedValue(undefined);
  VerifyCheckoutPayment = jest.fn().mockResolvedValue({
    verified: true,
    amount_cents: 1000,
    payer_address: 'Payer111',
  });
  VerifySubscribeTransaction = jest.fn().mockResolvedValue({
    verified: true,
    subscriber_address: 'Payer111',
    subscription_delegation_pda: 'SubPda_test',
  });
  CollectSubscriptionPayment = jest.fn().mockResolvedValue({
    signature: 'collect_sig',
    alreadyCollected: false,
  });
  FindExistingSubscriptionDelegation = jest.fn().mockResolvedValue(null);
  ValidateAndBroadcastCheckoutTransaction = jest.fn().mockResolvedValue({
    signature: 'checkout_sig',
  });
  BuildBatchPayoutTransaction = jest.fn().mockResolvedValue({
    unsigned_transaction: 'base64tx',
    estimated_fee_lamports: 5000,
    blockhash: 'blockhash123',
    last_valid_block_height: 100000,
    recipients_count: 1,
  });
  VerifySignedTransfers = jest.fn().mockResolvedValue('sig123');
  SettleTransaction = jest.fn().mockResolvedValue({ status: 'paid' });
}
