#!/usr/bin/env bash
# Refresh only the supplemental layer. Existing geometry is never touched.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
base=https://download.geofabrik.de/europe/czech-republic
bbox=16.49305,49.51027,16.65033,49.61680
regions=(jihomoravsky pardubicky vysocina)
# A single weekly refresh of small regional extracts, rather than public API queries.
for region in "${regions[@]}"; do
  url="$base/$region-latest.osm.pbf"
  echo "OSM source: $url"
  curl --fail --location --silent --show-error --max-time 150 --retry 1 --retry-delay 5 \
    --user-agent 'VanocniLetovice/1.7.94 (https://letovice.lubarek.cz)' -o "$tmp/$region.pbf" "$url"
  osmium fileinfo -g header.option.osmosis_replication_timestamp "$tmp/$region.pbf" >> "$tmp/timestamps"
  osmium extract --bbox "$bbox" --strategy complete_ways "$tmp/$region.pbf" -o "$tmp/$region.osm"
done
python3 tools/osm_attributes.py "$tmp/"*.osm --output "$tmp/attributes.json"
python3 - "$tmp/attributes.json" "$tmp/timestamps" <<'PY'
import json,sys,datetime
from pathlib import Path
src=Path(sys.argv[1])
data=json.loads(src.read_text())
if data['counts'].get('buildings',0)<1000 or data['counts'].get('roads',0)<100:
    raise SystemExit('Incomplete regional extract; preserving previous data')
timestamps=Path(sys.argv[2]).read_text().splitlines()
valid=[x for x in timestamps if x.strip()]
data.update(provider='Geofabrik – Jihomoravský, Pardubický a Kraj Vysočina',
            timestamp=min(valid) if len(valid)==3 else None,
            checkedAt=datetime.datetime.now(datetime.timezone.utc).isoformat())
src.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
print('OSM regional extract:', data['counts'], 'timestamp:',data['timestamp'])
PY
# Atomic replacement only after complete validation.
node tools/validate-extract.mjs "$tmp/attributes.json" data/osm-attributes.json
cp "$tmp/attributes.json" data/osm-attributes.json.tmp
mv data/osm-attributes.json.tmp data/osm-attributes.json
