import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import {prepare,stride,builder} from '../dist/models/assemble.mjs'
// The stops tell the story in order. A loose date or time, such as "Evening", passes
// as long as its year fits.
function inOrder(id,stops){
 let last={}
 for(const [stop,,,,,,day,time,known] of stops){
   assert.ok(['Found here','Testified','Reported','On record'].includes(known),id+' '+stop+' needs a label')
   const [,h,m=0,half]=time.match(/(\d+)(?::(\d+))?.*?([ap])\.m\./)||[]
   const now={year:+day.match(/\d{4}$/)[0],date:/^\w+ \d+, \d+$/.test(day)?Date.parse(day):NaN,clock:(h%12+(half==='p'?12:0))*60+ +m}
   assert.ok(!(last.year>now.year||last.date>now.date||last.date===now.date&&last.clock>now.clock),id+' '+stop+' is out of order')
   if(last.date===now.date&&!now.clock)now.clock=last.clock
   last=now
 }
}
if(!process.argv[2]){
 globalThis.location=new URL('../dist/',import.meta.url)
 const {cases,propertyIds,eras,key}=await import('../dist/cases.mjs')
 assert.equal(key,undefined,'the root should open the gallery')
 // The houses run from the oldest case to the newest, and each era heading has some.
 const dates=propertyIds.map(id=>Date.parse('1 '+cases[id].month))
 assert.deepEqual(dates,dates.toSorted((a,b)=>a-b),'houses should run in date order')
 assert.deepEqual(eras.flatMap(era=>era.ids),propertyIds)
 for(const {name,ids} of eras)assert.ok(ids.length,name+' has no houses')
 for(const [path,opens] of [['ramsey/','ramsey'],['fox','fox'],['james?from=chat','james'],['nowhere/',undefined]]){
   globalThis.location=new URL('../dist/'+path,import.meta.url)
   assert.equal((await import('../dist/cases.mjs?'+path)).key,opens,path)
 }
 // The gallery counts without loading the records, and names its size in words.
 for(const id of propertyIds){
   const {floors,stops,sources}=(await import('../dist/houses/'+id+'.mjs')).default
   inOrder(id,stops)
   assert.deepEqual(cases[id].count,{floors:floors.filter(Boolean).length,stops:stops.length,sources:sources.length},id)
   for(const [name,url] of sources)assert.match(url,/^https:\/\//,name)
 }
 const size=['nine','ten','eleven','twelve'][propertyIds.length-9]
 for(const file of ['dist/index.html','README.md']){
   const mentions=readFileSync(file,'utf8').match(/\w+(?= historic homes)/gi)
   assert.ok(mentions.length&&mentions.every(word=>word.toLowerCase()===size),file+' should say '+size+' historic homes')
 }
 const {page}=await import('./pages.mjs')
 for(const id of propertyIds)assert.equal(readFileSync('dist/'+id+'/index.html','utf8'),page(id),'run npm run offline')
 for(const name of ['casewalk',...propertyIds]){
   // The frame header of a progressive JPEG holds its height, then its width.
   const image=readFileSync('dist/share/'+name+'.jpg'),frame=image.indexOf(Buffer.from([255,194,0,17]))
   assert.deepEqual([image.readUInt16BE(frame+7),image.readUInt16BE(frame+5)],[1200,630],name)
   assert.ok(image.length<200000,name)
 }
 const files=['index.html','mark.svg','start.mjs','cases.mjs','gallery/home.css','gallery/home.mjs','gallery/preview.mjs','gallery/plans.mjs','gallery/domicile.svg']
 for(const width of [760,1200]){
   const covers=propertyIds.map(id=>'gallery/'+id+'-'+width+'.webp')
   for(const file of covers)assert.equal(readFileSync('dist/'+file).toString('ascii',8,12),'WEBP',file)
   const bytes=files.concat(covers).reduce((n,path)=>n+statSync('dist/'+path).size,0)
   console.log('Gallery with',width,'pixel covers:',bytes,'bytes')
   assert.ok(bytes<propertyIds.length*(width===760?61000:107000))
 }
 execFileSync(process.execPath,['build/pad-test.mjs'],{stdio:'inherit'})
 execFileSync(process.execPath,['build/clearance.mjs'],{stdio:'inherit'})
 execFileSync(process.execPath,['build/sight.mjs'],{stdio:'inherit'})
 for(const k of propertyIds)execFileSync(process.execPath,['build/test.mjs',k],{stdio:'inherit'})
 process.exit()
}
const id=process.argv[2]
globalThis.location=new URL('../dist/'+id+'/',import.meta.url)
const {navigation,views,viewpoint,subject,ground,route,waypoints,staircase,upperFlight}=await import('../dist/nav.mjs')
const {project,clearOf}=await import('../dist/render.mjs')
const {key,site}=await import('../dist/cases.mjs')
const {roomView}=await import('../dist/notes.mjs')
assert.equal(key,id,'direct link should open '+id)
const {data,...info}=prepare(await builder(id))
const prefix=id==='ramsey'?'':id+'-',file=id==='ramsey'?'house.bin':id+'.bin'
const raw=gunzipSync(readFileSync('dist/'+file)),end=4+raw.readUInt32LE(0)
const mesh=JSON.parse(raw.subarray(4,end))
assert.deepEqual(mesh,JSON.parse(JSON.stringify(info,(k,v)=>typeof v==='number'?Math.round(v*10000)/10000:v)))
assert.equal(raw.length-end,data.length)
const decoded=new Uint8Array(data.length)
for(let i=0,j=end;i<stride;i++){
 let v=0
 for(let k=i;k<decoded.length;k+=stride)decoded[k]=v=(v+raw[j++])&255
}
assert.deepEqual(decoded,data)
const {plan}=await import('./plans.mjs'),{plans}=await import('../dist/gallery/plans.mjs')
assert.deepEqual(plans[id],await plan(mesh),'run node build/plans.mjs')
assert.equal(mesh.doors.length,key==='ramsey'?3:key==='moore'?2:1)
const nav=navigation(mesh),failed=[]
function verify(p,q,points,tag){
 const path=route(nav,p,points)
 if(!path){failed.push(tag+' no route');return}
 let v=p
 for(const t of path){
   let n=Math.ceil(Math.hypot(v.x-t.x,v.z-t.z)/.022)
   let a=v
   for(let j=1;j<=n;j++){
    v=nav.step(v,a.x+(t.x-a.x)*j/n,a.z+(t.z-a.z)*j/n)
    if(!v){failed.push(tag+' collision');return}
   }
 }
 if(Math.hypot(v.x-q.x,v.z-q.z)>.11||v.f!==q.f)failed.push(tag+' missed end')
}
for(let [a] of views){
 const p=viewpoint(a)
 assert.ok(nav.free(p.x,p.z,p.f),a)
 for(let [b] of views){
  const q=viewpoint(b)
  verify(p,q,b==='front'?[q]:waypoints(p,q),a+' to '+b)
 }
}
// On the plan, a label should sit in the room that it opens, or outside them all.
for(const [id,name,,,f,,,x,z] of site.views){
 const room=site.rooms.find(r=>r[4]===f&&x>r[0]&&x<r[2]&&z>r[1]&&z<r[3])
 assert.ok(!room||roomView(room[5])[0]===id,name+' is labelled in '+room?.[5])
}
for(let stop of site.stops){
 const [name,,,,,references]=stop
 for(const n of [references].flat())assert.ok(site.sources[n],name)
 let v=viewpoint(name)
 // The tallest note covers this much of a phone, upright or held sideways.
 const eye=[v.x,ground(v.x,v.z,v.f)+1.584,v.z],point=subject(stop)
 for(const [w,h,card] of [[390,664,{width:356,right:369,bottom:395}],[375,553,{width:349,right:362,bottom:301}],[844,340,{width:388,right:402,bottom:222}]]){
  const [x,y,d]=project(point,eye,clearOf(card,point,eye,v,w,h),w,h)
  assert.ok(d<.24||x>card.right+9||y>card.bottom+9,name+' is hidden behind its note at '+w+'x'+h)
 }
 if(site.stair)for(let f of [0,1]){
  const q=staircase(f,{f:1-f}).at(-1)
  verify(q,v,waypoints(q,v),'stair landing to '+name)
 }
}
if(id==='ramsey'){
 for(let rear of [true,false])for(let up of [true,false]){
  const endpoints=upperFlight(up,{f:up?0:3},rear)
  const a=endpoints[0],b=endpoints.at(-1)
  verify(a,b,endpoints,'full upper flight')
  // A visitor can stop mid-flight, then select any guided destination.
  for(let q of [b,endpoints[1],endpoints[Math.floor(endpoints.length/2)],endpoints.at(-2)]){
   for(let [id] of site.stops){
    const t=viewpoint(id)
    verify(q,t,waypoints(q,t),'resuming '+(rear?'spiral':'front')+' to '+id)
   }
  }
 }
}
const bytes=readdirSync('dist').filter(v=>statSync('dist/'+v).isFile()).filter(v=>v===file||v===prefix+'illumination.webp'||!v.endsWith('.bin')&&!v.endsWith('illumination.webp')&&!['favicon.ico','apple-touch-icon.png','favicon-32.png'].includes(v)).concat('houses/'+id+'.mjs').reduce((s,v)=>s+statSync('dist/'+v).size,0)
console.log(key,mesh.count-1,'quads',bytes,'bytes',views.length**2,'viewpoint walks',failed.length,'failures',failed.slice(0,11))
assert.ok(bytes<1_000_000)
assert.equal(failed.length,0)
