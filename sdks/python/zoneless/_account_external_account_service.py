# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._external_wallet import ExternalWallet
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._account_external_account_create_params import (
        AccountExternalAccountCreateParams,
    )
    from zoneless.params._account_external_account_list_params import (
        AccountExternalAccountListParams,
    )
    from zoneless.params._account_external_account_retrieve_params import (
        AccountExternalAccountRetrieveParams,
    )
    from zoneless.params._account_external_account_update_params import (
        AccountExternalAccountUpdateParams,
    )
    from zoneless.params._account_external_account_delete_params import (
        AccountExternalAccountDeleteParams,
    )


class AccountExternalAccountService(ZonelessService):
    def create(
        self,
        account: str,
        /,
        params: "AccountExternalAccountCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Creates a new external wallet for a connected account. The wallet address is screened against sanctions lists before being added. The wallet becomes the default for USDC payouts if it's the first one added.
        
        See https://docs.zoneless.com/external-wallets/create
        """
        return cast(
            "ExternalWallet",
            self._request(
                "post",
                "/v1/accounts/{account}/external_accounts".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def create_async(
        self,
        account: str,
        /,
        params: "AccountExternalAccountCreateParams",
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Creates a new external wallet for a connected account. The wallet address is screened against sanctions lists before being added. The wallet becomes the default for USDC payouts if it's the first one added.
        
        See https://docs.zoneless.com/external-wallets/create
        """
        return cast(
            "ExternalWallet",
            await self._request_async(
                "post",
                "/v1/accounts/{account}/external_accounts".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def list(
        self,
        account: str,
        /,
        params: Optional["AccountExternalAccountListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[ExternalWallet]":
        """
        Returns a list of external wallets for a given connected account. The wallets are returned in sorted order, with the most recently created wallets appearing first.
        
        See https://docs.zoneless.com/external-wallets/list
        """
        return cast(
            "ListObject[ExternalWallet]",
            self._request(
                "get",
                "/v1/accounts/{account}/external_accounts".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        account: str,
        /,
        params: Optional["AccountExternalAccountListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[ExternalWallet]":
        """
        Returns a list of external wallets for a given connected account. The wallets are returned in sorted order, with the most recently created wallets appearing first.
        
        See https://docs.zoneless.com/external-wallets/list
        """
        return cast(
            "ListObject[ExternalWallet]",
            await self._request_async(
                "get",
                "/v1/accounts/{account}/external_accounts".format(
                    account=sanitize_id(account),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        account: str,
        id: str,
        /,
        params: Optional["AccountExternalAccountRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Retrieves the details of an existing external wallet.
        
        See https://docs.zoneless.com/external-wallets/retrieve
        """
        return cast(
            "ExternalWallet",
            self._request(
                "get",
                "/v1/accounts/{account}/external_accounts/{id}".format(
                    account=sanitize_id(account),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        account: str,
        id: str,
        /,
        params: Optional["AccountExternalAccountRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Retrieves the details of an existing external wallet.
        
        See https://docs.zoneless.com/external-wallets/retrieve
        """
        return cast(
            "ExternalWallet",
            await self._request_async(
                "get",
                "/v1/accounts/{account}/external_accounts/{id}".format(
                    account=sanitize_id(account),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def update(
        self,
        account: str,
        id: str,
        /,
        params: Optional["AccountExternalAccountUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Updates the metadata, account holder name, account holder type, and default status of an external wallet. The wallet address cannot be changed; delete the wallet and create a new one instead.
        
        See https://docs.zoneless.com/external-wallets/update
        """
        return cast(
            "ExternalWallet",
            self._request(
                "post",
                "/v1/accounts/{account}/external_accounts/{id}".format(
                    account=sanitize_id(account),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def update_async(
        self,
        account: str,
        id: str,
        /,
        params: Optional["AccountExternalAccountUpdateParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Updates the metadata, account holder name, account holder type, and default status of an external wallet. The wallet address cannot be changed; delete the wallet and create a new one instead.
        
        See https://docs.zoneless.com/external-wallets/update
        """
        return cast(
            "ExternalWallet",
            await self._request_async(
                "post",
                "/v1/accounts/{account}/external_accounts/{id}".format(
                    account=sanitize_id(account),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def delete(
        self,
        account: str,
        id: str,
        /,
        params: Optional["AccountExternalAccountDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Deletes an external wallet from a connected account. Once deleted, the wallet can no longer receive payouts. You cannot delete a wallet that is the default for its currency while it is the only wallet for that currency.
        
        See https://docs.zoneless.com/external-wallets/delete
        """
        return cast(
            "ExternalWallet",
            self._request(
                "delete",
                "/v1/accounts/{account}/external_accounts/{id}".format(
                    account=sanitize_id(account),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def delete_async(
        self,
        account: str,
        id: str,
        /,
        params: Optional["AccountExternalAccountDeleteParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ExternalWallet":
        """
        Deletes an external wallet from a connected account. Once deleted, the wallet can no longer receive payouts. You cannot delete a wallet that is the default for its currency while it is the only wallet for that currency.
        
        See https://docs.zoneless.com/external-wallets/delete
        """
        return cast(
            "ExternalWallet",
            await self._request_async(
                "delete",
                "/v1/accounts/{account}/external_accounts/{id}".format(
                    account=sanitize_id(account),
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
