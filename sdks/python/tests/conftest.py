import inspect
import json
from functools import reduce
from importlib import import_module
from typing import Any, Dict, Iterator, List, Optional, Tuple

import pytest

from zoneless import HTTPClient, ZonelessClient
from zoneless._v1_services import _subservices


class FakeHTTPClient(HTTPClient):
    """Records each request and replies with the next queued response."""

    def __init__(self) -> None:
        self.requests: List[Dict[str, Any]] = []
        self._responses: List[Any] = []

    def respond(self, body: Any, status: int = 200, headers: Optional[dict] = None):
        self._responses.append((json.dumps(body).encode(), status, headers or {}))

    def fail(self, error: Exception):
        """Queues an error to raise in place of a response."""
        self._responses.append(error)

    def request(self, method, url, headers, body=None):
        self.requests.append(
            {
                "method": method,
                "url": url,
                "headers": dict(headers),
                "body": json.loads(body) if body else None,
            }
        )
        response = self._responses.pop(0)
        if isinstance(response, Exception):
            raise response
        return response


_V1 = ZonelessClient("sk_z_test", base_url="https://api.example.com").v1


@pytest.fixture
def http() -> FakeHTTPClient:
    return FakeHTTPClient()


@pytest.fixture
def client(http: FakeHTTPClient) -> ZonelessClient:
    return ZonelessClient(
        "sk_z_test", base_url="https://api.example.com/", http_client=http
    )


def services(subservices: dict = _subservices, prefix: str = "") -> Iterator[str]:
    """Every generated service, as its path below `client.v1`."""
    for attribute, (module, _) in subservices.items():
        yield prefix + attribute
        children = getattr(import_module(module), "_subservices", {})
        yield from services(children, prefix + attribute + ".")


def service_methods() -> Iterator[Tuple[str, str]]:
    """Every generated method, as its service's path and its own name."""
    for service in services():
        klass = type(resolve(_V1, service))
        for method, member in inspect.getmembers(klass):
            if not inspect.isfunction(member) or method.startswith("_"):
                continue
            # A method the class inherits is a helper written by hand.
            if member.__qualname__.startswith(klass.__name__ + "."):
                yield service, method


def resolve(root: Any, path: str) -> Any:
    """`resolve(client.v1, "checkout.sessions")` is `client.v1.checkout.sessions`."""
    return reduce(getattr, path.split("."), root)


def customer(id: str = "cus_z_1", **fields: Any) -> Dict[str, Any]:
    return {
        "id": id,
        "object": "customer",
        "email": "ana@example.com",
        "address": {"city": "Lisbon", "country": "PT"},
        "invoice_settings": {"custom_fields": [{"name": "PO", "value": "42"}]},
        "metadata": {"plan": "pro"},
        **fields,
    }


def page(items: List[dict], has_more: bool = False) -> Dict[str, Any]:
    return {
        "object": "list",
        "url": "/v1/customers",
        "has_more": has_more,
        "data": items,
    }
