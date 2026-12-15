import {init,render} from './render.js'
let ctx
self.onmessage=({data})=>{
 try{
  if(data.init){ctx=init(data.init);return}
  let t=performance.now(),{canvas,...payload}=render(ctx,data)
  const bitmap=canvas.transferToImageBitmap()
  postMessage({...payload,bitmap,ms:performance.now()-t},payload.picks?[bitmap,payload.picks.hit.buffer]:[bitmap])
 }catch(e){postMessage({error:String(e),trace:e.stack})}
}
