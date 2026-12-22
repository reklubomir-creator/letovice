import {albertParcelLockers} from './albert-area-review.js'
import {mix} from './palette.js'

// Physical cabinets, not the list of delivery companies using them.
// Each row has an independent 3-D hit id; a jointly branded PPL/DHL bank
// may have two visual segments that open the same location card.
export const lockerFootprint=(p,w,d,angle=0)=>[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[p[0]+u*Math.cos(angle)-v*Math.sin(angle),p[1]+u*Math.sin(angle)+v*Math.cos(angle)])
const surveyed=(o)=>({...o,front:o.front??2,ring:o.ring??lockerFootprint(o.p,o.w,o.d,o.angle)})
export const newParcelLockers=[
 {id:-173450,key:'locker-ppl-ledeko',name:'PPL Parcelbox – Pražská (LEDEKO)',label:'PPL / DHL',address:'Pražská 970/76',url:'https://www.firmy.cz/detail/13999902-ppl-parcelbox-letovice.html',source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=vr94P1GgVkOjfDZY75MUVw&heading=65',support:['https://www.ppl.cz/mapa-vydejnich-mist','https://www.google.com/maps/@?api=1&map_action=pano&pano=2Tp_PhKckqE2m-Am4Fhrjw&heading=90'],note:'Před jižní stěnou LEDEKO, dvířka k jihu. Šedé schránky, modrá značka PPL/DHL a solární kryt podle panoramatu ze srpna 2026.',w:3.4,d:.92,ring:[[121.20,-1079.7],[124.60,-1079.94],[124.66,-1079.02],[121.26,-1078.78]],color:'#d9dddd',accent:'#244884',side:'#244884',roof:'#657b87',height:2.1,solar:true},
 {id:-173451,key:'locker-penguin-haska',name:'Penguin Box / Balíkovna – J. Haška',label:'Balíkovna',address:'Haška 1096/16 (parkoviště J. Haška)',url:'https://www.postaonline.cz/detail-pobocky/-/pobocky/detail/67968',source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=-RzLDuVSiaOFfRGi1IVTTA&heading=126',support:['https://www.google.com/maps/@?api=1&map_action=pano&pano=cCZ9M3mV7HG2VT9HsieTeA&heading=45'],note:'Na okraji chodníku v zeleni u křižovatky J. Haška/Komenského, vedle malého technického domku. Dvířka k západu, vedle samostatná část na textil; zakresleno jen jedno výdejní místo.',p:[563.45,372.4],w:2.2,d:1.1,angle:Math.PI/2,color:'#e6e7e5',accent:'#c35a9a',side:'#343638',height:1.9,penguinChute:true},
 {id:-173452,key:'local-alza-penny',name:'AlzaBox – PENNY',label:'AlzaBox',address:'Pražská 1120/25',url:'https://www.alza.cz/alzabox-letovice-prazska-%28penny%29-1019721-ps.htm',source:'https://www.postaonline.cz/documents/13422/6263672/67964_exterior_1_1280x960.jpg',support:['https://www.postaonline.cz/detail-pobocky/-/pobocky/detail/67964','https://www.firmy.cz/detail/13354413-alzabox-letovice.html'],note:'Stříbrný AlzaBox vedle východního průčelí PENNY, severně od hlavního vstupu. Dvířka k parkovišti. Sdílené výdejní místo pro další dopravce; dostupnost ověř u dopravce.',network:'DHL One Point Balíkovna PPL DPD',p:[32.50,-494.9],w:3.4,d:.65,angle:-Math.PI/2-.077,color:'#bec3c2',accent:'#e5e7e6',labelColor:'#47544a',height:2.0},
 {id:-173453,key:'local-z-penny',name:'Zásilkovna Z-BOX – PENNY, u hlavní silnice',label:'Zásilkovna Z-BOX',address:'Pražská 1120/25',url:'https://www.zasilkovna.cz/pobocky/z-box-letovice-prazska-1120-25',source:'https://files.packeta.com/points/normal/point_36107_8fa5cba66957.jpg',support:['https://files.packeta.com/points/normal/point_36107_7121ad7fc875.jpg','https://www.postaonline.cz/detail-pobocky/-/pobocky/detail/68121'],note:'Na opačné straně areálu než AlzaBox, u východní stěny obchodního křídla směrem k I/43. Světlé skříňky, červené označení a solární panely; potvrzená i sdílená Balíkovna.',p:[81.33,-507.32],w:4.1,d:.65,angle:-Math.PI/2-.075,color:'#e4e6e5',accent:'#e6e6e4',labelColor:'#be4238',roof:'#778b91',solar:true,height:1.9},
 {id:-173454,key:'local-z-coop',name:'Zásilkovna Z-BOX – COOP Albína Krejčího',label:'Zásilkovna Z-BOX',address:'Albína Krejčího 840/2',url:'https://www.zasilkovna.cz/pobocky/z-box-letovice-albina-krejciho',source:'https://files.packeta.com/points/normal/point_26589_b9d0b078118f.jpg',support:['https://www.postaonline.cz/detail-pobocky/-/pobocky/detail/68120','https://www.google.com/maps/@?api=1&map_action=pano&pano=DE7fYTu1GVUGzweUtPVqfg&heading=195','https://www.google.com/maps/@?api=1&map_action=pano&pano=N25dPYa7pAuNwlsnZEp6tw&heading=180'],note:'Východně od COOP, vedle severní řady parkovacích míst, napravo od vstupu při pohledu od parkování. Dlouhá bílá sestava severně od GLS. Dvířka k parkovišti; také partnerská Balíkovna.',w:7.2,d:.65,front:1,ring:[[529.75,217.2],[530.4,217.05],[532.02,224.1],[531.37,224.25]],color:'#e4e6e5',accent:'#e6e6e4',labelColor:'#be4238',height:1.95},
 {id:-173455,key:'locker-gls-coop',name:'GLS Parcel Box – Albína Krejčího',label:'GLS',address:'Albína Krejčího 876/2a',url:'https://maps.gls-czech.cz/',source:'https://api.parcel-shop.cz/img/CZ67961-PLOCKER006.jpg',support:['https://www.firmy.cz/detail/13692977-gls-parcel-box-letovice.html'],note:'GLS CZ67961-PLOCKER006, bílé schránky s mátově zeleným pláštěm, hned na jižním konci Z-BOXu, vpravo od vchodu COOP u parkování. Čelem k východu; sdílený výdej DPD není další fyzická schránka.',w:1.8,d:.66,front:1,ring:[[531.5,224.9],[532.15,224.75],[532.55,226.5],[531.9,226.65]],color:'#d9e8e1',accent:'#e8f0ed',labelColor:'#305982',side:'#98cbb1',height:2.1,lowerGreen:true},
 {id:-173456,key:'locker-z-dopaz',name:'Zásilkovna Z-BOX – DOPAZ',label:'Zásilkovna Z-BOX',address:'Pražská 1042/82b',url:'https://www.zasilkovna.cz/pobocky/letovice-prazska-1042-82b',source:'https://files.packeta.com/points/normal/point_20863_805c55f24cf5.jpg',support:['https://files.packeta.com/points/normal/point_20863_3fa965f178af.jpg','https://www.google.com/maps/@?api=1&map_action=pano&pano=jp0GrcSdMa92hMly8R_lpQ&heading=225'],note:'U zeleného plotu a posuvné brány v areálu DOPAZ, na severním kraji vjezdu, dvířka k přístupové ploše na jihovýchod. Poloha podle fotografie a ortofota, nikoli adresního pinu u vozovky.',w:3.85,d:.75,front:2,ring:[[-90.1,-1556.0],[-86.5,-1557.5],[-86.2,-1556.8],[-89.8,-1555.3]],color:'#e4e6e5',accent:'#e6e6e4',labelColor:'#be4238',height:1.95},
].map(surveyed)
export const parcelLockers=[...albertParcelLockers,...newParcelLockers]
export const lockerSpec=new Map(parcelLockers.map(o=>[o.id,o]))
const kimex='Českobratrská 1062/4a',kimPano='https://www.google.com/maps/@?api=1&map_action=pano&pano=AzEP_L2U1migO4pv_9blEg&heading=315',ppl='https://www.ppl.cz/mapa-vydejnich-mist'
const details=[
 {key:'locker-ppl-kimex',ids:[-173430,-173431],name:'PPL Parcelbox / DHL – KIMEX',address:kimex,url:'https://www.firmy.cz/detail/13720854-ppl-parcelbox-letovice.html',source:kimPano,support:[ppl],note:'Společný modrobílý bank PPL s logem DHL; obě části tvoří jedno výdejní místo.'},
 {key:'locker-dpd-kimex',ids:[-173432],name:'DPD Box – KIMEX',address:kimex,url:'https://www.firmy.cz/detail/13829843-dpd-box-letovice.html',source:kimPano,note:'U fasády KIMEXu mezi PPL Parcelboxem a GLS. Dvířka směrem k vnitřní ploše.'},
 {key:'locker-gls-kimex',ids:[-173433],name:'GLS Parcel Box – KIMEX',address:kimex,url:'https://www.firmy.cz/detail/13710514-gls-parcel-box-letovice.html',source:kimPano,note:'Bílozelený box GLS; společná síť může zahrnovat DPD. Jeden fyzický box.'},
 {key:'locker-one-kimex',ids:[-173434],name:'One Box by Allegro – KIMEX',address:kimex,url:'https://www.firmy.cz/detail/13803387-one-box-by-allegro-letovice.html',source:kimPano,note:'Tmavě zelený výdejní box v řadě u KIMEXu; podle lokátoru sdílený i pro DPD.',network:'DPD One Point'},
 {key:'local-alza-kimex',ids:[-173439],name:'AlzaBox – KIMEX',address:kimex,url:'https://www.alza.cz/alzabox-390442-ps.htm',source:kimPano,support:['https://www.postaonline.cz/detail-pobocky/-/pobocky/detail/67970'],note:'Stříbrný AlzaBox zády k ulici, dvířka do vnitřního prostoru. Sdílený výdej Alza, DHL, One Point, Balíkovna, PPL a DPD; dostupnost ověř u dopravce.',network:'DHL One Point Balíkovna PPL DPD'},
 {key:'local-penguin',ids:[-173440],name:'Penguin Box / Balíkovna – KIMEX',address:kimex,url:'https://www.postaonline.cz/detail-pobocky/-/pobocky/detail/67969',source:kimPano,note:'Samostatný Penguin Box hned vedle AlzaBoxu.'},
 {key:'locker-z-elektro',ids:[-173441],name:'Zásilkovna Z-BOX – AK Elektro',address:'Českobratrská 1067/1a (prodejna 1067/3)',url:'https://www.zasilkovna.cz/pobocky/z-box-letovice-ceskobratrska-1067-3',source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=6UdsvIHkKvTrOsebEVVPUA&heading=270',note:'Bílý Z-BOX na pásu u oranžové prodejny AK Elektro, dvířky k chodníku.'},
 ...newParcelLockers.map(o=>({...o,ids:[o.id]}))
]
const center=o=>o.ring.reduce((r,p)=>[r[0]+p[0]/o.ring.length,r[1]+p[1]/o.ring.length],[0,0])
export const parcelLockerRegistry=details.map(r=>{
 const o=lockerSpec.get(r.ids[0]),xy=center(o)
 return {id:r.key,name:r.name,category:'Výdejní box',address:r.address,xy,ids:r.ids,sources:{name:r.url,address:r.url,location:r.source,support:[r.source,...(r.support||[])].filter(Boolean)},status:'confirmed',checked:'2026-12-22',history:[{date:'2026-12-22',event:'Poloha a vzhled podle lokátoru dopravce a uliční fotografie.'}],added:true,note:r.note,alias:'výdejní boxy zásilkové boxy balíkové boxy podací schránka balíky '+(r.network||''),text:'Samoobslužný výdejní box. Model je umístěn a orientován podle ověřené fotografie; rozměry jsou orientační.'}
})
export function paintParcelLockerWall(a,b,f,{L,h,shade}){
 const o=lockerSpec.get(b.id)
 if(!o)return false
 const {s,c,box,P}=a,tint=col=>mix(col,P.shadow,shade)
 a.path(f.outline);c.clip()
 box(0,-h,L,h,tint(o.side&&f.j!==o.front?o.side:o.color))
 if(f.j===o.front){
  box(0,-h,L,.28*s,tint(o.accent))
  const cols=Math.max(2,Math.round(o.w/.43)),rows=5
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const w=L/cols,hh=(h-.38*s)/rows
   box(i*w+.035*s,-h+.30*s+j*hh,w-.06*s,hh-.055*s,tint(o.lowerGreen&&j>=3?'#98cbb1':o.color))
   box((i+1)*w-.06*s,-h+.30*s+j*hh,.045*s,hh,tint('#606e72'))
   box(i*w,-h+.30*s+(j+1)*hh-.045*s,w,.045*s,tint('#606e72'))
  }
  const x=L*.46;box(x,-h*.64,.22*s,.34*s,tint('#243642'))
  if(o.penguinChute){box(0,-h+.28*s,L*.31,h-.28*s,tint('#ecece8'));box(.065*s,-h*.66,L*.23,.26*s,tint('#e99b46'));box(.10*s,-h*.66+.06*s,L*.19,.14*s,tint('#555653'))}
  if(s>=4){c.fillStyle=o.labelColor??'#f7f6ef';c.font='bold '+(.23*s)+'px sans-serif';c.textAlign='center';c.fillText(o.label,L/2,-h+.22*s,L*.92)}
 }else if(o.label==='AlzaBox'&&f.j===(o.front+2)%4&&s>=4){
  box(L*.26,-h*.75,L*.48,.30*s,tint('#eff1ef'))
  c.fillStyle='#47544a';c.font='bold '+(.22*s)+'px sans-serif';c.textAlign='center';c.fillText('AlzaBox',L/2,-h*.75+.23*s,L*.43)
 }
 return true
}

// The model used a generic door on the short south wall of LEDEKO. The
// photographed PPL bank stands against a blank panel; its glazing is to
// the west and the separate entrance round the corner under its canopy.
export function paintLockerAdjacentWall(a,b,f,{L,h,shade}){
 if(b.id!==113989619||f.j!==2)return false
 const {s,c,box,P}=a,tint=c=>mix(c,P.shadow,shade)
 a.path(f.outline);c.clip()
 box(0,-h,L,h,tint('#a6a18b'))
 box(0,-.32*s,L,.32*s,tint('#8c8a83'))
 const x=L*.24,w=Math.min(1.0*s,L*.11),hh=.73*s
 for(const y of [-1.6*s,-h*.81]){
  box(x-w/2,y,w,hh,tint('#dadbd4'))
  box(x-w/2+.065*s,y+.065*s,w-.13*s,hh-.13*s,tint('#66747c'))
 }
 return true
}
// Six metres of documented mesh fence only immediately behind the DOPAZ
// locker. Leave the truck gate and through driveway unchanged.
export function drawLockerSiteDetails(a){
 const {point,line,s,visible,add,cam}=a,A=[-90.85,-1556.5],B=[-85.2,-1558.85]
 if(!visible(...point((A[0]+B[0])/2,(A[1]+B[1])/2),8*s)||s<1)return
 const p=(u,z)=>point(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z)
 add(Math.max(p(0,0)[1],p(1,0)[1]),()=>{
  for(let i=0;i<=30;i++)line([p(i/30,.05),p(i/30,1.72)],'#557a5f',.035*s)
  for(const z of [.08,.44,.82,1.20,1.72])line([p(0,z),p(1,z)],'#527561',.045*s)
  for(const u of [0,.5,1])line([p(u,0),p(u,1.8)],'#305842',.10*s)
 })
}
