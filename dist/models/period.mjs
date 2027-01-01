// Single-level tours of the two nineteenth-century landmarks.
export function period(id,api,parts){
 const {box,beam,cyl,frame,face,floor,obstacle,lamp,banner,bush,hinged,tex,lit,random,gold,white,oak,timber,brick,pavers,roof,deck,runner,painting}=api
 const {layer,H,walnut,ivory,paper,sage,trim,crosswall,partition,sash,table,cupboard,picture,pendant,oilLamp,bed,couch,range,gable,siding}=parts
 const city=id==='petersen',iron='27292b',stone=tex(8,'cbbfae',1.5),red=tex(1,'f7d8bd',1.78),pine='274436',yard=city?-1.196:-.678
 const light=lit('ffe8bd',1.22),grass=tex(9,'77a14d',2.24)
 const {PI,sin,cos}=Math
 floor(-39,-39,39,41,yard,city?tex(6,'a6a3a4',2.68):grass)
 if(city){
  floor(-32,.05,32,4.54,yard+.013,pavers)
  floor(-32,13.78,32,18.46,yard+.018,pavers)
  for(let z of [4.43,13.87])box(0,yard,z,53,.097,.205,stone)
 }else{
  const center=z=>-.036*Math.max(0,z-2)**2
  for(let j=0;j<36;j++){
   const z=1.8+.52*j,Z=z+.52
   const p=[[center(Z)-.99,yard+.036,Z],[center(Z)+.99,yard+.036,Z],[center(z)+.99,yard+.036,z],[center(z)-.99,yard+.036,z]]
   face(p,pavers,p.map(([x,,z])=>[x*.6,z*.6]))
  }
 }
 for(let i=0;i<35;i++){
  const a=i*2*PI/35,x=sin(a)*19,z=6+cos(a)*(cos(a)<0?33:19)
  banner(x,4,z,13,11,1,-a,'c8de9c',1.19)
  if(!city)banner(x+sin(a)*.3,4.53,z+cos(a)*.3,12,13,2,-a,'9bb171',1.07)
 }
 for(let [x,z] of (city?[[-6.53,3.67],[5.96,3.7],[2.63,15.44],[-9.54,15.26]]:[[-6.5,1.84],[6,.61],[-9,-4],[7.38,7.42],[-8.1,9.24],[1.44,14.96]])){
  beam([x,yard,z],[x+.18,5.81,z],.241,timber,9,.114)
  for(let i=0;i<11;i++){
   let a=i*2.37,r=1.43+random()*1.43,t=5.84+random()*2.83,u=x+cos(a)*r,v=z+sin(a)*r
   beam([x+.12,t*.43,z],[u,t,v],.114,timber,5,.023)
   bush(u,t-1.21,v,1.58,city?2.345:3.472,i%2?6:5,1.174)
  }
 }
 lamp(-1.67,5.743,7.93,2.475,'fff1de',18.2)
 lamp(-5.3,2.512,4.77,1.862,'ffd6ab',10.6)
 lamp(3.74,2.37,5,1.822,'fff4e9',9.34)
 function stairs(width,count,base,depth,material,top){
  for(let j=0;j<count;j++){
   const z=base+(count-j-.5)*depth,u=(j+1)*(-yard)/count
   box(0,yard,z,width,u,depth+.02,material)
   box(0,yard+u-.033,z+.01,width+.039,.037,depth+.049,top)
  }
 }
 if(city){
  // A narrow brick street frontage, raised entry, shuttered sash windows.
  for(const [mid,w,bottom,height,m] of [[-9.36,7.6,yard,9.36,stone],[5.62,7.64,yard,9.87,tex(1,'dab299',1.86)],[-1.88,7.36,H-.02,6.54,red]]){
   const main=mid===-1.88,T=bottom+height
   box(mid,bottom,-.019,w,height,.293,m)
   for(const [d,t] of [[.114,.199],[.043,.21],[-.246,.092]])box(mid,T+t,.128,w+.163,.12,d+.382,stone)
   for(let i=0;i<13;i++)box(mid-w*.45+w*.9*i/12,T-.457,.263,.161,.563,.32,trim)
   for(let j=0;j<3;j++){
    const x=mid+(j-1)*w*.293
    for(let y of main?[3.799,6.94]:[.056,3.084,6.069]){
     sash(x,y,.192,1.03,main?1.831:1.711,1,true)
     box(x,y+(main?1.948:1.802),.194,1.287,.189,.241,stone)
    }
   }
  }
  for(const x of [-4.05,-1.884]){
   sash(x,.637,.196,1.065,1.795,1,true)
   box(x,2.538,.182,1.392,.2,.253,stone)
   box(x,-.919,.195,1.135,.76,.08,iron)
   for(let j=0;j<5;j++)box(x+(j-2)*.194,-.91,.245,.127,.717,.009,'6a625d')
  }
  for(let [a,b] of [[-5.56,-.594],[.594,1.8]])box((a+b)/2,yard,-.012,b-a,H-yard,.294,red)
  box(0,2.28,.024,1.232,H-2.28,.219,red)
  box(0,2.296,.195,1.113,.312,.102,light)
  for(let k of [-1,1])box(k*.186,2.384,.273,.032,.224,.045,trim)
  box(0,2.651,.231,1.663,.192,.427,stone)
  box(0,2.842,.222,1.785,.094,.558,trim)
  box(0,yard,.46,1.808,-yard,.929,stone)
  stairs(1.771,7,.895,.259,stone,trim)
  for(const x of [-.837,.837]){
   beam([x,.931,.11],[x,.931,.926],.039,iron)
   beam([x,.931,.917],[x,-.135,2.671],.043,iron)
   for(let j=0;j<15;j++)cyl(x,-j*.076,.927+j*.124,.021,.946,iron,6)
   for(const [z,y] of [[.906,0],[2.689,-1.035]]){
    cyl(x,y,z,.056,1.029,iron,8);cyl(x,y+1.021,z,.087,.116,gold,9,.032)
   }
  }
  for(let i=0;i<31;i++)box(-5.564+.151*i,yard,1.114,.027,1.063,.038,iron)
  box(-3.3,yard+.974,1.112,4.631,.049,.061,iron)
 }else{
  siding(-3.24,-.604,.133,yard,3.644);siding(.604,3.24,.133,yard,3.644)
  siding(-.604,.604,.133,2.236,.735)
  for(let x of [-3.23,3.23])box(x,yard,-3.45,.156,3.65,7.04,trim)
  for(let x of [-1.88,1.88])sash(x,.668,.215,1.079,1.528,1,true)
  gable(0,.191,2.955,3.237,1.863,9.3)
  sash(0,3.08,.291,.599,.813,1,true)
  for(let i=0;i<12;i++){
   const a=i*PI/12,b=(i+1)*PI/12
   beam([.407*cos(a),3.834+.389*sin(a),.423],[.407*cos(b),3.834+.389*sin(b),.423],.04,trim,4)
  }
  box(1.918,3.081,-2.68,.543,1.658,.684,brick);box(1.918,4.729,-2.68,.637,.137,.798,brick)
  box(0,yard,1.001,6.62,-yard,2.026,brick)
  box(0,-.065,1.001,6.758,.071,2.134,oak)
  stairs(1.975,4,2.034,.226,walnut,oak)
  face([[-3.508,2.483,2.239],[3.508,2.483,2.239],[3.508,2.974,.066],[-3.508,2.974,.066]],roof)
  box(0,2.368,2.172,7.009,.151,.169,white)
  for(let x of [-3.186,-1.071,1.071,3.186]){
   box(x,.01,1.922,.135,2.415,.147,white)
   for(let h of [0,.247,2.198])box(x,h,1.922,.221,.174,.229,trim)
  }
  for(const k of [-1,1]){
   for(let i=0;i<9;i++)bush(k*(1.54+i*.477),yard,2.446,.604,.721+random()*.387,6,1.026)
   for(let i=0;i<13;i++)box(k*6.3,yard,i-3,.112,1.133,.111,trim)
   for(let y of [.114,-.383])box(k*6.3,y,2.977,.143,.148,12.13,oak)
  }
 }
 frame(0,0,.167,1.149,2.238,0,trim)
 hinged(0,0,.009,1.147,2.226,'Front door',-1,1,true)
 lamp(0,2.115,.88,.966,'ffe1bd',4.711)
 layer(0)
 function chair(x,z,k=1){
  table(x,z,.476,.456,.457)
  for(let s of [-1,1])cyl(x+s*.195,.438,z+k*.189,.028,.618,walnut,7)
  for(let i=-2;i<=2;i++)cyl(x+i*.065,.44,z+k*.189,.014,.468,walnut,6)
  box(x,.883,z+k*.189,.47,.144,.066,timber)
 }
 // A shape laid flat at height t, with its corners in turn from the near left.
 function laid(x,z,turn){
  const C=cos(turn),S=sin(turn),at=([a,d],t)=>[x+a*C-d*S,t,z+a*S+d*C]
  return {
   at:(a,t,d)=>at([a,d],t),
   slab(points,t,h,m){
    const low=points.map(p=>at(p,t)),top=points.map(p=>at(p,t+h))
    face(top,m);points.forEach((p,i)=>{const j=(i+1)%points.length;face([low[i],low[j],top[j],top[i]],m)})
   }
  }
 }
 if(city){
  deck(-5.45,-10.36,1.69,0);deck(-2.87,-14.1,1.69,-10.36)
  crosswall(-5.45,1.69,0,[[-.581,.581]])
  partition(-5.45,-10.36,0);partition(1.69,-14.1,0)
  partition(-.93,-10.36,0,[[-8.36,-7.012],[-3.066,-1.707]])
  crosswall(-5.45,-.93,-5.21,[[-4.064,-2.317]],sage)
  crosswall(-5.45,1.69,-10.36,[[-.746,.58]],sage)
  crosswall(-2.87,1.69,-14.1,[],ivory);partition(-2.87,-14.1,-10.36,[],ivory)
  // Side hall, tall paneled enclosure and hall runner.
  runner(-.103,-5.201,1.191,9.923);pendant(.037,-2.424);pendant(.162,-7.731)
  table(1.236,-2.844,.517,1.36,.784);oilLamp(1.135,.79,-2.929)
  picture(1.596,-2.813,1.048,1.276,-2)
  box(1.183,0,-6.193,.918,H,4.771,walnut);obstacle(1.183,-6.193,.918,4.771)
  for(let i=0;i<7;i++){
   let z=-4.182-i*.658
   box(.696,.17,z,.049,2.891,.55,timber)
   box(.658,.264,z,.045,2.711,.443,walnut)
  }
  for(const x of [-4.05,-1.884])sash(x,.677,-.123,1.049,1.776,-1)
  runner(-3.196,-2.763,3.754,4.071);pendant(-3.139,-2.212)
  couch(-4.884,-2.403,2.197,true);picture(-5.36,-2.404,1.717,1.146,2)
  table(-4.844,-.877,.645,.656,.745);oilLamp(-4.84,.751,-.868)
  table(-3.617,-2.611,.892,.671,.542)
  for(let j=0;j<3;j++)box(-3.462,.544+j*.036,-2.592,.271,.034,.185,j%2?pine:'822d28')
  runner(-3.286,-7.667,3.316,3.875);pendant(-3.472,-7.477)
  table(-3.484,-9.072,1.935,.896,.823);oilLamp(-4.083,.829,-9.22)
  picture(-3.597,-10.256,1.494,1.077)
  chair(-3.394,-8.261)
  for(let i=0;i<4;i++)box(-3.521+i*.087,.824+i*.003,-9.198+i*.07,.227,.005,.312,white)
  cyl(-2.884,.827,-9.183,.051,.093,iron,9,.031)
  beam([-2.886,.86,-9.182],[-2.845,1.075,-9.143],.009,timber,6)
  cupboard(-4.878,-9.926,.734,.499,4)
  picture(-5.354,-7.077,1.231,1.33,2)
  bed(-2.002,-12.683,1.189,'9d5350');runner(-.174,-12.322,1.706,2.834)
  sash(-.269,.882,-13.992,1.118,1.698)
  table(1.107,-13.472,.671,.723,.735);oilLamp(1.108,.742,-13.461)
  picture(-1.951,-14.013,.825,.7);chair(1.219,-11.304)
  picture(-2.79,-12.33,.798,.944,2);pendant(-.503,-12.338)
 }else{
  deck(-3.17,-4.35,3.17,0);deck(-3.17,-11.31,2.18,-4.35)
  crosswall(-3.17,3.17,0,[[-.58,.58]],paper)
  partition(-3.17,-11.31,0,[],paper);partition(3.17,-4.35,0)
  crosswall(-3.17,3.17,-4.35,[[.204,1.597]])
  crosswall(-3.17,2.18,-7.99,[[.078,1.488]],sage)
  partition(2.18,-11.31,-4.35,[],sage);crosswall(-3.17,2.18,-11.31,[],ivory)
  for(const x of [-1.88,1.88])sash(x,.726,-.111,1.049,1.506,-1)
  runner(-.107,-2.377,3.935,2.78);pendant(-.146,-2.269)
  painting(-2.09,1.951,-4.272,1.256,.927);chair(-2.074,-3.661)
  couch(-2.654,-1.752,1.892,true)
  cupboard(2.1,-3.903,1.317,.606,3);oilLamp(2.255,1.139,-3.936)
  picture(3.076,-2.09,1.348,.957,-2)
  // The 1882 account puts a bed in this room. Where it stood is an estimate.
  bed(2.42,-1.65,1.2,'a9a08a')
  {
   const on=.737,wool=c=>tex(8,c,.34),both=(piece,points,...rest)=>{piece.slab(points,...rest);piece.slab([1,0,3,2].map(i=>[-points[i][0],points[i][1]]),...rest)}
   // The coat lies on its back with its collar away from the near side, one sleeve across it.
   const coat=laid(2.87,-1.03,PI/2+.05),dark=wool('3d414b'),light=wool('4e535f')
   coat.slab([[-.29,.7],[.27,.72],[.21,.4],[-.21,.4]],on,.011,dark);coat.slab([[-.21,.4],[.21,.4],[.23,.16],[-.23,.16]],on,.014,dark);coat.slab([[-.23,.16],[.23,.16],[.17,0],[-.17,0]],on,.018,dark)
   // A sleeve is a low arch that narrows from one end to the other.
   const sleeve=(path,h)=>path.slice(1).forEach(([A,D,R],i)=>{
    const [a,d,r]=path[i],u=A-a,v=D-d,l=Math.hypot(u,v),rim=(a,d,r)=>[0,1,2,3,4].map(j=>{const q=j*PI/4,o=r*cos(q)/l;return coat.at(a+o*v,on+h+r*.62*sin(q),d-o*u)})
    const low=rim(a,d,r),high=rim(A,D,R)
    for(let j=0;j<4;j++)face([low[j],low[j+1],high[j+1],high[j]],light)
    for(const e of [low.reverse(),high]){face([e[0],e[1],e[3],e[4]],dark);face([e[1],e[2],e[2],e[3]],dark)}
   })
   sleeve([[-.17,.07,.062],[-.25,.3,.06],[-.285,.55,.05]],.002);sleeve([[.17,.07,.062],[.27,.29,.06]],.002);sleeve([[.26,.3,.06],[-.02,.43,.048]],.014)
   both(coat,[[-.1,.16],[-.008,.32],[-.045,-.01],[-.125,.005]],on+.018,.006,light);coat.slab([[-.115,.03],[.115,.03],[.085,-.045],[-.085,-.045]],on,.034,light)
   coat.slab([[-.004,.71],[.004,.71],[.004,.32],[-.004,.32]],on+.012,.002,'191b20');for(const d of [.36,.5,.6])cyl(...coat.at(.02,on+.011,d),.0085,.006,'191b20',8)
   // The vest shows its lining at the neck.
   const vest=laid(2.76,-1.67,.1),tweed=wool('8a7556')
   vest.slab([[-.15,.2],[.15,.2],[.13,-.24],[-.13,-.24]],on,.007,wool('5c4f40'))
   both(vest,[[-.17,.23],[-.004,.28],[-.004,.0],[-.18,.02]],on+.006,.008,tweed);both(vest,[[-.18,.02],[-.004,.0],[-.075,-.25],[-.135,-.24]],on+.006,.008,tweed)
   for(let i=0;i<5;i++)cyl(...vest.at(-.018,on+.014,.03+i*.05),.0075,.004,'241f1a',7)
   // The belt is laid down double, buckle toward the pillow, with a holster on each run.
   const hide=tex(4,'7b4f33',.5),seam='3d2617',steel='a3a9ad',belt=laid(2.11,-1.63,PI/2+.06)
   const path=[[-.33,.07],[-.1,.045],[.12,.05],[.25,.035],[.305,-.015],[.285,-.075],[.2,-.105],[0,-.1],[-.3,-.125]]
   const side=(i,k)=>{const [a,d]=path[Math.max(0,i-1)],[A,D]=path[Math.min(path.length-1,i+1)],l=Math.hypot(A-a,D-d);return [path[i][0]-(D-d)/l*k,path[i][1]+(A-a)/l*k]}
   for(let i=0;i<path.length-1;i++){
    belt.slab([side(i,.026),side(i+1,.026),side(i+1,-.026),side(i,-.026)],on,.007,hide)
    for(const k of [.021,-.018])belt.slab([side(i,k),side(i+1,k),side(i+1,k-.003),side(i,k-.003)],on+.007,.001,seam)
   }
   // Cartridges in their loops, across the belt.
   for(const [i,n] of [[0,6],[1,5],[6,5],[7,8]])for(let j=0;j<n;j++){
    const t=(j+.5)/n,mix=k=>{const p=side(i,k),q=side(i+1,k);return belt.at(p[0]+(q[0]-p[0])*t,on+.0125,p[1]+(q[1]-p[1])*t)}
    beam(mix(-.022),mix(.018),.0052,'c79a4e',7);beam(mix(-.008),mix(.006),.0066,seam,6)
   }
   for(const [a,d,w,l] of [[-.355,.075,.05,.007],[-.355,.035,.05,.007],[-.377,.055,.007,.047],[-.334,.055,.007,.047]])belt.slab([[a-w/2,d+l/2],[a+w/2,d+l/2],[a+w/2,d-l/2],[a-w/2,d-l/2]],on+.004,.009,steel)
   for(const [a,d,turn] of [[-.1,.06,-.28],[.1,-.105,PI+.3]]){
    // A revolver in its holster. Down the barrel is +d, and the grip curves back toward +a.
    const [x,,z]=belt.at(a,0,d),gun=laid(x,z,PI/2+.06+turn),h=on+.026
    const put=([a,d],[A,D],r,m,R=r,n=8)=>beam(gun.at(a,h,d),gun.at(A,h,D),r,m,n,R)
    gun.slab([[-.02,.25],[.014,.255],[.03,.06],[-.03,.055]],on+.004,.038,hide);gun.slab([[-.03,.055],[.03,.06],[.036,.012],[-.034,.004]],on+.004,.04,hide)
    gun.slab([[-.0315,.045],[.033,.05],[.0335,.036],[-.0325,.031]],on+.043,.003,seam)
    put([-.002,.03],[-.002,-.012],.0205,steel,.0205,10);gun.slab([[-.017,-.01],[.019,-.01],[.017,-.06],[-.013,-.058]],on+.014,.024,steel)
    put([.004,-.05],[.018,-.086],.0135,'5d3a24',.0145);put([.018,-.086],[.042,-.118],.0145,'5d3a24',.0175);put([.042,-.118],[.05,-.128],.0175,'5d3a24',.013)
    gun.slab([[-.019,-.048],[-.007,-.054],[-.024,-.08],[-.034,-.072]],on+.021,.01,steel)
    const guard=j=>[.018+.024*sin(j*PI/6),-.006-.042*j/6];for(let i=0;i<6;i++)put(guard(i),guard(i+1),.0026,steel,.0026,5)
   }
  }
  runner(-1.13,-6.116,2.89,2.813);pendant(-.917,-6.215)
  table(-1.144,-6.196,1.235,1.935)
  for(let k of [-1,1]){
    chair(-1.156,-6.2+k*1.192,k)
    cyl(-1.184,.788,-6.2+k*.589,.164,.016,white,12)
    cyl(-.908,.79,-6.19+k*.579,.061,.101,'829b9a',9)
  }
  oilLamp(-1.328,.789,-6.223);sash(-3.075,.716,-6.093,1.037,1.461,2)
  picture(2.079,-6.101,1.114,.917,-2)
  sash(.613,.948,-11.199,1.074,1.263)
  range(-1.578,-10.788);cupboard(.228,-10.924,1.846,.51,3)
  table(-2.562,-9.108,.737,1.176);oilLamp(-2.571,.789,-9.277)
  pendant(-.458,-9.714)
  for(let i=0;i<4;i++)cyl(-.457+i*.192,1.142,-10.898,.085,.189,i%2?pine:'d5b794',10,.06)
 }
}
