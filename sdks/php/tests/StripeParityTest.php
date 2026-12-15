<?php

namespace Zoneless\Tests;

use PHPUnit\Framework\Attributes\DataProvider;

/**
 * Compares the library with Stripe's PHP SDK, a dev dependency for this test
 * alone. An integration written for Stripe's SDK has to work here with
 * `Stripe` changed to `Zoneless` in the names it uses: the same services, the
 * same methods with the same arguments, the same exceptions.
 *
 * Not compared: `ApiRequestor` and `HttpClient\ClientInterface`, which send
 * JSON to an API with another way to authenticate, and the endpoints only
 * Zoneless has.
 */
final class StripeParityTest extends TestCase
{
    private const OPTIONS = ['idempotency_key' => 'key_1', 'stripe_account' => 'acct_123'];

    /** The classes an integration touches, and Stripe's class for each. */
    private const CLASSES = [
        \Zoneless\BaseZonelessClient::class => \Stripe\BaseStripeClient::class,
        \Zoneless\Collection::class => \Stripe\Collection::class,
        \Zoneless\ZonelessObject::class => \Stripe\StripeObject::class,
        \Zoneless\ApiResponse::class => \Stripe\ApiResponse::class,
        \Zoneless\Webhook::class => \Stripe\Webhook::class,
        \Zoneless\WebhookSignature::class => \Stripe\WebhookSignature::class,
        \Zoneless\Util\RequestOptions::class => \Stripe\Util\RequestOptions::class,
        \Zoneless\Service\AbstractService::class => \Stripe\Service\AbstractService::class,
        \Zoneless\Service\AbstractServiceFactory::class => \Stripe\Service\AbstractServiceFactory::class,
    ];

    /** The objects Stripe does not have: what the endpoints only Zoneless has return, and a wallet. */
    private const ZONELESS_ONLY = [
        'billing.monitor_status',
        'billing.run',
        'check_deposits_result',
        'payout_batch_broadcast',
        'payout_batch_build',
        'refund_batch_broadcast',
        'refund_batch_build',
        'wallet',
    ];

    /** @var StripeFakeHttpClient */
    private $stripeHttp;

    /** @var \Stripe\StripeClient */
    private $stripe;

    protected function setUp(): void
    {
        parent::setUp();
        $this->stripeHttp = new StripeFakeHttpClient();
        \Stripe\ApiRequestor::setHttpClient($this->stripeHttp);
        $this->stripe = new \Stripe\StripeClient(['api_key' => 'sk_test_123', 'max_network_retries' => 0]);
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        \Stripe\ApiRequestor::setHttpClient(null);
    }

    /**
     * The methods of the services, but for the ones only Zoneless has.
     *
     * @return array<string, array{0: string, 1: \ReflectionMethod}>
     */
    public static function methods(): array
    {
        $cases = [];
        foreach (Services::methods() as $call => $method) {
            $cases[$call] = [$call, $method];
        }

        return $cases;
    }

    /**
     * @return array<string, array{0: class-string, 1: class-string}>
     */
    public static function classes(): array
    {
        $cases = [];
        foreach (self::CLASSES as $ours => $theirs) {
            $cases[$ours] = [$ours, $theirs];
        }
        foreach (\glob(__DIR__ . '/../lib/Exception/*.php') as $file) {
            $name = \basename($file, '.php');
            $cases["Zoneless\\Exception\\{$name}"] = ["Zoneless\\Exception\\{$name}", "Stripe\\Exception\\{$name}"];
        }

        return $cases;
    }

    /**
     * @return array<string, array{0: int, 1: array<string, string>}>
     */
    public static function failures(): array
    {
        return [
            'a parameter that is not valid' => [400, ['type' => 'invalid_request_error', 'param' => 'email', 'code' => 'parameter_missing']],
            'an object that is missing' => [404, ['type' => 'invalid_request_error', 'code' => 'resource_missing']],
            'an idempotency key used twice' => [400, ['type' => 'idempotency_error']],
            'a key that is wrong' => [401, ['type' => 'invalid_request_error']],
            'a key that may not' => [403, ['type' => 'invalid_request_error']],
            'too many requests' => [429, ['type' => 'rate_limit_error']],
            'an error of the API' => [500, ['type' => 'api_error']],
        ];
    }

    #[DataProvider('methods')]
    public function testAMethodIsOneOfStripesWithItsArguments(string $call, \ReflectionMethod $ours): void
    {
        $names = \explode('->', $call);
        $owners = \array_slice($names, 0, -1);
        $service = \array_reduce($owners, static fn ($owner, $name) => $owner->{$name}, $this->client);
        $ours->invoke($service, ...Services::arguments($ours, self::OPTIONS));
        $sent = $this->http->last();
        if (Services::operations()["{$sent['method']} {$sent['path']}"]['x-zoneless-extension'] ?? false) {
            self::markTestSkipped('Only Zoneless has this endpoint');
        }

        $stripeService = \array_reduce($owners, static fn ($owner, $name) => $owner->{$name}, $this->stripe);
        self::assertTrue(\method_exists($stripeService, $ours->getName()), "Stripe's SDK has no {$call}");
        $theirs = new \ReflectionMethod($stripeService, $ours->getName());
        self::assertSame(self::signature($theirs), self::signature($ours));

        $theirs->invoke($stripeService, ...Services::arguments($ours, self::OPTIONS));
        $stripeSent = $this->stripeHttp->last();
        self::assertSame($stripeSent['method'], $sent['method']);
        self::assertSame($stripeSent['path'], $sent['path']);
        self::assertSame($stripeSent['headers']['Stripe-Account'], $sent['headers']['Zoneless-Account']);
        if ('post' === $sent['method']) {
            self::assertSame($stripeSent['headers']['Idempotency-Key'], $sent['headers']['Idempotency-Key']);
        }
    }

    /**
     * @param class-string $ours
     * @param class-string $theirs
     */
    #[DataProvider('classes')]
    public function testAClassHasNoMethodStripesLacks(string $ours, string $theirs): void
    {
        self::assertTrue(\class_exists($theirs) || \interface_exists($theirs), "Stripe's SDK has no {$theirs}");
        self::assertSame(
            self::shortName(\get_parent_class($theirs)),
            \str_replace('Zoneless', 'Stripe', self::shortName(\get_parent_class($ours))),
            "{$ours} extends another class than Stripe's"
        );

        foreach ((new \ReflectionClass($ours))->getMethods(\ReflectionMethod::IS_PUBLIC) as $method) {
            if ($method->getDeclaringClass()->getName() !== $ours) {
                continue;
            }
            $name = \str_replace('Zoneless', 'Stripe', $method->getName());
            self::assertTrue(\method_exists($theirs, $name), "Stripe's SDK has no {$theirs}::{$name}()");

            // Stripe's method may take more, after the arguments both take.
            $expected = \array_slice(self::signature(new \ReflectionMethod($theirs, $name)), 0, $method->getNumberOfParameters());
            self::assertSame($expected, self::signature($method), "{$ours}::{$method->getName()}() takes other arguments than Stripe's");
        }
    }

    /**
     * @param array<string, string> $error
     */
    #[DataProvider('failures')]
    public function testAFailureThrowsTheExceptionStripesDoes(int $status, array $error): void
    {
        $body = ['error' => $error + ['message' => 'No']];
        $this->http->respond($body, $status);
        $this->stripeHttp->respond($body, $status);

        $ours = self::thrownBy(fn () => $this->client->customers->retrieve('cus_1'));
        $theirs = self::thrownBy(fn () => $this->stripe->customers->retrieve('cus_1'));

        self::assertSame(self::shortName(\get_class($theirs)), self::shortName(\get_class($ours)));
        self::assertSame($theirs->getMessage(), $ours->getMessage());
        self::assertSame($theirs->getHttpStatus(), $ours->getHttpStatus());
        self::assertSame($theirs->getStripeCode(), $ours->getStripeCode());
        self::assertSame($theirs->getError()->type, $ours->getError()->type);
        if (\method_exists($theirs, 'getStripeParam')) {
            self::assertSame($theirs->getStripeParam(), $ours->getStripeParam());
        }
    }

    public function testAnObjectHasTheClassStripesHas(): void
    {
        $theirs = \Stripe\Util\ObjectTypes::mapping;
        $zonelessOnly = [];
        foreach (\Zoneless\Util\ObjectTypes::MAPPING as $object => $class) {
            if (!isset($theirs[$object])) {
                $zonelessOnly[] = $object;

                continue;
            }
            self::assertSame($theirs[$object], \preg_replace('/^Zoneless/', 'Stripe', $class), "The class of `{$object}`");
            self::assertSame($theirs[$object]::OBJECT_NAME, $class::OBJECT_NAME);
        }

        self::assertSame(self::ZONELESS_ONLY, $zonelessOnly);
    }

    public function testAWebhookIsVerifiedAsStripesIs(): void
    {
        $payload = '{"id":"evt_1","object":"event","type":"customer.created"}';
        $time = \time();
        $signed = "t={$time},v1=" . \hash_hmac('sha256', "{$time}.{$payload}", 'whsec_1');
        $forged = "t={$time},v1=deadbeef";

        self::assertSame(
            \Stripe\Webhook::constructEvent($payload, $signed, 'whsec_1')->type,
            \Zoneless\Webhook::constructEvent($payload, $signed, 'whsec_1')->type
        );

        $ours = self::thrownBy(static fn () => \Zoneless\Webhook::constructEvent($payload, $forged, 'whsec_1'));
        $theirs = self::thrownBy(static fn () => \Stripe\Webhook::constructEvent($payload, $forged, 'whsec_1'));
        self::assertSame(self::shortName(\get_class($theirs)), self::shortName(\get_class($ours)));
        self::assertSame($theirs->getSigHeader(), $ours->getSigHeader());
        self::assertSame($theirs->getHttpBody(), $ours->getHttpBody());
    }

    public function testAListIsWalkedAsStripesIs(): void
    {
        $pages = [
            ['object' => 'list', 'url' => '/v1/customers', 'has_more' => true, 'data' => [['id' => 'cus_1', 'object' => 'customer'], ['id' => 'cus_2', 'object' => 'customer']]],
            ['object' => 'list', 'url' => '/v1/customers', 'has_more' => false, 'data' => [['id' => 'cus_3', 'object' => 'customer']]],
        ];
        $walked = [];
        foreach ([[$this->client, $this->http], [$this->stripe, $this->stripeHttp]] as [$client, $http]) {
            $http->respond($pages[0]);
            $http->respond($pages[1]);
            $ids = [];
            foreach ($client->customers->all(['limit' => 2])->autoPagingIterator() as $customer) {
                $ids[] = self::shortName(\get_class($customer)) . " {$customer->id}";
            }
            $walked[] = $ids;
        }

        self::assertSame(['Customer cus_1', 'Customer cus_2', 'Customer cus_3'], $walked[0]);
        self::assertSame($walked[1], $walked[0]);
    }

    /**
     * The arguments of a method: their names, and which may be left out.
     *
     * @return string[]
     */
    private static function signature(\ReflectionMethod $method): array
    {
        return \array_map(static function ($parameter) {
            $name = \str_ireplace('zoneless', 'stripe', $parameter->getName());

            return ($parameter->isVariadic() ? '...' : '') . '$' . $name . ($parameter->isOptional() && !$parameter->isVariadic() ? '?' : '');
        }, $method->getParameters());
    }

    /**
     * @param class-string|false $class
     */
    private static function shortName($class): string
    {
        return false === $class ? '' : (new \ReflectionClass($class))->getShortName();
    }

    private static function thrownBy(callable $call): \Throwable
    {
        try {
            $call();
        } catch (\Throwable $thrown) {
            return $thrown;
        }

        self::fail('Nothing was thrown');
    }
}
