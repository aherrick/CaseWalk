// Produce a single local HTML file. Uses native import maps, no CDN or runtime
// bundler. Only web references in the historical notes require internet access.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {posix} from 'node:path'
import {propertyIds} from '../dist/cases.mjs'
import assert from 'node:assert/strict'
const bytes=path=>readFileSync('dist/'+path)
const read=path=>bytes(path).toString('utf8')
const data=(mime,b)=>'data:'+mime+';base64,'+b.toString('base64')
const files={},imports={}
for(let f of readdirSync('dist')){
 if(f.endsWith('.webp'))files[f]=data('image/webp',bytes(f))
 if(f.endsWith('.bin'))files[f]=data('application/octet-stream',bytes(f))
}
for(let key of propertyIds){
 files['gallery/'+key]=data('image/webp',bytes('gallery/'+key+'-1200.webp'))
 assert.ok(files[key==='ramsey'?'house.bin':key+'.bin'])
}
const scripts=['','gallery/','houses/','models/'].flatMap(dir=>readdirSync('dist/'+dir).filter(f=>f.endsWith('.mjs')).map(f=>dir+f))
for(let path of scripts){
 let code=read(path)
 switch(path){
  case 'cases.mjs':code=code.replace("new URL('./',import.meta.url).href","'#home'").replace("gallery+id+'/'","'#house='+id").replace("href.replace(/[?#]|$/,'/')",'hash');break
  case 'start.mjs':
   code=code.slice(0,code.indexOf('const local'))+
   'function preload(){}\nfunction styles(path){const style=document.createElement("style");style.textContent=globalThis.sheets[path];document.head.appendChild(style)}\n'+code.slice(code.indexOf('async function openPage'))
   break
  case 'mesh.mjs':code=code.replace(/new URL\((.*\.bin'),import\.meta\.url\)/,'globalThis.embedded[$1]');break
  case 'app.mjs':code=code.replace("new URL(s+'.webp',import.meta.url)","globalThis.embedded[s+'.webp']");break
  case 'gallery/home.mjs':
   code=code.replace(/<source media=[\s\S]*?alt=""/,'<img src="$'+'{globalThis.embedded[cover]}" alt=""')
   break
 }
 code=code.replace(/(['"])(\.\.?\/[\w/-]+\.mjs)\1/g,(match,quote,file)=>"'cw/"+posix.join(posix.dirname(path),file)+"'")
 // Imports that name a house as they run.
 code=code.replace(/import\('(\.\.?\/[\w/]*)'\+/g,(match,dir)=>"import('cw/"+posix.join(posix.dirname(path),dir)+"'+")
 imports['cw/'+path]=data('text/javascript',Buffer.from(code))
}
for(const [key,val] of Object.entries(imports)){
 const code=Buffer.from(val.split(',')[1],'base64').toString()
 for(const dep of code.matchAll(/'cw\/([^']*\.mjs)'/g))assert.ok(imports['cw/'+dep[1]],key+' missing '+dep[1])
}
const sheets={'gallery/home.css':read('gallery/home.css'),'style.css':read('style.css')}
const script='<script>globalThis.embedded='+JSON.stringify(files)+';globalThis.sheets='+JSON.stringify(sheets)+';addEventListener("hashchange",()=>location.reload());</script>\n'+
 '<script type="importmap">'+JSON.stringify({imports})+'</script>\n<script type="module">import "cw/start.mjs"</script>'
let html=read('index.html').replace(/<link rel="icon" href="favicon-32.png".*\n/,'')
 .replace(/<(?:link rel="canonical"|meta (?:property="og|name="twitter):).*\n/g,'')
 .replace(/<link rel="apple-touch-icon".*\n/,'').replace(/<link rel="modulepreload".*\n/g,'')
 .replaceAll('href="./"','href="#home"').replaceAll('src="mark.svg"','src="'+data('image/svg+xml',bytes('mark.svg'))+'"')
 .replace('src="gallery/domicile.svg"','src="'+data('image/svg+xml',bytes('gallery/domicile.svg'))+'"')
 .replace('href="favicon.svg"','href="'+data('image/svg+xml',bytes('favicon.svg'))+'"')
 .replace('<script type="module" src="start.mjs"></script>',()=>script)
assert(!html.includes('<script type="module" src='))
writeFileSync('CaseWalk.html',html)
console.log('Standalone build',Buffer.byteLength(html),'bytes')

