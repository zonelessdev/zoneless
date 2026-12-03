"""Checks an installed copy of the package, as someone who ran `pip install` has it.

Run it from outside the repository, with the Python that has the package
installed. It uses a fake HTTP layer, so it needs no API.
"""

import asyncio
import json
from importlib import metadata, resources

import zoneless
from zoneless import HTTPClient, ZonelessClient
from zoneless.params.checkout import SessionCreateParams


class OneCustomer(HTTPClient):
    def request(self, method, url, headers, body=None):
        return json.dumps({"id": "cus_z_1", "object": "customer"}).encode(), 200, {}


def main() -> None:
    assert "site-packages" in zoneless.__file__, zoneless.__file__
    assert resources.files("zoneless").joinpath("py.typed").is_file()
    assert metadata.version("zoneless") == zoneless._version.VERSION

    client = ZonelessClient(
        "sk_z_test", base_url="https://api.example.com", http_client=OneCustomer()
    )
    params: SessionCreateParams = {"mode": "payment"}
    assert params and client.v1.checkout.sessions and client.v1.accounts.persons
    assert isinstance(client.v1.customers.retrieve("cus_z_1"), zoneless.Customer)
    assert asyncio.run(client.v1.customers.retrieve_async("cus_z_1")).id == "cus_z_1"

    print("zoneless {0} installs and runs".format(metadata.version("zoneless")))


if __name__ == "__main__":
    main()
