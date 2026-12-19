import {mix} from './palette.js'

// Address RÚIAN 2029723. The east neighbour of the bakery, not the corner house.
export const square679={
 id:113989449,south:3,eave:6.25,roofScale:.57,
 windows:[.247,.526,.804],
 source:'https://www.google.com/maps/@?api=1&map_action=pano&pano=V-RojZtf3sawuhWb1qFZlA&heading=67',
 cadastre:'https://vdp.cuzk.gov.cz/vdp/ruian/adresnimista/2029723',
 // Photo shows a clear paved strip behind the parking row. Approximate,
 // no street or parking centerlines moved.
 walk:[[93.43,-27.86],[106.96,-30.26],[107.25,-28.45],[93.70,-26.32]]
}
export function drawSquare679Facade(a,{j,L,h,shade}){
 const {P,s,box}=a, tone=c=>mix(c,P.shadow,shade),front=j===square679.south
 const gray=tone('#e3e1da'),base=tone('#624748'),brace=tone('#b8b3a5')
 box(0,-h,L,h,gray)
 box(0,-.32*s,L,.32*s,base)
 box(0,-h,L,.14*s,tone('#8a7163'))
 if(!front)return
 // Exactly three white multi-pane windows at each floor; the street
 // facade has no doorway, shop front, projecting bay or shutters.
 for(const [floor,f] of [.57,.20].entries())for(const [i,t] of square679.windows.entries()){
  const X=t*L,Y=-h+h*f,W=s*(floor===0?2.16:2.05),H=s*(floor===0?1.29:1.33)
  box(X-W/2-.055*s,Y-.045*s,W+.11*s,H+.10*s,brace)
  box(X-W/2,Y,W,H,tone('#f2f0e9'))
  box(X-W/2+.088*s,Y+.075*s,W-.176*s,H-.15*s,tone(floor===0?'#586772':'#596970'))
  for(const off of [-.16,.19])box(X+W*off-.029*s,Y,.058*s,H,tone('#f0eee6'))
  if(s>2.5)box(X+W*.21,Y+.13*s,W*.16,H*.69,tone(i%2?'#a2a3a0':'#89929a'))
  box(X-W/2-.09*s,Y+H+.032*s,W+.18*s,.079*s,tone('#a9a69d'))
 }
 box(L-.10*s,-h,.092*s,h,tone('#775450'))
}
