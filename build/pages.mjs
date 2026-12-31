// Give each tour a page of its own, copied from dist/index.html. Apps that
// preview links don't run scripts, so the HTML has to name and show the house.
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {cases,propertyIds} from '../dist/cases.mjs'

export function page(id){
 const {title,city,month,count}=cases[id]
 let html=readFileSync('dist/index.html','utf8')
 const change=(from,to)=>{
  assert.match(html,from)
  html=html.replace(from,to)
 }
 const site=html.match(/rel="canonical" href="(.*?)"/)[1]
 const about=`${city}, ${month}. Walk through a 3D reconstruction with ${count.stops} guided stops and links to its sources.`
 change(/<title>.*?</,`<title>CaseWalk · ${title}<`)
 change(/rel="canonical" href=".*?"/,`rel="canonical" href="${site+id}/"`)
 for(const [name,value] of Object.entries({
  description:about,'og:description':about,'og:title':title+' in 3D','og:url':site+id+'/',
  'og:image':site+'share/'+id+'.jpg','og:image:alt':`${title}, ${city}. AI illustration of the exterior.`
 }))change(new RegExp(`="${name}" content=".*?"`),`="${name}" content="${value}"`)
 change(/(rel="modulepreload" href=")cases.mjs">/,`$&\n<link $1houses/${id}.mjs">`)
 change(/<template id="collection">[^]*?<\/template>/,'')
 // Everything else stays in the folder above.
 change(/(src|href)="(?!https:|#)(?:\.\/)?/g,'$1="../')
 return html
}

if(process.argv[1]===fileURLToPath(import.meta.url))for(const id of propertyIds){
 mkdirSync('dist/'+id,{recursive:true})
 writeFileSync('dist/'+id+'/index.html',page(id))
}
