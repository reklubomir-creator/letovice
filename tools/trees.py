"""Rozložení ilustrativní zeleně podle ploch OSM. Nejde o zaměření stromů."""
import random,json
from PIL import Image,ImageDraw
import numpy as np
from pathlib import Path
src=json.loads(Path('data/city.json').read_text())
m=Image.new('L',(11500,12050));d=ImageDraw.Draw(m)
def points(a):return [(int(round(a[i]/10))+5900,int(round(a[i+1]/10))+7850) for i in range(0,len(a),2)]
for kinds,p in [(['residential'],1),(['meadow','grass','grassland'],2),(['wood','garden','scrub','park','allotments','orchard','cemetery'],3),(['water','swimming_pool','parking','bus_station','pitch','football','tennis','track','industrial','school'],0)]:
 for i,k,r in src['zones']:
  if k not in kinds:continue
  d.polygon(points(r[0]),p)
  for inner in r[1:]:d.polygon(points(inner),0)
for i,k,name,b,r in src['lines']:
 w=16 if k in ['river','primary','secondary','trunk'] else 10 if k in ['tertiary','residential','rail','dam'] else 6
 d.line(points(r),0,w,joint='curve')
for i,k,l,r,roof in src['buildings']:
 p=points(r[0]);d.polygon(p,0);d.line(p+[p[0]],0,6,joint='curve')
d.rectangle([5900-68,7850-26,5900+49,7850+24],0)
r=np.random.default_rng(202612)
y,x=np.mgrid[0:12040:9,0:11490:9]
x+=r.integers(0,8,size=x.shape);y+=r.integers(0,8,size=x.shape)
p=np.asarray(m)[y,x]
sel=(r.random(size=p.shape)<np.array([0,.24,.055,.8])[p])
a=np.stack((x[sel]-5900,y[sel]-7850),1).astype('<i2')
print('Stromy',len(a))
a[1:,:]=a[1:,:]-a[:-1,:]
Path('data/trees.bin').write_bytes(a.tobytes())
