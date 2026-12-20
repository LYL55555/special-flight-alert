from __future__ import annotations

import time
from datetime import timedelta, timezone
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from dataclasses import dataclass
from typing import Any, Dict, List, Tuple

from config import EngineConfig
from models.flight import Flight
from rules.diversion import check_diversion
from rules.military import check_military_operator
from rules.rare_type import check_rare_type
from rules.special_livery import check_special_livery


@dataclass
class AlertExtras:
    livery_name: str = ""
    livery_airline: str = ""
    livery_description: str = ""


def in_night_window(hour: int, start: int, end: int) -> bool:
    if start <= end:
        return start <= hour < end
    return hour >= start or hour < end


def _local_hour(flight: Flight) -> int | None:
    if flight.source != "schedule":
        return time.localtime().tm_hour
    instant = flight.spot_time_for_sort()
    if instant is None:
        return None
    arrival = flight.movement == "arrival"
    zone = flight.destination_timezone_name if arrival else flight.origin_timezone_name
    offset = flight.destination_timezone_offset if arrival else flight.origin_timezone_offset
    if zone:
        try:
            return instant.astimezone(ZoneInfo(zone)).hour
        except (ZoneInfoNotFoundError, ValueError):
            pass
    if offset is not None and abs(offset) < 86400:
        return instant.astimezone(timezone(timedelta(seconds=offset))).hour
    return None


def score_flight(
    flight: Flight,
    config: EngineConfig,
    livery_db: dict,
) -> Tuple[int, List[str], AlertExtras]:
    checks: List[Dict[str, Any]] = [
        check_rare_type(flight, config),
        check_special_livery(flight, config, livery_db),
        check_military_operator(flight, config),
        check_diversion(flight, config),
    ]
    total = 0
    reasons: List[str] = []
    extras = AlertExtras()
    for r in checks:
        if r["matched"]:
            total += r["score"]
            reason = r.get("reason")
            if reason:
                reasons.append(reason)
            if r.get("livery_name"):
                extras.livery_name = str(r["livery_name"])
            if r.get("livery_airline"):
                extras.livery_airline = str(r["livery_airline"])
            if r.get("livery_description"):
                extras.livery_description = str(r["livery_description"])
    hour = _local_hour(flight)
    if hour is not None and in_night_window(hour, config.night_hours[0], config.night_hours[1]):
        total += config.night_penalty
        if config.night_penalty != 0:
            reasons.append(
                f"Local night window ({config.night_hours[0]}–{config.night_hours[1]}h): {config.night_penalty}"
            )
    return total, reasons, extras
