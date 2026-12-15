"""What the refunds service has beyond the endpoints of the API: it signs a
batch of refunds with the key of the platform's wallet, which the API never
sees. The generated `RefundService` inherits these methods."""

from typing import Any, Dict, Mapping, Optional

from zoneless._request_options import RequestOptions
from zoneless._transaction_signer import sign_transaction
from zoneless._zoneless_object import ZonelessObject


def _signed(built: Any, refunds: Any, secret_key: str) -> Dict[str, Any]:
    """The parameters to broadcast a batch with, once it is signed."""
    return {
        "signed_transaction": sign_transaction(built.unsigned_transaction, secret_key),
        "refunds": refunds,
    }


def _result(sent: Any, signed: Mapping[str, Any]) -> ZonelessObject:
    return ZonelessObject.construct_from(
        {**sent.to_dict(), "signed_transaction": signed["signed_transaction"]}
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
        params: Mapping[str, Any],
        options: Optional[RequestOptions] = None,
    ) -> ZonelessObject:
        """
        Sends the `refunds` of `params`, up to ten IDs, in one transaction: builds it, signs it and broadcasts it. Returns what `broadcast` does, with the `signed_transaction`. If the status is `pending`, give that transaction to `broadcast` again.
        """
        refunds = params["refunds"]
        built = self.build({"refunds": refunds}, options)
        signed = _signed(built, refunds, secret_key)
        return _result(self.broadcast(signed, options), signed)

    async def process_batch_async(
        self: Any,
        secret_key: str,
        params: Mapping[str, Any],
        options: Optional[RequestOptions] = None,
    ) -> ZonelessObject:
        """
        Sends the `refunds` of `params`, up to ten IDs, in one transaction: builds it, signs it and broadcasts it. Returns what `broadcast` does, with the `signed_transaction`. If the status is `pending`, give that transaction to `broadcast` again.
        """
        refunds = params["refunds"]
        built = await self.build_async({"refunds": refunds}, options)
        signed = _signed(built, refunds, secret_key)
        return _result(await self.broadcast_async(signed, options), signed)
