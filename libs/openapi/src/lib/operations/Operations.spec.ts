import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ApiOperation } from '../OpenApi';
import { OPERATIONS } from './index';
import { ACCOUNT_LINK_OPERATIONS } from './accountLinks';
import { ACCOUNT_OPERATIONS } from './accounts';
import { BALANCE_OPERATIONS, BALANCE_TRANSACTION_OPERATIONS } from './balance';
import { BILLING_OPERATIONS } from './billing';
import { CHARGE_OPERATIONS } from './charges';
import { CHECKOUT_SESSION_OPERATIONS } from './checkoutSessions';
import { COUPON_OPERATIONS } from './coupons';
import { CUSTOMER_OPERATIONS } from './customers';
import { EVENT_OPERATIONS } from './events';
import { EXTERNAL_ACCOUNT_OPERATIONS } from './externalAccounts';
import { IDENTITY_VERIFICATION_SESSION_OPERATIONS } from './identityVerificationSessions';
import { INVOICE_ITEM_OPERATIONS } from './invoiceItems';
import { INVOICE_OPERATIONS } from './invoices';
import { LOGIN_LINK_OPERATIONS } from './loginLinks';
import { PAYMENT_INTENT_OPERATIONS } from './paymentIntents';
import { PAYMENT_LINK_OPERATIONS } from './paymentLinks';
import { PAYOUT_OPERATIONS } from './payouts';
import { PERSON_OPERATIONS } from './persons';
import { PRICE_OPERATIONS } from './prices';
import { PRODUCT_OPERATIONS } from './products';
import { PROMOTION_CODE_OPERATIONS } from './promotionCodes';
import { REFUND_OPERATIONS } from './refunds';
import { SUBSCRIPTION_ITEM_OPERATIONS } from './subscriptionItems';
import { SUBSCRIPTION_OPERATIONS } from './subscriptions';
import { TAX_ID_OPERATIONS } from './taxIds';
import { TOPUP_OPERATIONS } from './topups';
import { TRANSFER_REVERSAL_OPERATIONS } from './transferReversals';
import { TRANSFER_OPERATIONS } from './transfers';
import { WEBHOOK_ENDPOINT_OPERATIONS } from './webhookEndpoints';

const ROUTES_DIR = join(__dirname, '../../../../../apps/api/src/routes');

const RESOURCES: {
  routeFile: string;
  mountPath: string;
  operations: ApiOperation[];
  /** Routes that exist only for the dashboard, so are left out of the spec. */
  internal?: string[];
}[] = [
  {
    routeFile: 'accountLinks.routes.ts',
    mountPath: '/v1/account_links',
    operations: ACCOUNT_LINK_OPERATIONS,
  },
  {
    routeFile: 'accounts.routes.ts',
    mountPath: '/v1/accounts',
    operations: ACCOUNT_OPERATIONS,
    internal: [
      'get /v1/accounts/search',
      'post /v1/accounts/{}/agree_terms',
      'post /v1/accounts/{}/approve_identity',
      'post /v1/accounts/{}/charges_enabled',
      'post /v1/accounts/{}/payouts_enabled',
      'post /v1/accounts/{}/refresh_identity',
    ],
  },
  {
    routeFile: 'balance.routes.ts',
    mountPath: '/v1/balance',
    operations: BALANCE_OPERATIONS,
    internal: ['get /v1/balance/details', 'post /v1/balance/sync'],
  },
  {
    routeFile: 'balanceTransactions.routes.ts',
    mountPath: '/v1/balance_transactions',
    operations: BALANCE_TRANSACTION_OPERATIONS,
  },
  {
    routeFile: 'billing.routes.ts',
    mountPath: '/v1/billing',
    operations: BILLING_OPERATIONS,
    internal: ['post /v1/billing/run'],
  },
  {
    routeFile: 'charges.routes.ts',
    mountPath: '/v1/charges',
    operations: CHARGE_OPERATIONS,
  },
  {
    routeFile: 'checkoutSessions.routes.ts',
    mountPath: '/v1/checkout/sessions',
    operations: CHECKOUT_SESSION_OPERATIONS,
  },
  {
    routeFile: 'coupons.routes.ts',
    mountPath: '/v1/coupons',
    operations: COUPON_OPERATIONS,
  },
  {
    routeFile: 'events.routes.ts',
    mountPath: '/v1/events',
    operations: EVENT_OPERATIONS,
  },
  {
    routeFile: 'externalAccounts.routes.ts',
    mountPath: '/v1/accounts',
    operations: EXTERNAL_ACCOUNT_OPERATIONS,
  },
  {
    routeFile: 'payouts.routes.ts',
    mountPath: '/v1/payouts',
    operations: PAYOUT_OPERATIONS,
  },
  {
    routeFile: 'persons.routes.ts',
    mountPath: '/v1/accounts',
    operations: PERSON_OPERATIONS,
  },
  {
    routeFile: 'loginLinks.routes.ts',
    mountPath: '/v1/accounts',
    operations: LOGIN_LINK_OPERATIONS,
  },
  {
    routeFile: 'paymentIntents.routes.ts',
    mountPath: '/v1/payment_intents',
    operations: PAYMENT_INTENT_OPERATIONS,
  },
  {
    routeFile: 'customers.routes.ts',
    mountPath: '/v1/customers',
    operations: CUSTOMER_OPERATIONS,
  },
  {
    routeFile: 'identityVerificationSessions.routes.ts',
    mountPath: '/v1/identity/verification_sessions',
    operations: IDENTITY_VERIFICATION_SESSION_OPERATIONS,
  },
  {
    routeFile: 'invoiceItems.routes.ts',
    mountPath: '/v1/invoiceitems',
    operations: INVOICE_ITEM_OPERATIONS,
  },
  {
    routeFile: 'invoices.routes.ts',
    mountPath: '/v1/invoices',
    operations: INVOICE_OPERATIONS,
  },
  {
    routeFile: 'paymentLinks.routes.ts',
    mountPath: '/v1/payment_links',
    operations: PAYMENT_LINK_OPERATIONS,
  },
  {
    routeFile: 'prices.routes.ts',
    mountPath: '/v1/prices',
    operations: PRICE_OPERATIONS,
  },
  {
    routeFile: 'products.routes.ts',
    mountPath: '/v1/products',
    operations: PRODUCT_OPERATIONS,
  },
  {
    routeFile: 'promotionCodes.routes.ts',
    mountPath: '/v1/promotion_codes',
    operations: PROMOTION_CODE_OPERATIONS,
  },
  {
    routeFile: 'refunds.routes.ts',
    mountPath: '/v1/refunds',
    operations: REFUND_OPERATIONS,
  },
  {
    routeFile: 'subscriptionItems.routes.ts',
    mountPath: '/v1/subscription_items',
    operations: SUBSCRIPTION_ITEM_OPERATIONS,
  },
  {
    routeFile: 'subscriptions.routes.ts',
    mountPath: '/v1/subscriptions',
    operations: SUBSCRIPTION_OPERATIONS,
  },
  {
    routeFile: 'taxIds.routes.ts',
    mountPath: '/v1/customers',
    operations: TAX_ID_OPERATIONS,
  },
  {
    routeFile: 'topups.routes.ts',
    mountPath: '/v1/topups',
    operations: TOPUP_OPERATIONS,
    internal: ['get /v1/topups/monitor/status', 'post /v1/topups/poll'],
  },
  {
    routeFile: 'transfers.routes.ts',
    mountPath: '/v1/transfers',
    operations: TRANSFER_OPERATIONS,
  },
  {
    routeFile: 'transferReversals.routes.ts',
    mountPath: '/v1/transfers',
    operations: TRANSFER_REVERSAL_OPERATIONS,
  },
  {
    routeFile: 'webhookEndpoints.routes.ts',
    mountPath: '/v1/webhook_endpoints',
    operations: WEBHOOK_ENDPOINT_OPERATIONS,
  },
];

/**
 * Route files with no operations in the spec: what the dashboard, the hosted
 * pages, an operator and the test helpers call. A resource of the public API
 * goes in `RESOURCES`.
 */
const UNDECLARED_ROUTE_FILES: { routeFile: string; mountPath: string }[] = [
  { routeFile: 'apiKeys.routes.ts', mountPath: '/v1/api_keys' },
  { routeFile: 'config.routes.ts', mountPath: '/v1/config' },
  { routeFile: 'exchange.routes.ts', mountPath: '/v1/auth' },
  {
    routeFile: 'identityWebhooks.routes.ts',
    mountPath: '/v1/identity/webhooks',
  },
  { routeFile: 'operator.routes.ts', mountPath: '/v1/operator' },
  { routeFile: 'paymentPages.routes.ts', mountPath: '/v1/payment_pages' },
  { routeFile: 'reporting.routes.ts', mountPath: '/v1/reporting' },
  { routeFile: 'setup.routes.ts', mountPath: '/v1/setup' },
  { routeFile: 'telemetry.routes.ts', mountPath: '/v1/telemetry' },
  { routeFile: 'testHelpers.routes.ts', mountPath: '/v1/test_helpers' },
  {
    routeFile: 'webhookDeliveries.routes.ts',
    mountPath: '/v1/webhook_deliveries',
  },
];

const ROUTE_FILES = [...RESOURCES, ...UNDECLARED_ROUTE_FILES];

const SUMMARIES = new Map(
  OPERATIONS.map(({ method, path, summary }) => [
    Endpoint(method, path),
    summary,
  ])
);

function Endpoint(method: string, path: string): string {
  const normalized = path.replace(/:\w+|\{\w+\}/g, '{}').replace(/\/$/, '');
  return `${method} ${normalized}`;
}

function RouteEndpoints(routeFile: string, mountPath: string): string[] {
  const source = readFileSync(join(ROUTES_DIR, routeFile), 'utf8');
  const routes = source.matchAll(
    /router\.(get|post|put|patch|delete)\(\s*['"]([^'"]+)['"]/g
  );
  return [...routes]
    .map(([, method, path]) => Endpoint(method, `${mountPath}${path}`))
    .sort();
}

/** Each route of a file, with the lines of the comment above it. */
function RouteComments(
  routeFile: string,
  mountPath: string
): { title: string; summary: string | undefined; lines: string[] }[] {
  const source = readFileSync(join(ROUTES_DIR, routeFile), 'utf8');
  const routes = source.matchAll(
    /(?:^\/\*\*\n((?: \*.*\n)*?) \*\/\n)?^router\.(get|post|put|patch|delete)\(\s*['"]([^'"]+)['"]/gm
  );
  return [...routes].map(([, comment = '', method, path]) => {
    const route = `${mountPath}${path}`.replace(/\/$/, '');
    return {
      title: `${method.toUpperCase()} ${route}`,
      summary: SUMMARIES.get(Endpoint(method, route)),
      lines: comment
        .split('\n')
        .slice(0, -1)
        .map((line) => line.replace(/^ \* ?/, '')),
    };
  });
}

describe('operations', () => {
  it('list every route file, as a resource or as one the spec leaves out', () => {
    const listed = ROUTE_FILES.map(({ routeFile }) => routeFile);

    expect(listed.sort()).toEqual(
      readdirSync(ROUTES_DIR)
        .filter((file) => file.endsWith('.routes.ts'))
        .sort()
    );
  });

  it('are all in the list the spec is built from', () => {
    const InSpec = ({ method, path }: ApiOperation) => Endpoint(method, path);

    expect(OPERATIONS.map(InSpec).sort()).toEqual(
      RESOURCES.flatMap(({ operations }) => operations.map(InSpec)).sort()
    );
  });

  it.each(RESOURCES)(
    'declare or exclude every route in $routeFile',
    ({ routeFile, mountPath, operations, internal = [] }) => {
      const declared = operations.map((operation) =>
        Endpoint(operation.method, operation.path)
      );

      expect([...declared, ...internal].sort()).toEqual(
        RouteEndpoints(routeFile, mountPath)
      );
    }
  );

  it.each(RESOURCES)(
    'answer with 200 from every route in $routeFile that succeeds',
    ({ routeFile }) => {
      const source = readFileSync(join(ROUTES_DIR, routeFile), 'utf8');

      expect(source).not.toMatch(/status\(2(?!00)\d\d\)/);
    }
  );
});

describe('the comment above a route', () => {
  // A route in the spec takes its second line from its operation's `summary`.
  // One the spec leaves out says what it does in a line of its own.
  it.each(ROUTE_FILES)(
    'is its method and path, then the summary of its operation, in $routeFile',
    ({ routeFile, mountPath }) => {
      const routes = RouteComments(routeFile, mountPath);

      expect(routes.map(({ lines }) => lines.slice(0, 2))).toEqual(
        routes.map(({ title, summary, lines }) => [
          title,
          summary ?? (lines[1] || 'What the route does'),
        ])
      );
    }
  );

  // What a request takes and returns is in the schema and the spec, and the
  // docs are built from those. More lines are for a why the code cannot say.
  it.each(ROUTE_FILES)(
    'has no link and no list of parameters in $routeFile',
    ({ routeFile, mountPath }) => {
      const more = RouteComments(routeFile, mountPath).flatMap(({ lines }) =>
        lines.slice(2)
      );

      expect(
        more.filter((line) => /https?:\/\/|^\s*(-|\d+\.) /.test(line))
      ).toEqual([]);
    }
  );
});
