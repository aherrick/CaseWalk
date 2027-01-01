import assert from 'node:assert/strict'
import {builder} from '../dist/models/assemble.mjs'
import {model} from '../dist/models/world.mjs'
import {execFileSync} from 'node:child_process'
if(!process.argv[2]){
 for (let id of (await import('../dist/cases.mjs')).propertyIds)execFileSync(process.execPath,['build/clearance.mjs',id],{stdio:'inherit'})
 process.exit()
}
const key=process.argv[2]
globalThis.location=new URL('../dist/'+key+'/',import.meta.url)
const {navigation,views,viewpoint,loc}=await import('../dist/nav.mjs')
const {noteFor,roomView}=await import('../dist/notes.mjs')
const {site,rooms}=await import('../dist/cases.mjs')
for(const [id] of views){
 const v=viewpoint(id),n=noteFor(id)
 assert.ok(n&&n[3].length>=75&&[n[5]].flat().every(s=>site.sources[s]),'Missing room context for '+key+' '+id)
 const name=loc(v.x,v.z,v.f)
 assert.equal(roomView(name)?.[0],id,'Room name at '+id)
}
for(const r of rooms)assert.ok(roomView(r[5]),'Room missing from map '+r[5])
const house=model(await builder(key))
const nav=navigation(house)
console.log(key,house.portals.length)
for(const [a,b,p,axis,f] of house.portals){
 const pt=(x,d)=>axis?{x:p+d,z:x,f}:{x,z:p+d,f}
 const mid=(a+b)/2
 const cross=(u,r)=>{let from=pt(u,-r),to=pt(u,r);return nav.free(from.x,from.z,f)&&nav.straight(from,to)&&nav.straight(to,from)}
 const xs=Array.from({length:41},(_,i)=>a+(b-a)*i/40)
 const lanes=xs.filter(u=>cross(u,.48))
 const span=+(lanes.at(-1)-lanes[0]).toFixed(3)||0
 const tag=key+' floor '+f+' opening '+JSON.stringify([a,b,p,axis])
 assert.ok(cross(mid,.48)&&span>=.51,tag+' is too narrow')
 // Test a thumb held forward along the center and to either side, both ways.
 for(const dir of [1,-1])for(const offset of [-.19,0,.19]){
  const at=mid+offset
  let v=pt(at,-dir*.484)
  assert.ok(nav.free(v.x,v.z,f),tag+' start')
  for(let i=0;i<32;i++){
   const q=pt(at,dir*(i+1)*.03025-dir*.484)
   v=nav.glide(v,q.x,q.z)
   assert.ok(v&&v.f===f,tag+' glide')
  }
  const q=pt(at,dir*.484)
  assert.ok(Math.hypot(v.x-q.x,v.z-q.z)<.008,tag+' offset '+offset)
 }
}
if(key==='ramsey'){
 for(let f of [0,3]){
  for(let off of [-.36,0,.36]){
   let v={x:3.12,z:-13.053+off,f}
   for(let i=0;i<80&&v.f===f;i++)v=nav.glide(v,v.x+.022,v.z)
   assert.equal(v.f,5,'enter spiral from '+f)
   const dir=f===0?1:-1
   for(let i=0;i<410&&v.f===5;i++){
    const next=nav.spiralStep(v,dir*.015)
    assert.ok(next&&Math.hypot(next.x-v.x,next.z-v.z)<.022,'no jump on spiral')
    v=next
   }
   assert.equal(v.f,3-f,'finish spiral from '+f)
  }
 }
}

