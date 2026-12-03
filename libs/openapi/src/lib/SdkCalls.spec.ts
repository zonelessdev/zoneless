import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeCall, PythonCall } from './SdkCalls';
import { BuildSdkServices } from './SdkServices';

const spec = JSON.parse(
  readFileSync(join(__dirname, '../../openapi.json'), 'utf8')
);

/** The Node and Python call of the operation at a path. */
function CallsOf(httpMethod: string, path: string): [string, string] {
  for (const service of BuildSdkServices(spec).all) {
    const method = service.methods.find(
      (each) => each.httpMethod === httpMethod && each.path === path
    );
    if (method) {
      return [NodeCall(service, method), PythonCall(service, method)];
    }
  }
  throw new Error(`No operation at ${httpMethod} ${path}`);
}

describe('The call of an operation in each SDK', () => {
  it.each([
    ['post', '/v1/customers', 'customers.create', 'customers.create'],
    ['delete', '/v1/customers/{customer}', 'customers.del', 'customers.delete'],
    [
      'post',
      '/v1/checkout/sessions',
      'checkout.sessions.create',
      'checkout.sessions.create',
    ],
    [
      'post',
      '/v1/accounts/{account}/persons',
      'accounts.createPerson',
      'accounts.persons.create',
    ],
    [
      'get',
      '/v1/accounts/{account}/external_accounts',
      'accounts.listExternalAccounts',
      'accounts.external_accounts.list',
    ],
    [
      'get',
      '/v1/payment_links/{payment_link}/line_items',
      'paymentLinks.listLineItems',
      'payment_links.line_items.list',
    ],
    [
      'post',
      '/v1/invoices/{invoice}/finalize',
      'invoices.finalizeInvoice',
      'invoices.finalize_invoice',
    ],
  ])('%s %s is %s and %s', (httpMethod, path, node, python) => {
    expect(CallsOf(httpMethod, path)).toEqual([node, python]);
  });
});
