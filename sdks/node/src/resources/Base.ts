import type {
  HttpClient,
  HttpMethod,
  RequestExtraOptions,
} from '../HttpClient';

/** The parameters of an operation that has none. */
export type NoParameters = Record<string, never>;

const OPTION_NAMES = [
  'headers',
  'idempotencyKey',
  'zonelessAccount',
  'stripeAccount',
];

/**
 * True for the options of a request passed where its parameters go, as in
 * `retrieve(id, { zonelessAccount })`. No operation has a parameter with the
 * name of an option.
 */
function IsOptions(value: object | undefined): value is RequestExtraOptions {
  const names = Object.keys(value ?? {});
  return names.length > 0 && names.every((name) => OPTION_NAMES.includes(name));
}

/**
 * Base class for all API resources.
 * Provides access to the HTTP client for making requests.
 */
export abstract class BaseResource {
  protected readonly client: HttpClient;

  constructor(client: HttpClient) {
    this.client = client;
  }

  /**
   * Sends the request of one operation. Its parameters are the query of a
   * GET and the body of anything else.
   */
  protected Send<T>(
    method: HttpMethod,
    path: string,
    params?: object,
    options?: RequestExtraOptions,
    indexedArrays?: string[]
  ): Promise<T> {
    const [sent, extra] =
      options === undefined && IsOptions(params)
        ? [undefined, params]
        : [params, options];
    return this.client.Request<T>({
      method,
      path,
      ...(method === 'GET'
        ? { query: sent, indexedArrays }
        : { body: sent ?? (method === 'POST' ? {} : undefined) }),
      headers: extra?.headers,
      idempotencyKey: method === 'POST' ? extra?.idempotencyKey : undefined,
      zonelessAccount: extra?.zonelessAccount ?? extra?.stripeAccount,
    });
  }
}
