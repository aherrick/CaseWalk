// Look around every room, up the stairs and in from the porch at the geometry a
// visitor sees. No wall may show the sky or the outside of the house, and nothing
// may change outdoors when the interior starts to be drawn.
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {prepare,builder,stride} from '../dist/models/assemble.mjs'
const id=process.argv[2]
if(!id){
 const {propertyIds}=await import('../dist/cases.mjs')
 const run=k=>promisify(execFile)(process.execPath,['build/sight.mjs',k])
 for(const {stdout} of await Promise.all(propertyIds.map(run)))process.stdout.write(stdout)
 process.exit()
}
globalThis.location=new URL('../dist/'+id+'/',import.meta.url)
const {navigation,ground,loc,onFlight}=await import('../dist/nav.mjs')
const {hidden}=await import('../dist/render.mjs')
const {rooms,stair,site,ramsey}=await import('../dist/cases.mjs')
const mesh=prepare(await builder(id)),nav=navigation(mesh),pool=id==='fox',house={pool,clear:site.clear}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const bounds=(list,of)=>[0,1,2].map(k=>[Math.min(...list.map(v=>of(v,k,0))),Math.max(...list.map(v=>of(v,k,1)))])
// Two triangles for each solid quad. Leaves count only where they pass through a room.
const xyz=new Int16Array(mesh.data.buffer),triangles=[]
for(const call of mesh.calls){
 if(call.m===3||call.m===2&&call.g!==4)continue
 for(let q=call.start;q<call.end;q++){
  const p=[0,1,2,3].map(i=>[0,1,2].map(k=>xyz[(q*4+i)*stride/2+k]/640))
  for(const [a,b,c] of [[p[0],p[1],p[2]],[p[0],p[2],p[3]]])triangles.push({call,a,u:sub(b,a),v:sub(c,a),box:bounds([a,b,c],(v,k)=>v[k])})
 }
}
function tree(list){
 const box=[0,1,2].map(k=>[1e9,-1e9])
 for(const t of list)for(let k=0;k<3;k++){box[k][0]=Math.min(box[k][0],t.box[k][0]);box[k][1]=Math.max(box[k][1],t.box[k][1])}
 if(list.length<7)return {box,list}
 const size=box.map(([a,b])=>b-a),k=size.indexOf(Math.max(...size)),mid=list.length>>1
 list.sort((a,b)=>a.box[k][0]+a.box[k][1]-b.box[k][0]-b.box[k][1])
 return {box,halves:[tree(list.slice(0,mid)),tree(list.slice(mid))]}
}
const root=tree(triangles)
// The first surface along a ray, among those the test accepts.
function look(o,d,test){
 let far=1e9,hit=null
 const stack=[root]
 while(stack.length){
  const node=stack.pop()
  let near=0,end=far
  for(let k=0;k<3;k++){
   const s=(node.box[k][0]-o[k])/(d[k]||1e-12),t=(node.box[k][1]-o[k])/(d[k]||1e-12)
   near=Math.max(near,Math.min(s,t));end=Math.min(end,Math.max(s,t))
  }
  if(near>end+1e-6)continue
  if(node.halves){stack.push(...node.halves);continue}
  for(const t of node.list){
   if(!test(t.call))continue
   const h=cross(d,t.v),det=dot(t.u,h)
   if(Math.abs(det)<1e-9)continue
   const s=sub(o,t.a),q=cross(s,t.u),i=dot(s,h)/det,j=dot(d,q)/det,r=dot(t.v,q)/det
   if(i>=-1e-6&&j>=-1e-6&&i+j<=1+1e-6&&r>.02&&r<far){far=r;hit=t.call}
  }
 }
 return hit&&{call:hit,at:o.map((v,k)=>v+d[k]*far)}
}
const rays=Array.from({length:240},(_,i)=>{
 const y=-.9+1.85*(i+.5)/240,a=i*2.399963,r=Math.sqrt(1-y*y)
 return [r*Math.cos(a),y,r*Math.sin(a)]
})
const eye=(x,z,f)=>[x,ground(x,z,f)+1.584,z],faults=[]
const note=(what,room,o,p)=>faults.push(what+' from '+room+' '+o.map(v=>v.toFixed(2))+(p?' at '+p.map(v=>v.toFixed(2)):''))
// A visitor does see the sky through the screens of a porch, from a yard, through the
// door and the window that face one, and through a clear window on the street. A gap is
// an axis, a plane and two corners.
const part=(house,name)=>id===house&&rooms.find(r=>r[5]===name)
const porch=part('sheppard','Porch'),yard=part('paine','Back yard'),gaps=[]
if(id==='evers')gaps.push([0,3.43,[-99,.88,-3.56],[99,2.12,-1.22]])
if(id==='joplin')for(const [a,b,t,T] of [[1,6.01,-.1,2.2],[.33,5.73,3.18,4.65]])gaps.push([2,0,[a,t,-99],[b,T,99]])
if(id==='simpson')gaps.push([2,-17.2,[4.5,0,-99],[8.5,2.5,99]])
if(porch){
 const [x,z,X,Z]=porch
 for(const [k,side] of [[0,x],[0,X],[2,z]])gaps.push([k,side,[x-.1,.5,z-.1],[X+.1,2.4,Z+.1]])
}
if(yard)for(const [a,b,t,T] of [[-.76,.12,0,2.16],[-3.55,-1.25,.36,2.1]])gaps.push([2,yard[3],[a,t,-99],[b,T,99]])
const screened=(o,d)=>yard&&o[2]<yard[3]||gaps.some(([k,side,lo,hi])=>{
 const t=(side-o[k])/d[k],p=o.map((v,i)=>v+d[i]*t)
 return t>0&&p.every((v,i)=>v>=lo[i]&&v<=hi[i])
})
const spots=[]
for(const [a,b,c,d,f,,open] of rooms)if(!open&&!(pool&&f===1))for(let x=a+.2;x<c;x+=.85)for(let z=b+.2;z<d;z+=.85)if(nav.free(x,z,f))spots.push([eye(x,z,f),loc(x,z,f)])
if(site.stair)for(const f of ramsey?[2,4]:pool?[]:[2])for(let i=1;i<8;i++){
 const {x,z}=onFlight((stair.l+stair.r)/2,stair.start+(stair.end-stair.start)*i/8)
 spots.push([eye(x,z,f),'the stairs'])
}
// The frame of an outside door belongs to the outside.
const outer=mesh.doors.filter((d,i)=>mesh.calls.some(c=>c.g===2&&c.d===i+1))
const frame=p=>outer.some(d=>Math.hypot(p[0]-d.center[0],p[2]-d.center[1])<d.w/2+.25)
for(const [o,room] of spots)for(const d of rays){
 const hit=look(o,d,c=>!hidden(c,o,house,false))
 if((!hit||hit.call.g===2)&&screened(o,d))continue
 if(!hit)note('sky',room,o)
 else if(hit.call.g===2&&!hit.call.d&&!frame(hit.at))note('exterior',room,o,hit.at)
}
// Through the open front door, then at each step where a layer starts to be drawn,
// from wherever a visitor can stand.
let views=0,changes=0
for(const z of [.6,1,1.4])for(const x of [-.35,0,.35])for(const d of rays){
 const o=eye(x,z,0),t=-z/d[2]
 if(t<0||Math.abs(x+d[0]*t)>.55||o[1]+d[1]*t>2.15||o[1]+d[1]*t<.05)continue
 const hit=look(o,d,c=>!c.d&&!hidden(c,o,house,true))
 if(!hit&&!screened(o,d)||hit&&hit.call.g===4&&hit.at[2]<-.7)note('exterior','the porch',o,hit?.at)
}
for(const z of [2.23,1.74])for(const x of [-.6,-.2,.2,.6])for(const d of rays){
 const o=eye(x,z,0),before=[x,o[1],z+.001],after=[x,o[1],z-.001]
 if(!nav.free(x,z,0))continue
 views++
 if(look(o,d,c=>!hidden(c,before,house,true))?.call!==look(o,d,c=>!hidden(c,after,house,true))?.call)changes++
}
console.log(id,spots.length*rays.length,'sight lines',faults.length,'faults',faults.slice(0,6),changes,'of',views,'porch views change')
assert.equal(faults.length,0)
assert.ok(changes<views*.01)
