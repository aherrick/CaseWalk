import {hasTour,site,gallery,address,propertyIds} from './cases.mjs'

// The gallery and the tours share this script. Load only what the page needs.
const local=path=>new URL(path,import.meta.url)
function preload(path,as){
  const link=document.createElement('link')
  link.rel=as?'preload':'modulepreload'
  if(as)link.as=as
  link.href=local(path)
  document.head.appendChild(link)
}
function styles(path){
  return new Promise((resolve,reject)=>{
    const link=document.createElement('link')
    link.rel='stylesheet'
    link.onload=resolve
    link.onerror=reject
    link.href=local(path)
    document.head.appendChild(link)
  })
}
async function openPage(){
  if(hasTour){
    document.title='CaseWalk · '+site.title
    document.querySelector('meta[name="theme-color"]').content='#16202c'
    for(const image of ['surfaces','foliage'])preload(image+'.webp','image')
    for(const module of ['app','mesh','nav','guide','render','stick','notes'])preload(module+'.mjs')
  }else{
    for(const module of ['home','preview','plans'])preload('gallery/'+module+'.mjs')
  }
  await styles(hasTour?'style.css':'gallery/home.css')
  const page=document.getElementById(hasTour?'tour':'collection')
  document.body.appendChild(page.content)
  document.querySelectorAll('template').forEach(t=>t.remove())
  if(hasTour)await import('./app.mjs')
  else await import('./gallery/home.mjs')
}
// Links once looked like ?house=ramsey. Send those to the tour's page.
const saved=new URLSearchParams(location.search).get('house')
if(propertyIds.includes(saved))location.replace(address(saved))
else openPage().catch(error=>{
  const panel=document.createElement('p')
  panel.className='bootError'
  panel.innerHTML='CaseWalk could not open this page. <a href="'+gallery+'">Return to all properties</a> or <a href="">try again</a>.'
  document.body.replaceChildren(panel)
  console.error(error)
})
