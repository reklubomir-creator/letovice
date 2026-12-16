"""Non-destructive OSM attribute import for the Letovice map (ODbL).
Reads local OSM XML only; never edits the existing city/search/traffic geometry.
Coordinates are WGS84; OSM object namespaces and full relation member roles survive.
"""
import argparse
import collections
import glob
import json
import os
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
# Same extent as prepare.py, converted from local metres to WGS84.
BBOX = (16.574317-5880/72360,49.546680-4050/111230,
        16.574317+5500/72360,49.546680+7800/111230)
EXACT = set("""
name ref building building:part building:levels building:min_level height min_height
roof:shape roof:height roof:levels roof:angle roof:direction roof:orientation roof:material roof:colour
building:material building:colour entrance door level indoor wheelchair
highway width maxwidth lanes oneway maxspeed surface smoothness junction bridge tunnel layer covered
access vehicle motor_vehicle motorcar bicycle foot horse service sidewalk cycleway lit crossing
railway usage electrified voltage frequency gauge tracks passenger construction proposed
parking parking:lane parking:condition capacity fee charge orientation direction
amenity shop office tourism leisure healthcare craft historic public_transport
opening_hours website contact:website brand operator cuisine takeaway drive_through
barrier man_made power natural water waterway intermittent seasonal
type restriction except route network route_master
addr:street addr:housenumber addr:place
""".split())
PREFIXES = ("lanes:", "turn:lanes", "change:lanes", "oneway:", "maxspeed:",
            "access:", "vehicle:", "motor_vehicle:", "motorcar:", "bicycle:", "foot:",
            "sidewalk:", "cycleway:", "crossing:", "railway:signal:", "railway:switch",
            "parking:", "restriction:", "construction:", "proposed:", "roof:",
            "building:levels:", "entrance:", "door:", "power:", "waterway:")

def tags_of(tags):
    # No account metadata, free-text notes, phone numbers, emails or personal contact fields.
    result = {k:v for k,v in tags.items()
              if (k in EXACT or k.startswith(PREFIXES)) and len(v) <= 1024}
    if not any(k in tags for k in ("shop","amenity","office","tourism","craft","healthcare","leisure")):
        result.pop("website",None)
        result.pop("contact:website",None)
    return dict(sorted(result.items()))

def categories(t):
    out=[]
    if "building" in t or "building:part" in t or "roof:shape" in t: out.append("buildings")
    if "entrance" in t or "door" in t: out.append("entrances")
    if "highway" in t or t.get("type") == "restriction": out.append("roads")
    if "railway" in t or t.get("route") in ("train","railway"): out.append("rail")
    if t.get("amenity") in ("parking","parking_space","parking_entrance") or any(k.startswith("parking:") for k in t): out.append("parking")
    if t.get("highway") in ("footway","path","pedestrian","steps","cycleway","bridleway","living_street","crossing") or t.get("tunnel") == "building_passage" or "indoor" in t: out.append("pedestrian")
    if any(k in t for k in ("shop","office","craft","healthcare","tourism")) or ("amenity" in t and t["amenity"] not in ("bench","waste_basket","bicycle_parking","parking","parking_space","parking_entrance","shelter")): out.append("places")
    if t.get("amenity") in ("bench","waste_basket","waste_disposal","bicycle_parking","shelter","post_box","drinking_water") or t.get("emergency")=="fire_hydrant" or t.get("highway")=="street_lamp" or "barrier" in t: out.append("furniture")
    if "power" in t: out.append("energy")
    if t.get("tourism")=="information" or t.get("route") in ("hiking","foot","bicycle","mtb"): out.append("tourism")
    if "waterway" in t or "water" in t or t.get("natural")=="water" or t.get("tunnel")=="culvert": out.append("water")
    if "construction" in t or "proposed" in t or any(t.get(k) in ("construction","proposed") for k in ("building","highway","railway","landuse")): out.append("construction")
    return out

# Additional exact keys, including hydrants, signposts, and planned land use.
EXACT.update("emergency fire_hydrant:type fire_hydrant:diameter information guidepost landuse".split())

def read_xml(paths):
    objects={"node":{},"way":{},"relation":{}}
    versions={}
    for path in paths:
        root=None
        for event,e in ET.iterparse(path,events=("start","end")):
            if root is None:
                root=e
            if event!="end" or e.tag not in objects:
                continue
            if e.get("id") is not None:
                typ=e.tag
                key=int(e.get("id"))
                version=int(e.get("version","0"))
                ident=(typ,key)
                if version>=versions.get(ident,-1):
                    t=tags_of({x.get("k"):x.get("v") for x in e.findall("tag")
                               if x.get("k") and x.get("v") is not None})
                    if e.get("visible")=="false":
                        objects[typ].pop(key,None)
                    elif typ=="node":
                        objects[typ][key]={"tags":t,"coord":[float(e.get("lon")),float(e.get("lat"))]}
                    elif typ=="way":
                        objects[typ][key]={"tags":t,"nodes":[int(x.get("ref")) for x in e.findall("nd")]}
                    else:
                        objects[typ][key]={"tags":t,"members":[[x.get("type"),int(x.get("ref")),x.get("role","")] for x in e.findall("member")]}
                    versions[ident]=version
            root.remove(e)
    return objects

def import_attributes(paths,bbox=BBOX):
    objs=read_xml(paths)
    west,south,east,north=bbox
    def inside(p):
        return west<=p[0]<=east and south<=p[1]<=north
    local_nodes={i for i,n in objs["node"].items() if inside(n["coord"])}
    def local_way(w):
        p=[objs["node"][i]["coord"] for i in w["nodes"] if i in objs["node"]]
        return bool(p) and min(v[0] for v in p)<=east and max(v[0] for v in p)>=west and min(v[1] for v in p)<=north and max(v[1] for v in p)>=south
    local_ways={i for i,w in objs["way"].items() if local_way(w)}
    local={"node":local_nodes,"way":local_ways,"relation":set()}
    # Include nested relations when a member is in the map extent.
    changed=True
    while changed:
        before=len(local["relation"])
        for i,r in objs["relation"].items():
            if any(j in local.get(typ,()) for typ,j,_ in r["members"]):
                local["relation"].add(i)
        changed=len(local["relation"])!=before
    selected={typ:{i for i in ids if categories(objs[typ][i]["tags"])} for typ,ids in local.items()}
    # Keep referenced local members even if they have no tags of their own.
    # Preserve references outside the extract without inventing their geometry.
    pending=list(selected["relation"])
    while pending:
        for typ,i,_ in objs["relation"][pending.pop()]["members"]:
            if typ not in local or i not in local[typ] or i in selected[typ]:
                continue
            selected[typ].add(i)
            if typ=="relation":pending.append(i)
    for i in selected["way"]:
        selected["node"].update(j for j in objs["way"][i]["nodes"] if j in objs["node"])
    counts=collections.Counter()
    records={}
    for typ,ids in selected.items():
        records[typ]={}
        for i in sorted(ids):
            obj=objs[typ][i]
            cats=categories(obj["tags"])
            counts.update(cats)
            records[typ][str(i)]={**obj,"categories":cats}
    return {"schema":1,"source":"OpenStreetMap","license":"ODbL-1.0",
            "bbox":list(bbox),"counts":dict(sorted(counts.items())),"objects":records}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inputs",nargs="*",help="Local OSM XML files (default raw/osm-*.osm)")
    parser.add_argument("--output",type=Path,default=ROOT/"data/osm-attributes.json")
    args=parser.parse_args()
    paths=args.inputs or sorted(glob.glob(str(ROOT/"raw/osm-*.osm")))
    if not paths:
        parser.error("No local OSM extracts. Existing output left unchanged.")
    data=import_attributes(paths)
    if not any(data["counts"].values()):
        parser.error("No matching mapped features. Existing output left unchanged.")
    args.output.parent.mkdir(parents=True,exist_ok=True)
    tmp=args.output.with_suffix(args.output.suffix+".tmp")
    tmp.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
    os.replace(tmp,args.output)
    print(json.dumps(data["counts"],ensure_ascii=False))

if __name__=="__main__":
    main()
