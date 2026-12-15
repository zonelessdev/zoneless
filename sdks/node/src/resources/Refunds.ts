import type { ProcessRefundsResult } from '@zoneless/shared-types';
import { Refunds as RefundMethods } from '../generated/Refunds';
import type { RequestExtraOptions } from '../HttpClient';
import { SignTransaction } from '../SignTransaction';

/**
 * The refund endpoints, with helpers that build, sign and broadcast a batch
 * in one call.
 *
 * @see https://docs.zoneless.com/refunds
 */
export class Refunds extends RefundMethods {
  /**
   * Sends up to 10 refunds that wait to be signed, in one transaction: finds
   * them, builds the transaction, signs it locally and broadcasts it.
   *
   * Use `processAll` to send every refund that waits.
   *
   * @param secretKey - Your platform's Solana secret key (base58 encoded)
   * @param options - Optional configuration
   * @param options.refunds - The IDs of the refunds to send, in place of finding those that wait
   * @param options.limit - Maximum number of refunds to send (default: 10, max: 10)
   * @param options.requestOptions - Additional request options
   * @returns The refunds sent, what became of their transaction, and whether
   * more refunds wait. If the status is `pending`, give the
   * `signed_transaction` to `broadcast()` again.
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
    options?: {
      refunds?: string[];
      limit?: number;
      requestOptions?: RequestExtraOptions;
    }
  ): Promise<ProcessRefundsResult> {
    const requestOptions = options?.requestOptions;
    let refunds = options?.refunds;
    let has_more = false;

    if (!refunds) {
      const waiting = await this.list(
        {
          status: 'requires_action',
          limit: Math.min(options?.limit ?? 10, 10),
        },
        requestOptions
      );
      refunds = waiting.data.map(({ id }) => id);
      has_more = waiting.has_more;
    }

    if (refunds.length === 0) {
      return {
        signature: '',
        status: 'succeeded',
        viewer_url: '',
        refunds: [],
        total_amount: 0,
        has_more: false,
        signed_transaction: '',
      };
    }

    const built = await this.build({ refunds }, requestOptions);
    const signed_transaction = this.sign(built.unsigned_transaction, secretKey);
    const sent = await this.broadcast(
      { signed_transaction, refunds },
      requestOptions
    );

    return {
      signature: sent.signature,
      status: sent.status,
      viewer_url: sent.viewer_url,
      refunds: sent.refunds,
      total_amount: built.total_amount,
      has_more,
      failure_message: sent.failure_message,
      signed_transaction,
    };
  }

  /**
   * Sends every refund that waits to be signed, in batches of up to 10.
   *
   * @param secretKey - Your platform's Solana secret key (base58 encoded)
   * @param options - Optional request options
   * @param options.delayBetweenBatchesMs - How long to wait between two batches (default: 2000)
   * @returns Array of results, one per batch sent
   *
   * @example
   * ```typescript
   * const results = await zoneless.refunds.processAll(
   *   process.env.SOLANA_SECRET_KEY
   * );
   * const sent = results.reduce((sum, r) => sum + r.refunds.length, 0);
   * console.log(`Sent ${sent} refunds in ${results.length} batches`);
   * ```
   *
   * @see https://docs.zoneless.com/refunds/broadcast
   */
  async processAll(
    secretKey: string,
    options?: RequestExtraOptions & { delayBetweenBatchesMs?: number }
  ): Promise<ProcessRefundsResult[]> {
    const { delayBetweenBatchesMs = 2000, ...requestOptions } = options ?? {};
    const results: ProcessRefundsResult[] = [];
    let hasMore = true;

    while (hasMore) {
      const result = await this.processBatch(secretKey, { requestOptions });
      if (result.refunds.length > 0) {
        results.push(result);
      }
      hasMore = result.has_more;
      if (hasMore && delayBetweenBatchesMs > 0) {
        await new Promise((resolve) =>
          setTimeout(resolve, delayBetweenBatchesMs)
        );
      }
    }

    return results;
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
