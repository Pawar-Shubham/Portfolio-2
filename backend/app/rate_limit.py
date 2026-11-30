import time

from app.config import settings

_hits: dict[str, dict] = {}


def check_rate_limit(ip: str) -> tuple[bool, int | None]:
    now = time.time()
    entry = _hits.get(ip)

    if entry is None or now > entry["reset_at"]:
        _hits[ip] = {"count": 1, "reset_at": now + settings.rate_limit_window}
        return True, None

    entry["count"] += 1
    if entry["count"] > settings.rate_limit_max:
        retry_after = int(entry["reset_at"] - now) + 1
        return False, retry_after

    return True, None
