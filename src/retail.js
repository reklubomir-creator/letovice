// Fixed world edges, facing the forecourt. Geometry estimated from ČÚZK
// orthophotos and Valmont's opening photo, 2026-10-09. No image assets.
export const shopFronts=new Map([
 [570907968,[3,6]],[640382219,[1,2]],[113988594,[3]],[113989527,[11]],[273805369,[6]]
])
export function retailRoof(b){
 const ring=b.rings[0],pts=ring.map(([x,y])=>[x,y,0])
 const ridge=(a,b)=>pts.push([(ring[a][0]+ring[b][0])/2,(ring[a][1]+ring[b][1])/2,4.7])-1
 let planes
 if(b.id===640382219&&ring.length===4){
  const u=ridge(3,0),v=ridge(1,2)
  planes=[[0,1,v,u],[2,3,u,v],[1,2,v],[3,0,u]]
 }else if(b.id===570907968&&ring.length===14){
  const u=ridge(0,1),v=ridge(2,3),w=ridge(9,10)
  const k=pts.push([(ring[4][0]+ring[13][0])/2,(ring[4][1]+ring[13][1])/2,4.7])-1
  planes=[[1,2,v,u],[3,4,13,0,u,v],[0,1,u],[2,3,v],[13,4,k],[4,5,w,k],[8,9,w,5],[10,11,12,13,k,w],[9,10,w],[5,6,7,8]]
 }else return b.roof
 return [pts.flatMap(p=>p.map(t=>t*10)),planes]
}
export function retailWall(a,b,j,L,h,len){
 const {s,c,box}=a,k=b.kind,front=shopFronts.get(b.id)?.includes(j)
 const red='#9c3032',milk='#fff2de',glass=a.t>.18&&a.activity.hour>=7&&a.activity.hour<19?'#b89664':'#496273'
 const trim=k==='albert'?'#225890':k==='coop'?'#cf6727':red
 box(0,-h,L,.21*s,trim)
 box(0,-.52*s,L,.52*s,'#857974')
 if(!front||len<5)return
 const sign=(text,x,y,w,H,bg,color)=>{
  box(x-w/2,y,w,H,bg)
  if(s<1.6)return
  c.fillStyle=color;c.font='bold '+Math.max(2,H*.63)+'px sans-serif';c.textAlign='center'
  c.fillText(text,x,y+H*.75,w*.9)
 }
 const valmont=k==='retail-east'&&j===1
 const door=(x,W)=>{
  const top=2.48*s
  box(x-W/2-.14*s,-top-.15*s,W+.28*s,top+.15*s,valmont?red:'#8e989e')
  box(x-W/2,-top,W,top,glass)
  for(const u of [.04,.38,.62,.96])box(x+(u-.5)*W,-top,.13*s,top,valmont?red:'#d2dbdc')
  box(x-W/2,-top*.72,W,.09*s,'#abc3c7')
  box(x-W/2,-.12*s,W,.12*s,trim)
  box(x-W*.6,-top-.28*s,W*1.2,.19*s,'#fbedd5')
 }
 if(valmont){
  const X=L*.70,W=7.6*s
  door(X,W)
  sign('TABÁK    Valmont',X,-3.22*s,W,.63*s,'#28232a',milk)
  const boards=[['PENNY','#b3222b',milk],['KiK','#ead8be','#ac2928'],['teta','#812b27',milk],['Valmont','#302633',milk]]
  boards.forEach(([name,bg,fg],i)=>sign(name,L*.49+(i-1.5)*2.12*s,-h+.12*s,1.99*s,1.43*s,bg,fg))
  return
 }
 const name=k==='retail-east'?'teta':k==='penny'&&j===3?'KiK':k==='penny'?'PENNY':k==='albert'?'albert':'COOP'
 const X=L*.5,W=Math.min(7.5*s,L*.6)
 door(X,W)
 sign(name,X,-Math.min(h-.31*s,4.11*s),Math.min(5.5*s,L*.7),.93*s,trim,k==='albert'?'#ffde65':milk)
}
