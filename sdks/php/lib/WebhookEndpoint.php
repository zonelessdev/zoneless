<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Webhook endpoint configuration. Platforms can create multiple webhook
 * endpoints to receive events.
 *
 * Related guide: [Setting up
 * webhooks](https://docs.stripe.com/webhooks/configure)
 *
 * @property null|string $api_version The API version events are rendered as for this webhook endpoint.
 * @property null|string $application The ID of the associated Connect application. Currently always `null` as OAuth applications are not yet supported.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|string $description An optional description of what the webhook is used for.
 * @property string[] $enabled_events The list of events to enable for this endpoint. `['*']` indicates that all events are enabled.
 * @property string $id Unique identifier for the object. Zoneless webhook endpoint IDs are prefixed with `we_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value. Always `webhook_endpoint`.
 * @property string $platform_account The platform account that owns this resource.
 * @property string $secret The endpoint's secret, used to generate webhook signatures. **Only returned at creation.** See [Webhooks](https://docs.zoneless.com/webhooks) for information on verifying webhook signatures.
 * @property string $status The status of the webhook.
 * @property string $url The URL of the webhook endpoint. Must use HTTPS in production.
 */
class WebhookEndpoint extends ApiResource
{
    public const OBJECT_NAME = 'webhook_endpoint';
}
