# File generated from the OpenAPI spec. Do not edit.

from typing import ClassVar, Dict, List, Optional, Union

from typing_extensions import TYPE_CHECKING, Literal

from zoneless._list_object import ListObject
from zoneless._zoneless_object import ZonelessObject

if TYPE_CHECKING:
    from zoneless._external_wallet import ExternalWallet
    from zoneless._login_link import LoginLink
    from zoneless._person import Person


class Account(ZonelessObject):
    """
    Stripe-compatible Account object for Zoneless Connect.
    """
    OBJECT_NAME: ClassVar[Literal["account"]] = "account"
    class BusinessProfile(ZonelessObject):
        mcc: Optional[str]
        """
        The merchant category code for the account. MCCs classify businesses by the type of goods or services they provide.
        """
        name: Optional[str]
        """
        The customer-facing business name
        """
        product_description: Optional[str]
        """
        Internal-only description of the product sold or service provided. Used for risk assessment and won't be shown to customers.
        """
        support_email: Optional[str]
        """
        A publicly available email for support
        """
        support_phone: Optional[str]
        """
        A publicly available phone number for support
        """
        support_url: Optional[str]
        """
        A publicly available website for the business
        """
        url: Optional[str]
        """
        The business's public-facing URL
        """

    class Capabilities(ZonelessObject):
        transfers: Literal["active", "inactive", "pending"]
        """
        The status of the transfers capability
        """
        usdc_payouts: Literal["active", "inactive", "pending"]
        """
        The status of the USDC payouts capability.
        
        - Stripe uses card_payments, we use usdc_payouts
        """

    class Controller(ZonelessObject):
        class Fees(ZonelessObject):
            payer: Literal["account", "application", "application_custom", "application_express"]
            """
            A value indicating the responsible payer of fees. - account: The account is responsible for paying Zoneless fees - application: The Connect application is responsible for Zoneless fees - application_custom: The application is responsible for fees matching Custom account behavior - application_express: The application is responsible for fees matching Express account behavior
            """

        class Losses(ZonelessObject):
            payments: Literal["application", "zoneless"]
            """
            A value indicating who is liable for losses
            """

        class ZonelessDashboard(ZonelessObject):
            type: Literal["express", "full", "none"]
            """
            Whether this account has access to the full Zoneless dashboard
            """

        is_controller: bool
        """
        `true` if the Connect application retrieving the resource controls the account and can therefore exercise platform controls. Otherwise, this field is null.
        """
        type: Literal["account", "application"]
        """
        The controller type. Can be `application` or `account`. For Express accounts, this is typically `application`.
        """
        fees: Fees
        """
        A hash of configuration for who pays Zoneless fees for product usage on this account.
        """
        losses: Losses
        """
        A hash of configuration for products that have negative balance liability.
        """
        requirement_collection: Literal["application", "zoneless"]
        """
        A value indicating responsibility for collecting requirements on this account. For Express, this is `zoneless`. For Custom, this is `application`.
        """
        zoneless_dashboard: ZonelessDashboard
        """
        A hash of configuration for Zoneless-hosted dashboards.
        """
        _inner_class_types = {"fees": Fees, "losses": Losses, "zoneless_dashboard": ZonelessDashboard}

    class FutureRequirements(ZonelessObject):
        class Alternative(ZonelessObject):
            alternative_fields_due: List[str]
            """
            Fields that can be provided to resolve all fields in original_fields_due
            """
            original_fields_due: List[str]
            """
            Fields that are due and can be resolved by providing all fields in alternative_fields_due
            """

        class Error(ZonelessObject):
            code: str
            """
            The code for the type of error
            """
            reason: str
            """
            An informative message that indicates the error type and provides additional details
            """
            requirement: str
            """
            The specific field that caused the error
            """

        alternatives: List[Alternative]
        """
        Fields that are due and can be resolved by providing alternative fields instead.
        """
        current_deadline: Optional[float]
        """
        This is set when there's a deadline for collecting requirements. Unix timestamp in seconds.
        """
        currently_due: List[str]
        """
        Fields that are required and must be collected by the specified date.
        """
        disabled_reason: Optional[str]
        """
        If the capability is disabled, this explains why.
        """
        errors: List[Error]
        """
        Fields that are errored and require user intervention.
        """
        eventually_due: List[str]
        """
        Fields that need to be collected assuming all volume thresholds are reached.
        """
        past_due: List[str]
        """
        Fields that weren't collected by the deadline.
        """
        pending_verification: List[str]
        """
        Fields that might become required depending on verification results.
        """
        _inner_class_types = {"alternatives": Alternative, "errors": Error}

    class Requirements(ZonelessObject):
        class Alternative(ZonelessObject):
            alternative_fields_due: List[str]
            """
            Fields that can be provided to resolve all fields in original_fields_due
            """
            original_fields_due: List[str]
            """
            Fields that are due and can be resolved by providing all fields in alternative_fields_due
            """

        class Error(ZonelessObject):
            code: str
            """
            The code for the type of error
            """
            reason: str
            """
            An informative message that indicates the error type and provides additional details
            """
            requirement: str
            """
            The specific field that caused the error
            """

        alternatives: List[Alternative]
        """
        Fields that are due and can be resolved by providing alternative fields instead.
        """
        current_deadline: Optional[float]
        """
        Date by which the fields in `currently_due` must be collected to keep the account enabled. Unix timestamp in seconds.
        """
        currently_due: List[str]
        """
        Fields that are required and currently missing. These must be provided before charges can be processed.
        """
        disabled_reason: Optional[str]
        """
        If the account is disabled, this explains why.
        """
        errors: List[Error]
        """
        Fields that are currently errored and require user intervention.
        """
        eventually_due: List[str]
        """
        Fields that need to be collected assuming all volume thresholds are reached.
        """
        past_due: List[str]
        """
        Fields that weren't collected yet but are required before the deadline. These fields need to be collected to keep the capability enabled.
        """
        pending_verification: List[str]
        """
        Fields that might become required depending on the results of verification. Will be an empty array unless a verification check fails.
        """
        _inner_class_types = {"alternatives": Alternative, "errors": Error}

    class Settings(ZonelessObject):
        class Branding(ZonelessObject):
            icon: Optional[str]
            """
            An icon for the account (file upload ID or URL)
            """
            logo: Optional[str]
            """
            A logo for the account (file upload ID or URL)
            """
            primary_color: Optional[str]
            """
            A CSS hex color value for the primary branding color
            """
            secondary_color: Optional[str]
            """
            A CSS hex color value for the secondary branding color
            """

        class Dashboard(ZonelessObject):
            display_name: Optional[str]
            """
            The display name for this account. This is used on the Zoneless Dashboard to differentiate between accounts.
            """
            timezone: Optional[str]
            """
            The timezone used in the Zoneless Dashboard for this account. A list of possible time zone values is maintained at the IANA Time Zone Database.
            """

        class Payouts(ZonelessObject):
            class Schedule(ZonelessObject):
                delay_days: Union[Literal["minimum"], float]
                """
                The number of days charges for the account are held before being paid out.
                """
                interval: Literal["daily", "weekly", "monthly", "manual"]
                """
                How frequently available funds are paid out. Can be `daily`, `weekly`, `monthly`, or `manual`.
                """
                monthly_anchor: float
                """
                The day of the month funds are paid out. Only shown if `interval` is monthly. Ranges from 1-31.
                """
                weekly_anchor: Literal["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
                """
                The day of the week funds are paid out. Only shown if `interval` is weekly.
                """

            debit_negative_balances: bool
            """
            A Boolean indicating if Zoneless should attempt to reclaim negative balances from an attached wallet.
            """
            schedule: Schedule
            """
            Details on when funds from charges are available.
            """
            statement_descriptor: Optional[str]
            """
            The text that appears on the bank statement for payouts.
            """
            _inner_class_types = {"schedule": Schedule}

        class Identity(ZonelessObject):
            class Didit(ZonelessObject):
                api_key: Optional[str]
                """
                Didit application API key. Write-only: encrypted at rest; redacted (null) on retrieve.
                """
                workflow_id: Optional[str]
                """
                Didit KYC workflow ID used for individual verification sessions
                """
                kyb_workflow_id: Optional[str]
                """
                Didit KYB workflow ID used for company / non-profit / government accounts. When unset, business accounts fall back to workflow_id.
                """
                webhook_secret: Optional[str]
                """
                Didit webhook destination shared secret. Write-only: encrypted at rest; redacted (null) on retrieve.
                """
                api_key_set: bool
                """
                True when an API key is stored (secrets are never returned).
                """
                webhook_secret_set: bool
                """
                True when a webhook secret is stored (secrets are never returned).
                """

            class Rules(ZonelessObject):
                class CountryThreshold(ZonelessObject):
                    countries: List[str]
                    """
                    ISO 3166-1 alpha-2 country codes this override applies to
                    """
                    payout_volume_threshold_cents: float
                    """
                    Lifetime paid payout volume (cents) that promotes document IDV
                    """

                payout_volume_threshold_cents: Optional[float]
                """
                Default lifetime paid payout volume (cents) that promotes `individual.verification.document` to currently_due when no country override matches. null / omitted = no default threshold.
                """
                country_thresholds: Optional[List[CountryThreshold]]
                """
                Per-country payout volume thresholds. First matching row for `account.country` wins over the default.
                """
                _inner_class_types = {"country_thresholds": CountryThreshold}

            provider: Optional[Literal["didit"]]
            """
            Active identity verification provider
            """
            didit: Optional[Didit]
            """
            Didit BYO credentials (api_key / webhook_secret are write-only)
            """
            rules: Optional[Rules]
            """
            Rules that promote IDV requirements onto connected accounts
            """
            _inner_class_types = {"didit": Didit, "rules": Rules}

        branding: Branding
        """
        Settings related to the account's branding.
        """
        dashboard: Dashboard
        """
        Settings used to configure the account within the Zoneless dashboard.
        """
        payouts: Payouts
        """
        Settings specific to the account's payouts.
        """
        identity: Optional[Identity]
        """
        Identity verification provider credentials and threshold rules. Only applicable for platform accounts. Secrets are write-only.
        """
        terms_url: Optional[str]
        """
        URL to the platform's Terms of Service page. Only applicable for platform accounts.
        """
        privacy_url: Optional[str]
        """
        URL to the platform's Privacy Policy page. Only applicable for platform accounts.
        """
        _inner_class_types = {"branding": Branding, "dashboard": Dashboard, "payouts": Payouts, "identity": Identity}

    class TosAcceptance(ZonelessObject):
        date: Optional[float]
        """
        Unix timestamp in seconds when TOS was accepted
        """
        ip: Optional[str]
        """
        The IP address from which the TOS was accepted
        """
        service_agreement: Optional[Literal["full", "recipient"]]
        """
        The user's service agreement type. Either `full` or `recipient`. Express accounts must accept the full agreement.
        """
        user_agent: Optional[str]
        """
        The user agent of the browser from which the TOS was accepted
        """

    class Managed(ZonelessObject):
        disabled: bool
        """
        True if the instance operator has disabled this platform
        """

    id: str
    """
    Unique identifier for the object (e.g., "acct_z1234...")
    """
    object: Literal["account"]
    """
    String representing the object's type. Always "account"
    """
    business_profile: Optional[BusinessProfile]
    """
    Business information about the account.
    """
    business_type: Optional[Literal["individual", "company", "non_profit", "government_entity"]]
    """
    The business type. Individual, company, non-profit, or government entity.
    """
    capabilities: Capabilities
    """
    A hash containing the set of capabilities that was requested for this account and their associated states.
    """
    charges_enabled: bool
    """
    Whether the account can accept charges/payments
    """
    controller: Controller
    """
    Information about the controller of this account.
    """
    country: str
    """
    The account's country (ISO 3166-1 alpha-2)
    """
    created: float
    """
    Unix timestamp in seconds when the account was created
    """
    default_currency: str
    """
    Three-letter currency code, in lowercase (e.g., "usdc")
    """
    details_submitted: bool
    """
    Whether account details have been submitted
    """
    email: Optional[str]
    """
    An email address associated with the account
    """
    external_accounts: ListObject["ExternalWallet"]
    """
    External accounts (wallets) attached to this account. Only returned for requests where controller.is_controller is true.
    """
    future_requirements: Optional[FutureRequirements]
    """
    Information about future requirements for the account. Shows requirements that will be needed in the future.
    """
    individual: Optional["Person"]
    """
    Information about the person represented by the account. Only present when business_type is "individual".
    """
    login_links: ListObject["LoginLink"]
    """
    Login links for the Express dashboard. Only returned for Express accounts.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs for storing additional information
    """
    payouts_enabled: bool
    """
    Whether payouts can be sent to the external wallet
    """
    requirements: Optional[Requirements]
    """
    Information about the requirements for the account. Shows what information is needed to enable capabilities.
    """
    settings: Optional[Settings]
    """
    Account settings for various features.
    """
    tos_acceptance: Optional[TosAcceptance]
    """
    Details on the acceptance of the Terms of Service
    """
    type: Literal["express", "none", "standard", "custom"]
    """
    The Zoneless account type. - express: Zoneless-hosted onboarding and dashboard - custom: Platform handles onboarding, Zoneless handles payouts - standard: Full dashboard access (rarely used) - none: Created with controller attributes that don't map to a type
    """
    platform_account: str
    """
    The platform account that owns this account. For connected accounts, this is the platform's account ID. For platform accounts, this is self-referential (equals the account's own id). This enables multi-tenant operation where multiple platforms can each have their own connected accounts.
    """
    managed: Optional[Managed]
    """
    Managed-hosting metadata, set by the instance operator (operator mode only). When `disabled` is true, all API access for the platform and its connected accounts is rejected.
    """
    deleted: Optional[Literal[True]]
    """
    Always true for a deleted object
    """
    _inner_class_types = {"business_profile": BusinessProfile, "capabilities": Capabilities, "controller": Controller, "future_requirements": FutureRequirements, "requirements": Requirements, "settings": Settings, "tos_acceptance": TosAcceptance, "managed": Managed}
