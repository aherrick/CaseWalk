export const stride=20
async function fallback(key){
 const {prepare,builder}=await import('./models/assemble.mjs')
 return prepare(await builder(key))
}
export async function loadMesh(key='ramsey'){
 if(!window.DecompressionStream)return fallback(key)
 try{
  const res=await fetch(new URL((key==='ramsey'?'house':key)+'.bin',import.meta.url))
  if(!res.ok)throw Error('Missing mesh')
  const buffer=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const p=new DataView(buffer).getUint32(0,true)
  const mesh=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,p)))
  let bytes=new Uint8Array(buffer,4+p),dst=mesh.data=new Uint8Array(bytes.length)
  // Channel-wise deinterleaving and delta coding reduces the network payload.
  for(let i=0,j=0;i<stride;i++){
   let v=0
   for(let k=i;k<bytes.length;k+=stride)dst[k]=v=(v+bytes[j++])&255
  }
  return mesh
 }catch{return fallback(key)}
}
