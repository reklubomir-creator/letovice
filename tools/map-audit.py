"""Offline geometry review. Run on a built map with Python + Shapely 2.
Findings are candidates, never automatic demolition or proof of a physical clash.
"""
import json,subprocess,sys
from pathlib import Path
from collections import Counter
from shapely import STRtree,LineString,Polygon
root=Path(__file__).resolve().parents[1]
src="""
import {readFileSync as read} from 'node:fs'
import {prepareCity,transportDetails} from './src/topology.js'
const json=n=>JSON.parse(read('data/'+n+'.json'))
const attrs=JSON.parse(read('dist/data/building-attributes.json'))
const d=prepareCity(json('city'),json('square'),attrs.transport?.levels)
const {crossings}=transportDetails(d.lines,d.props,d.buildings,d.zones)
console.log(JSON.stringify({crossings,lines:d.lines.filter(l=>!l.hidden).map(({id,k,pts,bridge,w})=>({id,k,pts,bridge,w})),buildings:d.buildings.map(({id,rings})=>({id,rings}))}))
"""
def audit():
 d=json.loads(subprocess.check_output(['node','--input-type=module','-e',src],cwd=root))
 f=root/'data/osm-attributes.json'
 raw=json.loads(f.read_text()) if f.exists() else {}
 ways=raw.get('objects',{}).get('way',{})
 lines=[a for a in d['lines'] if len(a['pts'])>=2]
 tracks=[LineString(a['pts']) for a in lines]
 spatial=STRtree(tracks)
 water={'river','canal','stream','ditch','drain'}
 paths={'path','footway','steps','cycleway','pedestrian','bridleway'}
 ignored={'wall','fence','hedge','platform','power','barrier'}
 def tags(x):return ways.get(str(x['id']),{}).get('tags',{})
 def attrs(x):return {k:v for k,v in tags(x).items() if k in ['bridge','tunnel','layer','covered','ford','waterway','railing']}
 def category(x):return 'rail' if x['k']=='rail' else 'water' if x['k'] in water else 'walk' if x['k'] in paths else 'other' if x['k'] in ignored else 'road'
 bridges=[];cross=[];clashes=[];edges=[]
 max_half_width=max((l["w"] or 0)/2 for l in lines)
 for i,(l,g) in enumerate(zip(lines,tracks)):
  if l['bridge']:bridges.append([l['id'],l['k'],round(g.length,1),attrs(l)])
  if category(l) not in {'rail','water'}:continue
  for j in spatial.query(g,predicate='intersects'):
   h=lines[j]
   if category(h) in ('rail','other') or (category(l)=='water' and category(h)=='water'):continue
   p=g.intersection(tracks[j]).centroid
   sep=bool(l['bridge'] or h['bridge'] or any(tags(o).get('tunnel','no')!='no' for o in (l,h)) or tags(l).get('layer','0')!=tags(h).get('layer','0'))
   cross.append([l['id'],h['id'],category(l),category(h),round(p.x,2),round(p.y,2),sep,attrs(l),attrs(h)])
 for b in d['buildings']:
  shape=Polygon(b['rings'][0],b['rings'][1:]).buffer(0)
  for j in spatial.query(shape.buffer(max_half_width),predicate='intersects'):
   l=lines[j]
   if category(l) in ('other','water'):continue
   n=shape.intersection(tracks[j]).length
   # Widths in the renderer are nominal. Record edge overlaps for review.
   if n<=.1 and not l['bridge']:
    overlap=(l['w'] or 0)/2-shape.distance(tracks[j])
    if overlap>.25:edges.append([b['id'],l['id'],l['k'],round(overlap,2)])
   if n>.1:clashes.append([b['id'],l['id'],l['k'],round(n,2),attrs(l)])
 culverts=[int(id) for id,w in ways.items() if w['tags'].get('tunnel')=='culvert']
 return dict(dataset=raw.get('timestamp'),buildings=len(d['buildings']),lines=len(lines),bridges=bridges,intersections=cross,crossings=d['crossings'],culverts=culverts,candidates=clashes,widthCandidates=sorted(edges,key=lambda v:-v[-1]))
if __name__=='__main__':
 a=audit()
 print({k:len(v) if type(v)==list else v for k,v in a.items()})
 print(Counter(c[2] for c in a['candidates']))
 if len(sys.argv)>1:Path(sys.argv[1]).write_text(json.dumps(a,ensure_ascii=False,indent=1))
