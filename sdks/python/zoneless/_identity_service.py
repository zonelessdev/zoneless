# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService

if TYPE_CHECKING:
    from zoneless.identity._verification_session_service import VerificationSessionService

_subservices = {
    "verification_sessions": ["zoneless.identity._verification_session_service", "VerificationSessionService"],
}


class IdentityService(ZonelessService):
    verification_sessions: "VerificationSessionService"

    def __getattr__(self, name):
        try:
            import_from, service = _subservices[name]
        except KeyError:
            raise AttributeError(name) from None
        service_class = getattr(import_module(import_from), service)
        setattr(self, name, service_class(self._requestor))
        return getattr(self, name)

