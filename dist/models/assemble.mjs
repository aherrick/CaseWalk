import {pack,model} from './world.mjs'
// A build-time compressor writes native packed vertices, ordered by floor and cell.
// All layers share a single mesh and two material textures. Older browsers can
// construct the mesh locally from the same room definitions.
import {stride} from '../mesh.mjs'
export {stride}
export function prepare(build){
 const house=model(build)
 const {size}=pack(house.faces)
 const groups=new Map()
 function batch(g,m,d,p){
  const key=m*100+g*10+d
  let x=p[0],z=p[2],s=g===2||g===4?6:3.8
  let cell=key+':'+(d||m===3?'fixed':Math.floor(x/s)+':'+Math.floor(z/s))
  if(!groups.has(cell))groups.set(cell,{key,g,m,d,items:[],lo:[100,100,100],hi:[-100,-100,-100]})
  return groups.get(cell).items
 }
 // Some of the exterior passes through the rooms. Those surfaces become layer 4,
 // which is drawn only from outside.
 const crosses=p=>house.rooms.some(room=>[0,1,2].every(k=>{
  const v=p.map(q=>q[k]),inset=k===1?.01:.08
  return Math.max(...v)>room[k]+inset&&Math.min(...v)<room[k+3]-inset
 }))
 const layer=(f,p)=>f.group===2&&!f.door&&crosses(p)?4:f.group
 house.faces.forEach(f=>batch(layer(f,f.p),f.i>=16?2:1,f.door,f.p[0]).push(f))
 house.glows.forEach(f=>{const p=[f.x,f.y,f.z];batch(layer(f,[p]),3,f.door,p).push(f)})
 let count=house.faces.length+house.glows.length+1
 let data=new Uint8Array(count*stride*4),idx=0,A=new Int16Array(data.buffer)
 let min,max
 const set=(p,s,t,l,u,c,m)=>{
   let j=idx>>1
   for(let k=0;k<3;k++){
    A[j+k]=Math.round(p[k]*640)
    if(min){min[k]=Math.min(min[k],p[k]);max[k]=Math.max(max[k],p[k])}
    data[idx+16+k]=Math.min(255,Math.round(c[k]*120))
   }
   A[j+3]=Math.round(s*1024);A[j+4]=Math.round(t*1024)
   A[j+5]=Math.round(l*32768);A[j+6]=Math.round(u*32768)
   A[j+7]=Math.round(m*256)
   idx+=stride
 }
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
 for(const [x,y] of corners)set([x,y,0],0,0,0,0,[0,0,0],0)
 const calls=[...groups.values()].sort((a,b)=>a.key-b.key)
 for(let call of calls){
  min=call.lo;max=call.hi
  call.start=idx/(4*stride);call.end=call.start+call.items.length
  for(let f of call.items){
   if(call.m===3){
    for(const [x,y] of corners)set([f.x,f.y,f.z],x,y,0,0,f.c,f.r*.5)
   }else{
    for(let i=0;i<4;i++){
     let [x,y,w,h]=f.lm||[-1,-1,1,1]
     set(f.p[i],f.uv[i][0],f.uv[i][1],(x+.5+(i===1||i===2?w-1:0))/size,(y+.5+(i>1?h-1:0))/size,f.c,f.i%16)
    }
   }
  }
  delete call.items;delete call.key
 }
 const {doors,blocks,walls}=house
 return {calls,doors,blocks,walls,data,count}
}
// The Ramsey House is world.mjs itself and four homes share historic.mjs. The
// others have a file each, whose builder is named for the house.
export async function builder(key){
 if(key==='ramsey')return undefined
 const file=['borden','moore','petersen','james'].includes(key)?'historic':key
 const [parts,record]=await Promise.all([import('./'+file+'.mjs'),import('../houses/'+key+'.mjs')])
 return api=>file===key?parts[key](api,record.default):parts.historic(key,api,record.default)
}
