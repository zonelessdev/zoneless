import pytest

import zoneless
from zoneless import Customer, ListObject

from .conftest import customer, page


def test_create_posts_json_with_the_api_key_and_an_idempotency_key(client, http):
    http.respond(customer())

    result = client.v1.customers.create({"email": "ana@example.com"})

    request = http.requests[0]
    assert (request["method"], request["url"]) == (
        "post",
        "https://api.example.com/v1/customers",
    )
    assert request["body"] == {"email": "ana@example.com"}
    assert request["headers"]["x-api-key"] == "sk_z_test"
    assert request["headers"]["Content-Type"] == "application/json"
    assert request["headers"]["Idempotency-Key"]
    assert isinstance(result, Customer)


def test_retrieve_update_and_delete_address_the_customer_by_id(client, http):
    http.respond(customer())
    http.respond(customer(email="new@example.com"))
    http.respond({"id": "cus_z_1", "object": "customer", "deleted": True})

    client.v1.customers.retrieve("cus_z_1", {"expand": ["subscriptions"]})
    updated = client.v1.customers.update("cus_z_1", {"email": "new@example.com"})
    deleted = client.v1.customers.delete("cus_z_1")

    assert [(r["method"], r["url"]) for r in http.requests] == [
        ("get", "https://api.example.com/v1/customers/cus_z_1?expand=subscriptions"),
        ("post", "https://api.example.com/v1/customers/cus_z_1"),
        ("delete", "https://api.example.com/v1/customers/cus_z_1"),
    ]
    assert updated.email == "new@example.com"
    assert isinstance(deleted, Customer) and deleted.deleted is True
    assert "Idempotency-Key" not in http.requests[0]["headers"]


def test_ids_are_escaped_in_the_path(client, http):
    http.respond(customer())

    client.v1.customers.retrieve("cus/../1")

    assert http.requests[0]["url"].endswith("/v1/customers/cus%2F..%2F1")


def test_list_encodes_filters_the_way_the_api_reads_them(client, http):
    http.respond(page([customer()]))

    client.v1.customers.list({"limit": 3, "created": {"gte": 10}, "email": "a@b.co"})

    assert http.requests[0]["url"] == (
        "https://api.example.com/v1/customers"
        "?limit=3&created%5Bgte%5D=10&email=a%40b.co"
    )


def test_objects_read_like_stripe_objects(client, http):
    http.respond(customer())

    result = client.v1.customers.retrieve("cus_z_1")

    assert result.email == result["email"] == "ana@example.com"
    assert "email" in result and "nope" not in result
    assert getattr(result, "discount", None) is None
    assert isinstance(result.address, Customer.Address)
    assert result.address.city == "Lisbon"
    assert isinstance(
        result.invoice_settings.custom_fields[0],
        Customer.InvoiceSettings.CustomField,
    )
    assert result.to_dict()["metadata"] == {"plan": "pro"}
    with pytest.raises(AttributeError):
        result.missing


def test_auto_paging_iter_follows_the_cursor(client, http):
    http.respond(page([customer("cus_1"), customer("cus_2")], has_more=True))
    http.respond(page([customer("cus_3")]))

    first = client.v1.customers.list({"limit": 2})
    ids = [item.id for item in first.auto_paging_iter()]

    assert isinstance(first, ListObject) and len(first) == 2
    assert ids == ["cus_1", "cus_2", "cus_3"]
    assert http.requests[1]["url"].endswith(
        "/v1/customers?limit=2&starting_after=cus_2"
    )


def test_request_options_set_headers(client, http):
    http.respond(customer())
    http.respond(customer())

    client.v1.customers.create(
        {}, {"idempotency_key": "key-1", "zoneless_account": "acct_z_1"}
    )
    client.v1.customers.create({}, {"stripe_account": "acct_z_2"})

    assert http.requests[0]["headers"]["Idempotency-Key"] == "key-1"
    assert http.requests[0]["headers"]["Zoneless-Account"] == "acct_z_1"
    assert http.requests[1]["headers"]["Zoneless-Account"] == "acct_z_2"


@pytest.mark.parametrize(
    "status, error_type, expected",
    [
        (400, "invalid_request_error", zoneless.InvalidRequestError),
        (401, "invalid_request_error", zoneless.AuthenticationError),
        (403, "invalid_request_error", zoneless.PermissionError),
        (404, "invalid_request_error", zoneless.InvalidRequestError),
        (429, "invalid_request_error", zoneless.RateLimitError),
        (500, "api_error", zoneless.APIError),
    ],
)
def test_error_responses_raise_the_matching_error(
    client, http, status, error_type, expected
):
    http.respond(
        {"error": {"message": "Nope", "type": error_type}},
        status,
        {"x-request-id": "req_1"},
    )

    with pytest.raises(expected) as raised:
        client.v1.customers.retrieve("cus_z_1")

    assert raised.value.http_status == status
    assert raised.value.request_id == "req_1"
    assert "Nope" in str(raised.value)
    assert isinstance(raised.value, zoneless.ZonelessError)


def test_the_older_client_spelling_still_works_with_a_warning(client, http):
    http.respond(customer())

    with pytest.warns(DeprecationWarning):
        result = client.customers.retrieve("cus_z_1")

    assert result.id == "cus_z_1"


def test_a_base_url_is_required():
    with pytest.raises(ValueError):
        zoneless.ZonelessClient("sk_z_test")
    assert zoneless.ZonelessClient(
        "sk_z_test", base_addresses={"api": "https://api.example.com"}
    )
