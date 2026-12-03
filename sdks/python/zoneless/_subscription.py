# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._customer import Customer
    from zoneless._invoice import Invoice
    from zoneless._subscription_item import SubscriptionItem


class Subscription(ZonelessObject):
    """
    Stripe-compatible Subscription object for Zoneless. Represents a customer's subscription to one or more recurring prices. Settled in USDC on Solana.
    """
    OBJECT_NAME: ClassVar[Literal["subscription"]] = "subscription"
    class AutomaticTax(ZonelessObject):
        class Liability(ZonelessObject):
            account: Optional[str]
            """
            The connected account being referenced when type is account. Expandable.
            """
            type: Literal["account", "self"]
            """
            Type of the account referenced.
            """

        disabled_reason: Optional[Literal["requires_location_inputs"]]
        """
        If Zoneless disabled automatic tax, this enum describes why.
        """
        enabled: bool
        """
        Whether Zoneless automatically computes tax on this subscription.
        """
        liability: Optional[Liability]
        """
        The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
        """
        _inner_class_types = {"liability": Liability}

    class BillingCycleAnchorConfig(ZonelessObject):
        day_of_month: float
        """
        The day of the month of the billing_cycle_anchor.
        """
        hour: Optional[float]
        """
        The hour of the day of the billing_cycle_anchor.
        """
        minute: Optional[float]
        """
        The minute of the hour of the billing_cycle_anchor.
        """
        month: Optional[float]
        """
        The month to start full cycle billing periods.
        """
        second: Optional[float]
        """
        The second of the minute of the billing_cycle_anchor.
        """

    class BillingMode(ZonelessObject):
        class Flexible(ZonelessObject):
            proration_discounts: Literal["included", "itemized"]
            """
            Controls how invoices and invoice items display proration amounts and discount amounts.
            """

        flexible: Optional[Flexible]
        """
        Configure behavior for flexible billing mode.
        """
        type: Literal["classic", "flexible"]
        """
        Controls how prorations and invoices for subscriptions are calculated and orchestrated.
        """
        updated_at: Optional[float]
        """
        Details on when the current billing_mode was adopted.
        """
        _inner_class_types = {"flexible": Flexible}

    class BillingSchedule(ZonelessObject):
        class AppliesTo(ZonelessObject):
            price: Optional[str]
            """
            The billing schedule will apply to the subscription item with the given price ID. Expandable.
            """
            type: Literal["price"]
            """
            Controls which subscription items the billing schedule applies to.
            """

        class BillUntil(ZonelessObject):
            class Duration(ZonelessObject):
                interval: Literal["hour", "day", "week", "month", "year"]
                """
                Specifies billing duration. Either hour, day, week, month or year.
                
                `hour` is supported for Solana subscription periods.
                """
                interval_count: Optional[float]
                """
                The multiplier applied to the interval.
                """

            computed_timestamp: float
            """
            The timestamp the billing schedule will apply until.
            """
            duration: Optional[Duration]
            """
            Specifies the billing period.
            """
            timestamp: Optional[float]
            """
            If specified, the billing schedule will apply until the specified timestamp.
            """
            type: Literal["duration", "timestamp"]
            """
            Describes how the billing schedule will determine the end date. Either duration or timestamp.
            """
            _inner_class_types = {"duration": Duration}

        applies_to: Optional[List[AppliesTo]]
        """
        Specifies which subscription items the billing schedule applies to.
        """
        bill_until: BillUntil
        """
        Specifies the end of billing period.
        """
        key: str
        """
        Unique identifier for the billing schedule.
        """
        _inner_class_types = {"applies_to": AppliesTo, "bill_until": BillUntil}

    class BillingThresholds(ZonelessObject):
        amount_gte: Optional[float]
        """
        Monetary threshold that triggers the subscription to create an invoice.
        """
        reset_billing_cycle_anchor: Optional[bool]
        """
        Indicates if the billing_cycle_anchor should be reset when a threshold is reached. If true, billing_cycle_anchor will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged. This value may not be true if the subscription contains items with plans that have aggregate_usage=last_ever.
        """

    class CancellationDetails(ZonelessObject):
        comment: Optional[str]
        """
        Additional comments about why the user canceled the subscription, if the subscription was canceled explicitly by the user.
        """
        feedback: Optional[Literal["customer_service", "low_quality", "missing_features", "other", "switched_service", "too_complex", "too_expensive", "unused"]]
        """
        The customer submitted reason for why they canceled, if the subscription was canceled explicitly by the user.
        """
        reason: Optional[Literal["canceled_by_retention_policy", "cancellation_requested", "payment_disputed", "payment_failed"]]
        """
        Why this subscription was canceled.
        """

    class InvoiceSettings(ZonelessObject):
        class CustomField(ZonelessObject):
            name: str
            """
            The name of the custom field.
            """
            value: str
            """
            The value of the custom field.
            """

        class Issuer(ZonelessObject):
            account: Optional[str]
            """
            The connected account being referenced when type is account. Expandable.
            """
            type: Literal["account", "self"]
            """
            Type of the account referenced.
            """

        account_tax_ids: Optional[List[Union[str, ZonelessObject]]]
        """
        The account tax IDs associated with the subscription. Will be set on invoices generated by the subscription. Expandable.
        """
        custom_fields: Optional[List[CustomField]]
        """
        A list of up to 4 custom fields to be displayed on the invoice.
        """
        description: Optional[str]
        """
        An arbitrary string attached to the object. Often useful for displaying to users.
        """
        footer: Optional[str]
        """
        Footer to be displayed on the invoice.
        """
        issuer: Issuer
        """
        The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
        """
        _inner_class_types = {"custom_fields": CustomField, "issuer": Issuer}

    class ManagedPayments(ZonelessObject):
        enabled: bool
        """
        Indicates whether Managed Payments is enabled for this Subscription and resulting Invoices and PaymentIntents.
        """

    class PauseCollection(ZonelessObject):
        behavior: Literal["void", "keep_as_draft", "mark_uncollectible"]
        """
        The payment collection behavior for this subscription while paused.
        """
        resumes_at: Optional[float]
        """
        The time after which the subscription will resume collecting payments.
        """

    class PaymentSettings(ZonelessObject):
        payment_method_options: Optional[Dict[str, object]]
        """
        Payment-method-specific configuration to provide to invoices created by the subscription. Opaque stub for Stripe API parity; Zoneless settles invoices in USDC.
        """
        payment_method_types: Optional[List[str]]
        """
        The list of payment method types to provide to every invoice created by the subscription. If not set, Zoneless attempts to automatically determine the types to use.
        """
        save_default_payment_method: Optional[Literal["off", "on_subscription"]]
        """
        Configure whether Zoneless updates subscription.default_payment_method when payment succeeds. Defaults to off.
        """

    class PendingInvoiceItemInterval(ZonelessObject):
        interval: Literal["hour", "day", "week", "month", "year"]
        """
        Specifies invoicing frequency. Either hour, day, week, month or year.
        
        `hour` is supported for Solana subscription periods.
        """
        interval_count: float
        """
        The number of intervals between invoices. For example, interval=month and interval_count=3 bills every 3 months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks).
        """

    class PendingUpdate(ZonelessObject):
        billing_cycle_anchor: Optional[float]
        """
        If the update is applied, determines the date of the first full invoice, and, for plans with month or year intervals, the day of the month for subsequent invoices. The timestamp is in UTC format.
        """
        discount: Optional[ZonelessObject]
        """
        The pending subscription-level discount that will be applied when the pending update is applied.
        """
        discounts: Optional[List[Union[str, ZonelessObject]]]
        """
        The discounts that will be applied to the subscription when the pending update is applied. Use `expand[]=discounts` to expand each discount.
        """
        expires_at: float
        """
        The point after which the changes reflected by this update will be discarded and no longer applied.
        """
        metadata: Optional[Dict[str, str]]
        """
        Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
        """
        subscription_items: Optional[List["SubscriptionItem"]]
        """
        List of subscription items, each with an attached plan, that will be set if the update is applied.
        """
        trial_end: Optional[float]
        """
        Unix timestamp representing the end of the trial period the customer will get before being charged for the first time, if the update is applied.
        """
        trial_from_plan: Optional[bool]
        """
        Indicates if a plan's trial_period_days should be applied to the subscription. Setting trial_end per subscription is preferred, and this defaults to false. Setting this flag to true together with trial_end is not allowed.
        """

    class PresentmentDetails(ZonelessObject):
        presentment_currency: str
        """
        Currency used for customer payments.
        """

    class TransferData(ZonelessObject):
        amount_percent: Optional[float]
        """
        A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
        """
        destination: str
        """
        The account where funds from the payment will be transferred to upon payment success. Expandable.
        """

    class TrialSettings(ZonelessObject):
        class EndBehavior(ZonelessObject):
            missing_payment_method: Literal["cancel", "create_invoice", "pause"]
            """
            Indicates how the subscription should change when the trial ends if the user did not provide a payment method.
            """

        end_behavior: EndBehavior
        """
        Defines how the subscription should behave when the user's trial ends.
        """
        _inner_class_types = {"end_behavior": EndBehavior}

    id: str
    """
    Unique identifier for the object.
    """
    object: Literal["subscription"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    application: Optional[str]
    """
    ID of the Connect Application that created the subscription. Expandable.
    """
    application_fee_percent: Optional[float]
    """
    A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's account.
    """
    automatic_tax: AutomaticTax
    """
    Automatic tax settings for this subscription.
    """
    billing_cycle_anchor: float
    """
    The reference point that aligns future billing cycle dates. It sets the day of week for week intervals, the day of month for month and year intervals, and the month of year for year intervals. The timestamp is in UTC format.
    """
    billing_cycle_anchor_config: Optional[BillingCycleAnchorConfig]
    """
    The fixed values used to calculate the billing_cycle_anchor.
    """
    billing_mode: BillingMode
    """
    Controls how prorations and invoices for subscriptions are calculated and orchestrated.
    """
    billing_schedules: List[BillingSchedule]
    """
    Billing schedules for this subscription.
    """
    billing_thresholds: Optional[BillingThresholds]
    """
    Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period.
    """
    cancel_at: Optional[float]
    """
    A date in the future at which the subscription will automatically get canceled.
    """
    cancel_at_period_end: bool
    """
    Whether this subscription will (if status=active) or did (if status=canceled) cancel at the end of the current billing period.
    """
    canceled_at: Optional[float]
    """
    If the subscription has been canceled, the date of that cancellation. If the subscription was canceled with cancel_at_period_end, canceled_at will reflect the time of the most recent update request, not the end of the subscription period when the subscription is automatically moved to a canceled state.
    """
    cancellation_details: Optional[CancellationDetails]
    """
    Details about why this subscription was cancelled.
    """
    collection_method: Literal["charge_automatically", "send_invoice"]
    """
    Either charge_automatically, or send_invoice. When charging automatically, Zoneless will attempt to pay this subscription at the end of the cycle using the default source attached to the customer. When sending an invoice, Zoneless will email your customer an invoice with payment instructions and mark the subscription as active.
    """
    created: float
    """
    Time at which the object was created. Measured in seconds since the Unix epoch.
    """
    currency: Literal["usdc"]
    """
    Three-letter ISO currency code, in lowercase. Must be a supported currency.
    """
    customer: Union[str, "Customer"]
    """
    ID of the customer who owns the subscription. Expandable.
    """
    customer_account: Optional[str]
    """
    ID of the account representing the customer who owns the subscription.
    """
    days_until_due: Optional[float]
    """
    Number of days a customer has to pay invoices generated by this subscription. This value will be null for subscriptions where collection_method=charge_automatically.
    """
    default_payment_method: Optional[str]
    """
    ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over default_source. If neither are set, invoices will use the customer's invoice_settings.default_payment_method or default_source. Expandable.
    """
    default_source: Optional[str]
    """
    ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If default_payment_method is also set, default_payment_method will take precedence. Expandable.
    """
    default_tax_rates: Optional[List[ZonelessObject]]
    """
    The tax rates that will apply to any subscription item that does not have tax_rates set. Invoices created will have their default_tax_rates populated from the subscription.
    """
    description: Optional[str]
    """
    The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Zoneless surfaces. The maximum length is 500 characters.
    """
    discounts: List[Union[str, ZonelessObject]]
    """
    The discounts applied to the subscription. Subscription item discounts are applied before subscription discounts. Use `expand[]=discounts` to expand each discount.
    """
    ended_at: Optional[float]
    """
    If the subscription has ended, the date the subscription ended.
    """
    invoice_settings: InvoiceSettings
    """
    All invoices will be billed using the specified settings.
    """
    items: ListObject["SubscriptionItem"]
    """
    List of subscription items, each with an attached price.
    """
    latest_invoice: Optional[Union[str, "Invoice"]]
    """
    The most recent invoice this subscription has generated over its lifecycle (for example, when it cycles or is updated). Expandable.
    """
    livemode: bool
    """
    If the object exists in live mode, the value is true. If the object exists in test mode, the value is false.
    """
    managed_payments: Optional[ManagedPayments]
    """
    Settings for Managed Payments for this Subscription and resulting Invoices and PaymentIntents.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    next_pending_invoice_item_invoice: Optional[float]
    """
    Specifies the approximate timestamp on which any pending invoice items will be billed according to the schedule provided at pending_invoice_item_interval.
    """
    on_behalf_of: Optional[str]
    """
    The account (if any) the charge was made on behalf of for charges associated with this subscription. Expandable.
    """
    pause_collection: Optional[PauseCollection]
    """
    If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to paused.
    """
    payment_settings: Optional[PaymentSettings]
    """
    Payment settings passed on to invoices created by the subscription.
    """
    pending_invoice_item_interval: Optional[PendingInvoiceItemInterval]
    """
    Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling Create an invoice for the given subscription at the specified interval.
    """
    pending_setup_intent: Optional[str]
    """
    You can use this SetupIntent to collect user authentication when creating a subscription without immediate payment or updating a subscription's payment method, allowing you to optimize for off-session payments. Expandable.
    """
    pending_update: Optional[PendingUpdate]
    """
    If specified, pending updates that will be applied to the subscription once the latest_invoice has been paid.
    """
    presentment_details: Optional[PresentmentDetails]
    """
    A hash containing information about the currency presented to the customer.
    """
    schedule: Optional[str]
    """
    The schedule attached to the subscription. Expandable.
    """
    start_date: float
    """
    Date when the subscription was first created. The date might differ from the created date due to backdating.
    """
    status: Literal["active", "canceled", "unpaid", "incomplete", "incomplete_expired", "trialing", "past_due", "paused"]
    """
    Possible values are incomplete, incomplete_expired, trialing, active, past_due, canceled, unpaid, or paused.
    
    For collection_method=charge_automatically a subscription moves into incomplete if the initial payment attempt fails. A subscription in this status can only have metadata and default_source updated. Once the first invoice is paid, the subscription moves into an active status. If the first invoice is not paid within 23 hours, the subscription transitions to incomplete_expired. This is a terminal status, the open invoice will be voided and no further invoices will be generated.
    
    A subscription that is currently in a trial period is trialing and moves to active when the trial period is over.
    
    A subscription can only enter a paused status when a trial ends without a payment method. A paused subscription doesn't generate invoices and can be resumed after your customer adds their payment method. The paused status is different from pausing collection, which still generates invoices and leaves the subscription's status unchanged.
    
    If subscription collection_method=charge_automatically, it becomes past_due when payment is required but cannot be paid. Once Zoneless has exhausted all payment retry attempts, the subscription will become canceled or unpaid (depending on your subscriptions settings).
    
    If subscription collection_method=send_invoice it becomes past_due when its invoice is not paid by the due date, and canceled or unpaid if it is still not paid by an additional deadline after that.
    """
    test_clock: Optional[str]
    """
    ID of the test clock this subscription belongs to. Expandable.
    """
    transfer_data: Optional[TransferData]
    """
    The account (if any) the subscription's payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the subscription's invoices.
    """
    trial_end: Optional[float]
    """
    If the subscription has a trial, the end of that trial.
    """
    trial_settings: Optional[TrialSettings]
    """
    Settings related to subscription trials.
    """
    trial_start: Optional[float]
    """
    If the subscription has a trial, the beginning of that trial.
    """
    platform_account: str
    """
    The platform account that owns this resource.
    """
    subscription_delegation_pda: Optional[str]
    """
    Solana subscriptions program delegation PDA for this subscription. Set when the customer completes hosted checkout subscribe.
    """
    billing_lock_until: Optional[float]
    """
    Unix timestamp until which this subscription is claimed by a billing runner. Used to prevent duplicate cycle invoices across multiple API instances.
    """
    _inner_class_types = {"automatic_tax": AutomaticTax, "billing_cycle_anchor_config": BillingCycleAnchorConfig, "billing_mode": BillingMode, "billing_schedules": BillingSchedule, "billing_thresholds": BillingThresholds, "cancellation_details": CancellationDetails, "invoice_settings": InvoiceSettings, "managed_payments": ManagedPayments, "pause_collection": PauseCollection, "payment_settings": PaymentSettings, "pending_invoice_item_interval": PendingInvoiceItemInterval, "pending_update": PendingUpdate, "presentment_details": PresentmentDetails, "transfer_data": TransferData, "trial_settings": TrialSettings}
