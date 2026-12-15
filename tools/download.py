"""Jednorázová aktualizace výřezu. Velké importy dělejte z regionální kopie.
Při běžném sestavení ani používání webu se tento kód nespouští."""
from pathlib import Path
import requests,time
Path('raw').mkdir(exist_ok=True)
def get(box):
 s=','.join(str(round(x,6)) for x in box);dst=Path('raw/osm-'+s+'.osm')
 if dst.is_file():return
 url='https://api.openstreetmap.org/api/0.6/map?bbox='+s
 for attempt in range(3):
  r=requests.get(url,timeout=110,headers={'User-Agent':'VanocniLetovice/0.2 (letovice.lubarek.cz)'})
  print(s,r.status_code,len(r.content),r.content[:50],flush=True)
  time.sleep(2.5)
  if r.ok and b'</osm>' in r.content: dst.write_bytes(r.content);return
  if r.status_code==400 or r.status_code==413 or r.status_code==502:break
  if r.status_code==429: raise SystemExit('Pozastaveno')
 if box[2]-box[0]<0.013:raise ValueError(s)
 a,b,c,d=box
 if (c-a)>(d-b)*1.5: get((a,b,(a+c)/2,d));get(((a+c)/2,b,c,d))
 else: get((a,b,c,(b+d)/2));get((a,(b+d)/2,c,d))
get((16.553,49.530,16.600,49.563))
get((16.505,49.530,16.553,49.563))
get((16.505,49.563,16.600,49.58))
get((16.505,49.517,16.600,49.53))
get((16.600,49.51,16.651,49.58))
get((16.493,49.58,16.573,49.617))
get((16.573,49.58,16.651,49.617))
get((16.493,49.51,16.60,49.517))
get((16.493,49.517,16.505,49.58))
l,t=-603000,-1113000
u='https://ags.cuzk.gov.cz/arcgis2/rest/services/dmr5g/ImageServer/exportImage'
p=dict(bbox=','.join(str(x) for x in [l,t-13500,l+13500,t]),bboxSR='5514',imageSR='5514',size='2700,2700',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',renderingRule='{"rasterFunction":"None"}',f='image')
r=requests.get(u,params=p,timeout=140);r.raise_for_status();open('raw/terrain.tif','wb').write(r.content)
r=requests.get('https://api.openstreetmap.org/api/0.6/relation/441762/full',timeout=90);r.raise_for_status();Path('raw/admin.osm').write_bytes(r.content)
