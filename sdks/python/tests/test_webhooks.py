import hashlib
import hmac
import json
import time

import pytest
import stripe

import zoneless

SECRET = "whsec_test"
PAYLOAD = json.dumps({"id": "evt_z_1", "object": "event", "type": "customer.created"})


def sign(payload: str, secret: str, timestamp: int) -> str:
    """Signs a payload the way the API does."""
    digest = hmac.new(
        secret.encode(), "{0}.{1}".format(timestamp, payload).encode(), hashlib.sha256
    ).hexdigest()
    return "t={0},v1={1}".format(timestamp, digest)


def test_construct_event_returns_the_event(client):
    header = sign(PAYLOAD, SECRET, int(time.time()))

    event = client.construct_event(PAYLOAD, header, SECRET)

    assert event.type == "customer.created"
    assert zoneless.Webhook.construct_event(PAYLOAD.encode(), header, SECRET).id


def test_the_signature_scheme_is_the_one_stripes_sdk_verifies():
    header = sign(PAYLOAD, SECRET, int(time.time()))

    assert stripe.WebhookSignature.verify_header(PAYLOAD, header, SECRET, 300)
    assert zoneless.WebhookSignature.verify_header(PAYLOAD, header, SECRET, 300)


@pytest.mark.parametrize(
    "header",
    [
        None,
        "nonsense",
        sign(PAYLOAD, "another_secret", int(time.time())),
        sign(PAYLOAD, SECRET, int(time.time()) - 3600),
    ],
)
def test_a_bad_signature_is_rejected(client, header):
    with pytest.raises(zoneless.SignatureVerificationError):
        client.construct_event(PAYLOAD, header, SECRET)
