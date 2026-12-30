import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {propertyIds,cases} from '../dist/cases.mjs'
const png=readFileSync('icons/CaseWalk-1024.png')
assert.equal(png.readUInt32BE(16),1024)
assert.equal(png.readUInt32BE(20),1024)
assert.equal(png[25],6)
const ico=readFileSync('icons/CaseWalk.ico')
assert.ok(readFileSync('dist/favicon.ico').equals(ico))
assert.equal(ico.readUInt16LE(4),10)
for(const [i,n] of [16,20,24,32,40,48,64,96,128,256].entries()){
 const j=6+16*i,off=ico.readUInt32LE(j+12)
 assert.equal(ico[j]||256,n)
 assert.equal(ico.readUInt32BE(off+16),n)
 assert.equal(ico.readUInt32BE(off+20),n)
}
const html=readFileSync('CaseWalk.html','utf8')
const files=JSON.parse(html.split('globalThis.embedded=')[1].split(';globalThis.sheets=')[0])
const modules=JSON.parse(html.split('<script type="importmap">')[1].split('</script>')[0]).imports
const decode=s=>Buffer.from(s.split(',')[1],'base64')
assert(!/<(?:link|script|img)\b[^>]* (?:src|href)="(?!data:)/.test(html))
for(const [path,value] of Object.entries(files)){
 assert.ok(decode(value).equals(readFileSync('dist/'+path+(path.startsWith('gallery/')?'-1200.webp':''))),path)
}
for(const id of propertyIds){
 assert.ok(files['gallery/'+id])
 assert.ok(files[id==='ramsey'?'house.bin':id+'.bin'])
 assert.ok(files[id==='ramsey'?'illumination.webp':id+'-illumination.webp'])
 for(const [name,url] of cases[id].sources)assert.match(url,/^https:\/\//,name)
}
for(const [key,mod] of Object.entries(modules)){
 const code=decode(mod).toString()
 assert.ok(!/from\s*['"]\.\.?\//.test(code),key)
 assert.ok(!code.includes('new Worker('),key)
 for(const dep of code.matchAll(/'cw\/(.*?)'/g))assert.ok(modules['cw/'+dep[1]],key)
}
assert.ok(decode(modules['cw/app.mjs']).includes('globalThis.embedded'))
assert.ok(decode(modules['cw/mesh.mjs']).includes('globalThis.embedded'))
assert.ok(decode(modules['cw/gallery/home.mjs']).includes('globalThis.embedded'))
console.log(propertyIds.length,'tours,',propertyIds.reduce((n,id)=>n+cases[id].stops.length,0),'historical stops. Icon and embedded asset checks passed.')

