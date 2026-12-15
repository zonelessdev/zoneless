<?php

namespace Zoneless\Tests;

/**
 * The helpers of the refunds service that sign a batch. Refunds are signed as
 * payouts are, which PayoutSigningTest tests case by case.
 */
final class RefundSigningTest extends TestCase
{
    /**
     * @return array<string, string>
     */
    private static function signed(): array
    {
        return \json_decode((string) \file_get_contents(__DIR__ . '/../../node/src/__tests__/fixtures/payout-signing.json'), true)['cases'][0];
    }

    public function testSignsTheTransactionItIsGiven(): void
    {
        $case = self::signed();

        self::assertSame($case['signed_transaction'], $this->client->refunds->sign($case['unsigned_transaction'], $case['secret_key']));
    }

    public function testBuildsSignsAndBroadcastsTheRefundsItIsGiven(): void
    {
        $case = self::signed();
        $refunds = ['re_z_1', 're_z_2'];
        $this->http->respond(['object' => 'refund_batch_build', 'unsigned_transaction' => $case['unsigned_transaction'], 'total_amount' => 3000]);
        $this->http->respond(['object' => 'refund_batch_broadcast', 'signature' => 'sig_1', 'status' => 'pending', 'refunds' => [['id' => 're_z_1', 'object' => 'refund'], ['id' => 're_z_2', 'object' => 'refund']]]);

        $result = $this->client->refunds->processBatch($case['secret_key'], ['refunds' => $refunds]);

        self::assertSame(
            [
                ['post', '/v1/refunds/build', ['refunds' => $refunds]],
                ['post', '/v1/refunds/broadcast', ['signed_transaction' => $case['signed_transaction'], 'refunds' => $refunds]],
            ],
            \array_map(static fn ($request) => [$request['method'], $request['path'], $request['body']], $this->http->requests)
        );
        self::assertSame(['sig_1', 'pending', 3000, false, $case['signed_transaction']], [$result->signature, $result->status, $result->total_amount, $result->has_more, $result->signed_transaction]);
        self::assertSame('re_z_2', $result->refunds[1]->id);
    }

    public function testSendsNoTransactionWhenNoRefundWaits(): void
    {
        $this->http->respond(['object' => 'list', 'url' => '/v1/refunds', 'has_more' => false, 'data' => []]);

        $result = $this->client->refunds->processBatch('no key needed', ['limit' => 25]);

        self::assertCount(1, $this->http->requests);
        self::assertSame(['status' => 'requires_action', 'limit' => '10'], $this->http->last()['query']);
        self::assertSame(['succeeded', [], 0, false], [$result->status, $result->refunds, $result->total_amount, $result->has_more]);
    }

    public function testSendsBatchAfterBatchUntilNoRefundWaits(): void
    {
        foreach ([['re_z_1', true], ['re_z_2', false]] as [$id, $hasMore]) {
            $refunds = [['id' => $id, 'object' => 'refund']];
            $this->http->respond(['object' => 'list', 'url' => '/v1/refunds', 'has_more' => $hasMore, 'data' => $refunds]);
            $this->http->respond(['unsigned_transaction' => 'sim_tx', 'total_amount' => 1000]);
            $this->http->respond(['signature' => "sig_{$id}", 'status' => 'succeeded', 'viewer_url' => '', 'refunds' => $refunds]);
        }

        $results = $this->client->refunds->processAll('no key needed', ['delay_between_batches_ms' => 0]);

        self::assertCount(6, $this->http->requests);
        self::assertSame(['sig_re_z_1', 'sig_re_z_2'], \array_map(static fn ($result) => $result->signature, $results));
        self::assertSame(['signed_transaction' => 'sim_tx', 'refunds' => ['re_z_2']], $this->http->last()['body']);
    }
}
