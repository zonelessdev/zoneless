"""Runs one piece of integration code, unchanged, against both SDKs."""

import asyncio
import inspect
import json
from typing import Any, List

import pytest
import stripe

import zoneless

from .conftest import FakeHTTPClient, customer, page

CUSTOMER_RESPONSES = [
    customer("cus_1"),
    customer("cus_1"),
    customer("cus_1", email="new@example.com"),
    page([customer("cus_1"), customer("cus_2")], has_more=True),
    page([customer("cus_3")]),
    {"id": "cus_1", "object": "customer", "deleted": True},
]

PRICE = {
    "id": "price_1",
    "object": "price",
    "product": "prod_1",
    "unit_amount": 1500,
    "recurring": {"interval": "month", "interval_count": 1},
}
SUBSCRIPTION = {
    "id": "sub_1",
    "object": "subscription",
    "status": "active",
    "latest_invoice": "in_1",
    "items": {
        "object": "list",
        "url": "/v1/subscription_items",
        "has_more": False,
        "data": [{"id": "si_1", "object": "subscription_item", "price": PRICE}],
    },
}
INVOICE = {"id": "in_1", "object": "invoice", "status": "open", "total": 1500}
BILLING_RESPONSES = [
    {"id": "prod_1", "object": "product", "name": "Pro"},
    PRICE,
    SUBSCRIPTION,
    INVOICE,
    {**INVOICE, "status": "paid"},
    {**SUBSCRIPTION, "status": "canceled"},
    {"object": "balance", "available": [{"amount": 1500, "currency": "usdc"}]},
    {
        "object": "list",
        "url": "/v1/events",
        "has_more": False,
        "data": [
            {
                "id": "evt_1",
                "object": "event",
                "type": "invoice.paid",
                "data": {"object": {**INVOICE, "status": "paid"}},
            }
        ],
    },
]

SESSION = {"id": "cs_1", "object": "checkout.session", "status": "open"}
CONNECT_RESPONSES = [
    {"id": "acct_1", "object": "account", "country": "PT"},
    {"object": "account_link", "url": "https://example.com/onboard"},
    {
        "object": "list",
        "url": "/v1/accounts/acct_1/persons",
        "has_more": False,
        "data": [{"id": "person_1", "object": "person", "first_name": "Ana"}],
    },
    {"object": "login_link", "url": "https://example.com/login"},
    SESSION,
    {
        "object": "list",
        "url": "/v1/checkout/sessions/cs_1/line_items",
        "has_more": False,
        "data": [{"id": "li_1", "object": "item", "quantity": 2}],
    },
    {**SESSION, "status": "expired"},
    {"id": "vs_1", "object": "identity.verification_session", "status": "canceled"},
]


class FakeStripeHTTPClient(stripe.HTTPClient):
    name = "fake"

    def __init__(self, responses: List[Any]) -> None:
        super().__init__()
        self.calls: List[str] = []
        self._responses = [json.dumps(body) for body in responses]

    def request(self, method, url, headers, post_data=None, *, _usage=None):
        self.calls.append("{0} {1}".format(method, url.split("/v1")[1]))
        return self._responses.pop(0), 200, {}

    async def request_async(self, method, url, headers, post_data=None):
        return self.request(method, url, headers, post_data)


def customers(client: Any) -> List[Any]:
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


async def customers_async(client: Any) -> List[Any]:
    created = await client.v1.customers.create_async({"email": "ana@example.com"})
    fetched = await client.v1.customers.retrieve_async(created.id)
    updated = await client.v1.customers.update_async(
        created.id, {"email": "new@example.com"}
    )
    listed = await client.v1.customers.list_async({"limit": 2})
    everyone = [each.id async for each in listed.auto_paging_iter()]
    deleted = await client.v1.customers.delete_async(created.id)
    return [
        created.email,
        fetched.address.city,
        updated.email,
        listed.has_more,
        everyone,
        deleted.deleted,
        type(created).__name__,
    ]


def billing(client: Any) -> List[Any]:
    product = client.v1.products.create({"name": "Pro"})
    price = client.v1.prices.create(
        {
            "product": product.id,
            "currency": "usdc",
            "unit_amount": 1500,
            "recurring": {"interval": "month"},
        }
    )
    subscription = client.v1.subscriptions.create(
        {"customer": "cus_1", "items": [{"price": price.id}]}
    )
    invoice = client.v1.invoices.finalize_invoice(subscription.latest_invoice)
    paid = client.v1.invoices.pay(invoice.id)
    canceled = client.v1.subscriptions.cancel(subscription.id)
    balance = client.v1.balance.retrieve()
    event = client.v1.events.list({"limit": 1}).data[0]
    item = subscription["items"].data[0]
    return [
        product.name,
        price.recurring.interval,
        item.price.unit_amount,
        invoice.status,
        paid.status,
        canceled.status,
        balance.available[0].amount,
        event.data.object.total,
        [
            type(each).__name__
            for each in (
                product,
                price,
                price.recurring,
                subscription,
                item,
                item.price,
                invoice,
                balance,
                balance.available[0],
                event,
                event.data,
                event.data.object,
            )
        ],
    ]


def connect_and_checkout(client: Any) -> List[Any]:
    account = client.v1.accounts.create({"country": "PT"})
    link = client.v1.account_links.create(
        {
            "account": account.id,
            "type": "account_onboarding",
            "refresh_url": "https://example.com/refresh",
            "return_url": "https://example.com/return",
        }
    )
    people = client.v1.accounts.persons.list(account.id)
    login = client.v1.accounts.login_links.create(account.id)
    session = client.v1.checkout.sessions.create(
        {
            "mode": "payment",
            "success_url": "https://example.com/thanks",
            "line_items": [{"price": "price_1", "quantity": 2}],
        }
    )
    items = client.v1.checkout.sessions.line_items.list(session.id, {"limit": 5})
    expired = client.v1.checkout.sessions.expire(session.id)
    canceled = client.v1.identity.verification_sessions.cancel("vs_1")
    return [
        link.url,
        people.data[0].first_name,
        login.url,
        items.data[0].quantity,
        expired.status,
        canceled.status,
        [
            type(each).__name__
            for each in (
                account,
                link,
                people.data[0],
                login,
                session,
                items.data[0],
                canceled,
                client.v1.accounts.persons,
                client.v1.checkout,
                client.v1.checkout.sessions,
                client.v1.checkout.sessions.line_items,
                client.v1.identity.verification_sessions,
            )
        ],
    ]


@pytest.mark.parametrize(
    "integration, responses",
    [
        (customers, CUSTOMER_RESPONSES),
        (customers_async, CUSTOMER_RESPONSES),
        (billing, BILLING_RESPONSES),
        (connect_and_checkout, CONNECT_RESPONSES),
    ],
)
def test_the_same_code_gives_the_same_results_on_both_sdks(integration, responses):
    """Each integration is code as it would be written against Stripe's SDK."""
    stripe_http = FakeStripeHTTPClient(responses)
    zoneless_http = FakeHTTPClient()
    for body in responses:
        zoneless_http.respond(body)

    def run(client: Any) -> List[Any]:
        result = integration(client)
        return asyncio.run(result) if inspect.iscoroutine(result) else result

    with_stripe = run(stripe.StripeClient("sk_test", http_client=stripe_http))
    with_zoneless = run(
        zoneless.ZonelessClient(
            "sk_z_test", base_url="https://api.example.com", http_client=zoneless_http
        )
    )

    assert with_zoneless == with_stripe
    assert [
        "{0} {1}".format(r["method"], r["url"].split("/v1")[1])
        for r in zoneless_http.requests
    ] == stripe_http.calls
