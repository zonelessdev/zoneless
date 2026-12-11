"""Requests are sent again only when asked to be, as in Stripe's SDK."""

import json
import ssl
import urllib.error
from typing import Any, Callable, Dict, List, Tuple
from unittest import mock

import pytest
import stripe

import zoneless
from zoneless import ZonelessClient
from zoneless._http_client import UrllibClient

from .conftest import FakeHTTPClient, customer

SERVER_ERROR = ({"error": {"message": "Something went wrong"}}, 500)
CONFLICT = ({"error": {"message": "Request is currently processing"}}, 409)
RATE_LIMITED = ({"error": {"message": "Too many requests"}}, 429)
INVALID = ({"error": {"message": "Email is invalid", "type": "invalid_request_error"}}, 400)
OK = (customer(), 200)
DISCONNECTED = "disconnected"

# What the API does on each attempt, the client's and the request's settings,
# then the attempts made and how the call ends.
SCENARIOS: List[Tuple[List[Any], Dict[str, Any], Dict[str, Any], int, str]] = [
    ([SERVER_ERROR, OK], {}, {}, 1, "APIError"),
    ([DISCONNECTED, OK], {}, {}, 1, "APIConnectionError"),
    ([SERVER_ERROR, SERVER_ERROR, OK], {"max_network_retries": 2}, {}, 3, "Customer"),
    ([DISCONNECTED, OK], {"max_network_retries": 2}, {}, 2, "Customer"),
    ([CONFLICT, OK], {"max_network_retries": 2}, {}, 2, "Customer"),
    ([SERVER_ERROR] * 3, {"max_network_retries": 2}, {}, 3, "APIError"),
    ([DISCONNECTED] * 3, {"max_network_retries": 2}, {}, 3, "APIConnectionError"),
    ([RATE_LIMITED, OK], {"max_network_retries": 2}, {}, 1, "RateLimitError"),
    ([INVALID, OK], {"max_network_retries": 2}, {}, 1, "InvalidRequestError"),
    ([SERVER_ERROR, OK], {}, {"max_network_retries": 1}, 2, "Customer"),
    ([SERVER_ERROR, OK], {"max_network_retries": 2}, {"max_network_retries": 0}, 1, "APIError"),
]


class FakeStripeHTTPClient(stripe.HTTPClient):
    name = "fake"

    def __init__(self, outcomes: List[Any]) -> None:
        super().__init__()
        self.requests: List[Dict[str, Any]] = []
        self._outcomes = list(outcomes)

    def request(self, method, url, headers, post_data=None, *, _usage=None):
        self.requests.append({"headers": dict(headers)})
        outcome = self._outcomes.pop(0)
        if outcome == DISCONNECTED:
            raise stripe.APIConnectionError("Disconnected", should_retry=True)
        body, status = outcome
        return json.dumps(body), status, {}


def with_zoneless(outcomes: List[Any], settings: Dict[str, Any]):
    http = FakeHTTPClient()
    for outcome in outcomes:
        if outcome == DISCONNECTED:
            http.fail(zoneless.APIConnectionError("Disconnected", should_retry=True))
        else:
            http.respond(*outcome)
    client = ZonelessClient(
        "sk_z_test", base_url="https://api.example.com", http_client=http, **settings
    )
    return client, http


def with_stripe(outcomes: List[Any], settings: Dict[str, Any]):
    http = FakeStripeHTTPClient(outcomes)
    return stripe.StripeClient("sk_test", http_client=http, **settings), http


def attempt(client: Any, options: Dict[str, Any]) -> str:
    """Creates a customer and names the class of the result, or of the error."""
    try:
        return type(client.v1.customers.create({"email": "ana@example.com"}, options)).__name__
    except Exception as error:
        return type(error).__name__


@pytest.fixture
def sleeps():
    with mock.patch("time.sleep") as sleep:
        yield sleep


@pytest.mark.parametrize("outcomes, settings, options, attempts, result", SCENARIOS)
@pytest.mark.parametrize("build", [with_zoneless, with_stripe])
def test_retries_match_stripes_sdk(
    sleeps, build: Callable, outcomes, settings, options, attempts, result
):
    client, http = build(outcomes, settings)

    assert attempt(client, options) == result
    assert len(http.requests) == attempts
    assert sleeps.call_count == attempts - 1


def test_every_attempt_sends_the_same_idempotency_key(sleeps):
    client, http = with_zoneless(
        [SERVER_ERROR, DISCONNECTED, OK], {"max_network_retries": 2}
    )

    client.v1.customers.create({"email": "ana@example.com"})

    keys = {request["headers"]["Idempotency-Key"] for request in http.requests}
    assert len(http.requests) == 3 and len(keys) == 1


def test_the_pause_doubles_with_each_retry_up_to_a_limit(sleeps):
    client, http = with_zoneless([SERVER_ERROR] * 7, {"max_network_retries": 6})

    attempt(client, {})

    pauses = [call.args[0] for call in sleeps.call_args_list]
    assert pauses[0] == 0.5
    for pause, most in zip(pauses, [0.5, 1, 2, 4, 5, 5]):
        assert max(0.5, most / 2) <= pause <= most


@pytest.mark.parametrize(
    "failure, should_retry",
    [
        (urllib.error.URLError(ConnectionRefusedError()), True),
        (TimeoutError(), True),
        (urllib.error.URLError(ssl.SSLCertVerificationError()), False),
    ],
)
def test_the_default_http_client_says_which_failures_are_worth_retrying(
    failure, should_retry
):
    with mock.patch("urllib.request.urlopen", side_effect=failure):
        with pytest.raises(zoneless.APIConnectionError) as raised:
            UrllibClient().request("get", "https://api.example.com/v1/balance", {})

    assert raised.value.should_retry is should_retry


def test_a_connection_error_that_cannot_be_retried_is_raised_at_once(sleeps):
    http = FakeHTTPClient()
    http.fail(zoneless.APIConnectionError("Certificate rejected", should_retry=False))
    client = ZonelessClient(
        "sk_z_test",
        base_url="https://api.example.com",
        http_client=http,
        max_network_retries=3,
    )

    with pytest.raises(zoneless.APIConnectionError):
        client.v1.customers.list()

    assert len(http.requests) == 1
