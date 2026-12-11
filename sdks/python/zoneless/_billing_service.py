# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._billing_run import BillingRun
    from zoneless._billing_monitor_status import BillingMonitorStatus
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._billing_run_for_platform_params import (
        BillingRunForPlatformParams,
    )
    from zoneless.params._billing_monitor_status_params import (
        BillingMonitorStatusParams,
    )


class BillingService(ZonelessService):
    def run_for_platform(
        self,
        params: Optional["BillingRunForPlatformParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "BillingRun":
        """
        Runs one billing pass for the authenticated platform: retries open subscription invoices that are due for another attempt, then creates and collects cycle invoices for subscriptions whose current period has ended. Schedule this endpoint from your host, for example with cron.
        
        Each subscription is claimed with a short `billing_lock_until` window so overlapping runners do not create duplicate cycle invoices. Failed automatic payments move the subscription toward `past_due` and `unpaid` after repeated attempts.
        
        See https://docs.zoneless.com/billing/run_for_platform
        """
        return cast(
            "BillingRun",
            self._request(
                "post",
                "/v1/billing/run_for_platform",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def run_for_platform_async(
        self,
        params: Optional["BillingRunForPlatformParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "BillingRun":
        """
        Runs one billing pass for the authenticated platform: retries open subscription invoices that are due for another attempt, then creates and collects cycle invoices for subscriptions whose current period has ended. Schedule this endpoint from your host, for example with cron.
        
        Each subscription is claimed with a short `billing_lock_until` window so overlapping runners do not create duplicate cycle invoices. Failed automatic payments move the subscription toward `past_due` and `unpaid` after repeated attempts.
        
        See https://docs.zoneless.com/billing/run_for_platform
        """
        return cast(
            "BillingRun",
            await self._request_async(
                "post",
                "/v1/billing/run_for_platform",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def monitor_status(
        self,
        params: Optional["BillingMonitorStatusParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "BillingMonitorStatus":
        """
        Returns whether the optional in-process billing monitor is enabled and running on this API instance, along with its poll interval.
        
        When enabled, the API starts a loop that periodically runs the same billing pass as `run_for_platform`, across all platforms on that instance. Enable it with `BILLING_MONITOR_ENABLED=true` (the value must be exactly `true`), and set the poll interval in milliseconds with `BILLING_POLL_INTERVAL_MS` (default `60000`).
        
        See https://docs.zoneless.com/billing/monitor-status
        """
        return cast(
            "BillingMonitorStatus",
            self._request(
                "get",
                "/v1/billing/monitor/status",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def monitor_status_async(
        self,
        params: Optional["BillingMonitorStatusParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "BillingMonitorStatus":
        """
        Returns whether the optional in-process billing monitor is enabled and running on this API instance, along with its poll interval.
        
        When enabled, the API starts a loop that periodically runs the same billing pass as `run_for_platform`, across all platforms on that instance. Enable it with `BILLING_MONITOR_ENABLED=true` (the value must be exactly `true`), and set the poll interval in milliseconds with `BILLING_POLL_INTERVAL_MS` (default `60000`).
        
        See https://docs.zoneless.com/billing/monitor-status
        """
        return cast(
            "BillingMonitorStatus",
            await self._request_async(
                "get",
                "/v1/billing/monitor/status",
                base_address="api",
                params=params,
                options=options,
            ),
        )
