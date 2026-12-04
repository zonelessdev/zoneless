# Zoneless PHP SDK

The PHP client for the [Zoneless](https://docs.zoneless.com) API. Zoneless is an open-source payments platform that settles in USDC on Solana.

The SDK has the same shape as Stripe's PHP SDK: the same services, method names, arguments, objects and exceptions. An integration written for `\Stripe\StripeClient` moves over by changing `Stripe` to `Zoneless` in the names it uses, and how it builds the client.

This is an early version. It has the customers service, and is not on Packagist yet. The other services follow.

It needs PHP 8.1 or later, with the `curl` and `json` extensions.

## Usage

```php
$client = new \Zoneless\ZonelessClient([
    'api_key' => 'sk_z_...',
    'api_base' => 'https://api.example.com',
]);

$customer = $client->customers->create(['email' => 'ana@example.com']);
echo $customer->id;

foreach ($client->customers->all(['limit' => 50])->autoPagingIterator() as $customer) {
    echo $customer->email;
}
```

`api_base` is the address of your Zoneless API. There is no default.

Every method takes its IDs, then an array of parameters, then an array of options. An object reads by property (`$customer->email`) or by key (`$customer['email']`), and `toArray()` gives it as plain arrays.

## Request options

Use the options to act as a connected account, or to retry a request safely with an idempotency key:

```php
$client->customers->create(
    ['email' => 'ana@example.com'],
    ['zoneless_account' => 'acct_z_...', 'idempotency_key' => 'customer-ana']
);
```

`stripe_account` is accepted as another name for `zoneless_account`, in the options and in the settings of the client.

## Errors

A request that fails throws an exception whose class says what went wrong. All of them extend `\Zoneless\Exception\ApiErrorException`:

```php
try {
    $client->customers->retrieve('cus_z_missing');
} catch (\Zoneless\Exception\InvalidRequestException $e) {
    echo $e->getHttpStatus();   // 404
    echo $e->getError()->type;  // "resource_missing"
    echo $e->getMessage();      // "Customer not found"
}
```

The classes are `InvalidRequestException`, `AuthenticationException`, `PermissionException`, `RateLimitException`, `IdempotencyException`, `UnknownApiErrorException` for an error on the API's side, and `ApiConnectionException` when the request never reached the API.

## Webhooks

```php
$event = \Zoneless\Webhook::constructEvent(
    $payload,
    $_SERVER['HTTP_ZONELESS_SIGNATURE'],
    $endpointSecret
);

if ('customer.created' === $event->type) {
    $customer = $event->data->object;
}
```

`constructEvent` throws `\Zoneless\Exception\SignatureVerificationException` when the signature does not match.

## Development

The services and resource classes are generated from the OpenAPI spec. After changing the spec, run `npx nx run php-sdk:generate`.

The tests need PHP and [Composer](https://getcomposer.org):

```sh
composer install --working-dir=sdks/php
npx nx run php-sdk:check
```

Without PHP installed, Docker can stand in for both commands:

```sh
docker run --rm -v "$PWD/sdks/php":/app -w /app composer:2 composer install
docker run --rm -v "$PWD":/repo -w /repo composer:2 sdks/php/vendor/bin/phpunit --configuration sdks/php/phpunit.xml
```

## License

Apache-2.0
