import {noteFor,roomView} from './notes.mjs'
import {site,key,cases,ramsey,propertyIds,gallery,address} from './cases.mjs'
import {subject,viewpoint,views,waypoints} from './nav.mjs'
const $=id=>document.getElementById(id),guide=$('guide'),card=$('history'),pin=$('landmark'),map=$('map')
const stopFor=id=>site.stops.find(e=>e[0]===id)
const svg=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>'
const houses={
 petersen:'M3 36h58M13 32V4h38v28M10 4h44M10 7h44M13 32h38M20 11v4m12-4v4m12-4v4M20 19v4m12-4v4m12-4v4M20 27v3m12-3v3m8 2v-6h8v6m-9 2h10m-12 2h14',
 james:'M3 36h58M9 36V18L32 3l23 15v18M5 20 32 2l27 18M6 21h52M15 36V22m34 0v14M19 26v5m26-5v5m-17 5V25h8v11m-7-20v-4q3-5 6 0v4z',
 fox:'M2 36h60M4 36V20h13L31 3l14 17h14v16M16 36V21L31 5l14 16v15M24 36V25h14v11M28 19v-6h6v6zM9 28v4m4-4v4m38-12v16m5-16v16M6 19l4-6 4 6M45 19l6-7 7 7M19 14V5h4v5',
 ramsey:'M3 36h57M7 36V19L23 4l16 15v17M2 23 23 3l16 15 8-8 14 13M37 36V22l11-10 10 10v14M44 36V24h8v12M13 36V23h16v13M21 23v13M15 7v-4h-4v12M18 13v5m6-5v5m6-5v5',
 borden:'M3 36h58M8 36V14L30 2l22 12v22M4 15 30 1l26 14M8 15h44M14 20v4m11-4v4m11-4v4m9-4v4M14 29v4m11-4v4M36 36V27h10v9M28 8h4v3h-4zM14 9V3h4v4',
 moore:'M2 36h60M6 36V18L19 4l14 14v18M3 20 19 2l17 18M33 20h21l6 5H33M58 25v11m-12-11v11M11 28v5m12-5v5m16-5v8m13-8v4M14 21v-4q4-6 8 0v4zM43 20v-8h5v8',
 lindbergh:'M2 36h60M5 36V18L14 6l9 12v18M41 36V18l9-12 9 12v18M2 21 14 4l11 16M39 20 50 4l12 17M20 11h24M25 20h14M29 36V25h6v11M11 25v5m6-5v5m30-5v5m6-5v5M14 14v4m36-4v4M27 17v-3l2-2 2 2v3m2 0v-3l2-2 2 2v3',
 joplin:'M4 36h56M9 36V14m46 0v22M4 14l9-7h38l9 7zM9 22h46M14 19.5v-3h4v3zm5 0v-3h4v3zm5 0v-3h4v3zM38 19.5v-3h4v3zm5 0v-3h4v3zM12 36V26h6v10M22 36V26h13v10M28.5 26v10M39 36V26h13v10M45.5 26v10M44 7V3h4v4',
 sheppard:'M2 36h60M5 36V22h38v14M4 22V12l1-5h22l1 5v10M4 12h24M28 14h14l1 8M7 19v-6h9v6zM10 13v6m3-6v6M19 19v-6h7v6zM22 13v6M33 19v-4h4v4M8 33v-7h9v7zM11 26v7m3-7v7M29 36V26h5v10M26 26l5.5-3 5.5 3M37 33v-6h4v6M48 36V27h12v9M47 27l2-6h10l2 6M50 36v-6h3v6m2 0v-6h3v6',
 evers:'M2 36h60M2 20l13-6h34l13 6zM5 20v16m4-16v16m11-16v16m17-16v16m22-16v16M11 36V25h6v11M24 31v-7h10v7zM27.5 24v7m3-7v7M41 30v-7h4v7zM51 30v-7h4v7z',
 paine:'M2 36h60M5 36V21m14 0v15m39-15v15M2 21l8-7h9l8 7zM17 14l2-2h38l5 9H27M8 36V26h8v10M8 31h8M22 36V25h5v11M33 31v-7h11v7zM38.5 24v7M50 31v-7h4v7z',
 simpson:'M2 36h60M6 36V21m16 15V21m20 0v15m16 0V24M3 21h3L24 3l18 18h3M18 9H9L4 21M30 9h22l8 15H42M14 21h20M19 20v-6h10v6zM22.3 14v6m3.4-6v6M28 36V26h6v10M10 32v-5h7v5zM13.5 27v5M46 36v-8h8v8M46 32h8'
}
export function tourGuide({position,stop,jump,autoPath,request,onScreen,clearOf}){
 let goal=null,shown=null,marker=null,notice=0,manualRoom=''
 function dismiss(){shown=null;card.hidden=true;$('readNote').setAttribute('aria-expanded','false')}
 function reset(){
  goal=null;dismiss();$('routeMessage').hidden=true;clearTimeout(notice)
 }
 function fill(item){
  const [,title,,body,anchor,ref,day='Room notes',time='',known='']=item,refs=[ref].flat()
  card.querySelector('.date b').textContent=day
  card.querySelector('.date span').textContent=time
  card.querySelector('h2').textContent=title
  card.querySelector('p').textContent=body
  $('proof').innerHTML='<span>'+known+'</span>'+refs.map((n,i)=>'<a href="'+site.sources[n][1]+'" title="'+site.sources[n][0]+'" target="_blank" rel="noopener noreferrer">Source'+(refs.length>1?' '+(i+1):'')+'</a>').join('')
  $('continueTour').textContent=!anchor||site.stops.at(-1)===item?'All stops':'Next stop'
 }
 function display(item){
  if(!item)return
  shown=item
  fill(item)
  card.hidden=false
  card.querySelector('p').scrollTop=0
  $('readNote').setAttribute('aria-expanded','true')
 }
 // The view on arrival. Measure the note first so it cannot hide its subject.
 function arrival(item){
  const view=viewpoint(item[0])
  if(!item[4])return view
  fill(item)
  card.hidden=false
  const box=card.getBoundingClientRect()
  card.hidden=true
  return clearOf(box,subject(item),view)
 }
 function visit(item){
  if(guide.open)guide.close()
  if(map.open)map.close()
  stop()
  goal=item
  autoPath(waypoints(position(),viewpoint(item[0])),arrival(item))
 }
 function jumpRoom(id){
  const item=noteFor(id)
  if(map.open)map.close()
  jump(arrival(item))
  display(item)
 }
 function blocked(){
  const item=goal;stop()
  const msg=$('routeMessage')
  msg.replaceChildren()
  if(item){
   const button=document.createElement('button')
   button.textContent='Path blocked · Go to '+item[1]
   button.onclick=()=>jumpRoom(item[0])
   msg.appendChild(button)
  }else msg.textContent='Move a step and try again.'
  msg.hidden=false;notice=setTimeout(()=>{msg.hidden=true},6000)
  request()
 }
 function update(name,guided,turning){
  const camera=position(),basement=ramsey&&camera.f===1
  if(goal&&!guided&&!turning){display(goal);goal=null}
  const moving=guided||!!goal
  if(manualRoom!==name){
   manualRoom=name
   const view=roomView(name)
   $('readNote').hidden=!view
   $('readNote').setAttribute('aria-label','Read about '+(name==='Front walk'?site.title:name))
   if(shown&&shown[0]!==view?.[0]&&!moving)dismiss()
   if(basement&&name==='Wine cellar'&&!moving&&!shown)display(stopFor('cellar'))
  }
  const approach=basement&&(name==='Basement landing'||name==='Boiler room')
  let item
  if(!moving&&!shown)item=site.stops.find(([id])=>{
    if(id==='cellar'){
     if(!approach||camera.x< -6.71)return false
     if(camera.x<=-2.12)return true
     const z=camera.z+(-2.52-camera.z)*(-2.12-camera.x)/(-7.05-camera.x)
     return z> -2.589&&z< -1.472&&camera.z> -3.76
    }
    if(id==='spiral')return camera.f===0&&(name==='Back hall'||name==='Spiral staircase')
    if(id==='train')return name==='Train room'&&camera.z< -8.4
    return views.find(v=>v[0]===id)?.[1]===name
  })
  let visible=false
  if(item){
   const [u,v,d]=onScreen(subject(item))
   if(d>.24&&u>23&&u<innerWidth-23&&v>152&&v<innerHeight-(innerWidth>760||innerHeight<526?103:188)){
    if(marker!==item){
     marker=item;pin.querySelector('b').textContent=item[1]
     pin.setAttribute('aria-label','Walk to '+item[1])
    }
    pin.style.left=u+'px';pin.style.top=v+'px'
    pin.style.setProperty('--offset',(Math.max(101,Math.min(innerWidth-101,u))-u)+'px')
    visible=true
   }
  }
  pin.hidden=!visible
  $('nearby').hidden=!approach||moving||!!shown||visible
 }
 function show(list){
  if(!guide.open){stop();request();guide.showModal()}
  $('tourTitle').textContent=list?'Choose a house':site.title
  $('walkTab').setAttribute('aria-pressed',String(!list))
  $('housesTab').setAttribute('aria-pressed',String(list))
  $('stopList').hidden=list;$('caseList').hidden=!list
  guide.scrollTop=0
 }
 const title=site.title
 $('room').textContent=title;$('place').textContent=site.city;$('period').textContent=site.month
 document.title='CaseWalk · '+title
 $('scene').setAttribute('aria-label','Walkable 3D reconstruction of '+title)
 $('about').querySelector('h2').textContent=title
 $('intro').textContent=site.intro
 $('scope').textContent=site.scope
 $('references').innerHTML=site.sources.map(([label,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a></li>').join('')
 $('first').textContent=site.floors[0];$('lower').textContent=site.floors[1]||''
 $('lower').hidden=!site.stair
 $('first').parentElement.hidden=!site.stair
 $('upper').hidden=!ramsey
 let day
 $('stopList').innerHTML='<p class="guideHint">The stops run in time order. Choose one to walk there from your current position.</p>'+site.stops.map(([id,label,desc,,,,date,time,known])=>(date===day?'':'<h3>'+(day=date)+'</h3>')+'<button data-stop="'+id+'"><span class="num">'+svg('flag')+'</span><span class="itemName"><span class="when">'+(time&&'<b>'+time+'</b> · ')+known+'</span><strong>'+label+'</strong><small>'+desc+'</small></span><span class="floor">'+(viewpoint(id).f?site.floors[viewpoint(id).f]:'Main')+'</span></button>').join('')+'<button class="subtle" id="frontWalk">'+svg('door')+'Return to front walk</button>'
 for(const el of $('stopList').querySelectorAll('[data-stop]'))el.onclick=()=>visit(stopFor(el.dataset.stop))
 $('frontWalk').onclick=()=>{guide.close();jump(viewpoint('front'))}
 $('caseList').innerHTML=propertyIds.map(id=>{const c=cases[id];return '<a href="'+address(id)+'" '+(id===key?'aria-current="page"':'')+'><svg class="houseLine" viewBox="0 0 64 40"><path d="'+houses[id]+'"/></svg><span class="itemName"><strong>'+c.title+'</strong><small>'+c.city+' · '+c.month.slice(-4)+'</small></span>'+(id===key?svg('check'):'')+'</a>'}).join('')
 $('caseList').insertAdjacentHTML('beforeend','<a href="'+gallery+'" class="allProperties">'+svg('grid')+'All properties</a>')
 $('caseList').querySelector('[aria-current]').onclick=e=>{e.preventDefault();show(false)}
 $('guideButton').onclick=()=>show(false)
 $('walkTab').onclick=()=>show(false)
 $('housesTab').onclick=()=>show(true)
 $('dismiss').onclick=()=>{dismiss();request()}
 $('continueTour').onclick=()=>{
   const next=shown?.[4]&&site.stops[site.stops.indexOf(shown)+1]
   if(next)visit(next);else show(false)
 }
 $('readNote').onclick=()=>{
  if(shown)dismiss()
  else{stop();display(noteFor(roomView(manualRoom)?.[0]))}
  request()
 }
 pin.onclick=()=>visit(marker)
 $('nearby').onclick=()=>visit(stopFor('cellar'))
 $('mapStop').onclick=()=>jumpRoom('cellar')
 return {reset,blocked,update,jumpRoom,stopFor}
}
