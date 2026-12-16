import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8')
test('search keyboard navigation starts at the appropriate end and wraps',()=>{
 const expression=app.match(/selected=(selected<0\?[^\n]+)/)?.[1]
 assert.ok(expression)
 const next=new Function('selected','found','e','return '+expression)
 const step=(i,key,n=4)=>next(i,Array(n),{key})
 assert.equal(step(-1,'ArrowUp'),3)
 assert.equal(step(-1,'ArrowDown'),0)
 assert.equal(step(0,'ArrowUp'),3)
 assert.equal(step(3,'ArrowDown'),0)
 assert.equal(step(-1,'ArrowUp',1),0)
})
test('new search clears stale active descendant',()=>{
 assert.match(app,/results\.replaceChildren\(\);selected=-1;query\.removeAttribute\('aria-activedescendant'\);found=index\.search/)
})
