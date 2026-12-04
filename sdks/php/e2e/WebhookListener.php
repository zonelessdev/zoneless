<?php

namespace Zoneless\E2e;

use Zoneless\Tests\LocalServer;

/**
 * A local server that keeps the webhooks the API delivers to it.
 */
final class WebhookListener
{
    /** @var string the URL to give a webhook endpoint */
    public $url;

    /** @var LocalServer */
    private $server;

    /** @var string */
    private $received;

    public function __construct()
    {
        $this->received = (string) \tempnam(\sys_get_temp_dir(), 'zoneless-webhooks-');
        $this->server = new LocalServer(__DIR__ . '/fixtures/webhook.php', ['ZONELESS_E2E_WEBHOOKS' => $this->received]);
        $this->url = "{$this->server->url}/webhooks";
    }

    /**
     * @return array{0: string, 1: string} the payload and the signature of the first webhook delivered
     */
    public function waitForDelivery(float $timeout = 5): array
    {
        $deadline = \microtime(true) + $timeout;
        while (\microtime(true) < $deadline) {
            $lines = \file($this->received, \FILE_IGNORE_NEW_LINES | \FILE_SKIP_EMPTY_LINES);
            if ([] !== $lines) {
                return \json_decode($lines[0], true);
            }
            \usleep(50000);
        }

        throw new \RuntimeException("No webhook within {$timeout} seconds");
    }

    public function stop(): void
    {
        $this->server->stop();
        \unlink($this->received);
    }
}
