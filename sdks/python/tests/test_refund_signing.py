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
    assert result.signed_transaction == CASE["signed_transaction"]
    assert result.refunds[1].id == "re_z_2"
