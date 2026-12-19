// Orthophoto: bays on the north edge of the Čapkova courtyard (not
// on the nursery side) and on the west side of the SŠ workshop by Spektrum.
const north=-Math.PI/2+.025,east=-.17
const corners=(x,y,a,l,w)=>[[-l,-w],[l,-w],[l,w],[-l,w]].map(([u,v])=>
 [x+Math.cos(a)*u-Math.sin(a)*v,y+Math.sin(a)*u+Math.cos(a)*v])
const cap=[-33.20,-30.58,-27.72,-24.86,-18.05,-15.27,-12.49].map(x=>[x,83.8,north])
const spektrum=Array.from({length:5},(_,i)=>{
 const y=383.2+2.92*i
 return [-196.6+8.1*(y-357.3)/46.8-3.28,y,east]
})
export const schoolParking=[
 {id:-802011,ring:[[-35,80.8],[-11.0,80.8],[-11.0,86.8],[-35,86.8]],bays:cap},
 {id:-1069025,ring:[[-198.58,382.05],[-193.06,381.10],[-190.25,396.25],[-195.90,397.23]],bays:spektrum}
]
export const schoolBayMarkings=schoolParking.flatMap(l=>l.bays.map(([x,y,a])=>corners(x,y,a,2.52,1.31)))
