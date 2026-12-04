import type { SdkMethod, SdkService } from './SdkServices';

/**
 * How each SDK spells the method for an operation. The docs' examples and the
 * SDKs' own tests both read it from here.
 */

/** `LineItems` for `line_items`. */
export function Camel(snake: string): string {
  return snake
    .split(/[_\s-]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

/** `lineItems` for `line_items`. */
export function LowerCamel(snake: string): string {
  const camel = Camel(snake);
  return camel.charAt(0).toLowerCase() + camel.slice(1);
}

export function Singular(plural: string): string {
  return plural.replace(/ies$/, 'y').replace(/s$/, '');
}

function Chain<TOperation>(
  service: SdkService<TOperation>
): SdkService<TOperation>[] {
  return service.parent ? [...Chain(service.parent), service] : [service];
}

/**
 * Where a method sits in an SDK that puts a service below a resource on that
 * resource: `accounts.persons.create` is a method of `accounts`, named for
 * the `person` it creates. `noun` is empty for a method of the service itself.
 */
function OnResource<TOperation>(
  service: SdkService<TOperation>,
  method: SdkMethod<TOperation>
): { owner: string[]; noun: string } {
  const chain = Chain(service);
  const isOnParent = service.parent && service.parent.kind !== 'namespace';
  const noun =
    method.name === 'list' ? service.attribute : Singular(service.attribute);
  return {
    owner: (isOnParent ? chain.slice(0, -1) : chain).map(({ attribute }) =>
      LowerCamel(attribute)
    ),
    noun: isOnParent ? Camel(noun) : '',
  };
}

/**
 * `accounts.createLoginLink`. In the Node SDK a service below a resource is
 * a set of methods on that resource: `accounts.persons.create` is
 * `accounts.createPerson`, and `payment_links.line_items.list` is
 * `paymentLinks.listLineItems`.
 */
export function NodeCall<TOperation>(
  service: SdkService<TOperation>,
  method: SdkMethod<TOperation>
): string {
  const { owner, noun } = OnResource(service, method);
  const verb =
    method.name === 'delete' && !noun ? 'del' : LowerCamel(method.name);
  return `${owner.join('.')}.${verb}${noun}`;
}

/**
 * `accounts->createPerson`, below the PHP client. The PHP SDK places a method
 * where the Node SDK does, and calls a list `all`:
 * `paymentLinks->allLineItems`.
 */
export function PhpCall<TOperation>(
  service: SdkService<TOperation>,
  method: SdkMethod<TOperation>
): string {
  const { owner, noun } = OnResource(service, method);
  const verb = method.name === 'list' ? 'all' : LowerCamel(method.name);
  return `${owner.join('->')}->${verb}${noun}`;
}

/** `accounts.persons.create`, below the Python client's `v1`. */
export function PythonCall<TOperation>(
  service: SdkService<TOperation>,
  method: SdkMethod<TOperation>
): string {
  return [
    ...Chain(service).map(({ attribute }) => attribute),
    method.name,
  ].join('.');
}
