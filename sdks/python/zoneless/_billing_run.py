# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject


class BillingRun(ZonelessObject):
    """
    Response from POST /v1/billing/run_for_platform. Summarizes one billing pass for the authenticated platform.
    """
    OBJECT_NAME: ClassVar[Literal["billing.run"]] = "billing.run"
    class Error(ZonelessObject):
        subscription: str
        """
        Subscription ID that failed.
        """
        error: str
        """
        Error message.
        """

    object: Literal["billing.run"]
    """
    String representing the object's type.
    """
    processed: int
    """
    Total subscriptions considered in this pass.
    """
    succeeded: int
    """
    Subscriptions successfully invoiced / collected.
    """
    failed: int
    """
    Subscriptions that failed during processing.
    """
    skipped: int
    """
    Subscriptions skipped (e.g. locked or not due).
    """
    errors: List[Error]
    """
    Per-subscription failure details.
    """
    _inner_class_types = {"errors": Error}
