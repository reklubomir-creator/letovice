"""Nezávislá kontrola výřezu proti původnímu XML OSM před sestavením webu.
Spuštění z kořene projektu po importu. Cestu k XML lze předat jako argument.
"""
from pathlib import Path
import math, json, sys
from xml.etree import ElementTree as ET

folder = Path(sys.argv[1]) if len(sys.argv)>1 else Path('raw')
osm_files=list(folder.glob('osm-*.osm'))
if not osm_files: raise SystemExit('Chybí zdrojové XML po importu.')
city = json.loads(Path('data/city.json').read_text())
points,ways={},{}
for f in osm_files:
    for event,e in ET.iterparse(f):
        if e.tag=='node':
            points[int(e.get('id'))]=((float(e.get('lon'))-16.574317)*72360,(49.546680-float(e.get('lat')))*111230)
            e.clear()
        if e.tag=='way':
            ways[int(e.get('id'))]=[int(n.get('ref')) for n in e.findall('nd')]
            e.clear()
def xy(a):
    return [(x/10,y/10) for x,y in zip(a[::2],a[1::2])]
def path(i):
    return [points[j] for j in ways[i]]
def deviation(p,a,b):
    x,y=p
    u,v=a
    dx,dy=b[0]-u,b[1]-v
    k=min(1,max(0,((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy or 1)))
    return math.hypot(x-u-dx*k,y-v-dy*k)
def error(v,l):
    return max(min(deviation(p,a,b) for a,b in zip(l,l[1:])) for p in v)
for id,name in [(113989407,'Radnice'),(282549739,'Zámek'),(283440785,'Sv. Prokop'),(113989518,'Klášter'),(273611448,'Nádraží'),(55935891,'ZŠ'),(113989492,'Střední škola')]:
    a=xy(next(b[3][0] for b in city['buildings'] if b[0]==id))
    e=max(error(a,path(id)),error(path(id),a+[a[0]]))
    print(name,id,'%.2f m'%e)
    assert e<.7
for label,keep in [('Přemostěné úseky',lambda k,n,b:b),('Ulice náměstí',lambda k,n,b:n=='Masarykovo náměstí'),('Koleje',lambda k,n,b:k=='rail'),('Řeky',lambda k,n,b:k=='river')]:
    lines=[(i,xy(c)) for i,k,n,b,c in city['lines'] if keep(k,n,b)]
    e=max(error(a,path(i)) for i,a in lines)
    print(label,len(lines),'%.2f m'%e)
    assert e<.3
