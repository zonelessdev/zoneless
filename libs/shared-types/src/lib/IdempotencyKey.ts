export interface IdempotencyKey {
  /** The account that sent the idempotency key, then the key, joined by a colon. */
  id: string;
  /** Whether the first request with this key is still running, completed, or failed. */
  status: 'processing' | 'completed' | 'error';
  /**
   * HTTP status code of the saved response.
   * @integer
   */
  statusCode?: number;
  /** Headers of the saved response. */
  headers?: Record<string, number | string | string[] | undefined>;
  /** Body of the saved response. */
  responseBody?: unknown;
  /**
   * Unix timestamp in seconds when the idempotency key was created.
   * @timestamp
   */
  createdAt: number;
  /**
   * Unix timestamp in seconds when processing completed.
   * @timestamp
   */
  completedAt?: number;
  /** Path of the request the key was used with. */
  path: string;
  /** HTTP method of the request the key was used with. */
  method: string;
  /** A hash of the parameters of the request the key was used with. */
  parameters?: string;
  /** The account that made the request. */
  account?: string;
  /** The error message, when the request failed. */
  error?: string;
}
