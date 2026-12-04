<?php

namespace Zoneless;

/**
 * The `error` object of a response that reports a failure.
 *
 * @property null|string $code a short string that says which error this is, for the errors that have one
 * @property null|string $message a message that describes the error
 * @property null|string $param the parameter the error is about, if it is about one
 * @property null|string $request_id the ID of the request, for tracing
 * @property string $type the type of the error, such as `invalid_request_error`
 */
class ErrorObject extends ZonelessObject {}
