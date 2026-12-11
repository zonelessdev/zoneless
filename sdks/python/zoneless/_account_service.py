# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._account import Account
    from zoneless._account_external_account_service import AccountExternalAccountService
    from zoneless._account_login_link_service import AccountLoginLinkService
    from zoneless._account_person_service import AccountPersonService
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._account_create_params import (
        AccountCreateParams,
    )
    from zoneless.params._account_list_params import (
        AccountListParams,
    )
    from zoneless.params._account_retrieve_current_params import (
        AccountRetrieveCurrentParams,
    )
    from zoneless.params._account_retrieve_params import (
        AccountRetrieveParams,
    )
    from zoneless.params._account_update_params import (
        AccountUpdateParams,
    )
    from zoneless.params._account_delete_params import (
        AccountDeleteParams,
    )
    from zoneless.params._account_reject_params import (
        AccountRejectParams,
    )
    from zoneless.params._account_unreject_params import (
        AccountUnrejectParams,
    )

_subservices = {
    "external_accounts": ["zoneless._account_external_account_service", "AccountExternalAccountService"],
    "login_links": ["zoneless._account_login_link_service", "AccountLoginLinkService"],
    "persons": ["zoneless._account_person_service", "AccountPersonService"],
}


class AccountService(ZonelessService):
    external_accounts: "AccountExternalAccountService"
    login_links: "AccountLoginLinkService"
    persons: "AccountPersonService"

    def __getattr__(self, name):
        try:
            import_from, service = _subservices[name]
        except KeyError:
            raise AttributeError(name) from None
        service_class = getattr(import_module(import_from), service)
        setattr(self, name, service_class(self._requestor))
        return getattr(self, name)

    def create(
        self,
        params: Optional["AccountCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Creates a connected account for one of your users. For most use cases you only need to provide `country` and `email`; the onboarding flow collects the rest.
        
        See https://docs.zoneless.com/accounts/create
        """
        return cast(
            "Account",
            self._request(
                "post",
                "/v1/accounts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        params: Optional["AccountCreateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Creates a connected account for one of your users. For most use cases you only need to provide `country` and `email`; the onboarding flow collects the rest.
        
        See https://docs.zoneless.com/accounts/create
        """
        return cast(
            "Account",
            await self._request_async(
                "post",
                "/v1/accounts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        params: Optional["AccountListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Account]":
        """
        Returns a list of accounts connected to your platform. This endpoint requires a platform API key.
        
        See https://docs.zoneless.com/accounts/list
        """
        return cast(
            "ListObject[Account]",
            self._request(
                "get",
                "/v1/accounts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["AccountListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[Account]":
        """
        Returns a list of accounts connected to your platform. This endpoint requires a platform API key.
        
        See https://docs.zoneless.com/accounts/list
        """
        return cast(
            "ListObject[Account]",
            await self._request_async(
                "get",
                "/v1/accounts",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve_current(
        self,
        params: Optional["AccountRetrieveCurrentParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Retrieves the account that the API key belongs to.
        
        See https://docs.zoneless.com/accounts/retrieve-current
        """
        return cast(
            "Account",
            self._request(
                "get",
                "/v1/accounts/me",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_current_async(
        self,
        params: Optional["AccountRetrieveCurrentParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Retrieves the account that the API key belongs to.
        
        See https://docs.zoneless.com/accounts/retrieve-current
        """
        return cast(
            "Account",
            await self._request_async(
                "get",
                "/v1/accounts/me",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        account: str,
        /,
        params: Optional["AccountRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Retrieves the details of an account.
        
        See https://docs.zoneless.com/accounts/retrieve
        """
        return cast(
            "Account",
            self._request(
                "get",
                "/v1/accounts/{account}".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        account: str,
        /,
        params: Optional["AccountRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Retrieves the details of an account.
        
        See https://docs.zoneless.com/accounts/retrieve
        """
        return cast(
            "Account",
            await self._request_async(
                "get",
                "/v1/accounts/{account}".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        account: str,
        /,
        params: Optional["AccountUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/accounts/update
        """
        return cast(
            "Account",
            self._request(
                "post",
                "/v1/accounts/{account}".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        account: str,
        /,
        params: Optional["AccountUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged.
        
        See https://docs.zoneless.com/accounts/update
        """
        return cast(
            "Account",
            await self._request_async(
                "post",
                "/v1/accounts/{account}".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        account: str,
        /,
        params: Optional["AccountDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Deletes a connected account that you manage.
        
        See https://docs.zoneless.com/accounts/delete
        """
        return cast(
            "Account",
            self._request(
                "delete",
                "/v1/accounts/{account}".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        account: str,
        /,
        params: Optional["AccountDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Deletes a connected account that you manage.
        
        See https://docs.zoneless.com/accounts/delete
        """
        return cast(
            "Account",
            await self._request_async(
                "delete",
                "/v1/accounts/{account}".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def reject(
        self,
        account: str,
        /,
        params: "AccountRejectParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Rejects an account that you have flagged as suspicious. Only accounts where your platform is liable for negative account balances, which includes Custom and Express accounts, can be rejected, and only after all balances are zero.
        
        See https://docs.zoneless.com/accounts/reject
        """
        return cast(
            "Account",
            self._request(
                "post",
                "/v1/accounts/{account}/reject".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def reject_async(
        self,
        account: str,
        /,
        params: "AccountRejectParams",
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Rejects an account that you have flagged as suspicious. Only accounts where your platform is liable for negative account balances, which includes Custom and Express accounts, can be rejected, and only after all balances are zero.
        
        See https://docs.zoneless.com/accounts/reject
        """
        return cast(
            "Account",
            await self._request_async(
                "post",
                "/v1/accounts/{account}/reject".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def unreject(
        self,
        account: str,
        /,
        params: Optional["AccountUnrejectParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Unrejects an account that your platform rejected before. Payments and payouts are enabled again only if nothing else restricts them: one that you paused apart from the rejection stays paused.
        
        See https://docs.zoneless.com/accounts/unreject
        """
        return cast(
            "Account",
            self._request(
                "post",
                "/v1/accounts/{account}/unreject".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def unreject_async(
        self,
        account: str,
        /,
        params: Optional["AccountUnrejectParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "Account":
        """
        Unrejects an account that your platform rejected before. Payments and payouts are enabled again only if nothing else restricts them: one that you paused apart from the rejection stays paused.
        
        See https://docs.zoneless.com/accounts/unreject
        """
        return cast(
            "Account",
            await self._request_async(
                "post",
                "/v1/accounts/{account}/unreject".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
