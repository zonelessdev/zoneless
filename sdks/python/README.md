# Zoneless Python SDK

Python client for the Zoneless API. It has the same shape as Stripe's Python SDK, so an existing Stripe integration switches by changing its import and client constructor.

This is a proof of concept. It covers balance, balance transactions, charges, customers, events, invoices, invoice items, payment intents, payouts, prices, products, subscriptions, subscription items, top-ups, transfers and webhook endpoints. Connect accounts, Checkout, Identity, payment links and the Zoneless-only endpoints are not covered yet.

```python
from zoneless import ZonelessClient

client = ZonelessClient("sk_z_...", base_url="https://api.example.com")

customer = client.v1.customers.create({"email": "ana@example.com"})
for customer in client.v1.customers.list({"limit": 50}).auto_paging_iter():
    print(customer.id, customer.email)
```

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

The tests install Stripe's own SDK and compare this one against it: every service, method signature, parameter type and field must exist in Stripe's SDK under the same name. Where the API itself differs from Stripe's, the difference is listed at the top of [`tests/test_stripe_parity.py`](tests/test_stripe_parity.py). A difference that is not listed fails the tests, and so does a listed one that no longer exists.
