# File generated from the OpenAPI spec. Do not edit.

from importlib import import_module
from typing import Optional

# Which class to build for each value of an object's `object` field.
_OBJECT_CLASSES = {
    "list": ("zoneless._list_object", "ListObject"),
    "customer": ("zoneless._customer", "Customer"),
}


def get_object_class(name: str) -> Optional[type]:
    entry = _OBJECT_CLASSES.get(name)
    return getattr(import_module(entry[0]), entry[1]) if entry else None
