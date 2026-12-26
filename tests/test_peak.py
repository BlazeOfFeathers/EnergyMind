"""The quarter-hour peak."""

import pytest

from custom_components.energymind.peak import KEEP_MONTHS, QUARTER_S, PeakTracker


def tracker(boundary: float = float("inf")) -> PeakTracker:
    return PeakTracker(lambda ts: "2026-12" if ts < boundary else "2027-01")


def run(t: PeakTracker, start: float, end: float, watts: float, step: float = 10) -> None:
    now = start
    while now <= end:
        t.update(now, watts)
        now += step


def test_full_quarter_average() -> None:
    t = tracker()
    run(t, 9000, 9000 + QUARTER_S, 3000)
    assert t.months["2026-12"]["w"] == pytest.approx(3000)
    assert t.months["2026-12"]["ts"] == 9000


def test_average_and_projection_within_the_quarter() -> None:
    t = tracker()
    run(t, 9000, 9300, 6000)
    run(t, 9310, 9450, 0)
    assert t.average_w(9450) == pytest.approx(6000 * 310 / 450, rel=0.01)
    assert t.projected_w(9450) == pytest.approx(6000 * 310 / 900, rel=0.01)


def test_last_quarter_of_the_month_counts_for_that_month() -> None:
    t = tracker(boundary=9900)
    run(t, 9000, 9890, 5000)
    run(t, 9900, 10800, 1000)
    assert t.months["2026-12"]["w"] == pytest.approx(5000)
    assert t.months["2027-01"]["w"] == pytest.approx(1000)


def test_missing_sensor_is_not_filled_in() -> None:
    t = tracker()
    run(t, 9000, 9100, 9000)
    t.update(9110, None)
    t.update(9890, None)
    t.update(9900, 100)
    assert t.months["2026-12"]["w"] == pytest.approx(9000 * 110 / 900, rel=0.01)


def test_long_gap_does_not_invent_a_peak() -> None:
    t = tracker()
    run(t, 9000, 9100, 9000)
    t.update(9000 + 10 * QUARTER_S, 9000)
    assert t.months["2026-12"]["w"] < 9000 * 0.3


def test_restart_keeps_the_running_quarter() -> None:
    t = tracker()
    run(t, 9000, 9400, 4000)
    again = tracker()
    again.restore(t.to_dict())
    run(again, 9420, 9900, 4000)
    assert again.months["2026-12"]["w"] == pytest.approx(4000 * 880 / 900, rel=0.01)


def test_manual_month_and_limit_on_history() -> None:
    t = PeakTracker(lambda ts: "x")
    for i in range(KEEP_MONTHS + 5):
        t.months[f"{2020 + i // 12}-{i % 12 + 1:02d}"] = {"w": 1.0, "ts": None}
    t.record(0, 5)
    assert len(t.months) == KEEP_MONTHS
    t.set_month("2026-05", 4200)
    assert t.months["2026-05"] == {"w": 4200, "ts": None}
    t.set_month("2026-05", None)
    assert "2026-05" not in t.months


def test_started_halfway_a_quarter() -> None:
    t = tracker()
    run(t, 9400, 9500, 2000)
    assert t.average_w(9500) == pytest.approx(2000)
    assert t.projected_w(9500) == pytest.approx(2000)
