import {hasTour,site} from './cases.mjs'

// The collection and the viewer share a URL so saved ?house= links still go
// straight to the front walk. Only activate one page and its assets.
function preload(url,as){
  const link=document.createElement('link')
  link.rel=as?'preload':'modulepreload'
  if(as)link.as=as
  link.href=url
  document.head.appendChild(link)
}
function styles(href){
  return new Promise((resolve,reject)=>{
    const link=document.createElement('link')
    link.rel='stylesheet'
    link.onload=resolve
    link.onerror=reject
    link.href=href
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
openPage().catch(error=>{
  const panel=document.createElement('p')
  panel.className='bootError'
  panel.innerHTML='CaseWalk could not open this page. <a href="./">Return to all properties</a> or <a href="">try again</a>.'
  document.body.replaceChildren(panel)
  console.error(error)
})
