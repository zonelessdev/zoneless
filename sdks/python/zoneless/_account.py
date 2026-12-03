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
        The merchant category code for the account. MCCs classify businesses by type. This field is optional for USDC payout platforms but available for record-keeping or compliance purposes.
        """
        name: Optional[str]
        """
        The customer-facing business name.
        """
        product_description: Optional[str]
        """
        Internal-only description of the product sold or service provided by the business. Useful for the platform's own risk assessment and record-keeping.
        """
        support_email: Optional[str]
        """
        A publicly available email address for sending support issues to.
        """
        support_phone: Optional[str]
        """
        A publicly available phone number to call with support issues.
        """
        support_url: Optional[str]
        """
        A publicly available website for handling support issues.
        """
        url: Optional[str]
        """
        The business's publicly available website.
        """

    class Capabilities(ZonelessObject):
        transfers: Literal["active", "inactive", "pending"]
        """
        The status of the transfers capability, or whether your platform can transfer funds to the account.
        """
        usdc_payouts: Literal["active", "inactive", "pending"]
        """
        The status of the USDC payouts capability, or whether the account can receive USDC payouts to their Solana wallet.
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
            The dashboard this account has access to.
            """

        is_controller: bool
        """
        `true` if your platform controls this account.
        """
        type: Literal["account", "application"]
        """
        The controller type.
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
        Who collects onboarding requirements.
        """
        zoneless_dashboard: ZonelessDashboard
        """
        Dashboard access configuration.
        """
        _inner_class_types = {"fees": Fees, "losses": Losses, "zoneless_dashboard": ZonelessDashboard}

    class FutureRequirements(ZonelessObject):
        class Alternative(ZonelessObject):
            alternative_fields_due: List[str]
            """
            Fields that can be provided to resolve all fields in `original_fields_due`.
            """
            original_fields_due: List[str]
            """
            Fields that are due and can be resolved by providing all fields in `alternative_fields_due`.
            """

        class Error(ZonelessObject):
            code: str
            """
            The error code (e.g., `information_missing`, `invalid_value_other`).
            """
            reason: str
            """
            A human-readable description of the error.
            """
            requirement: str
            """
            The field that needs to be fixed.
            """

        alternatives: List[Alternative]
        """
        Fields that are due and can be resolved by providing the corresponding alternative fields instead.
        """
        current_deadline: Optional[int]
        """
        Date on which `future_requirements` becomes the main `requirements` hash and `future_requirements` becomes empty.
        """
        currently_due: List[str]
        """
        Fields that need to be resolved to keep the account enabled.
        """
        disabled_reason: Optional[str]
        """
        If the account will be disabled when these requirements take effect, this describes why.
        """
        errors: List[Error]
        """
        Details about validation and verification failures for `due` requirements that must be resolved.
        """
        eventually_due: List[str]
        """
        Fields you must collect when all thresholds are reached.
        """
        past_due: List[str]
        """
        Fields that haven't been resolved by `requirements.current_deadline`.
        """
        pending_verification: List[str]
        """
        Fields that are being reviewed, or might become required depending on the results of a review.
        """
        _inner_class_types = {"alternatives": Alternative, "errors": Error}

    class Requirements(ZonelessObject):
        class Alternative(ZonelessObject):
            alternative_fields_due: List[str]
            """
            Fields that can be provided to resolve all fields in `original_fields_due`.
            """
            original_fields_due: List[str]
            """
            Fields that are due and can be resolved by providing all fields in `alternative_fields_due`.
            """

        class Error(ZonelessObject):
            code: str
            """
            The error code (e.g., `information_missing`, `invalid_value_other`).
            """
            reason: str
            """
            A human-readable description of the error.
            """
            requirement: str
            """
            The field that needs to be fixed.
            """

        alternatives: List[Alternative]
        """
        Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again.
        """
        current_deadline: Optional[int]
        """
        Date by which the fields in `currently_due` must be collected to keep the account enabled. These fields may disable the account sooner if the next threshold is reached before they are collected.
        """
        currently_due: List[str]
        """
        Fields that need to be resolved to keep the account enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the account is disabled.
        """
        disabled_reason: Optional[str]
        """
        If the account is disabled, this describes why (e.g., `requirements.past_due`, `rejected.fraud`).
        """
        errors: List[Error]
        """
        Details about validation failures that need to be resolved.
        """
        eventually_due: List[str]
        """
        Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and `current_deadline` becomes set.
        """
        past_due: List[str]
        """
        Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the account.
        """
        pending_verification: List[str]
        """
        Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`.
        """
        _inner_class_types = {"alternatives": Alternative, "errors": Error}

    class Settings(ZonelessObject):
        class Branding(ZonelessObject):
            icon: Optional[str]
            """
            An icon for the account. Must be square and at least 128px x 128px.
            """
            logo: Optional[str]
            """
            A logo for the account that will be used in the dashboard.
            """
            primary_color: Optional[str]
            """
            A CSS hex color value representing the primary branding color for this account.
            """
            secondary_color: Optional[str]
            """
            A CSS hex color value representing the secondary branding color for this account.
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
                delay_days: Union[Literal["minimum"], int]
                """
                The number of days funds are held before being paid out.
                """
                interval: Literal["daily", "weekly", "monthly", "manual"]
                """
                How frequently funds will be paid out.
                """
                monthly_anchor: int
                """
                The day of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.
                """
                weekly_anchor: Literal["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
                """
                The day of the week funds will be paid out. Only shown if `interval` is weekly.
                """

            debit_negative_balances: bool
            """
            A Boolean indicating whether Zoneless should deduct future payouts to recover negative balances. The default value is `false` when `controller.requirement_collection` is `application`, which includes Custom accounts, otherwise `true`.
            
            **Difference from Stripe:** Unlike bank accounts, Zoneless cannot directly debit a connected Solana wallet. Instead, negative balances are recovered by deducting from future payout amounts.
            """
            schedule: Schedule
            """
            Details on when funds from transfers are available, and when they are paid out to an external wallet.
            """
            statement_descriptor: Optional[str]
            """
            An internal label for payouts from this account. This is stored for reference purposes but does not appear on blockchain transactions.
            
            **Difference from Stripe:** Unlike bank transfers, Solana USDC transactions do not display statement descriptors. This field is retained for API compatibility and internal record-keeping.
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
                    payout_volume_threshold_cents: int
                    """
                    Lifetime paid payout volume (cents) that promotes document IDV
                    """

                payout_volume_threshold_cents: Optional[int]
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
        Settings used to apply the account's branding to the dashboard and other Zoneless surfaces.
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
        URL to the platform's Terms of Service page. Only present on platform accounts.
        """
        privacy_url: Optional[str]
        """
        URL to the platform's Privacy Policy page. Only present on platform accounts.
        """
        _inner_class_types = {"branding": Branding, "dashboard": Dashboard, "payouts": Payouts, "identity": Identity}

    class TosAcceptance(ZonelessObject):
        date: Optional[int]
        """
        The Unix timestamp marking when the account representative accepted their service agreement.
        """
        ip: Optional[str]
        """
        The IP address from which the account representative accepted their service agreement.
        """
        service_agreement: Optional[Literal["full", "recipient"]]
        """
        The user's service agreement type.
        """
        user_agent: Optional[str]
        """
        The user agent of the browser from which the account representative accepted their service agreement.
        """

    class Managed(ZonelessObject):
        disabled: bool
        """
        True if the instance operator has disabled this platform
        """

    id: str
    """
    Unique identifier for the object. Zoneless account IDs are prefixed with `acct_z_`.
    """
    object: Literal["account"]
    """
    String representing the object's type. Objects of the same type share the same value.
    """
    business_profile: Optional[BusinessProfile]
    """
    Business information about the account.
    """
    business_type: Optional[Literal["individual", "company", "non_profit", "government_entity"]]
    """
    The business type. Most connected accounts are `individual`.
    """
    capabilities: Capabilities
    """
    A hash containing the set of capabilities that was requested for this account and their associated states. Keys are names of capabilities. Values may be `active`, `inactive`, or `pending`.
    
    **Difference from Stripe:** Zoneless has two capabilities: `transfers` and `usdc_payouts`. Stripe's payment method capabilities (card_payments, etc.) are not applicable since Zoneless uses USDC on Solana.
    """
    charges_enabled: bool
    """
    Whether the account can receive charges/payments. Defaults to `false` until the account completes onboarding.
    
    **Difference from Stripe:** In Stripe, this indicates whether the account can process card payments. In Zoneless, this field is retained for API compatibility but is less relevant since Zoneless handles USDC payouts rather than card processing.
    """
    controller: Controller
    """
    Configuration for who manages the account. For Express accounts, this is automatically configured.
    """
    country: str
    """
    The account's country.
    """
    created: int
    """
    Time at which the account was connected. Measured in seconds since the Unix epoch.
    """
    default_currency: str
    """
    The default currency for the account. For Zoneless accounts, this is always `usdc`.
    
    **Difference from Stripe:** Always `usdc` instead of fiat currency codes like `usd`.
    """
    details_submitted: bool
    """
    Whether account details have been submitted. Accounts with Zoneless Dashboard access, which includes Express accounts, cannot receive payouts before this is true. Accounts where this is false should be directed to an onboarding flow to finish submitting account details.
    """
    email: Optional[str]
    """
    An email address associated with the account. It's not used for authentication. This field is available for the platform to use for communication purposes.
    """
    external_accounts: ListObject["ExternalWallet"]
    """
    External accounts (Solana wallets) currently attached to this account. External accounts are only returned for requests where `controller[is_controller]` is true.
    
    **Difference from Stripe:** Contains Solana wallet addresses instead of bank accounts and debit cards. These wallets receive USDC payouts.
    """
    future_requirements: Optional[FutureRequirements]
    """
    Details about the upcoming new requirements for the account, including what information needs to be collected, verified, or reviewed, and by when.
    """
    individual: Optional["Person"]
    """
    Information about the person represented by the account. This property is null unless `business_type` is set to `individual`. After you create an Account Link to start Zoneless Onboarding, only a subset of this property is returned for accounts where `controller.requirement_collection` is `zoneless`, which includes Express accounts.
    """
    login_links: ListObject["LoginLink"]
    """
    Login links for accessing the Express dashboard. Only returned for Express accounts when `controller.is_controller` is true.
    
    **Difference from Stripe:** This is included in the account response for convenience. In Stripe's API, login links must be created separately.
    """
    metadata: Dict[str, str]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    """
    payouts_enabled: bool
    """
    Whether the funds in this account can be paid out.
    """
    requirements: Optional[Requirements]
    """
    Details about the requirements for the account, including what information needs to be collected, verified, or reviewed, and by when. After a requirement is collected, verified, or reviewed, it is considered resolved. Most requirements can be addressed programmatically, however, some must be completed through a form or challenge using the Zoneless Interface.
    """
    settings: Optional[Settings]
    """
    Options for customizing how the account functions within Zoneless.
    
    **Difference from Stripe:** Zoneless settings are simpler since they focus on USDC payouts rather than card payments, invoices, and other Stripe-specific features.
    """
    tos_acceptance: Optional[TosAcceptance]
    """
    Details on the acceptance of the Zoneless Services Agreement by the account representative.
    """
    type: Literal["express", "none", "standard", "custom"]
    """
    The Zoneless account type. For most platforms, `express` is recommended.
    """
    platform_account: str
    """
    The platform account that owns this account. For connected accounts, this is the platform's account ID. For platform accounts, this is self-referential (equals the account's own `id`).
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
