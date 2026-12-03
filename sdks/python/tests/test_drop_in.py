"""Runs one piece of integration code, unchanged, against both SDKs."""

import json
from typing import Any, List

import stripe

import zoneless

from .conftest import FakeHTTPClient, customer, page

RESPONSES = [
    customer("cus_1"),
    customer("cus_1"),
    customer("cus_1", email="new@example.com"),
    page([customer("cus_1"), customer("cus_2")], has_more=True),
    page([customer("cus_3")]),
    {"id": "cus_1", "object": "customer", "deleted": True},
]


class FakeStripeHTTPClient(stripe.HTTPClient):
    name = "fake"

    def __init__(self) -> None:
        super().__init__()
        self.calls: List[str] = []
        self._responses = [json.dumps(body) for body in RESPONSES]

    def request(self, method, url, headers, post_data=None, *, _usage=None):
        self.calls.append("{0} {1}".format(method, url.split("/v1")[1]))
        return self._responses.pop(0), 200, {}


def integration(client: Any) -> List[Any]:
    """Code as it would be written against Stripe's SDK."""
    created = client.v1.customers.create({"email": "ana@example.com"})
    fetched = client.v1.customers.retrieve(created.id)
    updated = client.v1.customers.update(created.id, {"email": "new@example.com"})
    listed = client.v1.customers.list({"limit": 2})
    everyone = [each.id for each in listed.auto_paging_iter()]
    deleted = client.v1.customers.delete(created.id)
    return [
        created.email,
        fetched["email"],
        fetched.address.city,
        "email" in fetched,
        updated.email,
        len(listed.data),
        listed.has_more,
        everyone,
        deleted.deleted,
        type(created).__name__,
        type(fetched.address).__name__,
    ]


def test_the_same_code_gives_the_same_results_on_both_sdks():
    stripe_http = FakeStripeHTTPClient()
    zoneless_http = FakeHTTPClient()
    for body in RESPONSES:
        zoneless_http.respond(body)

    with_stripe = integration(stripe.StripeClient("sk_test", http_client=stripe_http))
    with_zoneless = integration(
        zoneless.ZonelessClient(
            "sk_z_test", base_url="https://api.example.com", http_client=zoneless_http
        )
    )

    assert with_zoneless == with_stripe
    assert [
        "{0} {1}".format(r["method"], r["url"].split("/v1")[1])
        for r in zoneless_http.requests
    ] == stripe_http.calls
