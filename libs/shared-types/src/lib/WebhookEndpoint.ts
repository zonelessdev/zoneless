/**
 * Webhook endpoint configuration.
 * Platforms can create multiple webhook endpoints to receive events.
 *
 * Related guide: [Setting up webhooks](https://docs.stripe.com/webhooks/configure)
 */
export interface WebhookEndpoint {
  /** Unique identifier for the object. Zoneless webhook endpoint IDs are prefixed with `we_z_`. */
  id: string;
  /**
   * String representing the object's type. Objects of the same type share the same value. Always `webhook_endpoint`.
   */
  object: 'webhook_endpoint';
  /** The API version events are rendered as for this webhook endpoint. */
  api_version: string | null;
  /**
   * The ID of the associated Connect application. Currently always `null` as OAuth applications are not yet supported.
   */
  application: string | null;
  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   * @timestamp
   */
  created: number;
  /** An optional description of what the webhook is used for. */
  description: string | null;
  /**
   * The list of events to enable for this endpoint. `['*']` indicates that all events are enabled.
   */
  enabled_events: string[];
  /** Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode. */
  livemode: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata: Record<string, string>;
  /**
   * The endpoint's secret, used to generate webhook signatures. **Only returned at creation.** See [Webhooks](https://docs.zoneless.com/webhooks) for information on verifying webhook signatures.
   */
  secret?: string;
  /**
   * The status of the webhook.
   * @value enabled The webhook endpoint is active and will receive events.
   * @value disabled The webhook endpoint is disabled and will not receive events.
   */
  status: 'enabled' | 'disabled';
  /** The URL of the webhook endpoint. Must use HTTPS in production. */
  url: string;
  /**
   * The platform account that owns this resource.
   * @zoneless_extension
   */
  platform_account: string;
}

/**
 * Internal storage representation of a webhook endpoint.
 * Extends the public API type with internal fields needed for multi-tenancy.
 * @internal
 */
export interface WebhookEndpointRecord extends WebhookEndpoint {
  /** The account this webhook endpoint belongs to (internal field, not returned in API) */
  account: string;
  /** The endpoint's signing secret, kept for signing deliveries. */
  secret: string;
}

/**
 * Response returned when a webhook endpoint is deleted.
 */
export interface WebhookEndpointDeletedResponse {
  /** The ID of the deleted webhook endpoint */
  id: string;
  /** String representing the object's type */
  object: 'webhook_endpoint';
  /** Whether the webhook endpoint was deleted */
  deleted: true;
}
