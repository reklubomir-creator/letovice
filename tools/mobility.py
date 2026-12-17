import zipfile,io,csv,re,collections,json
from pathlib import Path
import sys
src=zipfile.ZipFile(sys.argv[1])
def rows(name):
 return csv.DictReader(io.TextIOWrapper(src.open(name+'.txt'),encoding='utf-8-sig'))
agencies={r.get('agency_id',''):r.get('agency_name','') for r in rows('agency')}
route_rows={r['route_id']:r for r in rows('routes')}
routes={k:r['route_short_name'] for k,r in route_rows.items()}
def operator(route_id):
 r=route_rows[route_id]
 name=agencies.get(r.get('agency_id',''),'')
 return '' if re.search(r'KORDIS|IDS JMK|Integrovan',name,re.I) else name
stops={r['stop_id']:[r['stop_name'],round((float(r['stop_lon'])-16.574317)*72360,2),round((49.54668-float(r['stop_lat']))*111230,2),r.get('platform_code','')] for r in rows('stops')}
local={k for k,v in stops.items()if -5810<v[1]<5500 and -7770<v[2]<4050}
def route_mode(r):
 n=int(route_rows[r]['route_type'])
 return 'rail' if n==2 or 100<=n<200 else 'bus'
trips={r['trip_id']:[routes[r['route_id']],r['trip_headsign'],r['service_id'],operator(r['route_id']),route_mode(r['route_id']),int(route_rows[r['route_id']]['route_type'])] for r in rows('trips')}
times=collections.defaultdict(list)
for r in rows('stop_times'):
 times[r['trip_id']].append([r['stop_id'],r['arrival_time'],r['departure_time']])
good={k:v for k,v in times.items() if any(s[0]in local for s in v)}
from osm_input import *
import networkx as nx,math,datetime as dt
from shapely.ops import substring
from shapely.geometry import box
root=Path(__file__).resolve().parents[1]
city=json.loads((root/'data/city.json').read_text())
def enc(seq):return [round(x*10) for p in seq for x in p]
def pairs(seq):return list(zip(seq[::2],seq[1::2]))
limit=box(-5880,-7800,5500,4050)
def inside(p):return limit.contains(Point(p))
refs=collections.defaultdict(set)
for members,t in rels.values():
 if t.get('route')=='bus':
  for role,w in members:refs[w].add(t.get('ref'))
graph=nx.DiGraph()
details={};props=[];audit=collections.defaultdict(list)
allowed={i for i,k,*_ in city['lines'] if k in 'primary secondary tertiary residential unclassified busway service'.split()}
for i in sorted(allowed):
 ns,t=ways[i];k=t['highway']
 if t.get('access') in ('no','private') or t.get('motor_vehicle')=='no':continue
 on=t.get('oneway')=='yes' or t.get('junction')=='roundabout'
 if t.get('name'):audit[t['name']].append((i,t))
 details[i]=[t.get('lanes'),t.get('surface'),t.get('sidewalk'),t.get('maxspeed'),int(on)]
 for a,b in zip(ns,ns[1:]):
  if a not in nodes or b not in nodes or nodes[a]==nodes[b]:continue
  seg=LineString([nodes[a],nodes[b]]).intersection(limit)
  if seg.length<.05:continue
  x,y=seg.coords
  if pts.get(a,{}).get('highway')=='crossing' and pts[a].get('crossing')!='unmarked':
   props.append(['crossing',*x,math.atan2(y[1]-x[1],y[0]-x[0])])
  cost=dict(primary=.74,secondary=.9,tertiary=1,residential=1.6,unclassified=1.5,busway=1,service=4)[k]
  for u,v in [(x,y)]+([] if on else [(y,x)]):
   graph.add_edge(u,v,d=seg.length,k=k,ref=refs[i],w=cost*seg.length,id=i)
for i,t in pts.items():
 tag=t.get('amenity') if t.get('amenity') in ['bench','post_box','shelter'] else t.get('highway')
 if tag in ['bench','post_box','shelter','bus_stop','street_lamp'] and inside(nodes[i]):props.append([tag,*nodes[i],0])
def main(g):return g.subgraph(max(nx.strongly_connected_components(g),key=len)).copy()
G=main(graph)
C=main(nx.subgraph_view(G,filter_edge=lambda u,v:G[u][v]['k'] not in ('service','busway')))
def gates(g):return [p for p in g if not inside(p)]
print(len(G),len(C),len(gates(G)),len(gates(C)),flush=True)
paths=[];lookup={}
def save(seq):
 v=tuple(enc(seq))
 if v not in lookup:lookup[v]=len(paths);paths.append(v)
 return lookup[v]
drives=[]
for a in gates(C):
 rr=nx.single_source_dijkstra_path(C,a,weight='w')
 for b in gates(C):
  if a==b:continue
  p=rr[b];edges=[C[x][y]for x,y in zip(p,p[1:])]
  dist=sum(e['d'] for e in edges)
  if dist<4000:continue
  k=sum(e['d']*dict(primary=10,secondary=4,tertiary=1.3).get(e['k'],.25)for e in edges)/dist
  # Exposure by road class. Two historical reference counts calibrate the split.
  ids={e['id']for e in edges}
  mask=int(1168439645 in ids)+2*int(ways[edges[0]['id']][1].get('highway')=='primary' and ways[edges[-1]['id']][1].get('highway')=='primary')
  drives.append([save(LineString(p).simplify(.32).coords),round(k**2.5,2),mask])
print('cars',len(drives),Counter(x[2]for x in drives),flush=True)
for routegroup,target in [(1,3151),(2,8900),(0,6000),(3,18)]:
 group=[d for d in drives if d[2]==routegroup]
 total=sum(d[1] for d in group)
 for d in group:d[1]=round(d[1]*target/total,3)
rail=[LineString([(x/10,y/10) for x,y in pairs(track)])for track in city['tracks']]
def nearest(s,line):
 p=stops[s][1:3]
 def weight(v):
  e=list(G[v].values())
  return math.dist(v,p)+min(0 if line in f['ref'] or f['k']=='busway' else 24 if f['k'] in ('primary','secondary','tertiary') else 55 for f in e)
 return min(G,key=weight)
from functools import lru_cache
nearest=lru_cache(None)(nearest)
@lru_cache(None)
def route(line,a,b):
 def cost(x,y,f):return f['d']*(1 if line in f['ref'] or f['k']=='busway' else max(2,3*f['w']/f['d']))
 return nx.shortest_path(G,a,b,weight=cost)
def secs(x):
 a,b,c=map(int,x.split(':'));return a*3600+b*60+c
nums={k:v for v,k in re.findall(r': [^/]+/(\S+) = (\d+)',src.read('api.txt').decode('utf-8-sig'))}
services=[];used=set()
@lru_cache(None)
def legset(line,ids,before,after,train):
 points=[stops[s][1:3]for s in ids]
 if train:
  north=stops[after or ids[-1]][2]<stops[before or ids[0]][2]
  tr=rail[int(north)]
  marks=[tr.project(Point(p))for p in points]
  if not north:tr=LineString(list(tr.coords)[::-1]);marks=[tr.length-m for m in marks]
  spans=[0,*marks,tr.length]
  return [list(substring(tr,x,y).coords)for x,y in zip(spans,spans[1:])]
 pp=[nearest(s,line)for s in ids]
 def gate(v,s):
  aim=stops[s][1:3] if s else v
  return min(gates(G),key=lambda p:math.dist(p,aim)+.22*math.dist(v,p))
 full=[gate(pp[0],before),*pp,gate(pp[-1],after)]
 return [route(line,a,b) for a,b in zip(full,full[1:])]
for key,v in good.items():
 line,dest,service,carrier,mode,route_type=trips[key]
 train=mode=='rail'
 if not any(stops[s][0].startswith(('Letovice','Zboněk')) for s,*_ in v):continue
 within=[i for i,(s,*_)in enumerate(v)if inside(stops[s][1:3])]
 if not within:continue
 # A trip may leave and reenter the cut at its northern edge.
 i=j=next((k for k in within if stops[v[k][0]][0].startswith(('Letovice','Zboněk'))),within[0])
 while i-1 in within:i-=1
 while j+1 in within:j+=1
 ids=tuple(s for s,*_ in v[i:j+1])
 before=v[i-1][0]if i else None
 after=v[j+1][0]if j+1<len(v)else None
 legs=legset(line,ids,before,after,train)
 seq=[legs[0][0]];marks=[];d=0
 for n,leg in enumerate(legs):
  for p in leg[1:]:
   if enc([p])!=enc([seq[-1]]):d+=math.dist(*[tuple(z/10 for z in enc([x]))for x in [seq[-1],p]]);seq.append(p)
  if n<len(ids):
   s,a,b=v[i+n];used.add(s);marks.append([s,secs(a),secs(b),round(d,2)])
 def offset(k,delta,length):
  if k<0 or k>=len(v):return round(length/(16 if train else 10))+90
  s,a,b=v[k]
  gap=abs(delta-secs(b if k<i else a))
  return max(1,round(gap*length/max(1,length+math.dist(stops[s][1:3],seq[0 if k<i else -1]))))
 start=marks[0][1]-offset(i-1,marks[0][1],marks[0][3])
 end=marks[-1][2]+offset(j+1,marks[-1][2],d-marks[-1][3])
 services.append([line,nums.get(key,''),dest,service,save(seq),start,end,marks,int(not before),int(not after),carrier,dict(mode=mode,routeType=route_type)])
days={};date=lambda s:dt.datetime.strptime(s,'%Y%m%d').date()
cal=list(rows('calendar'));start=min(date(r['start_date'])for r in cal);end=max(date(r['end_date'])for r in cal)
for r in cal:
 if r['service_id'] not in {s[3]for s in services}:continue
 days[r['service_id']]=[int(r[d.strftime('%A').lower()]) if date(r['start_date'])<=d<=date(r['end_date'])else 0 for d in (start+dt.timedelta(days=i)for i in range((end-start).days+1))]
for r in rows('calendar_dates'):
 s=r['service_id'];i=(date(r['date'])-start).days
 if s in days and 0<=i<len(days[s]):days[s][i]=int(r['exception_type']=='1')
print(start,end,len(services),Counter(x[0]for x in services),len(paths),len(props))
assert all(x[3] in days for x in services)
blob=dict(start=str(start),end=str(end),days={k:''.join(map(str,v))for k,v in days.items()},services=services,paths=paths,drives=drives,stops={k:stops[k][0]for k in sorted(used)})
(root/'data/traffic.json').write_text(json.dumps(blob,ensure_ascii=False,separators=(',',':')))
city.update(props=props,details=details)
(root/'data/city.json').write_text(json.dumps(city,ensure_ascii=False,separators=(',',':')))
out=['# Kontrola pojmenovaných komunikací','Automatický výpis z OSM. Pomlčka značí chybějící údaj.','', '| Ulice | Úseky | Povrch | Omezení km/h | Jednosměrné úseky |','|---|---:|---|---|---:|']
for name,rows in sorted(audit.items()):
 tags=lambda key:', '.join(sorted({t[key]for i,t in rows if key in t}))or '–'
 out.append(f"| {name} | {len(rows)} | {tags('surface')} | {tags('maxspeed')} | {sum(details[i][4]for i,t in rows)} |")
(root/'ULICE.md').write_text('\n'.join(out)+'\n')
