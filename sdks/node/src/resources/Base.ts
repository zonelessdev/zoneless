import type {
  HttpClient,
  HttpMethod,
  RequestExtraOptions,
} from '../HttpClient';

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
    return this.client.Request<T>({
      method,
      path,
      ...(method === 'GET'
        ? { query: params, indexedArrays }
        : { body: params ?? (method === 'POST' ? {} : undefined) }),
      headers: options?.headers,
      idempotencyKey: method === 'POST' ? options?.idempotencyKey : undefined,
      zonelessAccount: options?.zonelessAccount,
    });
  }
}
