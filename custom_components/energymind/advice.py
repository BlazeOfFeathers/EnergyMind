"""When it is a good moment to start an appliance, such as the dishwasher or the washing machine.

Pure Python, no Home Assistant imports, so it is easy to test. EnergyMind only advises: it never
switches anything. A moment is good when the solar surplus covers enough of what the appliance
takes, or when electricity is cheap, and when starting it does not raise the monthly peak.
"""

from __future__ import annotations

from collections import deque
from dataclasses import dataclass
from datetime import datetime
from typing import Any

WINDOW_S = 600  # the surplus is averaged over ten minutes, so a gap between clouds is no reason to start
GAP_S = 120  # without a measurement for this long, start measuring again
RESERVE_S = 2700  # an appliance we just suggested keeps its share of the sun this long
RUNNING_W = 20.0  # above standby ...
RUNNING_SHARE = 0.05  # ... and at least this part of the power it takes
DEFAULT_POWER_W = 2000.0

RUNNING = "running"
DONE = "done"  # it ran recently
NO_DATA = "no_data"
WAIT_PEAK = "wait_peak"
WAIT_SUN = "wait_sun"
GOOD_SUN = "good_sun"
GOOD_PRICE = "good_price"


@dataclass
class Suggestion:
    device: dict[str, Any]
    reason: str  # GOOD_SUN | GOOD_PRICE
    surplus_w: float
    share: float  # how much of the appliance's power the sun covers, 0 to 1
    price: float | None
    users: list[str]  # whom to tell


def minutes(value: Any, fallback: int) -> int:
    try:
        hour, minute = str(value).split(":")[:2]
        return int(hour) % 24 * 60 + int(minute) % 60
    except (ValueError, TypeError):
        return fallback


def within(local: datetime, start: Any, end: Any) -> bool:
    """Whether the time lies between start and end, which may pass midnight. Equal means all day."""
    now, first, last = local.hour * 60 + local.minute, minutes(start, 8 * 60), minutes(end, 21 * 60)
    if first == last:
        return True
    return first <= now < last if first < last else now >= first or now < last


def number(value: Any, fallback: float) -> float:
    try:
        return fallback if value is None else float(value)
    except (ValueError, TypeError):
        return fallback


class Advisor:
    def __init__(self) -> None:
        self._samples: deque[tuple[float, float, float]] = deque()  # time, surplus, import
        self.last_run: dict[str, float] = {}
        self.suggested: dict[str, float] = {}  # when anyone was last told, per appliance
        self.told: dict[str, dict[str, float]] = {}  # the same per user
        self.status: dict[str, dict[str, Any]] = {}

    def restore(self, data: dict[str, Any] | None) -> None:
        self.last_run = dict((data or {}).get("last_run") or {})
        self.suggested = dict((data or {}).get("suggested") or {})
        self.told = {k: dict(v) for k, v in ((data or {}).get("told") or {}).items()}

    def to_dict(self) -> dict[str, Any]:
        return {"last_run": self.last_run, "suggested": self.suggested, "told": self.told}

    def _averages(self, now: float, surplus_w: float | None, import_w: float | None) -> tuple[float, float] | None:
        """Surplus and import over the last ten minutes; None until that much was measured."""
        if surplus_w is None or import_w is None:
            return None
        if self._samples and now - self._samples[-1][0] > GAP_S:
            self._samples.clear()
        self._samples.append((now, surplus_w, import_w))
        while len(self._samples) > 1 and self._samples[1][0] <= now - WINDOW_S:
            self._samples.popleft()
        if now - self._samples[0][0] < WINDOW_S:
            return None
        n = len(self._samples)
        return sum(s[1] for s in self._samples) / n, sum(s[2] for s in self._samples) / n

    def _wants(self, user: str, wishes: dict[str, Any], key: str, local: datetime) -> bool:
        """Whether this user wants to hear about the appliance now; once a day is enough."""
        if not wishes.get("enabled") or not wishes.get("services") or key in (wishes.get("muted") or []):
            return False
        if not within(local, wishes.get("from"), wishes.get("until")):
            return False
        told = self.told.get(user, {}).get(key)
        return told is None or datetime.fromtimestamp(told, local.tzinfo).date() != local.date()

    def update(
        self,
        now: float,
        local: datetime,
        devices: list[dict[str, Any]],
        settings: dict[str, Any],
        power: dict[str, float | None],
        surplus_w: float | None,
        import_w: float | None,
        price: float | None,
        peak_w: float,
        people: dict[str, dict[str, Any]],
    ) -> list[Suggestion]:
        """Work out the state of every appliance and return whom to tell about which one now."""
        averages = self._averages(now, surplus_w, import_w)
        chosen = [d for d in devices if d.get("advice")]
        ids = {d["id"] for d in chosen}
        self.last_run = {k: v for k, v in self.last_run.items() if k in ids}
        self.suggested = {k: v for k, v in self.suggested.items() if k in ids}
        self.told = {
            user: {k: v for k, v in told.items() if k in ids} for user, told in self.told.items() if user in people
        }
        self.status = {}
        out: list[Suggestion] = []

        needs = {d["id"]: max(1.0, number(d.get("advice_power_w"), DEFAULT_POWER_W)) for d in chosen}
        running = set()
        for device in chosen:
            watts = power.get(device["id"])
            if watts is not None and watts >= max(RUNNING_W, RUNNING_SHARE * needs[device["id"]]):
                running.add(device["id"])
                self.last_run[device["id"]] = now
        # What was suggested a moment ago and has not started yet still needs its share.
        reserved = sum(
            needs[k] for k, ts in self.suggested.items() if now - ts < RESERVE_S and self.last_run.get(k, 0) < ts
        )

        today = local.date()
        for device in chosen:
            key, need = device["id"], needs[device["id"]]
            ran, told = self.last_run.get(key), self.suggested.get(key)
            state: dict[str, Any] = {"state": NO_DATA, "need_w": need}
            self.status[key] = state
            pending = told is not None and now - told < RESERVE_S and (ran or 0) < told
            days = max(1, int(number(device.get("advice_every_days"), 1)))
            if key in running:
                state["state"] = RUNNING
                continue
            if ran is not None and (today - datetime.fromtimestamp(ran, local.tzinfo).date()).days < days:
                state["state"] = DONE
                continue
            if averages is None or power.get(key) is None:
                continue
            free = max(0.0, averages[0] - (reserved - need if pending else reserved))
            share = min(1.0, free / need)
            state["surplus_w"] = round(free)
            limit = number(settings.get("advice_price"), float("-inf"))
            sunny = share >= max(1.0, number(settings.get("advice_solar_pct"), 80)) / 100
            cheap = price is not None and price <= limit
            if not sunny and not cheap:
                state["state"] = WAIT_SUN
                continue
            extra = need - min(free, need)
            others = reserved - need if pending else reserved
            if settings.get("advice_peak", True) and extra > 0 and averages[1] + others + extra > peak_w:
                state["state"] = WAIT_PEAK
                continue
            state["state"] = GOOD_SUN if sunny else GOOD_PRICE
            users = [user for user, wishes in people.items() if self._wants(user, wishes, key, local)]
            if not users:
                continue
            for user in users:
                self.told.setdefault(user, {})[key] = now
            self.suggested[key] = now
            if not pending:
                reserved += need
            out.append(Suggestion(device, state["state"], free, share, price, users))
        return out
