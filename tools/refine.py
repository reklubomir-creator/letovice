"""Odstranění překryvů zjednodušených půdorysů. Zdrojové ID zachováno."""
import json
from pathlib import Path
import shapely as S
from shapely.geometry.polygon import orient
from py_straight_skeleton import compute_skeleton
src=Path(__file__).resolve().parents[1]/'data/city.json'
city=json.loads(src.read_text())
def poly(r):
 coords=[list(zip(a[::2],a[1::2])) for a in r]
 return S.Polygon(coords[0],coords[1:]).buffer(0)
def roof(g):
 try:
  s=compute_skeleton(list(g.exterior.coords)[:-1],[list(r.coords)[:-1] for r in g.interiors])
  v=[(u.position.x,u.position.y,u.time) for u in s.nodes]
  faces=[f[:-1] for f in s.get_faces()]
  if any(len(f)<3 for f in faces) or any(t<0 or t>600 for x,y,t in v):return []
  if abs(sum(S.Polygon([v[i][:2]for i in f]).area for f in faces)-g.area)>.03*g.area:return []
  return [[round(n) for v0 in v for n in v0],faces]
 except (ValueError,RuntimeError,IndexError,KeyError,AssertionError,ZeroDivisionError,TypeError):return []
bs=city['buildings']
ps=[poly(b[3])for b in bs]
tree=S.STRtree(ps)
order=sorted(range(len(bs)),key=lambda i:(bs[i][0] not in {282549739,113989407,283440785,113989518,113988467,55935891,113989492,273611448},-ps[i].area))
done=set()
rebuilt=0
for i in order:
 g=ps[i];b=bs[i]
 hits=[ps[j]for j in tree.query(g) if j in done and ps[j].intersection(g).area>.005]
 if hits:
  clipped=g.difference(S.union_all(hits))
  if clipped.area<g.area*.1 or clipped.area<50:continue
  if clipped.geom_type!='Polygon':clipped=max((q for q in clipped.geoms if q.geom_type=='Polygon'),key=lambda a:a.area)
  g=orient(clipped.simplify(.0001),1)
  if not g.is_valid:raise ValueError(b[0])
  b[3]=[[round(k,4)for pt in r.coords[:-1]for k in pt]for r in [g.exterior,*g.interiors]]
  if b[4]:b[4]=roof(g)
  rebuilt+=1
 ps[i]=g
 done.add(i)
city['buildings']=[b for i,b in enumerate(bs)if i in done]
print(len(bs),len(done),rebuilt,sum(bool(b[-1])for b in city['buildings']))
src.write_text(json.dumps(city,ensure_ascii=False,separators=(',',':')))
