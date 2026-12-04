<?php

// Answers a request with what it was made of, for the tests that send real
// requests. `?status=404` sets the status of the answer.
//
// A request with an `X-Scenario` header is one attempt of a scenario: the
// header names a file that lists the statuses to answer the attempts with,
// one a line. Each attempt takes the first line off the file, and adds its
// idempotency key to the file beside it.
$headers = \array_change_key_case(\getallheaders());
$status = (int) ($_GET['status'] ?? 200);

$scenario = $headers['x-scenario'] ?? null;
if (null !== $scenario) {
    $statuses = \file($scenario, \FILE_IGNORE_NEW_LINES | \FILE_SKIP_EMPTY_LINES);
    $status = (int) (\array_shift($statuses) ?? 200);
    \file_put_contents($scenario, \implode("\n", $statuses));
    \file_put_contents("{$scenario}.attempts", ($headers['idempotency-key'] ?? '-') . "\n", \FILE_APPEND);
}

\http_response_code($status);
\header('Content-Type: application/json');
\header('X-Request-Id: req_z_echo');
if ($status >= 400) {
    echo \json_encode(['error' => ['type' => 'api_error', 'message' => 'Not this time']]);

    return;
}
echo \json_encode([
    'id' => 'cus_z_1',
    'object' => 'customer',
    'method' => $_SERVER['REQUEST_METHOD'],
    'path' => \parse_url($_SERVER['REQUEST_URI'], \PHP_URL_PATH),
    'query' => $_GET,
    'headers' => $headers,
    'body' => \file_get_contents('php://input'),
]);
