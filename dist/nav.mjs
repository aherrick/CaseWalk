import {clamp,H as rise} from './layout.mjs'
import {rooms,stair,site,ramsey,direction,alongStair,winding,spiralAngle,inFlight} from './cases.mjs'
// Walkable levels are 0 (entry), 1 (secondary level) and 3 (Boulder upstairs).
// 2 and 4 are straight flights. 5 climbs the rear spiral around the center post.
const turn=2*Math.PI, begin=.34, endAngle=turn-begin
const arc=(x,z)=>clamp((spiralAngle(x,z)-begin)/(endAngle-begin))
const {l,r,start,end,sideways}=stair,{porch,steps}=site
const pitch=.1,X=Math.min(-10.7,...rooms.map(q=>q[0]-.2)),Z=Math.min(-19.6,...rooms.map(q=>q[1]-.2)),W=Math.max(171,Math.ceil((Math.max(...rooms.map(q=>q[2]))-X)/pitch)+2),H=Math.round((15.5-Z)/pitch),N=W*H
const roomAt=(x,z,f,slack=0)=>rooms.find(([a,b,c,d,level])=>level===f&&x>=a-slack&&x<=c+slack&&z>=b-slack&&z<=d+slack)
// The front door is at z=0, though a room can stand forward of it. Ground that a record
// marks as open, such as a driveway, is outdoors wherever it lies.
const grounds=rooms.filter(q=>q[6])
export const outdoors=(x,z,f)=>f===0&&(z>0&&!roomAt(x,z,f)||grounds.some(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d))
const drop=(x,z)=>steps?steps[2]*clamp(Math.max(z-steps[0],steps[3]?Math.abs(x)-steps[3]:0)/steps[1]):.68*clamp((Math.hypot(x,z)-.837)/1.45)
// Between the handrails of the straight stairs, and a point on them from its
// distance across and along.
const railed=(x,z)=>(sideways?z:x)>=l+.256&&(sideways?z:x)<=r-.256
export const onFlight=(u,v,f)=>sideways?point(v,u,f):point(u,v,f)
export const ground=(x,z,f)=>f===3?rise:f===4?rise*(1-clamp(alongStair(x,z))):f===5?rise*arc(x,z):f===2?site.height*clamp(alongStair(x,z)):f===1?site.height:outdoors(x,z,f)?-drop(x,z):0
export const loc=(x,z,f)=>{
 if(f===4)return 'Front stairs'
 if(f===5||ramsey&&f===0&&x>2.62&&z< -12.45&&z> -13.65)return 'Spiral staircase'
 if(f===2)return ramsey?'Basement stairs':'Staircase'
 const room=roomAt(x,z,f)
 return !room&&outdoors(x,z,f)?'Front walk':(room||rooms.find(q=>q[4]===f))[5]
}
export const point=(x,z,f=0)=>({x,z,f})
// The front walk curves in from the left, or from the right where a record says so.
const side=site.fromRight?1:-1
export const walk=z=>side*.036*Math.max(0,z-2)**2
export const home=()=>({x:site.start?.[0]??side*3.54,z:site.start?.[1]??11.92,f:0,a:-side*.131,p:.186})
export function navigation(house){
 const occ=house.blocks,ok=new Uint8Array(N*(ramsey?4:site.stair?2:1)),prev=new Int32Array(N),queue=new Int32Array(N)
 const R=.16
 // A round footprint lets a shoulder clear the corner of a door frame.
 function clear(x,z,f){
  for(const b of occ){
   if(b[4]!==f||x<=b[0]-R||z<=b[1]-R||x>=b[2]+R||z>=b[3]+R)continue
   const dx=Math.max(b[0]-x,0,x-b[2]),dz=Math.max(b[1]-z,0,z-b[3])
   if(dx*dx+dz*dz<R*R)return false
  }
  return true
 }
 function free(x,z,f){
  if(f===5){
   const d=Math.hypot(x-winding.x,z-winding.z)
   return x>3.837&&d>.313&&d<(x<4.2?1.108:.87)
  }
  if(f===2||f===4)return railed(x,z)&&alongStair(x,z)>0&&alongStair(x,z)<1
  if(z>0&&f===0&&!roomAt(x,z,f)){
   if(site.start||z<.44&&Math.abs(x)>.405||!clear(x,z,f))return false
   if(porch&&z<porch[0][3])return porch.some(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d)
   return z<14.88&&(Math.abs(x-walk(z))<.932||Math.hypot(x,z)<2.21&&z>.28)
  }
  const v=sideways?x:z
  if(railed(x,z)&&(f===0&&(start-v)*direction>=0&&(start-v)*direction<.37||f===1&&(v-end)*direction>=0&&(v-end)*direction<.372))return true
  if(ramsey){
   if(x>3.837&&z< -11.92&&(f===0||f===3))return false
   if(railed(x,z)&&(f===0&&z>=end&&z<end+.31||f===3&&z<=start&&z>start-.32))return true
  }
  return !!roomAt(x,z,f,.005)&&clear(x,z,f)
 }
 function step(v,x,z){
   let f=v.f
   if(f===5){
    if(x<=3.837){
     if(Math.abs(z-winding.z)>.53)return null
     f=z<winding.z?0:3
    }else if(Math.abs(spiralAngle(x,z)-spiralAngle(v.x,v.z))>Math.PI)return null
   }else if(ramsey&&(f===0||f===3)&&x>3.837&&v.x<=3.837&&Math.abs(z-winding.z)<.53){
    if((z<winding.z)!==(f===0))return null
    f=5
   }else if(f===2){
    if(alongStair(x,z)<=0)f=0;else if(alongStair(x,z)>=1)f=1
   }else if(f===4){
    if(z>=end)f=0;else if(z<=start)f=3
   }else if(railed(x,z)){
    if(f===0&&alongStair(v.x,v.z)<=0&&alongStair(x,z)>0||f===1&&alongStair(v.x,v.z)>=1&&alongStair(x,z)<1)f=2
    else if(ramsey&&(f===0&&v.z>=end&&z<end||f===3&&v.z<=start&&z>start))f=4
   }
   return free(x,z,f)?{x,z,f}:null
 }
 // Walk the rear spiral along its centerline. A held forward input climbs
 // from below and descends from above. Reversing the stick retraces the steps.
 function spiralStep(p,distance){
   const radius=.668,threshold=3.837,center=winding.x-radius*Math.cos(begin)
   const half=radius*Math.sin(begin),landing=center-threshold,bend=radius*(endAngle-begin)
   const length=2*landing+bend
   const s=p.x<center&&Math.abs(p.z-winding.z)<.49?
    (p.z<winding.z?p.x-threshold:length-(p.x-threshold)):landing+arc(p.x,p.z)*bend
   const t=s+distance
   let x,z,a
   if(t<=landing){x=threshold+t;z=winding.z-half;a=Math.PI/2}
   else if(t>=length-landing){x=threshold+length-t;z=winding.z+half;a=-Math.PI/2}
   else{a=begin+(t-landing)/radius;x=winding.x-radius*Math.cos(a);z=winding.z-radius*Math.sin(a)}
   const f=Math.min(1,Math.abs(distance)*1.35/(Math.hypot(x-p.x,z-p.z)||1))
   const q=step(p,p.x+(x-p.x)*f,p.z+(z-p.z)*f)
   return q?{...q,tangent:a}:null
 }
 // Manual movement follows the frame if the thumb is a little off-center.
 // Probe only nearby reachable lanes. Never cross a wall or skip a stair step.
 function glide(v,x,z){
   const dx=x-v.x,dz=z-v.z,d=Math.hypot(dx,dz)
   if(!d)return null
   if(ramsey&&(v.f===0||v.f===3)&&v.x>3.16&&dx>.78*d&&Math.abs(v.z-winding.z)<.53){
    const aim=winding.z+(v.f===0?-.223:.223)
    const side=clamp(aim-v.z,-.64*d,.64*d)
    const x2=v.x+Math.sqrt(d*d-side*side)
    const align=step(v,x2,v.z+side)||step(v,v.x,v.z+side)
    if(align)return align
   }
   const direct=step(v,x,z)
   if(direct)return direct
   if(v.z>2.94&&!site.start&&outdoors(v.x,v.z,v.f)&&Math.abs(dz)>d*.62){
    // The curved outdoor path has no wall to slide along.
    const x2=walk(z)+clamp(x-walk(z),-.916,.916)
    if(Math.abs(x2-v.x)<d*1.65)return step(v,x2,z)
   }
   const zFirst=Math.abs(dz)>Math.abs(dx)
   const slide=()=>zFirst?step(v,x,v.z):step(v,v.x,z)
   if(!inFlight(v.f)&&Math.min(Math.abs(dx),Math.abs(dz))<d*.54){
    const side=zFirst?dx:dz,forward=Math.sign(zFirst?dz:dx)
    const pos=(u,t)=>point(v.x+(zFirst?u:forward*t),v.z+(zFirst?forward*t:u),v.f)
    const probe=(q)=>step(v,q.x,q.z)
    for(let i=1;i<=6;i++){
     for(const sign of side<0?[-1,1]:[1,-1]){
      const u=sign*i*.04,edge=pos(u,0)
      if(!probe(pos(u,.19))||!straight(v,edge)||!straight(edge,pos(u,.19)))continue
      const m=sign*Math.min(Math.abs(u),d*.84)
      return probe(pos(m,d*.47))||probe(pos(m,0))
     }
    }
   }
   const slide1=slide()
   if(slide1&&Math.hypot(slide1.x-v.x,slide1.z-v.z)>d*.03)return slide1
   return zFirst?step(v,v.x,z):step(v,x,v.z)
 }
 const ix=(x,z,f)=>Math.round((x-X)/pitch)+Math.round((z-Z)/pitch)*W+f*N
 const read=i=>({x:X+(i%W)*pitch,z:Z+Math.floor((i%N)/W)*pitch,f:Math.floor(i/N)})
 let ready=false
 function init(){
  if(ready)return
  for(let i=0;i<ok.length;i++){let {x,z,f}=read(i);if(f!==2)ok[i]=free(x,z,f)?1:0}
  ready=true
 }
 function straight(p,q){
  let n=Math.ceil(Math.hypot(q.x-p.x,q.z-p.z)*167),v=p
  for(let i=1;i<=n;i++){
    v=step(v,p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n)
    if(!v)return false
  }
  return v.f===q.f
 }
 function path(start,end){
   if(straight(start,end))return [end]
   if(start.f!==end.f||inFlight(start.f))return []
   init()
   const base=start.f*N,near=ix(start.x,start.z,0),goal=ix(end.x,end.z,0)
   let best=-1,score=Infinity,tail=0
   prev.fill(-1)
   // Set out from every cell within a short step, so a tight corner has a way out.
   for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){
    const i=near+dx+dz*W
    if(ok[base+i]&&straight(start,read(base+i))){prev[i]=i;queue[tail++]=i}
   }
   for(let head=0;head<tail;head++){
     let i=queue[head],{x,z}=read(i)
     let ds=(x-end.x)**2+(z-end.z)**2
     if(ds<score){best=i;score=ds}
     if(i===goal)break
     for(let a of [1,-1,W,-W,W+1,W-1,-W+1,-W-1]){
       let j=i+a
       if(j<0||j>=N||!ok[base+j]||prev[j]!==-1)continue
       if(Math.abs(a)>W-2&&Math.abs(a)!==W&&(!ok[base+i+(a>0?W:-W)]||!ok[base+i+a-(a>0?W:-W)]))continue
       prev[j]=i;queue[tail++]=j
     }
   }
   let steps=[]
   if(score>.24)return []
   for(let i=best;steps.push(read(i+base)),prev[i]!==i;)i=prev[i]
   let p=start,result=[]
   while(steps.length){
    let j=steps.length-1,lo=0
    while(lo<j){let k=(lo+j)>>1;if(straight(p,steps[k]))j=k;else lo=k+1}
    if(!straight(p,steps[j])){
     let q=steps[j],v=[point(q.x,p.z,p.f),point(p.x,q.z,q.f)].find(m=>straight(p,m)&&straight(m,q))
     if(v)result.push(v)
    }
    p=steps[j];result.push(p);steps.length=j
   }
   if(result.length&&straight(result.at(-1),end)&&free(end.x,end.z,end.f))result.push(end)
   return result
 }
 return {free,step,glide,spiralStep,path,init,straight}
}
const front=home()
export const views=[['front','Front walk',front.x,front.z,0,front.a,front.p,...site.front||[0,1.3]],...site.views]
export function viewpoint(id){
 const [,,x,z,f,a,p]=views.find(v=>v[0]===id)
 return {x,z,f,a,p}
}

// A stop's landmark in world space. Its height is stored from the floor it
// stands on, except in the Ramsey basement, where it is already absolute.
export function subject([id,,,,[x,y,z]]){
 const {f}=viewpoint(id)
 return [x,y+(f===3?rise:f===1&&!ramsey?site.height:0),z]
}

// The guide passes through the threshold, then uses the center of the stair
// flight to keep the visitor oriented as the elevation changes.
export const entrances=()=>site.start?[]:[9,6,3.7,2.26,.69,-.29].map(z=>point(walk(z),z))
export const inside=site.inside||[-.036,-1.75,.021]
export const frontInside=()=>point(inside[0],inside[1])
export function staircase(to,from){
 const mid=ramsey?1.186:(l+r)/2,d=direction
 const path=[onFlight(mid,start-.492*d),onFlight(mid,start+.042*d,2),onFlight(mid,end-.042*d,2),onFlight(mid,end+.501*d,1)]
 if(!to)path.reverse()
 return from.f===2?path.slice(2):path
}
export function upperFlight(up,from,rear=false){
 if(rear||from.f===5){
   const {x,z}=winding
   const a=from.f===5?arc(from.x,from.z):up?0:1
   let path=[]
   if(from.f!==5)path.push(point(3.544,z+(up?-.234:.234),up?0:3))
   let count=Math.ceil((up?1-a:a)*22)
   for(let j=from.f===5?1:0;j<=count;j++){
    const t=a+((up?1:0)-a)*j/(count||1),v=begin+t*(endAngle-begin)
    path.push(point(x-.668*Math.cos(v),z-.668*Math.sin(v),5))
   }
   path.push(point(3.551,z+(up?.234:-.234),up?3:0))
   return path
 }
 const path=[point(1.213,end+.503),point(1.213,end-.052,4),point(1.213,start+.052,4),point(1.213,start-.577,3)]
 if(!up)path.reverse()
 return from.f===4?path.slice(2):path
}
export function waypoints(start,to){
 let pts=[],from=start
 function add(path){pts.push(...path);from=path.at(-1)}
 if(loc(start.x,start.z,start.f)==='Front walk'&&!outdoors(to.x,to.z,to.f))add([...entrances().filter(t=>start.z>t.z+.1),frontInside()])
 if(from.f===3&&to.f!==3||from.f===4||from.f===5){
   add(upperFlight(to.f===3,from,from.f===5||from.f===3&&to.f===0&&to.z< -8.4))
 }
 if(from.f===2||from.f===1&&to.f!==1)add(staircase(to.f===1?1:0,from))
 if(to.f===3&&from.f!==3)add(upperFlight(true,from,from.z< -8.4))
 if(to.f===1&&from.f!==1)add(staircase(1,from))
 pts.push(to)
 return pts
}
export function route(nav,start,pts){
 if(pts.length===1&&pts[0].f!==start.f&&!inFlight(pts[0].f))pts=waypoints(start,pts[0])
 let from=start,steps=[]
 for(const q of pts){
  if(Math.hypot(q.x-from.x,q.z-from.z)<.018&&q.f===from.f)continue
  const path=nav.path(from,q)
  if(!path.length)return null
  for(const p of path){
   if(Math.hypot(from.x-p.x,from.z-p.z)<.012&&p.f===from.f)continue
   if(!nav.straight(from,p))return null
   steps.push(p);from=p
  }
  if(from.f!==q.f||Math.hypot(q.x-from.x,q.z-from.z)>.11)return null
 }
 return steps
}
