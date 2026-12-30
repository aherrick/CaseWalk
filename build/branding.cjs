// Run from the CaseWalk root. The small icon has fewer details for 16–32px.
const fs=require('node:fs'),sharp=require('sharp')
async function main(){
 const svg='artwork/CaseWalk.svg',small='artwork/favicon.svg'
 fs.mkdirSync('icons',{recursive:true})
 for (const target of ['icons/CaseWalk.svg','dist/mark.svg'])fs.copyFileSync(svg,target)
 fs.copyFileSync(small,'dist/favicon.svg')
 await sharp(svg).png().toFile('icons/CaseWalk-1024.png')
 await sharp(svg).resize(156).extend({left:12,top:12,bottom:12,right:12,background:'#fcf6e8'}).flatten({background:'#fcf6e8'}).png().toFile('dist/apple-touch-icon.png')
 const sizes=[16,20,24,32,40,48,64,96,128,256]
 const head=Buffer.alloc(6+16*sizes.length),parts=[head]
 head.writeUInt16LE(1,2);head.writeUInt16LE(sizes.length,4)
 let offset=head.length
 for(let [i,n] of sizes.entries()){
   const bytes=await sharp(n<=40?small:svg).resize(n).png().toBuffer(),j=6+i*16
   head[j]=head[j+1]=n%256;head.writeUInt16LE(1,j+4);head.writeUInt16LE(32,j+6)
   head.writeUInt32LE(bytes.length,j+8);head.writeUInt32LE(offset,j+12)
   offset+=bytes.length;parts.push(bytes)
   if(n===32)fs.writeFileSync('dist/favicon-32.png',bytes)
 }
 for (const name of ['dist/favicon.ico','icons/CaseWalk.ico'])fs.writeFileSync(name,Buffer.concat(parts))
}
main()
