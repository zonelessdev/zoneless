import asyncio
import random
import ssl
import time
import urllib.error
import urllib.request
from functools import partial
from typing import Awaitable, Dict, Mapping, Optional, Tuple

from zoneless._error import APIConnectionError

Response = Tuple[bytes, int, Dict[str, str]]


class HTTPClient:
    """Sends one HTTP request. Subclass it to use a different HTTP library."""

    MAX_DELAY = 5
    INITIAL_DELAY = 0.5

    def request(
        self,
        method: str,
        url: str,
        headers: Mapping[str, str],
        body: Optional[bytes] = None,
    ) -> Response:
        """Returns the response body, status code and headers (lower-cased names)."""
        raise NotImplementedError

    def request_with_retries(
        self,
        method: str,
        url: str,
        headers: Mapping[str, str],
        body: Optional[bytes] = None,
        max_network_retries: Optional[int] = None,
    ) -> Response:
        """Sends the request again, after a pause, while it fails in a way that
        another attempt could fix, up to `max_network_retries` more times."""
        retries = 0
        while True:
            response = error = None
            try:
                response = self.request(method, url, headers, body)
            except APIConnectionError as connection_error:
                error = connection_error

            if retries < (max_network_retries or 0) and self._should_retry(
                response, error
            ):
                retries += 1
                time.sleep(self._sleep_time_seconds(retries))
            elif response is not None:
                return response
            else:
                assert error is not None
                raise error

    async def request_async(
        self,
        method: str,
        url: str,
        headers: Mapping[str, str],
        body: Optional[bytes] = None,
    ) -> Response:
        """Sends the request without blocking the event loop, by running
        `request` on another thread. Override it to use an asynchronous HTTP
        library instead."""
        return await asyncio.get_running_loop().run_in_executor(
            None, partial(self.request, method, url, headers, body)
        )

    async def request_with_retries_async(
        self,
        method: str,
        url: str,
        headers: Mapping[str, str],
        body: Optional[bytes] = None,
        max_network_retries: Optional[int] = None,
    ) -> Response:
        retries = 0
        while True:
            response = error = None
            try:
                response = await self.request_async(method, url, headers, body)
            except APIConnectionError as connection_error:
                error = connection_error

            if retries < (max_network_retries or 0) and self._should_retry(
                response, error
            ):
                retries += 1
                await self.sleep_async(self._sleep_time_seconds(retries))
            elif response is not None:
                return response
            else:
                assert error is not None
                raise error

    def sleep_async(self, secs: float) -> Awaitable[None]:
        return asyncio.sleep(secs)

    @staticmethod
    def _should_retry(
        response: Optional[Response], error: Optional[APIConnectionError]
    ) -> bool:
        if response is None:
            return bool(error and error.should_retry)
        # A conflict is another request with the same idempotency key still
        # running. The rest are errors on the server's side.
        _, status, _ = response
        return status == 409 or status >= 500

    def _sleep_time_seconds(self, retries: int) -> float:
        """Doubles with each retry, up to `MAX_DELAY`, less a random part."""
        delay = min(self.INITIAL_DELAY * (2 ** (retries - 1)), self.MAX_DELAY)
        return max(self.INITIAL_DELAY, self._add_jitter_time(delay))

    @staticmethod
    def _add_jitter_time(sleep_seconds: float) -> float:
        return sleep_seconds * 0.5 * (1 + random.uniform(0, 1))


class UrllibClient(HTTPClient):
    def __init__(self, timeout: float = 80):
        self._timeout = timeout

    def request(self, method, url, headers, body=None):
        request = urllib.request.Request(
            url, data=body, headers=dict(headers), method=method.upper()
        )
        try:
            with urllib.request.urlopen(request, timeout=self._timeout) as response:
                return response.read(), response.status, _lower(response.headers)
        except urllib.error.HTTPError as error:
            return error.read(), error.code, _lower(error.headers)
        except (urllib.error.URLError, OSError) as error:
            # A certificate that is refused once will be refused again.
            reason = getattr(error, "reason", error)
            raise APIConnectionError(
                "Could not connect to the Zoneless API: {0}".format(error),
                should_retry=not isinstance(reason, ssl.SSLError),
            ) from error


def _lower(headers) -> Dict[str, str]:
    return {name.lower(): value for name, value in headers.items()}
