from typing import Any, List, Mapping, Optional

from zoneless._request_options import RequestOptions


class ZonelessService:
    """Base class of every generated service, such as `client.v1.customers`."""

    def __init__(self, requestor: Any):
        self._requestor = requestor

    def _request(
        self,
        method: str,
        url: str,
        base_address: str = "api",
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
        bracket_arrays: Optional[List[str]] = None,
    ) -> Any:
        return self._requestor.request(method, url, params, options, bracket_arrays)

    async def _request_async(
        self,
        method: str,
        url: str,
        base_address: str = "api",
        params: Optional[Mapping[str, Any]] = None,
        options: Optional[RequestOptions] = None,
        bracket_arrays: Optional[List[str]] = None,
    ) -> Any:
        return await self._requestor.request_async(
            method, url, params, options, bracket_arrays
        )
