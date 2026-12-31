// The Lindbergh House, after the architects' plans and elevations. The front faces
// north, so east is to the left of the front door. Furniture stands where the 1935
// testimony puts it, and is illustrative elsewhere.
import {modern} from './modern.mjs'
export function lindbergh(api,{height:H,stair}){
 const {box,beam,cyl,face,floor,panel,frame,hinged,deck,obstacle,banner,bush,lamp,glow,painting,tex,lit,random,gold,dark}=api
 const {layer,place,ceiling,across,along,sash,shut,hearth,shelves,sofa,table,chair,light,floorLamp,bed,crib,drawers,rug,paper,radiator,counter,cabinet,range,fridge,tub,basin,toilet,flight,balustrade,drive,outside,tree,walnut,maple,iron,steel,china,linen,trim}=modern(api,{pane:lit('3d5078',.9)})
 const {sin,cos,PI}=Math,yard=-.3,white='f4f0e6',shutter='46564d'
 const wash=tex(8,'fbf8f1',2.6),blue=tex(6,'a9b3bb',1.5),warm=tex(12,'ffe9c8',0,1.3),dim=tex(6,'4b5d80',1.5,.8)

 // Grounds. The drive ends in a gravel court between the wings.
 floor(-46,-14,46,44,yard,tex(9,'767a56',2.24))
 floor(-9.4,-.5,11.1,10.6,yard+.012,tex(6,'b9aa91',2.1))
 drive(.98,tex(15,'d3cabb',1),yard+.03,1.7,20.5,.44)
 function court(x,z,X,Z,t){
  const w=Math.max(.4,X-x),d=Math.max(.4,Z-z)
  box((x+X)/2,yard,(z+Z)/2,w,t,d,wash);box((x+X)/2,yard+t,(z+Z)/2,w+.1,.07,d+.1,blue)
 }
 court(-9.5,3.05,-9.5,15.4,.92);court(-9.5,15.4,-7.8,15.4,.92);court(-5.1,15.4,9,15.4,.92)
 for(const x of [-7.8,-5.1]){box(x,yard,15.4,.62,1.2,.62,wash);box(x,yard+1.2,15.4,.74,.08,.74,blue)}

 // Whitewashed rubble: one coat, with the larger stones showing through. The limits
 // follow the slope of a gable.
 function rubble(from,to,at,y,Y,{turn=0,limits=()=>[from,to]}={}){
  for(let t=y+.03;t<Y-.12;t+=.27)for(let u=from+random()*.3;u<to;){
   const w=.26+random()*.42,[a,b]=limits(t+.24)
   if(random()>.36&&u>a&&u+w<b){
    const m=tex(8,['f2ede2','eae4d7','ffffff','e4dfd3'][Math.floor(random()*4)],1.4),T=t+.2+random()*.05
    if(turn)panel(at+turn*.013,t,turn>0?u+w:u,at+turn*.013,T,turn>0?u:u+w,m);else panel(u,t,at+.013,u+w,T,at+.013,m)
   }
   u+=w+.03
  }
 }
 // Slates in bands that narrow toward the ridge. Points run along the eave, then back.
 function slates(a,b,c,d,n=7){
  const mix=(p,q,t)=>p.map((v,k)=>v+(q[k]-v)*t),rise=i=>1-(1-i/n)**1.35
  for(let i=0;i<n;i++)face([mix(a,d,rise(i)),mix(b,c,rise(i)),mix(b,c,rise(i+1)),mix(a,d,rise(i+1))],tex(2,['a5a3a6','bab6b4','a8aab2','c0babb','aeb0b8','bdb8b4','b2b3bb'][i%7],3.1-.24*i))
 }
 function gable(mid,half,z,back,eave,ridge,m=wash){
  const tri=[[mid-half,eave,z],[mid+half,eave,z],[mid,ridge,z],[mid,ridge,z]],slope=(ridge-eave)/half
  if(m)face(tri,m,tri.map(([x,y])=>[x/m[2],-y/m[2]]))
  for(const k of [-1,1]){
   const x=mid+k*(half+.2),y=eave-.2*slope,near=[[x,y,z+.2],[mid,ridge+.06,z+.2]],far=near.map(([u,v])=>[u,v,back])
   if(k<0)slates(far[0],near[0],near[1],far[1]);else slates(near[0],far[0],far[1],near[1])
   beam(...near,.075,white,4);beam(near[0],far[0],.06,'6d7a72',5)
  }
 }
 // The block between the wings, its dormers and the doorway.
 for(const [x,X] of [[-4.4,-1.2],[1.2,4.2]]){box((x+X)/2,yard,-.6,X-x,3.3,.1,wash);rubble(x,X,-.55,yard,2.9)}
 slates([-6.97,2.86,-.14],[6.8,2.86,-.14],[6.8,9,-4.9],[-6.97,9,-4.9],9)
 box(-.1,2.86,-.34,8.6,.13,.42,white);beam([-4.4,2.88,-.12],[4.2,2.88,-.12],.07,'6d7a72',6)
 for(const x of [-2.82,2.6]){
  outside(x,.94,-.55,.96,1.5,{glass:warm,shutters:shutter});box(x,2.56,-.52,1.5,.24,.1,blue)
  box(x,3.5,-1.9,1.24,1.84,2.1,tex(2,'aeb0b8',2.2))
  outside(x,3.92,-.85,.84,1.36,{glass:warm,sill:false})
  gable(x,.62,-.85,-2.9,5.34,6.25,tex(8,white,1))
  lamp(x,1.7,.25,.62,'ffb962',3.2);glow(x,1.8,-.3,1.2,'ffb35a',.22)
 }
 for(const s of [-1,1]){
  // The sides of the doorway splay back to the wall, each with a sidelight.
  const at=(f,t,out=0)=>[s*(.7+.52*f+.72*out),t,.1-.62*f+.69*out],side=(f,F,t,T,out,m)=>{const [a,b]=s>0?[f,F]:[F,f],[x,,z]=at(a,0,out),[X,,Z]=at(b,0,out);panel(x,t,z,X,T,Z,m)}
  side(0,1,-.02,2.8,0,white);side(.2,.8,.16,.72,.012,tex(8,'e2dccd',1));side(.2,.8,.86,2.2,.012,warm)
  for(const f of [.2,.8])beam(at(f,.84,.02),at(f,2.22,.02),.02,white,4)
  for(let i=0;i<=4;i++)beam(at(.2,.86+i*.335,.02),at(.8,.86+i*.335,.02),.014,white,4)
  for(const [f,w] of [[0,.13],[1,.17]]){const [x,,z]=at(f,0);box(x,-.02,z,w,2.8,w,white);for(const t of [0,2.6])box(x,t,z,w+.07,.14,w+.07,white)}
 }
 box(0,2.24,.07,1.44,.55,.1,white)
 for(let i=-2;i<=2;i++){panel(i*.225-.09,2.36,.126,i*.225+.09,2.66,.126,warm);beam([i*.225-.1125,2.33,.14],[i*.225-.1125,2.69,.14],.014,white,4)}
 box(0,2.78,-.16,2.72,.14,.78,white);box(0,2.92,-.14,2.94,.07,.94,white)
 cyl(0,2.42,.42,.075,.2,lit('ffe5ad',1.5),6,.1);cyl(0,2.62,.42,.12,.09,dark,6,.03);cyl(0,2.4,.42,.04,.03,dark,6,.08);beam([0,2.71,.42],[0,2.8,.42],.012,dark,4)
 lamp(0,2.3,.8,1.7,'ffbd74',5.2);lamp(0,1.1,1.5,.5,'ffbd74',4);glow(0,2.52,.46,1.3,'ffa348',.5)
 frame(0,0,.121,1.144,2.215,0,white)
 hinged(0,0,.009,1.157,2.226,'Front door',-1,1,true)
 box(-.085,yard,.35,4.49,-yard-.004,1.8,blue);box(-.085,yard,1.42,3.7,.15,.36,blue)

 // The wings, the taller of them over the kitchen.
 for(const [x,X,inner] of [[-9.55,-4.4,1],[4.2,9.4,-1]]){
  const mid=(x+X)/2,half=(X-x)/2,at=inner>0?X:x
  box(mid,yard,3,X-x,5.9,.1,wash);box(at-inner*.05,yard,1.25,.1,5.9,3.6,wash)
  rubble(x,X,3.05,yard,5.6);rubble(x,X,3.05,5.6,8.9,{limits:t=>[mid-half*(9-t)/3.4,mid+half*(9-t)/3.4]})
  rubble(-.5,3,at,yard,5.5,{turn:inner})
  gable(mid,half,3.05,-9,5.6,9)
  const awake=inner<0
  outside(mid,.94,3.05,.96,1.5,{glass:awake?warm:dim,shutters:shutter});outside(mid,3.81,3.05,.92,1.4,{glass:dim,shutters:shutter})
  outside(mid,6.95,3.05,.36,.68,{glass:dim,cols:2});for(const [t,w] of [[2.56,1.5],[5.33,1.42],[7.7,.62]])box(mid,t,3.07,w,.22,.1,blue)
  outside(at,.94,1.22,.86,1.3,{k:inner>0?1:3,glass:awake?warm:dim,shutters:shutter})
  outside(at,3.81,1.22,.8,1.3,{k:inner>0?1:3,glass:dim,shutters:shutter})
  if(awake){lamp(mid,1.7,3.7,.7,'ffb962',3.4);lamp(at-.6,1.7,1.22,.6,'ffb962',3);glow(mid,1.8,3.3,1.2,'ffb35a',.22)}
 }
 // The link and the garage, which close the court on the right.
 box(10.25,yard,1.95,1.7,3.3,.1,wash);rubble(9.4,11.1,2,yard,2.9)
 slates([9.4,2.86,2.3],[11.6,2.86,2.3],[11.6,6.15,-.9],[9.4,6.15,-.9],5);outside(10.35,.94,2,.5,1.3,{cols:2,glass:warm,shutters:shutter})
 box(11.15,yard,7.1,.1,3.2,10.2,wash);rubble(2.2,12,11.1,yard,2.8,{turn:-1});box(15.1,yard,12.15,8,3.2,.1,wash)
 for(const z of [4.4,7.4,10.2])outside(11.1,.94,z,.86,1.3,{k:3,glass:dim,shutters:shutter})
 gable(15.1,4,12.2,-2,2.9,7.5)
 for(const [x,z,w] of [[4,-5.2,.8],[6.78,-6.3,1.85]]){box(x,7.2,z,w,2.5,.9,tex(6,'d8c3ae',1.2));box(x,9.7,z,w+.14,.12,1.04,blue);for(let i=0;i<(w>1?3:1);i++)cyl(x+(i-(w>1?1:0))*.5,9.82,z,.11,.3,'a56a4c',8)}

 // Bare woods on every side, and evergreens by the walls.
 for(const [x,z,h] of [[-12.6,5.2,12],[-11.9,12.5,10.5],[-15.5,-1,13],[9.4,15,10.8],[-5.8,20.5,11],[2.8,21,12],[14.5,18,13]])tree(x,z,h,yard,{twigs:'a89a9c'})
 for(let i=0;i<46;i++){
  const a=i/46*2*PI,r=22+random()*9,h=11+random()*6,x=sin(a)*r,z=5+cos(a)*(cos(a)<0?r*1.05:r)
  if(z>-13||Math.abs(x)<26)banner(x,h*.48+yard,z,h*.95,h,0,-a,'8f8893',.86+random()*.3)
  if(i%2)banner(sin(a)*41,5.2,5+cos(a)*39,20,14,7,-a,'8a8ba4')
 }
 for(const [x,z] of [[-3.95,.05],[3.8,.05],[-9,3.75],[-5.1,3.75],[4.9,3.7],[8.7,3.7]])for(let i=0;i<3;i++)bush(x+(i-1)*.5,yard,z+i%2*.14,.42,.6+random()*.4,3,.7)
 for(const s of [-1,1]){box(s*1.72,-.004,.86,.42,.4,.42,blue);bush(s*1.72,.36,.86,.3,.85,5,.9)}

 // Main floor. Finishes are illustrative.
 const cream=tex(8,'f1e7d3',1.7),grey=tex(8,'dfe2d2',1.7),sage=tex(8,'c3c9ac',1.7),paper1=tex(7,'dfe3d2',1.5),butter=tex(8,'f3ead0',1.7)
 const oak=tex(3,'e6d3c2',1.9),flags=tex(15,'cfc8bc',1.9),lino=tex(5,'d6dccb',2),paint=tex(4,'b98f72',1.4)
 const red=tex(8,'8c4038',.9),navy=tex(8,'46566d',.9),moss=tex(8,'75805e',.9),chintz=tex(8,'d9c0a2',.9),rose=tex(8,'c98f86',.9)
 layer(0,0,0,H)
 deck(-.7,-2,.7,0,flags);deck(-5,-4.15,1.2,-2,oak);deck(-6.25,-4.15,-5,-2.7,oak)
 deck(stair.start,-2,-1.35,-.94,oak,0);deck(stair.end,-2,stair.start,-.94,null,0)
 across(-.7,.7,0,[[-.58,.58]],cream,1);along(-.7,-2,0,[],cream);along(.7,-2,0,[],cream)
 across(-5,1.2,-2,[[-2.4,-1.45],[-.55,.55,2.42]],cream)
 along(-5,-4.15,-2,[[-3.85,-2.9]],cream);along(1.2,-4.15,-1.7,[[-3.55,-2.6]],cream)
 along(-1.35,-2,-.94,[],cream);across(stair.end,-1.35,-.94,[],cream,1)
 across(-6.25,-5,-2.7,[],cream);along(-6.25,-4.15,-2.7,[],cream)
 across(-9.07,-4.25,-4.15,[[-6.1,-5.15]],[cream,sage]);across(-4.25,3.85,-4.15,[[-3.4,-1.9,2.3]],[cream,grey]);across(3.85,8.75,-4.15,[[4.45,5.4]],[cream,paper1])
 // Front hall
 shut(-3.75,-2,2,.7,1.98);shut(-5.65,-2.7,2,.76)
 rug(-1.9,-3.08,5,1.15,red,'5b2c2b');table(-.05,-3.86,0,1.2,.38,.8);light(-.42,-3.88,.8,{power:.95})
 {const p=place(-.05,-4.09);p.box(0,1.12,.02,.78,1.05,.04,gold);p.sheet(0,1.17,.045,.68,.95,lit('b9b4a8',.86))}
 ceiling(0,-1,2.36,.15,1.05);ceiling(-.9,-3.05,2.44,.17,1.15);ceiling(-4.1,-3.05,2.44,.17,1.1);ceiling(-5.65,-3.45,2.5,.13,.8)
 painting(-4.3,1.62,-4.06,.7,.9);chair(-4.5,-2.32,2,walnut,red)
 {const p=place(1.13,-2.25,3);p.box(0,0,.16,.42,2.05,.3,walnut);p.box(0,2.05,.16,.5,.07,.36,walnut);p.sheet(0,.35,.315,.24,.85,'2b2422');p.sheet(0,1.48,.315,.3,.34,'efe6cf');p.box(0,.55,.32,.1,.1,.01,gold);p.block(0,.16,.5,.36)}
 flight(stair,H,{carpet:red,tread:tex(4,'d9b48f',1.3),rails:[stair.l+.075]})
 sash(-2.82,-.94,2,.96,.94,1.5,{light:.5})

 // Living room. She sat at a desk opposite the hall doors, then both sat by the fire.
 deck(-4.25,-8.8,3.85,-4.15,oak)
 along(-4.25,-8.8,-4.15,[[-7,-5.95]],[grey,sage]);along(3.85,-8.8,-4.15,[[-8.5,-7.45]],[paper1,grey]);across(-4.25,3.85,-8.8,[],grey)
 for(const z of [-5.03,-7.9])shelves(-4.19,z,1,1.62,{h:2.42,depth:.32})
 const curtain=tex(8,'c9b48c',.6)
 for(const x of [-2.87,-.22,2.37])sash(x,-8.8,0,1.05,.04,2.16,{cols:2,rows:5,drapes:curtain})
 hearth(3.85,-6.2,3,{w:1.7,breast:.36,wide:2.1});painting(3.42,1.86,-6.2,1.15,.74,-2)
 for(const s of [-.62,.62])light(3.28,-6.2+s,1.29,{m:gold,r:.09,tall:.16,power:.32,range:1.7})
 rug(1.1,-6.25,4.4,3.1,red,'2f3d49');sofa(1.75,-4.24,2,2.1,moss,{seats:3});sofa(1.55,-7.42,0,.86,chintz,{seats:1});table(1.75,-5.72,0,1.05,.52,.44)
 paper(1.52,-5.74,.26,.34,.442,'b9422f',0);paper(1.98,-5.68,.24,.32,.442,linen,1)
 table(.35,-4.5,0,.5,.5,.62);light(.35,-4.5,.62,{m:'6d7f86',power:1.15,range:3.8});floorLamp(3.42,-4.6,{power:1})
 table(-1.55,-8.42,0,1.3,.62,.76);chair(-1.55,-7.86,2,walnut,moss);light(-2.02,-8.5,.76,{m:'7c5a3f',r:.16,power:1.05,range:3.6});paper(-1.45,-8.36,.22,.29,.762);box(-1.05,.76,-8.5,.2,.16,.16,walnut)
 rug(-2.4,-6.4,2.2,2.6,navy,'c7b48f');sofa(-.62,-4.24,2,.86,rose,{seats:1});sofa(-3.36,-7.95,1,.84,navy,{seats:1})
 lamp(-2.2,2.3,-6.4,1.25,'ffd9ad',5.2);lamp(1.2,2.4,-6.6,1.1,'ffd9ad',5)

 // Library. His desk faced south beside the window below the nursery's.
 deck(-9.07,-8.8,-4.25,-4.15,oak)
 along(-9.07,-8.8,-4.15,[],sage);across(-9.07,-4.25,-8.8,[],sage)
 for(const z of [-5.03,-7.9])shelves(-4.31,z,3,1.62,{h:2.42,depth:.32})
 for(const z of [-7.92,-4.82])sash(-9.07,z,1,.86,.78,1.52,{drapes:z<-7?undefined:curtain,light:.8})
 sash(-6.75,-8.8,0,1.05,.04,2.16,{cols:2,rows:5,drapes:curtain})
 hearth(-9.07,-6.38,1,{w:1.55,breast:.3,wide:1.9,fire:false});painting(-8.69,1.86,-6.38,1.05,.7,2)
 table(-8.3,-8.4,0,1.14,.64,.76);chair(-8.3,-7.86,2,walnut,red);light(-7.93,-8.5,.76,{m:'4e6a52',r:.17,power:1.35,range:3.8});paper(-8.35,-8.34,.36,.26,.762,'efe5cc');paper(-8.62,-8.46,.2,.27,.762)
 rug(-6.75,-6.4,2.6,3.3,navy,'8a4338')
 sofa(-6.45,-5.55,3,.88,chintz,{seats:1})
 table(-6.75,-4.72,0,.46,.46,.58);light(-6.75,-4.72,.58,{m:gold,power:1.15,range:3.9})
 cyl(-4.9,0,-4.62,.2,.05,walnut,8);cyl(-4.9,.05,-4.62,.03,.6,walnut,6);for(const [t,r,R] of [[.66,.1,.19],[.79,.19,.19],[.92,.19,.1]])cyl(-4.9,t,-4.62,r,.13,tex(8,'6f94a0',.5),12,R);obstacle(-4.9,-4.62,.4,.4)
 lamp(-6.6,2.4,-6.4,1.15,'ffd9ad',5)

 // Dining room, where supper ended a little after nine
 deck(3.85,-8.8,8.75,-4.15,oak);deck(8.75,-8.3,10.05,-4.85,oak)
 across(3.85,8.75,-8.8,[],paper1);along(8.75,-8.8,-8.3,[],paper1);along(8.75,-4.85,-4.15,[],paper1)
 across(8.75,10.05,-8.3,[],paper1);across(8.75,10.05,-4.85,[],paper1);along(10.05,-8.3,-4.85,[],paper1);box(8.75,2.5,-6.575,.16,H-2.5,3.46,paper1)
 sash(10.05,-6.57,3,1.7,.72,1.56,{cols:4,drapes:rose});for(const [z,k] of [[-8.3,0],[-4.85,2]])sash(9.4,z,k,.66,.72,1.56,{cols:2,light:.5})
 sash(6.6,-8.8,0,1.05,.04,2.16,{cols:2,rows:5,drapes:rose})
 hearth(6.75,-4.15,2,{w:1.55,breast:.3,wide:1.9,fire:false});painting(6.75,1.9,-4.53,1.1,.72,-1)
 rug(6.4,-6.62,3.6,2.5,red,'39444b');table(6.4,-6.62,0,2,1.06,.76);for(const s of [-1,1]){for(const a of [-.5,.5])chair(6.4+a,-6.62-s*.76,s>0?0:2,walnut,rose);chair(6.4-s*1.26,-6.62,s>0?1:3,walnut,rose)}
 for(const [a,b] of [[-.5,.32],[-.5,-.32],[.5,.32],[.5,-.32]])cyl(6.4+a,.762,-6.62+b,.12,.014,china,14,.14)
 for(const a of [-.2,.2]){cyl(6.4+a,.762,-6.62,.045,.03,steel,8);cyl(6.4+a,.79,-6.62,.014,.22,linen,6);glow(6.4+a,1.04,-6.62,.16,'ffc46f',.8)}
 drawers(5.12,-8.74,0,1.02,.86,{rows:3,cols:2,d:.4});for(const s of [-.3,0,.3])cyl(5.12+s,.86,-8.52,.05,.12,steel,8,.07)
 table(9.3,-6.57,0,.6,.6,.62);cyl(9.3,.62,-6.57,.12,.2,'a56a4c',10,.17);bush(9.3,.76,-6.57,.24,.55,5,1.05)
 ceiling(6.4,-6.62,1.94,.3,1.7);lamp(9.3,2.2,-6,.7,'ffd9ad',3.4);lamp(4.6,2.3,-7.8,.6,'ffd9ad',3.4)

 // Pantry and kitchen
 deck(1.2,-4.15,5.8,-1.7,lino);deck(1.7,-1.7,4.6,-1.1,lino);deck(4.6,-1.7,9,2.6,lino)
 across(1.2,1.7,-1.7,[],cream,1);along(1.7,-1.7,-1.1,[],cream);across(1.7,4.6,-1.1,[],cream,1);along(5.8,-4.15,-1.7,[],cream)
 along(4.6,-1.7,2.6,[],butter);across(4.6,9,-1.7,[[4.75,5.7]],[butter,cream]);across(4.6,9,2.6,[],butter,1);along(9,-1.7,2.6,[[-.85,.15]],[cream,butter])
 counter(3.15,-1.16,2,2.7,{d:.56,sink:.5});sash(2.62,-1.1,2,.86,1.08,1.2,{light:.6});cabinet(4.02,-1.1,2,.98,{glass:true,h:1})
 counter(2.72,-4.09,0,2.6,{d:.42});cabinet(2.72,-4.15,0,2.6,{glass:true,h:1.05,d:.28});shut(5.8,-3.2,3,.76)
 for(let i=0;i<5;i++)cyl(1.75+i*.42,.9,-3.9,.07,.05,i%2?steel:china,10,.1)
 ceiling(3.1,-2.7,2.45,.17,1.4)
 sash(6.8,2.6,2,.96,1.08,1.36,{light:.6});sash(4.6,1.22,1,.86,1.08,1.3,{light:.6});counter(7,2.54,2,3.2,{sink:.2})
 counter(8.94,1.42,3,1.1);cabinet(9,1.42,3,1.1,{h:.86});range(7.05,-1.64,0,{w:1.15});cabinet(6.1,-1.7,0,.62,{h:.86})
 fridge(8.32,-1.64,0);cyl(8.32,1.55,-1.29,.2,.22,'f6f3ea',14);table(6.6,.42,0,1.5,.84,.77,tex(4,'f3e2c4',1.2))
 for(const [x,z,k] of [[6.6,1.12,2],[5.55,.42,1]])chair(x,z,k,butter);cyl(6.35,.77,.4,.12,.09,'7f9b8c',12,.17);cyl(6.95,.77,.52,.05,.14,china,9);box(6.95,.77,.24,.3,.12,.16,'c89a62')
 {const p=place(4.6,-.55,1);p.cyl(0,1.95,.09,.15,.012,china,16);p.box(0,1.88,.085,.32,.32,.03,iron);p.sheet(0,1.9,.105,.27,.28,china);p.box(.02,2.03,.11,.012,.1,.006,iron);p.box(-.03,2.03,.11,.08,.012,.006,iron)}
 ceiling(6.8,.4,2.42,.21,1.75);lamp(7,1.95,1.7,.7,'fff0d2',3)

 // The staff's end of the west wing
 deck(9,-1,14.1,.65,paint);deck(9.4,-4.15,14.1,-1,oak)
 across(9,14.1,.65,[],cream,1);across(9,14.1,-1,[[9.8,10.75]],[cream,butter]);along(14.1,-4.15,.65,[],butter)
 along(9.4,-4.15,-1,[],butter);across(9.4,14.1,-4.15,[],butter)
 shut(11.5,.65,2,.78);sash(14.1,-.2,3,.86,.06,2.02,{cols:3,rows:5,light:.4})
 {const p=place(10.35,.65,2);p.box(0,1.5,.08,1.1,.09,.03,walnut);for(const a of [-.4,-.13,.14,.41]){p.rod([a,1.52,.08],[a,1.55,.18],.014,gold);if(a<.3)p.box(a,.72,.17,.24,.84,.1,[navy,moss,tex(8,'6a5648',.9)][Math.round((a+.4)/.27)])}}
 ceiling(10.6,-.18,2.45,.14,1.05);ceiling(13,-.18,2.45,.14,.9)
 for(const x of [11.8,13.17])sash(x,-4.15,0,.84,.84,1.42,{drapes:curtain,light:.7});sash(14.1,-2.62,3,.92,.06,2.02,{cols:3,rows:5,light:.6})
 rug(11.9,-2.5,2.7,1.9,moss,'8b5a44');sofa(9.46,-3.05,1,1.5,rose);table(12.35,-2.5,0,1,.8,.74);for(const [x,z,k] of [[12.35,-1.92,2],[11.6,-2.5,1],[13.1,-2.5,3]])chair(x,z,k,walnut,moss)
 light(12.35,-2.6,.74,{m:'9a5c4c',power:1.35,range:4});for(const x of [12.08,12.62])cyl(x,.742,-2.36,.045,.07,china,9,.055)
 drawers(10.62,-4.09,0,.7,1.02,{rows:3,d:.36});box(10.62,1.02,-3.9,.42,.36,.24,walnut);cyl(10.62,1.18,-3.785,.07,.012,'c9b48c',12);painting(9.5,1.65,-3.05,.86,.6,2)
 // The dog kept Betty Gow company here.
 {const p=place(11.2,-3.62,0);p.cyl(0,0,0,.36,.13,tex(4,'c79a6a',.5),14,.4);p.cyl(0,.1,0,.33,.05,rose,14);p.block(0,0,.76,.76)}
 lamp(11.6,2.35,-2.5,1,'ffdcae',4.2)

 // Upstairs
 const nursery=tex(8,'f5ecd9',1.7),blush=tex(8,'f0dfcf',1.7),tiles=tex(15,'f8f9f4',.5),hex=tex(6,'e7e6de',.8)
 layer(0,1,H,2.45)
 deck(-6.1,-4.1,-1.4,-2,oak);deck(-1.4,-4.1,5.8,-2.6,oak);deck(-6.1,-2,stair.end,-.94,oak);deck(2,-2.6,3.3,-.95,oak);deck(stair.end,-2,-1.35,-.94,null)
 along(-6.1,-4.1,-.4,[[-3.95,-3.05]],cream);across(-6.1,-1.35,-.94,[],cream,1);along(-1.4,-2.6,-.94,[],cream)
 across(-1.4,2,-2.6,[],cream,1);along(2,-2.6,-.95,[],cream);across(2,3.3,-.95,[],cream,1);along(3.3,-2.6,-.95,[],cream);across(3.3,5.8,-2.6,[],cream,1);along(5.8,-4.1,-2.6,[],cream)
 balustrade(stair.end,-2,-1.47,-2)
 for(const x of [-.6,1.2])shut(x,-2.6,2,.74,1.98);shut(4.7,-2.6,2,.74,1.98);shut(5.8,-3.35,3,.78,1.98)
 for(const x of [-2.82,2.65])sash(x,x<0?-.94:-.95,2,.84,.86,1.3,{light:.5})
 box(2.65,H,-1.2,1.18,.46,.42,trim);box(2.65,H+.46,-1.2,1.14,.08,.4,rose);obstacle(2.65,-1.2,1.2,.44)
 rug(-.2,-3.38,10.6,.86,red,'5b2c2b');table(4.2,-3.92,0,.9,.32,.76);light(4.2,-3.92,.76,{power:.85})
 ceiling(-4.2,-3.1,H+1.98,.15,1.1);ceiling(1.6,-3.35,H+1.98,.15,1.1);painting(-3.2,H+1.5,-4.01,.8,.6);painting(-1.1,H+1.5,-4.01,.7,.56)

 // The way Betty Gow came in, by the passage and the baby's bathroom
 deck(-7.2,-4.1,-6.1,-.4,oak);deck(-9.07,-4.1,-7.2,-1.1,hex)
 across(-7.2,-6.1,-.4,[],cream,1);along(-7.2,-4.1,-.4,[[-3.1,-2.2]],[cream,tiles])
 across(-9.07,-7.2,-4.1,[],[tiles,nursery]);across(-7.2,-4.95,-4.1,[[-7.1,-6.2]],[cream,nursery]);across(-9.07,-7.2,-1.1,[],tiles,1);along(-9.07,-4.1,-1.1,[],tiles)
 shut(-6.65,-.4,2,.76,1.98);ceiling(-6.65,-1.7,H+2,.13,.45)
 sash(-9.07,-3.15,1,.68,.98,1.1,{cols:2,light:.6});tub(-8.2,-1.17,2,1.6);basin(-8.35,-4.03,0);toilet(-8.99,-2.25,1);ceiling(-8.15,-2.6,H+2,.13,1.1);radiator(-7.55,-4.04,0,.42)

 // Nursery. The crib stood along the wall facing the fireplace, behind a screen.
 deck(-9.07,-8.8,-4.95,-4.1,oak)
 along(-9.07,-8.8,-4.1,[],nursery);across(-9.07,-4.95,-8.8,[],nursery);along(-4.95,-8.8,-4.1,[[-8.7,-7.8]],[tiles,nursery])
 const muslin=tex(8,'f7ead2',.5)
 for(const z of [-7.95,-4.85])sash(-9.07,z,1,.86,.8,1.3,{drapes:muslin,light:.55})
 hearth(-9.07,-6.42,1,{w:1.4,breast:.22,wide:1.6,fire:false});painting(-8.79,H+1.72,-6.42,.72,.5,2)
 {// A French window over a box for toys, with two doors
  const p=place(-6.95,-8.8);p.box(0,.03,.27,1.5,.5,.42,trim);p.box(0,.53,.28,1.58,.04,.47,trim);for(const s of [-1,1]){p.box(s*.37,.09,.485,.7,.4,.016,nursery);p.box(s*.07,.28,.5,.025,.06,.02,gold)}
  p.cyl(-.45,.57,.3,.09,.16,rose,9,.05);p.box(.3,.57,.28,.2,.16,.2,navy);p.box(.52,.57,.32,.14,.11,.14,'d9b45a');p.block(0,.27,1.58,.48)}
 sash(-6.95,-8.8,0,1.15,.66,1.45,{cols:4,rows:3,drapes:muslin,light:.6})
 {// Under the southeast window, a suitcase on a low chest. The sill is a radiator grating.
  const p=place(-9.01,-7.95,1);p.box(0,0,.24,.92,.36,.4,maple);p.box(0,.36,.24,.7,.24,.34,tex(8,'8a5a3c',.7));for(const s of [-1,1])p.box(s*.22,.36,.416,.05,.24,.012,gold);p.rod([-.08,.63,.24],[.08,.63,.24],.014,iron)
  p.box(0,.73,.19,1.1,.045,.32,trim);for(let i=0;i<13;i++)p.box(-.42+i*.07,.776,.2,.035,.004,.2,'b8ab93')
  p.box(.06,.781,.21,.24,.006,.13,lit('fffaf0',1.02));p.block(0,.24,1.1,.46)}
 crib(-5.04,-6.2,3,{l:1.36});shut(-4.95,-4.86,3,.74,1.98)
 for(let i=0;i<3;i++){// The pink and green screen
  const [x,z,X,Z]=[[-5.06,-7.2,-5.44,-7.05],[-5.44,-7.05,-5.82,-7.2],[-5.82,-7.2,-6.2,-7.05]][i]
  for(const [t,T,m] of [[.05,1.42,tex(8,'8fae8b',.8)],[.13,1.34,tex(8,'ecc3bb',.8)]])for(const q of [-1,1]){const o=q*(t<.1?.008:.012);if(q<0)panel(x,H+t,z+o,X,H+T,Z+o,m);else panel(X,H+t,Z+o,x,H+T,z+o,m)}
  for(let j=0;j<5;j++)for(const q of [-1,1]){const f=.25+j%2*.5,s=(Z-z)/(X-x)*.05,u=x+(X-x)*f,v=z+(Z-z)*f+q*.018,t=H+.26+j*.22;panel(u-q*.05,t,v-q*s,u+q*.05,t+.1,v+q*s,['7f9f7a','fbf3df','c9776c'][j%3])}
 }
 obstacle(-5.63,-7.12,1.16,.2);light(-5.26,-7.42,0,{m:gold,r:.12,tall:.95,power:.7,range:2.6});obstacle(-5.26,-7.42,.22,.22)
 drawers(-7.78,-4.16,2,.78,1.02,{rows:4,d:.42,m:maple});table(-5.62,-4.45,0,.72,.42,.72,maple);box(-5.62,H+.72,-4.45,.42,.02,.28,china);for(const a of [-.12,0,.12])cyl(-5.62+a,H+.74,-4.45,.03,.1,a?'9fb7b3':china,8)
 table(-7.15,-5.7,0,.74,.5,.52,maple);chair(-7.15,-5.28,2,maple);rug(-7,-6.25,2.3,2.1,tex(8,'e9d9c4',.8),'a9bd9c')
 box(-7.98,H,-8.45,.26,.3,.14,iron);ceiling(-7.1,-6.3,H+2,.16,1.15);light(-7.78,-4.38,1.02,{m:'b9cbb6',r:.13,tall:.22,power:.7,range:2.6})

 // The connecting bath, and the Lindberghs' bedroom beyond it
 deck(-4.95,-8.8,-4.1,-7.7,oak);deck(-4.1,-8.8,-1.9,-5.9,hex);deck(-1.9,-8.8,3.55,-4.1,oak)
 across(-4.95,-1.9,-8.8,[],tiles);across(-4.95,-4.1,-7.7,[],tiles);along(-4.1,-8.8,-5.9,[[-8.7,-7.8]],tiles);across(-4.1,-1.9,-5.9,[],tiles,1);along(-1.9,-8.8,-4.1,[[-8.7,-7.8]],[blush,tiles])
 sash(-3,-8.8,0,.62,.92,1.16,{cols:2,light:.6});tub(-3,-5.97,2,1.62);basin(-4.03,-7.1,1);toilet(-1.97,-7,3);ceiling(-3,-7.5,H+2,.14,1.2)
 across(-4.95,5.8,-4.1,[[2.15,3.1]],[cream,blush]);across(-1.9,3.55,-8.8,[],blush);along(3.55,-8.8,-4.1,[],blush)
 const floral=tex(8,'c7d0c0',.6)
 for(const x of [-.15,2.4])sash(x,-8.8,0,1.05,.5,1.6,{cols:2,rows:4,drapes:floral})
 hearth(-1.9,-6.05,1,{w:1.45,breast:.26,wide:1.75,fire:false});painting(-1.58,H+1.72,-6.05,.86,.56,2)
 rug(.9,-6.3,3.6,3,tex(8,'b9c4b4',.8),'8d9c8c');bed(3.49,-6.3,3,1.62,'d8dfd2');for(const z of [-5.18,-7.42]){table(3.25,z,0,.44,.44,.62);light(3.25,z,.62,{m:'c9a98f',power:.95,range:3.4})}
 drawers(.45,-4.16,2,1.3,.86,{rows:3,cols:2});{const p=place(.45,-4.16,2);p.box(0,.95,.06,.86,.9,.04,walnut);p.sheet(0,1,.085,.76,.8,lit('b9b4a8',.84))}
 sofa(-1.25,-4.42,2,.84,floral,{seats:1});shut(-.55,-4.1,2,.7,1.98);sofa(1.12,-8.45,0,.9,rose,{seats:1})
 lamp(.6,H+2.05,-6.4,1.2,'ffe0b8',5);lamp(-.6,H+1.6,-7.6,.6,'ffe0b8',3.2)
}
