const key='vl.ownerBadge.v1',pending='vl.ownerBadge.pending.v1'
export const badgeNumber=count=>Number.isSafeInteger(count)&&count>0?count>99?'99+':String(count):''
export function badgeClient(endpoint,onChange,{storage,request=fetch,now=()=>Date.now(),site=location.origin}={}){
 if(!storage)try{storage=globalThis.sessionStorage}catch{}
 storage??={getItem:()=>null,setItem:()=>{throw Error('storage')},removeItem:()=>{}}
 let token=null,count=null,serial=0,busy=false,timer=null
 const notify=()=>onChange({connected:!!token,count})
 const expiry=()=>Number(token?.split('.')[1]||0)
 function remove(){serial++;token=null;count=null;busy=false;clearTimeout(timer);try{storage.removeItem(key)}catch{}notify()}
 try{token=storage.getItem(key)}catch{}
 if(!token||!(/^(custom|pages)\.\d{13}\.[\w-]{43}\.[\w-]{43}$/.test(token))||expiry()<=now()){token=null;try{storage.removeItem(key)}catch{}}
 async function refresh(){
  if(!token||expiry()<=now()){if(token)remove();else notify();return}
  if(busy)return
  busy=true;const rev=serial,credential=token
  try{
   const r=await request(endpoint,{credentials:'omit',cache:'no-store',redirect:'error',headers:{Authorization:'Bearer '+credential}})
   if(rev!==serial)return
   if(r.status===401||r.status===403){remove();return}
   if(!r.ok)throw Error('count')
   const body=await r.json();if(rev!==serial)return
   if(expiry()<=now()){remove();return}
   if(!Number.isSafeInteger(body.count)||body.count<0)throw Error('bad count')
   count=body.count;notify()
  }catch{if(rev===serial){count=null;notify()}}
  finally{if(rev===serial)busy=false}
 }
 function connect(hash){
  const dest=site==='https://letovice.lubarek.cz'?'custom':site==='https://reklubomir-creator.github.io'?'pages':null
  if(!dest)return null
  const state=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('')
  try{storage.setItem(pending,JSON.stringify({state,time:now(),hash}))}catch{return null}
  return new URL('/badge/connect?'+new URLSearchParams({badge:dest,badgeState:state}),endpoint).href
 }
 async function disconnect(){
  const previous=token;remove()
  if(previous)try{await request(endpoint,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',headers:{Authorization:'Bearer '+previous}})}catch{}
 }
 function start(){if(token){timer=setTimeout(remove,Math.max(0,expiry()-now()));refresh()}else notify()}
 return {start,refresh,connect,disconnect,hasToken:()=>!!token}
}
