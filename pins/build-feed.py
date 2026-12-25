"""Writes pins.xml, the feed Pinterest reads. Run from the site folder: python3 pins/build-feed.py [YYYY-MM-DD]
Only pins that are due appear. Used daily by .github/workflows/pins.yml."""
import datetime, json, pathlib, sys
from email.utils import format_datetime
from xml.sax.saxutils import escape
from zoneinfo import ZoneInfo
SITE = 'https://thedigitalside.org/'
ET = ZoneInfo('America/New_York')
today = datetime.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.datetime.now(ET).date()
plan = json.loads(pathlib.Path('pins/pins.json').read_text())
start = datetime.date.fromisoformat(plan['start'])
items = []
per_day = max(1, int(plan.get('per_day', 1)))
queue = [p for p in plan['pins'] if not p.get('skip')]
for n, p in enumerate(queue):
    day = start + datetime.timedelta(days=n // per_day)
    if not plan['on'] or day > today:
        break
    image = pathlib.Path(p['image'])
    page = p['link'].removeprefix(SITE).split('?')[0].split('#')[0]
    if not p['link'].startswith(SITE) or not image.is_file() or not pathlib.Path(page).is_file():
        sys.exit(f"stopped: {p['id']} has a missing image or page")
    url = escape(SITE + p['image'])
    when = format_datetime(datetime.datetime.combine(day, datetime.time(7, n % per_day), ET))
    items.append(f'''  <item>
    <title>{escape(p['title'])}</title>
    <description>{escape(p['description'])}</description>
    <link>{escape(p['link'])}</link>
    <guid isPermaLink="false">{p['id']}</guid>
    <pubDate>{when}</pubDate>
    <enclosure url="{url}" length="{image.stat().st_size}" type="image/jpeg"/>
  </item>
''')
items.reverse()
pathlib.Path('pins.xml').write_text(f'''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>The Digital Side</title>
  <link>{SITE}</link>
  <description>Phone-first business templates, free pages and guides.</description>
{''.join(items)}</channel>
</rss>
''')
print(f"{'on' if plan['on'] else 'OFF'}: {len(items)} of {len(queue)} pins in the feed on {today}")
