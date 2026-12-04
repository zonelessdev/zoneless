import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeCall, PhpCall, PythonCall } from './SdkCalls';
import { BuildSdkServices } from './SdkServices';

const spec = JSON.parse(
  readFileSync(join(__dirname, '../../openapi.json'), 'utf8')
);

/** The Node, Python and PHP call of the operation at a path. */
function CallsOf(httpMethod: string, path: string): string[] {
  for (const service of BuildSdkServices(spec).all) {
    const method = service.methods.find(
      (each) => each.httpMethod === httpMethod && each.path === path
    );
    if (method) {
      return [
        NodeCall(service, method),
        PythonCall(service, method),
        PhpCall(service, method),
      ];
    }
  }
  throw new Error(`No operation at ${httpMethod} ${path}`);
}

describe('The call of an operation in each SDK', () => {
  it.each([
    [
      'post',
      '/v1/customers',
      'customers.create',
      'customers.create',
      'customers->create',
    ],
    [
      'delete',
      '/v1/customers/{customer}',
      'customers.del',
      'customers.delete',
      'customers->delete',
    ],
    [
      'post',
      '/v1/checkout/sessions',
      'checkout.sessions.create',
      'checkout.sessions.create',
      'checkout->sessions->create',
    ],
    [
      'post',
      '/v1/accounts/{account}/persons',
      'accounts.createPerson',
      'accounts.persons.create',
      'accounts->createPerson',
    ],
    [
      'get',
      '/v1/accounts/{account}/external_accounts',
      'accounts.listExternalAccounts',
      'accounts.external_accounts.list',
      'accounts->allExternalAccounts',
    ],
    [
      'get',
      '/v1/payment_links/{payment_link}/line_items',
      'paymentLinks.listLineItems',
      'payment_links.line_items.list',
      'paymentLinks->allLineItems',
    ],
    [
      'post',
      '/v1/invoices/{invoice}/finalize',
      'invoices.finalizeInvoice',
      'invoices.finalize_invoice',
      'invoices->finalizeInvoice',
    ],
  ])('%s %s is %s, %s and %s', (httpMethod, path, ...calls) => {
    expect(CallsOf(httpMethod, path)).toEqual(calls);
  });
});
