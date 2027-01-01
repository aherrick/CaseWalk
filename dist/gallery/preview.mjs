import {cases,propertyIds,address} from '../cases.mjs'
import {plans} from './plans.mjs'

// A marker walks the main floor of each house in turn and lights the rooms it
// passes. The walls and the walk come from the 3D model.
const preview=document.querySelector('.preview')
const link=preview.querySelector('a'),plan=preview.querySelector('.plan'),toggle=preview.querySelector('button')
const title=preview.querySelector('.house'),place=preview.querySelector('.place')
const still=matchMedia('(prefers-reduced-motion:reduce)')
const drawing=900,resting=1900,fading=450
let turn=propertyIds.indexOf('ramsey'),time=0,last=0,frame=0,visible=true,paused=false,rooms,walk,total,trail,marker

function open(id){
  const {title:name,city}=cases[id],{walls,furniture,steps}=plans[id]
  rooms=plans[id].rooms
  walk=plans[id].walk.map(([x,y])=>({x,y,at:0}))
  total=0
  for(let i=1;i<walk.length;i++)walk[i].at=total+=Math.hypot(walk[i].x-walk[i-1].x,walk[i].y-walk[i-1].y)
  const line=([x,y,X,Y])=>`M${x} ${y}L${X} ${Y}`
  plan.innerHTML='<g class="floor">'+rooms.map(([,x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')+'</g>'+
    '<path class="contents" d="'+furniture.map(([x,y,w,h])=>`M${x} ${y}h${w}v${h}h${-w}z`).concat(steps.map(line)).join('')+'"/>'+
    '<g class="walls">'+walls.map(wall=>`<path pathLength="1" style="--from:${wall[0]/1280}" d="${line(wall)}"/>`).join('')+'</g>'+
    '<path class="trail"/><g class="marker"><circle r="30"/><circle r="12"/></g>'
  trail=plan.querySelector('.trail');marker=plan.querySelector('.marker')
  link.href=address(id)
  title.textContent=name
  place.textContent=city
  preview.classList.remove('leaving')
  time=0
  move(0)
}
function move(distance){
  const next=Math.max(1,walk.findIndex(p=>p.at>=distance)),a=walk[next-1],b=walk[next]
  const t=(distance-a.at)/(b.at-a.at||1),x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t
  trail.setAttribute('d','M'+walk.slice(0,next).map(p=>p.x+' '+p.y).join('L')+'L'+x+' '+y)
  marker.setAttribute('transform','translate('+x+' '+y+')')
  const room=rooms.find(([,X,Y,w,h])=>x>=X&&x<=X+w&&y>=Y&&y<=Y+h)?.[0]
  if(!room||room===place.textContent)return
  place.textContent=room
  plan.querySelectorAll('rect').forEach((rect,i)=>{
    rect.classList.toggle('here',rooms[i][0]===room)
    if(rooms[i][0]===room)rect.classList.add('lit')
  })
}
function tick(now){
  frame=requestAnimationFrame(tick)
  time+=Math.min(50,now-last);last=now
  const walking=Math.min(14000,Math.max(7000,total*7)),end=drawing+walking+resting
  if(time>drawing)move(total*Math.min(1,(time-drawing)/walking))
  if(time>end)preview.classList.add('leaving')
  if(time>end+fading){
    // Stay with a house while someone is about to choose it.
    if(!link.matches(':hover,:focus-visible'))turn=(turn+1)%propertyIds.length
    open(propertyIds[turn])
  }
}
function update(){
  const run=visible&&!paused&&!still.matches
  if(!run)preview.classList.remove('leaving')
  preview.classList.toggle('paused',!run)
  if(run&&!frame){last=performance.now();frame=requestAnimationFrame(tick)}
  if(!run){cancelAnimationFrame(frame);frame=0}
}
function begin(){
  open(propertyIds[turn])
  if(still.matches){
    const {city}=cases[propertyIds[turn]]
    move(total)
    plan.querySelectorAll('rect').forEach(rect=>rect.className.baseVal='lit')
    place.textContent=city
  }
  update()
}
toggle.onclick=()=>{
  paused=!paused
  toggle.title=paused?'Play the walk':'Pause the walk'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.querySelector('use').setAttribute('href',paused?'#play':'#pause')
  update()
}
still.onchange=begin
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(preview)
begin()
