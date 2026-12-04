"""Where the API is known to differ from Stripe's.

Each entry is a difference in the spec, not in the generator: change the API,
then remove the entry. `test_stripe_parity.py` fails on a difference that is
not listed here, and on an entry that no longer applies.
"""

from typing import Dict, Set

# Methods for the endpoints Stripe does not have.
ZONELESS_ONLY_METHODS = {
    ("billing", "monitor_status"),
    ("billing", "run_for_platform"),
    ("payouts", "broadcast"),
    ("payouts", "build"),
    ("topups", "check_deposits"),
}

# Resources Stripe does not have: what those methods return, and a wallet. An
# external account is a bank account or a card there, and a wallet here.
ZONELESS_ONLY = {
    "BillingMonitorStatus",
    "BillingRun",
    "CheckDepositsResponse",
    "ExternalWallet",
    "PayoutBatchBroadcastResponse",
    "PayoutBatchBuildResponse",
}

# Extensions that share a name with a Stripe field of another shape. A
# verification session's `related_person` is an ID here and an object there.
SAME_NAME = {"identity.VerificationSession": {"related_person"}}

# Methods that need `params` here and not in Stripe's SDK.
PARAMS_REQUIRED = {
    ("charges", "create"),
    ("checkout.sessions", "create"),
    ("identity.verification_sessions", "create"),
    ("subscriptions", "create"),
}

IDENTITY_SETTINGS = {
    "SettingsIdentity": {"didit", "provider", "rules"},
    "SettingsIdentityDidit": {
        "api_key",
        "kyb_workflow_id",
        "webhook_secret",
        "workflow_id",
    },
    "SettingsIdentityRules": {"country_thresholds", "payout_volume_threshold_cents"},
    "SettingsIdentityRulesCountryThreshold": {
        "countries",
        "payout_volume_threshold_cents",
    },
}

# Parameters Stripe's SDK does not have, by params class.
EXTRA_PARAMS: Dict[str, Set[str]] = {
    "AccountCreateParamsController": {"zoneless_dashboard"},
    "AccountCreateParamsControllerZonelessDashboard": {"type"},
    "AccountExternalAccountCreateParams": {
        "account_holder_name",
        "account_holder_type",
        "currency",
        "network",
        "wallet_address",
    },
    "AccountListParams": {"status"},
    "BillingRunForPlatformParams": {"batch_size"},
    "AccountRejectParams": {"pause_payouts"},
    **{
        f"Account{method}Params{suffix}": keys
        for method in ("Create", "Update")
        for suffix, keys in {
            "Capabilities": {"usdc_payouts"},
            "CapabilitiesUsdcPayouts": {"requested"},
            "Settings": {"dashboard", "identity", "privacy_url", "terms_url"},
            "SettingsDashboard": {"display_name", "timezone"},
            **IDENTITY_SETTINGS,
        }.items()
    },
    "EventListParams": {"related_object"},
    "InvoicePayParams": {"settlement_signature"},
    "PaymentIntentCreateParams": {"payment_method_types"},
    "PaymentIntentCreateParamsPaymentMethodData": {"shared_payment_granted_token"},
    "PaymentIntentListParams": {"status"},
    "PaymentIntentUpdateParams": {"payment_method_types"},
    "PayoutBroadcastParams": {
        "blockhash",
        "last_valid_block_height",
        "payouts",
        "signed_transaction",
    },
    "PayoutBuildParams": {"payouts"},
    "PaymentIntentUpdateParamsPaymentMethodData": {"shared_payment_granted_token"},
    "PriceCreateParamsProductDataTaxDetails": {"performance_locations"},
    "ProductCreateParams": {"identifiers"},
    "ProductCreateParamsDefaultPriceData": {"product"},
    "ProductCreateParamsDefaultPriceDataRecurring": {
        "meter",
        "trial_period_days",
        "usage_type",
    },
    "ProductCreateParamsIdentifiers": {
        "ean",
        "gtin",
        "isbn",
        "jan",
        "mpn",
        "nsn",
        "upc",
    },
    "ProductCreateParamsTaxDetails": {"performance_locations"},
    **{
        f"{resource}{method}Params{options}{suffix}": keys
        for resource, options in (
            ("Invoice", "PaymentSettingsPaymentMethodOptions"),
            ("PaymentLink", "PaymentMethodOptions"),
            ("Subscription", "PaymentSettingsPaymentMethodOptions"),
        )
        for method in ("Create", "Update")
        for suffix, keys in (("", {"crypto"}), ("Crypto", {"setup_future_usage"}))
    },
    "checkout.SessionCreateParams": {"after_completion", "payment_method_types"},
    "checkout.SessionCreateParamsAfterCompletion": {
        "hosted_confirmation",
        "redirect",
        "type",
    },
    "checkout.SessionCreateParamsAfterCompletionHostedConfirmation": {
        "custom_message"
    },
    "checkout.SessionCreateParamsAfterCompletionRedirect": {"url"},
    "checkout.SessionCreateParamsLineItem": {"dynamic_tax_rates"},
    "identity.VerificationSessionCreateParams": {"related_account"},
    "identity.VerificationSessionListParams": {"related_account"},
}

# Fields Stripe's SDK does not have, by class. Top-level fields that the spec
# flags as Zoneless extensions are expected and not listed.
EXTRA_FIELDS: Dict[str, Set[str]] = {
    "Account": {"login_links"},
    "Account.Capabilities": {"usdc_payouts"},
    "Account.Controller": {"zoneless_dashboard"},
    "Account.Controller.ZonelessDashboard": {"type"},
    "Account.Managed": {"disabled"},
    "Account.Settings": {"identity", "privacy_url", "terms_url"},
    "Account.Settings.Identity": {"didit", "provider", "rules"},
    "Account.Settings.Identity.Didit": {
        "api_key",
        "api_key_set",
        "kyb_workflow_id",
        "webhook_secret",
        "webhook_secret_set",
        "workflow_id",
    },
    "Account.Settings.Identity.Rules": {
        "country_thresholds",
        "payout_volume_threshold_cents",
    },
    "Account.Settings.Identity.Rules.CountryThreshold": {
        "countries",
        "payout_volume_threshold_cents",
    },
    "Balance.Available.SourceTypes": {"wallet"},
    "Balance.Pending.SourceTypes": {"wallet"},
    "Charge.PaymentMethodDetails.Crypto": {"fingerprint"},
    "Invoice": {"transfer_data"},
    "Invoice.TransferData": {"amount", "destination"},
    "PaymentIntent": {"shared_payment_granted_token"},
    "PaymentIntent.AmountDetails": {"enforce_arithmetic_validation"},
    "PaymentLink": {"created"},
    "Payout": {"account"},
    "Payout.Metadata": {
        "blockchain_tx",
        "gas_fee",
        "gas_fee_currency",
        "network",
        "viewer_url",
    },
    "Price.CurrencyOptions.CustomUnitAmount": {"enabled"},
    "Price.CustomUnitAmount": {"enabled"},
    "Topup": {"account", "arrival_date"},
    "checkout.Session.AfterCompletion": {"hosted_confirmation", "redirect", "type"},
    "checkout.Session.AfterCompletion.HostedConfirmation": {"custom_message"},
    "checkout.Session.AfterCompletion.Redirect": {"url"},
    "checkout.Session.Merchant": {
        "display_name",
        "icon_url",
        "privacy_url",
        "terms_url",
    },
    "checkout.Session.MerchantWallet": {
        "currency",
        "network",
        "usdc_mint",
        "wallet_address",
    },
    "checkout.Session.PaymentDetails": {"payer_wallet", "transaction_signature"},
}
