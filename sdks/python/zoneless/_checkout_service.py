# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService

if TYPE_CHECKING:
    from zoneless.checkout._session_service import SessionService

_subservices = {
    "sessions": ["zoneless.checkout._session_service", "SessionService"],
}


class CheckoutService(ZonelessService):
    sessions: "SessionService"

    def __getattr__(self, name):
        try:
            import_from, service = _subservices[name]
        except KeyError:
            raise AttributeError(name) from None
        service_class = getattr(import_module(import_from), service)
        setattr(self, name, service_class(self._requestor))
        return getattr(self, name)

