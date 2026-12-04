import asyncio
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


@pytest.mark.parametrize("is_async", [False, True])
def test_there_is_one_method_for_each_operation_in_the_spec(client, http, is_async):
    for service, method in service_methods():
        if method.endswith("_async") != is_async:
            continue
        function = getattr(resolve(client.v1, service), method)
        ids = [
            "{%s}" % name
            for name, parameter in inspect.signature(function).parameters.items()
            if parameter.kind is inspect.Parameter.POSITIONAL_ONLY
        ]
        http.respond({})
        result = function(*ids, {})
        if is_async:
            asyncio.run(result)

    requested = [
        (request["method"], unquote(urlsplit(request["url"]).path))
        for request in http.requests
    ]
    # A path Stripe also serves an endpoint at has no method of its own.
    assert sorted(requested) == sorted(
        (method, path)
        for path, operations in SPEC["paths"].items()
        for method, operation in operations.items()
        if "x-zoneless-alternative-to" not in operation
    )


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


def test_the_current_account_has_stripes_method_name(client, http):
    http.respond({"id": "acct_z_1", "object": "account"})

    account = client.v1.accounts.retrieve_current()

    assert http.requests[0]["url"] == "https://api.example.com/v1/accounts/me"
    assert isinstance(account, zoneless.Account)


def test_a_batch_of_payouts_is_built_then_broadcast(client, http):
    http.respond(
        {
            "object": "payout_batch_build",
            "unsigned_transaction": "AQAB",
            "blockhash": "9xQe",
            "last_valid_block_height": 311,
            "payouts": [
                {"id": "po_z_1", "object": "payout", "status": "pending"},
                {"id": "po_z_2", "object": "payout", "status": "pending"},
            ],
        }
    )
    http.respond(
        {
            "object": "payout_batch_broadcast",
            "signature": "5VER",
            "status": "paid",
            "payouts": [{"id": "po_z_1", "object": "payout", "status": "paid"}],
        }
    )

    built = client.v1.payouts.build({"payouts": ["po_z_1", "po_z_2"]})
    sent = client.v1.payouts.broadcast(
        {
            "signed_transaction": "AQAC",
            "payouts": [payout.id for payout in built.payouts],
            "blockhash": built.blockhash,
            "last_valid_block_height": built.last_valid_block_height,
        }
    )

    assert [(r["method"], r["url"]) for r in http.requests] == [
        ("post", "https://api.example.com/v1/payouts/build"),
        ("post", "https://api.example.com/v1/payouts/broadcast"),
    ]
    assert http.requests[1]["body"]["payouts"] == ["po_z_1", "po_z_2"]
    assert isinstance(built, zoneless.PayoutBatchBuildResponse)
    assert isinstance(sent, zoneless.PayoutBatchBroadcastResponse)
    assert isinstance(sent.payouts[0], zoneless.Payout)


def test_the_other_zoneless_endpoints(client, http):
    http.respond({"object": "billing.run", "processed": 3, "succeeded": 3})
    http.respond(
        {
            "object": "billing.monitor_status",
            "running": True,
            "enabled": True,
            "poll_interval_ms": 60000,
        }
    )
    http.respond({"object": "check_deposits_result", "processed": 1, "topups": []})

    run = client.v1.billing.run_for_platform({"batch_size": 50})
    status = client.v1.billing.monitor_status()
    deposits = client.v1.topups.check_deposits()

    assert [(r["method"], r["url"]) for r in http.requests] == [
        ("post", "https://api.example.com/v1/billing/run_for_platform"),
        ("get", "https://api.example.com/v1/billing/monitor/status"),
        ("post", "https://api.example.com/v1/topups/check-deposits"),
    ]
    assert isinstance(run, zoneless.BillingRun) and run.succeeded == 3
    assert isinstance(status, zoneless.BillingMonitorStatus) and status.running
    assert isinstance(deposits, zoneless.CheckDepositsResponse)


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
