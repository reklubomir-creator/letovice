import {westSquareHouses} from './west-square-layout.js'
import {northSquareRow} from './north-square-row-layout.js'
import {garland} from './winter.js'

// Confirmed street-facing edges only, away from shop names and glazing.
const showcase=new Map([
 ...[...westSquareHouses].filter(([,m])=>!m.river).map(([id,m])=>[id,{side:m.front,spans:[[.04,.96]],height:.42,sag:.11}]),
 ...Array.from(northSquareRow,([id,m])=>[id,{side:m.front,spans:[[.04,.96]],height:.43,sag:.11}]),
 [113988461,{side:6,spans:[[.56,.96]],height:.44,sag:.11}],
 [113988674,{side:0,spans:[[.04,.96]],height:.49,sag:.18}],
 [113989449,{side:3,spans:[[.04,.96]],height:.46,sag:.16}],
 [113988974,{side:12,spans:[[.04,.96]],height:.55,sag:.18}],
 [113989388,{side:8,spans:[[.04,.96]],height:.49,sag:.17}],
 [113989506,{side:2,spans:[[.04,.96]],height:.49,sag:.17}],
 [113989072,{side:2,spans:[[.035,.965]],height:.48,sag:.11}],
 [113988569,{side:2,spans:[[.035,.965]],height:.46,sag:.11}],
 [113990012,{side:3,spans:[[.035,.956]],height:.43,sag:.11}],
 [113989407,{side:1,spans:[[.15,.42],[.67,.965]],height:.45,sag:.12}],
 [113989852,{side:7,spans:[[.048,.955]],height:.42,sag:.12}],
 [113989184,{side:10,spans:[[.135,.94]],height:.54,sag:.11}],
 [113989493,{side:4,spans:[[.04,.43],[.57,.96]],height:.52,sag:.16}]
])
export const hasSquareFrontGarland=id=>showcase.has(id)
export function squareFrontSegments(id,j,L,h,s){
 const spec=showcase.get(id)
 if(!spec||spec.side!==j||s<1.55)return []
 const y=-h+spec.height*s
 return spec.spans.flatMap(([l,r])=>{
  const n=Math.max(1,Math.round((r-l)*L/(5.8*s)))
  return Array.from({length:n},(_,i)=>[(l+(r-l)*i/n)*L,y,(l+(r-l)*(i+1)/n)*L,y,spec.sag*s,Math.max(4,Math.round((r-l)*L/(n*s)*1.5))])
 })
}
export function drawSquareFrontGarland(a,id,j,L,h){
 for(const args of squareFrontSegments(id,j,L,h,a.s))garland(a,...args)
}
