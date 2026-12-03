# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService

if TYPE_CHECKING:
    from zoneless._customer_service import CustomerService

_subservices = {
    "customers": ["zoneless._customer_service", "CustomerService"],
}


class V1Services(ZonelessService):
    customers: "CustomerService"

    @staticmethod
    def has_service(name: str) -> bool:
        return name in _subservices

    def __getattr__(self, name):
        try:
            import_from, service = _subservices[name]
        except KeyError:
            raise AttributeError(name) from None
        service_class = getattr(import_module(import_from), service)
        setattr(self, name, service_class(self._requestor))
        return getattr(self, name)
