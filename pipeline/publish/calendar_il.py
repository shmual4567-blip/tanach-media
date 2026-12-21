"""Blocked windows (plan §ו7): from 12:00 Israel time on the eve of Shabbat / Yom Tov (diaspora days)
until 06:00 Israel time the day after. Nothing is uploaded, published or run inside a window."""
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from pyluach import dates

IL = ZoneInfo("Asia/Jerusalem")

def holy(d):
    h = dates.GregorianDate(d.year, d.month, d.day).to_heb()
    return h.weekday() == 7 or h.festival(israel=False, include_working_days=False) is not None

def blocked(t):
    t = t.astimezone(IL); d = t.date()
    return holy(d) or (holy(d + timedelta(days=1)) and t.hour >= 12) or (holy(d - timedelta(days=1)) and t.hour < 6)

if __name__ == "__main__":
    import sys
    t = datetime.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.now(IL)
    print("blocked" if blocked(t) else "open")
