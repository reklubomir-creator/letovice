import {mix} from './palette.js'
import {townHallCrest} from './town-hall-emblems.js'
import {paintStateArms} from './town-hall-state-arms.js'
import {townRow} from './town-row-layout.js'

export const townHallId=113989407
// The gable and entrance do not share an axis. Preserve both existing anchors.
export const townHallGableOffset=.5
export const townHallDoorOffset=townRow.get(townHallId).doors[0]
const bays=[.164,.29,.408,.548,.673,.799,.92]
const colors={upper:'#eeede5',base:'#e4c8ad',face:'#e9d4bc',lit:'#f4e3ce',raised:'#dfc2a3',dark:'#a88d75',glass:'#516670',glint:'#657e89',white:'#f2f0e5',wood:'#87462f',woodLight:'#ad6349'}

// Stylized carvings. Exact relief outlines are not surveys.
const tendrils=[
 [[-.85,-.03],[-.64,.13],[-.45,.17],[-.19,.13],[0,.03],[.22,.13],[.45,.17],[.66,.13],[.85,-.03]],
 [[-.68,.04],[-.69,-.13],[-.57,-.19],[-.42,-.13],[-.44,.02]],
 [[.68,.04],[.69,-.13],[.57,-.19],[.42,-.13],[.44,.02]]
]
function wreath(a,x,y,w,k,col,shadow,sign=1){
 const {line,ellipse}=a
 for(const knots of tendrils){
  const pts=knots.map(([u,v])=>[x+sign*u*w,y+v*k])
  line(pts.map(([u,v])=>[u,v+.08*k]),shadow,.095*k)
  line(pts,col,.11*k)
 }
 for(let j=0;j<7;j++){
  const u=(j-3)*.17,side=j%2?1:-1,v=.16-.16*Math.max(0,(Math.abs(u)-.13))*2
  ellipse(x+u*w,y+(v+side*.075)*k,.117*k,.066*k,col)
 }
}
export function paintTownHallGable(a,tone='#eadaca'){
 const {s,c,poly,line,ellipse,P}=a
 const col=mix(colors.lit,P.bright,.17),dark=mix(colors.dark,tone,.23)
 const p=(x,y)=>[x*s,y*s],patch=(pts,col)=>poly(pts.map(args=>p(...args)),col)
 for(const side of [-1,1]){
  const d=side*1.95
  // Paired ornamental scroll reliefs flanking the municipal shield.
  if(s>1.8)wreath(a,d*s,-1.34*s,.95*s,1.52*s,col,dark,side)
  if(s>2.7){
   ellipse(side*3.47*s,-.68*s,.25*s,.215*s,dark)
   ellipse(side*3.47*s,-.73*s,.205*s,.155*s,col)
  }
  line([p(side*4.52,-.96),p(side*3.78,-1.22),p(0,-2.83)],dark,.075*s)
 }
 patch([[-.42,-2.87],[-.31,-3.01],[0,-3.14],[.31,-3.01],[.42,-2.87],[0,-2.95]],col)
 townHallCrest(a,0,-2.42*s,1.05*s,.91*s)
 c.fillStyle=mix('#97653e',P.ink,.33);c.font='bold '+(.78*s)+'px serif';c.textAlign='center'
 c.fillText('RADNICE',0,-.29*s,5.6*s)
}

export function paintTownHallFacade(a,L,h,shade){
 const {s,c,box,poly,line,ellipse,P}=a,width=L/s,top=h/s
 const tone=(color)=>mix(color,P.shadow,shade)
 const C=Object.fromEntries(Object.entries(colors).map(([k,col])=>[k,tone(col)]))
 const R=(x,z,w,h,col)=>{if(w>0&&h>0)box(x*s,-z*s,w*s,h*s,col)}
 const B=(z,h,col)=>R(0,z,width,h,col)
 const shape=(pts,col)=>poly(pts.map(([x,z])=>[x*s,-z*s]),col)
 const portal=width*townHallDoorOffset,door=3.18,doorLeft=portal-door/2
 B(top,top,C.upper)
 B(4.22,4.22,C.base)
 B(.55,.55,tone('#8f7e71'))
 // Deep sill cornice, upper string course and tucked eaves.
 for(const [z,d,k] of [[4.39,.18,'lit'],[4.23,.075,'dark'],[4.94,.09,'dark'],[4.88,.16,'raised'],[5.06,.115,'lit'],[7.43,.075,'dark'],[7.52,.11,'lit'],[top-.11,.14,'lit'],[top-.24,.16,'raised'],[top-.39,.09,'dark']])B(z,d,C[k])
 // Chamfered masonry courses. Alternate panel joints; no random texture at low zoom.
 if(s>=1.55){
  for(let i=0;i<8;i++){
   const y=.67+.423*i+.38
   for(let x=-.77*(i%2);x<width;x+=1.55){
    const l=Math.max(0,x+.035),r=Math.min(width,x+1.51),w=r-l
    if(w<.18)continue
    R(l,y,w,.365,C.face);R(l,y,w,.038,C.lit);R(l,y-.34,w,.028,C.raised)
    if(s>=4.2)for(let k=0;k<8;k++){
     const a=((k*19+i*7)%29+2)/33,b=((k*13+i*3)%17+2)/23
     R(l+.08+a*(w-.16),y-.09-b*.22,Math.min(.11,w*.2),.037,C.raised)
    }
   }
  }
  for(const z of [5.36,5.78,6.20,6.62,7.04,7.46])B(z,.032,tone('#d7d0c3'))
 }
 function windowAt(u,upper){
  const x=u*width,z=upper?7.06:3.34,d=upper?1.99:2.13
  const sidePair=(u===.29||u===.799)
  const w=Math.min(sidePair?2.48:upper?1.50:1.43,width*.088),l=x-w/2
  const surround=upper?C.raised:C.lit
  R(l-.17,z+.13,w+.34,d+.26,surround)
  R(l-.079,z+.055,w+.158,d+.12,C.white);R(l,z,w,d,C.glass)
  R(l+.052,z-.05,w-.105,d*.26,C.glint)
  const splits=sidePair?[.25,.5,.75]:[.5]
  for(const k of splits)R(l+w*k-.042,z,.084,d,C.white)
  R(l,z-d*.32,w,.093,C.white)
  R(l-.18,z-d+.005,w+.36,.12,upper?C.raised:C.dark)
  R(l-.19,z-d+.064,w+.38,.057,C.lit)
  if(upper){
   R(l-.18,z+.20,w+.36,.088,C.dark)
   R(l-.32,z+.33,w+.64,.15,C.lit)
   R(l-.26,z+.24,w+.52,.063,C.raised)
   for(const e of [-1,1])R(x+e*(w/2+.065)-.06,z+.075,.11,d-.11,C.lit)
   for(const e of [-1,1]){
    const q=x+e*w*.39
    shape([[q-.14,z-d-.15],[q+.14,z-d-.15],[q+.098,z-d-.38],[q-.098,z-d-.38]],C.raised)
   }
   if(s>2.4){
    // Visible winter foliage reads as the real window boxes, not invented lights.
    R(l+.16,z-d+.082,w-.32,.11,tone('#74493d'))
    for(let i=0;i<5;i++){
     const q=l+.24+i*(w-.48)/4
     ellipse(q*s,-(z-d+.16)*s,.15*s,.115*s,tone(i%2?'#475840':'#53624f'))
     if(i%2===0)ellipse(q*s,-(z-d+.205)*s,.078*s,.042*s,tone('#7f4143'))
    }
   }
  }
 }
 for(const u of bays){
  windowAt(u,true)
  if(u!==townHallDoorOffset)windowAt(u,false)
  const x=u*width
  if(u===.29||u===.799){
   shape([[x-1.42,7.53],[x+1.42,7.53],[x,7.94]],C.raised)
   line([[x*s-1.42*s,-7.53*s],[x*s,-7.94*s],[x*s+1.42*s,-7.53*s]],C.lit,.09*s)
  }else{
   R(x-.68,7.92,1.36,.34,C.raised)
   R(x-.52,7.84,1.04,.20,C.dark)
   R(x-.48,7.78,.96,.12,C.face)
  }
 }
 if(s>=2.15)for(let i=0;i<bays.length-1;i++){
  const mid=(bays[i]+bays[i+1])*.5*width
  wreath(a,mid*s,-7.75*s,1.10*s,.77*s,C.lit,C.raised)
 }
 // Quoins frame the historic facade but not the newer narrow glass link.
 for(const edge of [.121,.985])for(let i=0;i<11;i++){
  const w=i%2?.54:.38,x=edge*width+(edge<.5?0:-w)
  R(x,4.56+.31*i,w,.28,C.raised);R(x,4.56+.31*i,w,.045,C.lit)
 }
 // Contemporary narrow glass connector, like the existing model.
 const X=.022*L,D=.084*L
 box(X,-h+.28*s,D,h-.44*s,tone('#685950'))
 for(let u=0;u<4;u++)for(let v=0;v<8;v++){
  box(X+u*D/4+.058*s,-h+.39*s+v*(h-.55*s)/8,D*.25-.116*s,(h-.66*s)/8-.077*s,tone(v%2?'#46515b':'#657277'))
 }
 // Portal and its keystone mascaron are centered on the *door*, not the gable.
 R(doorLeft-.19,4.10,door+.38,4.10,C.lit)
 R(doorLeft-.10,4.00,door+.20,4.00,C.dark)
 R(doorLeft,3.98,door,3.98,C.wood)
 R(doorLeft+.083,3.89,door-.166,1.19,tone('#414c54'))
 for(const i of [-1,1])R(portal+i*.48-.045,3.89,.09,.74,C.woodLight)
 R(doorLeft+.07,3.14,door-.14,.39,tone('#493633'))
 R(doorLeft+.07,3.15,door-.14,.064,C.woodLight)
 if(s>1.45){
  c.textAlign='center';c.font='bold '+Math.max(3,.29*s)+'px serif';c.fillStyle=C.white
  c.fillText('MĚSTSKÝ ÚŘAD',portal*s,-2.83*s,(door-.28)*s)
 }
 for(const [u,w] of [[.031,.125],[.18,.306],[.514,.306],[.844,.125]]){
  R(doorLeft+u*door,2.63,w*door,2.23,tone('#465158'))
  R(doorLeft+u*door,2.55,w*door,.14,tone('#596870'))
  R(doorLeft+u*door,.99,w*door,.10,C.woodLight)
 }
 for(const d of [-1,1]){
  R(portal+d*.12-.023,1.47,.046,.30,C.white)
  R(portal+d*.45-.23,1.02,.46,.042,tone('#b0a698'))
 }
 paintStateArms(a,portal*s,-3.88*s,.50*s,.59*s)
 shape([[portal-.36,4.22],[portal-.42,4.54],[portal-.31,4.79],[portal+.31,4.79],[portal+.42,4.54],[portal+.36,4.22]],C.raised)
 if(s>=2){
  ellipse(portal*s,-4.55*s,.24*s,.249*s,C.lit)
  shape([[portal-.17,4.41],[portal+.17,4.41],[portal+.12,4.30],[portal,4.265],[portal-.12,4.30]],C.face)
 }
 if(s>=4.6){
  for(const d of [-1,1]){
   ellipse((portal+d*.079)*s,-4.58*s,.039*s,.021*s,C.dark)
   ellipse((portal+d*.245)*s,-4.69*s,.094*s,.065*s,C.face)
  }
  R(portal-.063,4.43,.126,.024,C.dark)
 }
}
