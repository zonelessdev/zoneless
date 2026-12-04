import {
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
} from '@solana/web3.js';
import bs58 from 'bs58';

/**
 * Transactions for the tests of every SDK's `payouts.sign`, built the way the
 * API builds a batch of payouts: not signed, and serialized in base64. Each
 * SDK has to sign them into the same bytes.
 *
 * The keys come from fixed seeds. They are for these tests and hold nothing.
 * `payout-signing.json` is what this returns: write it again if this changes.
 */

export interface SigningCase {
  name: string;
  /** The secret key to sign with, in base58. */
  secret_key: string;
  unsigned_transaction: string;
}

function KeypairOf(seed: number): Keypair {
  return Keypair.fromSeed(new Uint8Array(32).fill(seed));
}

function Unsigned(transaction: Transaction, payer: PublicKey): string {
  transaction.feePayer = payer;
  transaction.recentBlockhash = bs58.encode(new Uint8Array(32).fill(9));
  return transaction
    .serialize({ requireAllSignatures: false })
    .toString('base64');
}

export function BuildSigningCases(): SigningCase[] {
  const platform = KeypairOf(1);
  const Pay = (from: PublicKey, seed: number, lamports: number) =>
    SystemProgram.transfer({
      fromPubkey: from,
      toPubkey: KeypairOf(seed).publicKey,
      lamports,
    });
  const batch = new Transaction();
  for (let recipient = 10; recipient < 20; recipient += 1) {
    batch.add(Pay(platform.publicKey, recipient, recipient * 1000));
  }
  const SecretKey = (keypair: Keypair): string =>
    bs58.encode(keypair.secretKey);

  return [
    {
      name: 'one payout, signed by the wallet that pays its fee',
      secret_key: SecretKey(platform),
      unsigned_transaction: Unsigned(
        new Transaction().add(Pay(platform.publicKey, 3, 5000)),
        platform.publicKey
      ),
    },
    {
      name: 'a batch of ten payouts',
      secret_key: SecretKey(platform),
      unsigned_transaction: Unsigned(batch, platform.publicKey),
    },
  ];
}

/**
 * What an SDK refuses to sign: a transaction the key is not a signer of, and
 * one that would still lack a signature once the key has signed.
 */
export function BuildRefusedCases(): SigningCase[] {
  const [first] = BuildSigningCases();
  const [platform, other] = [KeypairOf(1), KeypairOf(2)];
  const transfer = SystemProgram.transfer({
    fromPubkey: other.publicKey,
    toPubkey: KeypairOf(3).publicKey,
    lamports: 5000,
  });
  return [
    {
      ...first,
      name: 'a key that is not a signer of the transaction',
      secret_key: bs58.encode(KeypairOf(4).secretKey),
    },
    {
      name: 'a transaction that another wallet has yet to sign',
      secret_key: bs58.encode(other.secretKey),
      unsigned_transaction: Unsigned(
        new Transaction().add(transfer),
        platform.publicKey
      ),
    },
  ];
}
