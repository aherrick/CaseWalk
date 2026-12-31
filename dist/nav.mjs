import {clamp,H as rise} from './layout.mjs'
import {roads,stair,site,key,ramsey,direction,alongStair,winding,spiralAngle,inFlight} from './cases.mjs'
// Walkable levels are 0 (entry), 1 (secondary level) and 3 (Boulder upstairs).
// 2 and 4 are straight flights. 5 climbs the rear spiral around the center post.
const turn=2*Math.PI, begin=.34, endAngle=turn-begin
const arc=(x,z)=>clamp((spiralAngle(x,z)-begin)/(endAngle-begin))
const pitch=.1,X=-10.7,Z=-19.6,W=171,H=351,N=W*H
const {l,r,start,end}=stair
export const ground=(x,z,f)=>f===3?rise:f===4?rise*(1-clamp(alongStair(z))):f===5?rise*arc(x,z):f===2?site.height*clamp(alongStair(z)):f===1?site.height:
  key==='moore'?-.52*clamp((z-1.8)/1.08):key==='petersen'?-1.17*clamp((z-.89)/1.81):key==='james'?-.648*clamp((z-2.03)/.898):z>0?-.68*clamp((Math.hypot(x,z)-.837)/1.45):0
export const loc=(x,z,f)=>{
 if(f===4)return 'Front stairs'
 if(f===5||ramsey&&f===0&&x>2.62&&z< -12.45&&z> -13.65)return 'Spiral staircase'
 if(f===2)return ramsey?'Basement stairs':'Staircase'
 if(key==='moore'&&f===0&&z>0&&z<=1.78&&x< -1.05)return 'Parlor'
 return roads.find(([a,b,c,d,L])=>L===f&&x>=a&&x<=c&&z>=b&&z<=d)?.[5]||(f===3?'Upper landing':f===1?site.rooms?.find(q=>q[4])?.[5]||'Basement landing':'Front hall')
}
export const point=(x,z,f=0)=>({x,z,f})
export const home=()=>({x:-3.54,z:11.92,f:0,a:.131,p:.186})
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
  if(f===2||f===4)return x>=l+.256&&x<=r-.256&&alongStair(z)>0&&alongStair(z)<1
  if(f===0&&z>0&&!(key==='moore'&&z<=1.78&&x< -1.05)){
   if(z<.44&&Math.abs(x)>.405||!clear(x,z,f))return false
   if(key==='moore'&&z<1.81)return x<3.2&&(x>-.805||x>=-1.05&&z>=.333&&z<=1.103)
   if(key==='petersen'&&z<2.74&&Math.abs(x)>.609)return false
   if(key==='james'&&z<2.99&&Math.abs(x)>.826)return false
   return z<14.88&&(Math.abs(x+.036*Math.max(0,z-2)**2)<.932||Math.hypot(x,z)<2.21&&z>.28)
  }
  if(x>=l+.256&&x<=r-.256&&(f===0&&(start-z)*direction>=0&&(start-z)*direction<.37||f===1&&(z-end)*direction>=0&&(z-end)*direction<.372))return true
  if(ramsey){
   if(x>3.837&&z< -11.92&&(f===0||f===3))return false
   if(x>=l+.256&&x<=r-.256&&(f===0&&z>=end&&z<end+.31||f===3&&z<=start&&z>start-.32))return true
  }
  for(let i=1;i<roads.length;i++){
    const q=roads[i]
    if(q[4]!==f||x<q[0]-.005||x>q[2]+.005||z<q[1]-.005||z>q[3]+.005)continue
    return clear(x,z,f)
  }
  return false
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
    if(alongStair(z)<=0)f=0;else if(alongStair(z)>=1)f=1
   }else if(f===4){
    if(z>=end)f=0;else if(z<=start)f=3
   }else if(x>=l+.256&&x<=r-.256){
    if(f===0&&alongStair(v.z)<=0&&alongStair(z)>0||f===1&&alongStair(v.z)>=1&&alongStair(z)<1)f=2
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
   if(v.f===0&&v.z>2.94&&Math.abs(dz)>d*.62){
    // The curved outdoor path has no wall to slide along.
    const x2=-.036*(z-2)**2+clamp(x+.036*(z-2)**2,-.916,.916)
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
const boulderViews=[
 // id, name, x, z, level, heading, tilt, plan label x / z
 ['front','Front walk',-3.54,11.92,0,.131,.186,0,1.3],
 ['hall','Front hall',-.027,-1.34,0,-.055,-.06,-.21,-2.64],
 ['living','Living room',-2.319,-4.711,0,-3.064,-.074,-3.81,-3.54],
 ['sun','Sunroom',-7.39,-3.126,0,-2.792,-.14,-7.29,-2.251],
 ['dining','Dining room',-7.158,-4.23,0,-.373,-.147,-8.14,-6.64],
 ['breakfast','Breakfast room',-2.995,-9.198,0,-1.503,-.568,-4.36,-9.125],
 ['kitchen','Kitchen',-.208,-7.134,0,-.161,-.117,-.43,-9.123],
 ['pantry','Butler’s pantry',2.349,-6.66,0,.01,-.081,2.544,-9.165],
 ['back','Back hall',.507,-13.008,0,1.61,-.084,.645,-13.01],
 ['spiral','Spiral staircase',2.774,-13.046,0,1.57,-.68,4.951,-13.08],
 ['landing','Landing',1.278,-1.417,1,-1.17,-.115,-.813,-2.89],
 ['train','Train room',-4.012,-9.281,1,-.019,.083,-4.566,-7.67],
 ['laundry','Laundry',-.577,-6.176,1,.151,-.102,-.13,-9.11],
 ['boiler','Boiler room',-2.774,-2.128,1,-1.379,-.109,-4.441,-1.63],
 ['cellar','Wine cellar',-7.766,-2.481,1,-2.171,-.216,-8.711,-1.48],
 ['study','John’s study',-1.049,-15.412,0,-.313,-.267,-1.631,-16.4],
 ['upper','Upper landing',1.211,-6.287,3,-.73,-.109,-.237,-4.365],
 ['play','Playroom',.241,-7.714,3,-.367,-.144,-.03,-9.319],
 ['hallway','Upper hall',-.501,-12.782,3,1.134,-.111,-1.672,-13.04],
 ['common','Common area',1.498,-13.327,3,-1.025,-.103,2.118,-14.517],
 ['spiraltop','Spiral landing',3.711,-12.721,3,-1.847,-.228,4.884,-13.058],
 ['bedroom','JonBenét’s room',.077,-17.759,3,-2.432,-.293,-1.691,-16.499]
]
export const views=ramsey?boulderViews:[boulderViews[0],...site.views]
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
export const entrances=()=>[9,6,3.7,2.26,.69,-.29].map(z=>point(-.036*Math.max(0,z-2)**2,z))
export const frontInside=()=>key==='moore'?point(.179,-1.165):point(-.036,-1.75)
export function staircase(to,from){
 const x=ramsey?1.186:(l+r)/2,d=direction
 const steps=[point(x,start-.492*d),point(x,start+.042*d,2),point(x,end-.042*d,2),point(x,end+.501*d,1)]
 if(!to)steps.reverse()
 return from.f===2?steps.slice(2):steps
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
 if(loc(start.x,start.z,start.f)==='Front walk')add([...entrances().filter(t=>start.z>t.z+.1),frontInside()])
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
