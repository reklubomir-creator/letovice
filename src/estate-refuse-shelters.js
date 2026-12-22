// Three photographed covered refuse areas, August 2026 Street View + ČÚZK.
// Roof extents are estimated in local metres. The open service side faces
// the paved estate aisle (not the through carriageway).
export const refuseShelters=[
 {id:-173220,p:[700.5,308.7],angle:-.13,length:6.7,width:4.15,open:-1,slats:'#7d6866',roof:'#77706b',source:'ECbd3MiPhsFMWSlGK7k88A'},
 {id:-173221,p:[753.5,215.4],angle:1.40,length:5.7,width:4.0,open:-1,slats:'#806a5f',roof:'#776c5e',source:'TzaPmDbmVuP_0Y58XY_ywQ'},
 {id:-173222,p:[824.1,182.0],angle:1.32,length:5.9,width:3.75,open:1,slats:'#858c83',roof:'#83867c',source:'1wBt_dHwvJjYeaR70eJHJg'},
 {id:-173457,p:[513.0,212.0],angle:-.29,length:12.4,width:4.5,open:-1,slats:'#a2977d',roof:'#777b72',kind:'masonry-arch',source:'G3wnjFZI5oj8iax9w-C3Qg; ATenKeM-wzJ57AkwHXN8EA'},
 {id:-173243,p:[522.25,421.0],angle:1.45,length:4.7,width:2.1,open:1,slats:'#a7aaa7',roof:'#666d6d',kind:'open-flat',source:'Bezručova 16, August 2026'},
]
export const refuseShelterIds=new Set(refuseShelters.map(o=>o.id))
export const shelterAt=(o,u,v)=>[o.p[0]+u*Math.cos(o.angle)-v*Math.sin(o.angle),o.p[1]+u*Math.sin(o.angle)+v*Math.cos(o.angle)]
export function refuseShelterRing(o){
 const w=o.length/2,d=o.width/2
 return [[-w,-d],[w,-d],[w,d],[-w,d]].map(([u,v])=>shelterAt(o,u,v))
}
export function drawRefuseShelters(a){
 const {point,cam,s,P,t,zbuf,poly,line,add,visible}=a
 if(s<.55)return
 const shade=(col,k=0)=>{const a0=col.replace('#','');const x=parseInt(a0,16),f=1-(t*.25+k);return '#'+[x>>16,(x>>8)&255,x&255].map(n=>Math.max(0,Math.round(n*f)).toString(16).padStart(2,'0')).join('')}
 for(const o of refuseShelters){
  if(!visible(...point(...o.p),10*s))continue
  const w=o.length/2,d=o.width/2,base=cam.height(...o.p),sides=[[[ -w,-d],[w,-d]],[[w,-d],[w,d]],[[w,d],[-w,d]],[[-w,d],[-w,-d]]]
  const p=([u,v,z])=>point(...shelterAt(o,u,v),z,base)
  const faces=[],face=(vs,col,roof=false)=>{const pts=vs.map(p);faces.push({pts,col,roof,depth:vs.reduce((a,v)=>a+p([v[0],v[1],0])[1],0)/vs.length})}
  const wall=(A,B)=>{
   if(o.kind==='masonry-arch'){
    const H=1.38,dist=Math.hypot(B[0]-A[0],B[1]-A[1])
    face([[...A,.03],[...B,.03],[...B,H],[...A,H]],shade(o.slats))
    for(let row=1;row<=5;row++){
     const z=row*.25
     face([[...A,z],[...B,z],[...B,z+.025],[...A,z+.025]],shade('#c2b89e',.13))
     for(let q=(row%2?.33:.66);q<dist;q+=.66){
      const u=q/dist,v=Math.min(1,(q+.025)/dist),P0=A.map((a,j)=>a+(B[j]-a)*u),P1=A.map((a,j)=>a+(B[j]-a)*v)
      face([[...P0,z-.225],[...P1,z-.225],[...P1,z],[...P0,z]],shade('#c2b89e',.13))
     }
    }
    return
   }
   face([[...A,.08],[...B,.08],[...B,1.58],[...A,1.58]],shade('#514d46'))
   const N=Math.max(2,Math.round(Math.hypot(B[0]-A[0],B[1]-A[1])/.17))
   for(let i=0;i<N;i++){const f=(i+.10)/N,g=(i+.89)/N,a=A.map((x,j)=>x+(B[j]-x)*f),b=A.map((x,j)=>x+(B[j]-x)*g);face([[...a,.10],[...b,.10],[...b,1.65],[...a,1.65]],shade(o.slats,i%3*.045))}
  }
  for(const [i,[A,B]] of sides.entries()){
   if(o.kind==='masonry-arch'){
    // The August 2026 close view shows split street-side masonry and
    // a central opening, rather than one open full-length side.
    if(i===0){wall(A,[-1.85,-d]);wall([.15,-d],B)}
    else wall(A,B)
   }else if(!(o.open===-1?i===0:i===2)){
    if(o.kind==='open-flat')face([[...A,.08],[...B,.08],[...B,1.78],[...A,1.78]],shade('#aeb5b3'))
    else wall(A,B)
   }
  }
  const posts=o.kind==='masonry-arch'?Array.from({length:7},(_,i)=>-w+2*w*i/6):[-w,w]
  for(const u of posts)for(const v of [-d,d]){face([[u-.055,v,.03],[u+.055,v,.03],[u+.055,v,2.13],[u-.055,v,2.13]],shade('#554b3c'));face([[u,v-.055,.03],[u,v+.055,.03],[u,v+.055,2.13],[u,v-.055,2.13]],shade('#514b42'))}
  if(o.kind==='masonry-arch'){
   for(const u of posts)for(let k=0;k<8;k++){
    const v=-d+k*d/4,V=v+d/4,z=2.02+.46*Math.sqrt(Math.max(0,1-(v/(d+.12))**2)),Z=2.02+.46*Math.sqrt(Math.max(0,1-(V/(d+.12))**2))
    face([[u-.04,v,z-.07],[u+.04,v,z-.07],[u+.04,V,Z-.07],[u-.04,V,Z-.07]],shade('#45463d'))
   }
  }
  // The actual low arched canopy is made from transverse panels, with a
  // snow cap leaving the fascia and slats discernible.
  const profile=Array.from({length:11},(_,i)=>{const v=-d-.12+i*(2*d+.24)/10;return [v,2.02+(o.kind==='open-flat'?0:.46)*Math.sqrt(Math.max(0,1-(v/(d+.12))**2))]})
  for(let i=1;i<profile.length;i++){const [v,z]=profile[i-1],[V,Z]=profile[i];face([[-w-.10,v,z],[w+.10,v,z],[w+.10,V,Z],[-w-.10,V,Z]],i===1||i===10?shade(o.roof):o.kind==='masonry-arch'?'#e7e5df':P.snow,true)}
  if(o.kind==='masonry-arch'){
   for(const u of posts)for(let k=1;k<profile.length;k++){
    const [v,z]=profile[k-1],[V,Z]=profile[k]
    face([[u-.027,v,z+.013],[u+.027,v,z+.013],[u+.027,V,Z+.013],[u-.027,V,Z+.013]],shade('#55594e'),true)
   }
  }
  // Dark bins are visible only through the open side. Do not treat
  // photographic waste volumes or colours as live inventory.
  const binColor=o.kind==='masonry-arch'?['#425969','#d5b23a','#506c58','#4a4b4d']:o.kind==='open-flat'?['#42494b','#cfaa38','#326eab']:['#4b5651','#43585f','#596145']
  for(let i=0;i<Math.floor(o.length/1.6);i++){
   const u=-w+.78+i*1.52,v=o.kind==='masonry-arch'?d-.86:-o.open*.25,W=.65,D=.49,h=1.07
   face([[u-W,v-D,0],[u+W,v-D,0],[u+W,v-D,h],[u-W,v-D,h]],shade(binColor[i%3]))
   face([[u-W,v+D,0],[u+W,v+D,0],[u+W,v+D,h],[u-W,v+D,h]],shade(binColor[i%3]))
   face([[u-W,v-D,h],[u+W,v-D,h],[u+W,v+D,h],[u-W,v+D,h]],shade('#454d4b'))
  }
  // Draw structure from floor to roof; the depth layer sorts faces with
  // buildings and vehicles on rotations.
  const floor=refuseShelterRing(o).map(([x,y])=>point(x,y))
  poly(floor,P.pave,P.edge,.10*s)
  faces.sort((a,b)=>Number(a.roof)-Number(b.roof)||a.depth-b.depth)
  add(point(...o.p)[1],()=>{for(const f of faces)poly(f.pts,f.col,undefined,0)})
 }
}
