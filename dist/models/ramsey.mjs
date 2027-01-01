// Interior dressing informed by the photo interviews. Colors, folds, spacing and
// arrangement are illustrative. No people or imagined events are depicted.
import {B,H} from '../layout.mjs'
export function periodRooms(api){
 const {select,box,beam,cyl,face,panel,floor,obstacle,wall,deck,opening,ceiling,table,painting,runner,tex,lit,lamp,glow,random,white,trim,oak,timber,parquet,gold,dark,sash,tree,pine,wine}=api
 const {cos,sin,PI}=Math,sky='97c2d1',pink='e7969b',card='fff3e0',navy='29394f'
 const tones=['d2ad7a','b54748',sky,'f2cf79','406755',pink,card]
 const color=()=>tones[Math.floor(random()*tones.length)]
 // Soft, rounded fabric with a creased top and draped edges.
 function cloth(x,y,z,w,h,d,m,loose=.1,n=7){
  const q=(i,j)=>{
   let u=2*i/n-1,v=2*j/n-1,s=sin(u*5+v*6.3+x)+.46*sin(12*v-u*2)+.52*cos(9*u-3*v)
   let R=Math.max(Math.abs(u),Math.abs(v))
   return [x+(u*(1-.136*v**6)+loose*.126*s)*w*.5,y+h*(1-.81*R**6+s*loose),z+(v*(1-.126*u**6)+loose*.13*s)*d*.5]
  }
  const edge=(p,q)=>face([p,q,[q[0],y-.008,q[2]],[p[0],y-.008,p[2]]],m)
  for(let j=0;j<n;j++){
   for(let i=0;i<n;i++)face([q(i,j+1),q(i+1,j+1),q(i+1,j),q(i,j)],m)
   edge(q(0,j),q(0,j+1));edge(q(n,j+1),q(n,j));edge(q(j+1,0),q(j,0));edge(q(j,n),q(j+1,n))
  }
 }
 function paper(x,y,z,w,d,angle,m=card){
  const p=(u,v)=>[x+.5*(u*w*cos(angle)-v*d*sin(angle)),y,z+.5*(u*w*sin(angle)+v*d*cos(angle))]
  face([p(-1,1),p(1,1),p(1,-1),p(-1,-1)],m)
 }
 function post(x,y,z,n){
  for(let i=0;i<n;i++)paper(x+random()*.13-.064,y+i*.0051,z+random()*.112-.051,.28,.195,random()*.58-.285,i%4?card:wine)
 }
 function bags(x,y,z,w,m){
  box(x,y,z,w,w*1.23,w*.477,m)
  box(x,y+w*1.228,z,w*.934,.003,w*.411,'654239')
  for(let k of [-1,1]){
   let loop=t=>[x+w*.292*cos(t),y+w*(1.219+.409*sin(t)),z+k*w*.205]
   for(let j=0;j<5;j++)beam(loop(j*PI/5),loop((j+1)*PI/5),.009,gold,4,.009,false)
   face([[x-w*.253,y+w,z],[x+w*.081,y+w,z],[x+w*k*.582,y+w*1.45,z+w*.089],[x+w*k*.117,y+w*1.735,z-w*.151]],k<0?white:'f0e4cd')
  }
 }
 function volumes(x,y,z,n){
  for(let j=0;j<n;j++){
   const u=x+sin(j*3.81)*.049,v=z+cos(j*2.27)*.069,t=y+j*.051
   box(u,t,v,.308,.049,.226,color())
   box(u+.009,t+.009,v+.007,.304,.031,.224,card)
  }
 }
 select(0,0,0,H)
 // Mail just inside the door, bags, cards and Christmas leftovers.
 box(.71,.034,-.496,.405,.305,.462,tex(4,'efdab2',.714))
 for(let i=0;i<6;i++)box(.71,.06+i*.052,-.496,.426,.016,.476,timber)
 for(let i=0;i<9;i++)box(.661+.126*sin(i*.812),.302,-.627+.033*i,.201,.051+.088*random(),.024,i%3?card:sky)
 obstacle(.712,-.496,.438,.486)
 bags(-1.226,.01,-2.311,.261,wine)
 paper(-2.599,.023,-1.261,.442,.334,.417,tex(7,'cf4442',.69))
 paper(-2.473,.032,-1.598,.493,.271,-.781,'e0ac6b')
 bags(-2.887,.013,-1.346,.28,'265c43')
 volumes(-3.721,.45,-4.746,3);post(-3.31,.452,-4.641,4)
 cloth(-4.371,.577,-5.791,.842,.123,.516,'a9c6ca',.28)
 cloth(-4.327,.664,-5.838,.533,.094,.414,'ba3433',.31)
 // Small gingerbread house, card box and nutcracker on the breakfast table.
 box(-5.022,.774,-9.424,.48,.031,.398,white)
 box(-5.022,.805,-9.424,.319,.236,.276,'b36732')
 for(let k of [-1,1]){
  let a=-5.022+k*.19
  face([[a,1.013,-9.591],[a,1.013,-9.253],[-5.022,1.186,-9.253],[-5.022,1.186,-9.591]],'da9754')
  for(let z of [-9.59,-9.253])beam([a,1.013,z],[-5.022,1.186,z],.014,white,5,.014,false)
  beam([a,1.013,-9.59],[a,1.013,-9.253],.014,white,5,.014,false)
  for(let j=0;j<5;j++)box(a,1.026,-9.572+.071*j,.032,.024,.025,j%2?pine:wine)
 }
 box(-4.858,.834,-9.435,.014,.132,.083,'672b20')
 box(-4.645,.774,-9.018,.343,.129,.257,pine)
 box(-4.645,.901,-9.018,.313,.008,.226,card)
 for(let j=0;j<10;j++)box(-4.645,.908,-9.113+.02*j,.273,.054+random()*.073,.011,j%4===0?wine:card)
 cyl(-4.513,.776,-9.599,.068,.131,'a5afa0');cyl(-4.513,.906,-9.599,.07,.027,gold)
 for(let [p,r,h,c] of [[0,.061,.025,dark],[.024,.033,.095,'234767'],[.117,.054,.106,wine],[.222,.046,.073,'edbd92'],[.292,.049,.093,dark],[.302,.05,.017,gold]])cyl(-5.275,.774+p,-8.94,r,h,c,8)
 beam([-4.18,.952,-9.441],[-4.108,.836,-9.413],.003,white,4,.003,false)
 box(-4.112,.805,-9.411,.016,.041,.027,'cea35a')
 // Flashlight, counter clutter, notes and fridge magnets.
 beam([-.844,.974,-9.787],[-.511,.974,-9.977],.049,'29282a',10)
 beam([-.511,.974,-9.977],[-.404,.974,-10.035],.044,'28262a',10,.077)
 beam([-.403,.974,-10.035],[-.398,.974,-10.039],.06,'9ca5a4',10)
 post(-1.133,.978,-9.737,6)
 for(let j=0;j<6;j++){
  let z=-7.527+random()*.614,y=.872+random()*.968
  box(.661-j*.004,y,z,.008,.211,.158,card)
  box(.639-j*.004,y+.172,z,.014,.045,.054,color())
 }
 // Five along the back wall and two across the way, clear of the hall door.
 for(let j=0;j<7;j++){
  const across=j>4,x=across?1.196:-1.331+j*.19,z=across?-11.872+j*.197:-11.452
  if(j%2)cyl(x,.932,z,.07,.156+random()*.104,color(),9)
  else box(x,.93,z,across?.129:.185,.29+random()*.092,across?.185:.129,color())
 }
 // Patsy Ramsey described a small desk by the kitchen door with papers, jars of
 // pens and a fixed phone. Its exact place and the style of the phone are estimates.
 box(-.187,.705,-11.594,.487,.036,.532,'f4ead4')
 box(.038,.003,-11.604,.034,.702,.488,'e3d6bf')
 box(-.205,.603,-11.35,.436,.099,.028,trim);box(-.205,.641,-11.332,.072,.016,.018,dark)
 obstacle(-.2,-11.525,.562,.709)
 paper(-.271,.743,-11.512,.216,.279,.21);paper(-.164,.745,-11.566,.216,.279,-.37,white)
 paper(-.262,.747,-11.604,.14,.216,-.08,'e9dcc0')
 box(-.039,.741,-11.507,.128,.021,.19,'f0dc8a')
 for(const [x,z,c,pens] of [[-.366,-11.748,'7f97a3',['27232b','2f4d86','9c2f2b','d9b24a']],[-.276,-11.768,'b5664a',['2f4d86','27232b','406755']]]){
  cyl(x,.741,z,.034,.098,c,10)
  pens.forEach((m,i)=>{const a=i*2.3+x*20;beam([x-.014*cos(a),.76,z-.014*sin(a)],[x+.043*cos(a),.894+i*.011,z+.043*sin(a)],.0045,m,5)})
 }
 // The handset hangs on the left, over its coiled cord, beside the keypad.
 const px=-.118,py=1.325,pz=-11.86
 box(px,py,pz+.02,.136,.226,.04,'302e34')
 box(px+.026,py+.036,pz+.043,.062,.094,.006,'d8d0c1')
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(px+.008+j*.018,py+.046+i*.02,pz+.048,.012,.012,.006,'4b4850')
 box(px+.026,py+.158,pz+.043,.062,.034,.006,'e9e2d2')
 box(px-.039,py+.03,pz+.067,.031,.17,.022,'242228')
 for(const h of [.012,.172])box(px-.039,py+h,pz+.056,.045,.046,.044,'242228')
 // The cord hangs straight down, turns and comes back up to the base.
 const coil=i=>{
  const s=i*.0055,drop=.26,r=.033,turn=PI*r,q=Math.max(0,Math.min(PI,(s-drop)/r)),k=i*1.26
  const out=r+.0085*cos(k),rise=s<drop?-s:s<drop+turn?-drop:s-2*drop-turn
  return [px-.006-out*cos(q),py+.014+rise-out*sin(q),pz+.03+.0085*sin(k)]
 }
 for(let i=0;i<112;i++)beam(coil(i),coil(i+1),.0028,'242228',3,.0028,false)
 // Sticky notes and a message beside it.
 for(const [x,y,w,h,c] of [[.03,1.489,.074,.074,'f2df7e'],[.022,1.388,.074,.074,'f4b9a8'],[-.262,1.38,.1,.139,card]])box(x,y,pz+.002,w,h,.004,c)
 bags(2.824,.011,-13.876,.327,pine);bags(3.212,.011,-13.769,.323,wine);bags(2.462,.011,-13.912,.223,white)
 post(-1.873,.822,-17.432,8);volumes(-.84,.824,-17.373,3);post(-1.216,.819,-16.948,4)
 // Three four-light sashes. A dark irregular opening in one pane with exposed
 // glass edges. The exact break profile and suitcase position are estimates.
 select(1,1,B,2.426)
 const wx=-4.376,wz=-12.631,wy=B+1.812
 panel(-6.93,B,-12.726,-2.196,B+2.409,-12.726,tex(8,'eee3d3',1.41))
 box(wx,wy-.444,wz-.024,2.639,.905,.089,'292933')
 for(let j=-1;j<=1;j++){
  let u=wx+j*.855
  for(let h of [-1,0,1]){
   box(u+h*.414,wy-.435,wz+.054,h?.067:.031,.886,.065,white)
   box(u,wy+h*.418,wz+.055,.848,h?.057:.032,.072,white)
  }
  for(let a of [-1,1])for(let b of [-1,1]){
   let m=u+a*.205,n=wy+b*.21
   panel(m-.183,n-.189,wz+.045,m+.183,n+.189,wz+.045,lit(a===j?'555e69':'64717b'))
   for(let s of [-1,1])beam([m-.164,n+s*.081,wz+.055],[m+.15,n+s*.081+.021,wz+.055],.004,lit('828b8f'),4,.004,false)
  }
  box(u+.351,wy-.11,wz+.104,.021,.119,.052,gold)
 }
 box(wx,wy-.497,wz,2.789,.066,.268,white);obstacle(wx,-12.69,2.79,.14)
 let center=[wx-.207,wy+.198,wz+.067]
 const ragged=[.084,.052,.071,.061,.101,.072,.065,.076,.049,.074,.071,.066,.072,.054,.092,.057,.081,.067]
 const shard=i=>[center[0]+cos(i*PI/9)*ragged[i%18],center[1]+sin(i*PI/9)*ragged[i%18],center[2]]
 for(let j=0;j<18;j++){
  const v=shard(j)
  face([center,v,shard(j+1),center],lit('0b1116'))
  beam(v,shard(j+1),j%3?.004:.007,lit(j%2?'a4bbce':'e0e9ed'),4,.004,false)
  if([0,4,10,13,16].includes(j)){
   let a=[v[0]+.066*cos(j*.349+.155),v[1]+.065*sin(j*.349+.155),v[2]]
   beam(v,a,.0036,lit('d0dfe7'),4,.001,false)
  }
 }
 const sx=-4.201,sz=-12.179
 box(sx,B+.021,sz,.276,.564,.786,navy)
 box(sx,B+.045,sz,.308,.515,.734,'263244')
 box(sx,B+.031,sz,.016,.558,.794,'817867')
 for(let s of [-1,1]){
  box(sx,B+.517,sz+s*.278,.057,.079,.082,'bdaa75')
  box(sx,B+.567,sz+s*.088,.029,.095,.024,dark)
 }
 box(sx,B+.635,sz,.034,.031,.191,dark);obstacle(sx,sz,.322,.796)
 // Light wire baskets and an open storage shelf frame the window.
 for(let [x,z,w,d,wire] of [[-5.927,-11.415,.664,1.484,true],[-2.793,-11.365,.655,1.514,false]]){
  for(let i of [-1,1])for(let k of [-1,1])box(x+i*w/2,B,z+k*d/2,.032,2.12,.035,white)
  for(let i=0;i<5;i++){
   let y=B+.123+i*.467
   box(x,y,z,w,.039,d,white)
   if(wire){
    for(let t=0;t<4;t++)box(x,y+.063+t*.068,z,w+.011,.011,d+.013,white)
    for(let j=0;j<11;j++)box(x+w/2,y,z-d/2+.142*j,.018,.32,.012,white)
   }
   for(let j=0;j<7;j++){
    let t=z-.66+.218*j,u=x+(wire?.11:-.102)
    if(!wire&&j%2){
     cyl(u,y+.041,t,.07,.199,color(),7,.064)
     cyl(u,y+.238,t,.035,.076,white,6)
    }else box(u,y+.04,t,.322,.115+random()*.224,.187,color())
   }
  }
  obstacle(x,z,w,d)
 }
 lamp(-4.327,B+1.951,-11.951,.672,'d9eefb',2.08)
 for(let j=0;j<7;j++){
  let x=.174+j*.172
  beam([x,B+.026,-8.473],[x+.265,B+1.161+j*.054,-9.226],.047,color(),8)
 }
 box(.794,B,-8.485,1.221,.421,.403,'b89469');obstacle(.794,-8.485,1.221,.403)
 for(let i=0;i<3;i++)cloth(-.362,B+1.117+i*.098,-9.685,.753,.16,.443,color(),.295,4)
 bags(-.716,B,-9.008,.327,pine);bags(-.429,B,-8.912,.231,wine)
 // Main stairs and playroom. The stair void stays open below the guard rail.
 select(3,3,H,2.67)
 const linen=tex(8,'eed8bf',1.15),rug=tex(8,'e8d7c1',.878),peach=tex(8,'ed9e7b',.456),blush=tex(7,'fbe6d4',1.58)
 deck(-1.04,-6.98,.55,-2.03,rug,0);deck(.55,-6.98,2.02,-5.47,rug,0)
 deck(-1.04,-6.98,2.02,-2.03,null)
 wall(-1.04,-6.98,-1.04,-2.03,linen);wall(-1.04,-2.03,2.02,-2.03,linen)
 wall(2.02,-6.98,2.02,-2.03,linen)
 obstacle(1.28,-3.75,1.47,3.44)
 for(let j=0;j<17;j++)box(.541,H,-2.071-j*.209,.048,.969,.048,white)
 box(.541,H+.939,-3.739,.075,.087,3.498,timber)
 box(.544,H,-5.47,.114,1.096,.126,white)
 painting(-.966,H+1.525,-4.06,1.387,1.021,2)
 painting(1.943,H+1.36,-4.287,1.031,.926,-2)
 ceiling(.155,-5.634,H+2.251,.225,1.537)
 lamp(1.314,2.898,-3.863,1.236,'ffda9f',3.6)
 deck(-2.16,-11.92,2.02,-6.98,rug)
 wall(-2.16,-6.98,-1.04,-6.98,linen)
 wall(2.02,-11.92,2.02,-6.98,linen)
 wall(-2.16,-11.92,-2.16,-6.98,linen)
 wall(-2.16,-11.92,-.944,-11.92,linen);opening(-.944,.477,-11.92,0,2.26,linen)
 wall(.477,-11.92,2.02,-11.92,linen)
 runner(-.071,-9.36,2.817,3.478)
 sash(-2.08,H+.798,-9.138,2.401,1.443,6,4,1,true)
 box(1.635,H,-9.571,.462,1.371,3.745,white);obstacle(1.635,-9.571,.541,3.745)
 for(let j=0;j<4;j++){
  box(1.401,H+.156+.382*j,-9.571,.125,.062,3.736,oak)
  for(let k=0;k<22;k++)if(k%7!==3)box(1.427,H+.222+j*.382,-11.29+.163*k,.174,.111+.168*random(),.137,color())
 }
 table(-1.468,-9.561,.847,1.496,.531,white);obstacle(-1.468,-9.561,.847,1.496)
 volumes(-1.497,H+.537,-9.811,4);post(-1.426,H+.539,-9.223,4)
 for(let i=0;i<13;i++)box(-.821+.251*random(),H+.026,-8.777+random()*.906,.084,.082+i*.002,.084,color())
 ceiling(-.108,-9.29,H+2.301,.244,1.612);lamp(-1.753,H+1.453,-8.93,.829,'e4f2ff',4.26)
 // Upper hall, laundry nook above the spiral and an open bedroom door.
 deck(-3.91,-14.2,.58,-11.92,parquet)
 deck(.58,-17.1,3.68,-11.92,parquet)
 floor(3.68,-14.2,6,-11.92,H+2.67,white,false)
 floor(3.68,-14.2,3.901,-11.92,H+.004,parquet)
 wall(-3.91,-14.2,-3.91,-11.92,linen);wall(-3.91,-11.92,-2.16,-11.92,linen)
 wall(2.02,-11.92,6,-11.92,linen)
 wall(6,-14.2,6,-11.92,linen);wall(3.68,-14.2,6,-14.2,linen)
 wall(3.68,-17.1,3.68,-14.2,linen)
 wall(.58,-17.1,3.68,-17.1,linen)
 cyl(4.822,H,-13.053,.077,1.016,white)
 for(let i=0;i<17;i++){
  const a=3.696+i*.314
  box(4.822+.998*cos(a),H,-13.053+.998*sin(a),.039,.949,.039,white)
  beam([4.822+.998*cos(a),H+.938,-13.053+.998*sin(a)],[4.822+.998*cos(a+.317),H+.938,-13.053+.998*sin(a+.317)],.041,oak,6)
 }
 for(let x of [2.097,3.004]){
  box(x,H,-16.515,.888,.985,.851,'e4dfcd')
  box(x,H+.99,-16.863,.88,.27,.158,white)
  for(let s of [-1,0,1])box(x+s*.252,H+1.063,-16.772,.064,.092,.046,dark)
  box(x,H+.982,-16.463,.724,.026,.583,trim)
 }
 obstacle(2.55,-16.505,1.814,.983)
 for(let i=0;i<5;i++)cloth(2.065,H+1.012+i*.067,-16.421,.648,.112,.472,color(),.184,4)
 for(let i=0;i<3;i++)cyl(2.918+i*.194,H+1.016,-16.315,.089,.257,color(),7,.079)
 box(3.212,H,-15.614,.693,.922,.928,white);obstacle(3.212,-15.614,.721,.966)
 box(3.202,H+.919,-15.615,.588,.041,.752,'83837c')
 beam([3.426,H+.939,-15.619],[3.426,H+1.221,-15.619],.021,white,7)
 beam([3.426,H+1.219,-15.619],[3.141,H+1.219,-15.619],.026,white,7)
 ceiling(2.055,-14.89,H+2.306,.199,1.357);ceiling(-1.106,-12.977,H+2.315,.202,1.076)
 lamp(4.816,H+1.635,-13.053,1.214,'ffdda6',3.65)
 lamp(4.717,H+.082,-13.035,1.143,'ffdfb8',3.59)
 painting(-1.607,H+1.332,-14.124,1.261,.829)
 runner(-.186,-13.17,3.548,1.121,H+.018)
 // Bedroom. Twin beds, peach bedding, white trunk, balcony and green drapes.
 deck(-3.91,-18.82,.58,-14.2,rug)
 wall(-3.91,-18.82,-3.91,-14.2,blush);wall(-3.91,-18.82,.58,-18.82,blush)
 wall(.58,-18.82,.58,-16.842,blush);opening(-16.842,-15.581,.58,1,2.274,blush)
 wall(.58,-15.581,.58,-14.2,blush);wall(-3.91,-14.2,.58,-14.2,blush)
 frameDoor()
 function frameDoor(){
  api.frame(-3.823,H,-16.978,1.282,2.279,1,white)
  sash(-3.807,H+.241,-16.978,1.182,1.937,4,5,1,true)
  beam([-3.587,H+2.378,-18.111],[-3.587,H+2.378,-15.854],.025,gold);obstacle(-3.68,-16.14,.4,3.88)
  for(let s of [-1,1])for(let i=0;i<6;i++){
    let t=-16.978+s*(.538+i*.093)
    box(-3.614+(i%2)*.081,H+.052,t,.116,2.304,.118,tex(8,i%2?'406858':'628161',.756))
  }
  lamp(-3.326,H+1.611,-16.899,.957,'e3efff',3.738)
 }
 for(let [x,open] of [[-2.678,false],[-.716,true]]){
  const z=-15.414
  obstacle(x,z,1.145,2.146)
  box(x,H+.275,z,1.018,.232,2.098,white)
  cloth(x,H+.492,z,1.117,.175,2.142,'fff5e9',.052)
  for(let s of [-1,1]){
   let Z=z+s*1.027
   for(let k of [-1,1]){
    const v=x+k*.534,t=s<0?.842:1.259
    cyl(v,H,Z,.042,t,white,8)
    cyl(v,H+t,Z,.063,.073,white,8,.031)
   }
   box(x,H+.451,Z,1.086,s<0?.139:.474,.064,white)
   if(s>0){
    const p=a=>[x+.54*cos(a),H+.914+.257*sin(a),Z]
    for(let i=0;i<12;i++){
     beam(p(i*PI/12),p((i+1)*PI/12),.034,white,6)
     let q=p(i*PI/12)
     box(q[0],H+.91,Z,.026,.018+q[1]-H-.91,.027,white)
    }
   }
  }
  cloth(x,H+.635,-14.746,.964,.149,.499,'ffebdd',open?.266:.078,8)
  if(open){
   cloth(x-.048,H+.638,-16.053,1.189,.192,.984,peach,.241,15)
   cloth(x+.038,H+.697,-15.734,1.186,.181,.541,'f7bea0',.226,13)
   cloth(x-.328,H+.662,-15.383,.422,.102,.601,white,.341,6)
  }else{
   cloth(x,H+.634,-15.653,1.178,.142,1.791,peach,.051,10)
   cloth(x,H+.74,-15.024,1.166,.091,.283,'f8c4a6',.065)
   cloth(x,H+.731,-14.797,.441,.231,.275,'a1b5a3',.052)
  }
  painting(x,H+1.747,-14.292,.659,.762,-1,tex(27,'fff6ed',0,.96))
 }
 table(-1.706,-14.735,.666,.61,.714,white)
 box(-1.706,H+.214,-14.735,.62,.395,.537,white)
 for(let y of [.282,.491])box(-1.706,H+y,-15.023,.062,.047,.043,gold)
 cyl(-1.734,H+.717,-14.718,.093,.232,'edb5b4',9,.061)
 cyl(-1.734,H+.932,-14.718,.211,.257,lit('ffddbc',1.317),14,.119)
 glow(-1.734,H+.98,-14.753,.553,'ffbe7c',.462)
 lamp(-1.727,H+.941,-14.961,1.109,'ffca90',2.647)
 obstacle(-1.706,-14.735,.672,.618)
 box(-2.569,H+.038,-16.857,1.153,.405,.54,white)
 box(-2.569,H+.452,-16.857,1.191,.069,.575,trim)
 for(let x of [-2.922,-2.216])box(x,H+.317,-17.136,.065,.151,.023,'ac8d65')
 obstacle(-2.569,-16.857,1.193,.566)
 cloth(-2.614,H+.523,-16.91,.952,.089,.512,sky,.186)
 cloth(-2.423,H+.601,-16.789,.55,.116,.462,pink,.27)
 cloth(-2.816,H+.596,-16.863,.406,.13,.414,'bb323c',.276)
 tree(-3.086,H,-18.077,2.248)
 box(-1.42,H,-18.451,1.694,.983,.551,white)
 for(let j=0;j<4;j++){
  box(-1.42,H+.083+j*.219,-18.161,1.605,.189,.058,trim)
  for(let s of [-1,1])box(-1.42+s*.517,H+.162+j*.219,-18.104,.053,.041,.047,gold)
 }
 box(-1.42,H+.984,-18.451,1.767,.067,.612,white)
 obstacle(-1.42,-18.451,1.793,.634)
 volumes(-1.865,H+1.056,-18.408,4)
 for(let i=0;i<4;i++)cyl(-1.299+i*.121,H+1.054,-18.372,.052,.109+random()*.134,color(),8,.041)
 painting(-1.42,H+1.767,-18.74,.983,.962)
 cloth(-1.593,H+.011,-16.324,.429,.125,.339,'e89a9f',.323)
 cloth(-1.366,H+.013,-16.36,.234,.074,.317,white,.281,5)
 volumes(-.146,H+.012,-17.216,2)
 for(let i=0;i<5;i++)box(-1.481+.522*random(),H+.014,-17.171+.638*random(),.083,.081,.084,color())
 ceiling(-1.724,-16.657,H+2.286,.246,1.288)
 lamp(-.174,H+1.876,-16.332,1.014,'ffebdc',3.774)
}
