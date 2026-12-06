"""
Build the Strava data used by fun-2.html.

    python3 scripts/build_fun_data.py ~/Downloads/strava

Reads only activities.csv and activities/*.gpx from a Strava bulk export and writes
js/fun-data.js (window.STRAVA = {...}). Privacy by construction:
  * Central Park geometry is published only for points well inside the park boundary,
    so no run start/end point (e.g. home) leaves this script.
"""
import csv
import json
import math
import os
import re
import sys
from collections import defaultdict
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

OUT = os.path.join(os.path.dirname(__file__), '..', 'js', 'fun-data.js')
PT = re.compile(rb'<trkpt lat="([-\d.]+)" lon="([-\d.]+)"')

# Central Park corners (59th/5th, 59th/CPW, 110th/CPW, 110th/5th).
PARK = [(40.7644, -73.9732), (40.7681, -73.9819), (40.8006, -73.9580), (40.7968, -73.9493)]
PARK_INSET_M = 25          # ignore points within this distance of the park edge
NY = ZoneInfo('America/New_York')



def meters(a, b):
    return 6371000 * math.hypot(math.radians(b[0] - a[0]),
                                math.radians(b[1] - a[1]) * math.cos(math.radians(a[0])))


def inside(p, poly=PARK):
    y, x = p
    c = False
    for i in range(len(poly)):
        y1, x1 = poly[i]
        y2, x2 = poly[i - 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def edge_distance(p, poly=PARK):
    """Approximate distance in meters from p to the polygon boundary."""
    k = math.cos(math.radians(p[0]))
    px, py = p[1] * k, p[0]
    best = float('inf')
    for i in range(len(poly)):
        ax, ay = poly[i - 1][1] * k, poly[i - 1][0]
        bx, by = poly[i][1] * k, poly[i][0]
        dx, dy = bx - ax, by - ay
        t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
        best = min(best, math.hypot(px - ax - t * dx, py - ay - t * dy))
    return math.radians(best) * 6371000


def in_park(p):
    return inside(p) and edge_distance(p) > PARK_INSET_M


def resample(pts, step):
    """Keep points roughly `step` meters apart along the track."""
    if not pts:
        return []
    out = [pts[0]]
    for p in pts[1:]:
        if meters(out[-1], p) >= step:
            out.append(p)
    return out


def park_runs(tracks):
    """Contiguous in-park pieces of each track."""
    for meta, pts in tracks:
        pieces, cur = [], []
        for p in pts:
            if in_park(p):
                cur.append(p)
            elif cur:
                pieces.append(cur)
                cur = []
        if cur:
            pieces.append(cur)
        pieces = [pc for pc in pieces if len(pc) > 20]
        if pieces:
            yield meta, pieces


def find_lap(runs):
    """One full lap of the park drive (~9.8 km) taken from a real run."""
    for _, pieces in runs:
        for seq in pieces:
            if len(seq) < 800:
                continue
            cum = [0]
            for i in range(1, len(seq)):
                cum.append(cum[-1] + meters(seq[i - 1], seq[i]))
            for i in range(0, len(seq), 5):
                for j in range(i + 400, len(seq)):
                    d = cum[j] - cum[i]
                    if d > 10600:
                        break
                    if d > 9300 and meters(seq[i], seq[j]) < 12:
                        lap = seq[i:j + 1]
                        if max(p[0] for p in lap) > 40.795 and min(p[0] for p in lap) < 40.768:
                            return lap
    raise SystemExit('No full Central Park lap found')


def loop_equivalents(pieces, loop, cum, total):
    """Distance run along the loop drive, in laps (out-and-backs and partial loops count)."""
    dist = 0.0
    for seq in pieces:
        prev = None
        for p in resample(seq, 20):
            # nearest loop vertex
            j = min(range(len(loop)), key=lambda i: (loop[i][0] - p[0]) ** 2 + ((loop[i][1] - p[1]) * 0.757) ** 2)
            if meters(loop[j], p) > 35:
                prev = None
                continue
            s = cum[j]
            if prev is not None:
                d = (s - prev + total / 2) % total - total / 2
                if abs(d) < 150:
                    dist += abs(d)
            prev = s
    return dist / total


def main(root):
    rows = list(csv.DictReader(open(os.path.join(root, 'activities.csv'), encoding='utf-8')))
    tracks, skipped = [], 0
    for r in rows:
        fn = r['Filename']
        if not fn.endswith('.gpx'):
            skipped += bool(fn)
            continue
        raw = open(os.path.join(root, fn), 'rb').read()
        pts = [(float(a), float(b)) for a, b in PT.findall(raw)]
        if pts:
            when = datetime.strptime(r['Activity Date'], '%b %d, %Y, %I:%M:%S %p').replace(tzinfo=timezone.utc)
            tracks.append(({'type': r['Activity Type'], 'when': when}, pts))

    # ---- Central Park ----
    runs = list(park_runs(tracks))
    lap = resample(find_lap(runs), 10)
    cum = [0.0]
    for i in range(1, len(lap)):
        cum.append(cum[-1] + meters(lap[i - 1], lap[i]))
    total = cum[-1] + meters(lap[-1], lap[0])

    per_run = []
    heat = defaultdict(int)
    LAT0, LON0, DLAT, DLON = 40.7640, -73.9825, 0.00009, 0.00012     # ~10 m cells
    for meta, pieces in runs:
        laps = loop_equivalents(pieces, lap, cum, total)
        if laps >= 0.05:
            per_run.append([meta['when'].astimezone(NY).strftime('%Y-%m-%d'), round(laps, 2)])
        cells = set()
        for seq in pieces:
            for p in resample(seq, 5):
                cells.add((int((p[0] - LAT0) / DLAT), int((p[1] - LON0) / DLON)))
        for c in cells:
            heat[c] += 1
    per_run.sort()

    data = {
        'generated': datetime.now().strftime('%Y-%m-%d'),
        'park': {
            'outline': [[lo, la] for la, lo in PARK],
            'loop': [[round(lo, 5), round(la, 5)] for la, lo in lap[::2]],
            'loopKm': round(total / 1000, 2),
            'heat': {'lat0': LAT0, 'lon0': LON0, 'dlat': DLAT, 'dlon': DLON,
                     'cells': [v for (i, j), n in sorted(heat.items()) for v in (i, j, n)]},
            'runs': per_run,
        },
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w') as f:
        f.write('// Generated by scripts/build_fun_data.py from a Strava export. Do not edit by hand.\n')
        f.write('window.STRAVA = ' + json.dumps(data, separators=(',', ':')) + ';\n')

    print(f'{len(tracks)} GPX tracks read ({skipped} non-GPX files skipped)')
    print(f'{len(runs)} runs touch Central Park; '
          f'{len(per_run)} counted, {sum(r[1] for r in per_run):.1f} loop-equivalents (loop = {total / 1000:.2f} km)')
    print(f'heat cells: {len(heat)}; wrote {os.path.relpath(OUT)} ({os.path.getsize(OUT) // 1024} KB)')


if __name__ == '__main__':
    main(os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else '~/Downloads/strava'))
