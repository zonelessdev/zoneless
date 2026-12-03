import inspect
import json
from pathlib import Path
from urllib.parse import unquote, urlsplit

import pytest

import zoneless

from .conftest import customer, page, resolve, service_methods

SPEC = json.loads(
    (Path(__file__).parents[3] / "libs/openapi/openapi.json").read_text()
)


@pytest.mark.parametrize("service, method", sorted(service_methods()))
def test_each_method_requests_an_operation_in_the_spec(client, http, service, method):
    function = getattr(resolve(client.v1, service), method)
    ids = [
        "{%s}" % name
        for name, parameter in inspect.signature(function).parameters.items()
        if parameter.kind is inspect.Parameter.POSITIONAL_ONLY
    ]
    http.respond({})

    function(*ids, {})

    request = http.requests[0]
    path = unquote(urlsplit(request["url"]).path)
    assert request["method"] in SPEC["paths"][path]


@pytest.mark.parametrize(
    "call, method, path",
    [
        (lambda v1: v1.balance.retrieve(), "get", "/v1/balance"),
        (
            lambda v1: v1.invoices.finalize_invoice("in_z_1"),
            "post",
            "/v1/invoices/in_z_1/finalize",
        ),
        (
            lambda v1: v1.invoices.void_invoice("in_z_1"),
            "post",
            "/v1/invoices/in_z_1/void",
        ),
        (
            lambda v1: v1.subscriptions.cancel("sub_z_1"),
            "delete",
            "/v1/subscriptions/sub_z_1",
        ),
        (
            lambda v1: v1.invoice_items.retrieve("ii_z_1"),
            "get",
            "/v1/invoiceitems/ii_z_1",
        ),
        (lambda v1: v1.topups.cancel("tu_z_1"), "post", "/v1/topups/tu_z_1/cancel"),
    ],
)
def test_methods_named_differently_from_their_path(client, http, call, method, path):
    http.respond({})

    call(client.v1)

    request = http.requests[0]
    assert (request["method"], request["url"]) == (
        method,
        "https://api.example.com" + path,
    )


def test_a_service_below_an_item_takes_the_ids_of_both(client, http):
    http.respond({"id": "person_z_1", "object": "person", "first_name": "Ana"})
    http.respond(page([{"id": "wal_z_1", "object": "wallet", "network": "solana"}]))

    person = client.v1.accounts.persons.retrieve("acct_z_1", "person_z_1")
    wallets = client.v1.accounts.external_accounts.list("acct_z_1", {"limit": 5})

    assert [(r["method"], r["url"]) for r in http.requests] == [
        ("get", "https://api.example.com/v1/accounts/acct_z_1/persons/person_z_1"),
        ("get", "https://api.example.com/v1/accounts/acct_z_1/external_accounts?limit=5"),
    ]
    assert isinstance(person, zoneless.Person)
    assert isinstance(wallets.data[0], zoneless.ExternalWallet)


def test_a_namespace_has_its_own_package_of_classes_and_params(client, http):
    from zoneless.checkout import Session, SessionService
    from zoneless.params.checkout import SessionCreateParams

    params: SessionCreateParams = {
        "mode": "payment",
        "line_items": [{"price": "price_z_1", "quantity": 2}],
    }
    http.respond({"id": "cs_z_1", "object": "checkout.session", "mode": "payment"})
    http.respond(page([{"id": "li_z_1", "object": "item", "quantity": 2}]))

    session = client.v1.checkout.sessions.create(params)
    items = client.v1.checkout.sessions.line_items.list(session.id)

    assert isinstance(client.v1.checkout.sessions, SessionService)
    assert isinstance(session, Session) and Session is zoneless.checkout.Session
    assert isinstance(items.data[0], zoneless.LineItem)
    assert [(r["method"], r["url"]) for r in http.requests] == [
        ("post", "https://api.example.com/v1/checkout/sessions"),
        ("get", "https://api.example.com/v1/checkout/sessions/cs_z_1/line_items"),
    ]


def test_an_unknown_service_is_an_attribute_error(client):
    with pytest.raises(AttributeError):
        client.v1.accounts.capabilities
    with pytest.raises(AttributeError):
        client.v1.checkout.nope


def test_event_types_are_sent_as_a_bracketed_array(client, http):
    http.respond(page([]))

    client.v1.events.list({"types": ["invoice.paid", "payout.paid"]})

    assert unquote(http.requests[0]["url"]).endswith(
        "/v1/events?types[]=invoice.paid&types[]=payout.paid"
    )


def test_objects_inside_a_response_get_their_own_resource_class(client, http):
    price = {"id": "price_z_1", "object": "price", "product": "prod_z_1"}
    item = {"id": "si_z_1", "object": "subscription_item", "price": price}
    subscription = {
        "id": "sub_z_1",
        "object": "subscription",
        "customer": "cus_z_1",
        "items": {"object": "list", "data": [item], "has_more": False},
        "automatic_tax": {"enabled": False, "liability": None},
    }
    http.respond(customer(subscriptions=page([subscription])))

    result = client.v1.customers.retrieve("cus_z_1", {"expand": ["subscriptions"]})

    found = result.subscriptions.data[0]
    assert isinstance(found, zoneless.Subscription)
    assert isinstance(found.automatic_tax, zoneless.Subscription.AutomaticTax)
    assert isinstance(found.items.data[0], zoneless.SubscriptionItem)
    assert isinstance(found.items.data[0].price, zoneless.Price)
    assert found.customer == "cus_z_1"


def test_an_event_carries_the_object_it_is_about(client, http):
    http.respond(
        {
            "id": "evt_z_1",
            "object": "event",
            "type": "payout.paid",
            "data": {"object": {"id": "po_z_1", "object": "payout", "amount": 1200}},
        }
    )

    event = client.v1.events.retrieve("evt_z_1")

    assert isinstance(event, zoneless.Event)
    assert isinstance(event.data.object, zoneless.Payout)
    assert event.data.object.amount == 1200
