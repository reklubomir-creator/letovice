"""OSM geographic cut. Geometry is in tenths of a metre from the local origin.
Outer ring counterclockwise in local numeric coordinates, inner rings clockwise.
No OSM account metadata or personal contact fields are retained."""
from osm_input import *
from pathlib import Path
import shapely as S
from shapely.ops import polygonize, linemerge
from shapely.geometry.polygon import orient
from py_straight_skeleton import compute_skeleton
import json
from itertools import chain
def obj(x):return json.dumps(x,ensure_ascii=False,separators=(',',':'))
def save(file,x):Path('data/'+file+'.json').write_text(obj(x))
def enc(c):return [round(float(z)*10) for xy in c for z in xy]
def ring(g):return [enc(r.coords[:-1]) for r in [g.exterior,*g.interiors]]
def polygon_parts(g):
 if isinstance(g,Polygon) and not g.is_empty:yield g
 elif hasattr(g,'geoms'):
  for part in g.geoms:yield from polygon_parts(part)
def line_parts(g):
 if isinstance(g,LineString) and not g.is_empty:yield g
 elif hasattr(g,'geoms'):
  for part in g.geoms:yield from line_parts(part)
def line(i):return LineString([nodes[j] for j in ways[i][0]])
def merge(n):
 outer=list(polygonize([line(k) for role,k in n if k in ways and role!='inner']))
 inner=list(polygonize([line(k) for role,k in n if k in ways and role=='inner']))
 return S.union_all(outer).difference(S.union_all(inner)).buffer(0)
admin=merge(rels[441762][0])
assert 48000000<admin.area<60000000 and admin.contains(Point(0,0)),admin.area
print('Obec km²',admin.area/1e6)
S.prepare(admin)
clip=S.box(-5880,-7800,5500,4050)
def roof(g):
 # The angle bisectors give the real ridges of the simplified footprint.
 try:
  s=compute_skeleton(list(g.exterior.coords)[:-1],[list(r.coords)[:-1] for r in g.interiors])
  v=[(u.position.x,u.position.y,u.time) for u in s.nodes]
  if max(h for x,y,h in v)>60 or min(h for x,y,h in v)<0: return []
  faces=[f[:-1] for f in s.get_faces()]
  a=sum(Polygon([v[i][:2] for i in f]).area for f in faces)
  if abs(a-g.area)>.03*g.area:return []
  return [enc(v),faces]
 except (ValueError,RuntimeError,IndexError,KeyError,AssertionError,ZeroDivisionError,TypeError):return []
buildings=[];zones=[];lines=[];trees=[];addresses=[];villages=[];rails=[];routes=[];river=[];bridges=[];streets=set()
def house(i,t,g):
 if g.area<3 or not clip.intersects(g.centroid):return
 g=orient(g.simplify(.28 if g.area<300 else .48),1)
 typ=t.get('building','yes')
 h=t.get('building:levels','0')
 levels=int(float(h)) if h.replace('.','',1).isnumeric() else 0
 if typ in ['roof','no']:return
 flat=typ in ['industrial','warehouse','garage','shed'] or levels>=4 or g.area>1250 or i in [113989492,55935891,1193193125,282549745]
 if i in (282549739,113989518,113989407,282983784,282549737,113988539):flat=False
 r=[] if flat else roof(g)
 buildings.append([i,typ,levels,ring(g),r])
def zone(i,t,g):
 use=t.get('landuse','');natural=t.get('natural');leisure=t.get('leisure');amenity=t.get('amenity')
 if i==69728063:return
 if natural=='water' or t.get('waterway')=='riverbank':kind='water'
 elif natural=='wood' or use=='forest':kind='wood'
 elif leisure in ('park','garden','pitch','swimming_pool','track'):kind= 'football' if t.get('sport')=='soccer' else 'tennis' if t.get('sport')=='tennis' else leisure
 elif amenity in ('parking','bus_station','school','hospital'):kind=amenity
 elif use in ('meadow','grass','cemetery','orchard','allotments','industrial','residential','farmland'):kind=use
 elif natural in ('scrub','grassland'):kind='scrub'
 elif t.get('highway') in ('pedestrian','service') and t.get('area')=='yes':kind='parking'
 else:return
 g=g.intersection(clip)
 for p in polygon_parts(g):
  if p.area>5:zones.append([i,kind,ring(p.simplify(.45))])
def address(t,point):
 if 'addr:housenumber' not in t:return
 if not admin.covers(Point(point)):return
 addresses.append([t.get('addr:street',''),t['addr:housenumber'],t.get('addr:place','Letovice'),*enc([point])])
skip=set()
for i,(n,t) in rels.items():
 if t.get('type')!='multipolygon' or any(j not in ways for f,j in n):continue
 if 'building' not in t and not any(k in t for k in ('natural','landuse','leisure','amenity','waterway')):continue
 g=merge(n)
 if g.is_empty: continue
 j=next((k for role,k in n if role=='outer'),-i)
 for p in polygon_parts(g):
  if 'building' in t:house(j,t,p)
  else:zone(j,t,p)
 skip.update(k for role,k in n if role!='inner')
for i,(n,t) in ways.items():
 if i in skip or len(n)<2 or i in [360974610,636800033]:continue
 if n[0]==n[-1] and len(n)>3:
  g=geom(i)
  if not g.is_valid:g=g.buffer(0)
  for p in polygon_parts(g):
   if 'building' in t:house(i,t,p)
   else:zone(i,t,p)
   address(t,p.representative_point().coords[0])
 h=t.get('highway','');way=t.get('waterway','');name=t.get('name','')
 if t.get('area')=='yes':continue
 if t.get('railway')=='rail':k='rail'
 elif t.get('railway')=='platform':k='platform'
 elif way in ('river','stream','canal','weir','dam'):k=way
 elif h and h not in ('proposed','construction','raceway'):
  k=h
 elif t.get('barrier') in ('wall','retaining_wall','city_wall'):k='wall'
 elif t.get('natural')=='tree_row':k='row'
 else:continue
 if t.get('tunnel') in ('yes','culvert','building_passage') and k!='rail':continue
 if k=='rail' and t.get('usage')=='main' and not t.get('service'):rails.append(line(i))
 if h and name:streets.add(name)
 isbridge=int(t.get('bridge','no')!='no')
 for l in line_parts(line(i).intersection(clip)):
  l=l.simplify(.15)
  if l.length>.3:lines.append([i,k,name,isbridge,enc(l.coords)])
for i,t in pts.items():
 address(t,nodes[i])
 if t.get('natural')=='tree' and clip.covers(Point(nodes[i])):trees+=enc([nodes[i]])
 if t.get('place') in ('town','village','suburb','hamlet','quarter','neighbourhood') and admin.covers(Point(nodes[i])):villages.append([t['name'],*enc([nodes[i]])])
tracks=sorted([l for l in line_parts(linemerge(rails).intersection(clip)) if l.length>1200],key=lambda l:-l.length)
print('koleje',[(int(l.length),[int(x) for x in l.bounds]) for l in tracks])
print('domy',len(buildings),'valby',sum(1 for b in buildings if b[-1]),'adresy',len(addresses),'zóny',len(zones),'linie',len(lines),'mosty',sum(l[3] for l in lines))
print('části',villages)
print(Counter(a[2] for a in addresses))
print('vrcholy',[(b[0],len(b[-1])) for b in buildings if b[0] in (282549739,113989518,113989407,282983784,282549737,283440785,113988539)])
save('city',dict(buildings=buildings,zones=zones,lines=lines,tracks=[enc(l.coords) for l in tracks],trees=trees))
save('search',dict(addresses=sorted(addresses),villages=villages))
