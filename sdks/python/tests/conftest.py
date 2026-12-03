import json
from typing import Any, Dict, List, Optional

import pytest

from zoneless import HTTPClient, ZonelessClient


class FakeHTTPClient(HTTPClient):
    """Records each request and replies with the next queued response."""

    def __init__(self) -> None:
        self.requests: List[Dict[str, Any]] = []
        self._responses: List[tuple] = []

    def respond(self, body: Any, status: int = 200, headers: Optional[dict] = None):
        self._responses.append((json.dumps(body).encode(), status, headers or {}))

    def request(self, method, url, headers, body=None):
        self.requests.append(
            {
                "method": method,
                "url": url,
                "headers": dict(headers),
                "body": json.loads(body) if body else None,
            }
        )
        return self._responses.pop(0)


@pytest.fixture
def http() -> FakeHTTPClient:
    return FakeHTTPClient()


@pytest.fixture
def client(http: FakeHTTPClient) -> ZonelessClient:
    return ZonelessClient(
        "sk_z_test", base_url="https://api.example.com/", http_client=http
    )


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
