# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class BillingMonitorStatus(ZonelessObject):
    """
    Response from GET /v1/billing/monitor/status. Reports whether the in-process billing monitor is enabled and running.
    """
    OBJECT_NAME: ClassVar[Literal["billing.monitor_status"]] = "billing.monitor_status"
    object: Literal["billing.monitor_status"]
    """
    String representing the object's type. Always `billing.monitor_status`.
    """
    running: bool
    """
    True when the in-process monitor loop is active on this API instance.
    """
    enabled: bool
    """
    True when BILLING_MONITOR_ENABLED is set on the API instance.
    """
    poll_interval_ms: int
    """
    Configured poll interval in milliseconds.
    """
    platform_account: str
    """
    Platform account the request was authenticated as.
    """
