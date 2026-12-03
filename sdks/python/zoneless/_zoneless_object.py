import json
from typing import Any, ClassVar, Dict, Mapping, Optional, Type


class ZonelessObject:
    """An object returned by the API.

    Fields are read as attributes (`customer.email`) or by subscript
    (`customer["email"]`). It is not a `dict`; use `to_dict()` to get one.
    """

    _inner_class_types: ClassVar[Dict[str, Type["ZonelessObject"]]] = {}

    def __init__(self, requestor: Any = None, **values: Any):
        object.__setattr__(self, "_values", {})
        object.__setattr__(self, "_requestor", requestor)
        object.__setattr__(self, "_retrieve_params", {})
        self.refresh_from(values)

    @classmethod
    def construct_from(
        cls, values: Mapping[str, Any], requestor: Any = None
    ) -> "ZonelessObject":
        instance = cls(requestor=requestor)
        instance.refresh_from(values)
        return instance

    def refresh_from(self, values: Mapping[str, Any]) -> None:
        self._values.clear()
        for key, value in values.items():
            self._values[key] = _convert(
                value, self._requestor, self._inner_class_types.get(key)
            )

    def update(self, update_dict: Mapping[str, Any]) -> None:
        for key, value in update_dict.items():
            self[key] = value

    def to_dict(self, recursive: bool = True) -> Dict[str, Any]:
        """Returns a copy of the object's fields as a plain `dict`."""
        if not recursive:
            return dict(self._values)
        return {key: _to_plain(value) for key, value in self._values.items()}

    def __getattr__(self, key: str) -> Any:
        if key.startswith("_"):
            raise AttributeError(key)
        try:
            return self._values[key]
        except KeyError:
            raise AttributeError(key) from None

    def __setattr__(self, key: str, value: Any) -> None:
        if key.startswith("_"):
            object.__setattr__(self, key, value)
        else:
            self[key] = value

    def __delattr__(self, key: str) -> None:
        if key.startswith("_"):
            object.__delattr__(self, key)
        else:
            del self[key]

    def __getitem__(self, key: str) -> Any:
        return self._values[key]

    def __setitem__(self, key: str, value: Any) -> None:
        self._values[key] = _convert(
            value, self._requestor, self._inner_class_types.get(key)
        )

    def __delitem__(self, key: str) -> None:
        del self._values[key]

    def __contains__(self, key: object) -> bool:
        return key in self._values

    def __eq__(self, other: object) -> bool:
        return isinstance(other, ZonelessObject) and self._values == other._values

    def __repr__(self) -> str:
        identifier = self._values.get("id")
        return "<{0}{1} at {2}> JSON: {3}".format(
            type(self).__name__,
            " id={0}".format(identifier) if isinstance(identifier, str) else "",
            hex(id(self)),
            str(self),
        )

    def __str__(self) -> str:
        return json.dumps(self.to_dict(), sort_keys=True, indent=2)


def _convert(
    value: Any, requestor: Any, klass: Optional[Type[ZonelessObject]] = None
) -> Any:
    """Turns decoded JSON into objects, picking each class from its `object` field."""
    if isinstance(value, list):
        return [_convert(item, requestor, klass) for item in value]
    if isinstance(value, ZonelessObject) or not isinstance(value, Mapping):
        return value
    from zoneless._object_classes import get_object_class

    name = value.get("object")
    chosen = (get_object_class(name) if isinstance(name, str) else None) or klass
    return (chosen or ZonelessObject).construct_from(value, requestor)


def _to_plain(value: Any) -> Any:
    if isinstance(value, ZonelessObject):
        return value.to_dict()
    if isinstance(value, list):
        return [_to_plain(item) for item in value]
    return value
