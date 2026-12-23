import {adventOrigin} from './advent-online.js'
export function mergeGallery(fixed,data,addresses,square){
 const result=new Map(fixed),names=new Map(addresses.map(a=>[a.name+'\0'+a.sub,a]))
 const ticket=data?.ticket&&/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(data.ticket)?'?ticket='+encodeURIComponent(data.ticket):''
 for(const item of Array.isArray(data?.windows)?data.windows.slice(0,24):[]){
  if(!Number.isInteger(item.day)||item.day<1||item.day>24)continue
  const house=item.day===24&&item.place==='namesti'?square:names.get(item.address+'\0'+item.part)
  if(!house||item.day!==24&&!item.hasPhoto)continue
  const base=adventOrigin+'/api/gallery/photo/'+item.day+'/'
  result.set(item.day,{...result.get(item.day),day:item.day,house,gallery:true,alt:'Adventní okénko '+item.day,photoUrl:item.hasPhoto?base+'window'+ticket:null,hintUrl:item.hasHint?base+'hint'+ticket:null})
 }
 return result
}
export async function fetchGallery(password=null){
 const options={credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(10000)}
 if(password!==null)Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})})
 const response=await fetch(adventOrigin+'/api/gallery',options)
 const data=await response.json()
 if(!response.ok)throw Error(data.error||'Galerie se nepodařila načíst.')
 return data
}
