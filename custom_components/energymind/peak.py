"""Quarter-hour peak of the grid import (the Belgian capacity tariff), kept per month.

The import power is integrated over each quarter of an hour. The highest quarter average of a
month is that month's peak.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

QUARTER_S = 900
KEEP_MONTHS = 24
# A sensor that stays away longer than this is not assumed to have kept its last value.
MAX_HOLD_S = 120


def quarter_start(ts: float) -> float:
    return ts - (ts % QUARTER_S)


class PeakTracker:
    """Integrates power samples. `month_of` turns a timestamp into a "YYYY-MM" key (local time)."""

    def __init__(self, month_of: Callable[[float], str]) -> None:
        self._month_of = month_of
        self.start_ts = 0.0
        self.energy_wh = 0.0
        self.seen_s = 0.0  # how much of this quarter was really measured
        self.last_ts: float | None = None
        self.last_w = 0.0
        self.months: dict[str, dict[str, float | None]] = {}

    def update(self, now: float, import_w: float | None) -> bool:
        """Add a sample. Returns True when a quarter was closed."""
        closed = False
        start = quarter_start(now)
        if start != self.start_ts:
            if self.start_ts and self.last_ts is not None:
                self._integrate(self.start_ts + QUARTER_S)
            if self.start_ts:
                self.record(self.start_ts, self.energy_wh * 3600 / QUARTER_S)
                closed = True
            # A gap of more than a quarter leaves the quarters in between out.
            follows = start - self.start_ts == QUARTER_S and self.last_ts is not None
            self.start_ts, self.energy_wh, self.seen_s = start, 0.0, 0.0
            self.last_ts = start if follows else None
        if self.last_ts is not None:
            self._integrate(now)
        if import_w is None:
            self.last_ts = None
        else:
            self.last_ts, self.last_w = now, max(0.0, import_w)
        return closed

    def _integrate(self, until: float) -> None:
        if self.last_ts is None or until <= self.last_ts:
            return
        held = min(until - self.last_ts, MAX_HOLD_S)
        self.energy_wh += self.last_w * held / 3600
        self.seen_s += held
        self.last_ts = until

    def record(self, ts: float, average_w: float) -> None:
        """Keep a quarter average when it is the highest of its month."""
        month = self._month_of(ts)
        if average_w > float((self.months.get(month) or {}).get("w") or 0.0):
            self.months[month] = {"w": round(average_w, 1), "ts": ts}
        for old in sorted(self.months)[:-KEEP_MONTHS]:
            del self.months[old]

    def set_month(self, month: str, w: float | None) -> None:
        """A peak entered by hand (from the energy bill), or removed."""
        if w is None:
            self.months.pop(month, None)
        else:
            self.months[month] = {"w": round(w, 1), "ts": None}

    def average_w(self, now: float) -> float | None:
        """Average of the part of this quarter that was measured."""
        if not self.start_ts or quarter_start(now) != self.start_ts:
            return None
        return self.energy_wh * 3600 / self.seen_s if self.seen_s else (None if self.last_ts is None else self.last_w)

    def projected_w(self, now: float) -> float | None:
        """The average of this quarter if the present import goes on."""
        average = self.average_w(now)
        if average is None:
            return None
        elapsed = now - self.start_ts
        return (average * elapsed + self.last_w * (QUARTER_S - elapsed)) / QUARTER_S

    def month_w(self, ts: float) -> float:
        return float((self.months.get(self._month_of(ts)) or {}).get("w") or 0.0)

    def to_dict(self) -> dict[str, Any]:
        return {"start_ts": self.start_ts, "energy_wh": self.energy_wh, "seen_s": self.seen_s, "months": self.months}

    def restore(self, data: dict[str, Any] | None) -> None:
        if not data:
            return
        self.start_ts = float(data.get("start_ts") or 0.0)
        self.energy_wh = float(data.get("energy_wh") or 0.0)
        self.seen_s = float(data.get("seen_s") or 0.0)
        self.months = dict(data.get("months") or {})
