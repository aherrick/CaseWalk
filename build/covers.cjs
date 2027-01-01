// Some artwork holds two covers, one above the other, with a seam at the given height.
const sharp=require('sharp')
async function make(){
 for(const [name,cut] of [['ramsey-fox',.5],['borden-moore',.5],['petersen-james',.5467],['lindbergh'],['joplin'],['sheppard'],['evers'],['paine'],['simpson']]){
   const path='artwork/'+name+'.png',{width,height}=await sharp(path).metadata()
   const seam=Math.round(height*cut)
   for(let [j,id] of name.split('-').entries())for(let size of [760,1200]){
     const top=j?seam+4:0,h=!cut?height:j?height-top:seam-4
     await sharp(path).extract({top,left:0,width,height:h}).resize(size,Math.round(size*.497),{fit:'cover',position:'center'}).webp({quality:size===760?70:71,effort:6}).toFile('dist/gallery/'+id+'-'+size+'.webp')
   }
 }
}
make()
