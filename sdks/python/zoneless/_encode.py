from typing import Any, Iterator, List, Mapping, Tuple
from urllib.parse import urlencode


def _flatten(value: Any, key: str, bracket_arrays: bool) -> Iterator[Tuple[str, str]]:
    if value is None:
        return
    if isinstance(value, Mapping):
        for child_key, child in value.items():
            yield from _flatten(child, "{0}[{1}]".format(key, child_key), bracket_arrays)
    elif isinstance(value, (list, tuple)):
        if bracket_arrays:
            for item in value:
                yield from _flatten(item, key + "[]", bracket_arrays)
        else:
            yield key, ",".join(_scalar(item) for item in value)
    else:
        yield key, _scalar(value)


def _scalar(value: Any) -> str:
    if isinstance(value, bool):
        return "true" if value else "false"
    return str(value)


def encode_query(params: Mapping[str, Any], bracket_arrays: List[str]) -> str:
    """Encodes query parameters the way the API reads them.

    Nested objects use brackets (`created[gte]=1`). Arrays are comma-separated,
    except the ones a route reads in bracketed form (`types[]=a&types[]=b`).
    """
    pairs: List[Tuple[str, str]] = []
    for key, value in params.items():
        pairs.extend(_flatten(value, key, key in bracket_arrays))
    return urlencode(pairs)
