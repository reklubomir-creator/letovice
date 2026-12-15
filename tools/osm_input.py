import re, glob, xml.etree.ElementTree as ET
import numpy as np
from shapely.geometry import LineString,Polygon,Point
from collections import Counter
def pos(lon,lat):return (round((float(lon)-16.574317)*72360,2),round((49.546680-float(lat))*111230,2))
nodes={};pts={};ways={};rels={}
for file in sorted(glob.glob('raw/osm-*.osm'))+['raw/admin.osm']:
 root=ET.parse(file).getroot()
 for e in root:
  if not e.get('id'):continue
  t={x.get('k'):x.get('v') for x in e.findall('tag')};i=int(e.get('id'))
  if e.tag=='node':
   nodes[i]=pos(e.get('lon'),e.get('lat'))
   if t:pts[i]=t
  if e.tag=='way':ways[i]=([int(x.get('ref')) for x in e.findall('nd')],t)
  if e.tag=='relation':rels[i]=([(x.get('role'),int(x.get('ref'))) for x in e.findall("member[@type='way']")],t)
def geom(i):
 n,t=ways[i];c=[nodes[x] for x in n];return Polygon(c) if n[0]==n[-1] and len(n)>3 else LineString(c)
