from urllib.parse import quote_plus


def sanitize_id(id: str) -> str:
    """Escapes an ID so it is safe to place in a URL path."""
    return quote_plus(id)
