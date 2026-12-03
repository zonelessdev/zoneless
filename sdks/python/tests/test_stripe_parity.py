"""Checks the SDK's shape against Stripe's own Python SDK.

A Stripe integration should move to Zoneless by changing its import and client
constructor only, so everything declared here must exist in Stripe's SDK
under the same name and with the same signature.
"""

import inspect
import json
from pathlib import Path
from typing import Dict, List, Optional, Set, Tuple

import pytest
import stripe
import stripe.params

import zoneless
import zoneless.params
from zoneless._object_classes import _OBJECT_CLASSES
from zoneless._v1_services import _subservices

from .conftest import service_methods

SPEC = json.loads(
    (Path(__file__).parents[3] / "libs/openapi/openapi.json").read_text()
)
ZONELESS = zoneless.ZonelessClient("sk_z_test", base_url="https://api.example.com")
STRIPE = stripe.StripeClient("sk_test")
RESOURCES = sorted(name for _, name in _OBJECT_CLASSES.values() if name != "ListObject")
PARAMS = sorted(name for name in vars(zoneless.params) if "Params" in name)

# Where the API is known to differ from Stripe's. Each entry is a difference in
# the spec, not in the generator: change the API, then remove the entry. An
# entry that no longer applies fails the tests as well.

# Methods that need `params` here and not in Stripe's SDK.
PARAMS_REQUIRED = {("charges", "create"), ("subscriptions", "create")}

# Parameters Stripe's SDK does not have, by params class.
EXTRA_PARAMS: Dict[str, Set[str]] = {
    "EventListParams": {"related_object"},
    "InvoicePayParams": {"settlement_signature"},
    "PaymentIntentCreateParams": {"payment_method_types"},
    "PaymentIntentCreateParamsPaymentMethodData": {"shared_payment_granted_token"},
    "PaymentIntentListParams": {"status"},
    "PaymentIntentUpdateParams": {"payment_method_types"},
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
        f"{resource}{method}ParamsPaymentSettingsPaymentMethodOptions{suffix}": keys
        for resource in ("Invoice", "Subscription")
        for method in ("Create", "Update")
        for suffix, keys in (("", {"crypto"}), ("Crypto", {"setup_future_usage"}))
    },
}

# Fields Stripe's SDK does not have, by class. Top-level fields that the spec
# flags as Zoneless extensions are expected and not listed.
EXTRA_FIELDS: Dict[str, Set[str]] = {
    "Balance.Available.SourceTypes": {"wallet"},
    "Balance.Pending.SourceTypes": {"wallet"},
    "Charge.PaymentMethodDetails.Crypto": {"fingerprint"},
    "Invoice": {"transfer_data"},
    "Invoice.TransferData": {"amount", "destination"},
    "PaymentIntent": {"shared_payment_granted_token"},
    "PaymentIntent.AmountDetails": {"enforce_arithmetic_validation"},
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
}


def signature(function) -> List[Tuple[str, str, bool]]:
    return [
        (name, parameter.kind.name, parameter.default is inspect.Parameter.empty)
        for name, parameter in inspect.signature(function).parameters.items()
    ]


def extensions(object_name: str) -> Set[str]:
    """Fields the spec declares as Zoneless-only, which Stripe will not have."""
    properties = next(
        schema["properties"]
        for schema in SPEC["components"]["schemas"].values()
        if schema.get("properties", {}).get("object", {}).get("enum") == [object_name]
        and "deleted" not in schema["properties"]
    )
    return {
        name for name, field in properties.items() if field.get("x-zoneless-extension")
    }


def extra_fields(ours: type, theirs: Optional[type], path: str) -> Dict[str, Set[str]]:
    """Fields that Stripe's class lacks, by class, down through nested classes."""
    their_fields = set(theirs.__annotations__) if theirs else set()
    found = {path: set(ours.__annotations__) - their_fields - {"OBJECT_NAME"}}
    for name, member in vars(ours).items():
        if inspect.isclass(member) and not name.startswith("_"):
            counterpart = vars(theirs).get(name) if theirs else None
            found.update(extra_fields(member, counterpart, f"{path}.{name}"))
    return {name: fields for name, fields in found.items() if fields}


@pytest.mark.parametrize("service", sorted(_subservices))
def test_each_service_exists_on_stripes_client(service):
    assert hasattr(STRIPE.v1, service)


@pytest.mark.parametrize("service, method", sorted(service_methods()))
def test_each_method_has_stripes_signature(service, method):
    ours = signature(getattr(getattr(ZONELESS.v1, service), method))
    theirs = signature(getattr(getattr(STRIPE.v1, service), method))

    if (service, method) in PARAMS_REQUIRED:
        assert ours != theirs
        ours = [(name, kind, False) for name, kind, _ in ours]
    assert ours == theirs


@pytest.mark.parametrize("name", PARAMS)
def test_each_params_class_has_only_stripes_keys(name):
    ours = getattr(zoneless.params, name).__annotations__
    theirs = getattr(getattr(stripe.params, name, None), "__annotations__", {})

    assert set(ours) - set(theirs) == EXTRA_PARAMS.get(name, set())


@pytest.mark.parametrize("name", RESOURCES)
def test_each_resource_class_has_stripes_fields_and_nested_classes(name):
    ours, theirs = getattr(zoneless, name), getattr(stripe, name)
    flagged = {name: extensions(ours.OBJECT_NAME)}
    expected = {
        path: fields | flagged.get(path, set())
        for path, fields in {**flagged, **EXTRA_FIELDS}.items()
        if path.split(".")[0] == name
    }

    assert ours.OBJECT_NAME == theirs.OBJECT_NAME
    assert extra_fields(ours, theirs, name) == {
        path: fields for path, fields in expected.items() if fields
    }


def test_the_known_differences_name_things_that_exist():
    assert {service for service, _ in PARAMS_REQUIRED} <= set(_subservices)
    assert set(EXTRA_PARAMS) <= set(PARAMS)
    assert {path.split(".")[0] for path in EXTRA_FIELDS} <= set(RESOURCES)


@pytest.mark.parametrize(
    "ours, theirs",
    [
        (zoneless.ZonelessClient, stripe.StripeClient),
        (zoneless.ListObject, stripe.ListObject),
        (zoneless.ZonelessObject, stripe.StripeObject),
        (zoneless.Webhook, stripe.Webhook),
        (zoneless.WebhookSignature, stripe.WebhookSignature),
    ],
)
def test_core_classes_only_expose_methods_stripe_has(ours, theirs):
    def names(klass):
        return {
            name
            for name, member in vars(klass).items()
            if not name.startswith("_") and callable(getattr(klass, name))
        }

    assert names(ours) - names(theirs) == set()


@pytest.mark.parametrize(
    "method",
    ["auto_paging_iter", "next_page", "previous_page"],
)
def test_list_helpers_have_stripes_signature(method):
    assert [name for name, _, _ in signature(getattr(zoneless.ListObject, method))] == [
        name for name, _, _ in signature(getattr(stripe.ListObject, method))
    ]


def test_is_empty_is_a_property_as_in_stripe():
    assert isinstance(stripe.ListObject.is_empty, property)
    assert isinstance(zoneless.ListObject.is_empty, property)


def test_construct_event_has_stripes_signature():
    assert signature(zoneless.ZonelessClient.construct_event) == signature(
        stripe.StripeClient.construct_event
    )


@pytest.mark.parametrize(
    "name",
    [name for name in zoneless.__all__ if name.endswith("Error")],
)
def test_each_error_class_has_a_stripe_counterpart(name):
    counterpart = getattr(stripe, name.replace("Zoneless", "Stripe"))

    assert issubclass(counterpart, stripe.StripeError)
    assert issubclass(getattr(zoneless, name), zoneless.ZonelessError)


def test_request_options_are_stripes_plus_the_zoneless_account():
    ours = set(zoneless.RequestOptions.__annotations__)
    theirs = set(stripe.RequestOptions.__annotations__)

    assert ours - theirs == {"zoneless_account"}
