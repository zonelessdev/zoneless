import type { ListResponse } from '@zoneless/shared-types';
import type {
  HttpClient,
  HttpMethod,
  RequestExtraOptions,
} from '../HttpClient';
import { type ApiListPromise, ListPromise } from '../ListPromise';

/** The parameters of an operation that has none. */
export type NoParameters = Record<string, never>;

const OPTION_NAMES = [
  'headers',
  'idempotencyKey',
  'zonelessAccount',
  'stripeAccount',
  'maxNetworkRetries',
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

/** The parameters and the options of a call, wherever its options were given. */
function SplitOptions(
  params?: object,
  options?: RequestExtraOptions
): [object | undefined, RequestExtraOptions | undefined] {
  return options === undefined && IsOptions(params)
    ? [undefined, params]
    : [params, options];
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
    const [sent, extra] = SplitOptions(params, options);
    return this.client.Request<T>({
      method,
      path,
      ...(method === 'GET'
        ? { query: sent, indexedArrays }
        : { body: sent ?? (method === 'POST' ? {} : undefined) }),
      headers: extra?.headers,
      idempotencyKey: method === 'POST' ? extra?.idempotencyKey : undefined,
      zonelessAccount: extra?.zonelessAccount ?? extra?.stripeAccount,
      maxNetworkRetries: extra?.maxNetworkRetries,
    });
  }

  /** Requests a list. The promise it returns can also walk every page. */
  protected SendList<T>(
    path: string,
    params?: object,
    options?: RequestExtraOptions,
    indexedArrays?: string[]
  ): ApiListPromise<T> {
    const [sent, extra] = SplitOptions(params, options);
    // Options are always passed on, so that a page's parameters are not taken for them.
    return ListPromise<T>(sent, (page) =>
      this.Send<ListResponse<T>>('GET', path, page, extra ?? {}, indexedArrays)
    );
  }
}
