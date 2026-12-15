"""Calls a running API through the SDK, to check what a fake HTTP layer cannot:
that the API accepts the requests the SDK sends, and that the SDK reads what
the API really returns."""

import asyncio
import uuid

import pytest

import zoneless
from zoneless import ZonelessClient

from .conftest import API_URL, WALLET_ADDRESS, run_test_helper

UNIT_AMOUNT = 2500
QUANTITY = 2
TOTAL = UNIT_AMOUNT * QUANTITY
FUNDING = 10000
TRANSFER = 3000


def available(client: ZonelessClient, **options: str) -> int:
    balance = client.v1.balance.retrieve(options=options)
    return next(entry.amount for entry in balance.available if entry.currency == "usdc")


def test_customers_are_created_read_updated_listed_and_deleted(client):
    run = uuid.uuid4().hex[:8]
    emails = ["{0}.{1}@example.com".format(name, run) for name in ("ines", "jorge")]
    created = [
        client.v1.customers.create(
            {"email": email, "name": "Customer", "metadata": {"plan": "pro"}}
        )
        for email in emails
    ]
    first = created[0]

    fetched = client.v1.customers.retrieve(first.id)
    updated = client.v1.customers.update(
        first.id, {"name": "Ines Duarte", "address": {"city": "Porto", "country": "PT"}}
    )
    by_email = client.v1.customers.list({"email": emails[1]})
    since = client.v1.customers.list({"created": {"gte": first.created}, "limit": 100})
    later = client.v1.customers.list(
        {"created": {"gte": first.created + 60, "lte": first.created + 120}}
    )
    deleted = client.v1.customers.delete(first.id)

    assert isinstance(fetched, zoneless.Customer)
    assert (fetched.id, fetched.email) == (first.id, emails[0])
    assert fetched.metadata["plan"] == "pro"
    assert updated.name == "Ines Duarte"
    assert isinstance(updated.address, zoneless.Customer.Address)
    assert updated.address.city == "Porto"
    assert [each.id for each in by_email.data] == [created[1].id]
    assert {each.id for each in created} <= {each.id for each in since.data}
    assert later.data == []
    assert deleted.id == first.id and deleted.deleted is True


def test_auto_paging_reaches_every_customer(client):
    created = [
        client.v1.customers.create({"email": "page{0}@example.com".format(index)})
        for index in range(3)
    ]

    paged = [
        each.id for each in client.v1.customers.list({"limit": 1}).auto_paging_iter()
    ]

    assert {each.id for each in created} <= set(paged)
    assert len(paged) == len(set(paged))


def test_async_methods_reach_the_api_together(client):
    async def create_then_page():
        created = await asyncio.gather(
            *(
                client.v1.customers.create_async(
                    {"email": "async{0}@example.com".format(index)}
                )
                for index in range(5)
            )
        )
        first = await client.v1.customers.list_async({"limit": 2})
        return created, [each.id async for each in first.auto_paging_iter()]

    created, paged = asyncio.run(create_then_page())

    assert all(isinstance(each, zoneless.Customer) for each in created)
    assert {each.id for each in created} <= set(paged)
    assert len(paged) == len(set(paged))


def test_api_errors_raise_the_sdks_error_classes(client):
    with pytest.raises(zoneless.InvalidRequestError) as missing:
        client.v1.customers.retrieve("cus_z_missing")
    with pytest.raises(zoneless.InvalidRequestError) as invalid:
        client.v1.customers.create({"email": "not an email"})
    with pytest.raises(zoneless.AuthenticationError) as unauthorized:
        ZonelessClient("sk_z_wrong", base_url=API_URL).v1.customers.list()

    assert missing.value.http_status == 404
    assert invalid.value.http_status == 400
    assert unauthorized.value.http_status == 401
    assert missing.value.error["message"] == missing.value.user_message


def test_an_idempotency_key_replays_the_first_response(client):
    options = {"idempotency_key": str(uuid.uuid4())}

    first = client.v1.customers.create({"email": "once@example.com"}, options)
    second = client.v1.customers.create({"email": "once@example.com"}, options)

    assert second.id == first.id


def test_a_checkout_payment_reaches_the_balance(client):
    before = available(client)
    customer = client.v1.customers.create({"email": "ada.fenwick@example.com"})
    product = client.v1.products.create({"name": "Field Notebook"})
    price = client.v1.prices.create(
        {"product": product.id, "unit_amount": UNIT_AMOUNT, "currency": "usdc"}
    )
    session = client.v1.checkout.sessions.create(
        {
            "mode": "payment",
            "customer": customer.id,
            "line_items": [{"price": price.id, "quantity": QUANTITY}],
            "success_url": "https://example.com/thanks",
        }
    )
    items = client.v1.checkout.sessions.line_items.list(session.id)

    run_test_helper("checkout/sessions/{0}/complete".format(session.id))
    completed = client.v1.checkout.sessions.retrieve(session.id)
    intent = client.v1.payment_intents.retrieve(completed.payment_intent)
    charge = client.v1.charges.retrieve(intent.latest_charge)
    events = client.v1.events.list(
        {"types": ["checkout.session.completed", "charge.succeeded"], "limit": 2}
    )
    transactions = client.v1.balance_transactions.list({"limit": 100})

    assert isinstance(session, zoneless.checkout.Session)
    assert (session.status, session.amount_total) == ("open", TOTAL)
    assert isinstance(items.data[0], zoneless.LineItem)
    assert (items.data[0].quantity, items.data[0].amount_total) == (QUANTITY, TOTAL)
    assert (completed.status, completed.payment_status) == ("complete", "paid")
    assert isinstance(intent, zoneless.PaymentIntent)
    assert (intent.status, intent.amount_received) == ("succeeded", TOTAL)
    assert isinstance(charge, zoneless.Charge)
    assert (charge.paid, charge.payment_intent) == (True, intent.id)
    assert {event.type for event in events.data} == {
        "checkout.session.completed",
        "charge.succeeded",
    }
    assert {type(event.data.object) for event in events.data} == {
        zoneless.checkout.Session,
        zoneless.Charge,
    }
    assert available(client) - before == TOTAL
    assert all(
        isinstance(each, zoneless.BalanceTransaction) for each in transactions.data
    )


def test_a_payment_is_refunded_in_one_call(client):
    session = client.v1.checkout.sessions.create(
        {
            "mode": "payment",
            "line_items": [
                {
                    "price_data": {
                        "currency": "usdc",
                        "unit_amount": UNIT_AMOUNT,
                        "product_data": {"name": "Trail Map"},
                    },
                    "quantity": 2,
                }
            ],
            "customer_email": "ada.fenwick@example.com",
            "success_url": "https://example.com/thanks",
        }
    )
    run_test_helper("checkout/sessions/{0}/complete".format(session.id))
    intent = client.v1.checkout.sessions.retrieve(session.id).payment_intent
    before = available(client)

    refund = client.v1.refunds.create({"payment_intent": intent, "amount": UNIT_AMOUNT})
    canceled = client.v1.refunds.create({"payment_intent": intent})
    sent = client.v1.refunds.process_batch("not used", {"refunds": [refund.id]})
    client.v1.refunds.cancel(canceled.id)
    refunded = client.v1.refunds.retrieve(refund.id, {"expand": ["charge"]})
    listed = client.v1.refunds.list({"payment_intent": intent})

    assert isinstance(refund, zoneless.Refund)
    assert (refund.status, refund.amount) == ("requires_action", UNIT_AMOUNT)
    assert (sent.status, sent.signed_transaction) == ("succeeded", "sim_tx")
    assert (refunded.status, refunded.charge.amount_refunded) == (
        "succeeded",
        UNIT_AMOUNT,
    )
    assert [(each.id, each.status) for each in listed.data] == [
        (canceled.id, "canceled"),
        (refund.id, "succeeded"),
    ]
    assert before - available(client) == UNIT_AMOUNT


_payable = {}


def payable_account(client: ZonelessClient):
    """A connected account that has finished onboarding, with the person and
    the wallet it was given. The tests that pay one share it."""
    if _payable:
        return _payable["account"], _payable["person"], _payable["wallet"]
    account = client.v1.accounts.create(
        {"type": "express", "email": "tomas.reyes@example.com", "country": "US"}
    )
    person = client.v1.accounts.persons.list(account.id).data[0]
    client.v1.accounts.persons.update(
        account.id,
        person.id,
        {
            "first_name": "Tomas",
            "last_name": "Reyes",
            "dob": {"day": 9, "month": 6, "year": 1988},
            "address": {
                "line1": "418 Alder Street",
                "city": "Portland",
                "state": "OR",
                "postal_code": "97204",
                "country": "US",
            },
            "phone": "+14155552671",
        },
    )
    wallet = client.v1.accounts.external_accounts.create(
        account.id, {"wallet_address": WALLET_ADDRESS}
    )
    _payable.update(account=account, person=person, wallet=wallet)
    return account, person, wallet


def test_a_connected_account_is_paid_through_a_transfer_and_a_payout(client):
    run_test_helper("treasury/topups", {"amount": FUNDING})
    before = available(client)
    account, person, wallet = payable_account(client)
    acting_as_account = {"zoneless_account": account.id}

    transfer = client.v1.transfers.create(
        {"amount": TRANSFER, "currency": "usdc", "destination": account.id}
    )
    payout = client.v1.payouts.create(
        {"amount": TRANSFER, "currency": "usdc"}, acting_as_account
    )
    built = client.v1.payouts.build({"payouts": [payout.id]})
    sent = client.v1.payouts.broadcast(
        {"signed_transaction": built.unsigned_transaction, "payouts": [payout.id]}
    )
    paid = client.v1.payouts.retrieve(payout.id)
    arrived = client.v1.payouts.list(
        {"arrival_date": {"gte": paid.arrival_date, "lte": paid.arrival_date}},
        acting_as_account,
    )

    assert isinstance(person, zoneless.Person)
    assert isinstance(wallet, zoneless.ExternalWallet)
    assert client.v1.accounts.retrieve(account.id).payouts_enabled is True
    assert isinstance(transfer, zoneless.Transfer)
    assert payout.status == "pending"
    assert isinstance(built, zoneless.PayoutBatchBuildResponse)
    assert (built.total_amount, built.recipients_count) == (TRANSFER, 1)
    assert isinstance(sent, zoneless.PayoutBatchBroadcastResponse)
    assert (sent.status, paid.status) == ("paid", "paid")
    assert [each.id for each in arrived.data] == [payout.id]
    assert before - available(client) == TRANSFER
    assert available(client, **acting_as_account) == 0


def test_every_pending_payout_is_paid_in_batches(client):
    run_test_helper("treasury/topups", {"amount": FUNDING})
    account, _, _ = payable_account(client)
    client.v1.transfers.create(
        {"amount": TRANSFER, "currency": "usdc", "destination": account.id}
    )
    payout = client.v1.payouts.create(
        {"amount": TRANSFER, "currency": "usdc"}, {"zoneless_account": account.id}
    )

    # Payouts are simulated here, so there is nothing for the key to sign.
    results = client.v1.payouts.process_all("not used", {"delay_between_batches_ms": 0})

    assert all(result.status == "paid" for result in results)
    assert payout.id in [each.id for result in results for each in result.payouts]
    assert client.v1.payouts.retrieve(payout.id).status == "paid"
    assert client.v1.payouts.list({"status": "pending"}).is_empty


def test_an_invoice_is_finalized_then_voided(client):
    customer = client.v1.customers.create({"email": "billing@example.com"})
    client.v1.invoice_items.create(
        {"customer": customer.id, "amount": 1800, "currency": "usdc"}
    )
    draft = client.v1.invoices.create(
        {"customer": customer.id, "pending_invoice_items_behavior": "include"}
    )

    finalized = client.v1.invoices.finalize_invoice(draft.id)
    voided = client.v1.invoices.void_invoice(draft.id)

    assert isinstance(draft, zoneless.Invoice)
    assert [draft.status, finalized.status, voided.status] == ["draft", "open", "void"]
    assert finalized.total == 1800


def test_the_billing_monitor_status_is_typed(client):
    status = client.v1.billing.monitor_status()

    assert isinstance(status, zoneless.BillingMonitorStatus)
    assert status.object == "billing.monitor_status"
    assert isinstance(status.poll_interval_ms, int)


def test_a_delivered_webhook_verifies_with_construct_event(client, listener):
    endpoint = client.v1.webhook_endpoints.create(
        {"url": listener.url, "enabled_events": ["customer.created"]}
    )
    customer = client.v1.customers.create({"email": "hooks@example.com"})

    payload, signature = listener.wait_for_delivery()
    event = client.construct_event(payload, signature, endpoint.secret)
    client.v1.webhook_endpoints.delete(endpoint.id)

    assert isinstance(event, zoneless.Event)
    assert event.type == "customer.created"
    assert isinstance(event.data.object, zoneless.Customer)
    assert event.data.object.id == customer.id
    with pytest.raises(zoneless.SignatureVerificationError):
        client.construct_event(payload, signature, "whsec_wrong")
