// Jednorázové založení nového veřejného repozitáře. Do existujícího nezapisuje.
import {execFileSync,spawnSync} from 'node:child_process'
import {mkdtempSync,rmSync,readFileSync,cpSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const owner='reklubomir-creator',repo=owner+'/letovice',api='repos/'+repo
const env={...process.env,GH_HOST:'github.com'}
const run=(exe,args,cwd=process.cwd())=>execFileSync(exe,args,{cwd,env,encoding:'utf8'}).trim()
const gh=(...args)=>run('gh',args)
if(gh('api','user','--jq','.login')!==owner)throw Error('Přihlas se v GitHub CLI pod účtem '+owner)
const check=spawnSync('gh',['api',api,'--include'],{env,encoding:'utf8'})
if(check.status===0)throw Error('Repozitář již existuje. Nebyla provedena žádná změna.')
if(!/^HTTP\/\S+ 404\b/m.test(check.stdout))throw Error('Existenci repozitáře nelze ověřit.')
const {version}=JSON.parse(readFileSync('package.json','utf8'))
run(process.execPath,['--test','tools/map.test.mjs'])
run(process.execPath,['tools/build.mjs'])
const stage=mkdtempSync(join(tmpdir(),'letovice-'))
try{
 const git=(...args)=>run('git',args,stage)
 const python=process.platform==='win32'?'python':'python3'
 run(python,['-m','zipfile','-e','dist/letovice-'+version+'.zip',stage])
 // Only take files from our own source package. Git metadata is never copied.
 git('init','--initial-branch=main')
 for(const name of ['src','tools','data','.github','.gitignore','package.json','README.md','CHANGELOG.md','ARCHITEKTURA.md','NAMESTI.md','ULICE.md'])
  cpSync(join(stage,'letovice',name),join(stage,name),{recursive:true})
 git('add','--','src','tools','data','.github','.gitignore','package.json','README.md','CHANGELOG.md','ARCHITEKTURA.md','NAMESTI.md','ULICE.md')
 git('-c','user.name='+owner,'-c','user.email='+owner+'@users.noreply.github.com','commit','-m','Vánoční Letovice v'+version)
 const created=JSON.parse(gh('api','user/repos','-X','POST','-f','name=letovice','-F','private=false','-f','description=Vánoční Letovice • interaktivní mapa města'))
 if(created.full_name!==repo||created.private)throw Error('Kontrola cíle selhala')
 console.log(created.html_url)
 git('-c','credential.helper=','-c','credential.helper=!gh auth git-credential','push','https://github.com/'+repo+'.git','HEAD:refs/heads/main')
 if(created.default_branch!=='main')gh('api',api,'-X','PATCH','-f','default_branch=main')
 gh('api',api+'/pages','-X','POST','-f','build_type=workflow')
 console.log('Nastaveno nasazování z větve main. Zkontroluj výsledek v '+created.html_url+'/actions')
}finally{rmSync(stage,{recursive:true,force:true})}
