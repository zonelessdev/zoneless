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

## Documentation

Full API documentation is available at [docs.zoneless.com](https://docs.zoneless.com).

## License

[Apache-2.0](../../LICENSE)
