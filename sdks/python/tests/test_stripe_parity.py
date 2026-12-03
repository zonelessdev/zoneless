"""Checks the SDK's shape against Stripe's own Python SDK.

A Stripe integration should move to Zoneless by changing its import and client
constructor only, so everything declared here must exist in Stripe's SDK
under the same name and with the same signature.
"""

import inspect
import json
from pathlib import Path
from typing import Iterator, List, Tuple

import pytest
import stripe
import stripe.params

import zoneless
import zoneless.params
from zoneless._v1_services import _subservices

SPEC = json.loads(
    (Path(__file__).parents[3] / "libs/openapi/openapi.json").read_text()
)
ZONELESS = zoneless.ZonelessClient("sk_z_test", base_url="https://api.example.com")
STRIPE = stripe.StripeClient("sk_test")


def public_methods(obj: object) -> List[str]:
    return sorted(
        name
        for name, member in inspect.getmembers(type(obj), inspect.isfunction)
        if not name.startswith("_")
    )


def service_methods() -> Iterator[Tuple[str, str]]:
    for service in _subservices:
        for method in public_methods(getattr(ZONELESS.v1, service)):
            yield service, method


def signature(function) -> List[Tuple[str, str, bool]]:
    return [
        (name, parameter.kind.name, parameter.default is inspect.Parameter.empty)
        for name, parameter in inspect.signature(function).parameters.items()
    ]


def extensions(schema_name: str) -> List[str]:
    """Fields the spec declares as Zoneless-only, which Stripe will not have."""
    properties = SPEC["components"]["schemas"][schema_name]["properties"]
    return [
        name for name, field in properties.items() if field.get("x-zoneless-extension")
    ]


def nested_classes(klass: type, prefix: str = "") -> Iterator[str]:
    for name, member in vars(klass).items():
        if inspect.isclass(member) and not name.startswith("_"):
            yield prefix + name
            yield from nested_classes(member, prefix + name + ".")


@pytest.mark.parametrize("service", sorted(_subservices))
def test_each_service_exists_on_stripes_client(service):
    assert hasattr(STRIPE.v1, service)


@pytest.mark.parametrize("service, method", sorted(service_methods()))
def test_each_method_has_stripes_signature(service, method):
    ours = getattr(getattr(ZONELESS.v1, service), method)
    theirs = getattr(getattr(STRIPE.v1, service), method)

    assert signature(ours) == signature(theirs)


@pytest.mark.parametrize("name", sorted(zoneless.params.__dict__))
def test_each_params_class_exists_in_stripe_with_at_least_our_keys(name):
    if name.startswith("_"):
        return
    ours = getattr(zoneless.params, name).__annotations__
    theirs = getattr(stripe.params, name).__annotations__

    assert set(ours) - set(theirs) == set()


def test_the_customer_class_has_stripes_fields_and_nested_classes():
    ours, theirs = zoneless.Customer, stripe.Customer
    our_fields = set(ours.__annotations__) - {"OBJECT_NAME"}

    assert ours.OBJECT_NAME == theirs.OBJECT_NAME
    assert our_fields - set(theirs.__annotations__) == set(extensions("Customer"))
    assert set(nested_classes(ours)) - set(nested_classes(theirs)) == set()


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
