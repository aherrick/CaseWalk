// The Paine house, after the FBI's plan, the measurements taken in the house in March 1964
// and the National Register nomination. It faces the street to the south. Furniture that
// the witnesses placed stands where they put it. The rest is illustrative.
import {modern} from './modern.mjs'
export function paine(api,{height:H}){
 const {box,beam,cyl,face,floor,panel,frame,hinged,deck,obstacle,banner,bush,lamp,glow,painting,tex,lit,random,gold,dark}=api
 const stain=tex(8,'ad6a3a',1.6),kit=modern(api,{pane:lit('d5e2e6',1),trim:'f1ede1',day:'eef3f4',casing:stain}),{layer,place,ceiling,across,along,sash,sofa,table,chair,light,bed,crib,drawers,rug,paper,counter,cabinet,range,fridge,television,telephone,tub,basin,toilet,outside,boards,tree,walnut,maple,iron,steel,china,linen}=kit
 const {sin,cos,PI,hypot,round,max}=Math
 // Walls, from west to east and from the back of the house to the garage door
 const W=-3.97,M=-.65,K=4,L=4.55,B=5.69,E=9.49,N=-7.96,S=-4.08,G=2.7
 const lawn=-.14,white='f3f1e6',pale=tex(8,'efeddd',1.6),concrete=tex(6,'dad5c9',2.4),glass=lit('62727a',.9),card=['c79f6c','b98f5d','d0ab7b','bd9868']
 const shingles=(a,b,c,d,n=6)=>kit.slope(a,b,c,d,n,['cbc6bf','d8d3ca','c0bbb4','dfdad1'],2.9)
 const carton=(x,y,z,w,h,d,mark)=>{box(x,y,z,w,h,d,tex(8,card[round(random()*3)],.7));floor(x-w/2,z-.03,x+w/2,z+.03,y+h+.004,'dcc79c');if(mark)box(x,y+h*.3,z,w*.6,h*.3,d+.006,mark)}
 // Knotty pine boards stand upright. The first point is on the left, seen from the room.
 function pine(x,z,X,Z,t=0,T=H,m='ffe0ae'){
  const s=2.5,d=hypot(X-x,Z-z),q=random()
  face([[x,t,z],[X,t,Z],[X,T,Z],[x,T,z]],tex(3,m,s),[[t/s+q,0],[t/s+q,d/s],[T/s+q,d/s],[T/s+q,0]])
 }
 const oak=(x,z,h,at)=>tree(x,z,h,at,{twigs:'c4ab96',lean:.5,m:tex(13,'b7a08e',1.6)})
 // A neighbor's house, seen from the side that k faces: 1 is the street, -1 the yard
 function ranch(x,z,w,d,m,k=1,at=lawn){
  const a=x-k*w/2,b=x+k*w/2,back=z-k*d,r=k*.4,e=at+2.5
  panel(a,at,z,b,e,z,m);panel(b,at,z,b,e,back,m);panel(a,at,back,a,e,z,m)
  const top=z-k*d/2;shingles([a-r,e-.05,z+r],[b+r,e-.05,z+r],[b+r,e+1,top],[a-r,e+1,top],3);shingles([b+r,e-.05,back-r],[a-r,e-.05,back-r],[a-r,e+1,top],[b+r,e+1,top],3)
  for(const x of [a,b])face([[x,e,z],[x,e,back],[x,e+.93,top],[x,e+.93,top]],m)
  for(const u of [-.3,.08])outside(x+k*w*u,at+.95,z+k*.03,1.5,1.15,{k:k>0?0:2,cols:3,rows:2,glass})
  box(x+k*w*.32,at,z+k*.03,2.3,2.1,.06,white)
 }
 // Distant trees stand in front of a low dark bank, so no sky shows under them.
 const bank=(x,z,r,at,from,to)=>{const n=16,p=i=>{const a=from+(to-from)*i/n;return [x+sin(a)*r,z+cos(a)*r]};for(let i=0;i<n;i++){const [u,v]=p(i),[U,V]=p(i+1);panel(u,at,v,U,at+1.5,V,lit('6a6f55',.8))}}
 function fence(x,z,X,Z,at){
  const n=round(hypot(X-x,Z-z)/2.9)
  for(let i=0;i<=n;i++){const u=x+(X-x)*i/n,v=z+(Z-z)*i/n;beam([u,at,v],[u,at+1.56,v],.028,'aeb3b1',4,.028,false)}
  for(const [t,r] of [[1.52,.022],[1.02,.007],[.52,.007],[.06,.007]])beam([x,at+t,z],[X,at+t,Z],r,'a9aeac',t>1.5?4:3,r,false)
 }

 // Grounds, with the street, the drive and the concrete ditch beside it
 floor(-46,-14,46,46,lawn,tex(9,'a9a468',2.24))
 floor(-46,15.2,46,23.2,lawn+.014,tex(6,'908e8b',2.2));floor(-46,13.1,46,14.3,lawn+.024,concrete);for(const z of [15.12,23.28])box(0,lawn,z,92,.1,.16,concrete)
 floor(W,G,-.5,15.1,lawn+.03,concrete);face([[-.87,lawn+.034,5.34],[1.78,lawn+.034,2.6],[1.78,lawn+.034,.1],[-.87,lawn+.034,.1]],concrete,[[0,2],[1,1],[1,0],[0,0]])
 for(const z of [5.7,8.8,11.9])floor(W,z,-.5,z+.03,lawn+.034,'8f8a7e')
 floor(-7.3,-14,-5.3,15.1,lawn+.02,tex(6,'b5b0a4',1.8));for(const x of [-7.35,-5.25])box(x,lawn,.5,.14,.2,29,concrete)
 box(.45,lawn,1.55,2.4,-lawn-.004,3.1,concrete)

 // The front, in wide lapped boards over a skirt of pink brick
 const siding={m:pale,shade:'b9b8a8',course:.2},pink=tex(15,'e7aaa2',.95)
 boards((.585+E)/2,.1,0,E-.585,lawn,2.58,siding);boards(0,.1,0,1.17,2.3,2.5,siding);box(E+.01,-.1,.12,.1,2.6,.08,white)
 box(6.98,lawn,.2,5.16,.76,.16,pink);box(6.98,.62,.21,5.2,.06,.24,pink)
 for(let i=0;i<22;i++)box(4.6+random()*4.7,lawn+.04+round(random()*8)*.074,.285,.2,.06,.03,pink)
 outside(2.92,.4,.12,2.6,1.66,{cols:3,rows:3,glass});outside(7.3,.7,.12,1.09,1.42,{cols:1,rows:4,glass})
 for(const [x,w,t,h] of [[1.86,.4,.42,1.62],[3.98,.4,.42,1.62],[7.3,1,1.62,.48]])panel(x-w/2,t,.176,x+w/2,t+h,.176,tex(8,'ded3b8',.6))
 box(.87,1.14,.18,.17,.27,.1,'2f2d2f')
 // The garage stands forward of the front door
 for(const [x,X] of [[W-.06,-3.6],[-1.06,M+.1]])boards((x+X)/2,G+.1,0,X-x,lawn,2.5,siding);boards(-2.33,G+.1,0,2.54,2.14,2.5,siding)
 boards(M+.1,G/2+.05,1,G,-.06,2.5,siding);box(M+.08,-.08,G+.1,.1,2.58,.1,white)
 boards(-2.33,G+.07,0,2.46,-.1,2.06,{m:tex(8,'f7f5ec',1.6),shade:'bfbdb0',course:.27})
 for(const s of [-1,1])box(-2.33+s*1.29,-.1,G+.13,.12,2.24,.08,'c9c7b6');box(-2.33,2.06,G+.13,2.7,.12,.08,'c9c7b6');box(-2.33,.62,G+.13,.16,.03,.05,steel)

 // Low roofs: a ridge along the house, and a hip over the garage and the porch
 const eave=2.46,ridge=3.6,left=-4.4,right=1.67,mid=(left+right)/2,hip=3.27
 shingles([W-.35,eave,.62],[E+.36,eave,.62],[E+.36,ridge,-3.98],[W-.35,ridge,-3.98],9)
 {const t=eave+.756,near=hip-(right-left)/2,far=.62-3.02
  shingles([left,eave,hip],[right,eave,hip],[mid,t,near],[mid,t,near],6)
  face([[right,eave,hip],[right,eave,.6],[mid,t,far],[mid,t,near]],tex(2,'d2cdc5',2.9));face([[left,eave,.6],[left,eave,hip],[mid,t,near],[mid,t,far]],tex(2,'d2cdc5',2.9))}
 for(const [a,b] of [[[right,eave-.03,.62],[E+.36,eave-.03,.62]],[[left,eave-.03,hip],[right,eave-.03,hip]],[[right,eave-.03,hip],[right,eave-.03,.62]],[[E+.36,eave-.03,.62],[E+.36,ridge-.03,-3.98]]])beam(a,b,.06,white,4)
 face([[right,2.57,.08],[E+.3,2.57,.08],[E+.3,2.44,.6],[right,2.44,.6]],tex(8,'dedbcc',1.6));for(let x=2.2;x<9.8;x+=.61)beam([x,2.53,.1],[x,2.4,.6],.036,white,4,.036,false)
 floor(left,G+.12,M,hip-.02,2.41,tex(8,'dedbcc',1.6),false);floor(M,.1,right,hip-.02,2.41,tex(8,'e8e5d8',1.6),false);box(.52,2.26,3.02,2.24,.15,.1,white)
 {const p=place(1.46,3.02);for(const a of [-.15,.15])p.rod([a,0,0],[a,2.26,0],.014,iron);for(let i=0;i<9;i++){const t=.06+i*.24,s=i%2?1:-1;p.rod([-s*.15,t,0],[s*.15,t+.24,0],.01,iron)};p.block(0,0,.34,.1)}
 cyl(5.4,3.2,-3.1,.07,.62,'c4c4bd',7);cyl(5.4,3.8,-3.1,.11,.08,'aeb0aa',7)
 frame(0,0,.121,1.144,2.215,0,white);hinged(0,0,.009,1.157,2.226,'Front door',-1,1,true);lamp(.5,1.9,1.6,.5,'ffe4bd',3.4)

 {// The station wagon: a 1955 Chevrolet, "green, needing paint"
  const x=-2.36,z0=3.55,green=tex(8,'8fae95',1.4),chrome='dfe3e2',ring=[[0,.8,.44,.62,.8],[.24,.89,.3,.62,.9],[1.4,.93,.27,.63,.98],[3.2,.94,.27,.63,1],[4.6,.92,.29,.63,1],[4.95,.87,.4,.62,.93]]
  const at=(s,k,i)=>{const [z,w,...t]=ring[i];return [x+s*(k===3?0:w*[.92,1,.9][k]),lawn+(k===3?t[2]+.05:t[k]),z0+z]}
  for(let i=0;i<5;i++)for(const s of [-1,1])for(let k=0;k<3;k++){const p=[at(s,k,i+1),at(s,k,i),at(s,k+1,i),at(s,k+1,i+1)];face(s>0?p:[p[1],p[0],p[3],p[2]],green)}
  const tail=ring[5];face([[x-.8,lawn+.4,z0+4.95],[x+.8,lawn+.4,z0+4.95],[x+.78,lawn+.94,z0+4.95],[x-.78,lawn+.94,z0+4.95]],green)
  // The cabin, with its long roof
  const lo=lawn+1,hi=lawn+1.5,q=(s,w,t,z)=>[x+s*w,t,z0+z],pane=lit('5b6b70',.9)
  face([q(-1,.8,lo,4.9),q(1,.8,lo,4.9),q(1,.68,hi,4.72),q(-1,.68,hi,4.72)],pane);face([q(1,.8,lo,1.45),q(-1,.8,lo,1.45),q(-1,.68,hi,1.95),q(1,.68,hi,1.95)],pane)
  for(const s of [-1,1]){
   const p=[q(s,.82,lo,4.88),q(s,.82,lo,1.5),q(s,.7,hi,1.96),q(s,.7,hi,4.7)];face(s>0?p:[p[1],p[0],p[3],p[2]],pane)
   for(const [z,Z] of [[1.48,1.96],[2.62,2.62],[3.66,3.66],[4.88,4.7]])beam(q(s,.825,lo,z),q(s,.705,hi,Z),.034,green,4,.03,false)
   const r=[q(s,0,hi+.09,4.76),q(s,.74,hi,4.78),q(s,.74,hi,1.9),q(s,0,hi+.09,1.92)];face(s>0?r:r.reverse(),green);beam(q(s,.74,hi,4.78),q(s,.74,hi,1.9),.03,green,4,.03,false)
   beam(q(s,.95,lawn+.72,.5),q(s,.95,lawn+.76,4.7),.013,chrome,3,.013,false);box(x+s*.8,lawn+.74,z0+4.94,.13,.16,.08,'9c2f28')
   for(const z of [.98,3.98]){beam(q(s,.74,lawn+.34,z),q(s,.952,lawn+.34,z),.4,'1d1c1d',12);beam(q(s,.72,lawn+.33,z),q(s,.965,lawn+.33,z),.33,'2b2a2b',12);beam(q(s,.9,lawn+.33,z),q(s,.972,lawn+.33,z),.2,chrome,10)}
  }
  beam(q(-1,.74,hi,4.78),q(1,.74,hi,4.78),.03,green,4,.03,false);box(x,lawn+.36,z0+5.02,1.8,.13,.1,chrome);box(x,lawn+.36,z0-.06,1.8,.13,.1,chrome);box(x,lawn+.64,z0+4.97,.32,.15,.02,'dcd8c8')
 }

 // One large oak in the open lawn, loose bushes, and the street of small houses
 oak(6.9,5.1,12.5,lawn);oak(-9.6,8.5,12,lawn);oak(17,5.4,11.5,lawn);oak(-13,19,11,lawn);oak(13.5,26,11.5,lawn);oak(-2,27.5,11,lawn)
 for(const [x,z,r,h] of [[1.75,.72,.3,.5],[2.6,.8,.34,.62],[3.6,.76,.3,.5],[4.5,.8,.36,.7],[5.6,.72,.3,.55],[6.5,.74,.32,.6],[8.5,.74,.34,.66],[9.3,.9,.44,1],[10.4,.2,.7,1.7],[-4.75,3.3,.5,1.1],[-4.85,2.2,.55,1.3]])bush(x,lawn,z,r,h,3,.72)
 ranch(-15.6,-.6,11.5,8,tex(8,'e3d9c4',1.6));ranch(18.6,-1,11.5,8,tex(8,'cfd6cc',1.6));for(const [x,m] of [[-18,'d9cdb6'],[-2,'e8e2d2'],[14,'cbb9a4'],[30,'dcdccf']])ranch(x,33,12,8,tex(8,m,1.6),-1)
 for(let i=0;i<44;i++){const a=i/44*2*PI,r=24+random()*12,h=9+random()*4,x=2+sin(a)*r,z=3+cos(a)*r;if(z<12.4||z>24.4)banner(x,h*.45+lawn,z,h*1.1,h,0,-a,'a08c7c',.9)}
 for(let i=0;i<34;i++){const a=i/34*2*PI;banner(2+sin(a)*41,2.6,3+cos(a)*41,10.5,6.4,3,-a,i%3?[1.5,1.2,.9]:[1.8,1.02,.8],.7+random()*.2)}
 bank(2,3,42.5,lawn,0,2*PI)
 {beam([-8.6,lawn,11.6],[-8.6,8.8,11.6],.13,tex(13,'8b7a6c',1.2),6,.09,false);box(-8.6,7.9,11.6,2,.11,.1,'7d6a5a')}

 // Main floor. No record names the colors of the rooms, apart from the garage.
 const cream=tex(8,'f1e9d8',1.7),rose=tex(8,'ecdccf',1.7),blue=tex(8,'dce3df',1.7),mint=tex(8,'dfe4cf',1.7),plain=tex(8,'f4f2ea',1.7),carpet=tex(8,'b5a789',.8),lino=tex(15,'b8a78c',1.1)
 const charcoal=tex(8,'5a534e',.8),drape=tex(8,'d9cba8',.6),mustard=tex(8,'c49a45',.9),rust=tex(8,'a9603f',.9),teal=tex(8,'50797c',.9),slab=tex(8,'9c5c33',1.6)
 // Shut slab doors. The trim and doors indoors kept their stain, the nomination says.
 const flush=(x,z,k,w=.78,h=2.02,knob=1)=>{const p=place(x,z,k),d=.09;for(const s of [-1,1])p.box(s*(w/2+.04),0,d+.012,.08,h+.02,.045,stain);p.box(0,h,d+.012,w+.16,.08,.045,stain);p.box(0,.01,d+.004,w,h-.01,.016,slab);p.cyl(knob*(w/2-.07),.96,d+.05,.027,.05,gold,7)}
 layer(0,0,0,H)

 // Living room. The television stood between the front door and the window, and the
 // sofa faced it.
 deck(M,S,L,0,carpet)
 across(M,L,0,[[-.58,.58]],cream,1);along(M,S,0,[],[cream,plain]);across(M,L,S,[[-.42,.46]],[cream,plain]);along(L,S,0,[[-3.92,-3.04]],[cream,cream])
 sash(2.92,0,2,2.5,.4,1.66,{cols:3,rows:3,drapes:drape,light:1.5});television(1.02,-.06,2,{w:.58,m:maple})
 sofa(2.42,-4,0,2.14,charcoal,{seats:3,skirt:false});table(1.02,-3.76,0,.46,.46,.54);light(1.02,-3.78,.54,{m:'33302f',r:.2,tall:.4,power:.85,range:4.4});painting(2.95,1.74,-4,1.1,.72)
 table(2.1,-2.3,0,1.2,.5,.42,maple);for(const [a,h] of [[-.3,.13],[-.12,.17],[.05,.1]]){const x=2.1+a,z=-2.3+a*.3;cyl(x,.42,z,.045,.012,gold,10);cyl(x,.432,z,.017,h,'f2ead2',7);cyl(x,.436+h,z,.006,.03,lit('ffd98a',1.5),5,.001);glow(x,.452+h,z,.3,'ffb35a',.8)}
 lamp(2,.95,-2.3,.35,'ffc37a',2);paper(2.45,-2.25,.22,.3,.424,linen,1)
 {// The large loudspeaker, just inside the door
  const p=place(-.59,-1.78,1);p.box(0,.04,.26,.82,1.2,.5,walnut);p.box(0,.12,.515,.72,1.04,.012,tex(8,'a4906c',.4));p.block(0,.26,.84,.52)}
 {// A small desk with a fold-down front
  const p=place(4.49,-1.55,3);p.box(0,.62,.18,.8,.46,.36,maple);p.box(0,1.08,.19,.84,.03,.4,maple);for(const s of [-1,1])for(const d of [.05,.32])p.box(s*.36,0,d,.045,.62,.045,maple);p.box(0,.66,.366,.72,.36,.012,walnut);p.cyl(0,.96,.38,.015,.02,gold,7);p.box(-.2,1.11,.18,.2,.22,.03,gold);p.block(0,.2,.84,.4)}
 chair(3.98,-1.55,1,maple,rust);sofa(2.86,-.36,2,.84,mustard,{seats:1,skirt:false});rug(2.1,-2.1,2.9,2,tex(8,'8c7f62',.8),'6f6650')
 lamp(3.7,2.1,-2.9,.55,'fff0d8',3.6);lamp(.1,2.1,-2.5,.55,'fff0d8',3.4)

 // Dining area and kitchen, one open room in knotty pine
 const honey='ffe0ae'
 deck(W,N,K,S,lino)
 across(W,-3.55,N,[],plain);across(-1.25,K,N,[[-.76,.12]],plain);along(W,N,S,[],plain);across(W,M,S,[[-1.72,-.86]],[plain,plain]);along(.27,N,-7.08,[],plain)
 // The picture window onto the yard is a real opening
 for(const [t,h] of [[0,.36],[2.1,H-2.1]])box(-2.4,t,N,2.3,h,.13,stain);obstacle(-2.4,N,2.3,.12);api.walls.push([-3.55,N,-1.25,N,0])
 for(const s of [-1,1])box(-2.4+s*1.12,.36,N,.07,1.74,.17,stain);for(const t of [.33,2.04])box(-2.4,t,N+.01,2.36,.07,.2,stain)
 for(const s of [-.38,.38])box(-2.4+s,.4,N,.03,1.66,.045,'dfe3e2');for(const t of [.95,1.5])box(-2.4,t,N,2.2,.03,.045,'dfe3e2')
 for(const [x,X] of [[W+.07,-3.55],[-1.25,-.76]])pine(x,N+.075,X,N+.075);pine(-3.55,N+.075,-1.25,N+.075,0,.34);pine(-3.55,N+.075,-1.25,N+.075,2.1,H)
 pine(W+.075,S-.07,W+.075,N+.07);for(const [x,X] of [[.27,-.42],[-.42,-.86],[-1.72,W+.07]]){const gap=x>0;pine(x,S-.075,X,S-.075,gap?2.16:0)}
 pine(-.86,S-.075,-1.72,S-.075,2.16);pine(-.76,N+.075,.12,N+.075,2.16);pine(.195,N+.07,.195,-7.08);pine(.345,-7.08,.345,N+.07);pine(.195,-7.015,.345,-7.015)
 const base=(x,z,w,d)=>{box(x,.004,z,w,.176,d,stain);box(x,H-.135,z,w,.132,d,stain)}
 for(const [x,X] of [[W,-.8],[.16,.27]])base((x+X)/2,N+.09,X-x,.11);base(W+.09,(N+S)/2,.11,S-N);for(const [x,X] of [[W,-1.8],[-.8,-.48]])base((x+X)/2,S-.09,X-x,.11)
 sash(W+.015,-6.3,1,2.2,.42,1.6,{cols:3,rows:3,drapes:drape,light:1.4});lamp(-2.4,1.6,-7.2,1.5,'e9f0f2',4.8);lamp(-.4,1.5,-7.2,.7,'e9f0f2',3)
 {// The large secretary desk beside the garage door, with dried flowers on it
  const p=place(-2.5,S-.08,2),m=tex(4,'6a4a40',1.3);p.box(0,.05,.24,.98,.72,.46,m);p.slant(0,.98,.78,.47,1.18,.2,m);for(const s of [-1,1]){const q=[[s*.49,.77,.47],[s*.49,.77,.01],[s*.49,1.18,.01],[s*.49,1.18,.2]].map(([a,t,d])=>[-2.5-a,t,S-.08-d]);face(s<0?q:q.reverse(),m)}
  p.box(0,1.18,.11,1,.03,.24,m);for(let i=0;i<3;i++){p.box(0,.1+i*.215,.474,.9,.195,.014,m);for(const s of [-.28,.28])p.box(s,.19+i*.215,.488,.09,.02,.016,gold)}
  p.cyl(.05,1.21,.12,.05,.13,'8a7f6d',9,.035);p.block(0,.25,1,.5);for(const r of [.3,PI/2+.3])banner(-2.55,1.5,S-.2,.46,.42,3,r,[2.1,1.2,1.15])}
 table(-2.35,-6.9,0,1.5,.84,.74,maple)
 for(const [x,z,k] of [[-1.32,-6.95,3],[-2,-6.2,2],[-2.75,-6.2,2]])chair(x,z,k,maple);for(const x of [-2.8,-1.95]){for(const a of [.6,2.17,3.74,5.3])beam([x+cos(a)*.16,0,-7.5+sin(a)*.16],[x+cos(a)*.1,.6,-7.5+sin(a)*.1],.014,maple,4,.014,false);cyl(x,.6,-7.5,.16,.035,maple,12);obstacle(x,-7.5,.32,.32)}
 cyl(-2.6,.74,-6.85,.11,.012,china,14,.13);cyl(-2.2,.74,-7,.035,.09,'d9a441',9,.04);cyl(-2.38,.74,-6.98,.05,.13,'7f9b8c',10,.07)
 {// A pole lamp with three shades by the window
  const p=place(-1.02,-7.66);p.cyl(0,0,0,.016,H-.03,gold,7);[[1.95,.5],[1.66,2.4],[1.36,-.6]].forEach(([t,a])=>{const u=cos(a),v=sin(a);p.rod([0,t,0],[u*.09,t+.02,v*.09],.01,gold);beam([-1.02+u*.08,t+.1,-7.66+v*.08],[-1.02+u*.2,t-.12,-7.66+v*.2],.03,lit('f3ead2',1.05),10,.085,false)});p.block(0,0,.12,.12)}
 {// The back door stood against the end of the pine partition
  const p=place(.165,-7.49,3);p.box(0,.01,0,.84,2.08,.035,slab);p.cyl(-.36,.96,.045,.025,.05,gold,7);p.block(0,0,.86,.04)}

 // The kitchen end: a pine dado, pine cupboards with black iron hinges
 for(const [x,z,X,Z] of [[.345,N+.075,K-.07,N+.075],[K-.075,N+.07,K-.075,-5.27],[K,S-.075,.46,S-.075]])pine(x,z,X,Z,.1,1.08)
 for(const [x,z,w,d] of [[2.13,N+.09,3.7,.1],[K-.09,-6.58,.1,2.7],[2.25,S-.09,3.5,.1]]){box(x,1.08,z,w,.04,d,stain);box(x,.004,z,w,.176,d,stain)}
 function pantry(x,z,k,w,o){const p=place(x,z,k),n=o.doors;(o.h?cabinet:counter)(x,z,k,w,{m:tex(4,'f3bd80',1.3),...o})
  for(let i=0;i<n;i++)for(const [t,T] of o.h?[[o.t+.1,o.t+o.h-.14]]:[[.2,.66]])for(const v of [t,T])p.box(w*((i+.5)/n-.5)-w/n*.38,v,o.h?.402:.61,.1,.035,.012,'1f1d1d')
  for(let i=0;i<n;i++)if(o.h)p.box(w*((i+.5)/n-.5)+w/n*.34,o.t+.06,.403,.022,.1,.022,'1f1d1d');else p.box(w*((i+.5)/n-.5)+w/n*.36,.55,.61,.024,.1,.022,'1f1d1d')}
 range(.88,-7.89,0,{w:.94});pantry(2.66,-7.89,0,2.56,{sink:-.38,doors:5,work:tex(8,'e2dcc8',1)})
 sash(2.28,N+.015,0,.98,1.14,.94,{cols:1,rows:4,light:.9});pantry(3.4,N,0,1.06,{t:1.44,h:.84,doors:2});pantry(1.28,N,0,.76,{t:1.44,h:.84,doors:2});pantry(K,-6.42,3,1.94,{t:1.62,h:.66,doors:4})
 cyl(2.28,1.9,-7.3,.012,.5,iron,5);cyl(2.28,1.76,-7.3,.16,.15,lit('f6efdc',1.05),12,.04)
 {// The cup in the sink
  const p=place(2.36,-7.62),m='e6b84a';p.cyl(0,.77,0,.034,.085,m,12,.042);p.cyl(0,.821,0,.036,.004,'4a2f22',12);p.rod([.04,.841,0],[.072,.826,0],.006,m);p.rod([.072,.826,0],[.07,.796,0],.006,m);p.rod([.07,.796,0],[.037,.786,0],.006,m)}
 {// A washing machine with a round glass door
  const p=place(3.93,-6.92,3);p.box(0,.04,.33,.7,.88,.62,china);p.box(0,.92,.05,.7,.14,.08,china);p.rod([0,.5,.63],[0,.5,.665],.2,steel,16);p.rod([0,.5,.66],[0,.5,.672],.155,'31383c',16);p.box(.24,.8,.645,.12,.03,.02,steel);p.block(0,.33,.7,.66);p.box(-.12,.925,.34,.34,.2,.26,tex(8,'d8c9a4',.5));p.box(.2,.925,.3,.16,.24,.12,'b8553c')}
 fridge(3.93,-6.14,3,{w:.78,h:1.6});box(3.6,1.6,-6.14,.42,.12,.5,tex(8,'8d6b45',.5))
 pantry(1.5,S-.07,2,.98,{doors:2,work:tex(8,'e2dcc8',1)});telephone(1.34,S-.33,.9,2)
 box(1.72,.9,S-.3,.225,.03,.285,'efe7d2');box(1.72,.93,S-.3,.23,.004,.29,'c9b273');box(1.7,.934,S-.31,.13,.022,.19,'1f1d1e')
 for(const [x,h,r,m] of [[1.62,.17,.05,china],[3.15,.2,.055,'b8553c'],[3.36,.16,.055,'b8553c'],[3.56,.12,.055,'b8553c']])cyl(x,.9,-7.72,r,h,m,11)
 ceiling(2.3,-6,2.06,.2,1.2);lamp(1.3,2,-5,.7,'fff3dc',3.4);ceiling(-2.2,-5.6,2.02,.22,.9)

 // Hall
 deck(L,-5.2,B,-2,carpet);deck(K,-5.2,L,S,carpet)
 along(K,N,-5.2,[],[blue,plain]);along(K,-5.2,S,[[-5.1,-4.2]],[cream,plain]);across(K,B,-5.2,[[4.66,5.52]],[cream,plain])
 along(B,N,S,[[-5.1,-4.24]],[blue,cream]);along(B,S,0,[[-3.3,-2.44]],[rose,cream]);across(L,B,-2,[],cream);flush(5.12,-2.07,2,.74)
 {const p=place(4.62,-2.62,1);p.box(0,1.36,.02,.44,.56,.03,walnut);p.sheet(0,1.4,.037,.36,.48,tex(14,'fff2e2',0))}
 cyl(5.12,2.3,-3.6,.13,.09,lit('fff3d6',1.25),12,.09);lamp(5.12,2.1,-3.6,.95,'ffe9c6',3.4)

 // Front bedroom, where Marina Oswald and her daughters were staying
 deck(B,-3.4,E,0,carpet)
 across(B,E,0,[],rose,1);across(B,E,-3.4,[],rose);along(E,-3.4,0,[],rose,1)
 sash(7.3,0,2,1.09,.7,1.4,{cols:1,rows:4,drapes:drape,light:1.4});sash(E,-2.3,3,.8,.86,1.2,{cols:1,rows:4,light:.7});flush(6.95,-3.4,0,.7,2.02,-1)
 bed(8.5,-3.33,0,1.4,tex(8,'b7c7c4',.8),{m:maple,foot:.56,head:.92,open:true});crib(5.76,-.75,1,{cover:'f0dfe2'})
 drawers(8.72,-.07,2,.92,.95,{rows:4,m:maple});paper(8.72,-.29,.86,.36,.951,linen)
 {// The small cup on the chest of drawers, and the ring in it
  const x=8.5,z=-.33,t=.957;cyl(x,t,z,.062,.008,china,16,.07);for(let i=0;i<16;i++){const at=(a,r,u)=>[x+cos(a)*r,t+u,z+sin(a)*r],a=i*PI/8,b=a+PI/8;face([at(b,.03,.008),at(a,.03,.008),at(a,.048,.058),at(b,.048,.058)],lit('fbf6ea',.86+.12*sin(a+.4)))};cyl(x,t+.026,z,.036,.001,lit('e6dfd0',.9),16);const p=place(x,z);p.rod([.045,t+.05,0],[.07,t+.04,0],.005,china);p.rod([.07,t+.04,0],[.045,t+.02,0],.005,china)
  for(let i=0;i<12;i++){const at=a=>[x+.016+cos(a)*.011+sin(a)*.007,t+.043+sin(a)*.012,z+.011-cos(a)*.011+sin(a)*.007];beam(at(i*PI/6),at(i*PI/6+PI/6),.003,lit('e8b64f',1.1),4,.003,false)}}
 light(9.02,-.3,.957,{m:'c9a98f',r:.13,tall:.24,power:.5,range:3});box(8.86,.957,-.2,.14,.18,.02,gold);box(8.86,.967,-.211,.116,.156,.002,tex(14,'fff2e2',0))
 rug(7.1,-1.7,1.2,1.7,tex(8,'c98f86',.9),'e2d3b8');cyl(7.4,2.3,-1.7,.16,.1,lit('fff3d6',1.2),14,.11);lamp(7.4,2,-1.7,.8,'fff0d8',4)

 // Back bedroom, where Ruth Paine read to her children
 deck(B,N,E,-4.18,carpet)
 across(B,E,N,[],blue);across(B,E,-4.18,[],blue);along(E,N,-4.18,[],blue,1)
 sash(6.75,N,0,.86,.82,1.24,{cols:1,rows:4,blind:.4,light:.9});sash(E,-4.98,3,.8,.86,1.2,{cols:1,rows:4,blind:.35,light:.8});flush(6.45,-4.18,2,.7)
 bed(9.42,-6.5,3,1.4,tex(8,'93a58f',.8),{m:walnut,foot:.56,head:.92});bed(9.42,-4.72,3,.8,tex(8,'c49a45',.8),{m:maple,l:1.5,foot:.5,head:.7})
 table(9.18,-7.62,0,.46,.46,.58);light(9.18,-7.62,.58,{m:'8fa3a6',r:.13,tall:.24,power:.95,range:3.6});drawers(5.76,-6.75,1,1.1,.9,{rows:4,cols:2});{const p=place(5.76,-6.75,1);p.box(0,1,.05,.74,.66,.035,walnut);p.sheet(0,1.04,.07,.66,.58,lit('c3ced0',.84))}
 chair(7.42,-4.72,3,walnut,teal);for(const [x,t,z,w,m] of [[7.42,.48,-4.72,.2,'b8553c'],[6.95,0,-5.9,.1,'c49a45'],[6.83,0,-5.98,.1,'50797c'],[6.89,.1,-5.93,.1,'b8553c']])box(x,t,z,w,w>.15?.03:.1,w>.15?.26:.1,m)
 rug(6.9,-6.1,1.3,1.9,teal,'d5c69d');cyl(7.4,2.3,-6.1,.16,.1,lit('fff3d6',1.2),14,.11);lamp(7.4,2,-6.1,.9,'fff0d8',4.2)

 // Bathroom, in pink tile with burgundy trim
 const rosy=tex(15,'efb6b0',.62),wine='6d2a33'
 deck(K,N,B,-5.2,tex(15,'d99c97',.5));across(K,B,N,[],mint)
 for(const [x,z,X,Z] of [[K+.075,N+.075,B-.075,N+.075],[K+.075,-5.27,K+.075,N+.07],[B-.075,N+.07,B-.075,-5.27],[4.66,-5.275,K+.07,-5.275]]){const high=z===N+.075;panel(x,.004,z,X,high?1.98:1.3,Z,rosy);box((x+X)/2,high?1.98:1.3,(z+Z)/2,max(.03,Math.abs(X-x)),.07,max(.03,Math.abs(Z-z)),wine)}
 for(const [x,z,X,Z] of [[K+.08,-7.12,K+.08,N+.07],[B-.08,N+.07,B-.08,-7.12]]){panel(x,1.3,z,X,1.98,Z,rosy);box(x,1.98,(z+Z)/2,.03,.07,.84,wine);box(x,1.3,-7.12,.03,.68,.06,wine)}
 tub(4.845,-7.88,0,1.52,.74);sash(5.05,N+.015,0,.6,1.2,.72,{cols:1,rows:4,light:.8});basin(K+.07,-5.98,1);toilet(K+.07,-6.68,1)
 {const p=place(K+.08,-7.5,1);p.rod([0,1.86,0],[0,1.9,.14],.012,steel,6);p.rod([0,1.9,.14],[0,1.84,.2],.03,steel,8);p.rod([0,.72,0],[0,.7,.12],.016,steel,6)}
 {const p=place(B-.08,-6.3,3);p.box(0,.1,.05,.36,.62,.09,'e9e4d6');p.sheet(0,.2,.097,.26,.38,lit('d98b52',.7));p.box(.02,1.34,.03,.5,.02,.03,steel);p.box(.02,.92,.035,.44,.44,.02,tex(8,'f3ead8',.4))}
 lamp(4.9,2.1,-6.3,1,'fff0dc',3.4);cyl(4.85,2.3,-6.2,.12,.09,lit('fff3d6',1.25),12,.09)

 // The garage, on the 1964 measurements. It was a store, and no car could fit.
 layer(0,0,0,2.51)
 const bare=tex(6,'cbc7bd',2.2),stud='ece9dd',oil='5f7466'
 deck(W,S,M,G,bare);along(W,S,G,[],plain);across(W,M,G,[],plain,1);along(M,0,G,[],plain,1)
 floor(W,S,M,G,2.5,tex(3,'cdb496',2.4),false);for(let z=-3.7;z<2.6;z+=.61)box(-2.31,2.32,z,3.2,.17,.045,tex(4,'cdb091',1.4))
 for(let z=-2.9;z<2.6;z+=.41)box(W+.095,.1,z,.09,2.28,.042,stud);for(let z=1.99;z<2.6;z+=.3)box(M-.095,.1,z,.09,2.28,.042,stud)
 {// A translucent panel lights the west wall, and the big door is down
  panel(W+.066,1.14,2.02,W+.066,2.16,-.02,lit('e4ecda',1.08));lamp(-3.35,1.65,1.1,1.1,'eef3e2',3.8);glow(-3.7,1.65,1,1.7,'dfe8cf',.16)
  const p=place(-2.33,G-.06,2);p.box(0,.01,.03,2.5,2.12,.05,'9da3a2');for(let i=0;i<5;i++)p.box(0,.06+i*.48,.07,2.5,.07,.04,'868d8d');for(const s of [-1,0,1])p.box(s*1.2,.04,.07,.07,2.06,.045,'868d8d');for(const s of [-1,1])p.box(s*1.3,0,.05,.1,2.2,.1,stud)}
 {// The workbench on the west wall, piled with cartons, with a desk under it
  const p=place(W+.06,-1.2,1),bench=tex(4,'b08a62',1.2);p.box(0,.84,.345,2.46,.07,.69,bench);for(const a of [-1.19,1.19])for(const d of [.06,.63])p.box(a,0,d,.09,.84,.09,bench);p.box(0,.7,.66,2.4,.14,.03,bench)
  p.box(-.62,0,.34,1.06,.7,.52,tex(4,'9a7350',1.2));for(const t of [.1,.3,.5])p.box(-.95,t,.606,.34,.17,.014,tex(4,'a98058',1.2));p.box(.42,.02,.36,.62,.4,.42,'9db6bd');p.box(.42,.42,.36,.64,.05,.44,'dfe3e2');p.box(.42,.32,.575,.1,.03,.02,steel)
  p.box(-.95,.91,.32,.3,.05,.4,oil);p.cyl(-.95,.96,.2,.045,.7,steel,8);p.box(-.95,1.5,.3,.2,.26,.42,oil);p.cyl(-.95,1.26,.44,.03,.24,steel,8);p.box(-.95,1.18,.34,.26,.04,.3,oil);p.rod([-.84,1.6,.44],[-.68,1.52,.52],.012,iron)
  p.cyl(.02,.91,.56,.05,.12,'8a3c2f',10);p.cyl(.15,.91,.55,.045,.1,'c9b46a',10);p.block(0,.345,2.48,.7)
  for(const [z,t,w,h,d] of [[-1.05,.91,.46,.36,.42],[-1.6,.91,.5,.42,.46],[-2.14,.91,.46,.32,.44],[-1.32,1.33,.42,.26,.38]])carton(W+.34,t,z,d,h,w)
  for(const t of [1.94,2.2])box(W+.24,t,-1.6,.36,.03,3,bench);for(const [z,t,h] of [[-2.7,1.97,.18],[-2.1,1.97,.2],[-1.5,1.97,.16],[-.8,1.97,.19]])carton(W+.24,t,z,.3,h,.44)
  box(W+.3,2.23,-1,.05,.02,.7,'f3f0e4');box(W+.36,2.23,-1.02,.05,.02,.7,'dbc99a')}
 {// A band saw, a table saw and two chests of drawers, where the agents measured them
  const p=place(W+.06,1.065,1);p.box(0,0,.36,.4,.5,.46,oil);p.box(0,.5,.12,.22,1.1,.18,oil);p.box(0,.86,.4,.44,.04,.44,steel);p.box(0,1.2,.36,.2,.5,.62,oil);p.rod([-.11,1.44,.36],[.11,1.44,.36],.26,oil,14);p.rod([0,.9,.5],[0,1.3,.5],.006,steel);p.block(0,.35,.46,.74)
  const q=place(M-.06,.415,3);q.box(0,.94,.5,1.016,.045,.56,steel);for(const a of [-.44,.44])for(const d of [.26,.74])q.box(a,0,d,.05,.94,.05,oil);q.box(0,.5,.5,.8,.06,.46,oil);q.box(0,.56,.24,.36,.34,.3,oil);q.rod([-.012,1.02,.5],[.012,1.02,.5],.13,steel,14);q.box(.1,1.0,.18,.1,.4,.1,oil);q.box(.1,1.32,.42,.12,.09,.5,oil);q.block(0,.4,1.02,.82)
  const r=place(M-.06,1.65,3);for(const t of [0,.72]){r.box(0,t+.03,.36,.635,.68,.72,t?maple:walnut);for(let i=0;i<3;i++){r.box(0,t+.08+i*.21,.728,.57,.19,.016,t?maple:walnut);r.box(0,t+.16+i*.21,.742,.1,.02,.016,gold)}};r.block(0,.37,.64,.75)}
 {// The Oswalds' boxes and bags stood between the saw and the chests
  carton(-1.12,0,1.12,.7,.42,.36);carton(-1.06,.42,1.12,.56,.34,.34);beam([-1.4,.86,1.12],[-.8,.9,1.12],.13,tex(8,'8b8a68',.6),9);obstacle(-1.11,1.12,.82,.42)
  for(const [z,m] of [[-.62,'b99a6b'],[-1.24,'c4a677']]){cyl(-1.04,0,z,.27,.74,tex(8,m,.6),14);cyl(-1.04,.74,z,.275,.04,steel,14);obstacle(-1.04,z,.56,.6)}
  for(const [z,w,h,m] of [[.3,.2,.46,'6b4a34'],[.56,.18,.42,'41505a']]){box(-3.5,0,z,.62,h,w,tex(8,m,.7));box(-3.5,h,z,.16,.03,.03,iron)};obstacle(-3.5,.43,.8,.84)
  for(const [x,t,z,w,h,d] of [[-3.55,0,1.62,.6,.5,.56],[-3.5,.5,1.66,.5,.36,.46],[-3.5,0,2.26,.62,.62,.6],[-2.75,0,2.32,.56,.46,.5],[-2.72,.46,2.34,.46,.3,.4],[-1.1,0,2.32,.66,.5,.56],[-1.12,.5,2.32,.5,.34,.44],[-3.5,0,-2.72,.7,.6,.5],[-3.46,.6,-2.72,.56,.4,.42]])carton(x,t,z,w,h,d)
  beam([-1.95,.33,2.42],[-1.78,.34,2.5],.33,'2a292a',16);beam([-1.96,.33,2.415],[-1.77,.34,2.505],.17,'6d6f6c',12)
  obstacle(-3.4,1.95,1.02,1.4);obstacle(-2.2,2.3,2.9,.68);obstacle(-3.4,-2.72,1.02,.6)}
 {// The deep freeze beside the inner door, and the open store in the corner
  box(-2.16,.03,-3.51,.74,.9,1,china);box(-2.16,.93,-3.51,.76,.06,1.02,china);box(-1.77,.8,-3.51,.03,.03,.2,steel);obstacle(-2.17,-3.51,.76,1.04);for(const [x,z,m] of [[-2.3,-3.7,'b8553c'],[-2.2,-3.62,'50797c'],[-2.1,-3.72,'c49a45'],[-2.24,-3.4,'7d8155'],[-2.02,-3.5,'b8553c']])box(x,.99,z,.07,.07,.07,m)
  box(-2.6,0,-3.52,.09,2.5,1.02,plain);box(-3.72,0,-3.04,.4,2.5,.09,plain);box(-2.72,0,-3.04,.2,2.5,.09,plain);box(-3.2,2.02,-3.04,.76,.48,.09,plain);panel(-3.52,0,-3.98,-2.65,2.02,-3.98,'6f6a60')
  for(const t of [.7,1.4])box(-3.25,t,-3.72,1.24,.03,.42,'b79a72');for(const [x,t] of [[-3.1,0],[-3.3,.73],[-2.9,.73],[-3.1,1.43]])carton(x,t,-3.7,.36,.34,.32);obstacle(-3.24,-3.5,1.4,1.02)}
 {// The blanket, rolled and tied with string, where Ruth Paine placed it with a ruler
  const wool=tex(8,'77774f',.5),band=tex(8,'5e4530',.5);beam([-2.95,.085,-.475],[-2.95,.085,.67],.1,wool,10);beam([-3.03,.06,-.44],[-3.03,.06,.64],.07,wool,8)
  for(const z of [-.36,-.12,.14,.4,.58])beam([-2.95,.085,z],[-2.95,.085,z+.06],.1025,band,10,.1025,false);for(const z of [-.28,.02,.3,.52]){beam([-2.95,.085,z],[-2.95,.085,z+.014],.107,'e8dfc6',10,.107,false);beam([-3.03,.06,z],[-3.03,.06,z+.014],.076,'e8dfc6',8,.076,false)};obstacle(-2.98,.1,.27,1.16)}
 cyl(-2.31,2.3,-.69,.05,.08,china,10);cyl(-2.31,2.19,-.69,.03,.11,lit('fff1c4',1.6),10,.045);glow(-2.31,2.22,-.69,1.1,'ffcf86',.8);lamp(-2.31,2.05,-.69,2.1,'ffe3b4',5.4);lamp(-2,1.6,-2.6,.5,'ffe9c8',3)

 // The back yard, lit by the same sun as the front
 layer(0,0,0,H,true)
 const turf=tex(9,'aca566',2.24),low=-.05
 floor(-4.65,-32.6,10.9,-8.05,low,turf);floor(-49,-49,-4.65,-.4,low,turf);floor(10.9,-49,49,-.4,low,turf);floor(-4.65,-49,10.9,-32.6,low,turf);floor(-4.65,-8.05,-4.05,-.4,low,turf);floor(9.56,-8.05,10.9,-.4,low,turf)
 floor(-3.7,-10.6,1.5,-8.05,-.012,concrete);box(-1.1,low,-10.6,5.2,.036,.1,concrete)
 const rear={...siding,shade:'9d9d92'};for(const [x,X,t,T] of [[W-.06,-3.6,low,2.5],[-3.6,-1.2,low,.33],[-3.6,-1.2,2.12,2.5],[-1.2,-.8,low,2.5],[-.8,.16,2.16,2.5],[.16,E+.06,low,2.5]])boards((x+X)/2,-8.09,2,X-x,t,T,rear)
 for(const s of [-1,1])box(-2.4+s*1.2,.3,-8.13,.1,1.86,.07,white);for(const t of [.27,2.1])box(-2.4,t,-8.14,2.6,.08,.09,white);for(const s of [-1,1])box(-.32+s*.48,0,-8.13,.1,2.14,.07,white);box(-.32,2.12,-8.13,1.1,.1,.07,white);box(-.32,-.012,-8.13,.9,.03,.18,concrete)
 outside(2.28,1.14,-8.13,.98,.94,{k:2,cols:1,rows:4,glass});outside(5.05,1.2,-8.13,.6,.72,{k:2,cols:1,rows:4,glass});outside(6.75,.82,-8.13,.86,1.24,{k:2,cols:1,rows:4,glass})
 {// The screen door, back against the wall
  const p=place(.62,-8.17,2);for(const s of [-1,1])p.box(s*.41,.03,.02,.07,2.04,.03,white);for(const t of [.03,.72,1.02,2])p.box(0,t,.02,.86,.08,.03,white);p.sheet(0,.1,.012,.76,1.92,lit('8b908e',.7))}
 shingles([E+.36,eave,-8.58],[W-.35,eave,-8.58],[W-.35,ridge,-3.98],[E+.36,ridge,-3.98],9);beam([E+.36,eave-.03,-8.58],[W-.35,eave-.03,-8.58],.06,white,4);floor(W-.3,-8.56,E+.3,-8.1,2.43,tex(8,'c9c7ba',1.6),false)
 for(const x of [E+.36,W-.35])beam([x,eave-.03,-8.58],[x,ridge-.03,-3.98],.06,white,4);cyl(3.2,3,-5.8,.05,.5,'b9b9b2',7);cyl(5,3,-6,.05,.42,'b9b9b2',7)
 fence(-4.62,-8.1,-4.62,-32.5,low);fence(-4.62,-32.5,10.88,-32.5,low);fence(10.88,-32.5,10.88,-.6,low)
 {// Washing on the line. The posts stand 19 and a half feet from the back fence.
  const z=-26.56,x0=-1.2,x1=6.6,t=1.98;for(const x of [x0,x1]){beam([x,low,z],[x,t+.06,z],.045,'a6aaa6',7);beam([x,t,z-.55],[x,t,z+.55],.03,'a6aaa6',6)}
  for(const d of [-.45,0,.45])beam([x0,t,z+d],[x1,t,z+d],.009,'d9d9d0',4,.009,false)
  const hang=(x,w,h,m,d=.45)=>{const n=max(1,round(w/.24)),fold=i=>i%2?.022:-.016;for(let i=0;i<n;i++){const a=x+w*i/n,b=x+w*(i+1)/n;face([[a,t-h,z+d+fold(i)*1.6],[b,t-h,z+d+fold(i+1)*1.6],[b,t,z+d+fold(i+1)*.3],[a,t,z+d+fold(i)*.3]],m)}}
  const cloth=c=>tex(8,[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/220),.8);hang(-.9,1.5,1.35,cloth('fffef8'));hang(.75,.5,.56,cloth('fffef8'));hang(1.32,.5,.56,cloth('fffef8'));hang(1.89,.5,.56,cloth('fffef8'));hang(2.5,.42,.6,cloth('e6a19a'));hang(3.02,.42,.52,cloth('efd27a'));hang(3.55,1.5,1.3,cloth('d3e2ea'));hang(5.2,.46,.7,cloth('7fa8c2'));hang(5.78,.5,.62,cloth('fffef8'))
  hang(-.5,1.3,1.2,cloth('f1ead9'),0);hang(1.2,.9,.8,cloth('c98372'),0);hang(2.4,1.2,1.1,cloth('fffef8'),0);hang(4.1,.8,.9,cloth('9db583'),0);hang(5.1,1,1.15,cloth('f1ead9'),0)
  cyl(3.1,low,z+1.25,.27,.32,tex(8,'cfae78',.5),12,.32);cyl(3.1,.2,z+1.25,.27,.12,cloth('fffef8'),10,.16)}
 {// Swings near the west fence, and a sandbox
  const x=-2.6,A=-13.1,Z=-16,top=2.15;for(const z of [A,Z])for(const s of [-1,1])beam([x+s*.85,low,z],[x,top,z],.035,'b0594a',6,.035,false);beam([x,top,A],[x,top,Z],.035,'b0594a',6)
  for(const z of [-13.95,-15.1]){for(const d of [-.22,.22])beam([x,top,z+d],[x,.5,z+d],.008,'c9ccc8',3,.008,false);box(x,.46,z,.18,.03,.5,'d6b25c')};obstacle(x,(A+Z)/2,1.9,3.1)
  box(7.3,low,-13.4,2.2,.26,.08,slab);box(7.3,low,-11.9,2.2,.26,.08,slab);for(const s of [-1,1])box(7.3+s*1.06,low,-12.65,.08,.26,1.42,slab);floor(6.28,-13.36,8.32,-11.94,.12,tex(9,'e0c793',1.4));cyl(7.7,.12,-12.5,.09,.16,'b8553c',10,.11);obstacle(7.3,-12.65,2.24,1.6)}
 oak(10.1,-18.4,14.5,low);oak(-4.1,-20.4,11.5,low)
 for(const [x,z,h] of [[-13,-15,12],[17.5,-24,12],[-17,-31,12],[1,-41,12],[13,-39,12.5],[25,-14,11]])oak(x,z,h,low)
 ranch(-15.6,-8.6,11.5,8,tex(8,'e3d9c4',1.6),-1,low);ranch(18.6,-9,11.5,8,tex(8,'cfd6cc',1.6),-1,low);for(const [x,m] of [[-16,'d9cdb6'],[2.5,'e8e2d2'],[21,'cbb9a4']])ranch(x,-45,12,3.5,tex(8,m,1.6),1,low)
 for(let i=0;i<30;i++){const a=(i/29-.5)*1.08*PI,h=9+random()*4;banner(3+sin(a)*34,h*.45+low,-14-cos(a)*33,h*1.15,h,0,a,'a08c7c',.92);if(i%2)banner(3+sin(a)*36,2.4,-13-cos(a)*35,10.5,6,3,a,i%3?[1.5,1.2,.9]:[1.8,1.02,.8],.8)}
 bank(3,-13,37,low,PI*.46,PI*1.54);for(const x of [-33.4,-29,-24.6,27.6,32,36.4,40.4])banner(x,1.4,-8.9,5.2,3.6,3,PI,[1.5,1.2,.9],.9)
 for(const [x,z] of [[-5.4,-1.2],[-6.6,-1.5],[-7.8,-1.2],[-9,-1.6],[10.8,-2.2],[11.9,-2.5],[12.9,-2.3]])bush(x,low,z,.85,1.9,3,.66)

 // The rain had cleared by noon that day, so daylight outdoors is warmer and brighter.
 for(const f of api.faces)if((f.group===2||f.open)&&!f.full)f.c=f.c.map((v,i)=>v*[1.3,1.16,.95][i])
}
