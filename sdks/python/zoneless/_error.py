from typing import Any, Dict, Optional, Union


class ZonelessError(Exception):
    """Base class for every error the SDK raises."""

    def __init__(
        self,
        message: Optional[str] = None,
        http_body: Optional[Union[bytes, str]] = None,
        http_status: Optional[int] = None,
        json_body: Optional[object] = None,
        headers: Optional[Dict[str, str]] = None,
        code: Optional[str] = None,
    ):
        super().__init__(message)
        if isinstance(http_body, bytes):
            http_body = http_body.decode("utf-8", errors="replace")
        self._message = message
        self.http_body = http_body
        self.http_status = http_status
        self.json_body = json_body
        self.headers = headers or {}
        self.code = code
        self.request_id = self.headers.get("request-id") or self.headers.get(
            "x-request-id"
        )
        self.error: Optional[Dict[str, Any]] = (
            json_body.get("error")
            if isinstance(json_body, dict)
            and isinstance(json_body.get("error"), dict)
            else None
        )

    @property
    def user_message(self) -> Optional[str]:
        return self._message

    def __str__(self) -> str:
        message = self._message or "<empty message>"
        if self.request_id is not None:
            return "Request {0}: {1}".format(self.request_id, message)
        return message


class APIError(ZonelessError):
    pass


class APIConnectionError(ZonelessError):
    def __init__(self, message: Optional[str] = None, should_retry: bool = False, **kwargs: Any):
        super().__init__(message, **kwargs)
        self.should_retry = should_retry


class ZonelessErrorWithParamCode(ZonelessError):
    def __init__(self, message: Optional[str] = None, param: Optional[str] = None, **kwargs: Any):
        super().__init__(message, **kwargs)
        self.param = param


class CardError(ZonelessErrorWithParamCode):
    """Never raised: Zoneless has no cards. Kept so `except CardError` still imports."""


class IdempotencyError(ZonelessError):
    pass


class InvalidRequestError(ZonelessErrorWithParamCode):
    pass


class AuthenticationError(ZonelessError):
    pass


class PermissionError(ZonelessError):
    pass


class RateLimitError(ZonelessError):
    pass


class SignatureVerificationError(ZonelessError):
    def __init__(self, message: str, sig_header: Optional[str], http_body: Optional[str] = None):
        super().__init__(message, http_body)
        self.sig_header = sig_header
