"""Generate a small corridor supplement from JrUtil CZPTT GTFS.
Usage: python tools/import-national-rail.py /path/to/CZPTT_GTFS.zip.
No national archive is embedded. Boundary times are interpolated estimates,
not reported GPS or actual passing times. Keep all passenger stop times.
"""
import csv, io, json, math, re, sys, zipfile, hashlib
from collections import defaultdict, Counter
from datetime import date, timedelta
from pathlib import Path
root=Path(__file__).resolve().parents[1]
src=zipfile.ZipFile(sys.argv[1])
def rows(name):
    with src.open(name+'.txt') as f:
        yield from csv.DictReader(io.TextIOWrapper(f, encoding='utf-8-sig'))
def secs(s):
    h,m,v=map(int,s.split(':'));return h*3600+m*60+v
def code(s):
    m=re.match(r'-SR70S(?:T)?-CZ-(\d+)',s);return m[1] if m else ''
def xy(r):
    return ((float(r['stop_lon'])-16.574317)*72360,(49.54668-float(r['stop_lat']))*111230)
def stamp(s):return date(int(s[:4]),int(s[4:6]),int(s[6:]))
# Verified stations of the Brno–Česká Třebová corridor, no shapes provided.
south={'33295','33395','33015','33095','33115','35805','35985','36005'}
north={'34745','33467','33437','33447','54333','54313','53913'}
local={'36015','34735','34725','34745'}
corridor=south|north|local
base=json.loads((root/'data/traffic.json').read_text())
start=date.fromisoformat(base['start']);end=date(2027,12,11)
year_start=date(2026,12,13);length=(end-start).days+1
days={};active=defaultdict(set)
# This feed uses calendar_dates exclusively; refuse unsupported silent assumptions.
if any(True for _ in rows('calendar')):raise ValueError('Nonempty recurring calendar – extend importer first')
for r in rows('calendar_dates'):
    d=stamp(r['date'])
    if year_start<=d<=end and r['exception_type']=='1':active[r['service_id']].add((d-start).days)
for r in rows('calendar_dates'):
    d=stamp(r['date'])
    if year_start<=d<=end and r['exception_type']=='2':active[r['service_id']].discard((d-start).days)
agency={r['agency_id']:r['agency_name'] for r in rows('agency')}
routes={r['route_id']:r for r in rows('routes') if r['route_type']=='2' or r['route_type'].isdigit() and 100<=int(r['route_type'])<200}
trips={r['trip_id']:r for r in rows('trips') if r['route_id'] in routes and active.get(r['service_id'])}
stops={r['stop_id']:r for r in rows('stops')}
flags=defaultdict(set)
for r in rows('stop_times'):
    if r['trip_id'] in trips and code(r['stop_id']) in corridor: flags[r['trip_id']].add(code(r['stop_id']))
wanted={k for k,v in flags.items() if v&south and v&north}
times=defaultdict(list)
for r in rows('stop_times'):
    if r['trip_id'] in wanted:
        times[r['trip_id']].append((int(r['stop_sequence']),r['stop_id'],secs(r['arrival_time']),secs(r['departure_time'])))
# Match overlapping active days on the same unique national train number.
occupied=defaultdict(set)
for t in base['services']:
    if t[0] in ('S2','S22','R19'):
        occupied[str(t[1])].update(i for i,v in enumerate(base['days'][t[3]]) if v=='1')
city=json.loads((root/'data/city.json').read_text())
paths=[list(sum(([x,y] for x,y in reversed(list(zip(city['tracks'][0][::2],city['tracks'][0][1::2])))),[])),city['tracks'][1]]
def geom(path):
    pts=list(zip((v/10 for v in path[::2]),(v/10 for v in path[1::2])));ds=[0]
    for a,b in zip(pts,pts[1:]):ds.append(ds[-1]+math.dist(a,b))
    return pts,ds
geoms=[geom(p) for p in paths]
def project(p,pts,ds):
    best=(math.inf,0)
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        dx,dy=b[0]-a[0],b[1]-a[1]
        l=dx*dx+dy*dy
        if not l:continue
        f=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l))
        diff=math.dist(p,(a[0]+f*dx,a[1]+f*dy))
        if diff<best[0]:best=(diff,ds[i]+f*math.sqrt(l))
    return best[1]
cases=[];skip=Counter()
for tid,raw in times.items():
    rs=sorted(raw);r=routes[trips[tid]['route_id']]
    m=re.fullmatch(r'(\S+)\s+(\d+)',r['route_short_name'])
    if not m:skip['missing-number']+=1;continue
    category,num=m.groups()
    indexes=[i for i,rec in enumerate(rs) if code(rec[1]) in corridor]
    # Require explicit opposite-side stations and no intermediate stop on a
    # different corridor (e.g. a diverted train via Havlíčkův Brod).
    a,b=indexes[0],indexes[-1]
    if not ((code(rs[a][1]) in south and code(rs[b][1]) in north) or
            (code(rs[a][1]) in north and code(rs[b][1]) in south)):
        skip['direction']+=1;continue
    if any(code(x[1]) not in corridor for x in rs[a:b+1]):skip['other-corridor']+=1;continue
    forward=int(code(rs[a][1]) in south)
    pts,ds=geoms[forward];dist=ds[-1]
    points=[]
    for _,sid,arr,dep in rs[a:b+1]:
        p=xy(stops[sid]);c=code(sid)
        # Local platform positions are projected onto the mapped through track.
        if c in local:pos=project(p,pts,ds)
        elif (c in south)==bool(forward):pos=-math.dist(p,pts[0])
        else:pos=dist+math.dist(p,pts[-1])
        points.append((pos,sid,arr,dep))
    if any(x[0]>y[0]+5 for x,y in zip(points,points[1:])):skip['nonmonotone']+=1;continue
    def passage(d):
        for x,y in zip(points,points[1:]):
            if x[0]<=d<=y[0] and y[0]>x[0] and y[2]>=x[3]:
                return round(x[3]+(y[2]-x[3])*(d-x[0])/(y[0]-x[0]))
    enter,exit=passage(0),passage(dist)
    if enter is None or exit is None or exit<=enter:skip['no-boundaries']+=1;continue
    marks=[['national:entry',enter,enter,0]]
    marks.extend([sid,arr,dep,round(d,2)] for d,sid,arr,dep in points if 0<d<dist)
    marks.append(['national:exit',exit,exit,round(dist,2)])
    if any(x[2]>y[1] for x,y in zip(marks,marks[1:])):skip['nonmonotone-time']+=1;continue
    cases.append((tid,num,category,r,rs,forward,enter,exit,marks))
services=[];patterns=[];pattern_index={};timetable=[];names={}
for tid,num,category,r,rs,forward,enter,exit,marks in sorted(cases,key=lambda v:(v[1],v[6],v[0])):
    t=trips[tid];available=active[t['service_id']]-occupied[num]
    if not available:continue
    occupied[num].update(available)
    bits=''.join('1' if i in available else '0' for i in range(length))
    key=hashlib.sha256(bits.encode()).hexdigest()[:16]
    days[key]=bits
    meta={'mode':'rail','category':category,'routeType':int(r['route_type']),'source':'CZPTT','estimatedPassage':True}
    services.append([category,num,t['trip_headsign'],key,forward,enter,exit,marks,0,0,agency.get(r['agency_id'],''),meta])
    first=rs[0][2]
    pattern=tuple((sid,a-first,d-first) for _,sid,a,d in rs)
    if pattern not in pattern_index:pattern_index[pattern]=len(patterns);patterns.append(pattern)
    timetable.append([pattern_index[pattern],first,0])
    names.update((sid,stops[sid]['stop_name']) for _,sid,_,_ in rs)
    names.update((m[0],stops[m[0]]['stop_name']) for m in marks if m[0] in stops)
names.update({'national:entry':'Vjezd do výřezu (odhad)','national:exit':'Výjezd z výřezu (odhad)'})
result={'source':'https://data.jr.ggu.cz/results/latest/CZPTT_GTFS.zip','archiveSha256':hashlib.sha256(Path(sys.argv[1]).read_bytes()).hexdigest(),'feedDate':str(date(*src.getinfo('feed_info.txt').date_time[:3])),'start':str(start),'end':str(end),'days':days,'paths':paths,'services':services,'timetables':{'names':names,'patterns':patterns,'trips':timetable},'skipped':dict(skip)}
(root/'data/national-rail.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
i=(date(2026,12,17)-start).days
today=[t for t in services if days[t[3]][i]=='1']
print('all variants',len(services),'today',len(today),Counter(t[0] for t in today),'nonstop',Counter(t[0] for t in today if len(t[7])==2),'skipped',skip)
