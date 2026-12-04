<?php

namespace Zoneless\Tests;

use Zoneless\Checkout\Session;
use Zoneless\Collection;
use Zoneless\Identity\VerificationSession;
use Zoneless\LineItem;
use Zoneless\Person;
use Zoneless\Service\Checkout\CheckoutServiceFactory;
use Zoneless\Service\Checkout\SessionService;
use Zoneless\Topup;

/**
 * The services that are not a plain resource: the ones below another
 * resource, the ones in a namespace, and the methods with a rule of their own.
 */
final class ServicesTest extends TestCase
{
    public function testPutsTheServicesBelowAResourceOnThatResource(): void
    {
        $this->http->respond(['id' => 'person_z_1', 'object' => 'person']);
        $person = $this->client->accounts->createPerson('acct_z_1', ['first_name' => 'Ada']);
        self::assertSame(['post', '/v1/accounts/acct_z_1/persons'], [$this->http->last()['method'], $this->http->last()['path']]);
        self::assertSame(['first_name' => 'Ada'], $this->http->last()['body']);
        self::assertInstanceOf(Person::class, $person);

        $this->client->accounts->retrievePerson('acct_z_1', 'person_z_1');
        self::assertSame(['get', '/v1/accounts/acct_z_1/persons/person_z_1'], [$this->http->last()['method'], $this->http->last()['path']]);

        $this->client->accounts->deleteExternalAccount('acct_z_1', 'wallet_z_1');
        self::assertSame(['delete', '/v1/accounts/acct_z_1/external_accounts/wallet_z_1'], [$this->http->last()['method'], $this->http->last()['path']]);

        $this->client->accounts->allPersons('acct_z_1', ['limit' => 2]);
        self::assertSame(['/v1/accounts/acct_z_1/persons', ['limit' => '2']], [$this->http->last()['path'], $this->http->last()['query']]);
    }

    public function testRetrievesTheAccountOfTheKeyWhenGivenNoId(): void
    {
        $this->client->accounts->retrieve();
        self::assertSame('/v1/accounts/me', $this->http->last()['path']);

        $this->client->accounts->retrieve(null, ['expand' => ['settings']]);
        self::assertSame(['/v1/accounts/me', ['expand' => 'settings']], [$this->http->last()['path'], $this->http->last()['query']]);

        $this->client->accounts->retrieveCurrent();
        self::assertSame('/v1/accounts/me', $this->http->last()['path']);

        $this->client->accounts->retrieve('acct_z_1');
        self::assertSame('/v1/accounts/acct_z_1', $this->http->last()['path']);
    }

    public function testGivesOutTheServicesOfANamespace(): void
    {
        self::assertInstanceOf(CheckoutServiceFactory::class, $this->client->checkout);
        self::assertInstanceOf(SessionService::class, $this->client->checkout->sessions);
        self::assertSame($this->client->checkout->sessions, $this->client->checkout->sessions);

        $this->http->respond(['id' => 'cs_z_1', 'object' => 'checkout.session']);
        $session = $this->client->checkout->sessions->create(['mode' => 'payment']);
        self::assertSame(['post', '/v1/checkout/sessions'], [$this->http->last()['method'], $this->http->last()['path']]);
        self::assertInstanceOf(Session::class, $session);

        $this->http->respond(['id' => 'vs_z_1', 'object' => 'identity.verification_session']);
        $verification = $this->client->identity->verificationSessions->cancel('vs_z_1');
        self::assertSame('/v1/identity/verification_sessions/vs_z_1/cancel', $this->http->last()['path']);
        self::assertInstanceOf(VerificationSession::class, $verification);
    }

    public function testWalksAListBelowAnItem(): void
    {
        $url = '/v1/checkout/sessions/cs_z_1/line_items';
        $this->http->respond(['object' => 'list', 'url' => $url, 'has_more' => true, 'data' => [['id' => 'li_1', 'object' => 'item']]]);
        $this->http->respond(['object' => 'list', 'url' => $url, 'has_more' => false, 'data' => [['id' => 'li_2', 'object' => 'item']]]);

        $items = $this->client->checkout->sessions->allLineItems('cs_z_1', ['limit' => 1]);
        $walked = \iterator_to_array($items->autoPagingIterator(), false);

        self::assertInstanceOf(Collection::class, $items);
        self::assertContainsOnlyInstancesOf(LineItem::class, $walked);
        self::assertSame(['li_1', 'li_2'], \array_map(static fn ($item) => $item->id, $walked));
        self::assertSame([$url, $url], \array_column($this->http->requests, 'path'));
        self::assertSame(['limit' => '1', 'starting_after' => 'li_1'], $this->http->last()['query']);
    }

    public function testNamesAClassAsStripesSdkDoes(): void
    {
        $this->http->respond(['id' => 'tu_z_1', 'object' => 'topup']);

        self::assertInstanceOf(Topup::class, $this->client->topups->retrieve('tu_z_1'));
    }

    public function testSendsAListInBracketsWhereTheRouteReadsItSo(): void
    {
        $this->http->respond(['object' => 'list', 'url' => '/v1/events', 'has_more' => true, 'data' => [['id' => 'evt_1', 'object' => 'event']]]);

        $events = $this->client->events->all(['types' => ['payout.paid', 'payout.failed'], 'limit' => 1]);
        self::assertStringEndsWith('/v1/events?types%5B%5D=payout.paid&types%5B%5D=payout.failed&limit=1', $this->http->last()['url']);

        $events->nextPage();
        self::assertSame(['types' => ['payout.paid', 'payout.failed'], 'limit' => '1', 'starting_after' => 'evt_1'], $this->http->last()['query']);
    }

    public function testSeparatesEveryOtherListWithCommas(): void
    {
        $this->client->prices->all(['lookup_keys' => ['basic', 'pro'], 'active' => true]);

        self::assertStringEndsWith('/v1/prices?lookup_keys=basic%2Cpro&active=true', $this->http->last()['url']);
    }

    public function testSendsAPostWithNoParametersWithNoBody(): void
    {
        $this->client->invoices->finalizeInvoice('in_z_1');

        self::assertSame(['post', '/v1/invoices/in_z_1/finalize', null], [$this->http->last()['method'], $this->http->last()['path'], $this->http->last()['body']]);
    }

    public function testCancelsASubscriptionWithADelete(): void
    {
        $this->client->subscriptions->cancel('sub_z_1', ['invoice_now' => true]);

        self::assertSame(['delete', '/v1/subscriptions/sub_z_1', ['invoice_now' => true]], [$this->http->last()['method'], $this->http->last()['path'], $this->http->last()['body']]);
    }
}
