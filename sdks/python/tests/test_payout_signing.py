"""The helpers of the payouts service that sign a batch. `payout-signing.json`
holds transactions and what the Node SDK signs them into: this SDK has to sign
them into the same bytes."""

import asyncio
import base64
import json
from pathlib import Path

import pytest

FIXTURE = json.loads(
    (
        Path(__file__).parents[2] / "node/src/__tests__/fixtures/payout-signing.json"
    ).read_text()
)
CASE = FIXTURE["cases"][0]

PENDING = {
    "object": "list",
    "url": "/v1/payouts",
    "has_more": True,
    "data": [{"id": "po_z_1", "object": "payout"}, {"id": "po_z_2", "object": "payout"}],
}
BUILT = {
    "object": "payout_batch_build",
    "unsigned_transaction": CASE["unsigned_transaction"],
    "blockhash": "hash_1",
    "last_valid_block_height": 12,
    "total_amount": 3000,
}
SENT = {
    "object": "payout_batch_broadcast",
    "signature": "sig_1",
    "status": "paid",
    "viewer_url": "https://explorer.example/sig_1",
    "payouts": PENDING["data"],
}


@pytest.mark.parametrize("case", FIXTURE["cases"], ids=lambda case: case["name"])
def test_signs_a_transaction_as_the_node_sdk_does(client, case):
    signed = client.v1.payouts.sign(case["unsigned_transaction"], case["secret_key"])

    assert signed == case["signed_transaction"]
    assert signed != case["unsigned_transaction"]


@pytest.mark.parametrize("case", FIXTURE["refused"], ids=lambda case: case["name"])
def test_refuses_what_the_node_sdk_refuses(client, case):
    with pytest.raises(ValueError):
        client.v1.payouts.sign(case["unsigned_transaction"], case["secret_key"])


def test_leaves_the_transaction_of_a_simulated_batch_as_it_is(client):
    assert client.v1.payouts.sign("sim_tx", "no key needed") == "sim_tx"


@pytest.mark.parametrize(
    "transaction, secret_key, message",
    [
        (CASE["unsigned_transaction"], "not base58: 0OIl", "must be in base58"),
        (CASE["unsigned_transaction"], "3mJr7AoUXx2Wqd", "must be the 64 bytes"),
        (CASE["unsigned_transaction"], "", "must be the 64 bytes"),
        ("not base64!", CASE["secret_key"], "must be in base64"),
        (CASE["unsigned_transaction"][:40], CASE["secret_key"], "not one the API built"),
        (base64.b64encode(b"hello").decode(), CASE["secret_key"], "not one the API built"),
    ],
    ids=[
        "a key that is not base58",
        "a key that is too short",
        "no key",
        "a transaction that is not base64",
        "a transaction cut short",
        "bytes that are no transaction",
    ],
)
def test_refuses_a_key_or_a_transaction_that_is_not_valid(
    client, transaction, secret_key, message
):
    with pytest.raises(ValueError, match=message):
        client.v1.payouts.sign(transaction, secret_key)


@pytest.mark.parametrize("is_async", [False, True])
def test_builds_signs_and_broadcasts_the_pending_payouts(client, http, is_async):
    for body in (PENDING, BUILT, SENT):
        http.respond(body)
    options = {"zoneless_account": "acct_z_1"}

    if is_async:
        result = asyncio.run(
            client.v1.payouts.process_batch_async(CASE["secret_key"], None, options)
        )
    else:
        result = client.v1.payouts.process_batch(CASE["secret_key"], None, options)

    assert [(request["method"], request["url"]) for request in http.requests] == [
        ("get", "https://api.example.com/v1/payouts?status=pending&limit=10"),
        ("post", "https://api.example.com/v1/payouts/build"),
        ("post", "https://api.example.com/v1/payouts/broadcast"),
    ]
    assert http.requests[1]["body"] == {"payouts": ["po_z_1", "po_z_2"]}
    assert http.requests[2]["body"] == {
        "signed_transaction": CASE["signed_transaction"],
        "payouts": ["po_z_1", "po_z_2"],
        "blockhash": "hash_1",
        "last_valid_block_height": 12,
    }
    assert all(
        request["headers"]["Zoneless-Account"] == "acct_z_1" for request in http.requests
    )
    assert (result.signature, result.status) == ("sig_1", "paid")
    assert (result.total_amount, result.has_more) == (3000, True)
    assert result.payouts[1].id == "po_z_2"
    assert result.signed_transaction == CASE["signed_transaction"]
    assert "failure_message" not in result.to_dict()


def test_sends_no_transaction_when_no_payout_is_pending(client, http):
    http.respond({**PENDING, "has_more": False, "data": []})

    result = client.v1.payouts.process_batch("no key needed", {"limit": 25})

    assert len(http.requests) == 1
    assert http.requests[0]["url"].endswith("/v1/payouts?status=pending&limit=10")
    assert (result.status, result.payouts, result.has_more) == ("paid", [], False)


@pytest.mark.parametrize("is_async", [False, True])
def test_pays_batch_after_batch_until_none_is_pending(client, http, is_async):
    for payout, has_more in (("po_z_1", True), ("po_z_2", False)):
        http.respond(
            {**PENDING, "has_more": has_more, "data": [{"id": payout, "object": "payout"}]}
        )
        http.respond({"unsigned_transaction": "sim_tx", "total_amount": 1000})
        http.respond(
            {
                "signature": "sig_" + payout,
                "status": "paid",
                "payouts": [{"id": payout, "object": "payout"}],
            }
        )
    params = {"delay_between_batches_ms": 0}

    if is_async:
        results = asyncio.run(
            client.v1.payouts.process_all_async("no key needed", params)
        )
    else:
        results = client.v1.payouts.process_all("no key needed", params)

    assert len(http.requests) == 6
    assert [result.signature for result in results] == ["sig_po_z_1", "sig_po_z_2"]
    assert http.requests[-1]["body"] == {
        "signed_transaction": "sim_tx",
        "payouts": ["po_z_2"],
    }
