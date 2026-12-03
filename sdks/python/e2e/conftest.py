"""Fixtures for the tests that call a running API.

`npx nx e2e api-e2e` starts the API, creates a platform and runs these tests
with its key. They are not part of `npx nx run python-sdk:check`.
"""

import json
import os
import threading
import time
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import Any, Dict, Iterator, List, Optional, Tuple

import pytest

from zoneless import ZonelessClient

API_URL = os.environ["ZONELESS_API_URL"]
API_KEY = os.environ["ZONELESS_API_KEY"]
WALLET_ADDRESS = os.environ["ZONELESS_E2E_WALLET_ADDRESS"]


@pytest.fixture(scope="session")
def client() -> ZonelessClient:
    return ZonelessClient(API_KEY, base_url=API_URL)


def run_test_helper(path: str, body: Optional[Dict[str, Any]] = None) -> Any:
    """Calls a test helper, which stands in for the customer or the chain."""
    request = urllib.request.Request(
        "{0}/v1/test_helpers/{1}".format(API_URL, path),
        data=json.dumps(body or {}).encode(),
        headers={"x-api-key": API_KEY, "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(request) as response:
        return json.loads(response.read())


class WebhookListener:
    """Local HTTP server that records the webhooks the API delivers to it."""

    def __init__(self) -> None:
        received: List[Tuple[bytes, str]] = []

        class Handler(BaseHTTPRequestHandler):
            def do_POST(self) -> None:
                length = int(self.headers["Content-Length"])
                received.append(
                    (self.rfile.read(length), self.headers["Zoneless-Signature"])
                )
                self.send_response(200)
                self.end_headers()

            def log_message(self, *args: Any) -> None:
                pass

        self.received = received
        self._server = HTTPServer(("localhost", 0), Handler)
        self.url = "http://localhost:{0}/webhooks".format(self._server.server_port)
        threading.Thread(target=self._server.serve_forever, daemon=True).start()

    def wait_for_delivery(self, timeout: float = 5) -> Tuple[bytes, str]:
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            if self.received:
                return self.received[0]
            time.sleep(0.05)
        raise AssertionError("No webhook within {0} seconds".format(timeout))

    def stop(self) -> None:
        self._server.shutdown()


@pytest.fixture
def listener() -> Iterator[WebhookListener]:
    listener = WebhookListener()
    yield listener
    listener.stop()
