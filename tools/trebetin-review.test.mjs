import {latestMainTownReview,newTown50Review} from '../src/trebetin-review.js'
import {smrNorthReview} from '../src/smrzov-sever-review.js'
import {smrSouthReview} from '../src/smrzov-jih-review.js'
import {babReview} from '../src/babolky-review.js'
import {podReview} from '../src/podoli-review.js'
import {kladEastReview} from '../src/kladoruby-vychod-review.js'
import {kladReview} from '../src/kladoruby-zapad-review.js'
import {kochReview} from '../src/kochov-review.js'
import {novChReview} from '../src/novici-chlum-review.js'
import {jasReview} from '../src/jasinov-review.js'
import {zabReview} from '../src/zabludov-review.js'
import {lhoKneReview} from '../src/lhota-knezevisko-review.js'
import {mezReview} from '../src/meziricko-review.js'
import {borSlatReview} from '../src/borova-slatinka-review.js'
import {kroupVysluniReview} from '../src/kroupka-vysluni-review.js'
import {zastChalZahrReview} from '../src/zastavky-chaloupky-zahrady-review.js'
import {bartKostelReview} from '../src/bartova-kostel-review.js'
import {martHajReview} from '../src/martinu-hajku-review.js'
import {klevetovReview} from '../src/klevetov-review.js'
import {zbonekReview} from '../src/zbonek-review.js'
import {brnBrahmReview} from '../src/brnenska-brahmsova-review.js'
import {albertAreaReview} from '../src/albert-area-review.js'
import {capReview} from '../src/capkova-nove-mesto-review.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {cityData,pointIn} from '../src/geo.js'
import {special} from '../src/buildings.js'
import {trebetinReview,polniReview,cihelnaReview,northReview,pricniReview,havirnaReview,havirnaWestNorthReview,jevicskaNorthReview,northInfillReview,jevicskaTownReview,vDomkachEastReview,devatehoKvetnaReview,uKoupalisteReview,rekreacniAbovePoolReview,krchnakaResidentialReview,purkynovaEastReview,smetanovaReview,alsovaBocniReview,vyhlidkaStredniReview,kratkaNovaReview,sadovaKlasterReview,albinaReview,druzstevniReview,komBezReview,hasJirReview,manNerReview,streetPatchSections,reviewRuts,reviewFlatRoofs,reviewLightRoadSpans} from '../src/trebetin-review.js'
import {devatehoKvetnaBankWalk,devatehoKvetnaRoadsideWalks} from '../src/devateho-kvetna-review.js'

const j=n=>JSON.parse(fs.readFileSync('data/'+n+'.json')), raw=j('city'), c=cityData(raw,j('square'))
const dist=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
}
const sample=r=>r.slice(1).flatMap((q,i)=>{
 const n=Math.max(1,Math.ceil(Math.hypot(q[0]-r[i][0],q[1]-r[i][1])))
 return Array.from({length:n+1},(_,k)=>r[i].map((x,j)=>x+(q[j]-x)*k/n))
})
const b=(p,id)=>c.buildings.find(o=>o.id!==id&&p[0]>=o.b[0]&&p[0]<=o.b[2]&&p[1]>=o.b[1]&&p[1]<=o.b[3]&&pointIn(p,o.rings[0]))?.id
const roads=c.lines.filter(l=>['motorway','primary','secondary','tertiary','residential','service','unclassified','living_street'].includes(l.k))
const near=(p,buff=0,except=[])=>roads.filter(l=>!except.includes(l.id)&&p[0]>l.b[0]-18&&p[0]<l.b[2]+18&&p[1]>l.b[1]-18&&p[1]<l.b[3]+18).find(l=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2+buff))?.id

test('The review contains five bounded sections; only existing road axes and access are used',()=>{
 assert.equal(trebetinReview.length,5)
 assert.equal(new Set(trebetinReview.map(s=>s.name)).size,5)
 for(const id of new Set(trebetinReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id)
  assert.ok(l)
  assert.deepEqual(l.pts.flat(),raw.lines.find(q=>q[0]===id)[4].map(v=>v/10))
 }
 assert.deepEqual([...reviewRuts.keys()].sort(),[260971288,260971294,260971307,503949236,708041192])
 for(const [id,r] of reviewRuts){
  const l=c.lines.find(q=>q.id===id)
  assert.ok(r.from>0&&r.to<l.len&&r.to>r.from)
 }
 const ids=streetPatchSections.flatMap(s=>[...s.surfaces,...s.sheds].map(o=>o.id))
 assert.equal(ids.length,new Set(ids).size)
 assert.ok(ids.every(id=>!c.lines.some(l=>l.id===id)))
})
for(const s of streetPatchSections)test(s.name+': model details remain off streets and outside buildings',()=>{
 for(const z of s.surfaces){
  const zone=c.zones.find(q=>q.id===z.id)
  assert.deepEqual(zone?.rings[0],z.ring)
  assert.ok(zone.noAutoParking)
 }
 for(const v of s.sheds){
  assert.equal(special.get(v.id)?.[4],'purkynova-outbuilding')
  assert.deepEqual(c.buildings.find(q=>q.id===v.id)?.rings[0],v.ring)
 }
 for(const q of [...s.surfaces,...s.sheds,...s.planting]){
  for(const p of sample([...q.ring,q.ring[0]]))assert.ok(!b(p,q.id)&&!near(p,.02,q.joinRoads),[q.id??q.kind,p,b(p,q.id),near(p,.02,q.joinRoads)].join(' '))
 }
 for(const q of [...s.hedges,...s.walks]){
  for(const p of sample(q.pts))assert.ok(!b(p)&&!near(p,q.width*.5+.15),p.join(','))
 }
})

test('Polní batch contains five more bounded sections and preserves its streets and bridge',()=>{
 assert.equal(polniReview.length,5)
 assert.equal(new Set([...trebetinReview,...polniReview].map(s=>s.name)).size,10)
 for(const id of new Set(polniReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.bridge,line[3])
 }
 assert.equal(c.lines.find(q=>q.id===849162832).bridge,1)
 assert.deepEqual([...reviewFlatRoofs].sort(),[394959641,394959650,686827977,686827978,394959487,394959521,394959846,394959889,394959520,260571562,260571806,394959513,868696179,394959852,1330868155,...jevicskaTownReview.flatMap(s=>s.flatRoofs??[]),...smetanovaReview.flatMap(s=>s.flatRoofs??[]),...alsovaBocniReview.flatMap(s=>s.flatRoofs??[]),...vyhlidkaStredniReview.flatMap(s=>s.flatRoofs??[]),...kratkaNovaReview.flatMap(s=>s.flatRoofs??[]),...sadovaKlasterReview.flatMap(s=>s.flatRoofs??[]),...albinaReview.flatMap(s=>s.flatRoofs??[]),...druzstevniReview.flatMap(s=>s.flatRoofs??[]),...komBezReview.flatMap(s=>s.flatRoofs??[]),...hasJirReview.flatMap(s=>s.flatRoofs??[]),...manNerReview.flatMap(s=>s.flatRoofs??[]),...brnBrahmReview.flatMap(s=>s.flatRoofs??[]),...zbonekReview.flatMap(s=>s.flatRoofs??[]),...martHajReview.flatMap(s=>s.flatRoofs??[]),...zastChalZahrReview.flatMap(s=>s.flatRoofs??[]),...kroupVysluniReview.flatMap(s=>s.flatRoofs??[]),...zabReview.flatMap(s=>s.flatRoofs??[]),...novChReview.flatMap(s=>s.flatRoofs??[]),...latestMainTownReview.flatMap(s=>s.flatRoofs??[]),...newTown50Review.flatMap(s=>s.flatRoofs??[])].sort())
 for(const id of reviewFlatRoofs) assert.ok(c.buildings.some(b=>b.id===id),String(id))
})

test('Square and U Cihelny add five reviewed sections without relocating the public roads or the chapel',()=>{
 assert.equal(cihelnaReview.length,5)
 assert.equal(new Set([...trebetinReview,...polniReview,...cihelnaReview].map(s=>s.name)).size,15)
 for(const id of new Set(cihelnaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 const chapel=c.buildings.find(o=>o.id===686827972)
 assert.ok(chapel)
 assert.deepEqual(chapel.rings[0].flat(),raw.buildings.find(o=>o[0]===chapel.id)[3][0].map(v=>v/10))
})

test('The fourth batch contains five more sections and keeps the country track unconnected to new roads',()=>{
 assert.equal(northReview.length,5)
 assert.equal(new Set([...trebetinReview,...polniReview,...cihelnaReview,...northReview].map(s=>s.name)).size,20)
 for(const id of new Set(northReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 const track=c.lines.find(l=>l.id===260971307)
 assert.equal(track.k,'track')
 assert.deepEqual(reviewRuts.get(track.id),{roadId:260971307,from:12,to:161})
})

test('The fifth batch adds five measured reaches and retains Příční’s mapped junctions',()=>{
 assert.equal(pricniReview.length,5)
 assert.equal(new Set([...trebetinReview,...polniReview,...cihelnaReview,...northReview,...pricniReview].map(s=>s.name)).size,25)
 const ids=new Set(pricniReview.flatMap(s=>s.roadIds))
 for(const id of ids){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
})

test('Havírna has five bounded reaches and no new routable road or automatic parking',()=>{
 assert.equal(havirnaReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)&&!devatehoKvetnaReview.includes(s)&&!vDomkachEastReview.includes(s)&&!havirnaWestNorthReview.includes(s)&&!jevicskaNorthReview.includes(s)&&!northInfillReview.includes(s)&&!jevicskaTownReview.includes(s)).map(s=>s.name)).size,30)
 for(const id of new Set(havirnaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 assert.equal(c.lines.find(l=>l.id===503949228).k,'service')
 assert.ok(havirnaReview.flatMap(s=>s.surfaces).every(z=>c.zones.find(q=>q.id===z.id)?.noAutoParking))
})

test('The Havírna apron joins both existing branches as one paved ring',()=>{
 const apron=havirnaReview.flatMap(s=>s.surfaces).find(z=>z.id===-172001)
 assert.deepEqual(apron.joinRoads,[47198395,503949226])
 for(const p of [[218.7,-1774.1],[216,-1789],[222,-1791],[209.5,-1784.8],[222.3,-1782.5]])assert.ok(pointIn(p,apron.ring),String(p))
 assert.equal(c.zones.find(z=>z.id===apron.id).rings.length,1)
 assert.equal(c.zones.find(z=>z.id===apron.id).noAutoParking,true)
 assert.match(fs.readFileSync('src/ground.js','utf8'),/if\(!bridge\)for\(const z of zones\)if\(joinedApronIds.has\(z.id\)\)/)
})

test('West and north Havírna add five reviewed reaches without new routes or parking',()=>{
 assert.equal(havirnaWestNorthReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)&&!devatehoKvetnaReview.includes(s)&&!vDomkachEastReview.includes(s)&&!jevicskaNorthReview.includes(s)&&!northInfillReview.includes(s)&&!jevicskaTownReview.includes(s)).map(s=>s.name)).size,35)
 for(const id of new Set(havirnaWestNorthReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 assert.ok(havirnaWestNorthReview.flatMap(s=>s.surfaces).every(z=>c.zones.find(q=>q.id===z.id)?.noAutoParking))
})

test('Jevíčská and its north continuation add five measured sections without new routes',()=>{
 assert.equal(jevicskaNorthReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)&&!devatehoKvetnaReview.includes(s)&&!vDomkachEastReview.includes(s)&&!northInfillReview.includes(s)&&!jevicskaTownReview.includes(s)).map(s=>s.name)).size,40)
 for(const id of new Set(jevicskaNorthReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 const apron=jevicskaNorthReview.at(-1).surfaces[0]
 assert.deepEqual(apron.joinRoads,[259324932,260971232])
 assert.ok(pointIn([537.6,-2361.7],apron.ring))
 assert.equal(c.zones.find(z=>z.id===apron.id).noAutoParking,true)
})

test('Visible house approaches on north Jevíčská are painted, not new routes or parking',()=>{
 const zones=jevicskaNorthReview.slice(0,2).flatMap(s=>s.surfaces)
 assert.deepEqual(zones.map(z=>z.id),[-173020,-173021,-173022,-173023,-173024,-173025])
 for(const z of zones){
  assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
  assert.ok(!c.lines.some(q=>q.id===z.id))
 }
 assert.ok(pointIn([313.2,-1767.6],zones[1].ring))
 assert.ok(pointIn([306.5,-1889.4],zones[3].ring))
})

test('The north extension adds five sections and recolours only surveyed access spans',()=>{
 assert.equal(northInfillReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)&&!devatehoKvetnaReview.includes(s)&&!vDomkachEastReview.includes(s)&&!jevicskaTownReview.includes(s)).map(s=>s.name)).size,45)
 for(const id of new Set(northInfillReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 assert.deepEqual([...reviewLightRoadSpans.keys()].sort(),[260971232,267325394,282549730])
 for(const [id,q] of reviewLightRoadSpans){
  const l=c.lines.find(o=>o.id===id)
  assert.ok(q.from>=0&&q.to>q.from&&q.to<=l.len)
 }
})


test('The Jevíčská return covers five streetside sections and the existing footway',()=>{
 assert.equal(jevicskaTownReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)&&!devatehoKvetnaReview.includes(s)&&!vDomkachEastReview.includes(s)).map(s=>s.name)).size,50)
 for(const id of new Set(jevicskaTownReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 assert.equal(c.lines.find(q=>q.id===1285498701).k,'footway')
 assert.ok(jevicskaTownReview.flatMap(s=>s.flatRoofs??[]).length>=20)
 assert.ok(jevicskaTownReview.flatMap(s=>s.surfaces).every(z=>c.zones.find(q=>q.id===z.id)?.noAutoParking))
})

test('East V domkách and adjoining residential blocks add five display-only sections',()=>{
 assert.equal(vDomkachEastReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)&&!devatehoKvetnaReview.includes(s)).map(s=>s.name)).size,55)
 for(const id of new Set(vDomkachEastReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 for(const s of vDomkachEastReview){
  assert.ok(s.surfaces.length+s.trees.length>0)
  for(const z of s.surfaces){
   assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
   assert.ok(!c.lines.some(q=>q.id===z.id))
   assert.ok(c.buildings.every(b=>z.ring.every(p=>!pointIn(p,b.rings[0]))),String(z.id))
   assert.ok((z.joinRoads??[]).every(id=>s.roadIds.includes(id)),String(z.id))
  }
 }
})

test('The 9. května batch protects the route network and the grass at the junction',()=>{
 assert.equal(devatehoKvetnaReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)&&!uKoupalisteReview.includes(s)).map(s=>s.name)).size,60)
 for(const id of new Set(devatehoKvetnaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 const fork=devatehoKvetnaReview[3]
 const [apron]=fork.surfaces
 assert.deepEqual(apron.joinRoads,[283080607,283080606,47157556])
 assert.ok(pointIn([208,-812],apron.ring))
 assert.ok(!pointIn([224,-824],apron.ring))
 assert.ok(pointIn([224,-824],fork.planting[0].ring))
 for(const s of devatehoKvetnaReview)for(const z of s.surfaces){
  assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
  assert.ok(!c.lines.some(q=>q.id===z.id))
  assert.ok((z.joinRoads??[]).every(id=>s.roadIds.includes(id)),String(z.id))
 }
})

test('Visible paths at 9. května preserve the footway joins and never become traffic links',()=>{
 const {id,pts}=devatehoKvetnaBankWalk
 const old=raw.lines.find(l=>l[0]===id)[4]
 const corrected=c.lines.find(l=>l.id===id)
 assert.deepEqual(corrected.pts,pts)
 assert.deepEqual(pts[0],old.slice(0,2).map(x=>x/10))
 assert.deepEqual(pts.at(-1),old.slice(-2).map(x=>x/10))
 const fork=c.lines.find(l=>l.id===290081649).pts[0]
 assert.ok(pts.some(p=>p.every((v,i)=>v===fork[i])))
 for(const p of sample(pts))assert.equal(b(p),undefined,p.join(','))
 assert.ok([...devatehoKvetnaRoadsideWalks].every(id=>c.lines.find(l=>l.id===id)?.k==='footway'))
 const tracks=devatehoKvetnaReview[1].walks.filter(w=>w.style==='tire')
 assert.equal(tracks.length,2)
 assert.ok(tracks.every(t=>t.pts[0][0]<253&&t.pts.at(-1)[0]>315))
})

import {koupalisteUnmarkedLots,koupalisteClayCourts,koupalisteReviewedPaths,koupalisteLotMouth} from '../src/u-koupaliste-review.js'

test('Five pool approaches do not add lanes, parking bays or change pool outlines',()=>{
 assert.equal(uKoupalisteReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)&&!rekreacniAbovePoolReview.includes(s)).map(s=>s.name)).size,65)
 for(const id of new Set(uKoupalisteReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 for(const id of koupalisteUnmarkedLots){
  const z=c.zones.find(q=>q.id===id)
  assert.equal(z.k,'parking')
  assert.equal(z.unmarked,true)
  assert.ok(!z.reviewedBays)
 }
 for(const id of [...koupalisteClayCourts,50997662]){
  const z=c.zones.find(q=>q.id===id), original=raw.zones.find(q=>q[0]===id)
  assert.deepEqual(z.rings[0].flat(),original[2][0].map(v=>v/10))
 }
 assert.ok([...koupalisteReviewedPaths].every(id=>['path','footway'].includes(c.lines.find(q=>q.id===id)?.k)))
 const water=c.zones.find(q=>q.id===50997662)
 for(const s of uKoupalisteReview)for(const z of s.surfaces){
  assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
  assert.ok(sample([...z.ring,z.ring[0]]).every(p=>!pointIn(p,water.rings[0])))
 }
})

test('The larger tennis lot and its west approach meet without a snow gap',()=>{
 const merge=c.zones.find(q=>q.id===koupalisteLotMouth),lot=c.zones.find(q=>q.id===69728098)
 const joint=[568.4,-792]
 assert.ok(pointIn(joint,merge.rings[0])&&pointIn(joint,lot.rings[0]))
 assert.ok(merge.noAutoParking)
})

test('The five residential Rekreační reaches keep the street network and do not invent parking',()=>{
 assert.equal(rekreacniAbovePoolReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)&&!krchnakaResidentialReview.includes(s)).map(s=>s.name)).size,70)
 for(const id of new Set(rekreacniAbovePoolReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),line=raw.lines.find(q=>q[0]===id)
  assert.ok(l&&line)
  assert.deepEqual(l.pts.flat(),line[4].map(v=>v/10))
  assert.equal(l.k,line[1])
 }
 for(const s of rekreacniAbovePoolReview)for(const z of s.surfaces){
  assert.ok(c.zones.find(q=>q.id===z.id)?.noAutoParking)
  assert.ok(!c.lines.some(q=>q.id===z.id))
  assert.ok(z.joinRoads?.every(id=>s.roadIds.includes(id)),String(z.id))
  assert.ok(z.joinRoads.some(id=>{
   const line=c.lines.find(q=>q.id===id)
   return z.ring.some(p=>line.pts.slice(1).some((q,i)=>dist(p,line.pts[i],q)<line.w/2))
  }),`Driveway ${z.id} must reach the actual road surface`)
 }
 const l=c.lines.find(q=>q.id===260971294), r=reviewRuts.get(l.id)
 assert.equal(l.k,'track')
 assert.ok(r.from>0&&r.to<l.len&&r.to-r.from>40)
})

test('Krchňáka keeps both branches and the previous northern review; the paved aprons reach mapped roads',()=>{
 assert.equal(krchnakaResidentialReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)&&!purkynovaEastReview.includes(s)).map(s=>s.name)).size,75)
 for (const id of new Set(krchnakaResidentialReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
  assert.equal(l.k,row[1])
 }
 for (const s of krchnakaResidentialReview) for(const z of s.surfaces){
  const line=c.lines.find(q=>q.id===z.joinRoads[0])
  assert.ok(s.roadIds.includes(line.id))
  assert.ok(z.ring.some(p=>line.pts.slice(1).some((q,i)=>dist(p,line.pts[i],q)<line.w/2)),String(z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
  assert.ok(!c.lines.some(q=>q.id===z.id))
  assert.ok(z.ring.every(p=>p[1]>-1450),'Previous northern branch is outside this review')
 }
 const west=c.lines.find(q=>q.id===260971344), apron=c.zones.find(q=>q.id===-173105)
 for(const y of [-1310,-1304,-1299,-1294,-1289]){
  const i=west.pts.findIndex((a,i)=>i>0&&Math.min(a[1],west.pts[i-1][1])<=y&&y<=Math.max(a[1],west.pts[i-1][1]))
  const [a,b]=west.pts.slice(i-1,i+1),x=a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])
  assert.ok(pointIn([x-1.6,y],apron.rings[0]),`Apron must overlap the existing west lane edge at ${y}`)
 }
})

test('Eastern Purkyňova fills visual gaps without adding roads, parked cars or private paths to routing',()=>{
 assert.equal(purkynovaEastReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)&&!smetanovaReview.includes(s)).map(s=>s.name)).size,80)
 for(const id of new Set(purkynovaEastReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
  assert.equal(l.k,row[1])
 }
 for (const s of purkynovaEastReview) for(const z of s.surfaces){
  const line=c.lines.find(q=>q.id===z.joinRoads[0])
  assert.ok(s.roadIds.includes(line.id))
  assert.ok(z.ring.some(p=>line.pts.slice(1).some((q,i)=>dist(p,line.pts[i],q)<line.w/2)),String(z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
  assert.ok(!c.lines.some(q=>q.id===z.id))
 }
})

test('Smetanova adds five residential sections, preserving the original streets and accessible topology',()=>{
 assert.equal(smetanovaReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)&&!alsovaBocniReview.includes(s)).map(s=>s.name)).size,85)
 for(const id of new Set(smetanovaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of smetanovaReview)for(const z of s.surfaces){
  const l=c.lines.find(q=>q.id===z.joinRoads[0])
  assert.ok(z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2)),String(z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
 }
})
test('Completed Jevíčská sidewalk repair uses pavers, not gravel, on the mapped east-side path',()=>{
 const l=c.lines.find(q=>q.id===1285498701),row=raw.lines.find(q=>q[0]===1285498701)
 const axis=[];for(let i=0;i<row[4].length;i+=2)axis.push(row[4].slice(i,i+2).map(v=>v/10))
 assert.deepEqual(l.pts[0],axis[0]);assert.deepEqual(l.pts.at(-1),axis.at(-1))
 for(const p of l.pts)assert.ok(axis.slice(1).some((q,i)=>dist(p,axis[i],q)<1.4))
 const source=fs.readFileSync('src/ground.js','utf8')
 assert.match(source,/walkPavers:!!l\.walkPavers\|\|l\.id===jevicskaRoadsideWalk,gravelWalk:devateho/)
 assert.doesNotMatch(source,/gravelWalk:l\.id===jevicskaRoadsideWalk/)
})

test('Alšova and Boční add five residential sections and retain the original graph',()=>{
 assert.equal(alsovaBocniReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)&&!vyhlidkaStredniReview.includes(s)).map(s=>s.name)).size,90)
 for(const id of new Set(alsovaBocniReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of alsovaBocniReview)for(const z of s.surfaces){
  if(z.joinRoads){const l=c.lines.find(q=>q.id===z.joinRoads[0]);assert.ok(z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2)),String(z.id))}else assert.ok(!c.lines.some(q=>q.id===z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
 }
})
test('Na Vyhlídce and Střední add five measured residential sections without traffic changes',()=>{
 assert.equal(vyhlidkaStredniReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)&&!kratkaNovaReview.includes(s)).map(s=>s.name)).size,95)
 for(const id of new Set(vyhlidkaStredniReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of vyhlidkaStredniReview)for(const z of s.surfaces){
  const l=c.lines.find(q=>q.id===z.joinRoads[0])
  assert.ok(z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2)),String(z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
 }
})

test('Na Vyhlídce at Alšova retains only the surveyed north-west zebra on Bártova',async()=>{
 const {prepareCity,transportDetails}=await import('../src/topology.js')
 const scene=prepareCity(raw,j('square'))
 const zebras=transportDetails(scene.lines,scene.props,scene.buildings,scene.zones).zebras
 const nearby=zebras.filter(z=>Math.hypot(z.x-597,z.y-42)<15)
 assert.equal(nearby.length,1)
 assert.ok(Math.hypot(nearby[0].x-593.58,nearby[0].y-38.69)<.2)
 assert.equal(scene.props.filter(([k,x,y])=>k==='crossing'&&Math.hypot(x-600.73,y-44.61)<.2).length,0)
})

test('Krátká and Nová add five street sections with unchanged roads and non-routing paved access',()=>{
 assert.equal(kratkaNovaReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)&&!sadovaKlasterReview.includes(s)).map(s=>s.name)).size,100)
 for(const id of new Set(kratkaNovaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of kratkaNovaReview)for(const z of s.surfaces){
  const l=c.lines.find(q=>q.id===z.joinRoads[0])
  assert.ok(z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2)),String(z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
 }
})

test('Sadová and Pod Klášterem add five reviewed reaches without new routes or automatic parking',()=>{
 assert.equal(sadovaKlasterReview.length,5)
 assert.equal(c.lines.find(l=>l.id===282549730).w,3.3)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)&&!albinaReview.includes(s)).map(s=>s.name)).size,105)
 for(const id of new Set(sadovaKlasterReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of sadovaKlasterReview)for(const z of s.surfaces){
  const joined=z.joinRoads.map(id=>c.lines.find(q=>q.id===id))
  assert.ok(joined.some(l=>z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2))),String(z.id))
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
 }
})

test('Albína Krejčího adds five reviewed reaches and leaves route axes unchanged',()=>{
 assert.equal(albinaReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)&&!druzstevniReview.includes(s)).map(s=>s.name)).size,110)
 for(const id of new Set(albinaReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of albinaReview)for(const z of s.surfaces){
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
  if(z.joinRoads)assert.ok(z.joinRoads.some(id=>{
   const l=c.lines.find(q=>q.id===id)
   return z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2))
  }),String(z.id))
 }
})

test('Družstevní and Průchodní add five measured residential sections with existing driving paths',()=>{
 assert.equal(druzstevniReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)&&!komBezReview.includes(s)).map(s=>s.name)).size,115)
 for(const id of new Set(druzstevniReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id), row=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),row[4].map(v=>v/10))
 }
 for(const s of druzstevniReview)for(const z of s.surfaces){
  assert.ok(c.zones.find(q=>q.id===z.id).noAutoParking)
  if(z.joinRoads)assert.ok(z.joinRoads.some(id=>{
   const l=c.lines.find(q=>q.id===id)
   return z.ring.some(p=>l.pts.slice(1).some((q,i)=>dist(p,l.pts[i],q)<l.w/2))
  }),String(z.id))
 }
})

test('Komenského and Bezručova add five bounded sections with existing driving axes',()=>{
 assert.equal(komBezReview.length,5)
 assert.equal(new Set(streetPatchSections.filter(s=>!newTown50Review.includes(s)&&!latestMainTownReview.includes(s)&&!smrNorthReview.includes(s)&&!smrSouthReview.includes(s)&&!babReview.includes(s)&&!podReview.includes(s)&&!kladEastReview.includes(s)&&!kladReview.includes(s)&&!kochReview.includes(s)&&!novChReview.includes(s)&&!jasReview.includes(s)&&!zabReview.includes(s)&&!lhoKneReview.includes(s)&&!mezReview.includes(s)&&!borSlatReview.includes(s)&&!kroupVysluniReview.includes(s)&&!zastChalZahrReview.includes(s)&&!bartKostelReview.includes(s)&&!martHajReview.includes(s)&&!klevetovReview.includes(s)&&!zbonekReview.includes(s)&&!brnBrahmReview.includes(s)&&!albertAreaReview.includes(s)&&!capReview.includes(s)&&!manNerReview.includes(s)&&!hasJirReview.includes(s)).map(s=>s.name)).size,120)
 for(const id of new Set(komBezReview.flatMap(s=>s.roadIds))){
  const l=c.lines.find(q=>q.id===id),r=raw.lines.find(q=>q[0]===id)
  assert.deepEqual(l.pts.flat(),r[4].map(v=>v/10))
 }
})
