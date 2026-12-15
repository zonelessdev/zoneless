import type { ProcessRefundsResult } from '@zoneless/shared-types';
import { Refunds as RefundMethods } from '../generated/Refunds';
import type { BuildRefundsBatchInput } from '../generated/Inputs';
import type { RequestExtraOptions } from '../HttpClient';
import { SignTransaction } from '../SignTransaction';

/**
 * The refund endpoints, with a helper that builds, signs and broadcasts a
 * batch in one call.
 *
 * @see https://docs.zoneless.com/refunds
 */
export class Refunds extends RefundMethods {
  /**
   * Sends up to 10 refunds that wait to be signed, in one transaction: builds
   * it, signs it locally with the secret key, and broadcasts it.
   *
   * @param secretKey - Your platform's Solana secret key (base58 encoded)
   * @param params - The IDs of the refunds to send
   * @param options - Additional request options
   * @returns The answer to the broadcast, with the signed transaction. If the
   * status is `pending`, give that transaction to `broadcast()` again.
   *
   * @example
   * ```typescript
   * const refund = await zoneless.refunds.create({ charge: 'ch_z_123' });
   * const result = await zoneless.refunds.processBatch(
   *   process.env.SOLANA_SECRET_KEY,
   *   { refunds: [refund.id] }
   * );
   * console.log(result.status);
   * ```
   *
   * @see https://docs.zoneless.com/refunds/broadcast
   */
  async processBatch(
    secretKey: string,
    params: BuildRefundsBatchInput,
    options?: RequestExtraOptions
  ): Promise<ProcessRefundsResult> {
    const { refunds } = params;
    const built = await this.build({ refunds }, options);
    const signed_transaction = this.sign(built.unsigned_transaction, secretKey);
    const sent = await this.broadcast({ signed_transaction, refunds }, options);
    return { ...sent, signed_transaction };
  }

  /**
   * Signs the transaction `build()` returns, ready to give to `broadcast()`.
   *
   * @param unsignedTransaction - Base64-encoded unsigned transaction from `build()`
   * @param secretKey - Solana secret key (base58 encoded)
   * @returns Base64-encoded signed transaction
   *
   * @see https://docs.zoneless.com/refunds/build
   */
  sign(unsignedTransaction: string, secretKey: string): string {
    return SignTransaction(unsignedTransaction, secretKey);
  }
}
