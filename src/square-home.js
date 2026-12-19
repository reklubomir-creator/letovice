import {clamp} from './geo.js'

// Use the actual canvas size, not the device model or the user agent.
// This catches a compact unfolded panel as well as comparable tablet windows.
export function squareHomeFrame(w,h,home){
 const aspect=w/Math.max(1,h)
 const wide=w>=500&&w<=1120&&h>=500&&aspect>=.72&&aspect<=1.75
 if(!wide)return {wide,q:0,x:home.x,y:home.y,up:home.up||0,z:clamp(w/(w<650?76:168),5.2,10.5)}
 // The square runs diagonally toward the river. Reserve space to the right
 // for the tools and at top/bottom for the search and shortcuts.
 const z=clamp(Math.min((w-116)/228,(h-164)/133),1.75,4.35)
 return {wide,q:3.88,x:-4,y:-13,up:0,z}
}

export function refitSquareHome(previous,next){
 if(previous.wide!==next.wide)return true
 if(!next.wide)return false
 return Math.abs(previous.z-next.z)>=.12
}
