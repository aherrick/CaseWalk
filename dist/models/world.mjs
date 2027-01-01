import {periodRooms} from './ramsey.mjs'
import {B,H,stair} from '../layout.mjs'
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const len=(a)=>Math.hypot(...a),norm=a=>mul(a,1/(len(a)||1))
export const TAU=2*Math.PI
const {sin,cos,PI}=Math
export function model(build){
 const portals=[]
 let faces=[], lights=[], glows=[], walls=[], blocks=[], doors=[], rooms=[], group=2,level=0,door=0,open=false,seed=352
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const colors={}
 function rgb(c){
  if(Array.isArray(c))return c
  if(!colors[c]){let n=parseInt(c,16);colors[c]=[n>>16,(n>>8)&255,n&255].map(v=>v/255)}
  return colors[c]
 }
 // Material [tile, tint, tile size, emissive]. Tile 16+ indicates cutout foliage.
 const tex=(i,col='ffffff',size=1,em=0)=>[i,col,size,em],lit=(c,e=1)=>[0,c,1,e]
 const brick=tex(1,'fff4e9',1.86), roof=tex(2,'c1c3cf',2.6), timber=tex(4,'a88b7f',1.7),oak=tex(4,'e2cfc1',1.5),parquet=tex(3,'e1d0c4',1.82),plaster=tex(8,'f1e3cb',1.8),snow=tex(9,'e4ecff',2.8),pavers=tex(10,'ebdbcf',1.82),cement=tex(6,'eeeaea',2.5),wallpaper=tex(7,'fff9f3',1.53),tile=tex(5,'ffffff',2.82),block=tex(15,'eeeeea',2.95)
 const white='f5e9d6',trim='fff5e5',wood='5a3020',pine='173b29',gold='c69851',dark='27232b',glass=tex(12,'ffedda',0,1.28),wine='8e2930'
 function face(p,m,uv,shade=1){
  let [i,c,s,e]=Array.isArray(m)?m:[0,m,1,0]
  if(i===0)uv=[[.5,.5],[.5,.5],[.5,.5],[.5,.5]]
  let a=len(sub(p[1],p[0])),d=len(sub(p[3],p[0]))
  if(!uv)uv=s?[[0,d/s],[a/s,d/s],[a/s,0],[0,0]]:[[0,1],[1,1],[1,0],[0,0]]
  const full=e||i>15||door
  faces.push({p,i,uv,c:mul(rgb(c),shade*(e||1)),full,group,door,open,w:a,h:d})
 }
 const uvXZ=(p,m,axis=2)=>m?.[2]>0?p.map(v=>[v[0]/m[2],v[axis]/m[2]]):null
 function floor(x,z,X,Z,y,m,top=true){
   let p=[[x,y,Z],[X,y,Z],[X,y,z],[x,y,z]]
   if(!top)p.reverse()
   face(p,m,uvXZ(p,m))
 }
 function panel(x,y,z,X,Y,Z,m){
   let p=[[x,y,z],[X,y,Z],[X,Y,Z],[x,Y,z]],s=m?.[2]||0
   face(p,m,s>0?p.map(v=>[(x===X?v[2]:v[0])/s,-v[1]/s]):null)
 }
 function box(x,y,z,w,h,d,m){
  let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h
  panel(a,y,e,b,t,e,m);panel(b,y,c,a,t,c,m)
  panel(a,y,c,a,t,e,m);panel(b,y,e,b,t,c,m)
  floor(a,c,b,e,t,m);floor(a,c,b,e,y,m,false)
 }
 function beam(a,b,r,m,n=7,R=r,caps=true){
  let t=norm(sub(b,a)),u=norm(cross(t,Math.abs(t[1])<.95?[0,1,0]:[1,0,0])),v=cross(t,u)
  let prev=u
  for(let i=1;i<=n;i++){
   const ang=i*TAU/n,dir=add(mul(u,cos(ang)),mul(v,sin(ang)))
   let f=add(a,mul(prev,r)),g=add(a,mul(dir,r)),h=add(b,mul(dir,R)),j=add(b,mul(prev,R))
   face([f,g,h,j],m,null,door?.87+.13*Math.abs(cos(ang)):1)
   if(caps){face([a,g,f,a],m);face([b,j,h,b],m)}
   prev=dir
  }
 }
 const cyl=(x,y,z,r,h,m,n=12,R=r)=>beam([x,y,z],[x,y+h,z],r,m,n,R)
 const lamp=(x,y,z,p=1,c='ffcc8d',range=5)=>lights.push([x,y,z,...mul(rgb(c),p),range])
 const glow=(x,y,z,r,c='ffb156',strength=.53)=>glows.push({x,y,z,r,c:mul(rgb(c),strength),group,door})
 const obstacle=(x,z,w,d)=>blocks.push([x-w/2,z-d/2,x+w/2,z+d/2,level])
 // Overlapping leaf sheets on one plane would shimmer, so each steps to its own.
 const sheets=[]
 function banner(x,y,z,w,h,i,rot=0,c='ffffff',br=1){
   const C=cos(rot),S=sin(rot)
   while(sheets.some(q=>q.rot===rot&&Math.abs((z-q.z)*C-(x-q.x)*S)<.0035&&Math.abs((x-q.x)*C+(z-q.z)*S)<(w+q.w)/2&&Math.abs(y-q.y)<(h+q.h)/2)){x-=S*.004;z+=C*.004}
   sheets.push({x,y,z,w,h,rot})
   let a=w/2*C,b=w/2*S
   panel(x-a,y-h/2,z-b,x+a,y+h/2,z+b,tex(16+i,c,0,br))
 }
 function bush(x,y,z,r,h=r*2,s=5,br=1){
   for(let j=0;j<4;j++)banner(x,y+h*.45,z,r*2.4,h*1.17,s,j*PI/4,'ffffff',br*(j%2?.95:1.1))
 }
 function bow(x,y,z,s){
  const p=(u,v,d=0)=>[x+u*s,y+v*s,z+d*s],r=lit('be1924',1.04)
  for(let k of [-1,1]){
   face([p(0,-.02,.01),p(k*.18,-.095,.04),p(k*.15,.12,.02),p(0,.02,.02)],r)
   face([p(0,0),p(k*.035,.01),p(k*.1,-.32,.02),p(k*.017,-.27,.02)],lit('981426'))
  }
  box(x-.002*s,y-.05*s,z+.044*s,s*.087,s*.095,s*.06,lit('e32f23'))
 }
 function wreath(x,y,z,r,rotation=0){
  banner(x,y,z,2.45*r,2.45*r,4,rotation,'ffffff',1.12)
  if(!rotation)bow(x,y+r*.65,z+.019,r*1.44)
  for(let i=0;i<18;i++){let a=TAU*i/18;glow(x+cos(a)*r*.72*cos(rotation),y+sin(a)*r*.72,z+cos(a)*r*.72*sin(rotation)+.018,.12*r,'ffc76a',.96)}
 }
 function garland(a,b,r=.1,bulbs=true){
  let L=len(sub(b,a)),n=Math.ceil(L/(r*1.07))
  beam(a,b,r*.65,pine,5,r*.65,false)
  for(let j=0;j<=n;j++){
   let p=add(a,mul(sub(b,a),j/n))
   banner(...p,r*2.85,r*2.85,5,j%2?PI*.46:0,'ffffff',1.12)
   if(bulbs){let k=j*2.4;glow(p[0]+cos(k)*r,p[1]+sin(k)*r,p[2]+r*.72,r*1.86,'ffb84d',1.03)}
  }
 }
 function hinged(x,y,z,w,h,name,sign=1,turn=1,front=false,leaf){
   // sign controls the leaf orientation, turn the swing about the hinge.
   doors.push({x:x-w/2*sign,y,z,w,name,turn,group,level,angle:0,center:[x,z]})
   door=doors.length
   // A door of another design draws itself.
   if(leaf){leaf();door=0;return}
   const base=front?tex(4,'85636b',1.3,.9):lit('c6b19a',.93), edge=front?'482523':'8d7966'
   box(x,y,z,w,h,.078,base)
   for(let d of [-1,1]){
    for(let i of [-1,1])for(let j=0;j<3;j++){
     let Y=y+.115+j*h*.315,u=x+i*w*.222
     box(u,Y,z+d*.044,w*.38,h*.255,.026,edge)
     box(u,Y+.021,z+d*.061,w*.342,h*.237,.019,front?'91604a':'ebdbc0')
     box(u,Y+.047,z+d*.072,w*.293,h*.211,.016,front?(j===2?glass:tex(4,'855a61',1,.85)):'c3ab91')
    }
    let k=x+sign*(w/2-.092)
    box(k,y+.87,z+d*.075,.065,.24,.03,'916029')
    beam([k,y+1,z+d*.082],[k,y+1,z+d*.155],.03,gold,8,.054)
   }
   if(front&&!build)wreath(x,y+1.58,z+.131,w*.427)
   door=0
 }
 // The casing lines its opening, which covers the bare ends of the wall.
 function frame(x,y,z,w,h,axis=0,m=white){
   const head=h-.008
   for(let d of [-1,1]){
    let k=(w+.087)*.5*d
    box(x+(axis?0:k),y,z+(axis?k:0),axis?.235:.103,head,axis?.103:.235,m)
   }
   box(x,y+head,z,axis?.235:w+.25,.123,axis?w+.25:.235,m)
   box(x,y+h+.11,z,axis?.26:w+.3,.036,axis?w+.3:.26,m)
 }
 // Main level. Wall runs double as collision bounds and map strokes.
 let Y=0,ceil=H
 const wall=(x,z,X,Z,m=plaster,d=.12,sides=2,casing,crown=true)=>{
  let a=Math.abs(X-x),b=Math.abs(Z-z),u=(x+X)/2,v=(z+Z)/2
  box(u,Y,v,a||d,ceil,b||d,m)
  if(sides){
   // Each trim ends on a plane of its own, so no two flicker beside an opening.
   // An outside wall has trim on its indoor side only.
   const run=(y,h,out,m)=>{
    const D=(d+out)*sides/2,k=(d+out-D)/2
    box(a?u:u-k,Y+y,a?v-k:v,a?a+out/8:D,h,b?b+out/8:D,m)
   }
   run(.003,.154,.054,casing||white);run(.15,.025,.078,casing||trim)
   if(crown){run(ceil-.132,.13,.07,white);run(ceil-.076,.072,.14,trim)}
  }
  walls.push([x,z,X,Z,level]);obstacle(u,v,a||d,b||d)
 }
 function opening(a,b,pos,axis=0,h=2.28,m=plaster,casing){
  portals.push([a,b,pos,axis,level])
  let mid=(a+b)/2
  box(axis?pos:mid,Y+h,axis?mid:pos,axis?.13:b-a,ceil-h,axis?b-a:.13,m)
  frame(axis?pos:mid,Y,axis?mid:pos,b-a,h,axis,casing)
 }
 // A floor sits just above the walls below it and a ceiling just under the walls
 // above. Surfaces sharing one plane would flicker.
 function deck(x,z,X,Z,m=parquet,top=1){
   rooms.push([x,Y,z,X,Y+ceil,Z])
   if(m)floor(x,z,X,Z,Y>0?Y+.004:Y,m)
   if(top)floor(x,z,X,Z,Y+ceil-(level?0:build?.004:.044),tex(8,'fffcf4',1.7),false)
 }
 const runner=(x,z,w,d,y=Y+.012)=>floor(x-w/2,z-d/2,x+w/2,z+d/2,y,tex(11,'ffefe3',0))
 function painting(x,y,z,w,h,side=1,art=tex(14,'fff2e2',0)){
  let axis=Math.abs(side)===2,s=Math.sign(side)
  let layer=(f,g,m)=>box(x+(axis?s*f:0),y-h/2+g,z+(axis?0:s*f),axis?.035:w-2*g,h-2*g,axis?w-2*g:.035,m)
  layer(0,0,wood);layer(.018,.017,gold);layer(.031,.048,'f5eada')
  if(axis)panel(x+s*.066,y-h/2+.107,z+s*(w/2-.105),x+s*.066,y+h/2-.107,z-s*(w/2-.105),art)
  else panel(x-s*(w/2-.105),y-h/2+.107,z+s*.066,x+s*(w/2-.105),y+h/2-.107,z+s*.066,art)
 }
 function ceiling(x,z,h=2.32,r=.195,energy=1.08){
  cyl(x,h+.09,z,.016,Y+ceil-h-.09,gold,7)
  cyl(x,h+.067,z,r,.081,'77533a',10,.045)
  cyl(x,h-.062,z,r*.68,.141,lit('fff2c9',1.48),10,r*.94)
  cyl(x,h-.085,z,.063,.04,gold,9)
  lamp(x,h-.18,z,energy,'ffdaac',4.9)
  glow(x,h-.09,z,.92,'ffbf68',.33)
 }
 function table(x,z,w,d,h=.78,m=oak,y=Y){
  box(x,y+h-.083,z,w,.082,d,m)
  for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w/2-.084),y,z+b*(d/2-.084),.069,h-.07,.069,m)
 }

 const api={doors,portals,face,box,cyl,beam,floor,panel,tex,lit,obstacle,hinged,frame,banner,bush,glow,lamp,random,walls,faces,
   select:(g,f,y,h,sky=false)=>{group=g;level=f;Y=y;ceil=h;open=sky},wall,opening,deck,runner,table,painting,ceiling,wood,gold,white,dark,oak,timber,brick,parquet,pavers,roof,plaster,garland,sash,tree,block,trim,pine,wine}
 if(build){
  build(api)
  return {faces,lights,glows,walls,blocks,doors,portals,rooms}
 }
 // The outside shell
 floor(-37,.01,37,40,-.715,snow)
 floor(-37,-33,-10.34,.01,-.715,snow)
 floor(4.26,-33,37,.01,-.715,snow)
 floor(-10.34,-33,4.26,-14.25,-.715,snow)
 floor(-10.34,-.595,-1.147,.01,-.715,snow)
 floor(1.17,-2.21,4.26,.01,-.715,snow)
 for(let i=0;i<5;i++){
  let r=2.2-i*.306,y=-.71+i*.143
  for(let j=0;j<25;j++){
    let a=j*PI/25,b=a+PI/25,at=(k,t,R)=>[cos(k)*R,t,sin(k)*R]
    face([at(b,y,r),at(a,y,r),at(a,y+.12,r),at(b,y+.12,r)],brick)
    let R=r+.034
    face([at(b,y+.11,R),at(a,y+.11,R),at(a,y+.151,R),at(b,y+.151,R)],pavers)
    let p=[at(b,y+.151,R),at(a,y+.151,R),[0,y+.151,0],[0,y+.151,0]]
    face(p,pavers,uvXZ(p,pavers))
  }
 }
 // curved path with borders
 function walkPoint(z,off=0){return [-.036*Math.max(0,z-2)**2+off,-.682,z]}
 for(let j=0;j<26;j++){
  let z=j*.74+.35,Z=z+.74
  for(let [a,b,m]of [[-.94,-.84,brick],[-.84,.84,pavers],[.84,.94,brick]]){
    let p=[walkPoint(Z,a),walkPoint(Z,b),walkPoint(z,b),walkPoint(z,a)]
    face(p,m,uvXZ(p,m))
  }
 }
 // Gables and stepped rooflines
 function gable(mid,z,bottom,half,rise,depth,m,barge,trimWidth=.14,right=depth){
   let peak=bottom+rise
   let tri=[[mid-half,bottom,z],[mid+half,bottom,z],[mid,peak,z],[mid,peak,z]]
   face(tri,m,tri.map(([x,y])=>[x/(m[2]||1),-y/(m[2]||1)]))
   for(let k of [-1,1]){
    let a=[mid+k*(half+.17),bottom-.17*rise/half,z+.21],b=[mid,peak+.05,z+.21],back=[0,0,k>0?-right:-depth]
    let p=[a,b,add(b,back),add(a,back)]
    if(k>0)p.reverse()
    face(p,roof)
    beam(a,b,trimWidth,barge,4)
    beam(add(a,[0,.06,0]),add(b,[0,.06,0]),.053,snow,5)
    beam(a,add(a,back),.102,'504239',4)
   }
 }
 box(-4.073,-.73,-.601,6.104,4.36,.112,brick)
 box(1.207,-.73,-.601,.356,4.36,.112,brick)
 box(0,2.85,-.601,2.058,.78,.112,brick)
 gable(-2.87,-.542,3.627,4.256,4.65,7.4,brick,white,.166,2.15)
 // This band stops either side of the stairwell, which the open front door shows.
 box(-4.1,3.12,-4.4,6.12,.73,4.18,brick);box(3.165,3.12,-4.4,1.99,.73,4.18,brick)
 gable(-1.3,-2.26,3.82,5.38,5.87,10,plaster,'433331',.165)
 for(let x=-6.17;x<4;x+=1.1){
   let h=5.8-Math.abs(x+1.3)*1.078
   if(h>0)box(x,3.81,-2.214,.116,h,.12,'4e4035')
 }
 box(-1.3,3.77,-2.15,10.75,.18,.13,'443231')
 box(-5.63,2.9,-2.28,1.12,6.04,1.23,brick)
 box(-5.63,8.91,-2.28,1.25,.18,1.35,brick)
 box(-5.63,9.09,-2.28,1.33,.061,1.42,snow)
 for(let x of [-5.91,-5.34])box(x,9.14,-2.28,.38,.28,.54,'8a5846')
 // porch. Separate faces avoid seams either side of the entrance.
 panel(-1.16,-.73,.105,-.58,2.38,.105,brick)
 panel(.58,-.73,.105,1.16,2.38,.105,brick)
 panel(-.58,2.27,.105,.58,2.38,.105,brick)
 panel(1.16,-.73,0,2.97,-.32,0,brick)
 let tri=[[1.16,-.32,0],[2.97,-.32,0],[1.16,2.38,0],[1.16,2.38,0]]
 face(tri,brick,tri.map(([x,y])=>[x/1.86,-y/1.86]))
 gable(0,.105,2.38,1.16,1.63,.93,brick,white,.112)
 beam([.01,4.05,.315],[3.07,-.38,.315],.118,trim,4);obstacle(2.2,.3,.6,.2)
 beam([.01,4.12,.315],[3.07,-.31,.315],.056,snow,5)
 panel(-1.16,-.72,-.65,-1.16,2.49,.105,brick)
 panel(1.16,-.72,.105,1.16,2.45,-.65,brick)
 // The foot of the stairs, a low return beside the porch
 panel(1.38,-.71,-.67,2.17,3.06,-.67,brick);panel(2.17,-.71,-.67,2.17,3.06,-2.31,brick)
 box(1.785,3.06,-1.48,.85,.07,1.7,snow);panel(1.38,3.06,-.63,1.38,3.63,-2.31,brick)
 panel(1.38,3.06,-2.31,3.89,3.81,-2.31,brick)
 panel(2.17,-.71,-2.31,3.89,3.06,-2.31,brick)
 panel(3.88,-.71,-2.31,3.88,3.82,-9,brick)
 panel(-7.11,-.71,-9,-7.11,3.63,-.81,brick)
 for(let j=0;j<16;j++){
   let a=PI*j/16,b=PI*(j+1)/16
   beam([.655*cos(a),2.21+.24*sin(a),.051],[.655*cos(b),2.21+.24*sin(b),.051],.08,'684035',5)
 }
 frame(0,0,.052,1.16,2.226,0,'6b4230')
 hinged(0,0,.008,1.16,2.27,'Front door',-1,1,true)
 beam([0,3.4,.24],[0,3.03,.24],.018,dark)
 cyl(0,2.74,.24,.107,.3,lit('ffe5ad',1.56),6,.132)
 cyl(0,3.03,.24,.174,.12,dark,6,.038)
 cyl(0,2.71,.24,.059,.054,dark,6,.124)
 for(let j=0;j<6;j++)box(.108*sin(j*PI/3),2.74,.24+.108*cos(j*PI/3),.013,.3,.013,dark)
 lamp(0,2.84,.635,1.809,'ffb365',4.95)
 lamp(.05,1.28,1.24,.6,'ffb766',4.3)
 glow(0,2.9,.39,1.66,'ff9a36',.58);glow(0,2.89,.42,.55,'ffd77a',.91)
 function sash(x,y,z,w,h,cols,rows,axis=0,inside=false){
  let q=(a,b,d,W,T,D,m)=>box(x+(axis?d:a),y+b,z+(axis?a:d),axis?D:W,T,axis?W:D,m)
  q(0,-.086,0,w+.193,h+.172,.13,inside?white:'543831')
  let m=inside?tex(12,'d9edff',0,1.026):glass
  let dir=inside&&!axis&&z>-1?-1:1
  if(axis)panel(x+dir*.071,y,z+w/2,x+dir*.071,y+h,z-w/2,m)
  else panel(x-w/2,y,z+dir*.071,x+w/2,y+h,z+dir*.071,m)
  let f=inside?trim:'e5d5bf'
  for(let i=0;i<=cols;i++)q(w*(i/cols-.5),-.021,dir*.095,i%3===0||!i||i===cols?.078:.027,h+.05,.06,f)
  for(let j=0;j<=rows;j++)q(0,j*h/rows-.019,dir*.094,w+.04,j==0||j==rows?.065:.027,.053,f)
  q(0,-.135,dir*.02,w+.32,.12,.28,inside?white:'966044')
  if(inside)obstacle(x,z,axis?.09:w+.2,axis?w+.2:.09)
  else q(0,-.02,.088,w+.32,.037,.2,snow)
 }
 sash(-3.58,.71,-.526,2.17,1.94,9,5)
 for(let x of [-4.95,-3.29,-1.73])sash(x,3.94,-.526,.56,1.31,2,5)
 sash(2.85,1,-2.3,.83,.98,3,3)
 lamp(-3.6,1.67,.025,.81,'ffb962',3.57)
 lamp(-3.3,4.5,.21,.83,'ffbd76',4.8)
 wreath(-3.57,1.79,-.367,.79)
 for(let k of [-1,1]){cyl(k*.948,.02,.34,.129,.332,'54453b',9,.209);cyl(k*.948,.31,.34,.233,.054,'987551')
  bush(k*.948,.35,.34,.252,.78)
  for(let j=0;j<11;j++)glow(k*.948+sin(j*2.4)*.16,.48+j*.053,.37+cos(j*2.4)*.194,.14,'ffbf52',1.2)
 }
 // Climbing ivy, concentrated to the south of the windows.
 for(let i=0;i<91;i++){
  let x=-6.82+random()*5.28,y=.22+random()*4.84
  if((y<3.36&&x>-5.39)||(x>-2.3&&y>3.65)||(y>3.63&&[-4.95,-3.29,-1.73].some(u=>Math.abs(u-x)<.68)))continue
  if(y>7.69-Math.abs(x+2.87))continue
  banner(x,y,-.44+random()*.05,.92+random()*.76,1.18+random()*.8,3,0,'c0c9ae',.69+random()*.21)
 }
 for(let k of [-6.5,-5.79,-4.86,-4.05,-3.29,-2.31,2.64,3.24,4.09,5.03]){
  let z=k>0?.42:.21
  bush(k,-.69,z,.72,.84+random()*.46,6)
  for(let j=0;j<14;j++){let a=random()*TAU;glow(k+cos(a)*.72,-.19+random()*.41,z+sin(a)*.67,.165,'ffb653',1.21)}
 }

 for(let j=0;j<5;j++)for(let side of [-1,1]){
  if(j===4&&side===1)continue
  let [x,y,z]=walkPoint(2.39+j*1.905,1.13*side)
  for(let n=0;n<16;n++){
   let arc=p=>[x+side*.135*(1-cos(p*PI)),y+.597+.135*sin(p*PI),z]
   let a=n<9?[x,y+.067*n,z]:arc((n-9)/7),b=n<9?[x,y+.067*(n+1),z]:arc((n-8)/7)
   beam(a,b,.031,n%2?'c32122':trim,6,.031,false)
  }
  bow(x,y+.51,z+.05,.47)
  glow(x+side*.12,y+.71,z+.05,.22,'ffb75e',.98)
  lamp(x,y+.39,z,.21,'ffbc72',1.6)
 }
 for(let j=0;j<4;j++){
   let x=-5.82+j*1.685
   for(let i=0;i<6;i++){
    let y=3.21+i*.31
    if(x>-1.8)continue
    banner(x+.082*cos(i*4),y,-.397,.918,1.23,3,0,'99b58c',.71+(i%3)*.1)
   }
 }
 // Near trees stand outside the walk, with depth layers around the grounds.
 for(let [x,z,w,h] of [[-8.8,4,10,15],[6.54,4.3,11.8,16],[8.2,7.44,10,13],[-8,11,8,12],[4.37,15.73,7.9,13]]){
   let a=Math.atan2(x,z-8)
   
   banner(x,h*.427,z,w*.89,h*.922,0,a+PI*.12,'aca7b0')
   beam([x,-.77,z],[x-.11,h*.392,z],.32,tex(13,'998382',1.8),9,.096)
   for(let n=0;n<6;n++){
    let d=n*2.408,Y=2.3+n*.31,p=[x-.05,Y,z],v=[x+cos(d)*w*.23,Y+1.84+random(),z+sin(d)*w*.23]
    beam(p,v,.122,tex(13,'86756d',1),6,.017,false)
    banner(v[0],v[1]+.98,v[2],3.21,3.9,0,-d,'a7a0af')
   }
 }
 for(let j=0;j<51;j++){
  let a=j/51*TAU,r=18+random()*8,h=7.5+random()*9
  banner(sin(a)*r,h/2-1.39,5+cos(a)*(cos(a)<0?r*.5+19:r),h*(j%4?.61:1),h,j%4?1+(j%2):0,-a,'b2c0d5',.72+random()*.44)
  if(j%3===0)banner(sin(a)*39,5,5+cos(a)*39,19,14,7,-a,'96a1b8')
 }
 for(let [x,z,h]of [[-9,-3.21,10.4],[-9.1,.46,8],[6.1,-2,8.8],[9,.55,10.3],[8,13,9.25],[-7.9,5.43,5.71],[-9.3,15.74,8]]){
  for(let d of [0,1.04,2.08])banner(x,h/2-.84,z,h*.62,h,1,d,'d1d6f2')
 }
 for(let j=0;j<23;j++){
   let a=random()*TAU,r=9+random()*3
   let x=-1+sin(a)*r,z=6+cos(a)*r,h=1+random()*1.3; if(z>2.16||x>6.23||x< -10.76)bush(x,-.7,z,1.72,h,6,.85)
 }
 // Snow cap along the low stone walls either side of the garden
 for(let s of [-1,1]){
   box(-1+s*7,-.73,7.37,.43,.47,14.86,cement)
   box(-1+s*7,-.26,7.37,.52,.087,14.86,snow)
 }
 box(-1,-.74,16.52,18,.48,.48,cement);box(-1,-.26,16.52,18,.084,.57,snow)
 group=0
 deck(-1.03,-2.03,1.035,0)
 deck(1.03,-2.03,2.025,-.82)
 deck(-1.03,-5.47,.55,-2.03);deck(-1.03,-6.64,2.02,-5.47);deck(.55,-5.47,2.02,-2.03,null,0)
 wall(-1.03,-.604,-1.03,.01,wallpaper);wall(1.03,-.82,1.03,.01,wallpaper)
 wall(-1.03,0,-.58,0,wallpaper,.12,1);wall(.58,0,1.03,0,wallpaper,.12,1)
 box(0,2.276,-.007,1.157,.61,.112,wallpaper)
 wall(1.03,-.82,2.02,-.82,wallpaper,.12,1);wall(2.02,-2.03,2.02,-.82,wallpaper)
 wall(2.02,-5.61,2.02,-2.03,wallpaper)
 wall(-1.03,-2.03,-1.03,-.604,wallpaper)
 opening(-4.08,-2.03,-1.03,1,2.41,wallpaper)
 wall(-1.03,-6.68,-1.03,-4.08,wallpaper)
 wall(.55,-6.64,1.48,-6.64,wallpaper)
 opening(-.74,.55,-6.64,0,2.29,wallpaper)
 wall(-1.03,-6.64,-.74,-6.64,wallpaper)
 wall(1.46,-7.92,1.46,-6.64,plaster)
 wall(1.46,-11.92,1.46,-9.02,plaster)
 opening(-9.02,-7.92,1.46,1)
 wall(2.02,-5.61,3.68,-5.61)
 wall(3.68,-12.02,3.68,-5.61)
 opening(-6.64,-5.61,2.02,1,2.28,plaster);obstacle(2.02,-6.684,.2,.06)
 // Main stair above basement flight

 const {top,bottom}=stair
 let D=(bottom-top)/14
 for(let j=0;j<14;j++){
   let elev=(j+1)*H/14,z=bottom-(j+.5)*D
   box(1.28,elev-.205,z,1.442,.207,D+.004,white)
   box(1.28,elev-.025,z+.01,1.47,.037,D+.035,oak)
   box(1.28,elev-.032,z+.012,.928,.051,D+.036,'91383a')
   box(1.28,elev-.188,z+D/2+.006,.928,.17,.017,'72292b')
   box(.55,0,z,.116,elev,D+.002,wallpaper)
   box(.55,elev-.017,z,.055,.884,.057,white)
   if(j===0||j===13)box(.55,elev-.1,z,.119,1.126,.123,wood)
 }
 beam([.55,1.028,-2.05],[.55,3.81,-5.41],.052,timber,9)
 garland([.453,.93,-2.05],[.453,3.734,-5.41],.094)
 for(let j=0;j<4;j++)bow(.408,1.201+j*.639,-2.02-j*.78,.63)
 box(.55,0,-5.404,.13,H,.14,white)
 box(1.28,2.431,-5.52,1.43,.46,.173,plaster)
 frame(1.28,0,top,1.252,2.306);obstacle(.61,-5.49,.1,.075);hinged(1.28,0,top,1.252,2.306,'Basement door',-1,1)
 obstacle(1.286,-3.744,1.538,3.426)
 runner(-.008,-1.504,1.157,2.63)
 ceiling(-.13,-1.45,2.394,.179,1.17)
 ceiling(-.11,-5.84,2.483,.152,1.193)
 lamp(-.15,1.77,-3.56,.741,'ffcca0')
 painting(-.94,1.58,-1.35,.73,.946,2)
 painting(1.942,2,-3.54,.8,.83,-2)
 // Tall case clock in the front hall
 box(-.733,0,-4.68,.412,.19,.577,timber);box(-.733,.19,-4.68,.344,1.81,.487,timber)
 box(-.551,.26,-4.68,.046,1.052,.358,dark)
 box(-.51,.45,-4.68,.028,.873,.021,gold)
 for(let [y,f,rd] of [[.532,gold,.116],[1.64,gold,.205],[1.64,white,.163]]){
   beam([-.536,y,-4.68],[y===1.64&&f===white?-.47:-.495,y,-4.68],rd,f,18)
 }
 box(-.454,1.61,-4.628,.022,.024,.102,dark);box(-.454,1.61,-4.68,.023,.142,.022,dark)
 box(-.733,1.963,-4.68,.438,.09,.59,oak)
 obstacle(-.733,-4.68,.48,.585);painting(-.955,1.5,-5.848,.79,.819,2)
 // Drawing room, piano, fireplace and tree
 let red=tex(8,'a63832',1.4), green=tex(8,'65745a',1.4)
 deck(-6.36,-6.68,-1.029,-.62)
 wall(-6.36,-.607,-1.03,-.607,red,.12,1)
 wall(-6.36,-6.68,-1.03,-6.68,red)
 wall(-6.36,-6.68,-6.36,-5.38,red)
 wall(-6.36,-4.36,-6.36,-3.23,red)
 wall(-6.36,-1.94,-6.36,-.607,red)
 opening(-5.38,-4.36,-6.36,1,2.373,red)
 opening(-3.23,-1.94,-6.36,1,2.363,red)
 for(let z of [-5.98,-5.14,-4.3,-3.46,-2.62,-1.78,-.95])box(-1.107,0,z,.017,.11,.6,white)
 sash(-3.59,.678,-.694,2.14,1.918,9,5,0,true)
 for(let x of [-4.922,-2.245])for(let j=0;j<6;j++)cyl(x+j*.069-.17,.106,-.96+(j%2)*.046,.067,2.54,j%2?'ae764b':'c59965',7,.074)
 beam([-5.12,2.69,-.89],[-2,2.69,-.89],.033,gold);obstacle(-3.13,-.8,4.07,.3)
 runner(-3.5,-3.61,3.47,3.83)
 function tree(x,y,z,h){
   let r=.299*h
   cyl(x,y,z,.164,.51,wood)
   for(let j=0;j<7;j++){
    let t=j/7,Y=y+h*(.081+t*.794),R=r*(1-.82*t)
    cyl(x,Y,z,.63*R,h*.259,['#213725','#294630','#334c2a'][j%3].slice(1),12,R*.35)
    let n=Math.ceil(R*16+4)
    for(let i=0;i<n;i++){
     let a=i*TAU/n+1.25*j,u=x+R*.811*cos(a),v=z+R*.811*sin(a)
     banner(u,Y+.123,v,R*1.008,R*1.12,5,a-PI/2,'ffefd4',1.34)
     banner(u,Y+.134,v,R*.994,R*1.102,5,a,'ffeed7',1.21)
    }
   }
   for(let i=0;i<6;i++){
    banner(x,y+h*.505,z,r*2.19,h,2,i*.5236,'ffebb8',1.43)
   }
   for(let i=0;i<158;i++){
    let t=i/158,a=t*TAU*8.41,R=r*(1.065-.951*t),X=x+cos(a)*R,Z=z+sin(a)*R,V=y+h*(.123+t*.817)+sin(a*3)*.042
    glow(X,V,Z,.17*(1+random()),i%5?'ffb83b':'ffdd8a',1.254)
    if(i%4===1){
      let r=i%3?.051:.043
      banner(X,V-.045,Z,2.56*r,2.56*r,i%3===2?8:9,a-PI/2)
      banner(X,V-.045,Z,2.56*r,2.56*r,i%3===2?8:9,a)
    }
   }
   for(let j=0;j<5;j++){
     let a=TAU*j/5,f=(l,q)=>[x+l*sin(q),y+h+l*cos(q),z]
     face([f(0,0),f(.069,a-.626),f(.179,a),f(.069,a+.626)],lit('ffda7e',1.44))
     lamp(x+cos(a)*.92,y+1.24,z+sin(a)*.92,.411,'ff952e',2.743)
   }
   glow(x,y+h,z+.016,.81,'ffd36b',.63)
   obstacle(x,z,1.66*r,1.66*r)
 }
 tree(-1.976,0,-1.659,2.56)
 for(let j=0;j<6;j++){
   let x=-1.967+sin(j*2.24)*.738,z=-1.848+cos(j*2.24)*.706
   box(x,.012,z,.366,.23+j*.004,.299,j%2?wine:pine);box(x,.014,z,.069,.237+j*.004,.306,gold)
 }
 // Diagonal hearth
 beam([-6.236,.014,-2.04],[-4.925,.014,-.729],.326,dark,4)
 const hearth=(u,y,v,w,h,m)=>{let a=u+w*.35355,b=v+w*.35355;panel(a,y,b,u-w*.35355,y+h,v-w*.35355,m)}
 // facing into the room
 for(let [k,w,y,h,m]of [[0,1.81,0,2.84,red],[.053,1.749,.014,1.31,white],[.079,1.171,.017,1.056,dark],[.119,1.95,1.24,.089,trim],[.018,.931,1.515,1.03,gold],[.024,.844,1.564,.923,tex(14,'ffefd4',0)]]){
    hearth(-5.61+k,y,-1.354-k,w,h,m)
 }
 garland([-6.24,1.31,-2.13],[-4.829,1.31,-.719])
 obstacle(-5.781,-1.223,1.178,1.18)
 function sofa(x,z,w,sw=0){
  const q=(a,b,d,W,T,D,m)=>box(x+(sw?d:a),b,z+(sw?a:d),sw?D:W,T,sw?W:D,m)
  let linen=tex(8,'eecea4',.73)
  q(0,.146,0,w,.319,.879,linen);q(0,.329,-.344,w,.672,.217,linen)
  for(let i of [-1,1]){
   q((w/2-.112)*i,.263,0,.204,.416,.872,linen)
   q(i*(w*.25-.111),.409,.083,w*.5-.229,.162,.641,tex(8,'f8d9a7',1))
   q(i*(w/2-.434),.547,-.137,.383,.344,.165,i<0?pine:wine)
  }
  obstacle(x,z,sw?.9:w,sw?w:.9)
 }
 sofa(-3.79,-5.981,2.57)
 painting(-3.82,1.839,-6.6,1.95,.996)
 table(-3.62,-4.72,1.348,.593,.447,timber);obstacle(-3.62,-4.72,1.29,.58)
 box(-3.92,.448,-4.679,.33,.047,.227,pine)
 cyl(-3.367,.45,-4.732,.122,.094,gold,10,.184)
 function standLamp(x,z){
  table(x,z,.584,.584,.712,timber)
  cyl(x,.714,z,.121,.244,'346269',10,.073);cyl(x,.951,z,.026,.233,gold)
  cyl(x,1.122,z,.249,.328,lit('ffdfac',1.13),12,.152)
  glow(x,1.24,z+.047,1.072,'ffb760',.52)
  lamp(x,1.024,z,1.071,'ffb056',3.24);lamp(x,1.597,z,.93,'ffb462',3.27)
  obstacle(x,z,.576,.587)
 }
 standLamp(-2.104,-5.894)
 lamp(-4.586,2.121,-2.381,1.242,'ffc58a',3.7)
 lamp(-3.859,2.363,-3.685,1.62,'ffe0b9',5.53)
 lamp(-3.78,1.616,-1.219,.86,'e9e2ed',3.52)
 // Lacquered piano
 let ebony='221b1a'
 // Tuck the piano between the two openings with clearance on the sunroom side.
 const px=-4.66,pz=-3.33
 table(px,pz,1.26,1.46,.794,ebony)
 box(px,.716,pz-.11,1.28,.319,1.22,ebony);box(px,1.036,pz-.11,1.324,.054,1.264,ebony)
 for(let j=0;j<32;j++){
   box(px-.63+j*.041,.797,pz+.59,.039,.038,.242,trim)
   if(j%7!==2&&j%7!==6)box(px-.61+j*.041,.834,pz+.55,.023,.028,.158,dark)
 }
 obstacle(px,pz,1.324,1.48)

 // Sunroom and dining room
 deck(-8.18,-3.6,-6.36,-.88)
 wall(-8.18,-.88,-6.36,-.88);wall(-8.18,-3.6,-8.18,-.88)
 wall(-8.18,-3.6,-7.73,-3.6);wall(-6.698,-3.6,-6.36,-3.6)
 opening(-7.73,-6.698,-3.6)
 sash(-7.26,.674,-.952,1.257,1.8,4,5,0,true);sash(-8.1,.674,-2.22,1.937,1.8,6,5,1,true)
 ceiling(-7.3,-2.15,2.435,.187,1.003)
 deck(-9.9,-10.18,-6.36,-3.6)
 wall(-9.9,-3.6,-8.18,-3.6,green);wall(-9.9,-10.18,-9.9,-3.6,green)
 wall(-9.9,-10.18,-6.36,-10.18,green)
 wall(-6.36,-10.18,-6.36,-9.268,green)
 wall(-6.36,-8.04,-6.36,-6.68,green)
 opening(-9.268,-8.04,-6.36,1,2.29,green)
 runner(-8.181,-6.99,2.6,4.62)
 table(-8.18,-6.99,1.164,3.54,.799,timber)
 for(let k of [-1,1])for(let j=0;j<3;j++){
   let x=-8.18+k*.867,z=-5.976-j*1.067
   table(x,z,.476,.463,.484,timber)
   box(x+.208*k,.438,z,.069,.626,.451,timber)
   cyl(-8.18+k*.371,.802,z,.15,.036,white,13)
 }
 obstacle(-8.18,-6.99,2.168,3.56)
 for(let j=0;j<3;j++){
  let z=-5.139-j*1.85
  sash(-9.81,.51,z,1.181,1.806,4,6,1,true);wreath(-9.63,1.53,z,.392,PI*.5)
  cyl(-8.18,.801,z*.606-2.743,.064,.28,gold);glow(-8.18,1.11,z*.606-2.743,.167)
 }
 ceiling(-8.18,-6.99,2.051,.32,1.647)
 for(let j=0;j<8;j++){
   let x=-8.18+.434*sin(j*PI/4),z=-6.99+.434*cos(j*PI/4)
   beam([-8.18,2.092,-6.99],[x,1.924,z],.026,gold,5)
   cyl(x,1.924,z,.034,.194,lit('ffecd4',1.45))
   glow(x,2.12,z,.397,'ffc46f',.8)
 }
 lamp(-8.327,2.104,-4.659,.86);lamp(-8.327,2.104,-9.3,.86)
 painting(-8.09,1.512,-10.11,1.745,1.12)
 // kitchen and breakfast room
 deck(-6.36,-11.3,-2.02,-6.68,parquet)
 deck(-2.02,-11.92,1.46,-6.64,tile)
 wall(-6.36,-11.3,-6.36,-10.18);wall(-6.36,-11.3,-2.02,-11.3)
 wall(-2.02,-11.92,-2.02,-11.3)
 wall(-2.02,-11.3,-2.02,-10.08)
 wall(-2.02,-8.691,-2.02,-6.68)
 opening(-10.08,-8.691,-2.02,1)
 sash(-4.3,.815,-11.22,2.83,1.59,8,4,0,true)
 table(-4.49,-9.284,1.952,1.14,.77,oak)
 for(let k of [-1,1])for(let d of [-1,1]){
   table(-4.49+k*.514,-9.284+d*.806,.441,.426,.466,timber)
   box(-4.49+k*.514,.441,-9.284+d*.982,.412,.562,.064,wood)
 }
 obstacle(-4.49,-9.284,2.04,2.026)
 // Interpretive breakfast-table setting.
 const bx=-3.91,bz=-9.26
 cyl(bx,.771,bz,.084,.034,'bdb8b0',18,.11)
 cyl(bx,.802,bz,.102,.085,'e7e4dc',22,.163)
 cyl(bx,.885,bz,.164,.009,trim,22)
 cyl(bx,.894,bz,.143,.002,'d8b756',22)
 for(let j=0;j<16;j++){
  let r=j*.0077,k=j*2.4
  box(bx+r*cos(k),.895,bz+r*sin(k),.043,.018+.047*(1-j/19),.039,['fcc953','ffe47d','efb536'][j%3])
 }
 beam([bx-.022,.915,bz+.02],[bx+.16,1.079,bz+.194],.013,'989592',9,.019)
 cyl(bx-.272,.775,bz-.226,.071,.183,'81786b',16,.077)
 cyl(bx-.272,.95,bz-.226,.079,.013,'e0dfcd',16)
 cyl(bx-.272,.964,bz-.226,.069,.006,'654230',16)
 lamp(bx+.23,1.44,bz,.45,'fff7e2',1.36)
 ceiling(-4.49,-9.284,1.991,.263,1.33)
 lamp(-4.533,2.361,-7.28,.79)
 function cupboard(x,z,w,d,axis=0,high=false){
   const a=axis?Math.sign(axis):0, n=Math.round((a?d:w)/.504),S=a?d:w
   let y=Y+(high?1.477:.063),h=high?.922:.79
   box(x,y,z,w,h,d,'e3d6bf')
   for(let j=0;j<n;j++){
    let offset=(j+.5)/n*S-S/2
    for(let k=0;k<3;k++){
     let u=offset+(k===2?.117:0),v=(a?w:d)/2+k*.026
     let A=k===2?.033:S/n-(k===1?.114:.018),D=k===2?.047:.03
     box(x+(a?v*a:u),y+(k===2?(high?.132:.612):.014+.051*k),z+(a?u:v),a?D:A,k===2?.117:h-.034-k*.109,a?A:D,[trim,'dfd5c6',dark][k])
    }
   }
   if(!high){box(x,Y+.861,z,w+.079,.065,d+.068,'f4ead4');obstacle(x,z,w+.068,d+.088)}
 }
 // Keep the kitchen worktop clear of both doorways. The stools tuck
 // under the short return, leaving a continuous east-west walking lane.
 // The cabinets stop short of the hall door, where the phone desk stands.
 cupboard(-.981,-11.525,1.028,.621);cupboard(-.981,-11.525,1.028,.621,0,true)
 box(-.916,.938,-11.778,.896,1.456,.06,plaster)
 cupboard(-1.621,-11.037,.59,1.535,1);sash(-1.927,1.151,-10.625,1.082,1.105,5,4,1,true)
 cupboard(-.743,-10.702,1.355,.68)
 for(let j=0;j<2;j++){
   let x=-1.072+j*.593
   table(x,-10.237,.383,.364,.64,timber)
   box(x,.633,-10.237,.393,.057,.373,wine)
   for(let k of [-1,1])box(x+.151*k,.545,-10.076,.041,.557,.046,wood)
   box(x,1.04,-10.076,.373,.118,.051,timber)
   cyl(x,.943,-10.734,.133,.026,trim)
 }
 obstacle(-.776,-10.221,1.025,.402)
 cupboard(1.092,-10.124,.526,1.794,-1);cupboard(1.092,-10.124,.526,1.794,-1,true)
 box(1.01,0,-7.244,.668,2.333,.992,'d9d5cb')
 box(.663,1.529,-7.244,.038,.033,.989,dark);box(.64,1.11,-6.939,.068,.711,.042,dark)
 obstacle(1.01,-7.244,.742,.992)
 // Hanging copper pans, small counter tree
 for(let j=0;j<5;j++){
   let a=j*TAU/5,x=-.768+.472*sin(a),z=-10.64+.255*cos(a)
   cyl(x,2.09,z,.015,.795,dark,6)
   beam([x,2.021,z],[x,2.021,z+.082],.123,'e88b4a',12,.148)
   beam([x,2.023,z+.084],[x,2.023,z+.092],.117,'ae5a30',12)
 }
 garland([-1.783,2.427,-11.263],[-.451,2.427,-11.263],.083)
 cyl(-1.325,.942,-10.526,.152,.635,pine,8,.014)
 for(let j=0;j<4;j++)banner(-1.325,1.236,-10.526,.491,.719,2,j*PI/4,'fff0b1',1.5)
 for(let j=0;j<18;j++){let r=.226-j*.011;glow(-1.325+r*sin(j*1.952),1+j*.03,-10.526+r*cos(j*1.952),.108,'ffc04d',1.17)}
 ceiling(-.16,-8.152,2.596,.193,1.652);ceiling(.186,-10.873,2.598,.149,1.084)
 deck(1.46,-12.05,3.68,-6.64)
 deck(2.02,-6.64,3.68,-5.61)
 cupboard(3.296,-9.007,.59,3.92,-1);cupboard(3.296,-9.007,.59,3.92,-1,true)
 runner(2.364,-8.816,.963,4.936)
 ceiling(2.432,-7.08,2.45,.162,.882);ceiling(2.432,-10.422,2.45,.162,.882)
 // Rear stair hall
 deck(-1.95,-14.2,3.68,-11.92);deck(3.68,-14.2,6,-11.92,parquet,0)
 wall(-1.97,-14.2,-1.97,-11.92)
 wall(-1.95,-14.2,-1.69,-14.2)
 opening(-1.69,-.475,-14.2)
 wall(-.475,-14.2,6,-14.2)
 // Study off the back hall.
 deck(-3.91,-18.82,.58,-14.2)
 wall(-3.91,-14.2,-1.95,-14.2,green);wall(-3.91,-18.82,-3.91,-14.2,green)
 wall(.58,-18.82,.58,-14.2,green);wall(-3.91,-18.82,.58,-18.82,green)
 for(let z of [-17.852,-16.496,-15.14])sash(-3.831,.688,z,1.04,1.67,3,5,1,true)
 runner(-1.681,-16.508,3.581,3.441)
 table(-1.61,-17.224,2.1,.904,.81,timber)
 box(-1.61,.212,-17.48,1.911,.545,.081,timber);obstacle(-1.61,-17.21,2.057,.925)
 table(-1.709,-18.032,.535,.542,.493,wood)
 box(-1.709,.46,-18.239,.559,.752,.151,'68332b');obstacle(-1.709,-18.033,.553,.635)
 box(-1.56,.813,-17.19,.643,.066,.482,'445e4b')
 box(-1.52,.886,-17.19,.337,.006,.26,trim)
 box(-1.338,.896,-17.19,.014,.017,.196,dark)
 cyl(-2.351,.816,-17.248,.13,.044,gold);cyl(-2.351,.851,-17.248,.019,.381,gold)
 beam([-2.516,1.238,-17.248],[-2.186,1.238,-17.248],.084,'175341',12)
 lamp(-2.366,1.152,-17.155,.819,'ffcd87',1.776);glow(-2.36,1.17,-17.155,.445,'ffc26d',.72)
 box(.275,.02,-16.87,.391,2.437,3.333,timber);obstacle(.275,-16.87,.466,3.353)
 for(let j=0;j<6;j++){
   box(.194,.126+j*.369,-16.87,.478,.046,3.393,oak)
   for(let i=0;i<32;i++)box(.134,.173+j*.369,-18.44+i*.101,.281,.19+.135*random(),.092,['6e3933','937043','274149','534333','345647'][Math.floor(random()*5)])
 }
 painting(-1.613,1.727,-18.738,1.585,.953)
 ceiling(-1.592,-16.414,2.402,.265,1.624)
 lamp(-3.432,1.967,-16.314,.921,'dfedff',4.33)
 wall(6,-14.2,6,-11.92)
 wall(3.68,-11.92,6,-11.92)
 wall(-1.98,-11.92,.206,-11.92);wall(1.267,-11.92,1.49,-11.92)
 opening(.206,1.267,-11.92)
 runner(1.61,-13.063,4.435,1.162)
 ceiling(-.567,-13.052,2.45,.185,1.22);ceiling(3.456,-13.052,2.414,.163,1.15)
 painting(.337,1.54,-14.112,1.044,1.36)
 let xx=4.822,zz=-13.053
 cyl(xx,0,zz,.077,2.895,white)
 for(let j=0;j<16;j++){
  let a=j*.351+PI+.333,b=a+.353,u=j*(H/16)+.106,p=(q,t,L)=>[xx+cos(q)*L,t,zz+sin(q)*L]
  face([p(a,u,.04),p(a,u,.999),p(b,u,.999),p(b,u,.04)],pine)
  face([p(a,u-.196,.04),p(a,u-.196,.999),p(a,u,.999),p(a,u,.04)],white)
  beam(p(a,u,.976),p(a,u+.862,.976),.024,white,5);beam(p(a,u+.862,.976),p(b,u+1.043,.976),.043,oak)
  if(j<11)garland(p(a,u+.774,.98),p(b,u+.958,.98),.076)
 }
 // Pages on a widened lower tread. Lines are illustrative.
 box(xx-.638,.041,zz,.63,.067,1.065,pine)
 for(let j=0;j<3;j++){
   let z=zz+(j-1)*.268
   box(xx-.655,.109,z,.312,.006,.242,lit('fff7dc',1.04))
   for(let i=0;i<(j===0?11:19);i++){
     let w=.17+random()*.032
     box(xx-.783+i*.014,.116,z-.105+w/2,.0034,.002,w,lit('7e7771',.934))
   }
 }
 lamp(xx-1.21,1.32,zz,.827,'ffe9cb',2.55)
 obstacle(xx+.116,zz,1.758,1.964)

 // Lower floor and stairwell
 group=1;level=1;Y=B;ceil=2.426
 deck(-2.12,-5.445,.55,-.74,cement)
 deck(.55,-2.03,2.04,-.74,cement)
 deck(-2.12,-12.8,2.04,-5.445,cement)
 deck(-7.05,-12.8,-2.12,-3.23,tex(8,'b1a59a',1.37))
 deck(-7.05,-3.23,-2.12,-.01,cement)
 deck(-10.24,-3.23,-7.05,-.01,cement)
 // Closed stringers and painted treads. Leave the shared stairwell open.
 box(1.28,B,-5.53,1.56,-B-.004,.108,plaster)
 box(2.02,B,-3.746,.114,-B,3.5,plaster)
 box(.55,B,-3.746,.106,-B,3.5,plaster)
 box(1.28,B,-3.752,1.424,.095,3.45,plaster)
 box(1.28,-.214,-2.03,1.445,.214,.106,white)
 obstacle(1.28,-3.752,1.518,3.442)
 for(let j=0;j<14;j++){
  let z=top+(j+.5)*D,u=B*(j+1)/14
  box(1.28,u-.182,z,1.418,.18,D+.003,'927966')
  box(1.28,u-.037,z+.013,1.421,.04,D+.028,oak)
  box(1.28,u-.023,z+.017,1.077,.038,D+.025,tex(8,'a98368',.93))
 }
 // Painted soffit conceals the underside of the upper flight.
 face([[.576,2.204,-5.448],[1.981,2.204,-5.448],[1.981,-.218,-2.032],[.576,-.218,-2.032]],plaster)
 beam([1.866,.856,-5.479],[1.866,B+.856,-2.061],.04,timber)
 for(let j=0;j<4;j++)box(1.537,B+.084+j*.586,-5.381,.13,.08,.04,white)
 lamp(1.321,.6,-4.785,1.262,'ffd9a3',3.542)
 lamp(1.317,-.563,-2.693,.827,'ffe6c3',3)
 lamp(1.349,1.456,-6.01,.613,'ffe1bd',2.24)
 const low=(a,b,c,d,m=block)=>wall(a,b,c,d,m,.122,false)
 low(2.04,-12.8,2.04,-5.42);low(2.04,-2.043,2.04,-.74)
 low(-2.12,-.74,2.04,-.74,plaster)
 low(-2.12,-5.445,-1.19,-5.445,plaster);low(-.1,-5.445,2.04,-5.445)
 low(-2.12,-12.8,-2.12,-4.55)
 low(-2.12,-3.47,-2.12,-2.636)
 low(-2.12,-1.429,-2.12,-.01)
 low(-7.05,-12.8,2.04,-12.8);low(-7.05,-12.8,-7.05,-3.23)
 low(-10.24,-3.23,-2.12,-3.23)
 low(-10.24,-3.23,-10.24,-.01);low(-10.24,-.01,-2.12,-.01)
 low(-7.05,-2.047,-7.05,-.01)
 opening(-2.995,-2.047,-7.05,1,2.058,block)
 low(-7.05,-3.23,-7.05,-2.995)
 portals.push([-.58,.58,0,0,0],[-1.19,-.1,-5.445,0,1],[-4.55,-3.47,-2.12,1,1],[-2.636,-1.429,-2.12,1,1],[1.47,3.67,-11.92,0,0])
 // Door leaf facing along X. Rotate from its initial local frame by 90 degrees.
 let start=faces.length
 hinged(-7.05,B,-2.521,.948,2.017,'Cellar door',-1,1)
 let d=doors.at(-1);d.x=-7.05;d.z=-2.047;d.center=[-7.05,-2.521]
 for(let i=start;i<faces.length;i++)for(let p of faces[i].p){
   let [x,,z]=p;p[0]=-7.05-(z+2.521);p[2]=-2.521+(x+7.05)
 }
 d.turn=-1
 cupboard(.194,-5.042,.553,.563)
 box(.194,B+.935,-5.042,.446,.018,.355,'767678')
 beam([.154,B+.933,-5.248],[.154,B+1.209,-5.248],.026,'89837a')
 beam([.154,B+1.208,-5.248],[.154,B+1.208,-5.039],.023,'89837a')
 lamp(-.474,-.484,-2.911,1.122,'ffebcb',4)
 function lightBar(x,z,axis=false){
  box(x,-.274,z,axis?.256:1.184,.072,axis?1.184:.256,'847668')
  box(x,-.314,z,axis?.196:1.131,.045,axis?1.131:.196,lit('fff6dc',1.302))
  lamp(x,-.423,z,1.591,'fff1d9',4.849)
 }
 lightBar(-.375,-3.363,true)
 lightBar(-4.391,-5.01,true);lightBar(-4.843,-9.71,true)
 lightBar(-3.91,-1.638);lightBar(-6.066,-1.724);lightBar(-.131,-7.529,true)
 lamp(-.412,-.687,-11.13,1.308,'e5ecff',4.27)
 ceiling(-8.716,-1.533,-.633,.102,.938)
 for(let j=0;j<2;j++){
  let x=.897-j*1.244
  box(x,B,-9.874,1.026,1.112,.913,white)
  box(x,B+.944,-10.161,1.023,.408,.256,white)
  beam([x,B+.578,-9.421],[x,B+.578,-9.339],.326,dark,16)
  beam([x,B+.578,-9.34],[x,B+.578,-9.305],.251,'696662',16)
  obstacle(x,-9.874,1.026,.913)
 }
 function cartons(x,z,count=2){
  for(let i=0;i<count;i++){
    box(x,B+i*.431,z,.607,.427,.518,i%2?'b58859':'c4a176')
    box(x,B+i*.431,z,.067,.432,.526,'e7c696')
    box(x+.158,B+i*.431+.152,z+.262,.15,.097,.012,'f2e7cc')
  }obstacle(x,z,.614,.536)
 }
 for(let j=0;j<5;j++){
  if(j===0)cartons(-6.388,-11.889,3)
  cartons(-9.739+j*.528,-.422,1+Math.floor(random()*3))
 }
 for(let j=0;j<3;j++){
  painting(-6.96,-1.174,-6.376-j*1.47,.87,1.246,2,tex(26+j,'fff0df',0,.76))
  cartons(1.446,-11.993+.582*j,j+1)
 }
 // Train set
 table(-4.621,-6.474,2.53,3.144,.906,timber)
 box(-4.621,B+.897,-6.474,2.57,.047,3.153,'426f43')
 obstacle(-4.621,-6.474,2.57,3.16)
 let track=(a,k,y=.958)=>[-4.621+k*.944*cos(a),B+y,-6.474+k*1.27*sin(a)]
 for(let j=0;j<48;j++){
  let a=j*TAU/48
  for(let k of [1,.92])beam(track(a,k),track(a+TAU/48,k),.014,dark,4,.014,false)
  beam(track(a,.86,.95),track(a,1.062,.95),.024,timber,4,.024,false)
  if(j%2===0&&j<11){
    let u=track(a,.965,1.052),v=track(a+.203,.965,1.052),mid=track(a+.1,.965,1.052)
    beam(u,v,.088,[wine,dark,gold][j%3],8,.088)
    beam(add(u,[0,.081,0]),add(v,[0,.081,0]),.036,dark,6)
    for(let p of [u,v])cyl(...add(p,[0,-.084,0]),.066,.057,dark,7)
    if(j===10)cyl(...add(mid,[0,.067,0]),.026,.145,dark,8,.044)
   }
 }
 for(let i=0;i<10;i++){let [x,y,z]=track(i*1.751,.49+.32*random(),.944);cyl(x,y,z,.102,.295,pine,6,.002)}
 box(-4.789,B+.948,-6.547,.494,.287,.461,'bd763d')
 box(-4.789,B+1.232,-6.547,.575,.07,.563,'8e4334')
 box(-4.697,B+1.291,-6.63,.091,.101,.094,'844434')
 for(let i of [-1,1])box(-4.788+i*.145,B+1.064,-6.315,.081,.087,.008,lit('ffcc82'))
 box(-4.788,B+.948,-6.312,.078,.186,.014,wood)


 lamp(-4.35,-.817,-12.187,.682,'acc9ff',3.8)
 // Utilities and storage
 for(let j=0;j<5;j++){
  let z=-2.72+j*.55
  beam([-6.951,-.437,z],[-2.168,-.437,z],j===2?.103:.052,j%2?'976541':'838382')
 }
 cyl(-5.852,B,-.738,.482,1.807,'b3b2ac',16)
 cyl(-5.852,B+1.809,-.738,.16,.598,'7e7c75',9)
 box(-4.047,B,-.671,1.58,1.712,.95,'888c8c')
 box(-4.047,B+1.71,-.671,1.132,.67,.777,'b1aba4')
 for(let j=0;j<10;j++)box(-4.048,B+.374+j*.085,-1.156,1.078,.035,.036,dark)
 obstacle(-5.852,-.738,.967,.967);obstacle(-4.047,-.671,1.58,.95)
 periodRooms(api)
 return {faces,lights,glows,walls,blocks,doors,portals,rooms}
}

// Deterministic shelf packing. Rounded dimensions avoid engine-specific float differences.
export function pack(faces){
 const size=2048, list=[],density=faces.length>21000?16.75:19
 for(let f of faces){
  if(f.full)continue
  const dim=a=>Math.max(1,Math.min(384,Math.floor(a*density+.50001)))
  let w=dim(f.w),h=dim(f.h)
  if(f.w<.101||f.h<.101){w=Math.min(w,9);h=Math.min(h,9)}
  f.lm=[0,0,w,h];list.push(f)
 }
 list.sort((a,b)=>b.lm[3]-a.lm[3])
 let x=0,y=0,line=0
 for(let f of list){
  let q=f.lm
  if(x+q[2]+2>size){x=0;y+=line;line=0}
  q[0]=x+1;q[1]=y+1
  line=Math.max(line,q[3]+2);x+=q[2]+2
 }
 if(y+line>size)throw Error('Light atlas overflow '+(y+line))
 return {size,used:y+line}
}
