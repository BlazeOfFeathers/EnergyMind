"""When to suggest starting an appliance."""

from datetime import datetime
from zoneinfo import ZoneInfo

from custom_components.energymind import advice
from custom_components.energymind.advice import Advisor
from custom_components.energymind.const import DEFAULT_DEVICE, DEFAULT_PERSON, DEFAULT_SETTINGS
from custom_components.energymind.coordinator import price_scale

TZ = ZoneInfo("Europe/Brussels")
NOON = datetime(2026, 6, 10, 12, tzinfo=TZ).timestamp()


def device(key="dish", **changes):
    return {**DEFAULT_DEVICE, "id": key, "name": key, "advice": True, **changes}


def person(**changes):
    return {**DEFAULT_PERSON, "enabled": True, "services": ["notify.phone"], **changes}


def run(advisor, devices, start=NOON, seconds=600, surplus=0.0, grid=0.0, power=None, price=None, peak=2500.0, people=None, **settings):
    """Feed a steady situation, a sample every ten seconds, and collect what is suggested."""
    out = []
    for i in range(seconds // 10 + 1):
        now = start + i * 10
        values = {d["id"]: (power or {}).get(d["id"], 1.0) for d in devices}
        out += advisor.update(now, datetime.fromtimestamp(now, TZ), devices, {**DEFAULT_SETTINGS, **settings}, values, surplus, grid, price, peak,
                              {"me": person()} if people is None else people)
    return out


def state(advisor, key="dish"):
    return advisor.status[key]["state"]


def test_sun_covers_enough():
    a = Advisor()
    assert not run(a, [device()], seconds=590, surplus=1700)  # not yet ten minutes
    assert state(a) == advice.NO_DATA
    (s,) = run(a, [device()], start=NOON + 600, seconds=10, surplus=1700)
    assert (s.reason, round(s.share, 2)) == (advice.GOOD_SUN, 0.85)
    assert not run(Advisor(), [device()], surplus=1500)
    assert not run(Advisor(), [device(advice=False)], surplus=5000)
    assert run(Advisor(), [device()], surplus=1500, advice_solar_pct=70)


def test_a_short_gap_in_the_clouds_is_not_enough():
    a = Advisor()
    run(a, [device()], surplus=0)
    assert not run(a, [device()], start=NOON + 610, seconds=180, surplus=3000)
    assert state(a) == advice.WAIT_SUN


def test_once_a_day_and_not_after_it_ran():
    a = Advisor()
    assert len(run(a, [device()], seconds=7200, surplus=3000)) == 1
    assert len(run(a, [device()], start=NOON + 86400, surplus=3000)) == 1
    run(a, [device()], start=NOON + 2 * 86400, seconds=60, surplus=3000, power={"dish": 1900})
    assert state(a) == advice.RUNNING
    assert not run(a, [device()], start=NOON + 2 * 86400 + 70, surplus=3000)
    assert state(a) == advice.DONE
    assert not run(a, [device(advice_every_days=2)], start=NOON + 3 * 86400, surplus=3000)
    assert run(a, [device(advice_every_days=2)], start=NOON + 4 * 86400, surplus=3000)


def test_remembers_after_a_restart():
    a = Advisor()
    run(a, [device()], surplus=3000)
    b = Advisor()
    b.restore(a.to_dict())
    assert not run(b, [device()], start=NOON + 700, surplus=3000)


def test_two_appliances_do_not_get_the_same_sun():
    both = [device("dish"), device("wash")]
    a = Advisor()
    assert [s.device["id"] for s in run(a, both, surplus=2500)] == ["dish"]
    assert (state(a, "dish"), state(a, "wash")) == (advice.GOOD_SUN, advice.WAIT_SUN)
    # Not started within the reserved time: the sun is free again.
    assert [s.device["id"] for s in run(a, both, start=NOON + 610, seconds=2700, surplus=2500)] == ["wash"]
    assert len(run(Advisor(), both, surplus=4500)) == 2


def test_cheap_power_and_the_monthly_peak():
    assert not run(Advisor(), [device()], price=0.05)  # no limit set
    (s,) = run(Advisor(), [device()], price=0.05, grid=300, advice_price=0.1)
    assert s.reason == advice.GOOD_PRICE
    a = Advisor()
    assert not run(a, [device()], price=0.05, grid=900, advice_price=0.1)
    assert state(a) == advice.WAIT_PEAK
    assert run(Advisor(), [device()], price=0.05, grid=900, peak=4000, advice_price=0.1)
    assert run(Advisor(), [device()], price=0.05, grid=900, advice_price=0.1, advice_peak=False)
    assert run(Advisor(), [device()], price=-0.02, advice_price=0)


def test_quiet_hours_and_missing_sensors():
    a = Advisor()
    assert not run(a, [device()], start=NOON + 10 * 3600, surplus=3000)
    assert state(a) == advice.GOOD_SUN  # the panel still shows it
    assert advice.within(datetime(2026, 1, 1, 23), "22:00", "07:00")
    assert not advice.within(datetime(2026, 1, 1, 12), "22:00", "07:00")
    assert not run(Advisor(), [device()], surplus=None)
    assert not run(Advisor(), [device()], surplus=3000, power={"dish": None})


def test_price_units():
    assert [price_scale(u) for u in ("EUR/kWh", "EUR/MWh", "ct/kWh", None)] == [1, 0.001, 0.01, 1]


def test_every_user_has_their_own_wishes():
    both = [device("dish"), device("wash")]
    people = {
        "all": person(),
        "wash": person(muted=["dish"]),
        "off": person(enabled=False),
        "no phone": person(services=[]),
        "late": person(**{"from": "13:00"}),
    }
    a = Advisor()
    first = run(a, both, surplus=4500, people=people)
    assert {s.device["id"]: s.users for s in first} == {"dish": ["all"], "wash": ["all", "wash"]}
    # An hour later only the late one still has to hear, about both.
    later = run(a, both, start=NOON + 610, seconds=3600, surplus=4500, people=people)
    assert {s.device["id"]: s.users for s in later} == {"dish": ["late"], "wash": ["late"]}
    assert not run(a, both, start=NOON + 4220, surplus=4500, people=people)


def test_a_suggestion_nobody_wants_takes_no_sun():
    both = [device("dish"), device("wash")]
    (s,) = run(Advisor(), both, surplus=2500, people={"me": person(muted=["dish"])})
    assert s.device["id"] == "wash"
