import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ApiOperation } from '../OpenApi';
import { CHARGE_OPERATIONS } from './charges';
import { CHECKOUT_SESSION_OPERATIONS } from './checkoutSessions';
import { CUSTOMER_OPERATIONS } from './customers';
import { INVOICE_ITEM_OPERATIONS } from './invoiceItems';
import { INVOICE_OPERATIONS } from './invoices';
import { PAYMENT_INTENT_OPERATIONS } from './paymentIntents';
import { PAYMENT_LINK_OPERATIONS } from './paymentLinks';
import { PRICE_OPERATIONS } from './prices';
import { PRODUCT_OPERATIONS } from './products';
import { SUBSCRIPTION_ITEM_OPERATIONS } from './subscriptionItems';
import { SUBSCRIPTION_OPERATIONS } from './subscriptions';

const ROUTES_DIR = join(__dirname, '../../../../../apps/api/src/routes');

const RESOURCES: {
  routeFile: string;
  mountPath: string;
  operations: ApiOperation[];
}[] = [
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
    routeFile: 'subscriptionItems.routes.ts',
    mountPath: '/v1/subscription_items',
    operations: SUBSCRIPTION_ITEM_OPERATIONS,
  },
  {
    routeFile: 'subscriptions.routes.ts',
    mountPath: '/v1/subscriptions',
    operations: SUBSCRIPTION_OPERATIONS,
  },
];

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

describe('operations', () => {
  it.each(RESOURCES)(
    'declare exactly the routes in $routeFile',
    ({ routeFile, mountPath, operations }) => {
      const declared = operations
        .map((operation) => Endpoint(operation.method, operation.path))
        .sort();

      expect(declared).toEqual(RouteEndpoints(routeFile, mountPath));
    }
  );
});
