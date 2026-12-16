import {init,render} from './render.js'
let ctx
self.onmessage=({data})=>{
 try{
  if(data.init){ctx=init(data.init);return}
  let t=performance.now(),{canvas,...payload}=render(ctx,data)
  const bitmap=canvas.transferToImageBitmap()
  const transfer=[bitmap]
  if(payload.picks)transfer.push(payload.picks.hit.buffer)
  if(payload.water?.mask)transfer.push(payload.water.mask.bits.buffer)
  if(payload.depth)transfer.push(payload.depth.buffer)
  if(payload.tiles)transfer.push(payload.tiles.max.buffer)
  postMessage({...payload,bitmap,ms:performance.now()-t},transfer)
 }catch(e){postMessage({error:String(e),trace:e.stack})}
}
