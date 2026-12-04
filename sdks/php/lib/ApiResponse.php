<?php

namespace Zoneless;

/**
 * A response of the API, as it arrived.
 */
class ApiResponse
{
    /** @var string */
    public $body;

    /** @var int */
    public $code;

    /** @var array<string, string> the headers, with their names in lowercase */
    public $headers;

    /** @var null|array<string, mixed> */
    public $json;

    /**
     * @param string $body
     * @param int $code
     * @param array<string, string> $headers
     * @param null|array<string, mixed> $json
     */
    public function __construct($body, $code, $headers, $json)
    {
        $this->body = $body;
        $this->code = $code;
        $this->headers = $headers;
        $this->json = $json;
    }
}
