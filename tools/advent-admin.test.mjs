import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../advent-admin/worker.mjs'
const origin='https://advent.example'
const env={GITHUB_CLIENT_ID:'test',GITHUB_CLIENT_SECRET:crypto.randomUUID()}
const call=(path,options={},config=env)=>worker.fetch(new Request(origin+path,options),config)
test('Advent admin refuses writes without configuration, identity or matching origin',async()=>{
 assert.equal((await call('/health',{},{})).status,200)
 assert.equal((await call('/login',{},{})).status,503)
 for(const method of ['POST','PUT','PATCH','DELETE']){
  assert.equal((await call('/windows',{method,headers:{origin}})).status,401)
  assert.equal((await call('/windows',{method,headers:{origin:'https://other.example'}})).status,403)
 }
})
test('Advent login binds OAuth state and PKCE, accepts only the owner and expires',async t=>{
 let id=1,scope='',challenge
 const api=t.mock.method(globalThis,'fetch',async(url,options)=>{
  assert.equal(options.redirect,'manual')
  if(url==='https://github.com/login/oauth/access_token'){
   const v=options.body.get('code_verifier')
   challenge=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v))).toString('base64url')
   return Response.json({access_token:'mock-credential',scope})
  }
  assert.equal(url,'https://api.github.com/user')
  assert.equal(options.headers.Authorization,'Bearer mock-credential')
  return Response.json({id})
 })
 const start=await call('/login')
 const params=new URL(start.headers.get('Location')).searchParams
 const flow=start.headers.get('Set-Cookie').split(';')[0]
 const complete=state=>call('/callback?code=test&state='+state,{headers:{cookie:flow}})
 assert.equal((await complete('wrong')).status,403)
 assert.equal(api.mock.callCount(),0)
 const state=params.get('state')
 assert.equal((await complete(state)).status,403)
 assert.equal(challenge,params.get('code_challenge'))
 id=340604736
 scope='repo'
 assert.equal((await complete(state)).status,403)
 scope=''
 const result=await complete(state)
 assert.equal(result.status,303)
 const header=result.headers.getSetCookie().find(s=>s.startsWith('__Host-advent='))
 assert.match(header,/Secure; HttpOnly; SameSite=Lax/)
 assert.ok(!header.includes('mock-credential'))
 const cookie=header.split(';')[0]
 assert.equal((await call('/',{headers:{cookie}})).status,200)
 assert.equal((await call('/',{headers:{cookie:cookie.replace('340604736','340604737')}})).status,401)
 assert.equal((await call('/',{headers:{cookie}}, {...env,GITHUB_CLIENT_SECRET:crypto.randomUUID()})).status,401)
 assert.equal((await call('/windows',{method:'POST',headers:{origin,cookie}})).status,404)
 assert.match((await call('/logout',{method:'POST',headers:{origin,cookie}})).headers.get('Set-Cookie'),/Max-Age=0/)
 const later=Date.now()+901000
 t.mock.method(Date,'now',()=>later)
 assert.equal((await call('/',{headers:{cookie}})).status,401)
})
