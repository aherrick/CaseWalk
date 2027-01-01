import {roomView} from './notes.mjs'
import {movementPad,lookGesture} from './stick.mjs'
import {loadMesh} from './mesh.mjs'
import {clamp} from './layout.mjs'
import {site,key,ramsey,stair,rooms,whichFloor,inFlight,downhill,direction,spiralAngle} from './cases.mjs'
import {tourGuide} from './guide.mjs'
import {renderer,lens,project,clearOf} from './render.mjs'
import {loc,point,ground,outdoors,navigation,home,views,waypoints,route,staircase,inside,frontInside,upperFlight} from './nav.mjs'
const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('scene'),enter=$('enter'),next=$('next'),map=$('map'),about=$('about')
const {sin,cos,PI,atan2,hypot,abs}=Math
let camera=home(),house,nav,draw,keys=new Set(),tour=[],guided=false,turn=null,heading=null
let scroll=0,raf=0,last=0,quality=1,slow=0,high=0,lastPlace='',ready=false,dirty=true
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0
const delta=(a,b)=>atan2(sin(a-b),cos(a-b))
const eye=(v=camera)=>[v.x,ground(v.x,v.z,v.f)+1.584,v.z]
const optics=()=>lens(camera.a,camera.p,stage.clientWidth/stage.clientHeight)
const current=()=>loc(camera.x,camera.z,camera.f)
const outside=(p=camera)=>outdoors(p.x,p.z,p.f)
const away=r=>outside()&&hypot(camera.x,camera.z)>r
const request=()=>{if(!raf&&ready&&!document.hidden)raf=requestAnimationFrame(refresh)}
const stop=(keepPad=false)=>{if(!keepPad)stick?.reset();if(camera.f!==5)climb=0;guide.reset();tour=[];guided=false;turn=null;heading=null;scroll=0;keys.clear();$('reticle').hidden=true}
const onStart=()=>{last=0;request()}
const dist=(q,p=camera)=>hypot(p.x-q.x,p.z-q.z)
let stick,gaze,climb=0
const looking=()=>gaze.id!==null
const onSecond=()=>camera.f===3||camera.f===4||camera.f===5
let guide
function resize(factor=quality){
 const w=stage.clientWidth,h=stage.clientHeight
 const scale=Math.min(devicePixelRatio||1,2,Math.sqrt((touch?1070000:2220000)/(w*h)))*factor
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
  canvas.width=Math.max(2,Math.round(w*scale));canvas.height=Math.max(2,Math.round(h*scale))
 }
 dirty=false
}
function doorMove(dt,snap=false){
 let active=false
 for(let i=0;i<house.doors.length;i++){
  let d=house.doors[i],q=d.center
  let r=hypot(camera.x-q[0],camera.z-q[1],eye()[1]-1.584-d.y)
  let target=r<(d.open?2.12:1.69)?1:0
  d.open=target
  let from=d.angle,to=target*d.turn*1.574
  d.angle=snap?to:from+clamp(to-from,-dt*3.58,dt*3.58)
  if(abs(d.angle-to)>.001)active=true
 }
 return active
}
function jump(v){
 stop()
 camera={...v}
 fixFraming()
 doorMove(0,true);onStart()
}
function fixFraming(){
 if(dist(home())<.02){
   const [wide,tall]=site.facing||[[.131,.186],[.168,.151]]
   ;[camera.a,camera.p]=innerWidth/innerHeight<.8?tall:wide
 }
}
function lookAt(p,tilt){
 let a=atan2(p.x-camera.x,camera.z-p.z)
 turn={a,p:tilt}
 request()
}
function autoPath(pts,final){
 const steps=route(nav,camera,pts)
 if(!steps)return guide.blocked()
 tour=steps
 if(!tour.length){turn=final;request();return}
 guided=true;heading=final;onStart()
}
function enterHouse(){
 stop()
 autoPath(waypoints(camera,frontInside()),{a:inside[2],p:-.119})
}
function frontRoute(up,rear=camera.z< -10.4){
 stop()
 if(camera.f===4)rear=false
 if(camera.f===5)rear=true
 let pts=upperFlight(up,camera,rear)
 if(rear)pts.push(point(2.211,-13.092,up?3:0))
 autoPath(pts,{a:rear?(up?-2.13:-1.49):(up?-.627:-2.541),p:-.109})
}
function stairsRoute(to=Number(whichFloor(camera)!==1)){
 stop()
 const points=staircase(to,camera)
 if(ramsey&&!to)points.push(point(-.046,-6.012),point(-.047,-4.81))
 autoPath(points,{a:stair.turn[to],p:-.103})
}
const onScreen=point=>project(point,eye(),camera,stage.clientWidth,stage.clientHeight)
function interfaceUpdate(){
 const name=current(),front=name==='Front walk',out=outside()
 const placeKey=name+camera.f
 if(placeKey!==lastPlace){
   lastPlace=placeKey
   $('place').textContent=front?site.city:site.title
   $('period').textContent=out?site.month:inFlight(camera.f)?'Stairwell':site.floors[camera.f]
   $('room').textContent=front?site.title:name
 }
 guide.update(name,guided,turn)
 const ang=(site.north-camera.a)*180/PI
 $('needle').style.transform='rotate('+ang+'deg)'
 $('north').setAttribute('transform','rotate('+(-ang)+' 44 14)')
 const [u,v]=site.start?.slice(2)||[-.034,2.821]
 let [x,y,d]=onScreen([u,ground(u,v,0),v])
 const upright=innerWidth<innerHeight
 if(upright)y+=Math.min(61,innerHeight*.068)
 else if(innerHeight<525)y+=9
 else y+=20
 enter.hidden=guided||!away(3.12)||x<78||x>innerWidth-78||y<165||y>innerHeight-(upright?135:22)||d<.1
 if(!enter.hidden){enter.style.left=x+'px';enter.style.top=y+'px'}
 next.hidden=(out||!site.stair)&&!guided
 $('ascend').hidden=guided||out||!ramsey||camera.f!==0
 const up=ramsey?camera.f===1||camera.f===2&&whichFloor(camera)===1:downhill===(whichFloor(camera)===1)
 let label=guided?'Stop walking':up?'Walk upstairs':'Walk downstairs'
 if(label!==next.lastElementChild.textContent){
  next.lastElementChild.textContent=label
  next.setAttribute('aria-label',label)
  next.querySelector('use').setAttribute('href',guided?'#close':'#stairs')
 }
}
function moving(dt){
 let active=false
 let look=(a,p,speed)=>{
  let f=1-Math.exp(-dt*speed)
  camera.a+=delta(a,camera.a)*f;camera.p+=(p-camera.p)*f
 }
 if(tour.length){
  let q=tour[0],len=dist(q),dz=q.z-camera.z,dx=q.x-camera.x
  let a=atan2(dx,-dz),p=away(2.6)?.034:-.064
  const spiral=q.f===5||camera.f===5
  if(inFlight(camera.f)||inFlight(q.f)){
   const elevation=ground(q.x,q.z,q.f)-ground(camera.x,camera.z,camera.f)
   p=elevation<-.001?-.493:elevation>.001?.218:-.147
  }
  let speed=guided?(away(2.4)?3.24:spiral?.884:inFlight(camera.f)?1.62:2.08):2.49
  if(guided){
   if(len<.62&&tour.length>1){
    let r=tour[1],b=atan2(r.x-q.x,q.z-r.z)
    a+=delta(b,a)*(.48*(1-len/.62))
   }
   if(abs(delta(a,camera.a))>.718)speed*=.225
   look(a,p,6.57)
  }
  let step=Math.min(len,dt*speed),t=len>.000001?step/len:1
  let v=nav.step(camera,camera.x+t*dx,camera.z+t*dz)
  if(!v&&len>.135){guide.blocked();return true}
  if(v)Object.assign(camera,v)
  if(t>=.999||!v){
   Object.assign(camera,{x:q.x,z:q.z,f:q.f});tour.shift()
   if(!tour.length){turn=heading;heading=null;guided=false;$('reticle').hidden=true}
  }
  active=true
 }else if(turn){
   look(turn.a,turn.p,6.9)
   if(abs(delta(turn.a,camera.a))+abs(turn.p-camera.p)<.003)turn=null
   active=true
 }
 if(abs(scroll)>.005||keys.size||stick.x||stick.y){
  const key=s=>Number(keys.has(s))
  camera.a+=dt*1.57*(key('arrowright')-key('arrowleft'))
  let a=camera.a,s=dt*2.08,step=clamp(scroll,-dt*3.132,dt*3.132);scroll-=step
  let u=s*(stick.y+key('w')+key('arrowup')-key('s')-key('arrowdown'))+step
  let v=s*(stick.x+key('d')-key('a')),x=camera.x+u*sin(a)+v*cos(a),z=camera.z-u*cos(a)+v*sin(a)
  if(camera.f===5){
   if(!climb)climb=cos(a-spiralAngle(camera.x,camera.z))>=0?1:-1
   if(u){
    const q=nav.spiralStep(camera,climb*u*.48)
    if(q){
     camera.x=q.x;camera.z=q.z;camera.f=q.f
     if(!looking())look(q.tangent+(climb>0?0:PI),climb>0?.13:-.41,7)
     if(q.f!==5)climb=0
    }
   }
  }else{
   const q=nav.glide(camera,x,z)
   if(q){
    if(q.f===5)climb=camera.f===0?1:-1
    Object.assign(camera,q)
    if((camera.f===2||camera.f===4)&&!looking()){
     const slope=camera.f===4?-1:Math.sign(site.height)*direction,ahead=stair.sideways?sin(a):-cos(a)
     look(a,abs(ahead)<.5?-.071:slope*ahead>0?.244:-.462,4.5)
    }
   }
  }
  active=true
 }
 return active
}
let idleTimer=0,full=true
function refresh(t){
 raf=0
 let span=last?t-last:16.667,dt=clamp(span*.001,.001,.58)
 let active=!!(tour.length||keys.size||stick.x||stick.y||looking()||turn||abs(scroll)>.005)
 if(last&&span>30)slow++;else slow=Math.max(0,slow-1)
 if(last&&span<20)high++;else high=0
 if((slow>=6||span>75)&&quality>.55){
   quality=Math.max(.55,quality*(span>75?.62:.82));slow=0;dirty=true
 }
 if(high>=112&&quality<.99){quality=Math.min(1,quality+.09);high=0;dirty=true}
 // Movement stays in real time and fixed-size substeps keep collision tests reliable.
 let go=false,parts=Math.ceil(dt/.024)
 for(let i=0;i<parts;i++){
  go=moving(dt/parts)
  if(doorMove(dt/parts,reduced))go=true
 }
 if(dirty||active&&full||!active&&!full)resize(active?quality:1)
 full=!active
 draw(eye(),camera.a,camera.p,outside())
 interfaceUpdate()
 if(go||looking())last=t
 else last=0
 if(go)request()
 else if(active&&quality<.995&&!looking()){
  clearTimeout(idleTimer);idleTimer=setTimeout(()=>{if(!raf&&!looking())request()},230)
 }
}
function clicked(x,y){
 const {f,U,R,X,V}=optics()
 let dx=(2*x/innerWidth-1)*X,dy=(1-2*y/innerHeight)*V
 let dir=f.map((k,i)=>k+dx*R[i]+dy*U[i])
 let horiz=hypot(dir[0],dir[2]),u=dir[0]/horiz,v=dir[2]/horiz
 let src=eye(),q=camera,t=.1
 if(outside()&&camera.z>1.95&&v<0&&abs(camera.x-u*(camera.z/v))<.84&&src[1]-camera.z*dir[1]/(v*horiz)>.06){enterHouse();return}
 if(ramsey&&camera.f===0&&camera.z< -5.48&&camera.z> -6.77&&v>0&&abs(camera.x+u*(-5.47-camera.z)/v-1.28)<.74){stairsRoute();return}
 for(;t<12;t+=.06){
  let p=nav.step(q,camera.x+u*t,camera.z+v*t)
  if(!p)break
  q=p
  if(src[1]+t*dir[1]/horiz<=ground(p.x,p.z,p.f)||dir[1]/horiz>=-.08&&t>2.24)break
 }
 // For a tap on a visible floor, walk around a chair or a door jamb.
 // Reject long detours and lines of sight through full walls.
 if(!inFlight(camera.f)&&q.f===camera.f&&!outside()&&dir[1]/horiz<-.18){
  const dist=-1.584*horiz/dir[1],to=point(camera.x+dist*u,camera.z+dist*v,camera.f)
  if(dist<7&&dist>t+.08&&!outside(to)&&nav.free(to.x,to.z,to.f)){
   const wall=house.walls.some(([a,b,c,d,k])=>{
    if(k!==to.f)return false
    const s=a===c?(a-camera.x)/u:(b-camera.z)/v
    const m=a===c?camera.z+s*v:camera.x+s*u
    return s>0&&s<dist&&(a===c?(m-b)*(m-d):(m-a)*(m-c))<=0
   })
   if(!wall){
    const path=route(nav,camera,[to])
    let p=camera,length=0
    for(const w of path||[]){length+=hypot(w.x-p.x,w.z-p.z);p=w}
    if(path?.length&&length<dist+2.6){tour=path;onStart();return}
   }
  }
 }
 if(q===camera||t<.21){lookAt({x:camera.x+u,z:camera.z+v},clamp(Math.asin(dir[1]/hypot(...dir)),-.854,.87));return}
 if(camera.f===4||q.f===4||ramsey&&q.f!==camera.f&&(q.f===3||camera.f===3)&&camera.z>-8.5){frontRoute(v<0,false);return}
 if(camera.f===5||q.f===5){
  const up=camera.f===5?spiralAngle(q.x,q.z)>spiralAngle(camera.x,camera.z):camera.f===0
  frontRoute(up,true);return
 }
 if(camera.f===2||q.f===2){
   stairsRoute(Number((stair.sideways?u:v)*direction>0))
   return
 }
 tour=[q]
 onStart()
}
function controls(){
 let from=camera
 gaze=lookGesture({
  scene:canvas,
  onStart(){stop(true);from={...camera}},
  onTurn(dx,dy){
   const rate=Math.min(.0062,Math.max(.0027,2.821/stage.clientWidth))
   camera.a=from.a-dx*rate;camera.p=clamp(from.p+dy*rate,-1.27,1.21)
   request()
  },
  onEnd(tapped,e){
   if(tapped&&stick.id===null)clicked(e.clientX,e.clientY)
   request()
  }
 })
 canvas.onwheel=e=>{
   e.preventDefault()
   const left=scroll;stop()
   scroll=clamp(left-clamp(e.deltaY*(e.deltaMode===1?.077:.0063),-1,1),-1.9,1.9);request()
 }
 enter.onclick=enterHouse
 next.onclick=()=>{if(guided){stop();request()}else if(onSecond())frontRoute(false);else stairsRoute()}
 $('ascend').onclick=()=>frontRoute(true)
 stick=movementPad({stage,pad:$('movePad'),option:$('useStick'),onStart:()=>{stop();last=0},request,touch})
 guide=tourGuide({position:()=>camera,stop,jump,autoPath,request,onScreen,
  clearOf:(card,point,view)=>clearOf(card,point,eye(view),view,stage.clientWidth,stage.clientHeight)})
 $('compass').onclick=()=>{stop();turn={a:site.north,p:0};request()}
 document.addEventListener('keydown',e=>{
  if(about.open||map.open||$('guide').open||e.altKey||e.ctrlKey||e.metaKey)return
  let k=e.key.toLowerCase()
  if(k==='m')return showMap()
  if(k==='escape'){stop();request();return}
  if(!['a','w','d','s','arrowup','arrowdown','arrowleft','arrowright'].includes(k))return
  e.preventDefault()
  if(!keys.size)stop()
  keys.add(k);request()
 })
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 window.addEventListener('blur',()=>keys.clear())
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=0;request()}})
 window.addEventListener('resize',()=>{dirty=true;if(!looking())fixFraming();request()})
 $('tap').textContent=touch?'Tap to walk':'Click to walk'
 $('infoButton').onclick=()=>{stop();request();about.showModal()}
 $('mapButton').onclick=showMap
 $('first').onclick=()=>drawMap(0)
 $('lower').onclick=()=>drawMap(1)
 $('upper').onclick=()=>drawMap(3)
 $('reset').onclick=()=>{map.close();jump(home())}
 for(let d of [map,about,$('guide')]){
  d.querySelector('[data-close]').onclick=()=>d.close()
  d.addEventListener('click',e=>{if(e.target===d){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}})
 }
 if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
  $('fullscreen').hidden=false
  $('fullscreen').onclick=async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('fullscreen').hidden=true}
  }
  document.addEventListener('fullscreenchange',()=>{$('fullscreen').querySelector('use').setAttribute('href',document.fullscreenElement?'#exit':'#expand')})
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;$('load').hidden=false})
 canvas.addEventListener('webglcontextrestored',()=>location.reload())
}

function showMap(){
 stop();request();drawMap(whichFloor(camera));map.showModal()
}
function drawMap(f){
 $('first').setAttribute('aria-pressed',String(!f));$('lower').setAttribute('aria-pressed',String(f===1));$('upper').setAttribute('aria-pressed',String(f===3))
 let h='',labels=''
 $('whereKey').style.visibility=f===whichFloor(camera)?'visible':'hidden'
 // Keep the front approach below the plan when switching houses.
 let list=views.slice(1).filter(v=>v[4]===f);$('mapStop').hidden=!(ramsey&&f===1)
 const parts=new Map()
 for(const room of rooms)if(room[4]===f)parts.set(room[5],[...parts.get(room[5])||[],room])
 // A large plan shrinks to fit the screen, so its labels grow to stay readable.
 const [left,top,wide,tall]=site.bounds[f].split(' ').map(Number),grow=Math.max(1,wide/18,tall/17.4)
 function label(v){
  const [id,title,,,,,,x,z,short]=v,words=(short||title).split(' ')
  const badge=!!guide.stopFor(id),shift=badge?.443:0
  const avoid=f===whichFloor(camera)&&Math.abs(camera.x-x)<1.4&&Math.abs(camera.z-z-shift)<.72
  const labelZ=avoid&&site.floors.length===1?z+(camera.z>z?-.47:.39):z
  const lines=words.map((s,i)=>'<tspan x="0" y="'+(shift+.19+(i-(words.length-1)*.5)*.655)+'">'+s+'</tspan>').join('')
  return '<g transform="translate('+x+' '+labelZ+') scale('+grow+')">'+(badge?'<use href="#flag" x="-.481" y="'+[-.956,-1.119,-1.45][words.length-1]+'" width=".962" height=".962" color="#ffcf89" pointer-events="none"/>':'')+'<text>'+lines+'</text></g>'
 }
 $('roomList').innerHTML='<option value="" selected>Go to room…</option>'+list.map(v=>'<option value="'+v[0]+'">'+v[1]+'</option>').join('')
 $('roomList').onchange=e=>{if(e.target.value){guide.jumpRoom(e.target.value)}}
 let stroke=house.walls.filter(a=>a[4]===f).map(a=>'M'+a[0]+','+a[1]+' L'+a[2]+','+a[3]).join(' ')
 const labelled=new Set()
 // A spot named within a room is listed before it. Paint from the end to leave it on top.
 const spot=([a,b,c,d])=>rooms.filter(r=>r[4]===f&&r[0]<=a&&r[1]<=b&&r[2]>=c&&r[3]>=d).length>1
 for(const [name,rects] of [...parts].reverse()){
  const v=roomView(name),marked=guide.stopFor(v[0])?'marked':''
  h+='<g role="button" class="room '+(current()===name?'where ':'')+(rects.some(spot)?'spot ':'')+marked+'" data-room="'+v[0]+'" aria-label="'+(name==='Foyer'?name:v[1])+'" tabindex="0">'+
   rects.map(([a,b,c,d])=>'<rect x="'+a+'" y="'+b+'" width="'+(c-a)+'" height="'+(d-b)+'"/>').join('')+'</g>'
  if(v[4]===f&&!labelled.has(v))labels+='<g class="room '+marked+'" data-label="'+v[0]+'">'+label(v)+'</g>'
  labelled.add(v)
 }
 h+='<g pointer-events="none"><path stroke="#d4cbc0" d="'+stroke+'"/>'
 if(site.stair){
  const {l,r}=stair,near=Math.min(stair.start,stair.end),run=abs(stair.end-stair.start)
  h+='<g'+(stair.sideways?' transform="matrix(0 1 1 0 0 0)"':'')+'><path d="M'+l+' '+near+'V'+(near+run)+'H'+r+'V'+near+'Z" fill="#202b37"/>'
  for(let i=1;i<13;i++)h+='<path d="M'+l+' '+(near+i*run/13)+'H'+r+'" stroke="#a7adb3" stroke-width=".043"/>'
  h+='</g>'
 }
 if(ramsey&&f!==1){
  h+='<circle cx="4.82" cy="-13.05" r=".94" fill="none" stroke="#e6d6bf"/>'
  for(let j=0;j<15;j++){
   let a=j*2*Math.PI/15
   h+='<path d="M4.82 -13.05l'+(.942*cos(a))+' '+(.942*sin(a))+'" stroke="#aab1ba" stroke-opacity=".42" stroke-width=".038"/>'
  }
 }
 h+=site.marks?.[f]||''
 if(!f)h+='<path d="M-.74 .08Q0 1.35 .74 .08M-1.04 .19Q0 1.83 1.04 .19" stroke-width=".055"/>'
 if(f===whichFloor(camera)){
  let x=camera.x,z=camera.z
  if(outside()&&!site.start){x=0;z=1.02}
  // Deep grounds run off the plan, where the marker waits at the edge.
  z=Math.max(z,top+.6);x=Math.min(x,left+wide-.6)
  h+='<g transform="translate('+x+' '+z+') rotate('+camera.a*180/PI+') scale('+grow+')" stroke="none"><path d="M0 0 L-.46 -.94 L.46 -.94Z" fill="#ffd696" opacity=".43"/><circle r=".253" fill="#ffd38b" stroke="#1c2330" stroke-width=".084"/></g>'
 }
 h+=labels+'</g>'
 $('drawing').innerHTML='<svg role="group" aria-label="Room positions" xmlns="http://www.w3.org/2000/svg" viewBox="'+site.bounds[f]+'">'+h+'</svg>'
 for(let el of $('drawing').querySelectorAll('[data-room]')){
   el.onclick=()=>{guide.jumpRoom(el.dataset.room)}
   el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.onclick()}}
 }
}
async function start(){
 $('room').textContent=site.title;$('place').textContent=site.city;$('period').textContent=site.month
 document.title='CaseWalk · '+site.title
 const images=Promise.all(['surfaces',ramsey?'illumination':key+'-illumination','foliage'].map(s=>new Promise((resolve,reject)=>{
  let i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Unable to load the room textures.'));i.src=new URL(s+'.webp',import.meta.url)
 })))
 house=await loadMesh(key);house.daylight=!site.evening;house.pool=key==='fox';house.clear=site.clear;nav=navigation(house)
 draw=renderer(canvas,house,await images)
 // Geometry and pixels now live on the GPU. Release construction arrays.
 delete house.data
 controls();fixFraming();resize();ready=true;refresh(0)
 $('load').hidden=true
 if('requestIdleCallback' in window)requestIdleCallback(nav.init,{timeout:1200});else setTimeout(nav.init,320)
}
start().catch(err=>{$('load').textContent=err.message;console.error(err)})

