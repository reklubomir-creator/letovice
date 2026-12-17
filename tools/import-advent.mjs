import {spawnSync} from 'node:child_process'
const python=process.platform==='win32'?'python':'python3'
const result=spawnSync(python,['tools/import-advent.py',...process.argv.slice(2)],{stdio:'inherit'})
if(result.error)console.error('Import okének potřebuje Python 3.10 nebo novější.')
process.exitCode=result.status??1
