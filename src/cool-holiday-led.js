// Cold blue-white LED strands based on the 23 Dec 2026 photos.
// Distinct from the amber market lights; no runtime timers or asset loads.
export function coolLed(a,x,y,r=.065*a.s){
 const lit=(a.t??0)>.16,R=Math.max(lit?.57:.28,r)
 if(lit)a.glow?.(x,y,Math.max(1.7,R*4.4),'#438fff',Math.min(.46,.20+.26*a.t))
 a.ellipse?.(x,y,R,R,lit?'#c6e8ff':'#a6b0bd')
}
export function coldStrand(a,pts,r=.055*a.s){
 if(pts.length<2)return
 a.line(pts,(a.t??0)>.16?'#406081':'#596461',Math.max(.4,.018*a.s))
 for(const [x,y] of pts)coolLed(a,x,y,r)
}
