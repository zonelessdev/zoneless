from typing import Mapping, Optional

from typing_extensions import NotRequired, TypedDict


class RequestOptions(TypedDict):
    """Per-request settings, passed as the `options` argument of any method."""

    api_key: NotRequired[Optional[str]]
    zoneless_account: NotRequired[Optional[str]]
    """The connected account to make the request on behalf of."""
    stripe_account: NotRequired[Optional[str]]
    """Accepted as an alias of `zoneless_account`, for code written against Stripe's SDK."""
    idempotency_key: NotRequired[Optional[str]]
    max_network_retries: NotRequired[Optional[int]]
    """How many times to send the request again if it fails. Overrides the client's setting."""
    headers: NotRequired[Optional[Mapping[str, str]]]
