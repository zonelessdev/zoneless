from typing import Any, AsyncIterator, Generic, Iterator, List, TypeVar

from zoneless._any_iterator import AnyIterator
from zoneless._zoneless_object import ZonelessObject

T = TypeVar("T")


class ListObject(ZonelessObject, Generic[T]):
    """One page of a list, with helpers for fetching the rest."""

    OBJECT_NAME = "list"
    data: List[T]
    has_more: bool
    url: str

    def __getitem__(self, key: str) -> Any:
        if not isinstance(key, str):
            raise KeyError(
                "You tried to access the {0!r} index, but ListObject types only "
                "support string keys. (HINT: List calls return an object with a "
                "'data' (which is the data array). You likely want to call "
                ".data[{0!r}])".format(key)
            )
        return super().__getitem__(key)

    def __iter__(self) -> Iterator[T]:
        return iter(self.data)

    def __len__(self) -> int:
        return len(self.data)

    def __reversed__(self) -> Iterator[T]:
        return reversed(self.data)

    @property
    def is_empty(self) -> bool:
        return not self.data

    @property
    def _is_paged_backwards(self) -> bool:
        return (
            "ending_before" in self._retrieve_params
            and "starting_after" not in self._retrieve_params
        )

    def auto_paging_iter(self) -> AnyIterator[T]:
        """Iterates over every item, fetching further pages as needed. Use it
        with `for`, or with `async for` to fetch the pages without blocking."""
        return AnyIterator(self._auto_paging_iter(), self._auto_paging_iter_async())

    def _auto_paging_iter(self) -> Iterator[T]:
        page = self
        backwards = self._is_paged_backwards
        while True:
            yield from (reversed(page.data) if backwards else page.data)
            page = page.previous_page() if backwards else page.next_page()
            if page.is_empty:
                break

    async def _auto_paging_iter_async(self) -> AsyncIterator[T]:
        page = self
        backwards = self._is_paged_backwards
        while True:
            for item in reversed(page.data) if backwards else page.data:
                yield item
            page = await (
                page.previous_page_async() if backwards else page.next_page_async()
            )
            if page.is_empty:
                break

    def next_page(self, **params: Any) -> "ListObject[T]":
        if not self.has_more:
            return self._empty_list()
        return self._requestor.request("get", self.url, self._next_page_params(params))

    async def next_page_async(self, **params: Any) -> "ListObject[T]":
        if not self.has_more:
            return self._empty_list()
        return await self._requestor.request_async(
            "get", self.url, self._next_page_params(params)
        )

    def previous_page(self, **params: Any) -> "ListObject[T]":
        if not self.has_more:
            return self._empty_list()
        return self._requestor.request(
            "get", self.url, self._previous_page_params(params)
        )

    async def previous_page_async(self, **params: Any) -> "ListObject[T]":
        if not self.has_more:
            return self._empty_list()
        return await self._requestor.request_async(
            "get", self.url, self._previous_page_params(params)
        )

    def _next_page_params(self, params: dict) -> dict:
        return {**self._filters, "starting_after": self.data[-1].id, **params}

    def _previous_page_params(self, params: dict) -> dict:
        return {**self._filters, "ending_before": self.data[0].id, **params}

    @property
    def _filters(self) -> dict:
        """The list's own parameters, without the cursor of the page it holds."""
        return {
            key: value
            for key, value in self._retrieve_params.items()
            if key not in ("starting_after", "ending_before")
        }

    def _empty_list(self) -> "ListObject[T]":
        return type(self).construct_from(
            {"object": "list", "data": [], "has_more": False, "url": self.url},
            self._requestor,
        )
