"""The helpers of the refunds service that sign a batch. Refunds are signed as
payouts are, which `test_payout_signing.py` tests case by case."""

import asyncio
import json
from pathlib import Path

import pytest

CASE = json.loads(
    (
        Path(__file__).parents[2] / "node/src/__tests__/fixtures/payout-signing.json"
    ).read_text()
)["cases"][0]

REFUNDS = ["re_z_1", "re_z_2"]


def test_signs_the_transaction_it_is_given(client):
    signed = client.v1.refunds.sign(CASE["unsigned_transaction"], CASE["secret_key"])

    assert signed == CASE["signed_transaction"]


@pytest.mark.parametrize("is_async", [False, True])
def test_builds_signs_and_broadcasts_the_refunds_it_is_given(client, http, is_async):
    http.respond(
        {
            "object": "refund_batch_build",
            "unsigned_transaction": CASE["unsigned_transaction"],
            "total_amount": 3000,
        }
    )
    http.respond(
        {
            "object": "refund_batch_broadcast",
            "signature": "sig_1",
            "status": "pending",
            "refunds": [{"id": refund, "object": "refund"} for refund in REFUNDS],
        }
    )

    if is_async:
        result = asyncio.run(
            client.v1.refunds.process_batch_async(
                CASE["secret_key"], {"refunds": REFUNDS}
            )
        )
    else:
        result = client.v1.refunds.process_batch(
            CASE["secret_key"], {"refunds": REFUNDS}
        )

    assert [
        (request["method"], request["url"], request["body"])
        for request in http.requests
    ] == [
        (
            "post",
            "https://api.example.com/v1/refunds/build",
            {"refunds": REFUNDS},
        ),
        (
            "post",
            "https://api.example.com/v1/refunds/broadcast",
            {"signed_transaction": CASE["signed_transaction"], "refunds": REFUNDS},
        ),
    ]
    assert (result.signature, result.status) == ("sig_1", "pending")
    assert (result.total_amount, result.has_more) == (3000, False)
    assert result.signed_transaction == CASE["signed_transaction"]
    assert result.refunds[1].id == "re_z_2"


def waiting(refunds, has_more):
    return {
        "object": "list",
        "url": "/v1/refunds",
        "has_more": has_more,
        "data": [{"id": refund, "object": "refund"} for refund in refunds],
    }


def test_sends_no_transaction_when_no_refund_waits(client, http):
    http.respond(waiting([], False))

    result = client.v1.refunds.process_batch("no key needed", {"limit": 25})

    assert len(http.requests) == 1
    assert http.requests[0]["url"].endswith(
        "/v1/refunds?status=requires_action&limit=10"
    )
    assert (result.status, result.refunds, result.has_more) == ("succeeded", [], False)


@pytest.mark.parametrize("is_async", [False, True])
def test_sends_batch_after_batch_until_no_refund_waits(client, http, is_async):
    for refund, has_more in (("re_z_1", True), ("re_z_2", False)):
        http.respond(waiting([refund], has_more))
        http.respond({"unsigned_transaction": "sim_tx", "total_amount": 1000})
        http.respond(
            {
                "signature": "sig_" + refund,
                "status": "succeeded",
                "refunds": [{"id": refund, "object": "refund"}],
            }
        )
    params = {"delay_between_batches_ms": 0}

    if is_async:
        results = asyncio.run(
            client.v1.refunds.process_all_async("no key needed", params)
        )
    else:
        results = client.v1.refunds.process_all("no key needed", params)

    assert len(http.requests) == 6
    assert [result.signature for result in results] == ["sig_re_z_1", "sig_re_z_2"]
    assert http.requests[-1]["body"] == {
        "signed_transaction": "sim_tx",
        "refunds": ["re_z_2"],
    }
