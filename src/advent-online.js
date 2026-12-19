export const adventOrigin='https://letovice-advent.rek-lubomir.workers.dev'
export function mergePublishedWindows(fixed,items,addresses){
 const result=new Map(fixed),names=new Map()
 for(const address of addresses){
  const key=address.name+'\0'+address.sub
  names.set(key,names.has(key)?null:address)
 }
 for(const item of Array.isArray(items)?items.slice(0,24):[]){
  if(!item||!Number.isInteger(item.day)||item.day<1||item.day>24||typeof item.alt!=='string'||!item.alt||item.alt.length>200||
   typeof item.address!=='string'||typeof item.part!=='string'||typeof item.rev!=='string'||!/^[a-f0-9-]{36}$/.test(item.rev)||
   !Number.isInteger(item.count)||item.count<1||item.count>4)continue
  const house=names.get(item.address+'\0'+item.part)
  if(!house)continue
  const urls=Array.from({length:item.count},(_,i)=>adventOrigin+'/api/photos/'+item.day+'/'+item.rev+'/'+i)
  if(item.paired===1&&urls.length!==2)continue
  result.set(item.day,{...item,house,urls,...(item.paired===1?{hintUrl:urls[1]}:{})})
 }
 return result
}
