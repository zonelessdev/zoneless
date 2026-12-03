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
        ID of the subscription that failed.
        """
        error: str
        """
        Human-readable error message.
        """

    object: Literal["billing.run"]
    """
    String representing the object's type. Always `billing.run`.
    """
    processed: int
    """
    Total number of subscriptions considered in this pass (succeeded, failed, and skipped).
    """
    succeeded: int
    """
    Subscriptions that were successfully invoiced and collected in this pass.
    """
    failed: int
    """
    Subscriptions that failed during processing. See `errors` for details.
    """
    skipped: int
    """
    Subscriptions skipped in this pass (for example, already claimed by another runner or not due).
    """
    errors: List[Error]
    """
    Per-subscription failure details from this pass.
    """
    _inner_class_types = {"errors": Error}
