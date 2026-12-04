"""Where the API is known to differ from Stripe's, and the spec does not say so.

A field or a parameter the spec flags as a Zoneless extension is not listed
here: the generator writes those to `spec_extensions.py`. Each entry here is a
difference in the spec, not in the generator: change the API, or flag it in
the spec, then remove the entry. `test_stripe_parity.py` fails on a difference
that is neither flagged nor listed, and on an entry that no longer applies.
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
# verification session's `related_person` is an ID here and an object there,
# and an interval of a subscription can be `hour` here.
SAME_NAME = {
    "Subscription.BillingSchedule.BillUntil.Duration": {"interval"},
    "Subscription.PendingInvoiceItemInterval": {"interval"},
    "identity.VerificationSession": {"related_person"},
    "identity.VerificationSessionCreateParams": {"related_person"},
}

# Methods that need `params` here and not in Stripe's SDK.
PARAMS_REQUIRED = {
    ("charges", "create"),
    ("checkout.sessions", "create"),
    ("identity.verification_sessions", "create"),
    ("subscriptions", "create"),
}

# Parameters Stripe's SDK does not have and the spec does not flag as
# extensions, by params class. The ones it flags are in `spec_extensions.py`.
EXTRA_PARAMS: Dict[str, Set[str]] = {
    "BillingRunForPlatformParams": {"batch_size"},
    "PaymentIntentCreateParams": {"payment_method_types"},
    "PaymentIntentCreateParamsPaymentMethodData": {"shared_payment_granted_token"},
    "PaymentIntentUpdateParams": {"payment_method_types"},
    "PaymentIntentUpdateParamsPaymentMethodData": {"shared_payment_granted_token"},
    "PayoutBroadcastParams": {
        "blockhash",
        "last_valid_block_height",
        "payouts",
        "signed_transaction",
    },
    "PayoutBuildParams": {"payouts"},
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
    "checkout.SessionCreateParams": {"payment_method_types"},
}
