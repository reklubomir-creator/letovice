// Orthographic visibility for adjoining buildings. At equal projected (x,y)
// the point with greater projected elevation is in front. Scan each polygon
// into the shared buffer and clip its texture to its visible spans.
export function makeDepth(w,h){
 const levels=new Float32Array(w*h).fill(-Infinity),owners=new Int32Array(w*h)
 let paths=[null],ids=[0],counter=0
 function face(building,vertices){
  let low=h,high=0,left=w,right=0
  for(const [x,y] of vertices){if(y<low)low=y;if(y>high)high=y;if(x<left)left=x;if(x>right)right=x}
  if(high<0||low>=h||left>=w||right<0||vertices.length<3)return 0
  const key=++counter
  ids[key]=building
  const crossings=[]
  for(let row=Math.max(0,Math.ceil(low-.5)),end=Math.min(h,Math.ceil(high-.5));row<end;row++){
   const y=row+.5
   crossings.length=0
   let A=vertices.at(-1)
   for(const B of vertices){
    if((A[1]>y)!==(B[1]>y)){
     const t=(y-A[1])/(B[1]-A[1])
     crossings.push([A[0]+(B[0]-A[0])*t,A[2]+(B[2]-A[2])*t])
    }
    A=B
   }
   if(crossings.length===2&&crossings[1][0]<crossings[0][0])crossings.reverse()
   else if(crossings.length>2)crossings.sort((a,b)=>a[0]-b[0])
   for(let j=0;j+1<crossings.length;j+=2){
    let [x,z]=crossings[j],[X,Z]=crossings[j+1],step=(Z-z)/(X-x||1)
    let from=Math.max(0,Math.ceil(x-.5)),to=Math.min(w,Math.ceil(X-.5))
    z+=(from+.5-x)*step
    for(let i=row*w+from,last=row*w+to;i<last;i++,z+=step){
     if(z>=levels[i]){levels[i]=z;owners[i]=key}
    }
   }
  }
  return key
 }
 function finish(){
  for(let y=0;y<h;y++){
   let start=y*w
   for(let x=0;x<w;){
    const first=x,id=owners[start+x++]
    while(x<w&&owners[start+x]===id)x++
    if(!id)continue
    if(!paths[id])paths[id]=new Path2D()
    paths[id].rect(first,y,x-first,1)
   }
  }
 }
 function paint(c,k,draw){
  if(k===undefined){draw();return}
  if(!paths[k])return
  c.save();c.clip(paths[k]);draw();c.restore()
 }
 // Compressed pick grid at two-pixel intervals, avoiding transferring a
 // full-resolution buffer and thousands of wall paths to the main thread.
 function picks(){
  const stride=Math.ceil(w/2),hit=new Int32Array(stride*Math.ceil(h/2))
  for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)hit[(y>>1)*stride+(x>>1)]=ids[owners[y*w+x]]
  return {hit,stride}
 }
 function sprite({left,top,w:sw,h:sh,y,rgba}){
  for(let j=Math.max(0,-top);j<Math.min(sh,h-top);j++){
   for(let i=Math.max(0,-left);i<Math.min(sw,w-left);i++){
    if(rgba[(j*sw+i)*4+3]<128)continue
    const row=top+j,k=row*w+left+i,z=y-row-.5
    if(z>levels[k])levels[k]=z
   }
  }
 }
 return {face,finish,paint,picks,levels,sprite,at:(x,y)=>ids[owners[Math.floor(y)*w+Math.floor(x)]]}
}

// Conservative tile maxima of ground depth. A sprite entirely in front of
// these tiles needs no clip path; partial/occluded sprites retain exact clipping.
export const DEPTH_TILE=16
export function depthTiles(levels,w,h){
 const stride=Math.ceil(w/DEPTH_TILE),rows=Math.ceil(h/DEPTH_TILE)
 const max=new Float32Array(stride*rows).fill(-Infinity)
 for(let ty=0;ty<rows;ty++)for(let tx=0;tx<stride;tx++){
  let peak=-Infinity
  const x0=tx*DEPTH_TILE,x1=Math.min(w,x0+DEPTH_TILE),y0=ty*DEPTH_TILE,y1=Math.min(h,y0+DEPTH_TILE)
  for(let y=y0;y<y1;y++){
   const row=y*w,offset=y+.5
   for(let x=x0;x<x1;x++){const v=levels[row+x]+offset;if(v>peak)peak=v}
  }
  max[ty*stride+tx]=peak
 }
 return {max,stride}
}
export function clearDepthTiles(tiles,x0,y0,x1,y1,front){
 if(!tiles||x0>=x1||y0>=y1)return false
 const {max,stride}=tiles
 for(let y=Math.floor(y0/DEPTH_TILE);y<=Math.floor((y1-1)/DEPTH_TILE);y++)
  for(let x=Math.floor(x0/DEPTH_TILE);x<=Math.floor((x1-1)/DEPTH_TILE);x++)
   if(max[y*stride+x]>front-.001)return false
 return true
}
