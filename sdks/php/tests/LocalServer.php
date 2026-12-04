<?php

namespace Zoneless\Tests;

/**
 * A server PHP runs for a test, with one script that answers every request.
 */
final class LocalServer
{
    /** @var string the URL the server answers at */
    public $url;

    /** @var resource */
    private $process;

    /**
     * @param string $script the script that answers the requests
     * @param array<string, string> $env what the script reads with `getenv`
     */
    public function __construct(string $script, array $env = [])
    {
        $socket = \stream_socket_server('tcp://127.0.0.1:0');
        $port = (int) \substr(\strrchr((string) \stream_socket_get_name($socket, false), ':'), 1);
        \fclose($socket);

        $this->url = "http://127.0.0.1:{$port}";
        $this->process = \proc_open(
            [\PHP_BINARY, '-S', "127.0.0.1:{$port}", $script],
            [['pipe', 'r'], ['file', '/dev/null', 'w'], ['file', '/dev/null', 'w']],
            $pipes,
            null,
            $env + \getenv()
        );

        $deadline = \microtime(true) + 5;
        while (!@\fsockopen('127.0.0.1', $port) && \microtime(true) < $deadline) {
            \usleep(20000);
        }
    }

    /**
     * @return self a server that answers each request with what it received: see `fixtures/echo.php`
     */
    public static function echoing(): self
    {
        return new self(__DIR__ . '/fixtures/echo.php');
    }

    public function stop(): void
    {
        \proc_terminate($this->process);
        \proc_close($this->process);
    }
}
