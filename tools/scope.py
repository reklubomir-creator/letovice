"""Publish the entire municipality of Letovice (RUIAN municipality code 581917).
Original regional data remain intact for future edits and timetable chainage.
Uses the public CUZK boundary layer distributed by AOPK."""
import json, math, sys, time, urllib.parse, urllib.request
from pathlib import Path
from array import array
import shapely as S
from shapely.geometry import shape, Point, Polygon, LineString
from shapely.ops import transform
from shapely.prepared import prep

root=Path(sys.argv[1])
url='https://gis.nature.cz/arcgis/rest/services/Aplikace/SpravCleneni/MapServer/2/query'
municipality=581917
params=dict(where=f'KOD_LAU2={municipality}',outFields='KOD_KU,NAZEV_KU,KOD_LAU2',returnGeometry='true',outSR=4326,f='geojson')
def download():
 for attempt in range(3):
  try:
   req=urllib.request.Request(url+'?'+urllib.parse.urlencode(params),headers={'User-Agent':'VanocniLetovice/1.7 (public cadastral boundary)'})
   with urllib.request.urlopen(req,timeout=30) as res: result=json.load(res)
   features=result.get('features',[])
   codes={int(f['properties']['KOD_KU']) for f in features}
   groups={int(f['properties']['KOD_LAU2']) for f in features}
   if len(features)!=20 or len(codes)!=20 or 680711 not in codes or groups!={municipality}:
    raise ValueError('Incomplete municipality coverage: '+str(sorted(codes)))
   print('Municipality cadastral areas:',', '.join(sorted(f['properties']['NAZEV_KU'] for f in features)),flush=True)
   return S.union_all([shape(f['geometry']).buffer(0) for f in features])
  except Exception as e:
   print('Boundary request:',e,flush=True)
   if attempt==2:raise
   time.sleep(2)
def local(x,y,z=None):return ((x-16.574317)*72360,(49.546680-y)*111230)
boundary=transform(local,download()).buffer(0).simplify(.35,preserve_topology=True)
assert 48_000_000<boundary.area<60_000_000 and boundary.covers(Point(0,0)),boundary.area
print('Letovice municipality 581917:',boundary.area/1e6,'km2',boundary.bounds,flush=True)
prepared=prep(boundary)
def in_scope(x,y):return prepared.covers(Point(x,y))
def parts(g,kind):
 if g.is_empty:return
 if g.geom_type==kind:yield g
 elif hasattr(g,'geoms'):
  for p in g.geoms:yield from parts(p,kind)
def dec(a):return [(x/10,y/10) for x,y in zip(a[::2],a[1::2])]
def enc(pts):return [round(z*10) for xy in pts for z in xy]
def rings(g):return [enc(r.coords[:-1]) for r in [g.exterior,*g.interiors]]
def polygon(r):return Polygon(dec(r[0]),[dec(x) for x in r[1:]]).buffer(0)
def load(n):return json.loads((root/n).read_text())
def save(n,x):(root/n).write_text(json.dumps(x,ensure_ascii=False,separators=(',',':')))
city=load('city.json')
# Preserve full roofs and building identifiers for buildings whose centre is inside.
city['buildings']=[b for b in city['buildings'] if prepared.covers(polygon(b[3]).representative_point())]
zones=[]
for i,k,r in city['zones']:
 g=polygon(r)
 if prepared.intersects(g):
  for p in parts(g.intersection(boundary),'Polygon'):
   if p.area>3:zones.append([i,k,rings(p)])
city['zones']=zones
lines=[];pavements={}
oldp=city.get('pavement') or {}
for idx,(i,k,name,bridge,a) in enumerate(city['lines']):
 pts=dec(a)
 if len(pts)<2:continue
 g=LineString(pts)
 if not prepared.intersects(g):continue
 for l in parts(g.intersection(boundary),'LineString'):
  if l.length<.4:continue
  # Preserve original orientation when clipping a line.
  cs=list(l.coords)
  if g.project(Point(cs[0]))>g.project(Point(cs[-1])):cs.reverse()
  if isinstance(oldp,list):pv=oldp[idx] if idx<len(oldp) else None
  else:pv=oldp.get(str(idx))
  if pv:
   clipped=[]
   for poly in pv:
    for piece in parts(polygon(poly).intersection(boundary),'Polygon'):
     if piece.area>.3:clipped.append(rings(piece))
   if clipped:pavements[str(len(lines))]=clipped
  lines.append([i,k,name,bridge,enc(cs)])
city['lines']=lines
city['pavement']=pavements
city['props']=[p for p in city.get('props',[]) if in_scope(p[1],p[2])]
city['trees']=enc((x,y) for x,y in dec(city['trees']) if in_scope(x,y))
city['scope']=[rings(p) for p in parts(boundary,'Polygon')]
save('city.json',city)
search=load('search.json')
search['addresses']=[a for a in search['addresses'] if in_scope(a[-2]/10,a[-1]/10)]
for k in ['villages','outside']:
 search[k]=[p for p in search.get(k,[]) if in_scope(p[1]/10,p[2]/10)]
save('search.json',search)
# Forest delta encoding, coordinates in metres (not tenths).
forest=array('h');forest.frombytes((root/'trees.bin').read_bytes())
if sys.byteorder!='little':forest.byteswap()
x=y=px=py=0;out=array('h')
for i in range(0,len(forest),2):
 x+=forest[i];y+=forest[i+1]
 if in_scope(x,y):
  out.extend((x-px,y-py));px,py=x,y
if sys.byteorder!='little':out.byteswap()
(root/'trees.bin').write_bytes(out.tobytes())
# Keep complete paths and marks for accurate positions, but drop services/drives
# whose path never enters the cadastral territory. Preserve route chainage.
traffic=load('traffic.json')
used=set()
for k,a in enumerate(traffic['paths']):
 pts=dec(a)
 if len(pts)>1 and prepared.intersects(LineString(pts)):used.add(k)
traffic['services']=[v for v in traffic['services'] if v[4] in used]
traffic['drives']=[v for v in traffic['drives'] if v[0] in used]
ids=sorted({v[4] for v in traffic['services']}|{v[0] for v in traffic['drives']})
remap={v:i for i,v in enumerate(ids)}
traffic['paths']=[traffic['paths'][i] for i in ids]
for v in traffic['services']:v[4]=remap[v[4]]
for v in traffic['drives']:v[0]=remap[v[0]]
save('traffic.json',traffic)
print('Published:',len(city['buildings']),'buildings,',len(lines),'lines,',len(search['addresses']),'addresses,',len(out)//2,'forest samples',flush=True)
