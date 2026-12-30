// Pure input test. No renderer or device emulation is needed here.
import {movementPad,lookGesture} from '../dist/stick.mjs'
import assert from 'node:assert/strict'
const events={},store={}
globalThis.document=globalThis.window={addEventListener:(type,cb)=>events[type]=cb}
globalThis.matchMedia=()=>({matches:false})
globalThis.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v}
const pad={
 getBoundingClientRect:()=>({width:100,height:100,x:20,y:300}),
 classList:new Set(),querySelector:()=>({style:{}}),setPointerCapture:id=>{pad.captured=id}
}
pad.classList.remove=pad.classList.delete
const option={}
let starts=0
const opts={pad,option,request:()=>{},onStart:()=>starts++,touch:true,stage:{classList:{toggle(){}}}}
const js=movementPad(opts)
assert.equal(option.checked,true)
const finger=(pointerId,clientX,clientY)=>({pointerId,clientX,clientY,button:0,preventDefault(){}})
pad.onpointerdown(finger(1,70,350))
assert.equal(js.id,1)
assert.equal(js.y,0)
pad.onpointermove(finger(1,70,331))
assert.ok(js.y>0&&js.y<1)
pad.onpointerdown(finger(2,72,348))
pad.onpointermove(finger(2,70,410))
pad.onpointerup(finger(2,70,410))
assert.equal(js.id,1)
assert.equal(starts,1)
assert.ok(js.y>0)
pad.onpointermove(finger(1,170,250))
assert.ok(Math.abs(Math.hypot(js.x,js.y)-1)<.0001)
assert.equal(js.x,js.y)
pad.onpointercancel(finger(1,78,344))
assert.equal(js.y,0)
assert.equal(js.id,null)
for(const e of ['resize','blur','visibilitychange']){
 pad.onpointerdown(finger(3,20,350))
 assert.equal(js.x,-1)
 events[e]()
 assert.equal(js.id,null)
 assert.equal(js.x,0)
}
option.checked=false;option.onchange()
assert.ok(pad.hidden)
movementPad(opts);assert.ok(pad.hidden)

// Only the finger that started a look can steer it or end it.
const turns=[],ends=[],scene={setPointerCapture(){}}
const look=lookGesture({scene,onStart(){},onTurn:(x,y)=>turns.push([x,y]),onEnd:tapped=>ends.push(tapped)})
scene.onpointerdown(finger(1,200,400))
scene.onpointerdown(finger(2,90,300))
scene.onpointermove(finger(2,60,300))
for(const type of ['pointerup','pointercancel','lostpointercapture'])scene['on'+type](finger(2,60,300))
assert.equal(look.id,1)
assert.deepEqual(turns,[])
scene.onpointermove(finger(1,150,420))
assert.deepEqual(turns,[[-50,20]])
scene.onpointerup(finger(1,150,420))
scene.onlostpointercapture(finger(1,150,420))
assert.deepEqual(ends,[false],'a drag is not a tap')
scene.onpointerdown(finger(3,10,10))
scene.onpointerup(finger(3,11,12))
assert.deepEqual(ends,[false,true])
console.log('Joystick and look input checks passed')
