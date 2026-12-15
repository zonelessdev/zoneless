/**
 * Settlement rail selection and the simulated (no-chain) implementation.
 *
 * Test mode defaults to simulated funds. Set SETTLEMENT_RAIL=onchain with
 * LIVEMODE=false to use Solana Devnet (internal escape hatch).
 *
 * @module Settlement
 */

import { GenerateId } from '../../utils/IdGenerator';
import { GetAppConfig } from '../AppConfig';
import {
  CheckoutPaymentVerification,
  CheckoutSubscribeVerification,
  Confirmation,
  ExpectedCheckoutPayment,
  SettledTransaction,
  Solana,
  TransferRecipient,
} from './Solana';

export type SettlementRail = 'simulated' | 'onchain';

const SIM_SIG_PREFIX = 'sim_sig:';

/** Default payer used by simulated checkout and test helpers. */
export const SIMULATED_TEST_WALLET =
  'D8VMZCmmTUUfhejNhNQKAmqvZCKfUq1qU6RqQKxQwXyX';

/** A signed transaction that simulated funds refuse, to test a payout or a refund that fails. */
export const SIMULATED_FAILED_TRANSACTION = 'sim_tx_fail';

export function IsSimulatedSettlement(): boolean {
  return GetAppConfig().settlement_rail === 'simulated';
}

export function SimulatedSignature(
  checkoutSessionId: string,
  payerWallet: string
): string {
  return `${SIM_SIG_PREFIX}${checkoutSessionId}:${payerWallet}`;
}

function DummyUnsignedTransaction() {
  return {
    unsigned_transaction: 'sim_tx',
    estimated_fee_lamports: 0,
    blockhash: 'sim_blockhash',
    last_valid_block_height: 1,
    min_context_slot: 0,
    cost_lamports: 0,
  };
}

function PayerFromSimulatedSignature(signature: string): string | null {
  if (!signature.startsWith(SIM_SIG_PREFIX)) return null;
  const rest = signature.slice(SIM_SIG_PREFIX.length);
  const separator = rest.indexOf(':');
  if (separator < 0) return rest || null;
  return rest.slice(separator + 1) || null;
}

/**
 * In-process stand-in for Solana. Same method names as `Solana` so call
 * sites can swap via GetSettlement() without per-flow branching.
 */
export class SimulatedSettlement {
  async CheckWalletExists(address: string): Promise<boolean> {
    return typeof address === 'string' && address.length >= 32;
  }

  async GetSOLBalance(_publicKeyString: string): Promise<number> {
    return 0;
  }

  async GetUSDCBalance(_publicKeyString: string): Promise<number> {
    return 0;
  }

  /** A simulated wallet can always pay. */
  async GetTokenAccountCents(_owner: string): Promise<number | null> {
    return Number.MAX_SAFE_INTEGER;
  }

  async CanAfford(_wallet: string, _lamports: number): Promise<boolean> {
    return true;
  }

  async TokenAccountCost(): Promise<number> {
    return 0;
  }

  async SubscriptionPlanCost(): Promise<number> {
    return 0;
  }

  GetSponsorPublicKey(): string {
    return 'SimulatedSponsor1111111111111111111111111';
  }

  async OpenTokenAccount(_owner: string): Promise<Confirmation> {
    return { ok: true };
  }

  async GetPlanDestination(_planPda: string): Promise<string | null> {
    return null;
  }

  GetUSDCMintAddress(): string {
    return 'simulated';
  }

  GetPlanOwnerPublicKey(): string {
    return 'SimulatedPlanOwner111111111111111111111';
  }

  async GetIncomingDeposits() {
    return [];
  }

  async BuildCheckoutPaymentTransaction(
    _payerPublicKey: string,
    _merchantWalletAddress: string,
    _amountInCents: number,
    _checkoutSessionId: string,
    _options?: { feeSponsored?: boolean }
  ) {
    return DummyUnsignedTransaction();
  }

  async BuildInitSubscriptionAuthorityTransaction(
    _subscriberWallet: string,
    _options?: { feeSponsored?: boolean }
  ) {
    return null;
  }

  async BuildSubscribeTransaction(
    _subscriberWallet: string,
    _priceId: string,
    _planPda: string,
    _options?: { feeSponsored?: boolean }
  ) {
    return DummyUnsignedTransaction();
  }

  async WaitForSubscriptionAuthority(_subscriberWallet: string): Promise<void> {
    return;
  }

  async ValidateAndBroadcastCheckoutTransaction(
    signedByCustomerBase64: string
  ): Promise<{ signature: string }> {
    return { signature: signedByCustomerBase64 || 'sim_sig_broadcast' };
  }

  async FindExistingSubscriptionDelegation(
    _planPda: string,
    _subscriberWallet: string
  ): Promise<string | null> {
    return null;
  }

  async VerifySubscribeTransaction(
    _signature: string,
    expected: {
      planPda: string;
      subscriberWallet: string;
    }
  ): Promise<CheckoutSubscribeVerification> {
    return {
      verified: true,
      subscriber_address: expected.subscriberWallet,
      subscription_delegation_pda: `sim_sub_${expected.planPda}_${expected.subscriberWallet}`,
    };
  }

  async CollectSubscriptionPayment(params: {
    subscriberWallet: string;
    planPda: string;
    subscriptionPda: string;
    amountCents: number;
    destinationWallet?: string;
    OpenReceivingAccount: (wallet: string) => Promise<boolean>;
  }): Promise<{ signature: string; alreadyCollected: boolean }> {
    return {
      signature: `sim_collect:${params.subscriberWallet}`,
      alreadyCollected: false,
    };
  }

  async VerifyCheckoutPayment(
    signature: string,
    expected: ExpectedCheckoutPayment
  ): Promise<CheckoutPaymentVerification> {
    const payerAddress = PayerFromSimulatedSignature(signature);
    if (!payerAddress) {
      return {
        verified: false,
        amount_cents: 0,
        payer_address: null,
        failure_reason: 'Invalid simulated payment',
      };
    }
    return {
      verified: true,
      // The simulated wallet pays the price it was last given to sign.
      amount_cents:
        expected.quotes?.at(-1)?.amountInCents ?? expected.amountInCents,
      payer_address: payerAddress,
    };
  }

  async CreateSubscriptionPlan(
    priceId: string,
    _periodHours: number,
    _amountCents: number,
    _destinationAddress: string,
    _pullerAddress: string
  ): Promise<string> {
    return `sim_plan_${priceId}`;
  }

  async BuildBatchPayoutTransaction(
    _senderPublicKey: string,
    recipients: TransferRecipient[],
    _purpose?: 'payout' | 'refund'
  ): Promise<{
    unsigned_transaction: string;
    estimated_fee_lamports: number;
    blockhash: string;
    last_valid_block_height: number;
    recipients_count: number;
  }> {
    return {
      ...DummyUnsignedTransaction(),
      recipients_count: recipients.length,
    };
  }

  async VerifySignedTransfers(
    _signedTransaction: string,
    _senderPublicKey: string,
    _recipients: TransferRecipient[]
  ): Promise<string> {
    return GenerateId('sim_sig');
  }

  async SettleTransaction(
    signedTransaction: string,
    _signature: string,
    _sentBefore: boolean
  ): Promise<SettledTransaction> {
    return signedTransaction === SIMULATED_FAILED_TRANSACTION
      ? { status: 'failed', failure_message: 'Simulated failure' }
      : { status: 'paid' };
  }
}

export type Settlement = Solana | SimulatedSettlement;

export function GetSettlement(): Settlement {
  return IsSimulatedSettlement() ? new SimulatedSettlement() : new Solana();
}
