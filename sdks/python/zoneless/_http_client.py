import urllib.error
import urllib.request
from typing import Dict, Mapping, Optional, Tuple

from zoneless._error import APIConnectionError


class HTTPClient:
    """Sends one HTTP request. Subclass it to use a different HTTP library."""

    def request(
        self,
        method: str,
        url: str,
        headers: Mapping[str, str],
        body: Optional[bytes] = None,
    ) -> Tuple[bytes, int, Dict[str, str]]:
        """Returns the response body, status code and headers (lower-cased names)."""
        raise NotImplementedError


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
            raise APIConnectionError(
                "Could not connect to the Zoneless API: {0}".format(error),
                should_retry=True,
            ) from error


def _lower(headers) -> Dict[str, str]:
    return {name.lower(): value for name, value in headers.items()}
