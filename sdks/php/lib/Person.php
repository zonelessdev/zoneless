<?php

// File generated from the OpenAPI spec. Do not edit.

namespace Zoneless;

/**
 * Person object representing an individual associated with an account.
 *
 * @property string $account The account the person is associated with.
 * @property null|\Zoneless\ZonelessObject $address The person's address.
 * @property int $created Time at which the object was created. Measured in seconds since the Unix epoch.
 * @property null|\Zoneless\ZonelessObject $dob The person's date of birth.
 * @property null|string $email The person's email address.
 * @property null|string $first_name The person's first name.
 * @property null|\Zoneless\ZonelessObject $future_requirements Information about the upcoming new requirements for this person, including what information needs to be collected, and by when.
 * @property string $id Unique identifier for the object. Zoneless person IDs are prefixed with `person_z_`.
 * @property bool $id_number_provided Whether the person's `id_number` was provided. True if the full ID number was provided (e.g., a social security number in the U.S.).
 * @property null|string $last_name The person's last name.
 * @property \Zoneless\ZonelessObject $metadata Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
 * @property string $object String representing the object's type. Objects of the same type share the same value.
 * @property null|string $phone The person's phone number.
 * @property string $platform_account The platform account that owns this resource. For connected account resources, this is the platform's account ID. For the platform's own resources, this equals the account field (self-referential).
 * @property \Zoneless\ZonelessObject $relationship Describes the person's relationship to the account's legal entity.
 * @property null|\Zoneless\ZonelessObject $requirements Information about the requirements for this person, including what information needs to be collected, and by when.
 * @property bool $ssn_last_4_provided Whether the last four digits of the person's Social Security number have been provided (U.S. only).
 * @property \Zoneless\ZonelessObject $verification Verification information for a person.
 */
class Person extends ApiResource
{
    public const OBJECT_NAME = 'person';
}
