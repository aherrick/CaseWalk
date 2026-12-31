// Interpretive Fox Hollow Farm. Exterior after the Star photograph, interior
// connections approximate. The deck, bar and rear terrace share one walkable layer.
export function fox(api){
 const {select,box,beam,cyl,face,panel,floor,banner,bush,obstacle,hinged,frame,wall,deck,opening,ceiling,table,painting,runner,tex,lit,lamp,glow,random,white,oak,wood,pavers,timber,gold,roof,plaster}=api
 const {cos,sin,PI}=Math,B=-3.33,H=3.65,walnut=tex(4,'856967',1.62),darkwood=tex(4,'684744',1.49),stone=tex(6,'efdac5',1.12),grass=tex(9,'719a4d',2.3),aqua='427e84',sky=lit('e4f4f4',1.16),pewter='afbfc2'
 function trees(x,y,z,h){
   beam([x,y,z],[x-.38,y+h*.714,z],h*.036,timber,7,h*.017)
   for(let i=0;i<8;i++){
    let a=i*2.39,r=h*(.09+random()*.142),t=x+cos(a)*r,u=z+sin(a)*r,v=y+h*(.57+random()*.29)
    beam([x-.22,y+h*.43,z],[t,v,u],h*.012,walnut,5,.021,false)
    bush(t,v-h*.14,u,h*.178,h*.311,i%2?6:5,1.22)
   }
 }
 function lead(x,y,z,w,h,inward=false){
  const d=inward?-1:1
  box(x,y-.075,z,w+.177,h+.156,.079,walnut)
  box(x,y,z+.047*d,w,h,.036,inward?sky:tex(12,'adced9',0,.84))
  for(let s=0;s<=6;s++)box(x+w*(s/6-.5),y,z+.077*d,s%2?.021:.046,h,.031,darkwood)
  for(let s=0;s<=4;s++)box(x,y+h*s/4,z+.077*d,w,.027,.03,darkwood)
  box(x,y-.132,z+.058*d,w+.33,.103,.257,stone)
  if(inward){
   for(let a of [-1,0,1]){
    let p=(u,v,d=.102)=>[x+w*(a*.333+u),y+h*v,z-d]
    face([p(0,.92),p(.132,.625),p(0,.357),p(-.132,.625)],lit(a?'568f9c':'c08945',1.21))
    face([p(0,.787,.107),p(.072,.625,.107),p(0,.464,.107),p(-.072,.625,.107)],lit(a?'eeaf56':'497c70',1.14))
   }
   lamp(x,y+.9,z-.46,1.57,'e7ffec',5.06);obstacle(x,z,w+.3,.054)
  }
 }
 // Pale ashlar gable and the timbered return.
 function masonry(x,X,z,y,t){
  box((x+X)/2,y,z,X-x,t,.15,stone)
  for(let j=0;j<t-.03;j+=.218){
   for(let a=x;a<X-.04;){
    let b=Math.min(X,a+.244+random()*.574)
    panel(a+.007,y+j+.01,z+.081,b-.007,y+Math.min(t,j+.213),z+.081,tex(6,['e8dcca','cabba3','efe5d7','dbcbb6','f5e9d7'][Math.floor(random()*5)],1.54))
    a=b
   }
  }
 }
 function peak(x,z,y,w,r,d,material=plaster){
  face([[x-w,y,z],[x+w,y,z],[x,y+r,z],[x,y+r,z]],material)
  for(let k of [-1,1]){
   let a=[x+k*(w+.149),y-.13,z+.19],b=[x,y+r+.078,z+.19]
   face([a,b,[x,y+r+.078,z-d],[a[0],a[1],z-d]],roof)
   beam(a,b,.118,darkwood,4)
   beam([a[0],a[1]-.126,z+.144],[x,b[1]-.126,z+.144],.065,white,4)
  }
 }
 const path=z=>-.036*Math.max(0,z-2)**2
 floor(-40,-12,40,0,-.716,grass);floor(-40,0,40,38,-.716,grass)
 for(let i=0;i<35;i++){
  let z=1.83+.57*i,t=z+.57
  const p=[[path(t)-1.49,-.678,t],[path(t)+1.49,-.678,t],[path(z)+1.49,-.678,z],[path(z)-1.49,-.678,z]]
  face(p,pavers,p.map(([x,,v])=>[x*.48,v*.48]))
 }
 for(let i=0;i<5;i++)box(0,-.691,1.968-.31*i,4.71-i*.187,.138*(i+1),.688,stone)
 box(0,-.684,.277,4.238,.68,1.024,pavers)
 for(let k of [-1,1]){
  box(k*1.26,0,.047,1.334,2.934,.063,plaster)
  box(k*1.79,0,.478,.138,2.969,.761,stone);obstacle(k*1.9,.55,.2,1)
  box(k*1.503,.04,.117,.293,2.897,.162,walnut)
  box(k*1.539,1.975,.278,.166,.312,.145,lit('ffdc99',1.24))
  for(let t of [1.948,2.288])box(k*1.539,t,.278,.204,.063,.185,darkwood)
  glow(k*1.539,2.116,.391,.598,'ffdd99',.712)
  masonry(k<0?-3.517:2.066,k<0?-1.748:3.53,.795,-.698,3.629)
  box(k*1.926,0,.96,.153,2.9,.166,darkwood)
  box(k*1.84,0,1.25,.544,.168,.526,stone)
  cyl(k*1.84,.161,1.25,.156,.412,'60453a',9,.286)
  bush(k*1.84,.526,1.25,.352,.66,6,1.14)
  for(let j=0;j<9;j++)bush(k*(2.86+j*.763),-.711,1.556+sin(j)*.45,.717,1+random(),6,1.21)
 }
 masonry(-3.52,3.532,.795,2.931,1.999);peak(.006,.869,4.93,3.58,3.733,7.74,stone)
 for(let i=0;i<15;i++)masonry(-3.563+i*.236,3.563-i*.236,.797,4.91+i*.245,.245)
 box(.158,3.634,1.162,1.562,1.856,.773,walnut)
 lead(.158,3.868,1.567,1.368,1.433)
 box(.158,3.558,1.162,1.692,.115,.832,stone)
 peak(.158,1.536,5.504,.907,.908,.831,walnut)
 box(0,2.321,.066,1.227,.704,.089,timber)
 box(0,2.939,.476,3.949,.079,.856,darkwood)
 box(0,2.87,.94,3.93,.157,.202,darkwood)
 for(let k of [-1,1]){
  // The left wing stands clear of the front rooms behind it.
  const x=k*7.213,z=k<0?.23:0
  box(x,-.721,z-.277,7.52,4.12,.247,stone)
  face([[x-3.851,3.308,z+.107],[x+3.851,3.308,z+.107],[x+3.851,6.354,z-3.07],[x-3.851,6.354,z-3.07]],roof)
  box(x,3.183,z+.023,7.813,.241,.288,darkwood)
  for(let i=0;i<3;i++){
   let t=k*(4.587+2.36*i)
   lead(t,.421,z-.072,1.47,1.84)
   if(k<0&&i!==1){
    box(t,3.946,z-.459,1.523,1.408,.478,plaster)
    lead(t,4.02,z-.199,1.257,1.17)
    peak(t,z-.242,5.348,.861,.639,2.55)
   }
  }
 }
 box(6.889,2.437,.02,6.783,.773,.161,plaster)
 for(let j=0;j<=8;j++)box(3.511+j*.848,2.379,.131,.093,.911,.154,walnut)
 box(6.882,2.352,.131,6.826,.131,.161,walnut)
 for(let [x,t] of [[-3.46,7.012],[7.84,7.63]]){
  box(x,H+.02,-2.317,.854,t-H-.02,.981,stone)
  box(x,t,-2.317,1.035,.178,1.141,stone)
 }
 for(let i=0;i<31;i++){
   let k=i%2?1:-1
   const x=8.3+random()*9,z=-7+random()*23
   banner(k*(z<0?x+3.5:x),6.1,z,12,16,1,k*1.19,'c5ed95',1.26)
 }
 for(let [x,z,h] of [[-8.18,3.51,7.1],[8.14,4.18,8.71],[-8.95,9.836,10.7],[4.91,10.616,11.625],[.3,16.213,9.48]])trees(x,-.69,z,h)
 frame(0,0,.124,1.15,2.302,0,darkwood);hinged(0,0,.011,1.151,2.281,'Front door',-1,1,true)
 for(let k of [-1,1]){
  lead(k*1.013,.311,.114,.445,1.868)
  box(k*.722,.213,.094,.112,2.114,.128,darkwood)
 }
 lamp(-2.35,4.89,5.214,1.925,'fff3d6',12.7);lamp(3.88,3.82,6.101,1.55,'fff5e8',10)
 lamp(.421,2.038,.885,1.19,'ffdca2',3.1)
 // Main level
 select(0,0,0,H)
 const cream=tex(8,'f5e7cf',1.6)
 deck(-2.25,-8.77,1.18,0);deck(1.18,-2.64,2.66,0);deck(1.18,-8.77,2.66,-6.95);deck(1.18,-6.95,2.66,-2.64,null)
 deck(-7.52,-6.09,-2.25,0);deck(-7.52,-12.25,-2.25,-6.09,tex(5,'e3d6c6',2.33))
 wall(-7.52,-12.25,-7.52,0,walnut)
 wall(-7.52,0,-.579,0,cream,.12,1);opening(-.579,.579,0,0,2.31)
 wall(.579,0,2.66,0,cream,.12,1);wall(2.66,-8.77,2.66,0,cream)
 wall(-2.25,-8.77,2.66,-8.77,cream)
 wall(-7.52,-12.25,-2.25,-12.25);wall(-2.25,-12.25,-2.25,-8.514)
 opening(-8.514,-7.124,-2.25,1)
 wall(-2.25,-7.124,-2.25,-3.29,walnut)
 opening(-3.29,-1.52,-2.25,1,2.695,walnut);wall(-2.25,-1.52,-2.25,0,walnut)
 wall(-7.52,-6.09,-4.397,-6.09,walnut);opening(-4.397,-3.055,-6.09,0,2.395,walnut);wall(-3.055,-6.09,-2.25,-6.09,walnut)
 runner(-.38,-4.21,2.106,6.142)
 for(let z of [-2.21,-6.76])ceiling(-.509,z,2.786,.31,1.916)
 for(let z of [-1.324,-4.233,-7.143])box(.206,3.324,z,4.852,.324,.239,darkwood)
 painting(-2.163,1.63,-4.62,1.486,1.197,2)
 painting(-.327,1.788,-8.684,1.722,1.22)
 // Library with leaded glass and built-in bookcases.
 lead(-5.144,.613,-.095,2.626,2.049,true)
 runner(-4.993,-3.238,3.85,4.086)
 for(let i=0;i<4;i++){
  let z=-.821-1.444*i
  box(-7.176,0,z,.426,2.965,1.44,walnut)
  for(let h=0;h<7;h++){
   let y=.163+h*.386
   box(-7.053,y,z,.516,.047,1.446,timber)
   for(let j=0;j<12;j++){
    let t=z-.632+j*.114
    if(j>9&&h%3===0)continue
    box(-6.919,y+.049,t,.222,.194+random()*.14,.107,['6a3c33','253c3a','947656','493838','564833','33424a'][Math.floor(random()*6)])
    box(-6.804,y+.176,t,.02,.018,.103,gold)
   }
  }
  box(-6.816,.02,z+.716,.16,2.986,.089,walnut)
  box(-7.021,2.92,z,.769,.161,1.508,darkwood)
 }
 obstacle(-7.11,-3,.81,6)
 table(-5.16,-3.324,1.826,.912,.804,timber);obstacle(-5.16,-3.324,1.826,.912)
 box(-5.18,.807,-3.318,.716,.032,.452,'33463d');box(-5.199,.842,-3.302,.456,.012,.328,white)
 cyl(-5.87,.81,-3.579,.119,.046,gold);cyl(-5.87,.854,-3.579,.018,.39,gold)
 beam([-6.04,1.228,-3.579],[-5.7,1.228,-3.579],.097,'195940',9)
 lamp(-5.858,1.122,-3.377,.854,'ffcb76',2.41);ceiling(-4.983,-3.269,2.83,.332,1.944)
 painting(-5.885,1.617,-6.005,1.614,1.152)
 for(let s of [-1,1]){box(-5.61+s*.497,.187,-5.193,.899,.385,.779,'6a3624');box(-5.61+s*.497,.416,-5.574,.907,.626,.231,'713925')}
 obstacle(-5.61,-5.344,1.952,.88)
 // Kitchen, simplified oak cabinets and an island.
 for(let j=0;j<8;j++){
  let x=-7.109+j*.593
  for(let y of [0,1.54]){
   if(y&&j>1&&j<6)continue
   box(x,y,-11.827,.586,.953,.667,timber)
   box(x,y+.067,-11.48,.504,.815,.046,oak)
   box(x+.172,y+.49,-11.433,.024,.131,.021,gold)
  }
 }
 box(-5.052,.959,-11.829,4.805,.077,.786,stone);obstacle(-5.052,-11.829,4.805,.786)
 lead(-5.017,1.27,-12.115,2.084,1.342)
 box(-5.018,0,-9.133,2.34,.937,1.048,timber)
 box(-5.018,.937,-9.133,2.476,.077,1.175,stone);obstacle(-5.018,-9.133,2.476,1.175)
 cyl(-5.477,1.021,-9.126,.097,.156,aqua,14,.178)
 for(let i=0;i<7;i++)cyl(-5.477+sin(i)*.105,1.157,-9.126+cos(i)*.105,.055,.084,i%2?'bf3324':'e39323',8,.03)
 for(let i of [-1,1])ceiling(-5+i*.866,-9.135,2.264,.207,1.641)
 // Open stair to lower landing.
 const x=1.92,D=4.31/18
 for(let j=0;j<18;j++){
  let y=B*(j+1)/18,z=-6.95+(j+.5)*D
  box(x,y-.091,z,1.489,.276,D+.01,wood)
  box(x,y-.032,z-.017,1.51,.044,D+.013,oak)
  box(x,y-.02,z-.016,.934,.039,D+.028,tex(8,'527673',1.2))
  box(1.194,y,z,.051,.926,.052,walnut)
  box(1.194,0,z,.041,.994,.048,walnut)
 }
 beam([1.184,.861,-6.916],[1.184,B+.891,-2.639],.054,walnut,7)
 beam([1.184,.982,-6.949],[1.184,.982,-2.639],.068,timber,8)
 box(x,.004,-2.636,1.5,.994,.103,walnut)
 obstacle(x,-4.795,1.48,4.31)
 lamp(1.82,.844,-4.11,1.114,'fff4cf',4.16)
 select(1,1,B,3.22)
 const ivory=tex(8,'f4ede1',1.68),tiled=tex(5,'e4e7dc',2.369)
 deck(-2.25,-6.95,1.18,-1.26,tiled);deck(1.18,-2.64,2.66,-1.26,tiled)
 deck(-9.35,-16.28,6,-6.95,tiled)
 wall(-2.25,-6.95,-2.25,-1.26,ivory);wall(2.66,-6.95,2.66,-1.26,ivory);wall(-2.25,-1.26,2.66,-1.26)
 wall(-9.35,-6.95,-.91,-6.95,ivory);wall(.91,-6.95,6,-6.95,ivory)
 opening(-.91,.91,-6.95,0,2.54)
 box(x,B,-6.95,1.48,3.28,.123,white);box(2.66,-.12,-4.795,.13,.12,4.31,white)
 box(1.18,B,-4.85,.108,3.25,4.33,cream);obstacle(x,-4.795,1.48,4.31)
 wall(-9.35,-16.28,-9.35,-6.95,ivory);wall(6,-16.28,6,-6.95,ivory)
 painting(-2.156,B+1.52,-3.441,1.783,.926,2)
 ceiling(-.49,-3.466,-.51,.192,1.693);ceiling(-.422,-6.013,-.54,.166,1.264)
 // Pool deck, coffered ceiling, blue tiled wainscot and ladder.
 for(let i of [-9.211,5.871]){
   box(i,B,-11.63,.083,1.038,9.221,aqua);box(i,B+1.02,-11.63,.111,.073,9.243,white)
 }
 for(let [u,v] of [[-9.35,-1],[1,6]]){
  box((u+v)/2,B,-7.066,v-u,.983,.095,aqua);box((u+v)/2,B+.968,-7.066,v-u,.069,.144,white)
 }
 floor(-9.344,-16.288,5.982,-6.968,-.134,tex(3,'fffcea',2.153),false)
 for(let i=0;i<9;i++){
  let u=-9.024+1.807*i
  box(u,-.318,-11.622,.164,.192,9.308,'eee4d2')
  for(let z of [-8.41,-13.514]){
    cyl(u,-.336,z,.139,.035,lit('fff6dd',1.424),10)
    lamp(u,-.421,z,1.536,'fff3d8',4.564)
  }
 }
 const px=-2.751,pz=-11.666
 floor(px-5.316,pz-2.56,px+5.316,pz+2.56,B+.021,tex(13,'8aded9',1,1))
 obstacle(px,pz,10.856,5.373)
 for(let s of [-1,1]){
  box(px,B+.012,pz+2.629*s,10.948,.136,.197,white)
  box(px+5.398*s,B+.012,pz,.218,.136,5.23,white)
  box(px,B+.022,pz+2.51*s,10.599,.054,.059,'1f6393')
  for(let j=0;j<37;j++)box(px-5.32+j*.295,B+.146,pz+s*2.631,.013,.006,.191,'8d8b7a')
  for(let i of [-1,1])cyl(px+5.512*s,B+.008,pz+2.68*i,.075,.01,'666f78')
 }
 lamp(px,B+.359,pz,1.626,'6adaff',6.61)
 for(let i of [0,.517]){
  let u=-5.874+i
  beam([u,B+.012,-8.563],[u,B+.711,-8.563],.031,pewter)
  beam([u,B+.032,-9.488],[u,B+.711,-9.488],.031,pewter)
  const handle=t=>[u,B+.702+.188*sin(t),-9.025+.462*cos(t)]
  for(let j=0;j<9;j++)beam(handle(PI*j/9),handle(PI*(j+1)/9),.031,pewter,6,.031,false)
 }
 obstacle(-5.64,-8.776,.612,.59)
 for(let i=0;i<24;i++){
  let a=i*PI/12,p=t=>[-7.838+.42*cos(t),B+.127,-8.01+.42*sin(t)]
  beam(p(a),p(a+PI/12),.095,i%6<3?'ea7441':white,7,.095,false)
 }
 // Poolside bar.
 box(4.972,B,-11.745,.659,1.061,4.131,walnut)
 box(4.972,B+1.061,-11.745,.94,.089,4.279,oak)
 obstacle(5.26,-11.7,1.5,4.4)
 for(let i=0;i<7;i++)box(4.632,B+.09,-13.436+i*.56,.051,.913,.461,timber)
 for(let z of [-13.28,-12.41,-10.611,-9.95]){
  cyl(4.106,B,z,.259,.056,'666053');cyl(4.106,B+.05,z,.043,.691,gold)
  cyl(4.106,B+.73,z,.249,.137,'773d2a',13);obstacle(4.106,z,.409,.409)
 }
 for(let j=0;j<3;j++){
  let y=B+1.064+j*.512
  box(5.713,y,-11.695,.428,.067,4.129,timber)
  for(let i=0;i<20;i++){
   let t=-13.55+i*.191
   if(t< -11.81&&t> -12.877||i%7===0)continue
   let c=['43564c','904e26','d2b98b','844737'][i%4],h=.176+.151*random()
   cyl(5.661,y+.069,t,.069,h,c,7,.059)
   cyl(5.661,y+h+.064,t,.033,.094,c,6,.019)
   box(5.596,y+.133,t,.018,.096,.086,white)
  }
 }
 // One plain store display form, as recalled by a visitor.
 const bone='e3d4bf',mx=5.492,mz=-12.369
 cyl(mx,B+.563,mz,.112,.483,bone,9,.163)
 cyl(mx,B+1.03,mz,.145,.424,bone,9,.21)
 beam([mx,B+1.417,mz-.171],[mx,B+1.417,mz+.171],.109,bone,9)
 cyl(mx,B+1.463,mz,.077,.14,bone,8,.055)
 cyl(mx,B+1.553,mz,.067,.149,bone,12,.118)
 cyl(mx,B+1.702,mz,.117,.111,bone,12,.061)
 for(let q of [-1,1]){
   beam([mx,B+1.412,mz+q*.209],[mx-.103,B+1.141,mz+q*.295],.076,bone,7,.053)
   beam([mx-.103,B+1.141,mz+q*.295],[mx-.434,B+1.203,mz+q*.219],.056,bone,7,.047)
   beam([mx,B+.727,mz+q*.077],[mx,B+.091,mz+q*.136],.077,bone,7,.045)
 }
 lamp(4.951,B+2.248,-11.434,1.218,'ffdda0',3.23)
 // Walkout glazing. The patio overlooks the tree line.
 for(let [u,v] of [[-9.35,-1.544],[.056,6]]){
  obstacle((u+v)/2,-16.28,v-u,.179)
  api.walls.push([u,-16.28,v,-16.28,1])
  const n=Math.ceil((v-u)/1.548)
  for(let j=0;j<=n;j++){
   let k=u+(v-u)*j/n
   box(k,B,-16.28,.124,2.936,.146,white)
   lamp(k,B+1.956,-16.074,1.744,'e1f5ff',4.458)
  }
  box((u+v)/2,B,-16.28,v-u,.229,.153,aqua)
  box((u+v)/2,B+2.212,-16.28,v-u,.051,.099,white)
 }
 box(-1.686,B+2.838,-16.28,15.381,.398,.193,white)
 api.portals.push([-1.544,.056,-16.28,0,1])
 frame(-.744,B,-16.28,1.617,2.631)
 floor(-9.427,-19.215,6.063,-16.28,B,pavers)
 floor(-32,-39,26,-16.266,B-.058,tex(9,'779b4c',2.75,.958))
 for(let i=0;i<47;i++){
   const x=-18+random()*36,z=-26.43-random()*8.229
   const offset=random()*.925
   beam([x,B-.138,z],[x+offset,5.438,z],.147+random()*.216,timber,6,.088)
   beam([x+offset*.3,B+2.8,z],[x-1.56,1.49,z+.62],.086,timber,6,.039)
   banner(x,B+3.123,z,5.158,6.206,0,0,'c7d1a3',.91)
   bush(x,B+2.211,z,2.23,4.41,6,1.58)
   bush(x,B-.041,z,.856,1.299,6,1.44)
 }
 for(let k=0;k<25;k++){
   let x=-19+k*1.66,z=-24.273-random()*7
   banner(x,1.02,z-4,10,13,1,0,'9cc379',1.444)
   bush(x,B-.086,z,1.525,1.641,6,1.339)
   if(k%2)trees(x,B,z,6+random()*4.7)
 }
 for(let i=0;i<19;i++){
  if(i<7||i>12)bush(-10+i*.971,B-.029,-19.722,.623,.819,6,1.268)
  for(let u of [-9,7])bush(u,B-.075,-19-i*.618,1.95,3.429,6,1.28)
 }
 for(let i=0;i<340;i++){
  const x=-7+random()*12,z=-20-random()*7.15
  if(Math.abs(x+1)<2.27&&i%5)continue
  const w=.044+random()*.11
  face([[x,B-.036,z],[x+.126,B-.029,z+w],[x+.096,B+.007,z+w*.612],[x-.054,B-.026,z+.017]],lit(i%2?'6a732c':'a58954',.91))
 }
 for(let i of [-8,-4,0,4])lamp(i,B+2.741,-18.7,2.7,'fff6ce',6.1)
 for(let j of [-5.84,2.91]){
  cyl(j,B,-17.673,.095,.74,white);cyl(j,B+.739,-17.673,.658,.065,white,18)
  obstacle(j,-17.673,1.493,1.479)
  for(let q of [-1,1]){
   table(j+q*.999,-17.68,.503,.49,.458,white)
   box(j+q*1.217,B+.461,-17.68,.086,.479,.513,aqua)
   obstacle(j+q*1.017,-17.68,.52,.516)
  }
 }
}
