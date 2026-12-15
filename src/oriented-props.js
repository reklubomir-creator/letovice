// World-space faces: the camera changes projection, never object heading.
export function faceView(cam,nx,ny){return -cam.S*nx+cam.C*ny}
export function approachNormal(angle,sign){return [sign*Math.cos(angle),sign*Math.sin(angle)]}
export function panel(c,project,cam,x,y,z,nx,ny,width,height,thickness,front,back){
 const facing=faceView(cam,nx,ny),right=[ny,-nx],h=height/2,w=width/2,d=thickness/2
 const p=(u,v,k)=>project(x+right[0]*u+nx*k,y+right[1]*u+ny*k,z-v)
 const poly=(ps,col)=>{c.beginPath();c.moveTo(...ps[0]);for(const pt of ps.slice(1))c.lineTo(...pt);c.closePath();c.fillStyle=col;c.fill()}
 const edge=cam.C*nx+cam.S*ny>0?-w:w
 // Top and visible side remain visible even when the broad face is edge-on.
 poly([p(-w,-h,-d),p(w,-h,-d),p(w,-h,d),p(-w,-h,d)],'#a5a6aa')
 poly([p(edge,-h,-d),p(edge,h,-d),p(edge,h,d),p(edge,-h,d)],'#777b83')
 if(Math.abs(facing)<.015)return
 const side=facing>0?1:-1,k=side*d
 const O=p(0,0,k),U=p(side,0,k),V=p(0,1,k)
 c.save()
 c.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],O[0],O[1])
 try{(side===1?front:back)(c,w,h)}finally{c.restore()}
}
