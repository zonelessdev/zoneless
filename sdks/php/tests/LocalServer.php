<?php

namespace Zoneless\Tests;

/**
 * A server PHP runs for a test, which answers each request with what it
 * received. See `fixtures/echo.php` for what a request can ask of it.
 */
final class LocalServer
{
    /** @var null|resource */
    private static $process;

    /**
     * @return string the URL the server answers at
     */
    public static function start(): string
    {
        $socket = \stream_socket_server('tcp://127.0.0.1:0');
        $port = (int) \substr(\strrchr((string) \stream_socket_get_name($socket, false), ':'), 1);
        \fclose($socket);

        self::$process = \proc_open(
            [\PHP_BINARY, '-S', "127.0.0.1:{$port}", __DIR__ . '/fixtures/echo.php'],
            [['pipe', 'r'], ['file', '/dev/null', 'w'], ['file', '/dev/null', 'w']],
            $pipes
        );

        $deadline = \microtime(true) + 5;
        while (!@\fsockopen('127.0.0.1', $port) && \microtime(true) < $deadline) {
            \usleep(20000);
        }

        return "http://127.0.0.1:{$port}";
    }

    public static function stop(): void
    {
        if (null !== self::$process) {
            \proc_terminate(self::$process);
            \proc_close(self::$process);
            self::$process = null;
        }
    }
}
