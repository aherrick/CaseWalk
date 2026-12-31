// Run with Node, @napi-rs/canvas and sharp. All texture tiles are synthesized here.
const {createCanvas}=require('@napi-rs/canvas'), sharp=require('sharp')
let seed=451343, r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const canvas=createCanvas(512,512), c=canvas.getContext('2d')
// A sheet of 4 by 4 tiles. Resizing and compression blur a tile's edges, so each has a
// margin that keeps out the colour of the next one: its own far side, or for a picture
// that does not repeat, more of the same edge.
let board, b, margin
function sheet(m){
 margin=m;board=createCanvas(2048+m*8,2048+m*8);b=board.getContext('2d')
}
const fill=(f,x=0,y=0,w=512,h=512)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
const path=(f,p,edge)=>{c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));if(edge){c.lineWidth=edge;c.strokeStyle=f;c.stroke()}else{c.closePath();c.fillStyle=f;c.fill()}}
const dot=(f,x,y,rx,ry=rx,a=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fillStyle=f;c.fill()}
const line=(f,x,y,X,Y,w)=>path(f,[[x,y],[X,Y]],w)
const gray=g=>'rgb('+g+','+g+','+g+')'
function noise(s,f=0,fx=1,fy=1){
 let d=c.getImageData(0,0,512,512), a=d.data, cs=Float32Array.from({length:512*512},()=>r()-.5)
 const n=(x,y)=>cs[(x&511)+(y&511)*512]
 for(let y=0,i=0;y<512;y++) for(let x=0;x<512;x++,i+=4){
 let v=(r()-.5)*s
 for(let k=4;k<=128&&f;k*=2){
 let u=x*fx/k,w=y*fy/k,h=Math.floor(u),j=Math.floor(w),l=u-h,m=w-j
 v+=f*((n(h,j)*(1-l)+n(h+1,j)*l)*(1-m)+(n(h,j+1)*(1-l)+n(h+1,j+1)*l)*m)
 }
 a[i]+=v;a[i+1]+=v;a[i+2]+=v
 } c.putImageData(d,0,0)
}
function tile(i,repeat=true){
 let w=512+margin*2,x=i%4*w,y=Math.floor(i/4)*w
 b.save();b.beginPath();b.rect(x,y,w,w);b.clip()
 if(!repeat)b.drawImage(canvas,x,y,w,w)
 for(let u of repeat?[-512,0,512]:[0])for(let v of repeat?[-512,0,512]:[0])b.drawImage(canvas,x+margin+u,y+margin+v)
 b.restore();c.clearRect(0,0,512,512)
}
sheet(16)
fill('#ffffff');tile(0)
// Brick facings, laid in running bond
function bricks(i,colors,W,H){
 fill(i===1?'#b29a87':'#756158')
 for(let y=0;y<512;y+=H)for(let x=-(y/H%2)*W/2;x<512;x+=W){
 let g=()=>r()*1.5
 fill('#493c36',x+1,y+1,W-1,H-1)
 path(colors[Math.floor(r()*colors.length)],[[x+2+g(),y+2],[x+W-1,y+2+g()],[x+W-2,y+H-2],[x+1,y+H-1]])
 line('#ffffff54',x+2,y+2.4,x+W-2,y+2.5,1.6)
 for(let j=0;j<50;j++)dot(r()<.6?'#30170726':'#ffe1c32d',x+r()*W,y+r()*H,1+r()*1.5,.3+r())
 }
 noise(30,13);tile(i)
}
bricks(1,['#b36850','#ac6145','#904e3c','#b86d4b','#a35d49','#be7b54','#ad6c4d','#a35c40','#af6548'],64,512/24)
fill('#57534f')
for(let y=0;y<512;y+=32)for(let x=-(y/32%2)*32;x<512;x+=64){
 fill(gray(74+r()*27),x,y,63,30);fill('#1c131440',x,y,64,5)
}
noise(29,8);tile(2)
function wood(i,planks){
 for(let y=0;y<512;y+=32){
 let col=planks?141+r()*35:161
 fill('rgb('+col+','+(col*.634)+','+(col*.377)+')',0,y,512,32)
 if(planks){let k=r()*510;fill('#422514',0,y,512,1.4);fill('#ffdda259',0,y+1.5,512,1);fill('#442910',k,y,1.15,32)}
 for(let j=0;j<54;j++){
 let x=r()*512,v=r()*32,l=v+y
 c.beginPath();c.moveTo(0,l);c.bezierCurveTo(130,l-3,260,l+4,335,l);c.bezierCurveTo(370,l-2,409,l+1,512,l)
 c.lineWidth=r()*1.35;c.strokeStyle=r()<.5?'#3c150d24':'#f6dfbb1f';c.stroke()
 }
 }
 noise(10,10,.125,2);tile(i)
}
wood(3,true);wood(4)
fill('#f2ede1')
for(let i=0;i<8;i++) for(let j=0;j<8;j++) {
 let a=(i+j)%2
 fill(a?'#292625':'#ece7d8',64*i,64*j,64,64);fill('#948471',64*i,64*j,1,64);fill('#746e64',64*i,64*j,64,1)
}
noise(5,5);tile(5)
fill('#c2bcb2');noise(42,14);tile(6)
fill('#fbf6e8');for(let i=0;i<512;i+=64){
 fill('#ddbc91',i,0,23);fill('#9a6256',i+28,0,2);fill('#b99b6b',i+56,0,3); fill('#845e47',i+2,0,1)
 for(let j=0;j<512;j+=32){dot('#b2936a',i+11,j,2,6);dot('#bd9c75',i+11,j+8,5,1)}
}
noise(9,3);tile(7)
fill('#efe9e1');noise(19,4);tile(8)
fill('#f4f6fd');noise(18,11);tile(9)
bricks(10,['#955c46','#9a5b48','#935442','#a7654e','#764e41','#865347','#ba7658'],64,32)
// Antique floral carpet
fill('#48201c')
for(let [j,col] of ['#d4a767','#2d413f','#9d432e','#d09a65','#75251f','#163436','#c3a579','#772821'].entries()){
 let k=[5,8,17,26,31,41,67,72][j]
 fill(col,k,k,512-k*2,512-k*2)
}
function flower(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 for(let j=0;j<8;j++){c.rotate(Math.PI/4);dot(j%2?'#e9cd94':'#bf7055',0,11,3.4,8);dot('#a28f65',3,14,2,3)}
 dot('#243d3c',0,0,6);dot('#e1c58b',0,0,3)
 c.restore()
}
for(let j=0;j<4;j++){for(let x=51;x<475;x+=28){flower(x,54,.68);flower(x,13,.24)} c.translate(512,0);c.rotate(Math.PI/2)}
for(let y=94;y<440;y+=36)for(let x=94;x<440;x+=36)flower(x,y,(x+y)%72?.45:.8)
for(let k=135;k>0;k-=30)path(k%60===15?'#c39663':'#284240',[[256,256-k],[256+k,256],[256,256+k],[256-k,256]])
flower(256,256,4);noise(44,11);tile(11)
// frosted, warm window light
let g=c.createLinearGradient(0,0,0,512)
for(let [i,f]of [[0,'#594c53'],[.35,'#d1894d'],[.7,'#ffcf89'],[1,'#985737']])g.addColorStop(i,f)
fill(g);for(let x=0;x<512;x+=4){fill('rgba(80,32,20,'+r()*.2+')',x,0,3,512)}
for(let x=0;x<512;x+=12){fill('rgba(255,243,208,'+Math.pow(Math.abs(x-256)/256,3)*.65+')',x,0,9,512)}
noise(12,5);tile(12,false)
fill('#7d6c5e');noise(55,29,4,.5);tile(13)
// landscape oil for picture frames
fill('#a7b5b1');dot('#ffedc7',340,165,89)
for(let i=0;i<5;i++){
 let v=130+i*85,points=[[0,512]]
 for(let x=0;x<=512;x++) points.push([x,v+Math.sin(x*.013+i)*38+Math.cos(x*.019+i)*25+r()*15])
 path(['#768690','#b7a076','#536661','#c69b62','#364740'][i],points.concat([[512,512]]))
}
for(let i=0;i<40;i++){
 let x=r()*512,y=400+r()*110,z=r()*220
 for(let j=0;j<48;j++)dot(['#2b3934','#51523a','#775637','#4a5449'][i%4],x+(r()-.5)*36,y-z*r(),r()*16+4,14)
}
noise(37,10);tile(14,false)
fill('#c0beb4');for(let y=0;y<512;y+=64)for(let x=-((y/64)%2)*64;x<512;x+=128){
 fill('#6a645e',x,y,127,63);fill('#d0cbbf',x+2,y+3,122,58);line('#eee4d7',x+3,y+4,x+123,y+4,2)
}
noise(29,9);tile(15)
async function save(name,size,quality){
 let img=sharp(board.toBuffer('image/png')).resize(size)
 await img.webp({quality,alphaQuality:78}).toFile('dist/'+name+'.webp')
}
save('surfaces',1536,66)
sheet(0)
// Cutout atlas. Branches are grown recursively, not pre-rendered scenes.
c.lineCap='round'
function branch(x,y,a,l,w,n,ivy=false){
 let X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l
 line(ivy?'#574b35':'#574944',x,y,X,Y,w)
 if(w>3)line('#94817b',x-w*.3,y,X-w*.3,Y,w*.15)
 if(!n)return
 for(let j=0;j<(n>4?3:2);j++){
 let t=j?(.2+r()*.75):1
 branch(x+(X-x)*t,y+(Y-y)*t,a+(j?(j%2?1:-1)*(.27+r()*.64):r()*.4-.2),l*(.5+r()*.28),w*(j?.46:.71),n-1,ivy)
 }
}
branch(233,514,-1.53,142,20,7);branch(232,431,-2.25,83,9,5);branch(231,434,-.84,97,10,6);tile(0)
function pineBranch(x,y,a,l,n,col){
 let X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l
 line(col,x,y,X,Y,n*1.05+.75)
 if(!n)return
 for(let j=0;j<19;j++){
 let t=j/19
 pineBranch(x+(X-x)*t,y+(Y-y)*t,a+(j%2?-1:1)*(.44+r()*.56),l*(.18+r()*.32)*(1-t*.65),n-1,col)
 }
}
function fir(snow){
 line('#463931',256,512,256,25,12)
 for(let i=0;i<95;i++){
 let v=1-i/99,x=256,y=490*v,l=220*(v*.8+.18)*(.57+r()*.42)
 for(let s of [-1,1]){
 let a=(s===1?0:Math.PI)+s*(-.08+r()*.53)
 let k=r()*32+24
 pineBranch(x,y,a,l,2,'rgb('+(k*.65)+','+(k+15)+','+(k+6)+')')
 if(r()<snow)pineBranch(x,y-4,a-.05*s,l*.95,1,'#c2cddd')
 }
 }
}
fir(.38);tile(1);fir(.08);tile(2)
function leaf(x,y,s,l){
 c.save();c.translate(x,y);c.rotate(r()*5);c.scale(s,s)
 path('rgb('+(l*.75)+','+(l*1.1)+','+(l*.49)+')',[[0,-10],[11,-8],[8,0],[12,6],[4,5],[0,14],[-5,5],[-12,6],[-8,-1],[-12,-8]])
 line('#e5dfa559',0,-9,0,7,1.2)
 c.restore()
}
for(let j=0;j<145;j++){
 let x=45+r()*422,y=45+r()*422,u=Math.hypot(x-256,y-256)
 if(u>225)continue
 for(let k=0;k<40;k++)leaf(x+r()*68-34,y+r()*62-31,.45+r()*.86,24+r()*53+k*.6)
}
tile(3)
for(let i=0;i<280;i++){
 let a=r()*Math.PI*2,l=116+r()*76
 pineBranch(256+Math.cos(a)*l,256+Math.sin(a)*l,a+1.7+r()*.8,48+r()*50,1,['#13251e','#405a36','#29422a','#567443'][Math.floor(r()*4)])
}
for(let i=0;i<110;i++){let a=r()*Math.PI*2,l=121+r()*76;dot(i%3?'#941814':'#ce9f4b',256+Math.cos(a)*l,256+Math.sin(a)*l,4+r()*4)}
tile(4)
for(let i=0;i<520;i++){
 let a=r()*Math.PI*2,l=r()*192
 pineBranch(256+Math.cos(a)*l,256+Math.sin(a)*l,a+.3,r()*55+28,1,['#172821','#263f2c','#28422a','#3f5433','#465b3b'][Math.floor(r()*5)])
}
tile(5)
for(let i=0;i<650;i++){
 let a=r()*Math.PI*2,l=r()*190
 pineBranch(256+Math.cos(a)*l,256+Math.sin(a)*l,a+.4,r()*54+30,1,i%9?'#344936':'#adc2c9')
}
tile(6)
for(let k=0;k<3;k++){
 for(let i=0;i<62;i++){
 let x=r()*512,y=469+r()*40,h=(83+r()*300)*(1+k*.13)*.85
 path(['#8895a8','#69778c','#525d75'][k],[[x-h*.22,y],[x,y-h],[x+h*.22,y]])
 for(let j=0;j<40;j++){let v=r()
 line(['#8895a8','#69778c','#525d75'][k],x,y-h*v,x+(r()-.5)*h*(1-v)*.8,y-h*v+7,r()*12)}
 }
}
tile(7)
for(let j=0;j<2;j++){
 let m=c.createRadialGradient(196,172,6,241,246,207)
 for(let [t,col] of [[0,'#ffffd7'],[.13,j?'#ffe48f':'#ff7045'],[.62,j?'#d78b21':'#c41c17'],[.9,j?'#8d5113':'#5c0d1d'],[1,j?'#ffb630':'#a21920']])m.addColorStop(t,col)
 fill('#ad7b25',213,29,83,62);dot(m,255,266,203);dot('#ffffff',173,167,22,11,-.6);tile(j+8)
}
// Generic printed artwork, without modern photos or identifiable people.
for(let j=0;j<3;j++){
 fill(['#22394f','#722b20','#152b4a'][j])
 for(let i=0;i<135;i++)dot('#eee3cd',r()*512,r()*350,1+r()*2)
 dot(['#ec7231','#ffc864','#cff0d9'][j],j===1?178:305,180,132)
 for(let n=0;n<3;n++){
  let l=[[0,512]]
  for(let u=0;u<11;u++)l.push([u*52,135+n*69+r()*124])
  path(['#895b49','#574634','#151d26'][n],l.concat([[512,512]]))
 }
 fill('#101821',0,367,512,165)
 c.textAlign='center'; c.font='bold 49px DejaVu Sans';c.fillStyle='#fff1cd';c.fillText(['NORTH STAR','SUNSET','ORBIT'][j],256,437)
 for(let i=0;i<5;i++)fill('#ddc19b',112+i*10,465+i*6,290-i*20,2)
 tile(10+j)
}
save('foliage',1024,74)
