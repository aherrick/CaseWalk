// Run from project root. Rebuild after changing world geometry or lighting.
const fs=require('fs'), cp=require('child_process'), sharp=require('sharp')
async function run(){
 const {model,pack}=await import('../dist/models/world.mjs')
 const {propertyIds}=await import('../dist/cases.mjs')
 const {builder}=await import('../dist/models/assemble.mjs')
 const key=process.argv[2]||'ramsey',base='build/tmp-'+key
 if(!propertyIds.includes(key))throw Error('Invalid house')
 const {faces,lights}=model(await builder(key)),atlas=pack(faces)
 const out=[atlas.size+' '+faces.length+' '+lights.length,...lights.map(v=>v.join(' '))]
 for(let f of faces)out.push([f.group,f.door,...(f.lm||[0,0,0,0]),...f.p.flat(),f.i].join(' '))
 fs.writeFileSync(base+'.geo',out.join('\n'))
 cp.execSync('g++ -O3 -ffast-math -std=c++17 -fopenmp build/light.cpp -o '+base+' && OMP_NUM_THREADS=8 '+base+' '+base+'.rgb < '+base+'.geo',{stdio:'inherit'})
 await sharp(fs.readFileSync(base+'.rgb'),{raw:{width:atlas.size,height:atlas.size,channels:3}})
 .webp({quality:key==='ramsey'?80:83}).toFile('dist/'+(key==='ramsey'?'':key+'-')+'illumination.webp')
}
run()
