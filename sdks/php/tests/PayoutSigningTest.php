<?php

namespace Zoneless\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use Zoneless\Exception\InvalidArgumentException;

/**
 * The helpers of the payouts service that sign a batch. `payout-signing.json`
 * holds transactions and what the Node SDK signs them into: this library has
 * to sign them into the same bytes.
 */
final class PayoutSigningTest extends TestCase
{
    /**
     * @return array<string, mixed>
     */
    private static function fixture(): array
    {
        return \json_decode((string) \file_get_contents(__DIR__ . '/../../node/src/__tests__/fixtures/payout-signing.json'), true);
    }

    /**
     * @return array<string, array{0: array<string, string>}>
     */
    public static function signed(): array
    {
        return \array_column(\array_map(static fn ($case) => [$case['name'], [$case]], self::fixture()['cases']), 1, 0);
    }

    /**
     * @return array<string, array{0: array<string, string>}>
     */
    public static function refused(): array
    {
        return \array_column(\array_map(static fn ($case) => [$case['name'], [$case]], self::fixture()['refused']), 1, 0);
    }

    /**
     * @param array<string, string> $case
     */
    #[DataProvider('signed')]
    public function testSignsATransactionAsTheNodeSdkDoes(array $case): void
    {
        $signed = $this->client->payouts->sign($case['unsigned_transaction'], $case['secret_key']);

        self::assertSame($case['signed_transaction'], $signed);
        self::assertNotSame($case['unsigned_transaction'], $signed);
    }

    /**
     * @param array<string, string> $case
     */
    #[DataProvider('refused')]
    public function testRefusesWhatTheNodeSdkRefuses(array $case): void
    {
        $this->expectException(InvalidArgumentException::class);

        $this->client->payouts->sign($case['unsigned_transaction'], $case['secret_key']);
    }

    public function testLeavesTheTransactionOfASimulatedBatchAsItIs(): void
    {
        self::assertSame('sim_tx', $this->client->payouts->sign('sim_tx', 'no key needed'));
    }

    /**
     * @return array<string, array{0: string, 1: string, 2: string}>
     */
    public static function invalid(): array
    {
        $case = self::fixture()['cases'][0];

        return [
            'a key that is not base58' => [$case['unsigned_transaction'], 'not base58: 0OIl', 'The secret key must be in base58.'],
            'a key that is too short' => [$case['unsigned_transaction'], '3mJr7AoUXx2Wqd', 'The secret key must be the 64 bytes'],
            'no key' => [$case['unsigned_transaction'], '', 'The secret key must be the 64 bytes'],
            'a transaction that is not base64' => ['not base64!', $case['secret_key'], 'The transaction must be in base64.'],
            'a transaction cut short' => [\substr($case['unsigned_transaction'], 0, 40), $case['secret_key'], 'The transaction is not one the API built.'],
            'bytes that are no transaction' => [\base64_encode('hello'), $case['secret_key'], 'The transaction is not one the API built.'],
        ];
    }

    #[DataProvider('invalid')]
    public function testRefusesAKeyOrATransactionThatIsNotValid(string $transaction, string $secretKey, string $message): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage($message);

        $this->client->payouts->sign($transaction, $secretKey);
    }

    public function testBuildsSignsAndBroadcastsThePendingPayouts(): void
    {
        $case = self::fixture()['cases'][0];
        $this->http->respond(['object' => 'list', 'url' => '/v1/payouts', 'has_more' => true, 'data' => [['id' => 'po_z_1', 'object' => 'payout'], ['id' => 'po_z_2', 'object' => 'payout']]]);
        $this->http->respond(['object' => 'payout_batch_build', 'unsigned_transaction' => $case['unsigned_transaction'], 'blockhash' => 'hash_1', 'last_valid_block_height' => 12, 'total_amount' => 3000]);
        $this->http->respond(['object' => 'payout_batch_broadcast', 'signature' => 'sig_1', 'status' => 'paid', 'viewer_url' => 'https://explorer.example/sig_1', 'payouts' => [['id' => 'po_z_1', 'object' => 'payout'], ['id' => 'po_z_2', 'object' => 'payout']]]);

        $result = $this->client->payouts->processBatch($case['secret_key'], null, ['zoneless_account' => 'acct_z_1']);

        self::assertSame(
            [
                ['get', '/v1/payouts', ['status' => 'pending', 'limit' => '10'], null],
                ['post', '/v1/payouts/build', [], ['payouts' => ['po_z_1', 'po_z_2']]],
                ['post', '/v1/payouts/broadcast', [], [
                    'signed_transaction' => $case['signed_transaction'],
                    'payouts' => ['po_z_1', 'po_z_2'],
                    'blockhash' => 'hash_1',
                    'last_valid_block_height' => 12,
                ]],
            ],
            \array_map(static fn ($request) => [$request['method'], $request['path'], $request['query'], $request['body']], $this->http->requests)
        );
        foreach ($this->http->requests as $request) {
            self::assertSame('acct_z_1', $request['headers']['Zoneless-Account']);
        }
        self::assertSame(['sig_1', 'paid', 3000, true], [$result->signature, $result->status, $result->total_amount, $result->has_more]);
        self::assertSame('po_z_2', $result->payouts[1]->id);
        self::assertSame($case['signed_transaction'], $result->signed_transaction);
        self::assertNull($result->failure_message);
    }

    public function testSendsNoTransactionWhenNoPayoutIsPending(): void
    {
        $result = $this->client->payouts->processBatch('no key needed', ['limit' => 25]);

        self::assertCount(1, $this->http->requests);
        self::assertSame(['status' => 'pending', 'limit' => '10'], $this->http->last()['query']);
        self::assertSame(['paid', [], 0, false], [$result->status, $result->payouts, $result->total_amount, $result->has_more]);
    }

    public function testPaysBatchAfterBatchUntilNoneIsPending(): void
    {
        $page = static fn ($id, $hasMore) => ['object' => 'list', 'url' => '/v1/payouts', 'has_more' => $hasMore, 'data' => [['id' => $id, 'object' => 'payout']]];
        $built = ['unsigned_transaction' => 'sim_tx', 'total_amount' => 1000];
        foreach ([['po_z_1', true], ['po_z_2', false]] as [$id, $hasMore]) {
            $this->http->respond($page($id, $hasMore));
            $this->http->respond($built);
            $this->http->respond(['signature' => "sig_{$id}", 'status' => 'paid', 'viewer_url' => '', 'payouts' => [['id' => $id, 'object' => 'payout']]]);
        }

        $results = $this->client->payouts->processAll('no key needed', ['delay_between_batches_ms' => 0]);

        self::assertCount(6, $this->http->requests);
        self::assertSame(['sig_po_z_1', 'sig_po_z_2'], \array_map(static fn ($result) => $result->signature, $results));
        self::assertSame(['signed_transaction' => 'sim_tx', 'payouts' => ['po_z_2']], $this->http->last()['body']);
    }
}
