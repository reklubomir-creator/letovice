import {mix} from './palette.js'
export const square150={
 id:113988461,neighbour:113988674,levels:1,eave:3.58,south:6,west:7,pinkFraction:.5,
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=dkOQD6CIv-cTTACO3ggdAw&heading=8',
 corner:'https://www.google.com/maps/@?api=1&map_action=pano&pano=syUuiHkQvDNT622F18iUkA&heading=50'
}
export function drawSquare150Facade(a,{j,L,h,shade}){
 const {P,s,box,line,c}=a
 const tone=col=>mix(col,P.shadow,shade),salmon=tone('#c78c7d'),cream=tone('#e3d6bc')
 const base=tone('#744b4e'),glass=tone('#475561'),walnut=tone('#513e3e'),white=tone('#e9e9df'),edge=tone('#79645d')
 box(0,-.52*s,L,.52*s,base)
 box(0,-h,L,.14*s,edge)
 if(j===square150.south){
  const half=L*square150.pinkFraction
  box(0,-h+.14*s,half,h-.66*s,salmon)
  box(half,-h+.14*s,L-half,h-.66*s,cream)
  box(0,-h+.14*s,L,.13*s,tone('#b09685'))
  box(0,-.61*s,half,.08*s,tone('#93615f'))
  box(half,-.59*s,L-half,.07*s,tone('#9a7865'))
  const shopPane=(f,y,w,h,menu)=> {
   const x=f*half,ww=w*half
   box(x-ww/2-.055*s,y-.055*s,ww+.11*s,h+.11*s,walnut)
   box(x-ww/2,y,ww,h,glass)
   box(x-.04*s,y,.08*s,h,tone('#a6a7a5'))
   box(x-ww*.45,y+h*.54,ww*.9,.05*s,tone('#737b7d'))
   if(menu&&s>2){
    box(x-ww*.42,y+.12*s,ww*.32,h*.82,tone('#e5debd'))
    box(x-ww*.38,y+.21*s,ww*.24,h*.09,tone('#af584a'))
    for(let i=0;i<5;i++)box(x-ww*.38,y+(.44+i*.18)*s,ww*.24,.033*s,tone('#756152'))
   }
  }
  shopPane(.22,-h*.70,.34,h*.49,true)
  shopPane(.64,-h*.69,.21,h*.48,false)
  shopPane(.875,-h*.69,.20,h*.48,false)
  const door=.48*half,D=.108*half
  box(door-D/2-.056*s,-h*.72,D+.112*s,h*.72,walnut)
  box(door-D*.40,-h*.68,D*.80,h*.51,glass)
  box(door-D*.40,-h*.30,D*.80,.045*s,white)
  box(door+D*.24,-h*.33,.064*s,.13*s,white)
  box(door-D*.57,-.105*s,D*1.14,.095*s,tone('#a69386'))
  const signX=half*.15,signW=half*.65,signH=.38*s,signY=-h+.27*s
  box(signX,signY,signW,signH,tone('#251f25'))
  if(s>2.4){
   c.fillStyle='#e7e5df';c.font='bold '+(.25*s)+'px sans-serif';c.textAlign='left';c.textBaseline='middle'
   c.fillText('KEBAB',signX+signW*.18,signY+signH*.53,signW*.34)
   c.fillStyle='#d26460';c.fillText('HOUSE',signX+signW*.53,signY+signH*.53,signW*.39)
  }
  const ornamental=(f)=>{
   const x=half+(L-half)*f,W=(L-half)*.32,Y=-h*.60,D=h*.38
   box(x-W/2-.10*s,Y-.11*s,W+.2*s,D+.24*s,tone('#b8ab96'))
   box(x-W/2,Y,W,D,white)
   for(let j=0;j<3;j++)box(x-W/2+W*(j+.11)/3,Y+.08*s,W*.77/3,D-.17*s,glass)
   box(x-W*.53,Y+D,W*1.06,.09*s,tone('#a49587'))
  }
  ornamental(.26);ornamental(.72)
  box(half,-h*.87,L-half,.07*s,tone('#bdac94'))
  if(s>2){
   for(const f of [.11,.24,.34,.61,.72,.83]){const x=half+(L-half)*f;line([[x-.06*s,-h*.78],[x+.06*s,-h*.78]],tone('#bdad98'),.07*s)}
   for(const f of [.21,.27,.68,.74])box(half+(L-half)*f,-h*.91,.15*s,.115*s,tone('#776358'))
  }
 }else if(j===square150.west){
  const last=L*.25
  box(0,-h+.14*s,L-last,h-.66*s,tone('#d6c6a5'))
  box(L-last,-h+.14*s,last,h-.66*s,tone('#a8a9a8'))
  box(L-last*.86,-h*.66,last*.77,h*.42,walnut)
  box(L-last*.81,-h*.62,last*.67,h*.31,glass)
  box(L-last*.47,-h*.62,.057*s,h*.31,tone('#b0b4b1'))
  if(s>3)for(let k=1;k<=8;k++){const x=L-last*k/9;line([[x,-h+.2*s],[x,-h*.70]],tone('#929695'),.045*s)}
  for(const f of [.32,.58]){const x=L*f;box(x-.37*s,-h*.58,.74*s,.86*s,walnut);box(x-.27*s,-h*.55,.54*s,.67*s,glass)}
 }
}

export function drawSquare150Chimney(a,b){
 if(!b.pts?.[11]||a.s<1.10)return
 const {s,P,box}=a,[x,y,z]=b.pts[11],brick=mix('#78504a',P.shadow,a.t*.32)
 const left=x-.31*s,top=y-1.11*s,w=.62*s,h=1.13*s
 box(left,top,w,h,brick)
 box(left-.05*s,top-.10*s,w+.10*s,.17*s,mix('#775d55',P.ink,.20))
 box(left-.05*s,top-.13*s,w+.10*s,.055*s,P.snow)
 ;(a.occluders??=[]).push({y:y+z,ps:[[left,top-.13*s],[left+w,top-.13*s],[left+w,y],[left,y]]})
}
