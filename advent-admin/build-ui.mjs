import {readFileSync,writeFileSync} from 'node:fs'
const root=new URL('./',import.meta.url)
const read=path=>readFileSync(new URL(path,root),'utf8')
const rows=JSON.parse(read('../data/search.json')).addresses
const addresses=rows.map(([street,n,part])=>[(street||part)+' '+n,part==='Letovice'?part:'Letovice · '+part])
const document=read('ui/index.html'),css=read('ui/form.css'),script=read('ui/form.js')
writeFileSync(new URL('ui.bundle.mjs',root),Object.entries({document,css,script,addresses}).map(([key,v])=>'export const '+key+'='+JSON.stringify(v)+'\n').join(''))
