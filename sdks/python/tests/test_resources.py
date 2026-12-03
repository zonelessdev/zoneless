import inspect
import json
from pathlib import Path
from urllib.parse import unquote, urlsplit

import pytest

import zoneless

from .conftest import customer, page, service_methods

SPEC = json.loads(
    (Path(__file__).parents[3] / "libs/openapi/openapi.json").read_text()
)


@pytest.mark.parametrize("service, method", sorted(service_methods()))
def test_each_method_requests_an_operation_in_the_spec(client, http, service, method):
    function = getattr(getattr(client.v1, service), method)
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
