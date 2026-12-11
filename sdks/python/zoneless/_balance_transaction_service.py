# File generated from the OpenAPI spec. Do not edit.

from typing import Optional, cast

from typing_extensions import TYPE_CHECKING

from zoneless._service import ZonelessService
from zoneless._util import sanitize_id

if TYPE_CHECKING:
    from zoneless._balance_transaction import BalanceTransaction
    from zoneless._list_object import ListObject
    from zoneless._request_options import RequestOptions
    from zoneless.params._balance_transaction_list_params import (
        BalanceTransactionListParams,
    )
    from zoneless.params._balance_transaction_retrieve_params import (
        BalanceTransactionRetrieveParams,
    )


class BalanceTransactionService(ZonelessService):
    def list(
        self,
        params: Optional["BalanceTransactionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[BalanceTransaction]":
        """
        Returns a list of transactions that have contributed to the account balance, such as transfers, payouts and top-ups. The transactions are returned in sorted order, with the most recent transactions appearing first.
        
        See https://docs.zoneless.com/balance-transactions/list
        """
        return cast(
            "ListObject[BalanceTransaction]",
            self._request(
                "get",
                "/v1/balance_transactions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def list_async(
        self,
        params: Optional["BalanceTransactionListParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "ListObject[BalanceTransaction]":
        """
        Returns a list of transactions that have contributed to the account balance, such as transfers, payouts and top-ups. The transactions are returned in sorted order, with the most recent transactions appearing first.
        
        See https://docs.zoneless.com/balance-transactions/list
        """
        return cast(
            "ListObject[BalanceTransaction]",
            await self._request_async(
                "get",
                "/v1/balance_transactions",
                base_address="api",
                params=params,
                options=options,
            ),
        )

    def retrieve(
        self,
        id: str,
        /,
        params: Optional["BalanceTransactionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "BalanceTransaction":
        """
        Retrieves the balance transaction with the given ID.
        
        See https://docs.zoneless.com/balance-transactions/retrieve
        """
        return cast(
            "BalanceTransaction",
            self._request(
                "get",
                "/v1/balance_transactions/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )

    async def retrieve_async(
        self,
        id: str,
        /,
        params: Optional["BalanceTransactionRetrieveParams"] = None,
        options: Optional["RequestOptions"] = None,
    ) -> "BalanceTransaction":
        """
        Retrieves the balance transaction with the given ID.
        
        See https://docs.zoneless.com/balance-transactions/retrieve
        """
        return cast(
            "BalanceTransaction",
            await self._request_async(
                "get",
                "/v1/balance_transactions/{id}".format(
                    id=sanitize_id(id),
                ),
                base_address="api",
                params=params,
                options=options,
            ),
        )
