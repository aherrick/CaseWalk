// Furniture and architectural components shared across the historic houses.
import {period} from './period.mjs'
export function historic(id,api,{height:H,stair}){
 const {box,beam,cyl,frame,face,floor,obstacle,lamp,glow,banner,bush,hinged,tex,lit,random,select,wood,gold,white,dark,oak,timber,brick,pavers,roof,plaster,wall,opening,deck,runner,painting,ceiling}=api
 const {sin,cos,PI}=Math, b=id==='borden'
 const {l,r,start,end}=stair||{},mid=(l+r)/2
 const trim=b?'734d36':id==='petersen'?'dbceb4':'e8dcc2',walnut=tex(4,'886556',1.36),paper=tex(7,b?'dfd9bb':'e1dfc8',1.61),sage=tex(8,'889681',1.21),ivory=tex(8,'fff5df',1.55)
 const side=b?'a8a889':'e1dfd4',shade=b?'35483b':'54645d',sky=lit('dceffa',1.016)
 let y=0,h=H
 const layer=f=>{y=f?H:0;h=f?(b?2.83:2.46):H;select(0,f,y,h)}
 function crosswall(x,X,z,gaps=[],m=paper,sides=2){
  for(let [a,c] of gaps){if(a>x)wall(x,z,a,z,m,.12,sides);opening(a,c,z,0,2.22,m);x=c}
  if(x<X)wall(x,z,X,z,m,.12,sides)
 }
 function partition(x,z,Z,gaps=[],m=paper,sides=2){
  for(let [a,c] of gaps){if(a>z)wall(x,z,x,a,m,.12,sides);opening(a,c,x,1,2.22,m);z=c}
  if(z<Z)wall(x,z,x,Z,m,.12,sides)
 }
 function sash(x,Y,z,w,t,dir=1,out=false){
  const sideways=Math.abs(dir)===2,sign=Math.sign(dir)
  const q=(a,j,d,W,T,D,m)=>box(x+(sideways?d*sign:a),Y+j,z+(sideways?a:d*sign),sideways?D:W,T,sideways?W:D,m)
  q(0,-.086,0,w+.215,t+.186,.085,trim)
  q(0,0,.053,w,t,.035,out?tex(12,'9aacc2',0,.80):sky)
  q(0,-.147,.054,w+.38,.096,.254,trim)
  q(0,t+.084,.05,w+.33,.083,.195,trim)
  for(let i=0;i<=3;i++)q(w*(i/3-.5),0,.085,i%3?.021:.054,t,.041,out?white:trim)
  for(let i=0;i<=4;i++)q(0,t*i/4,.085,w,i%2?.018:.054,.041,out?white:trim)
  if(out&&id!=='moore')for(let k of [-1,1]){
   let u=k*(w*.67+.124)
   q(u,-.044,0,w*.32,t+.106,.096,shade)
   for(let t1=0;t1<16;t1++)q(u,t1*t/16,.061,w*.26,.031,.046,'45594a')
  }
  if(!out){
   lamp(x+(sideways?.365*sign:0),Y+.65,z+(sideways?0:.365*sign),1.086,'eaf6ff',4.6)
   obstacle(x+(sideways?.093*sign:0),z+(sideways?0:.093*sign),sideways?.186:w+.5,sideways?w+.5:.186)
   for(let k of [-1,1])for(let i=0;i<5;i++)q(k*(w/2-.071+i*.068),-.236,.18+i%2*.046,.093,t+.437,.08,tex(8,i%2?'d3b896':'ecdaba',.64))
  }
 }
 function table(x,z,w,d,a=.785){
  api.table(x,z,w,d,a,walnut)
  box(x,y+a-.162,z,w-.076,.106,d-.076,wood)
  obstacle(x,z,w,d)
 }
 function cupboard(x,z,w,d,n){
  box(x,y,z,w,1.078,d,walnut);box(x,y+1.077,z,w+.101,.061,d+.079,oak)
  for(let j=0;j<n;j++){
   let k=y+.086+j*.955/n
   box(x,k,z+d/2,w-.13,.9/n,.068,timber)
   for(let s of [-1,1])box(x+s*w*.26,k+.437/n,z+d/2+.062,.111,.035,.055,gold)
  }
  obstacle(x,z,w,d)
 }
 const picture=(x,z,w,d,dir=1)=>painting(x,y+1.59,z,w,d,dir)
 const pendant=(x,z)=>{ceiling(x,z,y+h-.52,.208,1.563);lamp(x,y+1.95,z,.562,'fff9e5',3.4)}
 function oilLamp(x,t,z){
  cyl(x,t,z,.103,.142,'345556',9,.078);cyl(x,t+.142,z,.052,.108,gold,9,.028)
  cyl(x,t+.225,z,.089,.191,lit('ffedbc',1.38),10,.041);cyl(x,t+.407,z,.044,.049,white,9)
  glow(x,t+.28,z,.52,'ffc487',.624);lamp(x,t+.26,z,.71,'ffbb78',2.42)
 }
 function bed(x,z,w,color,sgn=-1){
  for(let k of [-1,1]){
   const v=z+sgn*k*.978
   box(x,y+.285,v,w,k===1?.982:.43,.075,walnut)
   for(let s of [-1,1]){
    let t=k===1?1.363:.806
    cyl(x+s*(w/2-.034),y,v,.052,t,walnut,8)
    cyl(x+s*(w/2-.034),y+t,v,.067,.095,oak,8,.042)
   }
  }
  box(x,y+.28,z,w-.04,.177,1.952,wood)
  box(x,y+.448,z,w,.259,1.891,ivory)
  box(x,y+.515,z-.173*sgn,w+.045,.207,1.546,tex(8,color,.84))
  box(x,y+.702,z+sgn*.715,w*.821,.147,.382,ivory)
  for(let i=0;i<9;i++)box(x,y+.726,z-sgn*(i*.106+.032),w+.049,.009,.023,i%2?'f3dec1':'76504b')
  box(x,y+.723,z+sgn*.42,w+.085,.053,.197,ivory)
  obstacle(x,z,w+.091,2.103)
 }
 function couch(x,z,w,axis=false){
  const q=(a,j,o,W,T,D,m)=>box(x+(axis?o:a),y+j,z+(axis?a:o),axis?D:W,T,axis?W:D,m)
  for(let s of [-1,1]){
   q(s*(w/2-.129),.066,0,.131,.666,.791,walnut)
   q(s*(w/2-.129),.638,0,.194,.133,.848,'91624b')
  }
  q(0,.239,0,w,.221,.831,walnut)
  q(0,.431,.025,w-.277,.165,.792,tex(8,'735049',.77))
  q(0,.467,-.333,w,.577,.213,walnut)
  q(0,.54,-.263,w-.137,.453,.153,tex(8,'604041',.77))
  q(0,1.014,-.33,w-.132,.1,.146,timber)
  q(w*.34,.602,0,.391,.228,.462,tex(7,'cec2a3',.84))
  obstacle(x,z,axis?.874:w,axis?w:.874)
 }
 function range(x,z){
  box(x,y+.082,z,1.03,.828,.682,dark);box(x,y+.898,z,1.121,.067,.782,'4d5152')
  box(x,y+.259,z+.354,.737,.488,.025,'424039')
  box(x,y+.63,z+.383,.554,.037,.073,gold);cyl(x-.312,y+.913,z-.25,.099,2.22,dark)
  for(let s of [-1,1])cyl(x+s*.246,y+.953,z+.114,.176,.031,dark)
  cyl(x+.25,y+.983,z+.115,.126,.211,'aa673e',10,.105)
  cyl(x+.25,y+1.192,z+.115,.12,.046,gold,8,.033)
  obstacle(x,z,1.11,.77)
 }
 // An axe stands on its head against the wall behind it, which is at z.
 function axe(x,z){
  const foot=[x,.064,z-.3],top=[x,.886,z-.019],run=Math.hypot(top[1]-foot[1],top[2]-foot[2]),c=(top[1]-foot[1])/run,s=(top[2]-foot[2])/run
  // Across the wall, up the handle, then out from both.
  const at=(a,u,o)=>[x+a,foot[1]+u*c-o*s,foot[2]+u*s+o*c]
  const helve='a9794c',bends=[[0,-.045,.0165],[.004,.16,.0155],[.01,.44,.0145],[.002,.7,.0155],[-.012,.83,.019],[-.02,.868,.0165]]
  bends.slice(1).forEach(([a,u,R],i)=>{const [A,U,r]=bends[i];beam(at(A,U,0),at(a,u,0),r,helve,8,R,i===4)})
  // The head runs from its blunt end to a flared edge. Each part is a distance out,
  // half its height and half its thickness.
  const parts=[[.052,.036,.0175],[-.026,.033,.0185],[-.118,.052,.0075],[-.15,.064,.001]]
  const corner=([a,h,t],i)=>at(a,[-h,h,h,-h][i],[t,t,-t,-t][i])
  parts.slice(1).forEach((q,j)=>{for(let i=0;i<4;i++){const k=(i+1)%4;face([corner(q,i),corner(parts[j],i),corner(parts[j],k),corner(q,k)],j===2?'b9bdbf':'62666a')}})
  face([3,2,1,0].map(i=>corner(parts[0],i)),'62666a')
 }
 function stairs(){
  const depth=(start-end)/14
  for(let i=0;i<14;i++){
   let v=start-depth*(i+.5),t=(i+1)*H/14
   box(mid,t-.276,v,r-l,.255,depth,trim)
   box(mid,t-.049,v+.013,r-l+.015,.051,depth+.034,oak)
   box(mid,t-.001,v+.003,(r-l)*.665,.008,depth+.021,tex(8,b?'8b3333':'617060',1.1))
   for(let j of [0,1])cyl(l+.036,t,v+(j?-.034:.045),.021,.831,walnut,6)
  }
  for(let [z,t] of [[start,0],[end,H]]){
   box(l,t,z,.116,1.062,.126,timber);cyl(l,t+1.052,z,.093,.136,walnut,8,.05)
  }
  beam([l+.043,1.03,start],[l+.043,H+.92,end],.067,walnut,8)
  beam([l,H+.909,end],[l,H+.909,start],.046,timber,7)
  for(let j=0;j<18;j++)cyl(l,H,start+(end-start)*j/18,.02,.918,timber,6)
  box(mid,H+.003,start+.034,r-l,.898,.09,timber)
  lamp(mid,H*.71+.85,(start+end)/2,1.217,'ffe1bd',3.26)
  for(let f of [1,0]){layer(f);obstacle(mid,(start+end)/2,r-l,start-end)}
 }
 function gable(mid,z,base,half,rise,depth){
  face([[mid-half,base,z],[mid+half,base,z],[mid,base+rise,z],[mid,base+rise,z]],side)
  for(let i=0;i<17;i++)box(mid,base+i*rise/17,z,2*half*(1-i/17),.022,.046,white)
  for(let k of [-1,1]){
   const a=[mid+k*(half+.218),base-.147,z+.172],d=[mid,base+rise+.085,z+.172]
   let v=[a,d,[mid,d[1],z-depth],[a[0],a[1],z-depth]]
   if(k>0)v.reverse()
   face(v,roof);beam(a,d,.122,trim,4)
   beam([a[0],a[1]-.112,a[2]],[d[0],d[1]-.112,d[2]],.048,white,4)
  }
 }
 function siding(x,X,z,t,h){
  box((x+X)/2,t,z,X-x,h,.073,side)
  for(let k=.003;k<h;k+=.142)box((x+X)/2,t+k,z+.042,X-x,.025,.034,b?'b8b796':'f3f1e4')
  for(let a of [x+.052,X-.052])box(a,t-.003,z+.055,.11,h,.103,trim)
 }
 if(!stair)return period(id,api,{layer,H,walnut,ivory,paper,sage,trim,crosswall,partition,sash,table,cupboard,picture,pendant,oilLamp,bed,couch,range,gable,siding})
 const grass=tex(9,'72a056',2.24),yard=b?-.714:-.552
 floor(-44,-40,44,42,yard,grass)
 const center=z=>-.036*Math.max(0,z-2)**2
 for(let j=0;j<37;j++){
  let z=1.83+.499*j,Z=z+.499
  let ps=[[center(Z)-.98,yard+.032,Z],[center(Z)+.98,yard+.032,Z],[center(z)+.98,yard+.032,z],[center(z)-.98,yard+.032,z]]
  face(ps,pavers,ps.map(([x,,z])=>[x*.59,z*.59]))
 }
 for(let j=0;j<5;j++){
  const w=b?2.34:1.969,z=b?1.97-j*.302:2.807-j*.226,u=(j+1)*(-yard)/5
  box(0,yard,z,w,u,.387,b?brick:walnut);box(0,yard+u-.034,z,w+.043,.039,.407,b?plaster:trim)
 }
 for(let j=0;j<45;j++){
  let a=2*PI*j/45,R=16+random()*7,x=sin(a)*R,z=7+cos(a)*(cos(a)<0?R+14:R)
  banner(x,5,z,13,13,1,-a,'c7e39f',1.16)
  if(j%2)banner(x+sin(a)*.3,4,z+cos(a)*.3,14,12,2,-a,'74ab60',1.125)
 }
 for(let [x,z] of [[-8.7,2.71],[5.18,2.66],[-9.3,9],[4.85,9.8],[-5,16],[2.3,17.5]]){
  beam([x,yard,z],[x+.445,6.61,z+.234],.275,timber,8,.121)
  for(let i=0;i<10;i++){
   let a=i*2.36,t=2.43+sin(i)*.97,u=x+cos(a)*t,v=z+sin(a)*t,h=5.98+random()*3.64
   beam([x+.26,h*.55,z],[u,h,v],.104,timber,5,.021)
   bush(u,h-1.25,v,2.09,3.971,6,1.14)
  }
 }
 for(let i=0;i<25;i++){
  let x=-7+i*.451
  if(x< -1.23||x>1.24)bush(x,yard,b?1.03:2.86,.658,.746+random()*.735,6,1.019)
 }
 for(let x of [-7.65,4.41]){
  for(let j=0;j<78;j++){
   let z=15-j*.223
   box(x,yard,z,.087,1.05,.132,side)
   if(j%9===0)box(x,yard,z,.146,1.212,.139,trim)
  }
  for(let j of [.17,-.42])box(x,j,6.38,.151,.097,17.42,trim)
 }
 for(let j=0;j<2;j++)lamp(-3+j*5,3.452,5.374,1.71,'fff4dd',12.1)
 lamp(-1.244,5.69,8.47,2.014,'fef5e0',17)
 if(b){
  siding(-6.11,-.605,.157,yard,6.61);siding(.605,2,.157,yard,6.61);siding(-.605,.605,.157,2.32,3.58)
  box(-2.06,5.85,.24,8.346,.181,.227,trim)
  gable(-2.058,.168,6.011,4.099,2.457,14.48)
  for(let x of [-6.16,2.03])box(x,yard,-7.11,.082,6.59,14.54,side)
  for(let x of [-4.968,-2.667,.266]){
   if(x<0)sash(x,.717,.257,1.035,1.708,1,true)
   sash(x,3.653,.257,1.035,1.694,1,true)
  }
  sash(-2.031,6.251,.25,.806,1.146,1,true)
  box(-2.045,5.934,.287,8.353,.094,.25,white)
  box(-4.797,5.54,-3.16,.61,2.964,.788,brick)
  box(-4.797,8.446,-3.16,.7,.126,.864,brick)
  for(let x of [-.921,.921]){
   box(x,0,.528,.165,2.667,.173,trim);obstacle(x,.528,.12,.12)
   for(let t of [0,.208,2.411,2.564])box(x,t,.528,.268,.114,.277,walnut)
  }
  box(0,2.644,.432,2.22,.194,1.123,trim)
  box(0,2.789,.429,2.365,.146,1.21,walnut)
  box(0,2.306,.181,1.252,.279,.074,sky)
  for(let j=-2;j<=2;j++)box(j*.261,2.307,.224,.021,.282,.051,walnut)
  box(0,yard,.331,2.228,-yard-.004,.704,brick)
 }else{
  siding(-5.721,-1.047,1.852,yard,5.338)
  siding(-1.05,-.585,.133,yard,3.44);siding(.585,3.621,.133,yard,3.44)
  siding(-.585,.585,.133,2.216,.692)
  gable(-3.384,1.892,4.782,2.368,2.195,8.765)
  for(let z of [1.034,-1.94,-4.98])box(-5.76,yard,z,.112,5.339,3.073,side)
  box(-1.02,2.88,-2.39,.082,1.93,8.58,side)
  // The wing meets the porch beside the front steps, around the parlor door.
  for(let [z,w,t] of [[.115,.11,0],[1.584,.632,0],[.719,1.1,2.216]]){
   box(-.984,t,z,.132,2.88-t,w,side)
   for(let k=.003;k<2.8;k+=.142)if(k>=t)box(-.913,k,z,.02,.025,w,'f3f1e4')
  }
  frame(-1,0,.718,1.084,2.215,1,trim)
  for(let x of [-4.531,-2.211])sash(x,.648,1.936,.877,1.557,1,true)
  sash(-3.379,3.197,1.939,1.687,1.368,1,true)
  for(let i=0;i<12;i++){
   let p=a=>[-3.379+1.034*cos(a),4.635+.591*sin(a),2.018]
   beam(p(i*PI/12),p((i+1)*PI/12),.065,trim,4)
  }
  sash(2.185,.792,.203,1.023,1.495,1,true)
  box(1.255,yard,.913,4.671,-yard,1.83,brick)
  box(1.255,-.06,.913,4.692,.066,1.87,oak)
  face([[-1.1,2.574,2.057],[3.856,2.574,2.057],[3.856,3.25,.01],[-1.1,3.25,.01]],roof)
  face([[-1.22,2.904,.101],[3.86,2.904,.101],[3.86,4.61,-2.344],[-1.22,4.61,-2.344]],roof)
  box(1.315,2.44,2.031,5.066,.132,.134,trim)
  box(2.422,3.206,-2.036,.643,2.117,.69,brick)
  for(let x of [-.927,.98,3.503]){
   cyl(x,.016,1.789,.085,2.448,trim,10,.067);obstacle(x,1.789,.1,.1)
   for(let t of [.0,.37,2.259])cyl(x,t,1.789,.115,.14,trim,10)
   for(let k of [-1,1])beam([x,1.89,1.789],[x+k*.469,2.443,1.789],.05,trim,4)
  }
 }
 frame(0,0,b?.121:.131,1.144,2.215,0,trim)
 hinged(0,0,.009,1.157,2.226,'Front door',-1,1,true)
 lamp(.146,2.205,.932,1.096,'ffe8ba',4.7)
 layer(0);stairs()
 if(b){
  deck(-1.28,-4.9,.7,0);deck(.7,-4.9,1.94,end);deck(.7,start,1.94,0);deck(l,end,r,start,undefined,0)
  deck(-6.06,-4.9,-1.28,0);deck(-6.06,-10.67,-2.55,-4.9)
  deck(-2.55,-14.2,1.94,-4.9);deck(-6.06,-12.58,-2.55,-10.67)
  crosswall(-6.06,1.94,0,[[-.58,.58]])
  partition(-6.06,-12.58,0);partition(1.94,-14.2,0)
  partition(-1.28,-4.9,0,[[-1.68,-.523]])
  crosswall(-6.06,1.94,-4.9,[[-2.458,-1.4],[-1.096,.099]])
  partition(-2.55,-14.2,-4.9,[[-12.351,-11.051],[-10.494,-9.472],[-6.122,-5.019]],sage)
  crosswall(-2.55,1.94,-9.4,[[-2.236,-1.006]],sage)
  crosswall(-6.06,-2.55,-10.67,[],sage);crosswall(-6.06,-2.55,-12.58,[],ivory)
  crosswall(-2.55,1.94,-14.2,[],ivory)
  box(-5.927,0,-11.584,.126,2.228,1.08,walnut)
  for(let q of [.23,1.25])box(-5.845,q,-11.584,.066,.78,.822,oak)
  obstacle(-5.9,-11.584,.1,1.1)
  for(let x of [-4.968,-2.667])sash(x,.723,-.104,1.035,1.695,-1)
  runner(-.29,-2.413,1.187,4.476)
  pendant(-.322,-2.401);picture(-1.211,-3.34,1.135,1.294,2)
  runner(-3.79,-2.557,3.76,3.577)
  couch(-4.43,-4.248,2.421);picture(-4.46,-4.817,1.911,1.131)
  table(-4.299,-2.891,1.175,.527,.555);oilLamp(-4.513,.556,-2.906)
  pendant(-3.64,-2.244);sash(-5.969,.733,-1.487,.967,1.712,2)
  couch(-2.035,-7.156,2.073,true);picture(-2.464,-7.159,1.548,1.013,2)
  runner(-.267,-7.024,2.687,3.457)
  for(let z of [-5.974,-8.411])sash(1.844,.764,z,1.005,1.62,-2)
  table(1.492,-7.107,.56,.568,.774);oilLamp(1.49,.774,-7.109)
  cupboard(.742,-8.978,1.779,.579,3)
  pendant(-.335,-7.18)
  runner(-4.318,-7.724,2.862,4.391);table(-4.419,-7.972,1.137,2.841)
  for(let k of [-1,1])for(let q of [-1,1]){
   const x=-4.419+k*.776,z=-7.972+q*.741
   table(x,z,.396,.395,.467);box(x+k*.178,.467,z,.047,.565,.411,walnut)
   cyl(-4.419+k*.276,.789,z,.142,.023,white)
  }
  box(-4.46,.791,-7.977,.399,.086,1.14,trim)
  pendant(-4.371,-7.716);sash(-5.959,.665,-7.665,1.319,1.767,2)
  for(let z of [-11.26,-12.849])sash(1.845,.75,z,.944,1.628,-2)
  cupboard(-1.346,-13.721,1.761,.65,4)
  range(.643,-13.713);table(.27,-11.414,1.297,.814)
  cyl(.31,.786,-11.411,.122,.104,white,14,.203)
  pendant(-.291,-11.433);pendant(-4.031,-11.576)
  layer(1)
  deck(-1.28,-4.9,l,-.68);deck(l,-4.9,r,end)
  deck(l,end,r,-.68,null)
  deck(-6.06,-4.9,-1.28,0);deck(-6.06,-9.4,1.94,-4.9)
  crosswall(-6.06,-1.28,0);crosswall(-1.28,1.94,-.68)
  partition(-6.06,-9.4,0);partition(1.94,-9.4,-.68)
  partition(-1.28,-4.9,0,[[-4.535,-3.304]])
  crosswall(-6.06,1.94,-4.9,[[-.922,.203]])
  crosswall(-6.06,1.94,-9.4);partition(-2.55,-9.4,-4.9,[[-6.201,-5.131]])
  for(let x of [-4.968,-2.667])sash(x,H+.623,-.104,1.035,1.683,-1)
  bed(-4.126,-3.631,1.546,'e8dece');picture(-4.11,-4.824,1.154,.718)
  runner(-3.974,-2.088,3.383,2.56)
  table(-5.462,-4.164,.665,.616,.791);oilLamp(-5.48,H+.799,-4.16)
  pendant(-3.716,-2.162);pendant(-.362,-2.056)
  picture(-.426,-.754,.921,1.13,-1)
  for(let x of [.084,-4.293]){
   bed(x,-8.184,1.374,x>0?'afbcc3':'ab8d78')
   pendant(x,-6.713);picture(x,-9.314,1.183,.745)
  }
  sash(1.841,H+.647,-6.874,1.103,1.568,-2)
  sash(-5.953,H+.647,-6.864,1.115,1.611,2)
 }else{
  deck(-1.05,-6.5,1.27,0);deck(1.27,-4.55,3.56,0)
  deck(-5.68,-2.55,-1.05,1.78);deck(-5.68,-6.5,l,-2.55)
  crosswall(-1.05,3.56,0,[[-.58,.58]],ivory);crosswall(-5.68,-1.05,1.78,[],paper,1)
  crosswall(-5.68,l,-2.55,[[-3.37,-2.304]],paper)
  crosswall(-5.68,1.27,-6.5);crosswall(-1.05,3.56,-4.55,[[-.712,.548]],ivory)
  partition(3.56,-4.55,0,[],ivory);partition(1.27,-6.5,-4.55,[],ivory)
  partition(-1.05,-6.5,0,[[-2.158,-.915]]);partition(-1.05,0,1.78,[[.168,1.268]],paper,1)
  partition(l,-6.5,-2.55);partition(-5.68,-6.5,1.78);crosswall(l,r,end)
  sash(2.123,.686,-.087,1.036,1.58,-1);sash(3.458,.717,-2.124,1.097,1.59,-2)
  range(2.532,-4.075);cupboard(1.217,-4.059,1.015,.741,3)
  table(1.425,-2.134,1.213,.929);oilLamp(1.576,.791,-2.092)
  for(let k of [-1,1]){table(1.427,-2.14+k*.74,.445,.442,.47);cyl(1.424,.788,-2.14+k*.285,.118,.013,white)}
  pendant(.751,-2.256)
  cupboard(.037,-6.147,1.823,.46,4)
  for(let i=0;i<8;i++)cyl(-.718+i*.201,1.141,-6.178,.069,.23,i%2?'c7bb9a':'587579')
  pendant(.165,-5.627)
  for(let x of [-4.531,-2.211])sash(x,.653,1.694,.877,1.561,-1)
  // The second porch entrance opens directly into the parlor.
  const first=api.faces.length
  hinged(-1.05,0,.718,1.096,2.212,'Parlor door',-1,-1,true)
  const leaf=api.doors.at(-1)
  leaf.x=-1.05;leaf.z=1.266
  for(let f of api.faces.slice(first)){
   f.group=2
   for(let p of f.p){const [x,,z]=p;p[0]=-1.05-(z-.718);p[2]=.718+(x+1.05)}
  }
  runner(-3.669,-.283,3.342,3.367);pendant(-3.495,-.235)
  couch(-5.138,-.538,2.12,true)
  table(-4.917,.937,.673,.63,.784);oilLamp(-4.92,.787,.93)
  picture(-5.591,-.633,1.379,.841,2)
  bed(-4.446,-5.081,1.421,'dbcdba');obstacle(-5.45,-6,.3,.9)
  table(-3.231,-5.767,.642,.665,.768);oilLamp(-3.23,.773,-5.76)
  runner(-3.806,-4.228,2.913,2.531)
  sash(-5.58,.684,-4.729,1.01,1.515,2);pendant(-3.947,-4.072)
  // The axe was against this south wall. Where along the wall is an estimate.
  axe(-4.43,-2.61)
  layer(1)
  deck(-5.68,-6.5,l,-2.55);deck(l,-6.5,r,end)
  deck(l,end,r,start,null)
  deck(-5.68,-2.55,-1.05,1.78)
  partition(-5.68,-6.5,1.78,[],sage);partition(-1.05,-6.5,1.78,[],paper,1)
  crosswall(-5.68,-1.05,-6.5);crosswall(-5.68,-1.05,1.78,[],paper,1)
  crosswall(-5.68,-1.05,-2.55,[[-3.558,-2.481]],sage)
  bed(-4.501,-4.883,1.482,'c5b59c');obstacle(-4.6,-6.19,2,.5)
  table(-3.319,-4.433,.48,.464,.711);oilLamp(-3.319,H+.711,-4.433)
  pendant(-3.574,-4.67);sash(-3.944,H+.598,-6.399,1.118,1.277)
  sash(-3.379,H+.49,1.681,1.38,1.265,-1)
  for(let x of [-4.584,-2.16])bed(x,.317,1.269,x< -3?'a8babd':'b89370',1)
  obstacle(-3.5,1.6,4.1,.26)
  runner(-3.417,-.839,1.163,2.726);pendant(-3.41,-.576)
  picture(-4.529,-2.461,1.021,.826)
 }
}
