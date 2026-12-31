import {prepare,stride,builder} from '../dist/models/assemble.mjs'
import {gzipSync} from 'node:zlib'
import {writeFileSync} from 'node:fs'
const key=process.argv[2]||'ramsey'
const {data,...info}=prepare(await builder(key))
const header=Buffer.from(JSON.stringify(info,(k,v)=>typeof v==='number'?Math.round(v*10000)/10000:v))
const bytes=Buffer.alloc(header.length+4+data.length)
bytes.writeUInt32LE(header.length,0)
header.copy(bytes,4)
let j=header.length+4
for(let i=0;i<stride;i++){
 let last=0
 for(let k=i;k<data.length;k+=stride){
  bytes[j++]=data[k]-last
  last=data[k]
 }
}
let result=gzipSync(bytes,{level:9})
writeFileSync('dist/'+(key==='ramsey'?'house':key)+'.bin',result)
console.log('Faces:',info.count-1,'Mesh bytes:',data.length,'Packed bytes:',result.length,'Spatial groups:',info.calls.length)

