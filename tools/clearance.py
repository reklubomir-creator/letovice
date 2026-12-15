"""Constrain rendered road surfaces using actual footprints. Source axes are intact."""
from pathlib import Path
import json
import shapely as S
from osm_input import pts,nodes,ways
root=Path(__file__).resolve().parents[1]/'data'
def load(key):return json.loads((root/(key+'.json')).read_text())
def save(key,obj):(root/(key+'.json')).write_text(json.dumps(obj,separators=(',',':'),ensure_ascii=False))
def pairs(a):return [(x/10,y/10)for x,y in zip(a[::2],a[1::2])]
def enc(r):return [round(x*10,3)for p in r.coords[:-1]for x in p]
city=load('city');index=load('search')
clip=S.box(-5880,-7800,5500,4050)
names={n for n,*_ in index['villages']}
index['outside']=sorted([[t['name'],round(nodes[i][0]*10),round(nodes[i][1]*10)]for i,t in pts.items()if t.get('place')in ('town','village','suburb','hamlet','quarter','neighbourhood') and t.get('name') and t['name'] not in names and clip.covers(S.Point(nodes[i]))])
save('search',index)
ps=[S.Polygon(pairs(r[0]),[pairs(a)for a in r[1:]]).buffer(0) for i,k,l,r,_ in city['buildings']]
tree=S.STRtree(ps);out={};cuts=0;main=[]
width=dict(primary=8,secondary=7.6,tertiary=6.4,residential=5.2,unclassified=4.7,service=3.3,busway=3)
for idx,(i,k,name,b,r) in enumerate(city['lines']):
 if k=='rail' and ways[i][1].get('usage')=='main' and not ways[i][1].get('service'):main.append(i)
 if k not in width:continue
 axis=S.LineString(pairs(r))
 w={'3':9.6,'1':3.9}.get(city['details'].get(str(i),[None])[0],width[k])
 area=axis.buffer(w/2,quad_segs=5)
 near=tree.query(area.buffer(.8),predicate='intersects')
 if not len(near):continue
 cuts+=sum(ps[j].intersects(area)for j in near)
 mask=S.union_all([ps[j].buffer(.42,quad_segs=3)for j in near])
 clean=area.difference(mask)
 out[idx]=[]
 for g in S.get_parts(clean):
  if g.geom_type!='Polygon' or g.area<.03:continue
  rings=[enc(r)for r in [g.exterior,*g.interiors]]
  final=S.Polygon(pairs(rings[0]),[pairs(a)for a in rings[1:]]).buffer(0)
  assert all(not final.intersects(ps[j])for j in near)
  out[idx].append(rings)
city.update(pavement=out,mainRails=main);save('city',city)
print('polygons',len(out),'cuts',cuts,'outside',len(index['outside']),'rails',len(main))
