// Run from project root. Rebuild after changing world geometry or lighting.
const fs=require('fs'), cp=require('child_process'), sharp=require('sharp')
async function run(){
 const {model,pack}=await import('../dist/models/world.mjs')
 const {propertyIds}=await import('../dist/cases.mjs')
 const {builder}=await import('../dist/models/assemble.mjs')
 const key=process.argv[2]||'ramsey',base='build/tmp-'+key
 if(!propertyIds.includes(key))throw Error('Invalid house')
 const sun=(await import('../dist/houses/'+key+'.mjs')).default.sun||[-.56,.39,.63]
 const {faces,lights}=model(await builder(key)),atlas=pack(faces)
 const out=[atlas.size+' '+faces.length+' '+lights.length+' '+sun.join(' '),...lights.map(v=>v.join(' '))]
 // A yard behind the house is drawn with the rooms and lit like the front.
 for(let f of faces)out.push([f.open?2:f.group,f.door,...(f.lm||[0,0,0,0]),...f.p.flat(),f.i].join(' '))
 fs.writeFileSync(base+'.geo',out.join('\n'))
 cp.execSync('g++ -O3 -ffast-math -std=c++17 -fopenmp build/light.cpp -o '+base+' && OMP_NUM_THREADS=8 '+base+' '+base+'.rgb < '+base+'.geo',{stdio:'inherit'})
 // The Paine House has long shaded boards, which show the color noise of stronger compression.
 const quality={ramsey:80,simpson:80,paine:92}[key]||83
 await sharp(fs.readFileSync(base+'.rgb'),{raw:{width:atlas.size,height:atlas.size,channels:3}})
 .webp({quality,smartSubsample:quality>90}).toFile('dist/'+(key==='ramsey'?'':key+'-')+'illumination.webp')
}
run()
