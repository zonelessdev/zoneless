"""What the payouts service has beyond the endpoints of the API: it signs a
batch of payouts with the key of the platform's wallet, which the API never
sees. The generated `PayoutService` inherits these methods."""

import asyncio
import time
from typing import Any, Dict, List, Mapping, Optional

from zoneless._request_options import RequestOptions
from zoneless._transaction_signer import sign_transaction
from zoneless._zoneless_object import ZonelessObject

# The most payouts one transaction can pay.
_BATCH_SIZE = 10
_DELAY_BETWEEN_BATCHES_MS = 2000

_NOTHING_PENDING = {
    "signature": "",
    "status": "paid",
    "viewer_url": "",
    "payouts": [],
    "total_amount": 0,
    "has_more": False,
}


def _pending(params: Optional[Mapping[str, Any]]) -> Dict[str, Any]:
    limit = min((params or {}).get("limit", _BATCH_SIZE), _BATCH_SIZE)
    return {"status": "pending", "limit": limit}


def _signed(built: Any, payouts: List[str], secret_key: str) -> Dict[str, Any]:
    """The parameters to broadcast a batch with, once it is signed."""
    fields = {
        "signed_transaction": sign_transaction(built.unsigned_transaction, secret_key),
        "payouts": payouts,
        "blockhash": getattr(built, "blockhash", None),
        "last_valid_block_height": getattr(built, "last_valid_block_height", None),
    }
    return {name: value for name, value in fields.items() if value is not None}


def _result(pending: Any, built: Any, sent: Any) -> ZonelessObject:
    fields = {
        "signature": sent.signature,
        "status": sent.status,
        "viewer_url": getattr(sent, "viewer_url", None),
        "payouts": sent.payouts,
        "total_amount": built.total_amount,
        "has_more": pending.has_more,
        "failure_message": getattr(sent, "failure_message", None),
    }
    return ZonelessObject.construct_from(
        {name: value for name, value in fields.items() if value is not None}
    )


def _delay_seconds(params: Optional[Mapping[str, Any]]) -> float:
    delay = (params or {}).get("delay_between_batches_ms", _DELAY_BETWEEN_BATCHES_MS)
    return delay / 1000


class PayoutServiceHelpers:
    def sign(self, unsigned_transaction: str, secret_key: str) -> str:
        """
        Signs the transaction `build` returns, in base64, with the secret key of the platform's wallet, in base58. The result is ready to give to `broadcast`.
        """
        return sign_transaction(unsigned_transaction, secret_key)

    def process_batch(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> ZonelessObject:
        """
        Pays up to ten pending payouts in one transaction: builds it, signs it and broadcasts it. `params` may give a lower `limit`. Returns an object with `signature`, `status`, `viewer_url`, `payouts`, `total_amount`, `has_more` and, if it failed, `failure_message`.
        """
        pending = self.list(_pending(params), options)
        if pending.is_empty:
            return ZonelessObject.construct_from(_NOTHING_PENDING)
        payouts = [payout.id for payout in pending.data]
        built = self.build({"payouts": payouts}, options)
        sent = self.broadcast(_signed(built, payouts, secret_key), options)
        return _result(pending, built, sent)

    async def process_batch_async(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> ZonelessObject:
        """
        Pays up to ten pending payouts in one transaction: builds it, signs it and broadcasts it. `params` may give a lower `limit`. Returns an object with `signature`, `status`, `viewer_url`, `payouts`, `total_amount`, `has_more` and, if it failed, `failure_message`.
        """
        pending = await self.list_async(_pending(params), options)
        if pending.is_empty:
            return ZonelessObject.construct_from(_NOTHING_PENDING)
        payouts = [payout.id for payout in pending.data]
        built = await self.build_async({"payouts": payouts}, options)
        sent = await self.broadcast_async(_signed(built, payouts, secret_key), options)
        return _result(pending, built, sent)

    def process_all(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> List[ZonelessObject]:
        """
        Pays every pending payout, a batch at a time, and returns what `process_batch` returned for each batch. It waits two seconds between batches, or the `delay_between_batches_ms` of `params`.
        """
        results = []
        while True:
            result = self.process_batch(secret_key, None, options)
            if result.payouts:
                results.append(result)
            if not result.has_more:
                return results
            time.sleep(_delay_seconds(params))

    async def process_all_async(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> List[ZonelessObject]:
        """
        Pays every pending payout, a batch at a time, and returns what `process_batch` returned for each batch. It waits two seconds between batches, or the `delay_between_batches_ms` of `params`.
        """
        results = []
        while True:
            result = await self.process_batch_async(secret_key, None, options)
            if result.payouts:
                results.append(result)
            if not result.has_more:
                return results
            await asyncio.sleep(_delay_seconds(params))
