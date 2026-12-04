<?php

// Keeps each webhook the API delivers, for WebhookListener to read.
\file_put_contents(
    (string) \getenv('ZONELESS_E2E_WEBHOOKS'),
    \json_encode([\file_get_contents('php://input'), $_SERVER['HTTP_ZONELESS_SIGNATURE'] ?? '']) . "\n",
    \FILE_APPEND
);
