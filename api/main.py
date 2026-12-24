from __future__ import annotations

import asyncio
import copy
import logging
import os
import sys
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, AsyncIterator, Deque

from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, RedirectResponse


ROOT = Path(__file__).resolve().parents[1]
ENGINE_DIR = ROOT / "alert_engine"
SDK_DIR = ROOT / "python"
for path in (ENGINE_DIR, SDK_DIR):
    s = str(path)
    if s not in sys.path:
        sys.path.insert(0, s)

from services.airport_scan import (  # noqa: E402
    _cached_photo_for_registration,
    InvalidAirportCodeError,
    load_default_livery_db,
    normalize_airport_code,
    scan_airport_once,
)


from FlightRadar24.errors import AirportNotFoundError  # noqa: E402
from data_sources.schedule_api import InvalidSchedule  # noqa: E402

WEB = ROOT / "web"
APP_NAME = "Special Flight Alert API"
logger = logging.getLogger(__name__)
FALLBACK_MESSAGE = (
    "Live FlightRadar24 data is temporarily unavailable. Please try again later."
)
SCAN_TIMEOUT_SECONDS = float(os.environ.get("SCAN_TIMEOUT_SECONDS", "90"))
CACHE_TTL_SECONDS = int(os.environ.get("SCAN_CACHE_TTL_SECONDS", "300"))
RATE_LIMIT_PER_MINUTE = int(os.environ.get("SCAN_RATE_LIMIT_PER_MINUTE", "3"))
ALLOWED_ORIGINS = [
    item.strip()
    for item in os.environ.get("ALLOWED_ORIGINS", "").split(",")
    if item.strip()
]

_cache: dict[str, tuple[float, dict[str, Any]]] = {}
_rate_buckets: dict[str, Deque[float]] = defaultdict(deque)
_livery_db: dict | None = None


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    global _livery_db
    _livery_db = load_default_livery_db()
    yield


app = FastAPI(title=APP_NAME, lifespan=lifespan)
if ALLOWED_ORIGINS:
    app.add_middleware(CORSMiddleware, allow_origins=ALLOWED_ORIGINS, allow_methods=["GET"])


def _client_key(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",", 1)[0].strip()
    if request.client:
        return request.client.host
    return "unknown"


def _check_rate_limit(key: str) -> None:
    if RATE_LIMIT_PER_MINUTE <= 0:
        return
    now = time.monotonic()
    bucket = _rate_buckets[key]
    while bucket and now - bucket[0] > 60:
        bucket.popleft()
    if len(bucket) >= RATE_LIMIT_PER_MINUTE:
        raise HTTPException(
            status_code=429,
            detail="Too many scan requests. Please wait a minute and try again.",
        )
    bucket.append(now)


def _cached_result(code: str) -> dict[str, Any] | None:
    item = _cache.get(code)
    if item is None:
        return None
    created, payload = item
    age = int(time.monotonic() - created)
    if age > CACHE_TTL_SECONDS:
        _cache.pop(code, None)
        return None
    result = copy.deepcopy(payload)
    result["cached"] = True
    result["cache_age_seconds"] = age
    return result


def _store_cache(code: str, payload: dict[str, Any]) -> None:
    _cache[code] = (time.monotonic(), copy.deepcopy(payload))


ERRORS = {
    "dns": "Cannot resolve the FR24 host. Check your network and DNS.",
    "timeout": "FR24 timed out. Try again later.",
    "denied": "FR24 refused this request (403). Check access from this network.",
    "upstream_limit": "FR24 is rate limiting requests. Wait before retrying.",
    "invalid_schedule": "FR24 did not return a readable schedule.",
    "airport": "Airport not found. Check the IATA or ICAO code.",
    "network": "Could not connect to FR24. Check your network.",
    "upstream": FALLBACK_MESSAGE,
}


def _error_code(exc: Exception) -> str:
    status = getattr(getattr(exc, "response", None), "status_code", None)
    code = getattr(exc, "code", None)
    if isinstance(exc, AirportNotFoundError):
        return "airport"
    if isinstance(exc, InvalidSchedule):
        return "invalid_schedule"
    if status == 403 or "HTTP Error 403" in str(exc):
        return "denied"
    if status == 429 or "HTTP Error 429" in str(exc):
        return "upstream_limit"
    if isinstance(exc, (asyncio.TimeoutError, TimeoutError)) or code == 28:
        return "timeout"
    if code == 6 or "could not resolve host" in str(exc).lower():
        return "dns"
    if code == 7 or isinstance(exc, ConnectionError):
        return "network"
    return "upstream"


def _scan_fallback(airport: str, exc: Exception) -> dict[str, Any]:
    reason = _error_code(exc)
    logger.warning("Scan failed for %s: %s (%s)", airport, reason, type(exc).__name__)
    return {
        "airport": airport, "status": "degraded", "source": "fallback",
        "message": ERRORS[reason], "error_code": reason, "flights": [],
    }


@app.get("/")
def root(request: Request):
    if "text/html" in request.headers.get("accept", ""):
        return FileResponse(WEB / "index.html", headers={"Cache-Control": "no-cache"})
    return {"name": APP_NAME, "docs": "/docs", "health": "/health",
            "scan": "/api/scan?airport=PVD"}


@app.get("/health")
def health() -> dict[str, bool]:
    return {"ok": True}


@app.get("/api/photo", include_in_schema=False)
def aircraft_photo(reg: str = Query(..., pattern=r"^[A-Za-z0-9 -]{1,16}$")):
    photo = _cached_photo_for_registration(reg)
    if not photo or not photo.image_url.startswith("https://"):
        raise HTTPException(status_code=404, detail="No photo")
    return RedirectResponse(photo.image_url, headers={"Cache-Control": "private, max-age=3600"})


@app.get("/api/scan")
async def scan_airport(request: Request, airport: str = Query(...)) -> dict[str, Any]:
    return await run_scan(airport, _client_key(request))


async def run_scan(airport: str, client: str = "local") -> dict[str, Any]:
    try:
        code = normalize_airport_code(airport)
    except InvalidAirportCodeError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    cached = _cached_result(code)
    if cached is not None:
        return cached
    _check_rate_limit(client)
    try:
        payload = await asyncio.wait_for(
            asyncio.to_thread(scan_airport_once, code, livery_db=_livery_db,
                              fetch_details=False, fetch_photos=False),
            timeout=SCAN_TIMEOUT_SECONDS,
        )
    except Exception as exc:
        return _scan_fallback(code, exc)
    _store_cache(code, payload)
    return payload


app.mount("/previews", StaticFiles(directory=WEB / "previews"), name="previews")


@app.get("/{asset}", include_in_schema=False)
def web_asset(asset: str):
    if asset not in {"index.html", "config.js", "styles.css", "app.js", "online.js", "boston.js", "insights.js", "catalog.js", "photos.js"}:
        raise HTTPException(status_code=404)
    return FileResponse(WEB / asset, headers={"Cache-Control": "no-cache"})
