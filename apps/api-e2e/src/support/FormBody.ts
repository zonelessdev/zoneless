/**
 * Writes a request body as Stripe's clients do: as a form, with brackets for
 * what is nested. `{ items: [{ quantity: 2 }] }` is `items[0][quantity]=2`.
 *
 * The suite sends every body this way when `E2E_FORM_BODIES` is `true`, to
 * check that the API reads a form as it reads the JSON it stands for.
 */

export const FORM_CONTENT_TYPE = 'application/x-www-form-urlencoded';

export const SENDS_FORMS = process.env['E2E_FORM_BODIES'] === 'true';

function Pairs(value: unknown, key: string): string[] {
  // An empty value is how a form unsets a field.
  if (value === null) {
    return [`${encodeURIComponent(key)}=`];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => Pairs(item, `${key}[${index}]`));
  }
  if (typeof value === 'object') {
    return Object.entries(value)
      .filter(([, item]) => item !== undefined)
      .flatMap(([name, item]) => Pairs(item, key ? `${key}[${name}]` : name));
  }
  return [`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`];
}

export function FormEncode(body: object): string {
  return Pairs(body, '').join('&');
}
