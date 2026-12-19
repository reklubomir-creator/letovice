import {drawRybnikyNativity} from './rybniky-nativity.js'
import {applyStreetObjects} from './osm-street-objects.js'
import {parkedVehicles} from './vehicle-life.js'
import {depthTiles} from './depth.js'
import {alignment,fitRails} from './rail.js'
import {prepareCity,transportDetails,furnitureClearance} from './topology.js'
import {surface,artist,relief,finish} from './paint.js'
import {ground} from './ground.js'
import {drawSquareBridgeLights} from './square-bridges.js'
import {buildings,special} from './buildings.js'
import {buildingAttributes as mappedAttributes} from './osm-buildings.js'
import {camera,terrain} from './geo.js'
import {withFuture} from './future.js'
import {prepareBuildingTypes,manualBuildingProfile} from './building-types.js'
export function init({city,sq,reg,local,forest,buildingAttributes}){
 let trees=new Int16Array(forest.slice(0))
 for(let j=2;j<trees.length;j++)trees[j]+=trees[j-2]
 const data=prepareBuildingTypes(prepareCity(city,sq,buildingAttributes?.transport?.levels)),height=terrain(reg,local)
 if(buildingAttributes?.schema===1)for(const b of data.buildings){
  const entry=buildingAttributes.buildings?.[b.id]
  if(!entry||special.has(b.id)||manualBuildingProfile(b.id))continue
  const source=b.profile?.flat?{...b,roof:[]}:b
  b.osm=mappedAttributes(source,entry)
 }
 data.transport=transportDetails(data.lines,data.props,data.buildings,data.zones)
 applyStreetObjects(data,buildingAttributes?.streetObjects)
 if(buildingAttributes?.streetObjects?.spaces?.length)data.parkingMarkings=parkedVehicles(data).filter(p=>p.mappedRing).map(p=>p.mappedRing)
 data.furnitureClearance=furnitureClearance(data.lines,data.transport.crossings,data.buildings,data.zones,[...data.transport.lamps,...[[-43,-3],[-12,-14],[-5,4],[33,-2],[-54,3]].map(p=>({p}))])
 fitRails(data.lines,data.tracks.map(track=>alignment(track,height)))
 return {data,futureData:withFuture(data),trees,height}
}
export function render(ctx,spec){
 const canvas=surface(spec.w,spec.h),a=artist(canvas,camera(ctx.height,spec.q),spec)
 const data=spec.future?ctx.futureData:ctx.data
 relief(a);ground(a,data,ctx.trees);drawSquareBridgeLights(a,data.lines);buildings(a,data)
 if(!spec.future)drawRybnikyNativity(a)
 a.objects.sort((a,b)=>a.y-b.y)
 for(let o of a.objects)o.draw()
 if(!spec.preview)finish(a)
 const {hits,lights,smoke,water}=a
 if(a.zbuf)for(const {id,faces} of a.surfacePicks||[])for(const face of faces)a.zbuf.face(id,face)
 const picks=a.zbuf?.picks()
 if(a.zbuf)for(const {y,ps} of a.occluders||[])a.zbuf.face(0,ps.map(([x,v])=>[x,v,y-v]))
 if(a.zbuf)for(const face of a.staticDepthFaces||[])a.zbuf.face(0,face)
 if(a.zbuf)for(const face of a.garlandFaces||[])a.zbuf.face(0,face)
 if(a.zbuf)for(const mask of a.spriteMasks||[])a.zbuf.sprite(mask)
 // Keep the building pick grid separate from vegetation and street furniture.
 const depth=a.zbuf?.levels
 return {canvas,hits,lights,smoke,water,spec,picks,depth,tiles:depth?depthTiles(depth,spec.w,spec.h):null}
}
