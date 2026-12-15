# Zoneless Python SDK

The Python client for the [Zoneless](https://docs.zoneless.com) API. Zoneless is an open-source payments platform that settles in USDC on Solana.

The SDK has the same shape as Stripe's Python SDK: the same services, method names, parameters and objects. An integration written for `stripe.StripeClient` moves over by changing its import and how it builds the client.

This is an early release.

## Install

```sh
pip install zoneless
```

It needs Python 3.9 or later. Its only dependency is `typing_extensions`.

## Usage

```python
from zoneless import ZonelessClient

client = ZonelessClient("sk_z_...", base_url="https://api.example.com")

customer = client.v1.customers.create({"email": "ana@example.com"})
for customer in client.v1.customers.list({"limit": 50}).auto_paging_iter():
    print(customer.id, customer.email)
```

`base_url` is the address of your Zoneless API. There is no default.

Services sit where they do in Stripe's SDK, including the ones below a resource (`client.v1.accounts.persons`) and the namespaces (`client.v1.checkout.sessions`). Parameters are typed dictionaries in `zoneless.params`, and every object reads by attribute or by key:

```python
session = client.v1.checkout.sessions.create(
    {
        "mode": "payment",
        "line_items": [{"price": "price_z_...", "quantity": 2}],
        "success_url": "https://example.com/thanks",
    }
)
print(session.url, session["amount_total"])
```

To act as a connected account, pass it in a request's options:

```python
client.v1.payouts.create({"amount": 1200, "currency": "usdc"}, {"zoneless_account": "acct_z_..."})
```

## Coming from Stripe's SDK

```python
# Before
import stripe
client = stripe.StripeClient("sk_live_...")

# After
import zoneless
client = zoneless.ZonelessClient("sk_z_...", base_url="https://api.example.com")
```

The calls on `client.v1` stay as they are. A few names change with the import:

- Errors are `zoneless.InvalidRequestError`, `zoneless.AuthenticationError` and so on. Their base class is `zoneless.ZonelessError`.
- The connected account option is `zoneless_account`. `stripe_account` is accepted too, so existing calls keep working.
- Webhooks are signed in the `Zoneless-Signature` header.

Payments are in USDC, so there are no cards or bank accounts: an account's external account is a wallet. The endpoints Stripe does not have are methods of the service their path belongs to, such as `client.v1.payouts.build` and `client.v1.payouts.broadcast`.

## Async

Every method has an `_async` twin, and a list's `auto_paging_iter()` also works in an `async for`:

```python
customer = await client.v1.customers.create_async({"email": "ana@example.com"})
customers = await client.v1.customers.list_async({"limit": 50})
async for customer in customers.auto_paging_iter():
    print(customer.id)
```

By default an async method sends its request on another thread, which keeps the SDK free of other dependencies. To use an asynchronous HTTP library, pass an `http_client` whose `request_async` calls it.

## Retries

A request is sent once unless you ask for more. With `max_network_retries`, a request that fails to connect, or that the API answers with a `409` or a `5xx`, is sent again after a pause that doubles each time:

```python
client = ZonelessClient("sk_z_...", base_url="https://api.example.com", max_network_retries=2)

client.v1.payouts.create({"amount": 1200}, {"max_network_retries": 0})  # this request only
```

Every attempt of a `POST` carries the same idempotency key, so a request that did reach the API is not carried out twice.

## Paying out

A payout is sent on Solana in a transaction the platform's wallet signs. The API builds the transaction and broadcasts it, and never sees the key: the SDK signs in between. Signing needs one more package:

```sh
pip install "zoneless[solana]"
```

```python
# Pays every pending payout, ten to a transaction
results = client.v1.payouts.process_all(os.environ["SOLANA_SECRET_KEY"])

# Or one batch
result = client.v1.payouts.process_batch(os.environ["SOLANA_SECRET_KEY"])
print(result.status)  # "paid"
```

The key is the secret key of the wallet, in base58. To do the steps yourself, sign what `payouts.build` returns with `payouts.sign(unsigned_transaction, secret_key)` and give the result to `payouts.broadcast`. `process_batch_async` and `process_all_async` do the same without blocking.

Refunds have the same helpers. A new refund waits with the status `requires_action` until you send it:

```python
# Sends every refund that waits
results = client.v1.refunds.process_all(os.environ["SOLANA_SECRET_KEY"])

# Or the refund you have just created, and no other
refund = client.v1.refunds.create({"charge": "ch_z_..."})
result = client.v1.refunds.process_batch(
    os.environ["SOLANA_SECRET_KEY"], {"refunds": [refund.id]}
)
print(result.status)  # "succeeded"
```

## Webhooks

```python
event = client.construct_event(payload, request.headers["Zoneless-Signature"], endpoint_secret)

if event.type == "checkout.session.completed":
    session = event.data.object
```

`construct_event` raises `zoneless.SignatureVerificationError` when the signature does not match.

## Errors

```python
try:
    client.v1.customers.retrieve("cus_z_missing")
except zoneless.InvalidRequestError as error:
    print(error.http_status, error.user_message)
```

## Development

The SDK lives in the [Zoneless repository](https://github.com/zonelessdev/zoneless/tree/main/sdks/python). Its services, parameter types and object classes are generated from the API's [OpenAPI spec](https://github.com/zonelessdev/zoneless/blob/main/libs/openapi/openapi.json) by [`generator/Generate.ts`](https://github.com/zonelessdev/zoneless/blob/main/sdks/python/generator/Generate.ts); the files that start with `# File generated from the OpenAPI spec` are not edited by hand. The rest of `zoneless/` is the hand-written core: the client, HTTP, objects, lists, errors and webhook verification.

From the repository root:

```sh
python3 -m venv sdks/python/.venv
sdks/python/.venv/bin/pip install -e "sdks/python[dev]"

npx nx run python-sdk:generate   # regenerate after the spec changes
npx nx run python-sdk:check      # generated files are current, and the tests pass
npx nx run python-sdk:pack       # build the package into dist/sdks/python
```

The tests install Stripe's own SDK and compare this one against it: every service, method signature, parameter type and field must exist in Stripe's SDK under the same name. Where the API itself differs from Stripe's, the difference is listed in [`tests/known_differences.py`](https://github.com/zonelessdev/zoneless/blob/main/sdks/python/tests/known_differences.py). A difference that is not listed fails the tests, and so does a listed one that no longer exists.

`e2e/` holds the tests that call a running API through the SDK. `npx nx e2e api-e2e` starts the API in test mode and runs them; without the virtual environment above it skips them.

To release, change `VERSION` in `zoneless/_version.py`. The Publish workflow builds the package and publishes that version to PyPI when it reaches `main`.
