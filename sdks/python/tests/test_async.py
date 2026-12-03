"""Every method has an `_async` twin that awaits the same request."""

import asyncio
import threading
import time
from typing import List
from unittest import mock

import pytest

import zoneless
from zoneless import Customer, HTTPClient, ZonelessClient

from .conftest import FakeHTTPClient, customer, page


def test_an_async_method_sends_the_request_its_twin_sends(client, http):
    http.respond(customer())
    http.respond(customer())

    client.v1.customers.update("cus_z_1", {"email": "new@example.com"})
    result = asyncio.run(
        client.v1.customers.update_async("cus_z_1", {"email": "new@example.com"})
    )

    sync, awaited = http.requests
    assert (awaited["method"], awaited["url"], awaited["body"]) == (
        sync["method"],
        sync["url"],
        sync["body"],
    )
    assert isinstance(result, Customer)


def test_auto_paging_works_in_an_async_loop(client, http):
    http.respond(page([customer("cus_z_1"), customer("cus_z_2")], has_more=True))
    http.respond(page([customer("cus_z_3")]))

    async def everyone() -> List[str]:
        first = await client.v1.customers.list_async({"limit": 2})
        return [each.id async for each in first.auto_paging_iter()]

    assert asyncio.run(everyone()) == ["cus_z_1", "cus_z_2", "cus_z_3"]
    assert http.requests[1]["url"].endswith("limit=2&starting_after=cus_z_2")


def test_one_iterator_cannot_be_used_both_ways(client, http):
    http.respond(page([customer()]))
    iterator = client.v1.customers.list().auto_paging_iter()
    next(iterator)

    with pytest.raises(RuntimeError):
        asyncio.run(iterator.__anext__())


def test_an_api_error_is_raised_from_the_awaited_call(client, http):
    http.respond({"error": {"message": "No such customer"}}, status=404)

    with pytest.raises(zoneless.InvalidRequestError):
        asyncio.run(client.v1.customers.retrieve_async("cus_z_missing"))


def test_async_retries_pause_without_blocking(http):
    http.respond({"error": {"message": "Something went wrong"}}, status=500)
    http.respond(customer())
    client = ZonelessClient(
        "sk_z_test",
        base_url="https://api.example.com",
        http_client=http,
        max_network_retries=1,
    )

    with mock.patch("time.sleep") as blocking, mock.patch(
        "asyncio.sleep", new_callable=mock.AsyncMock
    ) as awaited:
        asyncio.run(client.v1.customers.create_async({"email": "ana@example.com"}))

    assert len(http.requests) == 2 and awaited.await_count == 1
    assert not blocking.called
    assert len({r["headers"]["Idempotency-Key"] for r in http.requests}) == 1


class SlowHTTPClient(FakeHTTPClient):
    """Takes a while to answer, and notes which thread each request ran on."""

    def __init__(self) -> None:
        super().__init__()
        self.threads: List[int] = []

    def request(self, method, url, headers, body=None):
        self.threads.append(threading.get_ident())
        time.sleep(0.2)
        return super().request(method, url, headers, body)


def test_requests_awaited_together_run_at_the_same_time():
    http = SlowHTTPClient()
    for index in range(5):
        http.respond(customer("cus_z_{0}".format(index)))
    client = ZonelessClient(
        "sk_z_test", base_url="https://api.example.com", http_client=http
    )

    async def fetch_all() -> list:
        return await asyncio.gather(
            *(
                client.v1.customers.retrieve_async("cus_z_{0}".format(index))
                for index in range(5)
            )
        )

    started = time.monotonic()
    results = asyncio.run(fetch_all())

    assert len(results) == 5
    assert time.monotonic() - started < 0.8
    assert threading.get_ident() not in http.threads


def test_an_http_client_can_bring_its_own_async_requests():
    class AsyncHTTPClient(HTTPClient):
        async def request_async(self, method, url, headers, body=None):
            return b'{"id": "cus_z_1", "object": "customer"}', 200, {}

    client = ZonelessClient(
        "sk_z_test", base_url="https://api.example.com", http_client=AsyncHTTPClient()
    )

    result = asyncio.run(client.v1.customers.retrieve_async("cus_z_1"))

    assert isinstance(result, Customer)
