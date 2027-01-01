// Medgar and Myrlie Evers's house, after the plan drawn for its landmark nomination, the
// Park Service's yard plan and photographs of the restored rooms. The only entrance
// visitors used is under the carport, so that side is the front of the model. The street
// is to its right, along +x. Seating, piano and mattresses follow accounts of 1963.
import {modern} from './modern.mjs'
export function evers(api,{height:H}){
 const {box,beam,cyl,face,floor,frame,hinged,deck,obstacle,banner,bush,lamp,glow,painting,tex,lit,random,gold,dark,walls,portals}=api
 const moss=tex(8,'a8b473',1.7),kit=modern(api,{pane:lit('e6efe6',1),trim:'e9ead8',day:'f0f3ea',casing:moss,crown:false}),{layer,place,across,along,sash,flush,ajar,sofa,table,chair,light,bed,drawers,rug,paper,counter,cabinet,range,fridge,tub,basin,toilet,television,outside,upright,leafy,bank,fence,neighbor,car,walnut,maple,iron,steel,china,linen}=kit
 const {sin,cos,PI,hypot}=Math
 // Walls, from north to south and from the back of the house to the carport
 const N=-3.08,A=-.45,C=.61,S=3.43,B=4.31,E=-12.3,D=-9.35,K=-7.28,L=-4.83,P=-3.9
 const slab=-.32,lawn=-.33,road=-.43,aqua=tex(8,[.5,.97,.84],1.6),deep=tex(8,'5cb8a1',1.6),concrete=tex(6,'ddd3c4',2.4),turf=tex(9,'93a85a',2.3),glass=lit('5f6d6b',.9)
 // Long, thin bricks in buff and tan
 function roman(x,z,X,Z,t,T,m='d9ab7c'){
  const w=hypot(X-x,Z-z)/1.27,q=random()
  face([[x,t,z],[X,t,Z],[X,T,Z],[x,T,z]],tex(15,m,1),[[q,-t/.47],[q+w,-t/.47],[q+w,-T/.47],[q,-T/.47]])
 }
 // Plywood with narrow upright battens over its joints
 function battens(x,z,k,w,t,T,m=aqua){
  const p=place(x,z,k),n=Math.max(1,Math.round(w/.305))
  p.sheet(0,t,0,w,T-t,m);for(let i=0;i<=n;i++)p.box(w*(i/n-.5)*.985,t,.012,.045,T-t,.024,m)
 }
 // The thin slats of a Venetian blind, half open
 const slats=(x,z,k,w,t,T,d=.085)=>{const p=place(x,z,k);for(let u=t;u<T;u+=.048)p.slant(0,w,u,d+.02,u+.014,d-.012,'eff0e4');p.box(0,T-.03,d,w+.02,.04,.045,'eff0e4')}

 // Lawns, the street and its curbs, and the drive that narrows from the carport
 for(const [x,X] of [[4.5,9.5],[9.5,14.6]])for(let z=-21;z<19;z+=5)floor(x,z,X,z+5,lawn,turf)
 floor(-44,-46,4.5,46,lawn,turf);floor(4.5,-46,14.6,-21,lawn,turf);floor(4.5,19,14.6,46,lawn,turf);floor(22.6,-46,64,46,lawn,turf)
 for(let z=-46;z<46;z+=11.5)floor(14.6,z,22.6,z+11.5,road,tex(6,'918d89',2.3))
 for(const [z,Z] of [[-46,-.1],[3.66,46]])box(14.68,road-.02,(z+Z)/2,.17,.13,Z-z,concrete);box(22.52,road-.02,0,.17,.13,92,concrete)
 floor(-2.42,.07,4.5,3.76,slab,concrete)
 const edge=[[4.5,-.02,3.76],[5.9,.53,3],[8.7,.53,3],[12.5,.14,3.42],[14.6,-.06,3.62]]
 for(let i=1;i<edge.length;i++){
  const [x,z,Z]=edge[i-1],[X,v,V]=edge[i],p=[[x,slab,Z],[X,slab,V],[X,slab,v],[x,slab,z]],m=i<4?concrete:tex(6,'c4b8a8',1.3)
  face(p,m,p.map(([a,,b])=>[a/m[2],b/m[2]]));face([[X-.02,slab+.004,V],[X+.02,slab+.004,V],[X+.02,slab+.004,v],[X-.02,slab+.004,v]],'8d8578')
 }
 floor(14.6,-.06,15.2,3.62,road+.006,concrete)

 // Under the carport: board and batten, the brick stoop and its wing wall, and the store
 const carport=2.3
 battens((N-A)/2-2.38,.1,0,2.36,slab,carport);battens((.6+S)/2,.1,0,S-.6,slab,1.42);battens((.6+S)/2,.1,0,S-.6,2.1,carport)
 for(const [x,X] of [[.6,1.37],[2.75,S]])battens((x+X)/2,.1,0,X-x,1.42,2.1)
 box(S+.05,slab,.05,.16,2.62,.16,aqua)
 battens(-.9,.1,0,.6,slab,carport);battens(0,.1,0,1.2,2.24,carport);floor(-3.4,.07,5.3,4.62,carport,tex(8,'d9e8dd',1.7),false)
 outside(2.06,1.45,.12,1.38,.62,{cols:3,rows:2,glass,sill:false,frame:'4f9c89'})
 box(-.055,slab,.6,1.31,.312,1.06,tex(15,'c98f63',.5));floor(-.71,.07,.6,1.13,-.005,concrete);box(.77,slab,.6,.34,.155,1.06,concrete)
 for(const [x,z,X,Z] of [[-.72,1.13,-.72,.07],[-.87,.07,-.87,1.13],[-.87,1.13,-.72,1.13]])roman(x,z,X,Z,slab,carport);obstacle(-.8,.6,.16,1.1)
 frame(0,0,.121,1.144,2.215,0,aqua);hinged(0,0,.009,1.157,2.226,'Front door',-1,1,true,()=>{
  const m=tex(4,'8d4a30',1.3,.85);box(0,.004,.009,1.15,2.21,.045,m)
  for(const s of [-1,1]){const z=.009+s*.03;beam([-.49,.98,z],[-.49,.98,z+s*.035],.016,gold,7);beam([-.49,.98,z+s*.03],[-.49,.98,z+s*.07],.031,gold,9);beam([-.49,1.14,z],[-.49,1.14,z+s*.014],.026,gold,9)}
 })
 cyl(0,2.2,.3,.05,.1,steel,9);cyl(0,2.08,.3,.085,.13,lit('fff6df',1.25),12,.05);lamp(0,1.95,.75,.7,'ffe9c8',3.6)
 {// The air conditioner that the family added
  box(-1.77,1.58,.27,.64,.42,.34,'c8cbc0');for(let i=0;i<6;i++)box(-1.77,1.63+i*.055,.445,.56,.018,.01,'8f948a')}
 {// The storage room that screens the way to the back yard
  const x=-1.665,z=2.82;battens(-.91,z,1,1.84,slab,carport);battens(x,1.9,2,1.51,slab,carport);battens(-2.42,z,3,1.84,slab,carport);battens(x,3.74,0,1.51,slab,carport);obstacle(x,z,1.51,1.84)
  const p=place(-.9,2.86,1);p.box(0,slab+.03,.02,.84,2.02,.03,deep);p.box(0,slab+2.05,.025,.98,.08,.05,aqua);for(const s of [-1,1])p.box(s*.46,slab,.025,.08,2.1,.05,aqua);p.cyl(-.34,slab+.98,.06,.025,.05,gold,7)}
 // Wrought-iron posts with scrolls
 const lace=(x,z,k,t,T)=>{
  const p=place(x,z,k),m='6fc4ad';for(const s of [-1,1])p.rod([s*.13,t,0],[s*.13,T,0],.014,m)
  const n=Math.round((T-t)/.42),h=(T-t)/n
  for(let i=0;i<n;i++)for(const s of [-1,1]){const at=j=>{const a=j*PI/4+(s<0?PI:0);return [s*.045+.075*cos(a)*(1-j*.07),t+h*(i+.5)+s*h*.21+.085*sin(a)*(1-j*.07),0]};for(let j=0;j<7;j++)p.rod(at(j),at(j+1),.006,m,3)}
  p.block(0,0,.3,.08)
 }
 lace(4.25,3.62,1,slab,carport);lace(1.5,3.7,0,slab,carport);lace(4.38,-.35,1,-.14,2.2);lace(4.38,-4.3,1,-.14,2.2)
 {// A garden hose, coiled below its tap
  const x=3.02,z=.44,m='4f8a52',at=(a,r,t)=>[x+cos(a)*r,slab+t,z+sin(a)*r]
  for(let i=0;i<42;i++)beam(at(i*PI/7,.2+(i%14)*.0016,.02+i*.0026),at((i+1)*PI/7,.2+((i+1)%14)*.0016,.02+(i+1)*.0026),.013,m,4,.013,false)
  beam(at(0,.2,.13),[x+.02,.14,.2],.013,m,4,.013,false);beam([x+.02,.16,.1],[x+.02,.16,.2],.016,gold,6);beam([x+.02,.16,.19],[x+.02,.11,.2],.014,gold,6);cyl(x+.02,.18,.16,.028,.012,'b04a38',7);obstacle(x,z,.44,.44)}

 // The street front: the picture window over the planter, then brick with a band of windows
 const front=S+.1,brick=B+.12
 for(const [z,Z,t,T] of [[-1.16,.07,-.14,2.4],[L,-3.61,-.14,2.4],[-3.61,-1.16,-.14,.84],[-3.61,-1.16,2.16,2.4]])battens(front,(z+Z)/2,1,Z-z,t,T)
 {const p=place(front+.01,-2.385,1);for(const s of [-1,1])p.box(s*1.21,.84,0,.07,1.34,.06,deep);for(const t of [.8,2.13])p.box(0,t,.005,2.49,.07,.09,deep)}
 battens((front+brick)/2,L+.1,0,brick-front,-.14,2.4);roman(brick,L+.1,brick,-5.9,lawn,2.4);roman(brick,-11.15,brick,E-.1,lawn,2.4);roman(brick,-5.9,brick,-11.15,lawn,.86)
 battens(brick-.02,-8.525,1,5.25,.86,2.4);box(brick,.8,-8.525,.12,.07,5.25,concrete)
 for(const z of [-6.695,-10.33])outside(brick,.92,z,1.45,1.2,{k:1,cols:3,rows:4,glass,sill:false,frame:'4f9c89'})
 {const p=place(brick,-8.5,1);for(const s of [-1,1])p.box(s*.62,1.1,.012,.03,.74,.02,deep);for(const t of [1.1,1.81])p.box(0,t,.012,1.24,.03,.02,deep)}
 for(const z of [-7.3,-10.6])box(brick+.005,-.16,z,.02,.13,.34,'5b5650')
 box(4.42,lawn,-2.38,.15,.24,4.9,tex(15,'c4875c',.5));box(3.94,lawn,-2.38,.82,.19,4.8,tex(9,'7a5340',1.2))
 for(const [z,h] of [[-.95,.5],[-2.4,.42],[-3.9,.52]]){bush(3.95,-.14,z,.25,h,3,.8);for(let i=0;i<5;i++){const a=i*2.4;box(3.95+cos(a)*.17,-.14+h*(.55+.1*(i%4)),z+sin(a)*.17,.05,.05,.05,lit(i%2?'c8384a':'e58a90',.95))}}
 for(let i=0;i<7;i++)bush(5.15,lawn,-5.9-i*1.02,i%6?.4:.34,i%6?.62:1.05,i%6?3:5,.72)
 // The number beside the carport, set on a slant
 {const seg=[[0,2,1,2],[1,2,1,1],[0,1,1,1],[0,0,1,0],[1,1,1,0],[0,1,0,0]],p=place(front+.03,-.32,1);['2','3','3','2'].forEach((d,i)=>{for(const j of d==='2'?[0,1,2,5,3]:[0,1,2,4,3]){const [a,b,c,e]=seg[j];p.rod([i*.11-.16+a*.05,1.62-i*.085+b*.045,0],[i*.11-.16+c*.05,1.62-i*.085+e*.045,0],.009,iron,4)}})}
 // The back and the east end, which visitors do not pass
 for(const [x,z,X,Z] of [[N-.1,E-.1,N-.1,.07],[B+.1,E-.1,N-.1,E-.1]])face([[x,lawn,z],[X,lawn,Z],[X,2.4,Z],[x,2.4,z]],aqua)

 // A low hipped roof covered in pale gravel, with wide eaves
 const o=5.42,n=-4.1,w=4.7,e=-13.34,eave=2.54,ridge=3.53,mid=.66,gravel=tex(6,'eadbc8',2.1),top=[[mid,ridge,w-4.76],[mid,ridge,e+4.76]]
 face([[o,eave,w],[o,eave,e],top[1],top[0]],gravel,[[0,0],[8.6,0],[6.3,2.3],[2.3,2.3]]);face([[n,eave,e],[n,eave,w],top[0],top[1]],gravel,[[0,0],[8.6,0],[6.3,2.3],[2.3,2.3]])
 face([[n,eave,w],[o,eave,w],top[0],top[0]],gravel,[[0,0],[4.5,0],[2.3,2.3],[2.3,2.3]]);face([[o,eave,e],[n,eave,e],top[1],top[1]],gravel,[[0,0],[4.5,0],[2.3,2.3],[2.3,2.3]])
 for(const x of [o,n])box(x,2.35,(w+e)/2,.05,.2,w-e,aqua);for(const z of [w,e])box((o+n)/2,2.35,z,o-n,.2,.05,aqua)
 for(const [x,z,X,Z] of [[S+.06,L,o,.07],[B+.06,e,o,L],[n,e,N-.06,.07],[N-.06,e,B+.06,E-.06]])floor(x,z,X,Z,2.4,tex(8,'a9dccb',1.7),false)
 box(4.38,2.2,-2.38,.1,.2,4.9,aqua);for(let z=-.35;z>-13;z-=.61)beam([z>L?4.42:B+.1,2.38,z],[o-.04,2.36,z],.035,deep,4,.035,false)
 cyl(mid,3.4,-7.9,.09,.5,'c9cbc6',9);cyl(mid,3.85,-7.9,.14,.1,'b1b4b0',9)

 // Two cars in the drive, where a news photograph shows them that morning
 car(3.15,2.64,3,slab,{body:[[-2.66,.86,.42,.66,.92],[-2.5,.93,.32,.68,.98],[-1.2,.96,.28,.7,1],[.9,.96,.28,.7,1],[2.3,.94,.3,.68,.95],[2.66,.88,.42,.64,.88]],cabin:[-2.58,-2.42,.42,.98,.99,1.5,.84,.68],wheels:[-1.5,1.72],m:tex(8,'8aa0a4',1.4),top:tex(8,'f1eee2',1.4),pillars:[.3,.62]})
 car(9.35,2.02,3,slab,{body:[[-2.72,.86,.42,.62,.86],[-2.5,.95,.32,.66,.92],[-1.2,.98,.27,.68,.95],[.8,.98,.27,.68,.95],[2.4,.95,.3,.66,.92],[2.72,.88,.42,.62,.85]],cabin:[-1.5,-.92,.42,1.02,.95,1.36,.86,.66],wheels:[-1.56,1.66],m:tex(8,'f6f4ec',1.4),pillars:[.52]})
 // The young oak that Medgar Evers planted, and the evergreens of the yard plan
 leafy(8.7,4.5,3.3,slab,{wide:.34,clumps:8,light:.95});obstacle(8.7,4.5,.16,.16)
 for(const t of [0,.5,1,1.45])bush(5.45,slab+t,4.3,.4-t*.17,.72,5,.8);obstacle(5.45,4.3,.6,.6)
 for(const z of [4.5,-.95]){bush(12.1,slab,z,.4,.62,3,.8);obstacle(12.1,z,.56,.56)}
 for(let i=0;i<6;i++)bush(-1.6+i*1.02,slab,4.06,.3,.5,3,.75)
 {// The mailbox by the street
  const x=14.25,z=-1.15;beam([x,lawn,z],[x,.72,z],.03,'d9d9d2',5);box(x,.72,z,.46,.18,.2,'e8e9e4');beam([x-.23,.9,z],[x+.23,.9,z],.1,'e8e9e4',10);obstacle(x,z,.3,.24)}

 // The neighbors' houses are like this one. An empty lot lies across the street.
 neighbor(4.4,-25.5,1,14.5,7.5,tex(8,'e9c976',1.6),{at:lawn,roof:gravel,rise:.8});neighbor(4.4,23.5,1,14.5,7.5,tex(8,'d8cbb8',1.6),{at:lawn,roof:gravel,rise:.8})
 neighbor(31.5,-29,3,14,7.5,tex(8,'c9d6cf',1.6),{at:lawn,rise:.9});neighbor(31.5,-7,3,14,7.5,tex(8,'e2cbb0',1.6),{at:lawn,rise:.9})
 // The shot came from a thicket of vines and small trees to the southwest
 for(const [x,z,h] of [[33.5,15.5,6.4],[36.5,20.5,7.2],[31,23.5,6]])leafy(x,z,h,lawn,{clumps:9,light:.72})
 for(let i=0;i<16;i++)bush(31+random()*7,lawn,12.5+i*.95,1.25,1.9+random()*.9,3,.62)
 for(const [x,z,h] of [[-11.5,-10,11],[-13,1.5,12.5],[-10.5,12,10.5],[-16,-21,12],[3,-35.5,12],[3,35,11.5],[40,-18,12],[39,3.5,11],[29,-38.5,11],[40,34,12]])leafy(x,z,h,lawn,{light:.82})
 for(let i=0;i<40;i++){const a=i/40*2*PI,r=39+(i%3)*1.6;banner(8+sin(a)*r,2.6,-2+cos(a)*r,10.5,6.6,3,-a,i%3?'dfe3c8':'f3efcf',.62+random()*.16)}
 bank(8,-2,43,lawn,0,2*PI)
 fence(-2.5,3.85,-2.5,6.6,lawn);fence(-3.2,E-.2,-13.6,E-.2,lawn);fence(-13.6,E-4.6,-13.6,6.6,lawn);fence(-13.6,6.6,-2.5,6.6,lawn)
 {beam([22.9,lawn,-13],[22.9,8.6,-13],.13,tex(13,'8b7a6c',1.2),6,.09,false);box(22.9,7.7,-13,.11,.1,2,'7d6a5a')}

 // Living and dining room, one space in moss green. The picture window is a real opening.
 layer(0,0,0,H)
 const oak=tex(3,[1.42,1.12,.8],1.45),pale=tex(8,'f3efe0',1.7),cream=tex(8,'dccba6',.8),carpet=tex(8,'cdbd9f',.8),pine=tex(4,'c9824e',1.5),ply=tex(4,'d4955c',1.9),knob='c9a45c'
 deck(N,L,S,0,oak)
 across(N,S,0,[[-.58,.58]],moss,1);along(N,P,0,[],moss);along(S,L,-3.54,[],moss,1);along(S,-1.23,0,[],moss,1);walls.push([S,-3.54,S,-1.23,0]);obstacle(S,-2.385,.12,2.31)
 for(const [t,h] of [[0,.9],[2.1,H-2.1]])box(S,t,-2.385,.12,h,2.31,moss);box(S-.085,0,-2.385,.055,.154,2.31,moss)
 for(const z of [-3.58,-1.19])box(S,.86,z,.19,1.28,.08,moss);for(const t of [.86,2.1])box(S,t,-2.385,.19,.045,2.4,moss)
 {// Steel bars, a blind, and the hole that the bullet left
  const p=place(S,-2.385,3),m='dfe3d2';for(const a of [-.72,.72])p.box(a,.9,0,.045,1.2,.05,m);for(const a of [-.24,.24])p.box(a,.9,0,.02,1.2,.03,m)
  for(let i=1;i<4;i++)p.box(0,.9+i*.3,0,2.3,.018,.03,m);for(const [a,w] of [[-.94,.4],[0,1.38],[.94,.4]])slats(S,-2.385-a,3,w,1.44,2.1)
  const q=place(S-.004,-1.94,3),star=(r,a)=>[cos(a)*r,1.3+sin(a)*r,0];for(let i=0;i<11;i++){const a=i*.571+.2,r=.1+.085*((i*7)%4)/3;q.quad([star(.012,a-.3),star(.012,a+.3),star(r,a+.01),star(r,a-.01)],lit('fbfdf8',1.1))}
  for(let i=0;i<10;i++)q.quad([star(.055,i*.628),star(.055,i*.628+.628),star(.058,i*.628+.628),star(.058,i*.628)],lit('fbfdf8',1))
  q.rod([0,1.3,-.003],[0,1.3,.005],.013,'20211f',9)}
 {// The piano stood in front of this window for protection
  const p=place(S-.08,-3.06,3),m=tex(4,'4a4140',1.3)
  p.box(0,.06,.17,1.48,1.2,.3,m);p.box(0,1.26,.18,1.54,.035,.37,m);p.box(0,.6,.45,1.48,.1,.3,m);p.box(0,0,.17,1.48,.09,.35,m)
  for(const s of [-1,1]){p.box(s*.71,.7,.43,.06,.13,.28,m);p.box(s*.68,0,.55,.07,.6,.08,m)}
  p.box(0,.7,.5,1.34,.018,.15,'f3eee0');for(let i=0;i<34;i++)if(![2,6].includes(i%7))p.box(-.64+i*.0385,.718,.465,.02,.012,.085,'1d1b1c')
  p.slant(0,1.3,.84,.35,1.14,.325,tex(4,'5a4f4c',1.3));p.box(0,.84,.36,.9,.02,.05,m);for(const a of [-.19,.19])p.slant(a,.34,.87,.385,1.16,.35,'f1ead8')
  p.box(0,1.296,.18,1.2,.006,.34,linen);for(const [a,w,h] of [[-.5,.16,.2],[-.28,.12,.16],[.34,.14,.18],[.54,.17,.13]]){p.box(a,1.3,.16,w,h,.02,gold);p.sheet(a,1.32,.172,w-.035,h-.04,'8d8678')}
  p.cyl(.06,1.3,.18,.045,.15,'8fa3a6',10,.06);p.block(0,.3,1.54,.64);table(2.38,-3.06,1,.74,.32,.5,m)}
 rug(1.93,-2.42,2.3,4.1,carpet);rug(-1.84,-1.95,2.1,3.2,carpet)
 sofa(1.96,L+.06,0,1.98,cream,{seats:2,skirt:false});sofa(2.06,-.07,2,1.72,cream,{seats:2,skirt:false})
 for(const [x,z,k] of [[1.35,L+.33,0],[2.55,-.34,2]]){const p=place(x,z,k);p.slant(0,.42,.47,.2,.87,.06,tex(8,'e08a3a',.9));p.slant(0,.42,.47,.1,.87,.05,tex(8,'e08a3a',.9));p.cyl(0,.66,.13,.02,.02,'b9622a',8)}
 table(1.98,-2.4,1,1.1,.5,.42,walnut);{const p=place(1.98,-2.4,1);p.box(0,.421,0,.7,.006,.44,lit('93a5a0',.55));p.box(-.2,.428,.02,.24,.012,.32,'3e5a63');p.box(.18,.428,-.04,.22,.01,.3,'d9d4c6')}
 table(3.08,L+.36,0,.5,.5,.55);light(3.08,L+.36,.55,{m:'c9b98f',r:.2,tall:.36,power:.6,range:3.4});table(3.1,-.34,0,.46,.46,.5)
 {// A pole lamp with two black shades
  const p=place(3.24,-.72);p.cyl(0,0,0,.11,.025,iron,10);p.cyl(0,0,0,.011,1.62,iron,6);for(const [t,a] of [[1.5,2.6],[1.24,3.9]]){const u=cos(a),v=sin(a);p.rod([0,t,0],[u*.07,t+.03,v*.07],.008,gold);p.rod([u*.06,t+.05,v*.06],[u*.19,t-.07,v*.19],.03,iron,10)}}
 cyl(3.1,.5,-.34,.05,.13,'6d8a64',9,.07)
 painting(3.1,1.62,-.07,.17,.42,-1);painting(.82,1.6,-.07,.2,.28,-1);for(const [z,y] of [[-.55,1.66],[-.82,1.56]])painting(S-.07,y,z,.17,.42,-2)
 for(const [x,y,w,h] of [[1.35,1.72,.24,.28],[1.9,1.66,.38,.28],[2.45,1.72,.24,.28]])painting(x,y,L+.07,w,h)
 sash(2.06,0,2,1.38,1.45,.62,{cols:3,rows:2,light:.8});slats(2.06,0,2,1.34,1.47,2.05)
 const shade=tex(8,'f1ecd6',.5),valance=(x,z,k,w,t,T,m=shade)=>{const p=place(x,z,k),n=Math.round(w/.11);for(let i=0;i<n;i++)p.box(w*((i+.5)/n-.5),t,.12+i%2*.028,w/n+.006,T-t,.022,m);p.rod([-w/2-.05,T-.02,.1],[w/2+.05,T-.02,.1],.012,shade)}
 for(const s of [-1,1])valance(2.06+s*.58,0,2,.42,1.36,2.16);lamp(2.5,1.9,-2.4,1.15,'eef3ea',4.6)

 // The dining end
 sash(N,-1.915,1,1.77,.9,1.2,{cols:4,rows:4,light:1.3});for(const s of [-1,1])valance(N,-1.915+s*.68,1,.56,.8,2.2)
 {const p=place(-1.9,-1.95);p.box(0,.71,0,.92,.035,1.34,tex(4,'b3754a',1.3));p.box(0,.62,0,.5,.09,.8,walnut);for(const d of [-.36,.36]){p.cyl(0,.14,d,.05,.5,walnut,9,.065);for(const s of [-1,1])p.rod([0,.2,d],[s*.3,.03,d],.028,walnut,5)};p.block(0,0,.92,1.34)
  p.cyl(0,.745,.05,.11,.012,'7d9a55',12,.13);p.box(0,.757,.05,.1,.2,.1,'c9c04e')}
 for(const [x,z,k] of [[-2.64,-1.95,1],[-1.17,-1.95,3],[-1.9,-2.9,0],[-1.9,-1,2]])chair(x,z,k,tex(4,'9a5a38',1.2),tex(8,'a9b3ab',.5))
 {// The china cabinet, and a low glass-fronted bookcase beside the door
  const m=tex(4,'93532f',1.2);drawers(-2.48,-.06,2,.92,.84,{d:.42,rows:3,cols:2,m});const p=place(-2.48,-.06,2);p.box(0,.85,.17,.88,.86,.32,m);p.sheet(0,.9,.3325,.78,.74,lit('6f6a5b',.8));for(const a of [-.2,0,.2])p.box(a,.9,.336,.018,.74,.012,m);for(let i=0;i<3;i++)for(const a of [-.27,-.09,.11,.28])p.box(a,.94+i*.25,.335,.11,.1+.04*((i+a*50&1)),.004,china)
  p.box(0,1.71,.18,.96,.05,.36,m)
  const q=place(-1.33,-.06,2);q.box(0,.04,.17,.8,.74,.32,m);q.sheet(0,.1,.332,.72,.6,lit('5d4a3c',.8));for(let i=0;i<20;i++)for(const t of [.12,.42])q.box(-.33+i*.035,t,.334,.028,.2+.03*(i*7%3),.006,['6b3b34','2d4141','8d7350','43485e'][i*5%4]);q.box(0,.69,.17,.84,.03,.35,m);q.box(-.1,.72,.17,.34,.2,.2,'e6dcc2');q.sheet(-.15,.75,.272,.2,.14,tex(8,'8c7653',.4));q.block(0,.18,.84,.36)}
 {const p=place(-1.77,0,2);p.box(0,1.56,.09,.68,.46,.08,moss);p.box(0,1.6,.12,.6,.38,.08,'d9d6c4');for(let i=0;i<7;i++)p.box(-.08,1.64+i*.045,.163,.38,.014,.006,'98968a')}
 painting(N+.07,1.55,-.62,.3,.42,2);painting(N+.07,1.55,-3.25,.3,.42,2)
 {// A fixture with upturned shades over the table
  const p=place(-1.9,-1.95);p.cyl(0,2.2,0,.03,.24,gold,7);for(let i=0;i<5;i++){const a=i*1.2566,u=cos(a),v=sin(a);p.rod([0,2.2,0],[u*.24,2.16,v*.24],.01,gold);p.cyl(u*.26,2.16,v*.26,.035,.1,lit('fff3d8',1.3),9,.085)};lamp(-1.9,2,-1.95,.8,'fff0d4',4)}
 cyl(1.9,2.34,-2.4,.24,.09,lit('fff6e2',1.25),16,.16);lamp(1.9,2.1,-2.4,.9,'fff3dc',4.6)

 // Stained pine divides the dining room from the kitchen: a pass-through, a doorway and a
 // case of books. None of it reaches the ceiling.
 walls.push([N,P,-2.02,P,0],[-1.14,P,A,P,0]);portals.push([-2.02,-1.14,P,0,0]);obstacle((N-2.02)/2,P,-2.02-N,.3);obstacle((A-1.14)/2,P,A+1.14,.3)
 for(const [t,T] of [[0,.96],[1.72,2.1]])for(const s of [-1,1])s>0?upright(N+.06,P+.06,-2.06,P+.06,ply,t,T):upright(-2.06,P-.06,N+.06,P-.06,ply,t,T)
 box(-2.55,.94,P,1.06,.045,.3,pine);box(-2.55,1.7,P,1.02,.04,.14,pine);for(const x of [-2.06,-1.1])box(x,0,P,.07,2.1,.3,pine);box(-1.77,2.08,P,2.66,.07,.32,pine)
 {const p=place(-.8,P-.13),c=['6b3b34','2d4141','8d7350','43485e','b9a67c','7c2f31'];p.sheet(0,0,0,.62,2.08,tex(4,'b87443',1.3));p.box(.31,0,.14,.045,2.08,.28,pine);for(let j=0;j<6;j++){const t=.05+j*.35;p.box(0,t-.03,.14,.6,.03,.27,pine);if(j===5)continue;for(let a=-.27;a<(j===3?-.02:.12+.04*(j%3));){const w=.028+random()*.03;p.box(a+w/2,t,.15,w-.003,.17+random()*.09,.17,c[Math.floor(random()*6)]);a+=w}}
  p.cyl(.17,1.1,.15,.07,.05,'6fb9a6',10,.1);p.cyl(.02,1.45,.15,.05,.2,'a9c98b',10,.09)}

 // Kitchen. The bullet came through the wall beside the stove and struck the refrigerator.
 const plaster=tex(8,'f0e6cf',1.7),green=tex(8,'86b394',1),tile=tex(8,'93503b',1.1)
 deck(N,K,A,P,tile);along(N,K,P,[],plaster);along(A,K,-3.74,[[-6.5,-5.62]],[moss,plaster]);across(N,A,K,[],[plaster,pale]);box((N+A)/2,0,K,A-N,H,.2,plaster);box(A,0,-3.72,.13,H,.05,moss)
 fridge(N+.08,-5.39,1,{w:.8,h:1.64,m:tex(8,'63bda6',1.4)});cabinet(N,-5.39,1,.86,{m:pine,t:1.86,h:.5,d:.4,doors:2})
 {const p=place(N+.5,-5.39,1);p.cyl(.05,1.645,-.05,.14,.19,'a8322c',12);for(const t of [1.68,1.75,1.81])p.cyl(.05,t,-.05,.142,.016,t>1.7&&t<1.8?'e8d9a4':'2f4a38',12)}
 {// The dent in its door
  const p=place(N+.08,-5.39,1);p.rod([.06,1.2,.697],[.06,1.2,.7005],.03,'a9d3c7',12);p.rod([.06,1.2,.7],[.06,1.2,.702],.017,'3b4441',10)}
 counter(N+.06,-6.54,1,1.36,{m:pine,work:green,doors:3});box(-2.73,0,-6.88,.6,.86,.62,pine);box(-2.72,.86,-6.88,.62,.04,.62,green)
 counter(-1.89,K+.1,0,1.1,{m:pine,work:green,sink:-.24,doors:2});cabinet(-2.2,K+.04,0,1.66,{m:pine,t:1.52,h:.74,d:.32,doors:4});box(-2.2,1.4,K+.2,1.66,.03,.2,pine)
 for(let i=0;i<6;i++)cyl(-2.9+i*.09,1.43,K+.2,.03,.07,['b8553c','d9c27a','e9e4d6'][i%3],8);sash(N,-6.345,1,.91,1.12,1,{cols:2,rows:3,light:.9})
 for(const s of [-1,1])for(let i=0;i<5;i++)box(N+.13,1.06,-6.345+s*(.2+i*.075),.03,1.1,.074,tex(8,['a93a32','e6d9b2','3e7a66','d9a441','6c8fa0'][i],.5));box(N+.14,2.06,-6.345,.05,.14,1.02,tex(8,'a93a32',.5))
 {// The washing machine
  const p=place(-.985,K+.11);p.box(0,.03,.32,.68,.88,.6,china);p.box(0,.91,.06,.68,.16,.1,china);p.box(0,.912,.35,.56,.02,.46,'e9e9e3');p.cyl(.18,.98,.115,.04,.02,steel,10);p.block(0,.33,.7,.64)}
 range(A-.06,-5.09,3,{w:.74,m:tex(8,'63bda6',1.4),pots:false});counter(A-.06,-4.395,3,.64,{m:pine,work:green,doors:1});cabinet(A,-4.76,3,1.34,{m:pine,t:1.7,h:.56,d:.3,doors:3})
 flush(N,-4.52,1,.8,2.02,-1,tex(4,'a5623c',1.3));cyl(-1.7,2.32,-5.6,.17,.1,lit('fff6e2',1.25),14,.12);lamp(-1.7,2.05,-5.6,1.15,'fff3dc',4.4)
 // The bullet's hole, seen from both sides of the wall
 for(const s of [-1,1]){const at=(a,r,o)=>[A+s*(.0665+o),1.26+sin(a)*r*1.15,-4.25+cos(a)*r];for(let i=0;i<10;i++){const a=i*PI/5,b=a+PI/5,r=.034+.012*((i*3)%4)/3,R=.034+.012*((i*3+3)%4)/3;face([at(a,0,.002),at(a,r,.002),at(b,R,.002),at(b,0,.002)],'2b2622');face([at(a,r,.001),at(a,r+.014,.001),at(b,R+.014,.001),at(b,R,.001)],'e9e2d2')}}

 // Hall
 deck(A,D,C,L,oak);across(A,B,L,[[-.37,.51]],[moss,moss]);along(A,D,K,[[-8.54,-7.66]],[moss,pale])
 along(C,-7.93,L,[[-7.46,-6.58]],[moss,moss]);along(C,D,-7.93,[[-9.25,-8.35]],[tex(8,'b2c6a2',1.7),moss]);flush(C,-7.93,3,.44)
 ajar(.523,L-.07,2,.8);painting(A+.07,1.55,-7.08,.34,.5,2);painting(C-.07,1.55,-6.02,.34,.44,-2);painting(C-.07,1.52,-9.02+.68,.2,.26,-2)
 {const t=H-.012;floor(-.24,-9,.4,-7.9,t,'8f8a78',false);for(let i=0;i<14;i++)box(.08,t-.014,-8.96+i*.078,.62,.012,.05,'c9c3ae')}
 cyl(.08,2.33,-6.2,.15,.1,lit('fff6e2',1.25),14,.1);lamp(.08,2.05,-6.1,1,'fff0d6',3.8);lamp(.08,1.9,-8.5,.6,'fff0d6',3)

 // The bathroom, in white, dusty blue and pink
 const rose=tex(8,'e9b9b4',1),white=tex(15,[1.16,1.14,1.1],.6),blue=tex(15,[.72,1,1.08],.6)
 deck(N,D,A,K,tex(15,'d9d6cc',.4));along(N,D,K,[],pale);across(N,A,D,[],pale)
 for(const [x,z,X,Z] of [[N+.075,K-.1,N+.075,-8.57],[A-.075,K-.11,A-.075,-7.72],[A-.075,-8.5,A-.075,D+.07],[-2.02,D+.075,A-.07,D+.075],[A-.07,K-.115,N+.07,K-.115]]){
  const u=Math.min(x,X),v=Math.min(z,Z),a=Math.max(x,X),b=Math.max(z,Z),tall=u>A-.1&&b<-8||v===D+.075
  for(const [t,T,m] of [[.004,.78,white],[.78,1.16,blue],[tall?1.16:1.2,tall?1.9:1.2,blue]])if(T>t)api.panel(u,t,b,a,T,v,m);box((u+a)/2,tall?1.9:1.16,(v+b)/2,Math.max(.03,a-u),.05,Math.max(.03,b-v),'e3b0aa')}
 box(-2.555,0,-8.96,.94,H,.78,pale);obstacle(-2.555,-8.96,.94,.78)
 tub(-1.28,D+.08,0,1.5,.74,rose);basin(-1.72,K-.1,2,rose);toilet(-2.62,K-.1,2,rose);{const p=place(-1.72,K-.1,2);p.box(.3,1.34,.075,.16,.4,.02,tex(8,'e6ded0',.4))}
 {const p=place(-.52,D+.84,2);p.rod([0,1.98,0],[1.53,1.98,0],.012,steel,6);for(let i=0;i<5;i++)p.box(.06+i*.075,.28,i%2*.03,.08,1.7,.02,tex(8,'b98078',.6))}
 {const p=place(A-.08,-9,3);p.rod([0,1.84,0],[0,1.88,.13],.012,steel,6);p.rod([0,1.88,.13],[0,1.82,.19],.03,steel,8);p.rod([0,.66,0],[0,.64,.11],.016,steel,6)}
 sash(N,-7.945,1,1,1.22,.84,{cols:2,rows:3,light:1});for(const s of [-1,1])valance(N,-7.945+s*.32,1,.42,1.14,2.14)
 cyl(-1.55,2.33,-8,.13,.1,lit('fff6e2',1.25),14,.09);lamp(-1.5,2.05,-8,1,'fff3e2',3.6)

 // The parents' bedroom, where the family had been watching television
 const fern=tex(8,'b2c6a2',1.7),cherry=tex(4,'74402c',1.2),spread=tex(8,'eec2bd',.7)
 deck(C,E,B,-8.27,oak);along(C,E,D,[],[fern,moss]);across(C,B,-8.27,[],[moss,fern]);across(C,B,E,[],fern);along(B,E,-8.27,[],fern,1)
 bed(C+.06,-10.86,1,1.44,spread,{m:cherry,foot:.72,head:1.12});{const p=place(C+.06,-10.86,1);for(const a of [-.74,.74])for(const d of [.06,2.03]){p.cyl(a,0,d,.045,1.18,cherry,8,.03);p.cyl(a,1.18,d,.03,.1,cherry,8,.05);p.cyl(a,1.28,d,.045,.1,cherry,8,.01)};p.box(0,.64,.34,1.3,.08,.3,spread)}
 drawers(C+.06,-9.78,1,.48,.62,{d:.4,rows:2,m:cherry});light(C+.26,-9.72,.62,{m:'f0e6d6',r:.15,tall:.24,power:.8,range:3.4});{const p=place(C+.2,-9.93,1);p.box(0,.62,.04,.2,.17,.1,cherry);p.cyl(0,.705,.092,.055,.002,china,12)}
 drawers(2.5,-8.33,2,1.3,.8,{d:.46,rows:3,cols:3,m:cherry});{const p=place(2.5,-8.33,2);p.box(0,.86,.06,.84,1,.05,cherry);p.sheet(0,.92,.088,.72,.86,lit('b4c0b6',.85));p.box(0,1.86,.06,.5,.1,.04,cherry);p.cyl(-.46,.8,.24,.045,.2,'e9e4d6',9,.06);p.cyl(-.46,1,.24,.12,.16,lit('f6ecd2',1.05),12,.08);for(const a of [.3,.4,.5])p.cyl(a,.8,.26,.02,.09,'c9b38a',7)}
 chair(2.5,-9.2,0,cherry);ajar(.72,-8.352,1,.78)
 {const p=place(C+.06,-10.3+.18,1);p.box(0,1.46,.015,.03,.36,.02,walnut);p.box(0,1.68,.015,.2,.03,.02,walnut)};painting(C+.07,1.66,-9.66,.28,.36,2)
 television(B-.07,-11.72,3,{w:.66,m:walnut,on:'c9d6da'});sash(B,-10.33,3,1.5,.9,1.2,{cols:3,rows:4,light:1.3});slats(B,-10.33,3,1.46,.94,2.04);for(const s of [-1,1])valance(B,-10.33+s*.62,3,.46,.8,2.2)
 sash(2.5,E,0,1.8,1.5,.62,{cols:4,rows:2,light:1});for(const s of [-1,1])valance(2.5+s*.72,E,0,.46,1.4,2.2);flush(3.62,-8.27,2,.62);rug(3.15,-10.1,1,1.9,tex(8,'b9a98c',.8),'d9ccb0')
 cyl(2.4,2.33,-10.2,.17,.1,lit('fff6e2',1.25),14,.12);lamp(2.4,2.05,-10.2,1.1,'fff0dc',4.6)

 // The children's rooms, with the mattresses on the floor, below the windows
 const pallet=(x,z,k,w,m)=>{const p=place(x,z,k);p.box(0,.004,.98,w,.19,1.88,linen);p.box(0,.19,1.18,w+.03,.035,1.5,m);p.box(0,.2,.3,w*.72,.1,.34,linen);p.block(0,.97,w,1.92)}
 deck(N,E,C,D,oak);across(A,C,D,[[-.37,.51]],[moss,moss]);across(N,A,E,[],moss);across(A,C,E,[],moss);along(N,E,D,[],moss)
 pallet(-2.42,E+.07,0,.94,tex(8,'a9bccb',.8));pallet(-1.18,E+.07,0,.94,tex(8,'c7a95f',.8))
 sash(N,-10.83,1,1.35,.9,1.2,{cols:3,rows:4,light:1.2});slats(N,-10.83,1,1.3,.94,2.04);sash(-1.28,E,0,1.8,1.5,.62,{cols:4,rows:2,light:1})
 {// Curtains with a cowboy print
  const print=tex(8,'dcc796',.5),dots=['a4543f','6d8288','6f8257'];for(const [x,z,k,u,t] of [[-1.28,E,0,.72,1.32],[N,-10.83,1,.62,.84]])for(const s of [-1,1]){const p=place(x,z,k);valance(k?x:x+s*u,k?z-s*u:z,k,.44,t,2.2,print);for(let i=0;i<20;i++)p.sheet(s*u-.18+random()*.36,t+.06+random()*(2.02-t),.163,.035+random()*.05,.03+random()*.04,dots[i%3])}}
 {// A desk with a globe, and a toy drum
  const p=place(C-.07,-11.35,3),m=tex(4,'8a5334',1.2);p.box(0,.7,.27,1.1,.035,.54,m);for(const s of [-1,1]){p.box(s*.37,.06,.27,.34,.64,.5,m);for(const t of [.14,.35,.54])p.box(s*.37,t,.525,.28,.15,.014,m);for(const t of [.2,.41,.6])p.box(s*.37,t,.54,.05,.02,.02,knob)};p.block(0,.27,1.12,.56)
  p.cyl(-.3,.735,.26,.06,.02,gold,10);p.cyl(-.3,.75,.26,.01,.06,gold,6);for(let i=0;i<5;i++){const r=j=>.115*sin(j*PI/5);p.cyl(-.3,.925-.115*cos(i*PI/5),.26,Math.max(.004,r(i)),.115*(cos(i*PI/5)-cos((i+1)*PI/5)),i%2?'4f8fb0':'5b9ab8',12,Math.max(.004,r(i+1)))}
  p.box(.1,.735,.28,.3,.02,.2,'b8402f');p.box(.4,.735,.2,.16,.12,.12,'b8402f');chair(-.15,-11.35,1,m)
  const q=place(-.26,-12.02);q.rod([0,.17,-.09],[0,.17,.09],.17,'d98a2f',16,true);for(const d of [-.1,.085])q.rod([0,.17,d],[0,.17,d+.015],.175,'b8402f',16,true);q.block(0,0,.34,.26)}
 ajar(.523,D-.07,2,.8);flush(-2.58,D,2,.62);painting(C-.07,1.5,-10.9,.3,.38,-2);rug(-1.2,-9.95,1.3,.7,tex(8,'9c6a55',.8),'d9c9a8')
 cyl(-1.2,2.33,-10.6,.17,.1,lit('fff6e2',1.25),14,.12);lamp(-1.2,2.05,-10.6,1.15,'fff0dc',4.6)
 deck(C,-7.59,B,L,oak);across(C,B,-7.59,[],[moss,moss]);along(B,-7.59,L,[],moss,1);sash(B,-6.695,3,1.45,.9,1.2,{cols:3,rows:4,light:1.3});slats(B,-6.695,3,1.4,.94,2.04);for(const s of [-1,1])valance(B,-6.695+s*.6,3,.44,.8,2.2)
 pallet(2.85,L-.07,2,.94,tex(8,'d8a7a4',.8));drawers(3.5,-7.53,0,1.02,.86,{rows:3,cols:2,m:maple});painting(3.5,1.5,-7.52,.5,.4);flush(1.98,-7.59,0,.62);ajar(.72,-7.49,1,.78)
 {// A dollhouse and blocks
  const p=place(1.5,-5.12,2);p.box(0,0,.2,.62,.44,.32,'efe3c6');p.slant(0,.7,.44,.4,.68,.2,'a4523f');p.slant(0,.7,.44,0,.68,.2,'a4523f');for(const a of [-.18,.18])for(const t of [.08,.26])p.sheet(a,t,.3625,.13,.12,'5b6b70');p.block(0,.2,.66,.4);for(const [x,z,m] of [[2,-5.9,'b8553c'],[2.1,-5.8,'50797c'],[1.93,-5.78,'c49a45']])box(x,0,z,.09,.09,.09,m)}
 rug(2,-6.4,1.4,1.1,tex(8,'b9a98c',.8),'a9655a');cyl(2.4,2.33,-6.2,.17,.1,lit('fff6e2',1.25),14,.12);lamp(2.4,2.05,-6.2,1.1,'fff0dc',4.4)
 // Dead ends behind the furniture, too tight to walk into
 for(const q of [[3.79,-5.975,.34,1.65],[-2.56,-1.12,.34,.72],[-.53,-11.62,.2,.86],[3.17,-4.02,.14,.14]])obstacle(...q)

 // Midday sun in June is warmer and brighter than the sky.
 for(const f of api.faces)if(f.group===2&&!f.full)f.c=f.c.map((v,i)=>v*[1.28,1.16,.98][i])
}
