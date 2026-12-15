import {mkdirSync,renameSync,copyFileSync} from 'node:fs'
renameSync('dist','client-build')
mkdirSync('dist/server',{recursive:true})
renameSync('client-build','dist/client')
copyFileSync('tools/sky.mjs','dist/server/index.js')
