// Run from the repository root with the deployed building-attributes.json.
import {readFileSync} from 'node:fs'
import {prepareCity,transportDetails,isRoad,segmentCross} from '../src/topology.js'
import {wgs} from '../src/geo.js'
import {axes} from '../src/bridge-axes.js'
import {spans} from '../src/bridge.js'
const read=file=>JSON.parse(readFileSync(file,'utf8'))
const levels=read(process.argv[2]||'dist/data/building-attributes.json').transport?.levels??{}
if(!Object.keys(levels).length)throw Error('Missing transport levels. Use the deployed building-attributes.json.')
const {lines,props,buildings,zones}=prepareCity(read('data/city.json'),read('data/square.json'),levels)
const {crossings}=transportDetails(lines,props,buildings,zones)
const rails=lines.filter(l=>l.k==='rail')
// The custom Česká viaduct is separate from the generated axes.
const centre=rails.filter(r=>spans.includes(r.id)).flatMap(r=>[r.pts[0],r.pts.at(-1)])
const mean=i=>centre.reduce((sum,p)=>sum+p[i],0)/centre.length
const groups=[...axes,{ids:spans,x:mean(0),y:mean(1),road:true}]
const byId=new Map(groups.flatMap(g=>g.ids.map(id=>[id,g])))
const others=[],unmatched=[]
const candidates=lines.filter(l=>isRoad(l)||['river','stream','canal'].includes(l.k))
const hits=new Map(groups.map(g=>[g,new Map()]))
const pos=(x,y)=>wgs([x,y]).reverse().map(v=>v.toFixed(5)).join(',')
const label=l=>[l.id,l.k,l.name,l.level?.tunnel,l.level?.bridge].filter(Boolean).join(' ')
for(const r of rails){
 const group=byId.get(r.id)
 if(r.bridge&&!group)unmatched.push([r.id,r.len.toFixed(2),pos(...r.pts[0])])
 for(const l of candidates){
  if(r.b[0]>l.b[2]||l.b[0]>r.b[2]||r.b[1]>l.b[3]||l.b[1]>r.b[3])continue
  for(let i=1;i<r.pts.length;i++)for(let j=1;j<l.pts.length;j++){
   const p=segmentCross(r.pts[i-1],r.pts[i],l.pts[j-1],l.pts[j])
   if(!p)continue
   if(group)hits.get(group).set(l.id,label(l))
   else if(!crossings.some(z=>z.intersectingRoadId===l.id&&z.points.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<.5)))
   {
    // Nearby hits on the same way are candidates for a single site.
    let site=others.find(o=>o.line===l&&Math.hypot(o.p[0]-p[0],o.p[1]-p[1])<20)
    if(!site)others.push(site={line:l,p,ids:new Set()})
    site.ids.add(r.id)
   }
  }
 }
}
console.log('| Poloha | Koleje OSM | Křížené linie OSM |')
console.log('|---|---|---|')
for(const [g,h] of [...hits].sort(([a],[b])=>b.y-a.y))
 console.log(`| ${pos(g.x,g.y)} | ${g.ids.join('/')} | ${[...h.values()].join(', ')||'bez průsečíku'} |`)
console.log('Bez přiřazené mostovky (ID koleje, délka v m, poloha)')
for(const row of unmatched)console.log(...row)
console.log('Další průsečíky mimo mostovky a přejezdy')
for(const {line,p,ids} of others)console.log(pos(...p),[...ids].join('/'),label(line))
console.log('Přejezdy',crossings.map(z=>z.number??(z.signalOwner==null?'bez čísla '+z.intersectingRoadId:'větev '+crossings[z.signalOwner].number)).join(', '))
