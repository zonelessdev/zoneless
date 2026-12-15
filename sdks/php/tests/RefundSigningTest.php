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
        $this->http->respond(['object' => 'refund_batch_build', 'unsigned_transaction' => $case['unsigned_transaction']]);
        $this->http->respond(['object' => 'refund_batch_broadcast', 'signature' => 'sig_1', 'status' => 'pending', 'refunds' => [['id' => 're_z_1', 'object' => 'refund'], ['id' => 're_z_2', 'object' => 'refund']]]);

        $result = $this->client->refunds->processBatch($case['secret_key'], ['refunds' => $refunds]);

        self::assertSame(
            [
                ['post', '/v1/refunds/build', ['refunds' => $refunds]],
                ['post', '/v1/refunds/broadcast', ['signed_transaction' => $case['signed_transaction'], 'refunds' => $refunds]],
            ],
            \array_map(static fn ($request) => [$request['method'], $request['path'], $request['body']], $this->http->requests)
        );
        self::assertSame(['sig_1', 'pending', $case['signed_transaction']], [$result->signature, $result->status, $result->signed_transaction]);
        self::assertSame('re_z_2', $result->refunds[1]->id);
    }
}
