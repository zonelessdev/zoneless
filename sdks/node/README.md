# Zoneless Node.js SDK

The official Node.js SDK for the [Zoneless](https://zoneless.com) API — an open-source Stripe-compatible payments platform that uses USDC on Solana.

Source lives in this monorepo at [`sdks/node`](https://github.com/zonelessdev/zoneless/tree/main/sdks/node). Its methods are generated from the API's [OpenAPI spec](https://github.com/zonelessdev/zoneless/blob/main/libs/openapi/openapi.json), and its types come from [`libs/shared-types`](https://github.com/zonelessdev/zoneless/tree/main/libs/shared-types) and [`libs/shared-schemas`](https://github.com/zonelessdev/zoneless/tree/main/libs/shared-schemas).

## Installation

```bash
npm install @zoneless/node
```

## Usage

```typescript
import { Zoneless } from '@zoneless/node';

const zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.yourdomain.com');

// Create a connected account
const account = await zoneless.accounts.create({
  country: 'US',
  email: 'seller@example.com',
  controller: {
    fees: { payer: 'application' },
    losses: { payments: 'application' },
    zoneless_dashboard: { type: 'express' },
  },
});

console.log(account.id); // acct_...
```

## Request options

Every method takes the options of the request as its last argument. Use them to act as a connected account, or to retry a request safely with an idempotency key:

```typescript
const payout = await zoneless.payouts.create({ amount: 1200, currency: 'usdc' }, { zonelessAccount: 'acct_z_...', idempotencyKey: 'payout-2024-07-01' });
```

## Lists

A list method returns one page. Iterate over it to get every item, with further pages requested as they are needed:

```typescript
for await (const customer of zoneless.customers.list({ limit: 100 })) {
  console.log(customer.id);
}

const customers = await zoneless.customers.list({ limit: 100 }).autoPagingToArray({ limit: 1000 });
```

## Errors

A request that fails throws an error whose class says what went wrong. The classes are at `Zoneless.errors`, and each is also exported by name:

```typescript
try {
  await zoneless.customers.retrieve('cus_z_missing');
} catch (error) {
  if (error instanceof Zoneless.errors.ZonelessInvalidRequestError) {
    console.log(error.statusCode); // 404
    console.log(error.rawType); // "resource_missing"
    console.log(error.message); // "Customer not found"
  } else {
    throw error;
  }
}
```

All of the classes extend `ZonelessError`. An error has the `statusCode` and `requestId` of the response, the `code` and `param` the API gave, the name of its class as `type`, and the API's own type as `rawType`. The [errors page](https://docs.zoneless.com/errors) of the docs lists the classes.

## Retries

A request that fails to connect, or that the API answers with a `409` or a `5xx`, is sent again up to twice, after a pause that doubles each time. Change how many times with `maxNetworkRetries`:

```typescript
const zoneless = new Zoneless('sk_live_z_...', 'https://api.yourdomain.com', { maxNetworkRetries: 4 });

await zoneless.payouts.create({ amount: 1200, currency: 'usdc' }, { maxNetworkRetries: 0 }); // this request only
```

Every attempt of a `POST` carries the same idempotency key, so a request that did reach the API is not carried out twice.

## Coming from Stripe's SDK

The SDK has the methods of Stripe's Node SDK, with the same names and the same arguments in the same order. An integration written for it moves over by changing its import and how it builds the client:

```typescript
// Before
import Stripe from 'stripe';
const stripe = new Stripe('sk_live_...');

// After
import { Zoneless } from '@zoneless/node';
const zoneless = new Zoneless('sk_live_z_...', 'https://api.yourdomain.com');
```

The calls stay as they are. `stripeAccount` is accepted as another name for `zonelessAccount`, so the options of existing calls keep working.

The errors have the classes of Stripe's SDK under the name of Zoneless: a check for `Stripe.errors.StripeInvalidRequestError` becomes one for `Zoneless.errors.ZonelessInvalidRequestError`.

Payments are in USDC, so there are no cards or bank accounts: an account's external account is a wallet. The endpoints Stripe does not have are methods of the resource their path belongs to, such as `payouts.build` and `payouts.broadcast`.

## Sending payouts and refunds

A payout or a refund is sent on Solana in a transaction your platform's wallet signs. The API builds the transaction and broadcasts it, and never sees the key: the SDK signs in between.

```ts
// Pays every pending payout, ten to a transaction
await zoneless.payouts.processAll(process.env.SOLANA_SECRET_KEY);

// Sends every refund with the status `requires_action`, in the same way
await zoneless.refunds.processAll(process.env.SOLANA_SECRET_KEY);

// Or sends the refund you have just created, and no other
const refund = await zoneless.refunds.create({ charge: 'ch_z_...' });
const result = await zoneless.refunds.processBatch(process.env.SOLANA_SECRET_KEY, { refunds: [refund.id] });
console.log(result.status); // 'succeeded'
```

The key is the secret key of the wallet, in base58.

## Documentation

Full API documentation is available at [docs.zoneless.com](https://docs.zoneless.com).

## License

[MIT](LICENSE)
