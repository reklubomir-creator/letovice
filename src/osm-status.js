// OSM is a map-data source, not a live GPS feed.
export function osmStatus(buildings,rail){
 const b=buildings?.source==='local'||buildings?.source==='overpass'
 const r=rail?.source==='osm'||rail?.source==='local'
 const cache=rail?.source==='cache'
 const stale=[buildings,rail].some(x=>x?.datasetTime&&Date.now()-Date.parse(x.datasetTime)>14*86400000)
 if(b&&r&&!stale)return {state:'yes',label:'Rozšířené zdroje dostupné'}
 if(b||r||cache)return {state:'partial',label:'Částečná dostupnost rozšířených zdrojů'}
 if(!rail||rail.source==='loading')return {state:'partial',label:'Ověřování rozšířených zdrojů'}
 return {state:'no',label:'Rozšířené zdroje nedostupné; základní mapa funguje'}
}
