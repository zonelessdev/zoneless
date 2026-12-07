# File generated from the OpenAPI spec. Do not edit.

from typing import Dict, List, Union

from typing_extensions import Literal, NotRequired, TypedDict


class AccountCreateParams(TypedDict):
    business_profile: NotRequired["AccountCreateParamsBusinessProfile"]
    """
    Business information about the account.
    """
    business_type: NotRequired[Literal["individual", "company", "non_profit", "government_entity"]]
    """
    The business type. Most connected accounts are `individual`.
    """
    capabilities: NotRequired["AccountCreateParamsCapabilities"]
    """
    The capabilities requested for this account. Capabilities become `active` after the account completes onboarding.
    """
    controller: NotRequired["AccountCreateParamsController"]
    """
    Configuration for account control. For most Express accounts you can omit this; sensible defaults are applied.
    """
    country: NotRequired[str]
    """
    The country in which the account holder resides, or in which the business is legally established, as an ISO 3166-1 alpha-2 country code.
    """
    default_currency: NotRequired[str]
    """
    Currency code representing the default currency for the account. This is typically `usdc`.
    """
    email: NotRequired[str]
    """
    The email address of the account holder. This is only to make the account easier to identify to you. The platform controls all communication with connected accounts.
    """
    expand: NotRequired[List[str]]
    """
    Specifies which fields in the response should be expanded.
    """
    metadata: NotRequired[Dict[str, str]]
    """
    Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
    
    To remove a key, give it an empty value. To remove every key, give `metadata` an empty value.
    """
    settings: NotRequired["AccountCreateParamsSettings"]
    """
    Options for customizing how the account functions within Zoneless.
    """
    tos_acceptance: NotRequired["AccountCreateParamsTosAcceptance"]
    """
    Details on the account's acceptance of the Zoneless Services Agreement. This can only be updated for accounts where `controller.requirement_collection` is `application`, which includes Custom accounts. Defaults to a `full` service agreement when empty.
    """
    type: NotRequired[Literal["standard", "express", "custom", "none"]]
    """
    The type of account to create. Defaults to `express` if not specified.
    """


class AccountCreateParamsBusinessProfile(TypedDict):
    mcc: NotRequired[str]
    """
    The merchant category code for the account. MCCs classify businesses by type. Optional for USDC payout platforms, but available for record-keeping or compliance purposes.
    """
    name: NotRequired[str]
    """
    The customer-facing business name.
    """
    product_description: NotRequired[str]
    """
    Internal-only description of the product sold by, or service provided by, the business. Useful for the platform's own risk assessment and record-keeping.
    """
    support_email: NotRequired[str]
    """
    A publicly available email address for sending support issues to.
    """
    support_phone: NotRequired[str]
    """
    A publicly available phone number to call with support issues.
    """
    support_url: NotRequired[str]
    """
    A publicly available website for handling support issues.
    """
    url: NotRequired[str]
    """
    The business's publicly available website.
    """


class AccountCreateParamsCapabilities(TypedDict):
    transfers: NotRequired["AccountCreateParamsCapabilitiesTransfers"]
    """
    The transfers capability allows your platform to send transfers to this account.
    """
    usdc_payouts: NotRequired["AccountCreateParamsCapabilitiesUsdcPayouts"]
    """
    The USDC payouts capability allows the account to receive USDC payouts to their Solana wallet.
    """


class AccountCreateParamsCapabilitiesTransfers(TypedDict):
    requested: NotRequired[bool]
    """
    Passing `true` requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.
    """


class AccountCreateParamsCapabilitiesUsdcPayouts(TypedDict):
    requested: NotRequired[bool]
    """
    Passing `true` requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.
    """


class AccountCreateParamsController(TypedDict):
    fees: NotRequired["AccountCreateParamsControllerFees"]
    """
    Configuration for who pays fees for this account.
    """
    losses: NotRequired["AccountCreateParamsControllerLosses"]
    """
    Negative balance liability configuration.
    """
    requirement_collection: NotRequired[Literal["application", "zoneless"]]
    """
    Who is responsible for collecting the information this account is required to provide: your platform (`application`) or Zoneless (`zoneless`).
    """
    zoneless_dashboard: NotRequired["AccountCreateParamsControllerZonelessDashboard"]
    """
    Dashboard access configuration.
    """


class AccountCreateParamsControllerFees(TypedDict):
    payer: NotRequired[Literal["account", "application", "application_custom", "application_express"]]
    """
    The party responsible for paying fees on this account. Defaults to the payer for the type of the account.
    """


class AccountCreateParamsControllerLosses(TypedDict):
    payments: NotRequired[Literal["application", "zoneless"]]
    """
    Who is liable for negative balances. Defaults to `application` (your platform).
    """


class AccountCreateParamsControllerZonelessDashboard(TypedDict):
    type: Literal["express", "full", "none"]
    """
    Dashboard access level. Defaults to `express`.
    """


class AccountCreateParamsSettings(TypedDict):
    branding: NotRequired["AccountCreateParamsSettingsBranding"]
    """
    Settings used to apply the account's branding to the dashboard and other Zoneless surfaces.
    """
    dashboard: NotRequired["AccountCreateParamsSettingsDashboard"]
    """
    Settings used to configure the account within the dashboard.
    """
    identity: NotRequired["AccountCreateParamsSettingsIdentity"]
    """
    Identity verification (KYC) provider configuration. Only applicable for platform accounts.
    """
    payouts: NotRequired["AccountCreateParamsSettingsPayouts"]
    """
    Settings specific to the account's payouts.
    """
    privacy_url: NotRequired[str]
    """
    URL to the platform's Privacy Policy page, shown during connected account onboarding. Only applicable for platform accounts.
    """
    terms_url: NotRequired[str]
    """
    URL to the platform's Terms of Service page, shown during connected account onboarding. Only applicable for platform accounts.
    """


class AccountCreateParamsSettingsBranding(TypedDict):
    icon: NotRequired[str]
    """
    An icon for the account. Must be square and at least 128px x 128px.
    """
    logo: NotRequired[str]
    """
    A logo for the account that will be used in the dashboard.
    """
    primary_color: NotRequired[str]
    """
    A CSS hex color value representing the primary branding color for this account, for example `#663399`.
    """
    secondary_color: NotRequired[str]
    """
    A CSS hex color value representing the secondary branding color for this account.
    """


class AccountCreateParamsSettingsDashboard(TypedDict):
    display_name: NotRequired[str]
    """
    The display name for this account. Used on the dashboard to differentiate between accounts.
    """
    timezone: NotRequired[str]
    """
    The timezone used in the dashboard for this account, as an IANA Time Zone Database name.
    """


class AccountCreateParamsSettingsIdentity(TypedDict):
    didit: NotRequired["AccountCreateParamsSettingsIdentityDidit"]
    """
    Credentials for the platform's own Didit account.
    """
    provider: NotRequired[Literal["didit"]]
    """
    Active identity verification provider.
    """
    rules: NotRequired["AccountCreateParamsSettingsIdentityRules"]
    """
    Rules that promote identity verification requirements onto connected accounts.
    """


class AccountCreateParamsSettingsIdentityDidit(TypedDict):
    api_key: NotRequired[str]
    """
    Didit application API key. Write-only: it is encrypted at rest and never returned.
    """
    kyb_workflow_id: NotRequired[str]
    """
    Didit KYB workflow ID used for company, non-profit and government accounts. When unset, business accounts fall back to `workflow_id`.
    """
    webhook_secret: NotRequired[str]
    """
    Didit webhook destination shared secret. Write-only: it is encrypted at rest and never returned.
    """
    workflow_id: NotRequired[str]
    """
    Didit KYC workflow ID used for individual verification sessions.
    """


class AccountCreateParamsSettingsIdentityRules(TypedDict):
    country_thresholds: NotRequired[List["AccountCreateParamsSettingsIdentityRulesCountryThreshold"]]
    """
    Per-country payout volume thresholds. The first row matching the account's country wins over the default.
    """
    payout_volume_threshold_cents: NotRequired[int]
    """
    Default lifetime paid payout volume, in cents, after which identity document verification becomes due when no country override matches. Null or omitted means no default threshold.
    """


class AccountCreateParamsSettingsIdentityRulesCountryThreshold(TypedDict):
    countries: List[str]
    """
    ISO 3166-1 alpha-2 country codes this override applies to.
    """
    payout_volume_threshold_cents: int
    """
    Lifetime paid payout volume, in cents, after which identity document verification becomes due.
    """


class AccountCreateParamsSettingsPayouts(TypedDict):
    debit_negative_balances: NotRequired[bool]
    """
    Whether future payouts are reduced to recover negative balances.
    
    A connected Solana wallet cannot be debited directly, so a negative balance is recovered by deducting from future payout amounts.
    """
    schedule: NotRequired["AccountCreateParamsSettingsPayoutsSchedule"]
    """
    Details on when funds from transfers are available, and when they are paid out to an external wallet.
    """
    statement_descriptor: NotRequired[str]
    """
    An internal label for payouts from this account. Stored for reference; it does not appear on blockchain transactions.
    """


class AccountCreateParamsSettingsPayoutsSchedule(TypedDict):
    delay_days: NotRequired[Union[int, Literal["minimum"]]]
    """
    The number of days funds are held before being paid out. May also be set to `minimum`, representing the lowest available value for the account country. Default is `minimum`.
    """
    interval: NotRequired[Literal["daily", "weekly", "monthly", "manual"]]
    """
    How frequently available funds are paid out. One of `daily`, `manual`, `weekly`, or `monthly`. Default is `daily`.
    """
    monthly_anchor: NotRequired[int]
    """
    The day of the month when available funds are paid out, specified as a number between 1 and 31. Required and applicable only if `interval` is `monthly`.
    """
    weekly_anchor: NotRequired[Literal["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]]
    """
    The day of the week when available funds are paid out. Required and applicable only if `interval` is `weekly`.
    """


class AccountCreateParamsTosAcceptance(TypedDict):
    date: NotRequired[int]
    """
    The Unix timestamp marking when the account representative accepted their service agreement. Required if `ip` or `user_agent` is provided.
    """
    ip: NotRequired[str]
    """
    The IP address from which the account representative accepted their service agreement. Required if `date` or `user_agent` is provided.
    """
    service_agreement: NotRequired[Literal["full", "recipient"]]
    """
    The user's service agreement type. `full` is the full Zoneless services agreement; `recipient` is a limited agreement for recipient-only accounts.
    """
    user_agent: NotRequired[str]
    """
    The user agent of the browser from which the account representative accepted their service agreement.
    """
