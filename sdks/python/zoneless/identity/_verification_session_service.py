# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless.identity._verification_session import VerificationSession
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params.identity._verification_session_create_params import (
        VerificationSessionCreateParams,
    )
    from zoneless.params.identity._verification_session_list_params import (
        VerificationSessionListParams,
    )
    from zoneless.params.identity._verification_session_retrieve_params import (
        VerificationSessionRetrieveParams,
    )
    from zoneless.params.identity._verification_session_update_params import (
        VerificationSessionUpdateParams,
    )
    from zoneless.params.identity._verification_session_cancel_params import (
        VerificationSessionCancelParams,
    )
    from zoneless.params.identity._verification_session_redact_params import (
        VerificationSessionRedactParams,
    )


class VerificationSessionService(ZonelessService):
    def create(
        self,
        params: "VerificationSessionCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Creates a VerificationSession object. Send the seller to the returned `url` to start the check. The check is started with the provider credentials saved in your platform identity settings; without them the request is rejected.
        
        Platforms create sessions for their connected accounts. A connected account can create a session for itself only, and must pass its own ID as `related_account`.
        
        See https://docs.zoneless.com/identity-verification-sessions/create
        """
        return cast(
            "VerificationSession",
            self._request(
                "post",
                "/v1/identity/verification_sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: "VerificationSessionCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Creates a VerificationSession object. Send the seller to the returned `url` to start the check. The check is started with the provider credentials saved in your platform identity settings; without them the request is rejected.
        
        Platforms create sessions for their connected accounts. A connected account can create a session for itself only, and must pass its own ID as `related_account`.
        
        See https://docs.zoneless.com/identity-verification-sessions/create
        """
        return cast(
            "VerificationSession",
            await self._request_async(
                "post",
                "/v1/identity/verification_sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["VerificationSessionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[VerificationSession]":
        """
        Returns a list of VerificationSessions your platform created. The sessions are returned sorted by creation date, with the most recent appearing first.
        
        See https://docs.zoneless.com/identity-verification-sessions/list
        """
        return cast(
            "ListObject[VerificationSession]",
            self._request(
                "get",
                "/v1/identity/verification_sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["VerificationSessionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[VerificationSession]":
        """
        Returns a list of VerificationSessions your platform created. The sessions are returned sorted by creation date, with the most recent appearing first.
        
        See https://docs.zoneless.com/identity-verification-sessions/list
        """
        return cast(
            "ListObject[VerificationSession]",
            await self._request_async(
                "get",
                "/v1/identity/verification_sessions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Retrieves a VerificationSession object.
        
        See https://docs.zoneless.com/identity-verification-sessions/retrieve
        """
        return cast(
            "VerificationSession",
            self._request(
                "get",
                "/v1/identity/verification_sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Retrieves a VerificationSession object.
        
        See https://docs.zoneless.com/identity-verification-sessions/retrieve
        """
        return cast(
            "VerificationSession",
            await self._request_async(
                "get",
                "/v1/identity/verification_sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Updates a VerificationSession object. Only sessions with the `requires_input` status can be updated. Metadata is merged into the values already on the session.
        
        The session `type` cannot be changed once it is created, and a request with no parameters is rejected.
        
        See https://docs.zoneless.com/identity-verification-sessions/update
        """
        return cast(
            "VerificationSession",
            self._request(
                "post",
                "/v1/identity/verification_sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Updates a VerificationSession object. Only sessions with the `requires_input` status can be updated. Metadata is merged into the values already on the session.
        
        The session `type` cannot be changed once it is created, and a request with no parameters is rejected.
        
        See https://docs.zoneless.com/identity-verification-sessions/update
        """
        return cast(
            "VerificationSession",
            await self._request_async(
                "post",
                "/v1/identity/verification_sessions/{session}".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def cancel(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Cancels a VerificationSession. The seller can no longer use the session URL to complete the check. Sessions that are already `canceled` or `verified` cannot be canceled.
        
        See https://docs.zoneless.com/identity-verification-sessions/cancel
        """
        return cast(
            "VerificationSession",
            self._request(
                "post",
                "/v1/identity/verification_sessions/{session}/cancel".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def cancel_async(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionCancelParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Cancels a VerificationSession. The seller can no longer use the session URL to complete the check. Sessions that are already `canceled` or `verified` cannot be canceled.
        
        See https://docs.zoneless.com/identity-verification-sessions/cancel
        """
        return cast(
            "VerificationSession",
            await self._request_async(
                "post",
                "/v1/identity/verification_sessions/{session}/cancel".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def redact(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionRedactParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Redacts a VerificationSession. The session is kept for reporting, but its link, client secret, details and metadata are removed. Redaction is irreversible.
        
        The session is marked `redacted` as soon as the request succeeds, rather than reporting a redaction in progress.
        
        See https://docs.zoneless.com/identity-verification-sessions/redact
        """
        return cast(
            "VerificationSession",
            self._request(
                "post",
                "/v1/identity/verification_sessions/{session}/redact".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def redact_async(
        self,
        session: str,
        /,
        params: Optional["VerificationSessionRedactParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "VerificationSession":
        """
        Redacts a VerificationSession. The session is kept for reporting, but its link, client secret, details and metadata are removed. Redaction is irreversible.
        
        The session is marked `redacted` as soon as the request succeeds, rather than reporting a redaction in progress.
        
        See https://docs.zoneless.com/identity-verification-sessions/redact
        """
        return cast(
            "VerificationSession",
            await self._request_async(
                "post",
                "/v1/identity/verification_sessions/{session}/redact".format(
                    session=sanitize_id(session),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
