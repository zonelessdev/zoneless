<?php

// Answers a request with what it was made of, for CurlClientTest.
$status = (int) ($_GET['status'] ?? 200);
\http_response_code($status);
\header('Content-Type: application/json');
\header('X-Request-Id: req_z_echo');
echo \json_encode([
    'method' => $_SERVER['REQUEST_METHOD'],
    'path' => \parse_url($_SERVER['REQUEST_URI'], \PHP_URL_PATH),
    'query' => $_GET,
    'headers' => \array_change_key_case(\getallheaders()),
    'body' => \file_get_contents('php://input'),
]);
