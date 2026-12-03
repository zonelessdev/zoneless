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
 * `accounts.createLoginLink`. In the Node SDK a service below a resource is
 * a set of methods on that resource: `accounts.persons.create` is
 * `accounts.createPerson`, and `payment_links.line_items.list` is
 * `paymentLinks.listLineItems`.
 */
export function NodeCall<TOperation>(
  service: SdkService<TOperation>,
  method: SdkMethod<TOperation>
): string {
  const chain = Chain(service);
  const isOnParent = service.parent && service.parent.kind !== 'namespace';
  const owner = (isOnParent ? chain.slice(0, -1) : chain)
    .map(({ attribute }) => LowerCamel(attribute))
    .join('.');
  if (!isOnParent) {
    return `${owner}.${
      method.name === 'delete' ? 'del' : LowerCamel(method.name)
    }`;
  }
  const noun =
    method.name === 'list' ? service.attribute : Singular(service.attribute);
  return `${owner}.${LowerCamel(method.name)}${Camel(noun)}`;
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
