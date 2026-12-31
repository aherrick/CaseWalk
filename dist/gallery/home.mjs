import {cases,propertyIds,address} from '../cases.mjs'
import './preview.mjs'

const properties=document.querySelector('.properties')
const buttons=document.querySelectorAll('button[data-view]')
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
for(const key of propertyIds){
  const property=cases[key]
  const {title,city,month,stops,floors}=property
  const item=document.createElement('li')
  item.style.setProperty('--order',propertyIds.indexOf(key))
  const cover='gallery/'+key
  const link=document.createElement('a')
  link.className='property '+key
  link.href=address(key)
  link.innerHTML=`
    <picture class="cover">
      <source media="(max-width: 500px)" srcset="${cover}-760.webp">
      <img src="${cover}-760.webp" srcset="${cover}-760.webp 760w, ${cover}-1200.webp 1200w"
           sizes="(max-width: 760px) 95vw, (min-width: 1490px) 430px, (min-width: 1190px) 29vw, 45vw"
           alt="" width="1200" height="596" decoding="async">
    </picture>
    <div class="description">
      <span class="date">${month}</span>
      <h3>${title}</h3>
      <span class="city">${icon('pin')}${city}</span>
    </div>
    <div class="details"><span>${icon('layers')}${floors.filter(Boolean).length} floor${floors.filter(Boolean).length===1?'':'s'}</span><span>${icon('walk')}${stops.length} stops</span></div>
    <span class="enter">${icon('door')}<span>Enter</span></span>`
  item.appendChild(link)
  properties.appendChild(item)
}

const count=list=>propertyIds.reduce((n,id)=>n+cases[id][list].length,0)
document.querySelector('.facts').innerHTML=[[propertyIds.length,'homes'],[count('stops'),'guided stops'],[count('sources'),'linked sources']]
  .map(([n,label])=>'<li><b>'+n+'</b> '+label+'</li>').join('')
document.querySelector('.year').textContent=new Date().getFullYear()

function applyLayout(value){
  const layout=value==='list'?'list':'grid'
  properties.dataset.layout=layout
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.view===layout))
}
try{applyLayout(localStorage.getItem('casewalk-layout'))}catch{}
for(const button of buttons)button.onclick=()=>{
  applyLayout(button.dataset.view)
  try{localStorage.setItem('casewalk-layout',button.dataset.view)}catch{}
}
for(const button of document.querySelectorAll('[data-dialog]')){
  const modal=document.getElementById(button.dataset.dialog)
  button.onclick=()=>modal.showModal()
  modal.querySelector('.close').onclick=()=>modal.close()
  modal.onclick=e=>{
    if(e.target!==modal)return
    const b=modal.getBoundingClientRect()
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()
  }
}
