import {cases,propertyIds,eras,address} from '../cases.mjs'
import './preview.mjs'

const properties=document.querySelector('.properties')
const buttons=document.querySelectorAll('button[data-view]')
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
for(const {name,years,ids} of eras){
  const era=document.createElement('section')
  era.innerHTML='<h3>'+name+' <span>'+years+'</span></h3><ul></ul>'
  era.lastChild.append(...ids.map(card))
  properties.appendChild(era)
}
function card(key,place,{length}){
  const {title,city,month,count}=cases[key]
  // On a wide screen the last two cards of an era, or four, sit two to a row.
  const half=length-place<=[0,4,2][length%3]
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
           sizes="(max-width: 760px) 95vw, (min-width: 1490px) ${half?660:430}px, (min-width: 1190px) ${half?44:29}vw, 45vw"
           alt="" width="1200" height="596" loading="lazy" decoding="async">
    </picture>
    <div class="description">
      <span class="date">${month}</span>
      <h4>${title}</h4>
      <span class="city">${icon('pin')}${city}</span>
    </div>
    <div class="details"><span>${icon('layers')}${count.floors} floor${count.floors===1?'':'s'}</span><span>${icon('walk')}${count.stops} stops</span></div>
    <span class="enter">${icon('door')}<span>Enter</span></span>`
  item.appendChild(link)
  return item
}

const total=kind=>propertyIds.reduce((n,id)=>n+cases[id].count[kind],0)
document.querySelector('.facts').innerHTML=[[propertyIds.length,'homes'],[total('stops'),'guided stops'],[total('sources'),'linked sources']]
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
