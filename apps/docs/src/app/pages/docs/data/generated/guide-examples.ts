// File generated from the OpenAPI spec. Do not edit.
// Run `npx nx run docs:generate-reference` after the spec changes.

import type { CodeTab } from '../../../../components/code-snippet/code-snippet';

/** The examples of the guides that are one request, by the name each has in `guide-examples.ts`. */
export const GUIDE_EXAMPLES = {
  'create-account': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/accounts \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "type": "express",\n    "country": "US",\n    "email": "seller@example.com",\n    "capabilities": {\n      "transfers": {\n        "requested": true\n      }\n    }\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "const account = await zoneless.accounts.create({\n  type: 'express',\n  country: 'US',\n  email: 'seller@example.com',\n  capabilities: {\n    transfers: {\n      requested: true,\n    },\n  },\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'account = client.v1.accounts.create({\n  "type": "express",\n  "country": "US",\n  "email": "seller@example.com",\n  "capabilities": {"transfers": {"requested": True}},\n})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$account = $zoneless->accounts->create([\n  'type' => 'express',\n  'country' => 'US',\n  'email' => 'seller@example.com',\n  'capabilities' => ['transfers' => ['requested' => true]],\n]);",
    },
  ],
  'create-account-link': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/account_links \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "refresh_url": "https://yoursite.com/reauth",\n    "return_url": "https://yoursite.com/return",\n    "type": "account_onboarding"\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "const accountLink = await zoneless.accountLinks.create({\n  account: 'acct_z_1Nv0FGQ9RKHgCVdK',\n  refresh_url: 'https://yoursite.com/reauth',\n  return_url: 'https://yoursite.com/return',\n  type: 'account_onboarding',\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'account_link = client.v1.account_links.create({\n  "account": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "refresh_url": "https://yoursite.com/reauth",\n  "return_url": "https://yoursite.com/return",\n  "type": "account_onboarding",\n})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$accountLink = $zoneless->accountLinks->create([\n  'account' => 'acct_z_1Nv0FGQ9RKHgCVdK',\n  'refresh_url' => 'https://yoursite.com/reauth',\n  'return_url' => 'https://yoursite.com/return',\n  'type' => 'account_onboarding',\n]);",
    },
  ],
  'create-transfer': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/transfers \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 1,\n    "currency": "usdc",\n    "destination": "acct_z_1Nv0FGQ9RKHgCVdK",\n    "description": "Payment for services"\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "const transfer = await zoneless.transfers.create({\n  amount: 1,\n  currency: 'usdc',\n  destination: 'acct_z_1Nv0FGQ9RKHgCVdK',\n  description: 'Payment for services',\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'transfer = client.v1.transfers.create({\n  "amount": 1,\n  "currency": "usdc",\n  "destination": "acct_z_1Nv0FGQ9RKHgCVdK",\n  "description": "Payment for services",\n})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$transfer = $zoneless->transfers->create([\n  'amount' => 1,\n  'currency' => 'usdc',\n  'destination' => 'acct_z_1Nv0FGQ9RKHgCVdK',\n  'description' => 'Payment for services',\n]);",
    },
  ],
  'create-payout': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/payouts \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Zoneless-Account: acct_z_1Nv0FGQ9RKHgCVdK" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 1,\n    "currency": "usdc"\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "const payout = await zoneless.payouts.create(\n  {\n    amount: 1,\n    currency: 'usdc',\n  },\n  {\n    zonelessAccount: 'acct_z_1Nv0FGQ9RKHgCVdK',\n  }\n);",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'payout = client.v1.payouts.create(\n  {"amount": 1, "currency": "usdc"},\n  {"zoneless_account": "acct_z_1Nv0FGQ9RKHgCVdK"},\n)',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$payout = $zoneless->payouts->create(\n  [\n    'amount' => 1,\n    'currency' => 'usdc',\n  ],\n  ['zoneless_account' => 'acct_z_1Nv0FGQ9RKHgCVdK']\n);",
    },
  ],
  'create-checkout-session': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/checkout/sessions \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "success_url": "https://yoursite.com/success",\n    "cancel_url": "https://yoursite.com/cancel",\n    "line_items": [\n      {\n        "price_data": {\n          "currency": "usdc",\n          "unit_amount": 1000,\n          "product_data": {\n            "name": "My first product"\n          }\n        },\n        "quantity": 1\n      }\n    ],\n    "mode": "payment"\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst session = await zoneless.checkout.sessions.create({\n  success_url: 'https://yoursite.com/success',\n  cancel_url: 'https://yoursite.com/cancel',\n  line_items: [\n    {\n      price_data: {\n        currency: 'usdc',\n        unit_amount: 1000,\n        product_data: {\n          name: 'My first product',\n        },\n      },\n      quantity: 1,\n    },\n  ],\n  mode: 'payment',\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nsession = client.v1.checkout.sessions.create({\n  "success_url": "https://yoursite.com/success",\n  "cancel_url": "https://yoursite.com/cancel",\n  "line_items": [\n    {\n      "price_data": {\n        "currency": "usdc",\n        "unit_amount": 1000,\n        "product_data": {"name": "My first product"},\n      },\n      "quantity": 1,\n    },\n  ],\n  "mode": "payment",\n})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$session = $zoneless->checkout->sessions->create([\n  'success_url' => 'https://yoursite.com/success',\n  'cancel_url' => 'https://yoursite.com/cancel',\n  'line_items' => [\n    [\n      'price_data' => [\n        'currency' => 'usdc',\n        'unit_amount' => 1000,\n        'product_data' => ['name' => 'My first product'],\n      ],\n      'quantity' => 1,\n    ],\n  ],\n  'mode' => 'payment',\n]);",
    },
  ],
  'retrieve-balance-as-account': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/balance \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Zoneless-Account: acct_z_1Nv0FGQ9RKHgCVdK"',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst balance = await zoneless.balance.retrieve({\n  zonelessAccount: 'acct_z_1Nv0FGQ9RKHgCVdK',\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nbalance = client.v1.balance.retrieve(\n  options={"zoneless_account": "acct_z_1Nv0FGQ9RKHgCVdK"},\n)',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$balance = $zoneless->balance->retrieve(\n  [],\n  ['zoneless_account' => 'acct_z_1Nv0FGQ9RKHgCVdK']\n);",
    },
  ],
  'idempotent-request': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/accounts \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Idempotency-Key: KG5LxwFBepaKHyUD" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "type": "express",\n    "country": "US",\n    "email": "seller@example.com"\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst account = await zoneless.accounts.create(\n  {\n    type: 'express',\n    country: 'US',\n    email: 'seller@example.com',\n  },\n  {\n    idempotencyKey: 'KG5LxwFBepaKHyUD',\n  }\n);",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccount = client.v1.accounts.create(\n  {"type": "express", "country": "US", "email": "seller@example.com"},\n  {"idempotency_key": "KG5LxwFBepaKHyUD"},\n)',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$account = $zoneless->accounts->create(\n  [\n    'type' => 'express',\n    'country' => 'US',\n    'email' => 'seller@example.com',\n  ],\n  ['idempotency_key' => 'KG5LxwFBepaKHyUD']\n);",
    },
  ],
  'paginated-request': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl "https://api.yourdomain.com/v1/accounts?limit=3&starting_after=acct_z_1Nv0FGQ9RKHgCVdK" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst accounts = await zoneless.accounts.list({\n  limit: 3,\n  starting_after: 'acct_z_1Nv0FGQ9RKHgCVdK',\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\naccounts = client.v1.accounts.list({\n  "limit": 3,\n  "starting_after": "acct_z_1Nv0FGQ9RKHgCVdK",\n})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$accounts = $zoneless->accounts->all([\n  'limit' => 3,\n  'starting_after' => 'acct_z_1Nv0FGQ9RKHgCVdK',\n]);",
    },
  ],
  'expanded-request': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl "https://api.yourdomain.com/v1/prices/price_z_yXmLn04Bpw9Wbjx2?expand=product,product.default_price" \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY"',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst price = await zoneless.prices.retrieve(\n  'price_z_yXmLn04Bpw9Wbjx2',\n  {\n    expand: ['product', 'product.default_price'],\n  }\n);",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nprice = client.v1.prices.retrieve(\n  "price_z_yXmLn04Bpw9Wbjx2",\n  {"expand": ["product", "product.default_price"]},\n)',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$price = $zoneless->prices->retrieve(\n  'price_z_yXmLn04Bpw9Wbjx2',\n  [\n    'expand' => [\n      'product',\n      'product.default_price',\n    ],\n  ]\n);",
    },
  ],
  'unset-field': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/customers/cus_z_Hk2pV8sQ4nTbW7dM \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "description": ""\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst customer = await zoneless.customers.update(\n  'cus_z_Hk2pV8sQ4nTbW7dM',\n  {\n    description: '',\n  }\n);",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\ncustomer = client.v1.customers.update("cus_z_Hk2pV8sQ4nTbW7dM", {"description": ""})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$customer = $zoneless->customers->update(\n  'cus_z_Hk2pV8sQ4nTbW7dM',\n  ['description' => '']\n);",
    },
  ],
  'create-webhook-endpoint': [
    {
      id: 'curl',
      label: 'cURL',
      code: 'curl https://api.yourdomain.com/v1/webhook_endpoints \\\n  -H "x-api-key: sk_live_z_YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "url": "https://yoursite.com/webhook",\n    "enabled_events": [\n      "checkout.session.completed",\n      "invoice.paid",\n      "customer.subscription.updated"\n    ]\n  }\'',
    },
    {
      id: 'node',
      label: 'Node.js',
      code: "import { Zoneless } from '@zoneless/node';\nconst zoneless = new Zoneless('sk_live_z_YOUR_API_KEY', 'https://api.zoneless.com');\n\nconst webhookEndpoint = await zoneless.webhookEndpoints.create({\n  url: 'https://yoursite.com/webhook',\n  enabled_events: ['checkout.session.completed', 'invoice.paid', 'customer.subscription.updated'],\n});",
    },
    {
      id: 'python',
      label: 'Python',
      code: 'client = ZonelessClient("sk_live_z_YOUR_API_KEY", base_url="https://api.zoneless.com")\n\nwebhook_endpoint = client.v1.webhook_endpoints.create({\n  "url": "https://yoursite.com/webhook",\n  "enabled_events": [\n    "checkout.session.completed",\n    "invoice.paid",\n    "customer.subscription.updated",\n  ],\n})',
    },
    {
      id: 'php',
      label: 'PHP',
      code: "$zoneless = new \\Zoneless\\ZonelessClient([\n  'api_key' => 'sk_live_z_YOUR_API_KEY',\n  'api_base' => 'https://api.zoneless.com',\n]);\n\n$webhookEndpoint = $zoneless->webhookEndpoints->create([\n  'url' => 'https://yoursite.com/webhook',\n  'enabled_events' => [\n    'checkout.session.completed',\n    'invoice.paid',\n    'customer.subscription.updated',\n  ],\n]);",
    },
  ],
} satisfies Record<string, CodeTab[]>;
