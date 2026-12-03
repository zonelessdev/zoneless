import json
import uuid
from typing import Any, Dict, List, Mapping, Optional, Tuple

from zoneless import _error as error
from zoneless._encode import encode_query
from zoneless._http_client import HTTPClient
from zoneless._request_options import RequestOptions
from zoneless._version import VERSION
from zoneless._zoneless_object import ZonelessObject, _convert

_ERRORS_BY_TYPE = {
    "invalid_request_error": error.InvalidRequestError,
    "validation_error": error.InvalidRequestError,
    "idempotency_error": error.IdempotencyError,
}
_ERRORS_BY_STATUS = {
    401: error.AuthenticationError,
    403: error.PermissionError,
    429: error.RateLimitError,
}


class APIRequestor:
    """Builds requests, sends them, and turns responses into objects or errors."""

    def __init__(
        self,
        api_key: str,
        base_url: str,
        http_client: HTTPClient,
        zoneless_account: Optional[str] = None,
        max_network_retries: Optional[int] = None,
    ):
        self._api_key = api_key
        self._base_url = base_url.rstrip("/")
        self._http_client = http_client
        self._zoneless_account = zoneless_account
        self._max_network_retries = max_network_retries

    def request(
        self,
        method: str,
        path: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
        bracket_arrays: Optional[List[str]] = None,
    ) -> Any:
        params, arguments = self._prepare(method, path, params, options, bracket_arrays)
        response = self._http_client.request_with_retries(*arguments)
        return self._interpret(response, method, params)

    async def request_async(
        self,
        method: str,
        path: str,
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
        bracket_arrays: Optional[List[str]] = None,
    ) -> Any:
        params, arguments = self._prepare(method, path, params, options, bracket_arrays)
        response = await self._http_client.request_with_retries_async(*arguments)
        return self._interpret(response, method, params)

    def _prepare(
        self,
        method: str,
        path: str,
        params: Optional[Mapping[str, Any]],
        options: Optional[RequestOptions],
        bracket_arrays: Optional[List[str]],
    ) -> Tuple[Dict[str, Any], tuple]:
        """The parameters that are set, and the HTTP client's arguments."""
        options = options or {}
        params = {key: value for key, value in (params or {}).items() if value is not None}
        url = self._base_url + path
        body = None
        if method == "get":
            query = encode_query(params, bracket_arrays or [])
            url = url + ("?" + query if query else "")
        elif params:
            body = json.dumps(params).encode("utf-8")

        # The headers are built once, so every attempt sends the same
        # idempotency key and a request that did get through is not repeated.
        retries = options.get("max_network_retries")
        return params, (
            method,
            url,
            self._headers(method, options),
            body,
            self._max_network_retries if retries is None else retries,
        )

    def _interpret(self, response: tuple, method: str, params: Dict[str, Any]) -> Any:
        """The object a response describes, or the error it reports."""
        content, status, headers = response
        decoded = self._decode(content, status, headers)
        if not 200 <= status < 300:
            raise self._error(decoded, content, status, headers)

        result = _convert(decoded, self)
        if method == "get" and isinstance(result, ZonelessObject):
            result._retrieve_params = dict(params)
        return result

    def _headers(self, method: str, options: RequestOptions) -> dict:
        headers = {
            "x-api-key": options.get("api_key") or self._api_key,
            "Content-Type": "application/json",
            "User-Agent": "Zoneless/v1 PythonBindings/{0}".format(VERSION),
        }
        account = (
            options.get("zoneless_account")
            or options.get("stripe_account")
            or self._zoneless_account
        )
        if account:
            headers["Zoneless-Account"] = account
        if method == "post":
            headers["Idempotency-Key"] = options.get("idempotency_key") or str(
                uuid.uuid4()
            )
        headers.update(options.get("headers") or {})
        return headers

    @staticmethod
    def _decode(content: bytes, status: int, headers: Mapping[str, str]) -> Any:
        try:
            return json.loads(content.decode("utf-8"))
        except (UnicodeDecodeError, ValueError):
            raise error.APIError(
                "Invalid response body from API: {0!r} (HTTP response code "
                "was {1})".format(content[:200], status),
                http_body=content,
                http_status=status,
                headers=dict(headers),
            ) from None

    @staticmethod
    def _error(
        decoded: Any, content: bytes, status: int, headers: Mapping[str, str]
    ) -> error.ZonelessError:
        details = decoded.get("error") if isinstance(decoded, dict) else None
        details = details if isinstance(details, dict) else {}
        klass = (
            _ERRORS_BY_STATUS.get(status)
            or _ERRORS_BY_TYPE.get(details.get("type"))
            or (error.InvalidRequestError if status in (400, 404) else error.APIError)
        )
        common = dict(
            http_body=content,
            http_status=status,
            json_body=decoded,
            headers=dict(headers),
            code=details.get("code"),
        )
        if issubclass(klass, error.ZonelessErrorWithParamCode):
            return klass(details.get("message"), details.get("param"), **common)
        return klass(details.get("message"), **common)
