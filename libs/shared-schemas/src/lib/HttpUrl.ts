/**
 * True for a URL of the `http` or `https` scheme. A URL that a browser is
 * sent to or a server fetches has to be one of these: a `javascript:` or
 * `data:` URL is a valid URL too, and runs where it is opened.
 */
export function IsHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

export const HTTP_URL_MESSAGE = 'Must be a URL that starts with http or https';
