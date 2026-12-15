<?php

namespace Zoneless\E2e;

use PHPUnit\Framework\Attributes\Depends;
use PHPUnit\Framework\TestCase;
use Zoneless\Exception;
use Zoneless\HttpClient\CurlClient;
use Zoneless\ZonelessClient;

/**
 * Calls a running API through the library, to check what a fake HTTP layer
 * cannot: that the API accepts the requests the library sends, and that the
 * library reads what the API really returns.
 *
 * `npx nx e2e api-e2e` starts the API, creates a platform and runs these
 * tests with its key. They are not part of `npx nx run php-sdk:check`.
 */
final class LiveApiTest extends TestCase
{
    private const UNIT_AMOUNT = 2500;

    private const QUANTITY = 2;

    private const TOTAL = self::UNIT_AMOUNT * self::QUANTITY;

    private const FUNDING = 10000;

    private const TRANSFER = 3000;

    /** @var ZonelessClient */
    private static $client;

    public static function setUpBeforeClass(): void
    {
        self::$client = new ZonelessClient([
            'api_key' => (string) \getenv('ZONELESS_API_KEY'),
            'api_base' => (string) \getenv('ZONELESS_API_URL'),
        ]);
    }

    /**
     * @param array<string, mixed> $opts
     */
    private static function available(array $opts = []): int
    {
        foreach (self::$client->balance->retrieve(null, $opts)->available as $entry) {
            if ('usdc' === $entry->currency) {
                return $entry->amount;
            }
        }

        self::fail('The balance has no USDC');
    }

    /**
     * Calls a test helper, which stands in for the customer or the chain.
     *
     * @param array<string, mixed> $body
     */
    private static function runTestHelper(string $path, array $body = []): void
    {
        list($rbody, $rcode) = (new CurlClient())->request(
            'post',
            \getenv('ZONELESS_API_URL') . "/v1/test_helpers/{$path}",
            ['x-api-key' => (string) \getenv('ZONELESS_API_KEY'), 'Content-Type' => 'application/json'],
            (string) \json_encode((object) $body)
        );

        self::assertContains($rcode, [200, 201], $rbody);
    }

    /**
     * @param iterable<\Zoneless\ZonelessObject> $objects
     *
     * @return string[]
     */
    private static function ids(iterable $objects): array
    {
        $ids = [];
        foreach ($objects as $object) {
            $ids[] = $object->id;
        }

        return $ids;
    }

    public function testCustomersAreCreatedReadUpdatedListedAndDeleted(): void
    {
        $run = \bin2hex(\random_bytes(4));
        $emails = ["ines.{$run}@example.com", "jorge.{$run}@example.com"];
        $created = \array_map(static fn ($email) => self::$client->customers->create(['email' => $email, 'name' => 'Customer', 'metadata' => ['plan' => 'pro']]), $emails);
        $first = $created[0];

        $fetched = self::$client->customers->retrieve($first->id);
        $updated = self::$client->customers->update($first->id, ['name' => 'Ines Duarte', 'address' => ['city' => 'Porto', 'country' => 'PT']]);
        $byEmail = self::$client->customers->all(['email' => $emails[1]]);
        $since = self::$client->customers->all(['created' => ['gte' => $first->created], 'limit' => 100]);
        $later = self::$client->customers->all(['created' => ['gte' => $first->created + 60, 'lte' => $first->created + 120]]);
        $deleted = self::$client->customers->delete($first->id);

        self::assertInstanceOf(\Zoneless\Customer::class, $fetched);
        self::assertSame([$first->id, $emails[0]], [$fetched->id, $fetched->email]);
        self::assertSame('pro', $fetched->metadata['plan']);
        self::assertSame('Ines Duarte', $updated->name);
        self::assertSame('Porto', $updated->address->city);
        self::assertSame([$created[1]->id], self::ids($byEmail));
        self::assertSame([], \array_diff(self::ids($created), self::ids($since)));
        self::assertTrue($later->isEmpty());
        self::assertSame($first->id, $deleted->id);
        self::assertTrue($deleted->isDeleted());
    }

    public function testAutoPagingReachesEveryCustomer(): void
    {
        $created = [];
        foreach ([0, 1, 2] as $index) {
            $created[] = self::$client->customers->create(['email' => "page{$index}@example.com"]);
        }

        $paged = self::ids(self::$client->customers->all(['limit' => 1])->autoPagingIterator());

        self::assertSame([], \array_diff(self::ids($created), $paged));
        self::assertSame($paged, \array_unique($paged));
    }

    public function testApiErrorsThrowTheExceptionsOfTheLibrary(): void
    {
        try {
            self::$client->customers->retrieve('cus_z_missing');
            self::fail('A missing customer was returned');
        } catch (Exception\InvalidRequestException $missing) {
            self::assertSame(404, $missing->getHttpStatus());
            self::assertSame($missing->getMessage(), $missing->getError()->message);
            self::assertNotNull($missing->getRequestId());
        }

        try {
            self::$client->customers->create(['email' => 'not an email']);
            self::fail('An email that is not one was accepted');
        } catch (Exception\InvalidRequestException $invalid) {
            self::assertSame(400, $invalid->getHttpStatus());
        }

        $this->expectException(Exception\AuthenticationException::class);
        self::$client->customers->all(null, ['api_key' => 'sk_z_wrong']);
    }

    public function testAnIdempotencyKeyReplaysTheFirstResponse(): void
    {
        $opts = ['idempotency_key' => \bin2hex(\random_bytes(16))];

        $first = self::$client->customers->create(['email' => 'once.php@example.com'], $opts);
        $second = self::$client->customers->create(['email' => 'once.php@example.com'], $opts);

        self::assertSame($first->id, $second->id);
    }

    public function testARequestIsSentWithTheKeyItMakesUpWhenItMayBeRetried(): void
    {
        $customer = self::$client->customers->create(['email' => 'retried.php@example.com'], ['max_network_retries' => 2]);

        self::assertInstanceOf(\Zoneless\Customer::class, $customer);
    }

    public function testTheAccountOfTheKeyIsRetrievedWithNoId(): void
    {
        $account = self::$client->accounts->retrieve();

        self::assertInstanceOf(\Zoneless\Account::class, $account);
        self::assertSame($account->id, self::$client->accounts->retrieveCurrent()->id);
        self::assertSame($account->id, self::$client->accounts->retrieve($account->id)->id);
    }

    public function testACheckoutPaymentReachesTheBalance(): void
    {
        $before = self::available();
        $customer = self::$client->customers->create(['email' => 'ada.fenwick@example.com']);
        $product = self::$client->products->create(['name' => 'Field Notebook']);
        $price = self::$client->prices->create(['product' => $product->id, 'unit_amount' => self::UNIT_AMOUNT, 'currency' => 'usdc']);
        $session = self::$client->checkout->sessions->create([
            'mode' => 'payment',
            'customer' => $customer->id,
            'line_items' => [['price' => $price->id, 'quantity' => self::QUANTITY]],
            'success_url' => 'https://example.com/thanks',
        ]);
        $items = self::$client->checkout->sessions->allLineItems($session->id);

        self::runTestHelper("checkout/sessions/{$session->id}/complete");
        $completed = self::$client->checkout->sessions->retrieve($session->id);
        $intent = self::$client->paymentIntents->retrieve($completed->payment_intent);
        $charge = self::$client->charges->retrieve($intent->latest_charge);
        $events = self::$client->events->all(['types' => ['checkout.session.completed', 'charge.succeeded'], 'limit' => 2]);
        $transactions = self::$client->balanceTransactions->all(['limit' => 100]);

        self::assertInstanceOf(\Zoneless\Checkout\Session::class, $session);
        self::assertSame(['open', self::TOTAL], [$session->status, $session->amount_total]);
        self::assertInstanceOf(\Zoneless\LineItem::class, $items->data[0]);
        self::assertSame([self::QUANTITY, self::TOTAL], [$items->data[0]->quantity, $items->data[0]->amount_total]);
        self::assertSame(['complete', 'paid'], [$completed->status, $completed->payment_status]);
        self::assertInstanceOf(\Zoneless\PaymentIntent::class, $intent);
        self::assertSame(['succeeded', self::TOTAL], [$intent->status, $intent->amount_received]);
        self::assertInstanceOf(\Zoneless\Charge::class, $charge);
        self::assertSame([true, $intent->id], [$charge->paid, $charge->payment_intent]);

        $types = [];
        foreach ($events as $event) {
            $types[$event->type] = \get_class($event->data->object);
        }
        \ksort($types);
        self::assertSame(['charge.succeeded' => \Zoneless\Charge::class, 'checkout.session.completed' => \Zoneless\Checkout\Session::class], $types);
        self::assertSame(self::TOTAL, self::available() - $before);
        self::assertContainsOnlyInstancesOf(\Zoneless\BalanceTransaction::class, $transactions->data);
    }

    public function testAPaymentIsRefundedInOneCall(): void
    {
        $session = self::$client->checkout->sessions->create([
            'mode' => 'payment',
            'line_items' => [[
                'price_data' => ['currency' => 'usdc', 'unit_amount' => self::UNIT_AMOUNT, 'product_data' => ['name' => 'Trail Map']],
                'quantity' => 2,
            ]],
            'customer_email' => 'ada.fenwick@example.com',
            'success_url' => 'https://example.com/thanks',
        ]);
        self::runTestHelper("checkout/sessions/{$session->id}/complete");
        $intent = self::$client->checkout->sessions->retrieve($session->id)->payment_intent;
        $before = self::available();

        $refund = self::$client->refunds->create(['payment_intent' => $intent, 'amount' => self::UNIT_AMOUNT]);
        $canceled = self::$client->refunds->create(['payment_intent' => $intent]);
        $sent = self::$client->refunds->processBatch('not used', ['refunds' => [$refund->id]]);
        self::$client->refunds->cancel($canceled->id);
        $refunded = self::$client->refunds->retrieve($refund->id, ['expand' => ['charge']]);

        self::assertInstanceOf(\Zoneless\Refund::class, $refund);
        self::assertSame(['requires_action', self::UNIT_AMOUNT], [$refund->status, $refund->amount]);
        self::assertSame(['succeeded', 'sim_tx'], [$sent->status, $sent->signed_transaction]);
        self::assertSame(['succeeded', self::UNIT_AMOUNT], [$refunded->status, $refunded->charge->amount_refunded]);
        self::assertSame([$canceled->id, $refund->id], self::ids(self::$client->refunds->all(['payment_intent' => $intent])));
        self::assertSame(self::UNIT_AMOUNT, $before - self::available());
    }

    public function testAConnectedAccountIsPaidThroughATransferAndAPayout(): string
    {
        self::runTestHelper('treasury/topups', ['amount' => self::FUNDING]);
        $before = self::available();
        $account = self::$client->accounts->create(['type' => 'express', 'email' => 'tomas.reyes@example.com', 'country' => 'US']);
        $asAccount = ['zoneless_account' => $account->id];
        $person = self::$client->accounts->allPersons($account->id)->data[0];
        self::$client->accounts->updatePerson($account->id, $person->id, [
            'first_name' => 'Tomas',
            'last_name' => 'Reyes',
            'dob' => ['day' => 9, 'month' => 6, 'year' => 1988],
            'address' => ['line1' => '418 Alder Street', 'city' => 'Portland', 'state' => 'OR', 'postal_code' => '97204', 'country' => 'US'],
            'phone' => '+14155552671',
        ]);
        $wallet = self::$client->accounts->createExternalAccount($account->id, ['wallet_address' => (string) \getenv('ZONELESS_E2E_WALLET_ADDRESS')]);

        $transfer = self::$client->transfers->create(['amount' => self::TRANSFER, 'currency' => 'usdc', 'destination' => $account->id]);
        $payout = self::$client->payouts->create(['amount' => self::TRANSFER, 'currency' => 'usdc'], $asAccount);
        $built = self::$client->payouts->build(['payouts' => [$payout->id]]);
        $sent = self::$client->payouts->broadcast(['signed_transaction' => $built->unsigned_transaction, 'payouts' => [$payout->id]]);
        $paid = self::$client->payouts->retrieve($payout->id);
        $arrived = self::$client->payouts->all(['arrival_date' => ['gte' => $paid->arrival_date, 'lte' => $paid->arrival_date]], $asAccount);

        self::assertInstanceOf(\Zoneless\Person::class, $person);
        self::assertInstanceOf(\Zoneless\ExternalWallet::class, $wallet);
        self::assertTrue(self::$client->accounts->retrieve($account->id)->payouts_enabled);
        self::assertInstanceOf(\Zoneless\Transfer::class, $transfer);
        self::assertSame('pending', $payout->status);
        self::assertInstanceOf(\Zoneless\PayoutBatchBuildResponse::class, $built);
        self::assertSame([self::TRANSFER, 1], [$built->total_amount, $built->recipients_count]);
        self::assertInstanceOf(\Zoneless\PayoutBatchBroadcastResponse::class, $sent);
        self::assertSame(['paid', 'paid'], [$sent->status, $paid->status]);
        self::assertSame([$payout->id], self::ids($arrived));
        self::assertSame(self::TRANSFER, $before - self::available());
        self::assertSame(0, self::available($asAccount));

        return $account->id;
    }

    #[Depends('testAConnectedAccountIsPaidThroughATransferAndAPayout')]
    public function testEveryPendingPayoutIsPaidInBatches(string $account): void
    {
        self::runTestHelper('treasury/topups', ['amount' => self::FUNDING]);
        self::$client->transfers->create(['amount' => self::TRANSFER, 'currency' => 'usdc', 'destination' => $account]);
        $payout = self::$client->payouts->create(['amount' => self::TRANSFER, 'currency' => 'usdc'], ['zoneless_account' => $account]);

        // Payouts are simulated here, so there is nothing for the key to sign.
        $results = self::$client->payouts->processAll('not used', ['delay_between_batches_ms' => 0]);

        $paid = [];
        foreach ($results as $result) {
            self::assertSame('paid', $result->status);
            $paid = \array_merge($paid, self::ids($result->payouts));
        }
        self::assertContains($payout->id, $paid);
        self::assertSame('paid', self::$client->payouts->retrieve($payout->id)->status);
        self::assertTrue(self::$client->payouts->all(['status' => 'pending'])->isEmpty());
    }

    public function testAnInvoiceIsFinalizedThenVoided(): void
    {
        $customer = self::$client->customers->create(['email' => 'billing.php@example.com']);
        self::$client->invoiceItems->create(['customer' => $customer->id, 'amount' => 1800, 'currency' => 'usdc']);
        $draft = self::$client->invoices->create(['customer' => $customer->id, 'pending_invoice_items_behavior' => 'include']);

        $finalized = self::$client->invoices->finalizeInvoice($draft->id);
        $voided = self::$client->invoices->voidInvoice($draft->id);

        self::assertInstanceOf(\Zoneless\Invoice::class, $draft);
        self::assertSame(['draft', 'open', 'void'], [$draft->status, $finalized->status, $voided->status]);
        self::assertSame(1800, $finalized->total);
    }

    public function testTheBillingMonitorStatusIsTyped(): void
    {
        $status = self::$client->billing->monitorStatus();

        self::assertInstanceOf(\Zoneless\BillingMonitorStatus::class, $status);
        self::assertIsInt($status->poll_interval_ms);
    }

    public function testADeliveredWebhookVerifiesWithConstructEvent(): void
    {
        $listener = new WebhookListener();

        try {
            $endpoint = self::$client->webhookEndpoints->create(['url' => $listener->url, 'enabled_events' => ['customer.created']]);
            $customer = self::$client->customers->create(['email' => 'hooks.php@example.com']);

            list($payload, $signature) = $listener->waitForDelivery();
            $event = \Zoneless\Webhook::constructEvent($payload, $signature, $endpoint->secret);
            self::$client->webhookEndpoints->delete($endpoint->id);
        } finally {
            $listener->stop();
        }

        self::assertInstanceOf(\Zoneless\Event::class, $event);
        self::assertSame('customer.created', $event->type);
        self::assertInstanceOf(\Zoneless\Customer::class, $event->data->object);
        self::assertSame($customer->id, $event->data->object->id);

        $this->expectException(Exception\SignatureVerificationException::class);
        \Zoneless\Webhook::constructEvent($payload, $signature, 'whsec_wrong');
    }
}
