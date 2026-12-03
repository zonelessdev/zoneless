# Zoneless Python SDK

Python client for the Zoneless API. It has the same shape as Stripe's Python SDK, so an existing Stripe integration switches by changing its import and client constructor.

This is a proof of concept. It covers every endpoint in the OpenAPI spec, including the services below a resource (`client.v1.accounts.persons`) and the namespaces (`client.v1.checkout.sessions`). The endpoints Stripe does not have are methods of the service their path belongs to, such as `client.v1.payouts.build`.

```python
from zoneless import ZonelessClient

client = ZonelessClient("sk_z_...", base_url="https://api.example.com")

customer = client.v1.customers.create({"email": "ana@example.com"})
for customer in client.v1.customers.list({"limit": 50}).auto_paging_iter():
    print(customer.id, customer.email)
```

## Async

Every method has an `_async` twin, and a list's `auto_paging_iter()` also works in an `async for`:

```python
customer = await client.v1.customers.create_async({"email": "ana@example.com"})
customers = await client.v1.customers.list_async({"limit": 50})
async for customer in customers.auto_paging_iter():
    print(customer.id)
```

The SDK has no dependencies beyond `typing_extensions`, so by default an async method sends its request on another thread. To use an asynchronous HTTP library, pass an `http_client` whose `request_async` calls it.

## Retries

A request is sent once unless you ask for more. With `max_network_retries`, a request that fails to connect, or that the API answers with a `409` or a `5xx`, is sent again after a pause that doubles each time:

```python
client = ZonelessClient("sk_z_...", base_url="https://api.example.com", max_network_retries=2)

client.v1.payouts.create({"amount": 1200}, {"max_network_retries": 0})  # this request only
```

Every attempt of a `POST` carries the same idempotency key, so a request that did reach the API is not carried out twice.

## How it is built

- The files that start with `# File generated from the OpenAPI spec` are written by [`generator/Generate.ts`](generator/Generate.ts) from [`libs/openapi/openapi.json`](../../libs/openapi/openapi.json). Do not edit them by hand.
- The rest of [`zoneless/`](zoneless) is the hand-written core: the client, HTTP, objects, lists, errors and webhook verification.

## Developing

```sh
python3 -m venv sdks/python/.venv
sdks/python/.venv/bin/pip install -e "sdks/python[dev]"

npx nx run python-sdk:generate   # regenerate after the spec changes
npx nx run python-sdk:check      # generated files are current, and the tests pass
```

[`e2e/`](e2e) holds the tests that call a running API through the SDK. `npx nx e2e api-e2e` starts the API in test mode and runs them; without the virtual environment above it skips them.

The tests install Stripe's own SDK and compare this one against it: every service, method signature, parameter type and field must exist in Stripe's SDK under the same name. Where the API itself differs from Stripe's, the difference is listed in [`tests/known_differences.py`](tests/known_differences.py). A difference that is not listed fails the tests, and so does a listed one that no longer exists.
