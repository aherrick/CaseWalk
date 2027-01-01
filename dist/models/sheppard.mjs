// The Sheppard house, after the archive's plans of both floors and a photograph of the
// front. It faces the road to the south, with a screened porch toward the lake. Pieces
// named in the 1954 statements stand where those put them. The rest is illustrative.
import {modern} from './modern.mjs'
export function sheppard(api,{height:H,stair}){
 const {box,beam,cyl,face,floor,panel,frame,hinged,deck,obstacle,banner,bush,lamp,glow,painting,tex,lit,random,gold,dark}=api
 const kit=modern(api,{pane:lit('3a4a72',.9)}),{layer,place,ceiling,across,along,sash,shut,shelves,sofa,table,chair,light,floorLamp,bed,drawers,rug,paper,counter,cabinet,range,fridge,television,telephone,flight,drive,outside,boards,leafy,walnut,maple,iron,steel,china,linen}=kit
 const {sin,cos,PI}=Math,yard=-.3,white='f5f2e8',W=-9.63,E=.68
 const warm=tex(12,'ffe9c8',0,1.3),dim=tex(6,'4b5d80',1.5,.8),stone=tex(6,'d3ccbd',1.6),brick=tex(1,'e0c9bd',1.7)
 const shingles=(a,b,c,d,n=6)=>kit.slope(a,b,c,d,n,['d6c9bd','e6d9cb','cdc0b6','eee0d2','dccfc2'],2.9)

 // Grounds, with the drive to the garage and a walk across to it
 floor(-46,-14,46,44,yard,tex(9,'739b5c',2.24))
 floor(7,-4.1,14.5,34,yard+.012,tex(6,'bdb4a4',2.2));floor(1.5,.4,7,1.4,yard+.02,tex(15,'d8d0c0',1))
 drive(.98,tex(15,'d8d0c0',1),yard+.03,1.7,20.5,.44)

 // The ground floor, in lapped boards
 box(-2.355,yard,.03,14.55,.12,.16,stone)
 for(const [x,X,t] of [[W,-.585,-.18],[.585,4.92,-.18],[-.585,.585,2.3]])boards((x+X)/2,.1,0,X-x,t,2.68)
 for(const x of [W+.06,4.86])box(x,-.18,.11,.12,2.86,.07,white)
 box(-2.355,2.58,.31,15,.14,.06,white);floor(W-.2,.06,5.12,.3,2.62,white,false)
 function windows(c,n,w,t,h,glass,z=.1){for(let i=0;i<n;i++)outside(c+(i-(n-1)/2)*(w+.09),t,z,w,h,{cols:2,rows:3,glass:glass[i]||glass[0]})}
 windows(-7.35,3,.62,.98,1.2,[warm]);windows(-2.95,3,.66,1.1,1.1,[warm]);windows(1.2,1,.46,1.3,.7,[dim]);windows(3.35,2,.6,.95,1.2,[warm])
 for(const x of [-7.35,-2.95,3.35]){lamp(x,1.7,.8,.62,'ffb962',3.2);glow(x,1.8,.4,1.2,'ffb35a',.2)}

 // Gambrel roofs: steep to the knee, then shallow to the ridge. Each stands on the
 // wall at z. A dormer rises through the steep part.
 function gambrel(x,X,z,[kz,ky],[rz,ry]){
  const line=[[z+.335,2.7],[z+kz,ky],[z+rz,ry]],at=(u,i)=>[u,line[i][1],line[i][0]]
  for(const i of [0,1]){
   shingles(at(x,i),at(X,i),at(X,i+1),at(x,i+1),i?5:7)
   for(const u of [x,X])beam(at(u,i),at(u,i+1),.055,white,4)
  }
 }
 function dormer(c,w,z,glass,head=5){
  const f=z-.14,low=3.55,back=z+.34-(head-2.68)/1.82,r=w/2+.17
  boards(c,f-.02,0,w,low-.08,head)
  for(const s of [-1,1]){
   const x=c+s*w/2,p=[[x,low,f],[x,head,back],[x,head,back],[x,head,f]]
   face(s>0?p:p.reverse(),tex(8,'e4e1d6',1.6));box(x,low-.06,f+.01,.09,head-low+.06,.05,white)
  }
  windows(c,glass.length,.66,low+.24,head-low-.42,glass,f-.01)
  box(c,head-.02,f+.18,r*2,.13,.05,white);floor(c-r,f-.05,c+r,f+.19,head,white,false)
  shingles([c-r,head+.11,f+.2],[c+r,head+.11,f+.2],[c+r,head+.34,back-.4],[c-r,head+.34,back-.4],3)
 }
 gambrel(W-.2,E+.16,0,[-1,5.12],[-3.91,6.72]);gambrel(E+.1,5.12,0,[-.72,4.61],[-2.11,5.36])
 dormer(-7.9,2.6,0,[dim,dim,dim]);dormer(-2.15,3.2,0,[warm,warm,dim,dim]);dormer(2.75,1.1,0,[dim],4.56)
 lamp(-2.8,4.4,.5,.6,'ffb962',3)
 box(-4.7,5.9,-4.5,.95,2.3,.7,brick);box(-4.7,8.2,-4.5,1.07,.1,.82,stone);for(const s of [-.22,.22])cyl(-4.7+s,8.3,-4.5,.11,.26,'a56a4c',8)

 // The front step, under a small roof on two posts
 box(0,yard,.74,2.9,-yard-.004,1.4,stone);box(0,yard,1.62,2.4,.15,.36,stone)
 for(const s of [-1,1]){
  box(s*1.28,-.004,1.3,.12,2.34,.12,white);box(s*1.28,-.004,1.3,.19,.16,.19,white);box(s*1.28,2.2,1.3,.19,.1,.19,white);obstacle(s*1.28,1.3,.14,.14)
  box(s*1.36,2.3,.72,.12,.22,1.24,white);bush(s*1.95,yard,.62,.42,.85,3,.8)
 }
 box(0,2.3,1.4,2.84,.22,.12,white);floor(-1.42,.1,1.42,1.46,2.5,tex(8,'e0e6df',1.5),false)
 kit.gable(0,1.42,1.46,-.03,2.5,3.24,(a,b,c,d)=>shingles(a,b,c,d,4),{m:tex(8,'f1eee3',1.5),edge:white,gutter:white})
 cyl(0,2.32,.78,.13,.14,lit('ffe9bd',1.45),12,.1);cyl(0,2.46,.78,.07,.04,dark,8);glow(0,2.36,.8,1.2,'ffa94f',.5)
 lamp(0,2.05,1,1.7,'ffbd74',5.2);lamp(0,1.1,1.7,.5,'ffbd74',4)
 frame(0,0,.121,1.144,2.215,0,white);hinged(0,0,.009,1.157,2.226,'Front door',-1,1,true)

 // The garage stands apart, beyond a gate, with a room above
 boards(10.72,-4.2,0,7.95,-.18,2.68);gambrel(6.55,14.9,-4.3,[-1,5.05],[-3.2,6.2]);dormer(10.72,2.3,-4.3,[dim,dim])
 box(10.72,2.58,-3.99,8.3,.14,.06,white)
 for(const c of [8.85,12.6]){
  box(c,yard,-4.16,3.16,2.5,.07,white)
  for(let i=0;i<4;i++){const x=c+(i-1.5)*.74;box(x,yard+.1,-4.12,.66,1.45,.03,tex(8,'e9e5d9',1));outside(x,1.42,-4.15,.54,.5,{cols:2,rows:2,glass:dim,sill:false})}
 }
 box(5.84,yard,-4.2,1.84,2.05,.07,tex(13,'8b7a68',1.1));for(const t of [.05,1.35])box(5.84,t,-4.15,1.84,.12,.05,tex(4,'7a6350',1))

 // Maples by the drive and around the lawn, and woods on every side
 for(const [x,z,h] of [[-11.4,5.6,11.5],[-13.8,13.5,12.5],[5.6,5.4,10.5],[5.4,12.2,12],[16.6,6,12],[-8.6,19.6,12.5],[2.6,21.5,12]])leafy(x,z,h,yard)
 for(let i=0;i<64;i++){
  const a=i/64*2*PI,r=24+random()*9,h=9+random()*5,x=sin(a)*r,z=4+cos(a)*r
  banner(x,h*.42+yard,z,h*1.05,h,3,-a,'9fb39a',.42+random()*.24)
 }
 for(let i=0;i<30;i++){const a=i/30*2*PI;banner(sin(a)*36,3.9,4+cos(a)*36,10,9.4,3,-a,'9fb39a',.36)}
 for(let i=0;i<17;i++){const x=-9.3+i*.86;if(x<-1.6||x>1.7&&x<4.9)bush(x,yard,.66+i%2*.14,.46,.72+random()*.34,3,.72)}

 // Main floor. Colours and finishes are illustrative.
 const cream=tex(8,'f3ead6',1.7),leaf=tex(8,'c6ceb6',1.7),butter=tex(8,'f6edcb',1.7),oak=tex(3,'e6d3c2',1.9),slate=tex(15,'c5c0b6',1.5),lino=tex(5,'c4d3c8',1.7)
 const rust=tex(8,'a9603f',.9),teal=tex(8,'50797c',.9),olive=tex(8,'7d8155',.9),mustard=tex(8,'c49a45',.9),leather=tex(8,'9a2e28',.7),cord=tex(8,'775539',.4),drape=tex(8,'cdbb93',.6)
 layer(0,0,0,H)
 deck(-E,-2.3,E,0,slate);deck(-1.06,-4.22,E,-2.3,slate)
 across(-E,E,0,[[-.58,.58]],cream,1);along(-E,-2.3,0,[],cream);across(-1.06,-E,-2.3,[],cream)
 along(-1.06,-4.22,0,[[-3.3,-2.4]],[cream,butter]);along(E,-4.22,0,[[-3.65,-2.75]],[leaf,cream])
 across(-1.06,E,-4.22,[[-.96,.58,2.2]],cream)
 shut(-E,-1.4,1,.74,1.98);rug(0,-1.75,.86,2.2,rust,'5a4031');ceiling(0,-1.5,2.2,.15,.7);lamp(-.2,2.1,-3.3,.7,'ffdaac',3.2)
 table(.51,-1.62,1,.72,.24,.78);light(.51,-1.62,.78,{m:'7c5a3f',r:.11,tall:.24,power:.35,range:2.2});painting(.6,1.62,-1.62,.6,.46,-2)
 {// The doctor's bag, standing on its end with its contents spilled
  const p=place(.37,-3.96);p.box(0,0,0,.24,.44,.28,'2a2523');p.box(0,.05,.145,.2,.34,.012,'3b322d');p.box(.13,.17,0,.03,.12,.05,'1d1918');p.box(-.13,.03,.02,.015,.38,.2,'6d5a4a')
  for(const [a,d,r,h,m] of [[-.22,.12,.022,.06,'c9d6d3'],[-.3,-.03,.018,.05,'8a5a3a'],[-.17,-.09,.03,.03,linen],[-.36,.1,.02,.055,'c9d6d3']])p.cyl(a,0,d,r,h,m,8)
  p.box(-.27,0,.2,.12,.03,.07,linen);p.rod([-.4,.01,-.12],[-.16,.01,.02],.008,iron);p.block(0,0,.28,.3)}

 // One L-shaped room, for living and dining. The day bed stood beside the stairs.
 deck(W,-7.82,-3,-4.22,oak);deck(-3,-7.82,E,-4.22,oak);deck(W,-4.22,-6.3,0,oak)
 along(W,-7.82,0,[],cream);across(W,-6.3,0,[],cream,1);across(W,E,-7.82,[[-2.75,-1.8]],cream);along(E,-7.82,-4.22,[],cream,1)
 across(-6.3,-1.06,-4.22,[],[butter,cream]);along(-6.3,-4.22,0,[[-1.18,-.28]],cream);along(-5.1,-4.22,0,[[-1.18,-.28]],[butter,cream])
 {const p=place(-6.36,-3.22,3)
  p.box(0,.07,.47,1.98,.2,.92,walnut);p.box(0,.27,.47,1.94,.2,.88,olive);for(const a of [-.62,0,.62])p.box(a,.47,.13,.58,.34,.2,olive)
  p.box(-.76,.47,.52,.36,.12,.56,linen);p.box(.74,.47,.54,.4,.055,.46,cord);p.box(.74,.525,.56,.36,.02,.3,tex(8,'68492f',.4));p.block(0,.47,2,.94)}
 {// A print of a sailing boat over the day bed
  const p=place(-6.36,-3.2,3),sail=(...q)=>{const v=q.map(([a,t])=>[-6.402,t,-3.2+a]);face([...v,v[2]],china)}
  p.box(0,1.34,.02,1,.7,.03,walnut);p.sheet(0,1.38,.037,.92,.62,'c3d6db');p.sheet(0,1.38,.039,.92,.18,'5d8794');p.sheet(.02,1.5,.041,.32,.05,'8c4a3a')
  sail([.03,1.57],[.19,1.57],[.03,1.93]);sail([-.14,1.57],[.01,1.57],[.01,1.87])}
 television(-5.5,-7.76,0,{w:.72});sofa(-9.02,-7.72,0,.92,teal,{seats:1})
 table(-8.24,-7.5,0,.44,.44,.56);box(-8.24,.56,-7.52,.3,.18,.15,tex(4,'8a5a45',.8));box(-8.29,.59,-7.44,.15,.1,.012,'d9c79c');cyl(-8.15,.62,-7.44,.03,.012,gold,10)
 for(const [x,m] of [[-6.5,rust],[-5.42,mustard]])sofa(x,-4.86,2,.88,m,{seats:1})
 rug(-6.2,-6.05,3.5,2.1,olive,'d5c69d');rug(-8.35,-3.1,1.5,2.3,rust,'d5c69d')
 sofa(-9.57,-4.7,1,.82,mustard,{seats:1});sofa(-9.57,-2.2,1,.82,teal,{seats:1});table(-9.32,-3.44,0,.42,.6,.56);light(-9.32,-3.44,.56,{m:'9a5c4c',power:1.05,range:3.6})
 floorLamp(-9.3,-6.3,{power:1.05,range:3.8});floorLamp(-4.62,-4.52,{power:.95})
 sash(-7.35,-7.82,0,2.2,.8,1.35,{cols:6,rows:3,drapes:drape,light:.6});for(const z of [-5.62,-3.32])sash(W,z,1,.9,.82,1.35,{light:.6})
 sash(-7.35,0,2,1.7,.98,1.2,{cols:6,rows:3,light:.6});shut(-5.7,-4.22,2,.72,1.98)
 {// The corner fireplace, set across the angle of the walls
  const pt=(d,a)=>[-8.94+(d+a)*.7071,-.69+(a-d)*.7071],front=(d,w,t,h,m)=>{const [x,z]=pt(d,w/2),[X,Z]=pt(d,-w/2);panel(x,t,z,X,t+h,Z,m)}
  const flat=(d,D,w,t,m)=>face([[D,w/2],[D,-w/2],[d,-w/2],[d,w/2]].map(q=>{const [x,z]=pt(...q);return [x,t,z]}),m)
  front(0,1.78,0,H,cream);front(.07,1.42,0,1.16,tex(1,'e7cdbf',1.6));front(.076,.82,0,.72,'211c1b');front(.26,1.62,1.16,.07,walnut);flat(0,.26,1.62,1.23,walnut);flat(.05,.5,1.5,.02,brick)
  front(.03,.86,1.46,.66,gold);front(.036,.76,1.51,.56,tex(14,'fff2e2',0));cyl(...pt(.14,.56).toSpliced(1,0,1.23),.05,.2,'7f9b8c',9,.07);cyl(...pt(.14,-.56).toSpliced(1,0,1.23),.045,.16,'b9763f',9,.05)
  obstacle(-9.05,-.6,1.06,1.1);lamp(-8,2.2,-1.4,.55,'ffd9ad',3.4)}
 {// The desk by the porch door. Its lid rested on the back of a chair.
  const p=place(-3.6,-7.76)
  p.box(0,.05,.2,1.08,.75,.4,walnut);p.box(0,.8,.13,1.08,.42,.26,walnut);p.box(0,1.22,.14,1.14,.04,.3,walnut);p.sheet(0,.86,.262,.98,.33,'3a2a22')
  for(let i=1;i<6;i++)p.box(-.49+i*.163,.86,.262,.012,.33,.01,walnut);p.box(0,1.02,.262,.98,.012,.01,walnut);p.box(0,.835,.5,1,.022,.5,walnut)
  for(const [t,out] of [[.1,.05],[.33,.12],[.56,.08]]){p.box(0,t,.4+out/2,1,.21,out,walnut);for(const s of [-.3,.3])p.box(s,t+.09,.41+out,.08,.02,.018,gold)}
  for(const [a,w] of [[-.34,.09],[-.1,.12],[.2,.08],[.38,.1]])p.box(a,.86,.2,w,.12,.1,linen);p.block(0,.24,1.1,.5)}
 sofa(-3.6,-7.02,0,.84,rust,{seats:1});for(const [x,z,k] of [[-2.96,-7.35,0],[-3.02,-7.05,1],[-2.9,-6.8,0],[-4.28,-7.2,1],[-3.05,-7.62,1]])paper(x,z,.2,.13,.02+random()*.004,linen,k)
 rug(.05,-6.25,1.7,2.4,teal,'d5c69d');table(.1,-6.25,0,.94,1.5,.76);for(const [x,z,k] of [[-.66,-6.62,1],[-.66,-5.88,1],[.1,-7.22,0],[.1,-5.28,2]])chair(x,z,k,walnut,mustard)
 cyl(.1,.76,-6.25,.17,.07,'7f9b8c',14,.24);for(const [a,d,m] of [[-.07,.03,'c96a3b'],[.06,.05,'c7a13d'],[.01,-.07,'8f3b30']])cyl(.1+a,.82,-6.25+d,.05,.08,m,8,.045)
 drawers(-.82,-7.76,0,1.24,.86,{rows:3,cols:2,d:.42});for(const [a,h] of [[-.4,.2],[.38,.26]])cyl(-.82+a,.86,-7.52,.06,h,steel,8,.03);painting(-.82,1.62,-7.73,.9,.6)
 sash(E,-6.25,3,1.5,.85,1.3,{cols:4,rows:3,drapes:drape,light:.6});ceiling(.1,-6.25,1.92,.26,1.6)
 shelves(-2.4,-4.28,2,1.7,{h:1.12,rows:3,m:walnut,depth:.28});painting(-2.4,1.72,-4.31,1.2,.72,-1);light(-3,-4.44,1.12,{m:'c9a98f',r:.13,tall:.22,power:.7,range:2.8})
 {// The lake door stood half open
  const p=place(-1.77,-7.32,1);p.box(0,.01,0,.86,2.1,.04,'ece4d3');for(const s of [-1,1]){p.box(0,.18,s*.022,.62,.7,.008,tex(8,'d9cfbb',1));p.box(0,1.04,s*.022,.62,.9,.008,lit('46567c',.9))};p.cyl(.36,.98,.05,.025,.05,gold,7);p.block(0,0,.88,.05)}
 lamp(-6.6,2.4,-6.2,1.05,'ffd9ad',5);lamp(-2.4,2.4,-5.8,1.3,'ffd9ad',4.8);lamp(-7.9,2.3,-3,.8,'ffd9ad',4.2)

 // Stairs. The house had a landing three steps up, entered from both rooms.
 deck(-6.3,stair.start,-5.1,0,oak);deck(-6.3,stair.end,-5.1,stair.start,null,0);across(-6.3,-5.1,0,[],cream,1)
 flight(stair,H,{carpet:olive,tread:tex(4,'d9b48f',1.3),rails:[stair.r-.07]});lamp(-5.7,2.1,-.75,.6,'ffdcb0',2.8)

 // Kitchen
 deck(-5.1,-4.22,-1.06,0,lino);across(-5.1,-1.06,0,[],butter,1)
 counter(-2.85,-.06,2,3,{sink:0});sash(-2.95,0,2,2,1.08,1.08,{cols:6,rows:3,light:.7});cabinet(-1.46,0,2,.66)
 range(-2.72,-4.16,0,{w:1});counter(-3.72,-4.16,0,.9);cabinet(-3.72,-4.22,0,.9);counter(-1.78,-4.16,0,.8);cabinet(-1.78,-4.22,0,.8);fridge(-1.12,-1.5,3)
 table(-3.3,-2.25,0,1.2,.82,.76,tex(8,'e9e3d2',.8));for(const [x,z,k] of [[-3.58,-2.92,0],[-3,-2.92,0],[-3.3,-1.6,2],[-4.14,-2.25,1]])chair(x,z,k,steel,leather)
 for(const [a,d] of [[-.3,-.18],[.28,-.18],[.02,.2]]){cyl(-3.3+a,.762,-2.25+d,.11,.012,china,14,.13);cyl(-3.3+a+.17,.762,-2.25+d-.03,.03,.09,'d6e4e6',9,.035)}
 cyl(-1.6,.9,-3.86,.08,.16,china,12,.07);cyl(-3.9,.9,-3.86,.07,.2,'b8553c',12);cyl(-3.66,.9,-3.84,.06,.16,'b8553c',12)
 {const p=place(-5.1,-2.6,1);p.cyl(0,1.94,.09,.15,.012,china,16);p.box(0,1.87,.085,.32,.32,.03,leather);p.sheet(0,1.89,.105,.27,.28,china);p.box(.02,2.02,.11,.012,.1,.006,iron);p.box(-.03,2.02,.11,.08,.012,.006,iron)}
 ceiling(-3.2,-2.2,2.2,.24,1.75);lamp(-1.9,2,-1.3,.6,'fff0d2',3);lamp(-4.5,2.1,-.9,.5,'fff0d2',2.8)

 // Study. All but one of the desk's drawers were on the floor.
 deck(E,-4.22,4.92,-2.48,oak);deck(1.75,-2.48,4.92,0,oak)
 across(E,4.92,-4.22,[],leaf);along(4.92,-4.22,0,[],leaf,1);across(1.75,4.92,0,[],leaf,1);across(E,1.75,-2.48,[],leaf);along(1.75,-2.48,0,[],leaf);shut(1.75,-1.3,1,.68,1.98)
 sash(2.02,-4.22,0,.95,.86,1.3,{drapes:drape,light:.6});sash(4.92,-2.95,3,.7,.86,1.3,{light:.6});sash(3.35,0,2,1.25,.95,1.2,{cols:4,rows:3,light:.6});shelves(3.86,-4.16,0,1.6,{h:2.2,rows:5,m:walnut})
 {const p=place(3.72,-1.3)
  p.box(0,.72,0,1.76,.045,.84,walnut);p.box(0,.6,-.38,1.7,.12,.03,walnut);p.sheet(0,.6,-.397,.1,.05,gold)
  for(const s of [-1,1]){
   p.box(s*.62,.05,-.395,.46,.66,.03,walnut);for(const q of [-.23,.23])p.box(s*.62+q,.05,0,.025,.66,.78,walnut);p.box(s*.62,.05,0,.46,.025,.78,walnut)
   for(let i=0;i<3;i++){const t=.08+i*.215;p.box(s*.62,t+.198,.36,.44,.014,.04,walnut);if(s<0||i)p.sheet(s*.62,t,.3,.43,.2,'2b201b')}
  }
  p.box(.62,.08,.37,.43,.19,.04,walnut);p.box(.62,.17,.4,.09,.02,.02,gold)
  for(const [a,t,w,h,m] of [[-.62,.765,.24,.045,'6b3b34'],[-.6,.81,.22,.04,'2d4141'],[-.63,.85,.23,.035,'8d7350']])p.box(a,t,-.1,w,h,.3,m)
  p.box(.52,.765,-.18,.24,.05,.1,walnut);for(const a of [-.07,0,.07]){p.cyl(.52+a,.81,-.18,.022,.05,'5b3422',8);p.rod([.52+a,.84,-.18],[.52+a,.9,-.09],.008,'2b2320')}
  p.block(0,0,1.78,.86)}
 paper(3.66,-1.16,.3,.4,.767);paper(3.3,-1.02,.2,.27,.767);telephone(4.36,-1.42,.765);light(3.05,-1.52,.765,{m:'4e6a52',r:.16,power:1.15,range:3.6});chair(3.72,-.6,2,walnut,leather)
 for(const [x,z,k,t] of [[2.5,-1.92,0,0],[2.36,-1.36,1,0],[2.52,-.82,0,0],[4.56,-.4,0,0],[4.56,-.4,1,.15]]){
  const p=place(x,z,k);p.box(0,t,0,.42,.012,.5,maple);for(const s of [-1,1]){p.box(s*.204,t,0,.014,.14,.5,maple);p.box(0,t,s*.244,.42,.14,.014,s>0?walnut:maple)}
  p.box(-.06,t+.012,-.05,.24,.05,.3,linen);if(!t)p.block(0,0,.44,.52)}
 box(2.95,0,-.42,.42,.2,.2,'41604a');box(2.95,.2,-.42,.43,.02,.21,'35503d');obstacle(2.95,-.42,.42,.2)
 sofa(4.78,-2.96,3,.98,leather,{seats:1});floorLamp(4.58,-2.12,{power:.62,range:3.8});rug(3.1,-2.75,2.2,1.5,tex(8,'46566d',.9),'8a4338')
 ceiling(2.9,-2.4,2.22,.17,.95);lamp(1.6,2.1,-3.4,.6,'ffd9ad',3)

 // The porch, screened on three sides
 deck(W,-11.48,E,-7.82,tex(3,'aab4b1',1.8))
 const paint='f2f1e8'
 for(const [x,z,X,Z] of [[W,-11.48,W,-7.88],[W,-11.48,-2.75,-11.48],[-1.8,-11.48,E,-11.48],[E,-11.48,E,-7.88]]){
  const u=(x+X)/2,v=(z+Z)/2,w=X-x,d=Z-z
  box(u,0,v,w||.08,.56,d||.08,paint);box(u,.56,v,w?w+.1:.16,.045,d?d+.1:.16,paint);box(u,2.32,v,w||.1,H-2.32,d||.1,paint)
  obstacle(u,v,w||.12,d||.12);api.walls.push([x,z,X,Z,0])
  const n=Math.round((w||d)/1.35);for(let i=0;i<=n;i++)box(x+w*i/n,.56,z+d*i/n,.085,1.78,.085,paint)
 }
 box(-2.275,2.32,-11.48,.95,H-2.32,.1,paint);obstacle(-2.275,-11.48,.95,.12)
 {const p=place(-1.8,-11.94,1);for(const [t,h] of [[.02,.2],[1,.08],[2.02,.1]])p.box(0,t,0,.86,h,.035,paint);for(const s of [-.4,.4])p.box(s,.02,0,.07,2.1,.035,paint)}
 for(const [x,X] of [[W,-2.86],[-1.69,E]])boards((x+X)/2,-7.9,2,X-x,.17,2.5)
 outside(-7.35,.8,-7.92,2.2,1.35,{k:2,cols:6,rows:3,glass:warm});lamp(-7.35,1.5,-8.7,.5,'ffb962',2.6)
 table(-5.4,-9.7,0,1.6,.92,.74,paint);box(-5.4,.742,-9.7,1.64,.008,.96,tex(8,'b9cfcf',.8))
 for(const s of [-1,1])for(const a of [-.4,.4]){
  chair(-5.4+a,-9.7+s*.72,s>0?2:0,paint,teal);cyl(-5.4+a,.752,-9.7+s*.29,.12,.012,china,14,.14);cyl(-5.4+a+.18,.752,-9.7+s*.2,.03,.1,'d6e4e6',9,.036)}
 cyl(-5.4,.752,-9.7,.12,.035,steel,14,.14);cyl(-5.4,.782,-9.7,.125,.02,'c78d4d',14);light(-4.82,-9.7,.75,{m:'9a5c4c',r:.12,tall:.2,power:.9,range:3.2})
 sofa(-9.5,-9.5,1,1.8,teal,{seats:3,skirt:false});table(-8.35,-9.5,0,.5,.8,.42,paint);sofa(.55,-9.7,3,1.7,teal,{seats:2,skirt:false});table(.24,-8.4,0,.5,.5,.5,paint);bush(.24,.5,-8.4,.24,.5,5,.9)
 for(const [x,m] of [[-8.98,mustard],[-3.85,rust]])sofa(x,-11.32,0,.82,m,{seats:1,skirt:false})
 ceiling(-5.4,-9.7,2.24,.16,.95);lamp(-1.6,2.1,-9.5,.7,'ffd2a0',3.8);lamp(-8.4,2.1,-9.7,.5,'ffd2a0',3.4)

 // What the porch looks out on: the lawn, the bank above the beach, and Lake Erie
 const grass=tex(9,'5c7a55',2.4,.62),water=[[-9,-1.6,'23395a'],[-1.6,0,'2a4366'],[0,.8,'365372'],[.8,1.25,'4d6784'],[1.25,1.54,'7587a0']]
 for(const [x,z,X,Z] of [[-44,-24,34,-11.53],[-44,-11.53,-9.7,14],[E+.06,-11.53,34,-4.3]])floor(x,z,X,Z,-.42,grass)
 for(const [t,T,c] of water){const m=lit(c,.95);panel(-49,t,-46,49,T,-46,m);panel(-49,t,-14,-49,T,-46,m);panel(49,t,-46,49,T,-14,m)}
 for(const [x,z,h] of [[-11.8,-17.6,11],[1.8,-19.5,11.5],[-19,-13.5,12],[8.8,-15.6,11],[-24,-20.5,12],[15.5,-20.5,12],[-17.5,-6.6,10],[18.5,-11,10]])leafy(x,z,h,-.42,{light:.6})
 for(let i=0;i<30;i++){const x=-34+i*2.2;if(x<-9.5||x>-.5)bush(x,-.5,-23.4+random(),1.2,1.1+random()*.9,3,.5)}
 for(let i=0;i<9;i++){banner(-22-i%2*4,3,6-i*2.7,8,8,3,PI/2,'9fb39a',.42);if(i<6)banner(21+i%2*4,3,-5-i*2.6,8,8,3,-PI/2,'9fb39a',.4)}
 for(let i=0;i<5;i++)banner(-12-i*3.4,3,9+i%2*3,8,8,3,0,'9fb39a',.42)
 // The backs of the study wing, the gate and the garage, at dusk
 const dusk={m:tex(8,'a9a5a9',1.6,.9),shade:lit('77747d',.9)},rear=(x,X,line)=>line.slice(1).forEach((q,i)=>{const p=line[i];shingles([X,p[1],p[0]],[x,p[1],p[0]],[x,q[1],q[0]],[X,q[1],q[0]],5)})
 boards(2.82,-4.3,2,4.2,-.42,2.66,dusk);outside(2.02,.86,-4.31,.95,1.3,{k:2,rows:4,glass:warm});rear(.78,5.22,[[-4.56,2.68],[-3.5,4.61],[-2.11,5.36]])
 box(5.84,-.42,-4.3,1.84,2.17,.06,tex(13,'6d6570',1.1,.8))
 boards(6.75,-7.5,3,t=>2*(t<2.68?3.2:t<5.05?3.2-(t-2.68)/2.37:2.2*(6.2-t)/1.15),-.42,6.19,dusk);boards(10.72,-10.7,2,7.95,-.42,2.68,dusk);rear(6.55,14.9,[[-11,2.68],[-9.7,5.05],[-7.5,6.2]])
 for(const s of [-1,1]){beam([6.6,2.68,-7.5+s*3.5],[6.6,5.08,-7.5+s*2.22],.07,'a9a5a9',4);beam([6.6,5.08,-7.5+s*2.22],[6.6,6.24,-7.5],.07,'a9a5a9',4)}
 for(const t of [.95,3.3])outside(6.72,t,-7.5,.9,1.15,{k:3,cols:2,rows:3,glass:dim})
 for(let i=0;i<4;i++)bush(1.3+i*.95,-.42,-5.05,.5,1+random()*.3,3,.55)
 for(const s of [-1,1]){for(const z of [-22.2,-23.6])box(-3+s*.62,-.42,z,.09,.95,.09,paint);box(-3+s*.62,.42,-22.9,.07,.07,1.6,paint)}
 glow(-41,4,-40,17,'ff9a5c',.5);glow(-41,2.2,-40,8,'ffc07a',.4)

 // Upstairs
 const blue=tex(8,'dbe3e6',1.7),mint=tex(8,'dbe5d2',1.7),peach=tex(8,'f1e0cd',1.7),muslin=tex(8,'f4ead6',.5)
 layer(0,1,H,2.36)
 deck(-6.3,-4.54,-.5,stair.end,oak);deck(-6.3,stair.end,-5.1,stair.start,null)
 along(-6.3,-4.54,-.45,[[-4.46,-3.56]],[cream,peach]);along(-5.1,stair.end,stair.start,[],cream);across(-6.3,-5.1,stair.start,[],cream);across(-5.1,-.5,stair.end,[],cream);along(-.5,-4.54,stair.end,[],cream)
 across(W,-6.3,-4.54,[],[peach,blue]);across(-6.3,-4.39,-4.54,[[-5.95,-5.05]],[cream,blue]);across(-4.39,-3.58,-4.54,[],cream);across(-3.58,E,-4.54,[[-3.3,-2.4]],[cream,mint])
 shut(-3.3,stair.end,2,.72,1.96);shut(-.5,-4.01,3,.74,1.96);rug(-3.2,-4.01,4.4,.7,rust,'5a4031')
 table(-1.3,-4.33,0,.62,.28,.74);light(-1.3,-4.33,.74,{m:'c9a98f',r:.13,tall:.24,power:.7,range:2.8});ceiling(-3.9,-4,H+1.94,.14,1);painting(-4.2,H+1.5,-3.58,.7,.5,-1)

 // The Sheppards' bedroom, with her bed nearest the door and the shades drawn
 deck(W,-7.6,-4.39,-4.54,oak);along(W,-7.6,-4.54,[],blue);across(W,-4.39,-7.6,[],blue);along(-4.39,-7.6,-4.54,[],blue)
 for(const [x,blind] of [[-8.15,1],[-7.05,1],[-5.95,.86]])sash(x,-7.6,0,.92,.72,1.2,{cols:2,rows:2,blind,light:.4});sash(W,-5.3,1,.8,.8,1.2,{cols:2,rows:2,blind:1,light:.3})
 for(const x of [-8.28,-6.78]){
  bed(x,-4.61,2,.98,'e4dcc6',{m:walnut,foot:.66});for(const s of [-1,1])for(const z of [-4.66,-6.67]){cyl(x+s*.47,H,z,.036,1.5,walnut,8);cyl(x+s*.47,H+1.5,z,.045,.08,walnut,8,.012)}}
 table(-7.53,-4.86,0,.42,.42,.6);light(-7.42,-4.76,.6,{m:'8fa3a6',r:.13,tall:.24,power:1,range:3.6});telephone(-7.61,-4.94,.6,2)
 drawers(-9.57,-6.55,1,1.2,.92,{rows:4,cols:2,m:maple});{const p=place(-9.57,-6.55,1);p.box(0,1.02,.05,.8,.72,.035,maple);p.sheet(0,1.06,.07,.72,.64,lit('aebcc0',.8))}
 {const p=place(-9.57,-5.27,1);p.box(0,0,.3,1.16,.42,.58,maple);p.box(0,.42,.3,1.2,.09,.62,tex(8,'8fa3a6',.6));p.block(0,.3,1.2,.62)}
 shut(-4.39,-5.35,3,.72,1.96);rug(-7.5,-7.05,3,.8,tex(8,'b7c4c2',.8),'8fa09f')
 {// A rocking chair by the lake windows
  const p=place(-4.92,-7.12,3);for(const s of [-1,1]){p.rod([s*.22,.05,-.32],[s*.22,.02,0],.018,walnut);p.rod([s*.22,.02,0],[s*.22,.05,.34],.018,walnut);p.box(s*.21,.04,-.18,.036,1.02,.036,walnut);p.box(s*.21,.04,.2,.036,.6,.036,walnut);p.box(s*.22,.62,.02,.06,.03,.46,walnut)}
  p.box(0,.4,.02,.46,.05,.44,walnut);for(let i=0;i<5;i++)p.box(-.14+i*.07,.45,-.18,.025,.5,.018,walnut);p.box(0,.94,-.18,.44,.1,.03,walnut);p.block(0,0,.5,.66)}
 ceiling(-6.6,-6.3,H+1.96,.17,1.05);lamp(-5.2,H+1.9,-6.6,.5,'ffe0b8',3.2)

 // Their son's room
 deck(-3.58,-7.6,E,-4.54,oak);along(-3.58,-7.6,-4.54,[],mint);across(-3.58,E,-7.6,[],mint);along(E,-7.6,-4.54,[],mint,1)
 sash(-1.95,-7.6,0,2.06,.72,1.2,{cols:4,rows:2,drapes:muslin,light:.8});sash(E,-6.1,3,.86,.76,1.2,{cols:2,rows:2,light:.5})
 bed(.02,-4.6,2,.98,tex(8,'8c4a3a',.8),{m:maple,foot:.56,head:.92});table(-.86,-4.84,0,.44,.44,.56,maple);light(-.86,-4.84,.56,{m:'46566d',r:.13,tall:.22,power:.95,range:3.4})
 rug(-1.7,-6.1,2,1.5,tex(8,'52708a',.9),'d5c69d');drawers(-3.52,-6.4,1,.9,.86,{rows:3,m:maple})
 {const p=place(-2,-7.5);p.box(0,0,.42,.9,.4,.42,maple);p.box(0,.4,.42,.94,.03,.46,'50797c');p.block(0,.42,.94,.46)
  for(const [a,t,d,s,m] of [[.62,0,1,.1,'b8553c'],[.76,0,.94,.1,'c49a45'],[.69,.1,.97,.1,'50797c'],[-.3,0,1.05,.1,'7d8155']])p.box(a,t,d,s,s,s,m)
  p.box(-.2,.43,.42,.26,.03,.09,walnut);p.rod([-.2,.46,.42],[-.2,.74,.42],.008,walnut);p.sheet(-.13,.48,.42,.13,.22,linen);p.cyl(.28,.43,.4,.075,.13,'c49a45',12)}
 painting(-3.49,H+1.5,-6.4,.7,.5,2);ceiling(-1.5,-6,H+1.96,.17,1.1);lamp(-.2,H+1.8,-6.8,.5,'ffe0b8',3)

 // Spare bedroom
 deck(W,-4.54,-6.3,-.45,oak);along(W,-4.54,-.45,[],peach);across(W,-6.3,-.45,[],peach,1)
 for(const x of [-8.9,-7.9,-6.9])sash(x,-.45,2,.8,.8,1.15,{cols:2,rows:2,light:.4});sash(W,-2.1,1,.86,.8,1.15,{cols:2,rows:2,light:.4})
 bed(-8.1,-4.48,0,1.4,tex(8,'93a58f',.8),{foot:.6});table(-9.18,-4.2,0,.44,.44,.58);light(-9.18,-4.2,.58,{m:'c9a98f',power:.95,range:3.6})
 drawers(-6.36,-2,3,1.1,.9,{rows:4,cols:2});{const p=place(-6.36,-2,3);p.box(0,1,.05,.76,.7,.035,walnut);p.sheet(0,1.04,.07,.68,.62,lit('b9b4a8',.84))}
 rug(-7.9,-1.65,2,1.2,tex(8,'c98f86',.9),'e2d3b8');sofa(-9.5,-1.15,1,.78,tex(8,'93a58f',.8),{seats:1});ceiling(-7.7,-2.2,H+1.96,.17,1.1)
}
