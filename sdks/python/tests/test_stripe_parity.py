"""Checks the SDK's shape against Stripe's own Python SDK.

A Stripe integration should move to Zoneless by changing its import and client
constructor only, so everything declared here must exist in Stripe's SDK
under the same name and with the same signature.
"""

import inspect
from typing import Dict, List, Optional, Set, Tuple

import pytest
import stripe
import stripe.params
from stripe._any_iterator import AnyIterator as StripeAnyIterator

import zoneless
import zoneless.params
from zoneless._any_iterator import AnyIterator
from zoneless._object_classes import _OBJECT_CLASSES

from .conftest import resolve, service_methods, services
from .known_differences import (
    EXTRA_PARAMS,
    PARAMS_REQUIRED,
    SAME_NAME,
    ZONELESS_ONLY,
    ZONELESS_ONLY_METHODS,
)
from .spec_extensions import EXTENSION_FIELDS, EXTENSION_PARAMS

ZONELESS = zoneless.ZonelessClient("sk_z_test", base_url="https://api.example.com")
STRIPE = stripe.StripeClient("sk_test")
NAMESPACES = [
    name
    for name, member in vars(zoneless.params).items()
    if inspect.ismodule(member) and not name.startswith("_")
]
# Classes by the path they are imported from: `Customer`, `checkout.Session`.
RESOURCES = sorted(
    ".".join([*module.split(".")[1:-1], name])
    for module, name in _OBJECT_CLASSES.values()
    if name != "ListObject"
)
PARAMS = sorted(
    prefix + name
    for prefix, module in [
        ("", zoneless.params),
        *((name + ".", getattr(zoneless.params, name)) for name in NAMESPACES),
    ]
    for name in vars(module)
    if "Params" in name
)


def is_async(method: str) -> bool:
    return method.endswith("_async")


def signature(function) -> List[Tuple[str, str, bool]]:
    return [
        (name, parameter.kind.name, parameter.default is inspect.Parameter.empty)
        for name, parameter in inspect.signature(function).parameters.items()
    ]


def counterpart(root: object, path: str) -> Optional[type]:
    """Stripe's class at the same path, if it has one."""
    try:
        return resolve(root, path)
    except AttributeError:
        return None


def extra_fields(ours: type, theirs: Optional[type], path: str) -> Dict[str, Set[str]]:
    """Fields that Stripe's class lacks, by class, down through nested classes."""
    their_fields = set(theirs.__annotations__) if theirs else set()
    found = {path: set(ours.__annotations__) - their_fields - {"OBJECT_NAME"}}
    for name, member in vars(ours).items():
        if inspect.isclass(member) and not name.startswith("_"):
            counterpart = vars(theirs).get(name) if theirs else None
            found.update(extra_fields(member, counterpart, f"{path}.{name}"))
    return {name: fields for name, fields in found.items() if fields}


@pytest.mark.parametrize("service", sorted(services()))
def test_each_service_exists_on_stripes_client(service):
    assert resolve(STRIPE.v1, service)


@pytest.mark.parametrize("service, method", sorted(service_methods()))
def test_each_method_has_stripes_signature(service, method):
    # A method and its `_async` twin differ from Stripe's in the same ways.
    known_as = (service, method[: -len("_async")] if is_async(method) else method)
    if known_as in ZONELESS_ONLY_METHODS:
        assert not hasattr(resolve(STRIPE.v1, service), method)
        return
    our_method = getattr(resolve(ZONELESS.v1, service), method)
    their_method = getattr(resolve(STRIPE.v1, service), method)
    ours, theirs = signature(our_method), signature(their_method)

    assert inspect.iscoroutinefunction(our_method) == is_async(method)
    assert inspect.iscoroutinefunction(their_method) == is_async(method)
    if known_as in PARAMS_REQUIRED:
        assert ours != theirs
        ours = [(name, kind, False) for name, kind, _ in ours]
    assert ours == theirs


def test_every_method_has_an_async_twin():
    methods = set(service_methods())

    assert {
        (service, method + "_async")
        for service, method in methods
        if not is_async(method)
    } == {(service, method) for service, method in methods if is_async(method)}


@pytest.mark.parametrize("name", PARAMS)
def test_each_params_class_has_only_stripes_keys(name):
    ours = resolve(zoneless.params, name).__annotations__
    theirs = getattr(counterpart(stripe.params, name), "__annotations__", {})

    # What Stripe lacks is what the spec flags as an extension, or is listed.
    flagged = EXTENSION_PARAMS.get(name, set()) - SAME_NAME.get(name, set())
    expected = EXTRA_PARAMS.get(name, set()) | flagged

    assert set(ours) - set(theirs) == expected


def test_no_known_difference_is_one_the_spec_flags():
    assert {
        name: keys & EXTENSION_PARAMS[name]
        for name, keys in EXTRA_PARAMS.items()
        if keys & EXTENSION_PARAMS.get(name, set())
    } == {}


@pytest.mark.parametrize("name", sorted(set(RESOURCES) - ZONELESS_ONLY))
def test_each_resource_class_has_stripes_fields_and_nested_classes(name):
    ours, theirs = resolve(zoneless, name), resolve(stripe, name)
    # Every field Stripe lacks is one the spec flags as an extension.
    expected = {
        path: fields - SAME_NAME.get(path, set())
        for path, fields in EXTENSION_FIELDS.items()
        if (path + ".").startswith(name + ".")
    }

    assert ours.OBJECT_NAME == theirs.OBJECT_NAME
    assert extra_fields(ours, theirs, name) == {
        path: fields for path, fields in expected.items() if fields
    }


def test_the_known_differences_name_things_that_exist():
    assert PARAMS_REQUIRED | ZONELESS_ONLY_METHODS <= set(service_methods())
    assert set(EXTRA_PARAMS) <= set(PARAMS)
    assert ZONELESS_ONLY <= set(RESOURCES)
    # A class of a resource, or a class of parameters.
    assert all(
        name in PARAMS
        or any((name + ".").startswith(resource + ".") for resource in RESOURCES)
        for name in SAME_NAME
    )


@pytest.mark.parametrize(
    "ours, theirs",
    [
        (zoneless.ZonelessClient, stripe.StripeClient),
        (zoneless.HTTPClient, stripe.HTTPClient),
        (AnyIterator, StripeAnyIterator),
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
    [
        "auto_paging_iter",
        "next_page",
        "next_page_async",
        "previous_page",
        "previous_page_async",
    ],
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
