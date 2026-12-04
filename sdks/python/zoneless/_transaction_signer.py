"""Signs the Solana transaction of a batch of payouts with the key of the
wallet that pays for it."""

import base64
import binascii
from typing import Tuple

# What the API gives in place of a transaction when payouts are simulated.
_SIMULATED = "sim_tx"
_SIGNATURE_BYTES = 64
_PUBLIC_KEY_BYTES = 32
# The bytes of a message before its account keys: how many of them sign, and
# how many are read-only.
_HEADER_BYTES = 3
_BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
_NOT_BUILT = "The transaction is not one the API built."


def sign_transaction(unsigned_transaction: str, secret_key: str) -> str:
    """Signs the transaction `payouts.build` returns, in base64, with the
    secret key of the wallet, in base58. Returns it in base64 too.

    Raises `ValueError` if the key or the transaction is not valid, or the key
    is not of a wallet that signs it.
    """
    if unsigned_transaction == _SIMULATED:
        return unsigned_transaction
    try:
        from nacl.signing import SigningKey
    except ImportError:
        raise ImportError(
            "Signing a transaction needs PyNaCl. Install it with "
            '`pip install "zoneless[solana]"`.'
        ) from None

    key = _base58_decode(secret_key)
    if len(key) != _SIGNATURE_BYTES:
        raise ValueError(
            "The secret key must be the 64 bytes of a Solana keypair, in base58."
        )
    try:
        transaction = bytearray(base64.b64decode(unsigned_transaction, validate=True))
    except (binascii.Error, ValueError):
        transaction = bytearray()
    if not transaction:
        raise ValueError("The transaction must be in base64.")

    # A transaction is its signatures, then the message they sign.
    signatures, first_signature = _compact_length(transaction, 0)
    message = bytes(transaction[first_signature + signatures * _SIGNATURE_BYTES :])
    # A message of a later version says so in a byte before its header.
    header = 1 if message[:1] and message[0] & 0x80 else 0
    if len(message) <= header:
        raise ValueError(_NOT_BUILT)
    signers = message[header]
    accounts, first_key = _compact_length(message, header + _HEADER_BYTES)
    if signatures != signers or accounts < signers:
        raise ValueError(_NOT_BUILT)

    # The wallets that sign come first among the accounts, in the order of
    # their signatures.
    signing_key = SigningKey(key[:_PUBLIC_KEY_BYTES])
    keys = [
        message[first_key + index * _PUBLIC_KEY_BYTES :][:_PUBLIC_KEY_BYTES]
        for index in range(signers)
    ]
    if bytes(signing_key.verify_key) not in keys:
        raise ValueError(
            "The secret key is not of a wallet that signs this transaction."
        )

    slots = [
        first_signature + index * _SIGNATURE_BYTES for index in range(signers)
    ]
    slot = slots[keys.index(bytes(signing_key.verify_key))]
    transaction[slot : slot + _SIGNATURE_BYTES] = signing_key.sign(message).signature
    if any(not any(transaction[each : each + _SIGNATURE_BYTES]) for each in slots):
        raise ValueError("The transaction needs the signature of another wallet too.")

    return base64.b64encode(bytes(transaction)).decode()


def _compact_length(data: bytes, offset: int) -> Tuple[int, int]:
    """Reads a length the way Solana writes one: seven bits to a byte, lowest
    first. Returns it with the offset of what follows it."""
    length = shift = 0
    while True:
        if offset >= len(data):
            raise ValueError(_NOT_BUILT)
        byte = data[offset]
        offset += 1
        length |= (byte & 0x7F) << shift
        if not byte & 0x80:
            return length, offset
        shift += 7


def _base58_decode(encoded: str) -> bytes:
    number = 0
    for character in encoded:
        digit = _BASE58.find(character)
        if digit < 0:
            raise ValueError("The secret key must be in base58.")
        number = number * 58 + digit
    # Each leading `1` stands for a zero byte.
    zeros = len(encoded) - len(encoded.lstrip("1"))
    return bytes(zeros) + number.to_bytes((number.bit_length() + 7) // 8, "big")
