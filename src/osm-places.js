import {geo,norm,pointIn} from './geo.js'
const labels={
 supermarket:'Supermarket',convenience:'Potraviny',bakery:'Pekárna',butcher:'Řeznictví',clothes:'Oděvy',hairdresser:'Kadeřnictví',beauty:'Kosmetika',florist:'Květinářství',chemist:'Drogerie',hardware:'Železářství',car_repair:'Autoservis',car:'Prodej automobilů',bicycle:'Jízdní kola',electronics:'Elektronika',restaurant:'Restaurace',cafe:'Kavárna',fast_food:'Rychlé občerstvení',pub:'Hospoda',bar:'Bar',ice_cream:'Zmrzlina',pharmacy:'Lékárna',bank:'Banka',post_office:'Pošta',fuel:'Čerpací stanice',car_wash:'Myčka',clinic:'Klinika',doctors:'Lékař',dentist:'Zubař',veterinary:'Veterinární ordinace',library:'Knihovna',school:'Škola',kindergarten:'Mateřská škola',hospital:'Nemocnice',cinema:'Kino',theatre:'Divadlo',community_centre:'Komunitní centrum',marketplace:'Tržiště',hotel:'Hotel',guest_house:'Penzion',hostel:'Ubytovna',motel:'Motel',museum:'Muzeum',gallery:'Galerie',information:'Informace',attraction:'Zajímavost'
}
const groups={shop:'Obchod',craft:'Řemesla a služby',office:'Kancelář',healthcare:'Zdravotnictví',amenity:'Služby',tourism:'Turistika'}
export function safeWebsite(value){
 if(typeof value!=='string')return null
 const s=value.trim()
 if(!s||/[\s;<>]/.test(s))return null
 try{
  const url=new URL(/^www\./i.test(s)?'https://'+s:s)
  if(!['http:','https:'].includes(url.protocol)||url.username||url.password||!url.hostname.includes('.'))return null
  return url.href
 }catch{return null}
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const nameKey=s=>norm(s||'').trim()
const inside=(p,b)=>p.x>=b.b[0]&&p.x<=b.b[2]&&p.y>=b.b[1]&&p.y<=b.b[3]&&pointIn([p.x,p.y],b.rings[0])&&!b.rings.slice(1).some(r=>pointIn([p.x,p.y],r))
export function prepareOsmPlaces(data,source,manual,register=[]){
 const buildings=new Map(data.buildings.map(b=>[b.id,b])),places=manual.map(p=>({...p,ids:[...p.ids]})),osm=[],byBuilding=new Map()
 const counts={records:source?.length||0,shown:0,hours:0,websites:0,merged:0}
 const retired=r=>r.status==='closed'||r.status==='moved'
 const fixed=new Map(),businesses={confirmed:0,unverified:0,added:0,removed:0}
 for(const r of register){
  const pos=places.findIndex(q=>q.id===r.id),old=places[pos]
  if(retired(r)){
   if(old)places.splice(pos,1)
   businesses.removed++
  }else{
   const [x,y]=r.xy,p={z:13,up:2,kind:'place',...old,x:old?.x??x,y:old?.y??y,id:r.id,ids:old?.ids||r.ids,name:r.name,sub:r.address,
    number:r.address.match(/\d+(?:\/\d+[a-z]?)?/)?.[0]||'',alias:[old?.alias,old?.name,r.category,r.address,r.alias].filter(Boolean).join(' '),
    registry:r,text:r.text??old?.text}
   if(old)places[pos]=p
   else places.push(p)
  }
  for(const key of [r.id,r.osmId,...(r.block||[])])if(key)fixed.set(key,r)
 }
 for(const raw of source||[]){
  const t=raw.tags||{}
  if(typeof t.name!=='string'||!t.name.trim()||!Array.isArray(raw.coord)||!raw.coord.every(Number.isFinite)||!/^osm-(node|way|relation)-\d+$/.test(raw.id))continue
  const [x,y]=geo(raw.coord)
  const p={id:raw.id,name:t.name.trim(),x,y,z:12,up:2,kind:'place',ids:[],sub:labels[raw.category]||groups[raw.kind]||'Místo',alias:[labels[raw.category],groups[raw.kind],t.brand,t.operator,t['addr:street'],t['addr:housenumber'],t['addr:place']].filter(Boolean).join(' '),number:t['addr:housenumber']||'',osm:{id:raw.id,category:raw.category,label:labels[raw.category]||groups[raw.kind]||'Místo',hours:t.opening_hours||null,website:safeWebsite(t.website)||safeWebsite(t['contact:website']),address:[t['addr:street'],t['addr:housenumber']].filter(Boolean).join(' '),brand:t.brand||null,operator:t.operator||null}}
  const known=fixed.get(raw.id)||register.find(r=>nameKey(r.name)===nameKey(p.name)&&Math.hypot(x-r.xy[0],y-r.xy[1])<20)
  if(known){
   const existing=places.find(q=>q.id===known.id)
   if(existing){existing.osm=p.osm;counts.merged++}
   continue
  }
  const b=buildings.get(raw.building)||data.buildings.find(b=>inside(p,b))
  if(b)p.ids=[b.id]
  // Merge metadata only on a matching name and location. Manual geometry wins.
  const equal=q=>nameKey(q.name)===nameKey(p.name)
  const same=q=>equal(q)&&(distance(p,q)<20||p.ids.some(id=>q.ids.includes(id)))
  const match=places.find(same)||osm.find(same)
  if(match){
   if(!match.osm){match.osm=p.osm;counts.merged++}
   else for(const k of ['hours','website','address','brand','operator'])if(!match.osm[k])match.osm[k]=p.osm[k]
   continue
  }
  osm.push(p)
 }
 for(const p of [...places,...osm]){
  if(!p.registry&&p.osm&&!['information','attraction'].includes(p.osm.category)){
   const url='https://www.openstreetmap.org/'+p.osm.id.slice(4).replace('-', '/')
   p.registry={id:p.id,osmId:p.osm.id,status:'unverified',checked:null,history:[],xy:[p.x,p.y],ids:p.ids,name:p.name,category:p.osm.label,address:p.osm.address,sources:{name:url,location:url,address:url,hours:url}}
  }
  if(p.registry){businesses[p.registry.status]++;if(p.registry.added)businesses.added++}
  if(p.osm){counts.shown++;if(p.osm.hours)counts.hours++;if(p.osm.website)counts.websites++}
  for(const id of p.ids){const a=byBuilding.get(id)||[];a.push(p);byBuilding.set(id,a)}
 }
 const all=[...places,...osm],byId=new Map(all.map(p=>[p.id,p]))
 for(const [key,r] of fixed)if(!retired(r)&&byId.has(r.id))byId.set(key,byId.get(r.id))
 return {all,byId,byBuilding,osm,counts,businesses}
}

// Display the source expression, translating only unambiguous day tokens.
// This is not an opening-hours evaluator (holidays and exceptions are retained).
export function formatHours(value){
 if(typeof value!=='string'||!value.trim())return 'V OSM není uvedena.'
 if(value.trim()==='24/7')return 'Nonstop (24/7)'
 const days={Mo:'Po',Tu:'Út',We:'St',Th:'Čt',Fr:'Pá',Sa:'So',Su:'Ne'}
 return value.replace(/"[^"]*"|\b(?:Mo|Tu|We|Th|Fr|Sa|Su)\b/g,m=>days[m]||m)
}
