# File generated from the OpenAPI spec. Do not edit.

# Which error a response is, by its status and the type of its error:
# (status, type, the name of the class). None stands for any status or
# any type. The first rule that matches a response says so.
ERROR_RULES = (
    (401, None, "AuthenticationError"),
    (403, None, "PermissionError"),
    (429, None, "RateLimitError"),
    (None, "invalid_request_error", "InvalidRequestError"),
    (None, "validation_error", "InvalidRequestError"),
    (None, "idempotency_error", "IdempotencyError"),
    (400, None, "InvalidRequestError"),
    (404, None, "InvalidRequestError"),
)

# The error for a response that no rule matches.
FALLBACK_ERROR = "APIError"
