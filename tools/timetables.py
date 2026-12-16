"""Generate full passenger times for the local simulation from the same IDS JMK GTFS ZIP."""
from pathlib import Path
import csv, hashlib, io, json, re, sys, zipfile
from collections import defaultdict

root = Path(__file__).resolve().parents[1] / 'data'
raw = (root / 'traffic.json').read_bytes()
services = json.loads(raw)['services']
archive = zipfile.ZipFile(sys.argv[1])


def rows(name):
    with archive.open(name + '.txt') as f:
        yield from csv.DictReader(io.TextIOWrapper(f, encoding='utf-8-sig'))


def seconds(t):
    h, m, s = map(int, t.split(':'))
    return h * 3600 + m * 60 + s


numbers = {t: n for n, t in re.findall(r': [^/]+/(\S+) = (\d+)', archive.read('api.txt').decode('utf-8-sig'))}
routes = {r['route_id']: r['route_short_name'] for r in rows('routes')}
stops = {r['stop_id']: r['stop_name'] for r in rows('stops')}
wanted = {tuple(v[:4]) for v in services}
candidates = defaultdict(list)
for r in rows('trips'):
    key = routes[r['route_id']], numbers.get(r['trip_id']), r['trip_headsign'], r['service_id']
    if key in wanted:
        candidates[key].append(r['trip_id'])
times = {t: [] for ids in candidates.values() for t in ids}
for r in rows('stop_times'):
    if r['trip_id'] in times:
        times[r['trip_id']].append((r['stop_id'], seconds(r['arrival_time']), seconds(r['departure_time'])))

# Deduplicate patterns by stop IDs and time offsets, preserving repeated stops
# and times past 24:00. Never guess a route by line or destination alone.
patterns, trips, names = {}, [], {}
for v in services:
    local = [tuple(m[:3]) for m in v[7]]
    matches = set()
    for t in candidates[tuple(v[:4])]:
        marks = times[t]
        for i in range(len(marks)-len(local)+1):
            if (i == 0) != bool(v[8]) or (i+len(local) == len(marks)) != bool(v[9]):
                continue
            if marks[i:i+len(local)] == local:
                matches.add((tuple(marks), i))
    if len(matches) != 1:
        raise ValueError(f'GTFS mismatch for {v[:4]} ({len(matches)} matches)')
    marks, first = matches.pop()
    start = marks[0][1]
    pattern = tuple((k, a-start, d-start) for k, a, d in marks)
    names.update((k, stops[k]) for k, _, _ in pattern)
    trips.append((patterns.setdefault(pattern, len(patterns)), start, first))
result = dict(sha256=hashlib.sha256(raw).hexdigest(), names=names, patterns=list(patterns), trips=trips)
(root / 'timetables.json').write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':'))+'\n', encoding='utf-8')
print(len(trips), 'services,', len(patterns), 'patterns,', len(names), 'stops')
