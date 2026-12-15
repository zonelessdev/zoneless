import { Keypair, Transaction } from '@solana/web3.js';
import bs58 from 'bs58';

/**
 * Sign a transaction locally using a Solana secret key. The transaction of
 * the simulated test mode has nothing to sign, and is given back as it is.
 *
 * @param unsignedTransaction - Base64-encoded unsigned transaction
 * @param secretKey - Solana secret key (base58 encoded)
 * @returns Base64-encoded signed transaction
 */
export function SignTransaction(
  unsignedTransaction: string,
  secretKey: string
): string {
  if (unsignedTransaction === 'sim_tx') {
    return unsignedTransaction;
  }

  const keypair = Keypair.fromSecretKey(bs58.decode(secretKey));
  const txBuffer = Buffer.from(unsignedTransaction, 'base64');
  const transaction = Transaction.from(txBuffer);
  transaction.partialSign(keypair);
  return transaction.serialize().toString('base64');
}
