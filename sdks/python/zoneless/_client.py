import warnings
from typing import Any, Mapping, Optional

from zoneless._error import AuthenticationError
from zoneless._http_client import HTTPClient, UrllibClient
from zoneless._requestor import APIRequestor
from zoneless._v1_services import V1Services
from zoneless._webhook import Webhook, WebhookPayload


class ZonelessClient:
    """The entry point to the API: `ZonelessClient("sk_z_...", base_url="https://...")`."""

    def __init__(
        self,
        api_key: str,
        *,
        base_url: Optional[str] = None,
        base_addresses: Optional[Mapping[str, str]] = None,
        zoneless_account: Optional[str] = None,
        stripe_account: Optional[str] = None,
        max_network_retries: Optional[int] = None,
        http_client: Optional[HTTPClient] = None,
    ):
        if api_key is None:
            raise AuthenticationError(
                "No API key provided. (HINT: set your API key using "
                '"client = zoneless.ZonelessClient(<API-KEY>, base_url=<URL>)").'
            )
        # `base_addresses={"api": ...}` is how Stripe's client spells it.
        base_url = base_url or (base_addresses or {}).get("api")
        if not base_url:
            raise ValueError(
                "No base URL provided. Pass the URL of your Zoneless API, for "
                'example base_url="https://api.example.com".'
            )
        self._requestor = APIRequestor(
            api_key=api_key,
            base_url=base_url,
            http_client=http_client or UrllibClient(),
            zoneless_account=zoneless_account or stripe_account,
            max_network_retries=max_network_retries,
        )
        self.v1 = V1Services(self._requestor)

    def construct_event(
        self,
        payload: WebhookPayload,
        sig_header: Optional[str],
        secret: Optional[str],
        tolerance: int = Webhook.DEFAULT_TOLERANCE,
    ) -> Any:
        """Verifies an incoming webhook's signature and returns its event."""
        return Webhook.construct_event(
            payload, sig_header, secret, tolerance, api_requestor=self._requestor
        )

    def __getattr__(self, name: str) -> Any:
        # `client.customers` is the older spelling of `client.v1.customers`.
        if name.startswith("_") or not V1Services.has_service(name):
            raise AttributeError(name)
        warnings.warn(
            "ZonelessClient.{0} is deprecated, use ZonelessClient.v1.{0} "
            "instead.".format(name),
            DeprecationWarning,
            stacklevel=2,
        )
        return getattr(self.v1, name)
