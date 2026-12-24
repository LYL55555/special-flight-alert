"""Offline integration coverage. Only the external transport is replaced."""
import asyncio
from datetime import datetime, timedelta, timezone
import errno
from types import SimpleNamespace

from fastapi.testclient import TestClient
import pytest

import api.main as backend
from FlightRadar24 import request as sdk
from FlightRadar24.errors import AirportNotFoundError
import run


@pytest.fixture
def client():
    backend._cache.clear()
    backend._rate_buckets.clear()
    with TestClient(backend.app) as c:
        yield c


def test_local_assets(client):
    assert client.get("/").json()["name"] == backend.APP_NAME
    html = client.get("/", headers={"Accept": "text/html"}).text
    assert "scanForm" in html and "config.local.js" not in html
    assert 'apiBaseUrl: ""' in client.get("/config.js").text
    assert 'fetch(scanRequestUrl' in client.get("/app.js").text
    assert client.get("/styles.css").status_code == 200
    assert "window.BostonSample" in client.get("/boston.js").text
    assert "root.FlightStats" in client.get("/insights.js").text
    for url in ("/.env", "/run.py", "/api/scan.js", "/alert_engine/.env"):
        assert client.get(url).status_code == 404


def test_port_conflict_does_not_kill_process(monkeypatch):
    tried = []
    class Socket:
        def bind(self, address):
            tried.append(address)
            if len(tried) == 1:
                raise OSError(errno.EADDRINUSE, "busy")
        def close(self):
            pass
    monkeypatch.setattr(run.socket, "socket", Socket)
    assert isinstance(run.bind_local(8080), Socket)
    assert tried == [("127.0.0.1", 8080), ("127.0.0.1", 8081)]


@pytest.mark.parametrize(("failure", "reason"), [
    (TimeoutError(), "timeout"), (ConnectionError(), "network"),
    (RuntimeError("HTTP Error 403: denied"), "denied"),
    (RuntimeError("HTTP Error 429: slow down"), "upstream_limit"),
    (OSError("Could not resolve host"), "dns"), (AirportNotFoundError(), "airport"),
])
def test_errors_are_not_cached(client, monkeypatch, failure, reason):
    def fail(*a, **kw):
        raise failure
    monkeypatch.setattr(sdk.http, "get", fail)
    response = client.get("/api/scan?airport=BOS").json()
    assert response["status"] == "degraded" and response["error_code"] == reason
    assert "count" not in response and "BOS" not in backend._cache


def mock_board(monkeypatch, pages):
    import json
    calls = []
    def get(url, **kw):
        calls.append(url)
        page = int(url.split("page=")[1])
        data = {"details": {}, "schedule": pages[page-1]}
        body = {"result": {"response": {"airport": {"pluginData": data}}}}
        return SimpleNamespace(status_code=200, headers={"Content-Type":"application/json"},
                               content=json.dumps(body).encode(), raise_for_status=lambda: None)
    monkeypatch.setattr(sdk.http, "get", get)
    return calls


def side(data, page=1, total=1):
    return {"data": data, "page": {"current": page, "total": total}}


def row(reg, arrival, number="XX101", kind="A320", offset=0):
    return {"flight": {
        "identification": {"number": {"default": number}, "id": "abc123"},
        "airline": {"name": "Example"},
        "aircraft": {"registration": reg, "model": {"code": kind}},
        "airport": {"origin": {"code": {"iata": "LAX"}},
                    "destination": {"timezone": {"offset": offset}}},
        "time": {"scheduled": {"arrival": int(arrival.timestamp())}}
    }}


def test_schedule_scoring_paging_cache_and_limits(client, monkeypatch):
    now = datetime.now(timezone.utc)
    offset = (12-now.hour)*3600
    pages = [
        {"arrivals": side([row("N775JB", now+timedelta(hours=1), offset=offset)], "1", 2),
         "departures": side([])},
        {"arrivals": side([row("N123", now+timedelta(hours=2), offset=offset)], 2, 2)}
    ]
    calls = mock_board(monkeypatch, pages)
    monkeypatch.setattr(backend, "RATE_LIMIT_PER_MINUTE", 1)
    result = client.get("/api/scan?airport=pvd").json()
    assert result["scanned"] == 2 and result["count"] == 1
    assert [r[1] for r in result["observations"]] == ["N775JB", "N123"]
    assert result["flights"][0]["registration"] == "N775JB"
    assert "Vets in Blue" in result["flights"][0]["livery_name"]
    assert client.get("/api/scan?airport=PVD").json()["cached"]
    assert client.get("/api/scan?airport=BOS").status_code == 429
    assert len(calls) == 2 and all("airport.json" in url for url in calls)


def test_empty_vs_missing(client, monkeypatch):
    mock_board(monkeypatch, [{"arrivals": side([]), "departures": side([])}])
    result = client.get("/api/scan?airport=PVD").json()
    assert result["count"] == result["scanned"] == 0
    mock_board(monkeypatch, [{}])
    assert client.get("/api/scan?airport=BOS").json()["error_code"] == "invalid_schedule"


def test_airport_time_and_delay(client, monkeypatch):
    now = datetime.now(timezone.utc)
    delayed = row("N775JB", now-timedelta(minutes=15), offset=(11-now.hour)*3600)
    delayed["flight"]["time"]["estimated"] = {"arrival": int(now.timestamp())+3600}
    night = row("N655JB", now+timedelta(hours=1), offset=(3-now.hour)*3600)
    mock_board(monkeypatch, [{"arrivals": side([delayed, night])}])
    result = client.get("/api/scan?airport=PVD").json()
    assert result["scanned"] == 2
    assert [r["registration"] for r in result["flights"]] == ["N775JB"]


def test_photo_route(client, monkeypatch):
    photo = SimpleNamespace(image_url="https://example.com/ac.jpg")
    monkeypatch.setattr(backend, "_cached_photo_for_registration", lambda reg: photo)
    r = client.get("/api/photo?reg=N775JB", follow_redirects=False)
    assert r.headers["location"] == photo.image_url
    assert client.get("/api/photo?reg=../").status_code == 422


def test_diagnostic_exit_status(monkeypatch):
    backend._cache.clear()
    backend._rate_buckets.clear()
    mock_board(monkeypatch, [{"departures": side([])}])
    assert asyncio.run(run.check(["PVD"])) == 0
    mock_board(monkeypatch, [None])
    assert asyncio.run(run.check(["BOS"])) == 1


def test_sample_photo_is_served_locally(client):
    for asset in ("catalog.js", "photos.js"):
        assert client.get("/" + asset).status_code == 200
    photo = client.get("/previews/N809JB.jpg")
    assert photo.headers["content-type"] == "image/jpeg"
    assert photo.content.startswith(b"\xff\xd8")
