// The look gesture is captured by the canvas, the walk gesture by this pad.
// Keep independent pointer IDs so lifting the right thumb never halts a walk.
export function movementPad({stage,pad,option,onStart,request,touch}){
 const knob=pad.querySelector('i')
 const state={x:0,y:0,id:null,reset}
 const narrow=matchMedia('(max-width:760px), (max-height:525px) and (orientation: landscape)')
 let chosen=null,cx=0,cy=0,r=1
 try{chosen=localStorage.getItem('casewalk-joystick')}catch{}
 function reset(){
  state.id=null;state.x=state.y=0
  knob.style.transform=''
  pad.classList.remove('held')
 }
 function update(){
  const enabled=chosen===null?touch||narrow.matches:chosen==='yes'
  if(!enabled)reset()
  option.checked=enabled
  pad.hidden=!enabled
  stage.classList.toggle('joystick',enabled)
  request()
 }
 option.onchange=()=>{
  chosen=option.checked?'yes':'no'
  try{localStorage.setItem('casewalk-joystick',chosen)}catch{}
  update()
 }
 function steer(e){
  if(state.id!==e.pointerId)return
  const dx=(e.clientX-cx)/r,dy=(cy-e.clientY)/r
  const len=Math.hypot(dx,dy),amount=Math.min(1,len)
  const power=Math.max(0,(amount-.115)/.885)**1.27
  state.x=dx*power/(len||1);state.y=dy*power/(len||1)
  knob.style.transform='translate('+(r*dx/Math.max(1,len))+'px,'+(-r*dy/Math.max(1,len))+'px)'
  request()
 }
 pad.onpointerdown=e=>{
  if(e.button!==0||state.id!==null)return
  e.preventDefault()
  onStart()
  pad.setPointerCapture(e.pointerId)
  const b=pad.getBoundingClientRect()
  cx=b.x+b.width*.5;cy=b.y+b.height*.5;r=b.width*.311
  state.id=e.pointerId;pad.classList.add('held');steer(e)
 }
 pad.onpointermove=steer
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{
  if(state.id===e.pointerId){reset();request()}
 }
 pad.oncontextmenu=e=>e.preventDefault()
 window.addEventListener('blur',reset)
 document.addEventListener('visibilitychange',reset)
 window.addEventListener('resize',()=>{reset();update()})
 update()
 return state
}
// One finger turns the view at a time. Another touch on the scene neither
// steers nor, when it lifts or is cancelled, ends the look in progress.
export function lookGesture({scene,onStart,onTurn,onEnd}){
 const state={id:null,reset}
 let x=0,y=0,moved=false
 function reset(){state.id=null}
 const end=lifted=>e=>{
  if(state.id!==e.pointerId)return
  reset()
  onEnd(lifted&&!moved,e)
 }
 scene.onpointerdown=e=>{
  if(e.button!==0||state.id!==null)return
  scene.setPointerCapture(e.pointerId)
  state.id=e.pointerId;x=e.clientX;y=e.clientY;moved=false
  onStart()
 }
 scene.onpointermove=e=>{
  if(state.id!==e.pointerId)return
  const dx=e.clientX-x,dy=e.clientY-y
  if(!moved&&Math.hypot(dx,dy)<4)return
  moved=true
  onTurn(dx,dy)
 }
 scene.onpointerup=end(true)
 scene.onpointercancel=scene.onlostpointercapture=end(false)
 window.addEventListener('blur',reset)
 document.addEventListener('visibilitychange',reset)
 return state
}
