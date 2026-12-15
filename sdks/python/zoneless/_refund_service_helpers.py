"""What the refunds service has beyond the endpoints of the API: it signs a
batch of refunds with the key of the platform's wallet, which the API never
sees. The generated `RefundService` inherits these methods."""

import asyncio
import time
from typing import Any, Dict, List, Mapping, Optional

from zoneless._payout_service_helpers import BATCH_SIZE, delay_seconds
from zoneless._request_options import RequestOptions
from zoneless._transaction_signer import sign_transaction
from zoneless._zoneless_object import ZonelessObject

_NOTHING_WAITING = {
    "signature": "",
    "status": "succeeded",
    "viewer_url": "",
    "refunds": [],
    "total_amount": 0,
    "has_more": False,
    "signed_transaction": "",
}


def _named(params: Optional[Mapping[str, Any]]) -> Optional[List[str]]:
    """The refunds the caller names, or None to find those that wait."""
    return (params or {}).get("refunds")


def _waiting(params: Optional[Mapping[str, Any]]) -> Dict[str, Any]:
    limit = min((params or {}).get("limit", BATCH_SIZE), BATCH_SIZE)
    return {"status": "requires_action", "limit": limit}


def _result(has_more: bool, built: Any, signed: str, sent: Any) -> ZonelessObject:
    fields = {
        "signature": sent.signature,
        "status": sent.status,
        "viewer_url": getattr(sent, "viewer_url", None),
        "refunds": sent.refunds,
        "total_amount": built.total_amount,
        "has_more": has_more,
        "failure_message": getattr(sent, "failure_message", None),
        "signed_transaction": signed,
    }
    return ZonelessObject.construct_from(
        {name: value for name, value in fields.items() if value is not None}
    )


class RefundServiceHelpers:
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
        Sends up to ten refunds that wait to be signed, in one transaction: finds them, builds the transaction, signs it and broadcasts it. `params` may give a lower `limit`, or the IDs of the `refunds` to send. Returns an object with `signature`, `status`, `viewer_url`, `refunds`, `total_amount`, `has_more`, `signed_transaction` and, if it failed, `failure_message`. If the status is `pending`, give the `signed_transaction` to `broadcast` again.
        """
        refunds, has_more = _named(params), False
        if refunds is None:
            waiting = self.list(_waiting(params), options)
            refunds = [refund.id for refund in waiting.data]
            has_more = waiting.has_more
        if not refunds:
            return ZonelessObject.construct_from(_NOTHING_WAITING)
        built = self.build({"refunds": refunds}, options)
        signed = sign_transaction(built.unsigned_transaction, secret_key)
        sent = self.broadcast(
            {"signed_transaction": signed, "refunds": refunds}, options
        )
        return _result(has_more, built, signed, sent)

    async def process_batch_async(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> ZonelessObject:
        """
        Sends up to ten refunds that wait to be signed, in one transaction: finds them, builds the transaction, signs it and broadcasts it. `params` may give a lower `limit`, or the IDs of the `refunds` to send. Returns an object with `signature`, `status`, `viewer_url`, `refunds`, `total_amount`, `has_more`, `signed_transaction` and, if it failed, `failure_message`. If the status is `pending`, give the `signed_transaction` to `broadcast` again.
        """
        refunds, has_more = _named(params), False
        if refunds is None:
            waiting = await self.list_async(_waiting(params), options)
            refunds = [refund.id for refund in waiting.data]
            has_more = waiting.has_more
        if not refunds:
            return ZonelessObject.construct_from(_NOTHING_WAITING)
        built = await self.build_async({"refunds": refunds}, options)
        signed = sign_transaction(built.unsigned_transaction, secret_key)
        sent = await self.broadcast_async(
            {"signed_transaction": signed, "refunds": refunds}, options
        )
        return _result(has_more, built, signed, sent)

    def process_all(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> List[ZonelessObject]:
        """
        Sends every refund that waits to be signed, a batch at a time, and returns what `process_batch` returned for each batch. It waits two seconds between batches, or the `delay_between_batches_ms` of `params`.
        """
        results = []
        while True:
            result = self.process_batch(secret_key, None, options)
            if result.refunds:
                results.append(result)
            if not result.has_more:
                return results
            time.sleep(delay_seconds(params))

    async def process_all_async(
        self: Any,
        secret_key: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
    ) -> List[ZonelessObject]:
        """
        Sends every refund that waits to be signed, a batch at a time, and returns what `process_batch` returned for each batch. It waits two seconds between batches, or the `delay_between_batches_ms` of `params`.
        """
        results = []
        while True:
            result = await self.process_batch_async(secret_key, None, options)
            if result.refunds:
                results.append(result)
            if not result.has_more:
                return results
            await asyncio.sleep(delay_seconds(params))
