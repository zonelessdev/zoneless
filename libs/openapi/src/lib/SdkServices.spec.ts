import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BuildSdkServices, SdkService } from './SdkServices';

const spec = JSON.parse(
  readFileSync(join(__dirname, '../../openapi.json'), 'utf8')
);
const { roots, all } = BuildSdkServices(spec);

/** `accounts.persons.create` for every method of a service and the ones below it. */
function Calls(services: SdkService<unknown>[], prefix = ''): string[] {
  return services.flatMap((service) => [
    ...service.methods.map(
      (method) => `${prefix}${service.attribute}.${method.name}`
    ),
    ...Calls(service.children, `${prefix}${service.attribute}.`),
  ]);
}

describe('BuildSdkServices', () => {
  const calls = Calls(roots);

  it('gives every operation of the spec one method', () => {
    // A path Stripe also serves an endpoint at has no method of its own.
    const operations = Object.entries(spec.paths).flatMap(([path, methods]) =>
      Object.entries(methods as Record<string, object>)
        .filter(([, operation]) => !('x-zoneless-alternative-to' in operation))
        .map(([method]) => `${method} ${path}`)
    );
    const placed = all.flatMap((service) =>
      service.methods.map((method) => `${method.httpMethod} ${method.path}`)
    );

    expect(placed.sort()).toEqual(operations.sort());
    expect(new Set(calls).size).toBe(calls.length);
  });

  it.each([
    ['a resource', 'customers.create'],
    ['a resource named in two words', 'invoice_items.list'],
    ['a namespace', 'checkout.sessions.create'],
    ['a resource below another', 'accounts.persons.update'],
    [
      'a resource below another that its paths name in two ways',
      'transfers.reversals.create',
    ],
    ['a list below an item', 'payment_links.line_items.list'],
    [
      'a list below an item in a namespace',
      'checkout.sessions.line_items.list',
    ],
    ['an action', 'payment_intents.cancel'],
    ['an action Stripe names differently', 'invoices.finalize_invoice'],
    ['a delete Stripe calls a cancel', 'subscriptions.cancel'],
    ['a resource with no collection', 'balance.retrieve'],
    ['an extension on a collection', 'payouts.build'],
    ['an extension with a hyphen in its path', 'topups.check_deposits'],
    ['an extension two segments deep', 'billing.monitor_status'],
  ])('places %s', (_, call) => {
    expect(calls).toContain(call);
  });

  it('says what each method returns and which IDs it takes', () => {
    const persons = all.find((service) => service.attribute === 'persons');
    const list = persons?.methods.find((method) => method.name === 'list');
    const remove = persons?.methods.find((method) => method.name === 'delete');

    expect(persons).toMatchObject({ kind: 'resource', component: 'Person' });
    expect(persons?.parent?.attribute).toBe('accounts');
    expect(list).toMatchObject({
      component: 'Person',
      isList: true,
      pathParams: ['account'],
    });
    // A deleted object is its resource, with `deleted` set.
    expect(remove).toMatchObject({
      component: 'Person',
      isList: false,
      pathParams: ['account', 'person'],
    });
  });

  it('marks the services that only group or only list', () => {
    const kinds = Object.fromEntries(
      all.map((service) => [service.attribute, service.kind])
    );

    expect(kinds).toMatchObject({
      checkout: 'namespace',
      identity: 'namespace',
      sessions: 'resource',
      line_items: 'list',
      amount_details_line_items: 'list',
    });
  });
});
