import {execFileSync} from 'node:child_process'
const base='../dist/',id=process.argv[2]
if(!id){
 for(const k of (await import(base+'cases.mjs')).propertyIds)execFileSync(process.execPath,['build/sample.mjs',k],{stdio:'inherit'})
 process.exit()
}
globalThis.location=new URL('../dist/'+id+'/',import.meta.url)
const {model}=await import(base+'models/world.mjs'),{builder}=await import(base+'models/assemble.mjs')
const house=model(await builder(id))
const {navigation,waypoints,route,viewpoint}=await import(base+'nav.mjs')
const {site,rooms}=await import(base+'cases.mjs')
const nav=navigation(house)
let results=[],arr=[],seed=8652
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(let [a,b,c,d,f,n] of rooms){
 for(let i=0;i<300&&arr.filter(p=>p.n===n).length<12;i++){
  let x=a+(c-a)*rand(),z=b+(d-b)*rand()
  if(!nav.free(x,z,f))continue
  let v={x,z,f,n},target=viewpoint(site.stops[Math.floor(rand()*site.stops.length)][0])
  arr.push(v)
  if(!route(nav,v,waypoints(v,target)))results.push([n,x.toFixed(2),z.toFixed(2),target.f])
 }
}
console.log(id,arr.length,results.length,JSON.stringify(results.slice(0,6)))
if(results.length)process.exitCode=1
