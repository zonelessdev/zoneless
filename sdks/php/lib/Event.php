<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * @property null|string $account The connected account that originates the event.
 * @property null|string $api_version The API version used to render `data` when the event was created.
 * @property null|string $context Authentication context needed to fetch the event or related object.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property \Zoneless\ZonelessObject $data Object containing data associated with the event.
 * @property string $id Unique identifier for the object. Zoneless event IDs are prefixed with `evt_z_`.
 * @property bool $livemode Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
 * @property string $object String representing the object's type. Objects of the same type share the same value. Always `event`.
 * @property int $pending_webhooks Number of webhooks that haven't been successfully delivered (for example, to return a 2xx response) to the URLs you specify.
 * @property string $platform_account The platform account that owns this resource.
 * @property null|\Zoneless\ZonelessObject $request Information on the API request that triggers the event.
 * @property string $type Description of the event (for example, `account.updated` or `payout.paid`). See the [types of events](https://docs.zoneless.com/events/types).
 */
class Event extends ApiResource
{
    public const OBJECT_NAME = 'event';
}
