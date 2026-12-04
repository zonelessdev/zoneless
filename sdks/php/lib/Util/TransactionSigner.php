<?php

namespace Zoneless\Util;

use Zoneless\Exception\InvalidArgumentException;
use Zoneless\Exception\UnexpectedValueException;

/**
 * Signs the Solana transaction of a batch of payouts with the key of the
 * wallet that pays for it.
 */
abstract class TransactionSigner
{
    /** What the API gives in place of a transaction when payouts are simulated. */
    private const SIMULATED = 'sim_tx';

    private const SIGNATURE_BYTES = 64;

    private const PUBLIC_KEY_BYTES = 32;

    /** The bytes of a message before its account keys: how many of them sign, and how many are read-only. */
    private const HEADER_BYTES = 3;

    private const BASE58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

    /**
     * @param string $unsignedTransaction the transaction `payouts->build()` returns, in base64
     * @param string $secretKey the secret key of the wallet, in base58
     *
     * @return string the signed transaction, in base64
     *
     * @throws InvalidArgumentException if the key or the transaction is not valid, or the key is not of a wallet that signs it
     */
    public static function sign($unsignedTransaction, $secretKey)
    {
        if (self::SIMULATED === $unsignedTransaction) {
            return $unsignedTransaction;
        }
        if (!\function_exists('sodium_crypto_sign_detached')) {
            throw new UnexpectedValueException("Signing a transaction needs PHP's sodium extension.");
        }

        $key = self::base58Decode((string) $secretKey);
        if (\SODIUM_CRYPTO_SIGN_SECRETKEYBYTES !== \strlen($key)) {
            throw new InvalidArgumentException('The secret key must be the 64 bytes of a Solana keypair, in base58.');
        }
        $transaction = \base64_decode((string) $unsignedTransaction, true);
        if (false === $transaction || '' === $transaction) {
            throw new InvalidArgumentException('The transaction must be in base64.');
        }

        // A transaction is its signatures, then the message they sign.
        list($signatures, $firstSignature) = self::compactLength($transaction, 0);
        $message = \substr($transaction, $firstSignature + $signatures * self::SIGNATURE_BYTES);
        // A message of a later version says so in a byte before its header.
        $header = (\ord($message[0] ?? "\0") & 0x80) ? 1 : 0;
        $signers = \ord($message[$header] ?? "\0");
        list($accounts, $firstKey) = self::compactLength($message, $header + self::HEADER_BYTES);
        if ($signatures !== $signers || $accounts < $signers) {
            throw new InvalidArgumentException('The transaction is not one the API built.');
        }

        // The wallets that sign come first among the accounts, in the order of their signatures.
        $keys = \str_split(\substr($message, $firstKey, $signers * self::PUBLIC_KEY_BYTES), self::PUBLIC_KEY_BYTES);
        $signer = \array_search(\sodium_crypto_sign_publickey_from_secretkey($key), $keys, true);
        if (false === $signer) {
            throw new InvalidArgumentException('The secret key is not of a wallet that signs this transaction.');
        }

        $transaction = \substr_replace(
            $transaction,
            \sodium_crypto_sign_detached($message, $key),
            $firstSignature + $signer * self::SIGNATURE_BYTES,
            self::SIGNATURE_BYTES
        );

        $unsigned = \str_repeat("\0", self::SIGNATURE_BYTES);
        if (\in_array($unsigned, \str_split(\substr($transaction, $firstSignature, $signers * self::SIGNATURE_BYTES), self::SIGNATURE_BYTES), true)) {
            throw new InvalidArgumentException('The transaction needs the signature of another wallet too.');
        }

        return \base64_encode($transaction);
    }

    /**
     * Reads a length the way Solana writes one: seven bits to a byte, lowest first.
     *
     * @param string $bytes
     * @param int $offset
     *
     * @return array{0: int, 1: int} the length, and the offset of what follows it
     */
    private static function compactLength($bytes, $offset)
    {
        $length = 0;
        for ($shift = 0; ; $shift += 7) {
            if (!isset($bytes[$offset])) {
                throw new InvalidArgumentException('The transaction is not one the API built.');
            }
            $byte = \ord($bytes[$offset++]);
            $length |= ($byte & 0x7F) << $shift;
            if (0 === ($byte & 0x80)) {
                return [$length, $offset];
            }
        }
    }

    /**
     * @param string $encoded
     *
     * @return string the bytes the base58 text stands for
     */
    private static function base58Decode($encoded)
    {
        // The bytes of the number so far, lowest first.
        $bytes = [];
        foreach ('' === $encoded ? [] : \str_split($encoded) as $character) {
            $carry = \strpos(self::BASE58, $character);
            if (false === $carry) {
                throw new InvalidArgumentException('The secret key must be in base58.');
            }
            foreach ($bytes as $index => $byte) {
                $carry += $byte * 58;
                $bytes[$index] = $carry & 0xFF;
                $carry >>= 8;
            }
            while ($carry > 0) {
                $bytes[] = $carry & 0xFF;
                $carry >>= 8;
            }
        }
        // Each leading `1` stands for a zero byte.
        $zeros = \strlen($encoded) - \strlen(\ltrim($encoded, '1'));

        return \str_repeat("\0", $zeros) . \implode('', \array_map('chr', \array_reverse($bytes)));
    }
}
