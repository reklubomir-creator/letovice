import {alignment,fitRails} from './rail.js'
import {transportDetails} from './topology.js'
import {surface,artist,relief,finish} from './paint.js'
import {ground} from './ground.js'
import {buildings} from './buildings.js'
import {camera,cityData,terrain} from './geo.js'
import {withFuture} from './future.js'
import {prepareBuildingTypes} from './building-types.js'
export function init({city,sq,reg,local,forest}){
 let trees=new Int16Array(forest.slice(0))
 for(let j=2;j<trees.length;j++)trees[j]+=trees[j-2]
 const data=prepareBuildingTypes(cityData(city,sq)),height=terrain(reg,local)
 data.transport=transportDetails(data.lines,data.props)
 fitRails(data.lines,data.tracks.map(track=>alignment(track,height)))
 return {data,futureData:withFuture(data),trees,height}
}
export function render(ctx,spec){
 const canvas=surface(spec.w,spec.h),a=artist(canvas,camera(ctx.height,spec.q),spec)
 const data=spec.future?ctx.futureData:ctx.data
 relief(a);ground(a,data,ctx.trees);buildings(a,data)
 if(data.scope)for(const poly of data.scope)for(const ring of poly){
  const pts=ring.map(p=>a.point(...p))
  a.line([...pts,pts[0]],'#8b9db4',Math.max(1,a.s*.4),[5,5])
 }
 a.objects.sort((a,b)=>a.y-b.y)
 for(let o of a.objects)o.draw()
 if(!spec.preview)finish(a)
 const {hits,lights,smoke,water}=a
 return {canvas,hits,lights,smoke,water,spec,picks:a.zbuf?.picks()}
}
