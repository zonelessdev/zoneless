import hmac
import json
import time
from hashlib import sha256
from typing import Any, List, Optional, Tuple, Union

from zoneless._error import SignatureVerificationError
from zoneless._zoneless_object import _convert

WebhookPayload = Union[str, bytes, bytearray]


def _decode_payload(payload: WebhookPayload) -> str:
    return payload if isinstance(payload, str) else bytes(payload).decode("utf-8")


class Webhook:
    DEFAULT_TOLERANCE = 300

    @staticmethod
    def construct_event(
        payload: WebhookPayload,
        sig_header: Optional[str],
        secret: Optional[str],
        tolerance: int = DEFAULT_TOLERANCE,
        api_requestor: Any = None,
    ) -> Any:
        """Verifies a webhook's signature and returns its event."""
        decoded = _decode_payload(payload)
        WebhookSignature.verify_header(decoded, sig_header, secret, tolerance)
        return _convert(json.loads(decoded), api_requestor)


class WebhookSignature:
    EXPECTED_SCHEME = "v1"

    @staticmethod
    def _compute_signature(payload: str, secret: str) -> str:
        return hmac.new(
            secret.encode("utf-8"), payload.encode("utf-8"), sha256
        ).hexdigest()

    @staticmethod
    def _get_timestamp_and_signatures(header: str, scheme: str) -> Tuple[int, List[str]]:
        items = [item.split("=", 2) for item in header.split(",")]
        timestamp = int([item[1] for item in items if item[0] == "t"][0])
        return timestamp, [item[1] for item in items if item[0] == scheme]

    @classmethod
    def verify_header(
        cls,
        payload: WebhookPayload,
        header: Optional[str],
        secret: Optional[str],
        tolerance: Optional[int] = None,
    ) -> bool:
        payload = _decode_payload(payload)
        if not header:
            raise SignatureVerificationError(
                "No Zoneless-Signature header value was provided.", header, payload
            )
        if secret is None or secret.strip() == "":
            raise SignatureVerificationError(
                "No webhook secret value was provided.", header, payload
            )
        try:
            timestamp, signatures = cls._get_timestamp_and_signatures(
                header, cls.EXPECTED_SCHEME
            )
        except Exception:
            raise SignatureVerificationError(
                "Unable to extract timestamp and signatures from header",
                header,
                payload,
            ) from None
        if not signatures:
            raise SignatureVerificationError(
                "No signatures found with expected scheme " + cls.EXPECTED_SCHEME,
                header,
                payload,
            )
        expected = cls._compute_signature("%d.%s" % (timestamp, payload), secret)
        if not any(hmac.compare_digest(expected, signature) for signature in signatures):
            raise SignatureVerificationError(
                "No signatures found matching the expected signature for payload",
                header,
                payload,
            )
        if tolerance and timestamp < time.time() - tolerance:
            raise SignatureVerificationError(
                "Timestamp outside the tolerance zone (%d)" % timestamp,
                header,
                payload,
            )
        return True
