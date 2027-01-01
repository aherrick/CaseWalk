// Walls, roofs, windows and furniture for the twentieth-century houses. A piece faces
// +z at turn 0, +x at 1, -z at 2 and -x at 3. Its back stands at the point it is given.
const turns=[[1,0,0,1],[0,-1,1,0],[-1,0,0,-1],[0,1,-1,0]]
// Woodwork is painted in the trim color, unless casing names another finish for the
// skirting, the door frames and the surrounds of the windows. Some houses have no crown
// molding, so their walls run plain to the ceiling.
export function modern(api,{pane,trim='f0e9da',door='ece4d3',day,casing,crown}){
 const {box,cyl,beam,face,panel,floor,wall,opening,obstacle,lamp,glow,tex,lit,random,gold,dark}=api
 const walnut=tex(4,'8d6350',1.3),maple=tex(4,'f0d3ae',1.2),iron='2c2b2d',steel='b9bfc1',white='f7f4ec',china=white,linen=tex(8,'fffaf0',1.2)
 const {sin,cos,sqrt,PI}=Math
 let y=0,top=0
 // A hanging light. Some of its glow reaches the ceiling, from either side of the rod.
 const ceiling=(x,z,h,r,energy)=>{api.ceiling(x,z,h,r,energy);for(const s of [-.24,.24])lamp(x+s,h+.25,z,energy*.16,'ffdaac',2.2)}
 const layer=(group,level,at,height,open)=>{y=at;top=height;api.select(group,level,at,height,open)}
 // Everything below is drawn in a piece's own frame: along it, up, then out from its back.
 function place(x,z,k=0){
  const [rx,rz,fx,fz]=turns[k],odd=k%2,at=(a,d)=>[x+a*rx+d*fx,z+a*rz+d*fz]
  return {
   box(a,t,d,w,h,l,m){const [u,v]=at(a,d);box(u,y+t,v,odd?l:w,h,odd?w:l,m)},
   cyl(a,t,d,r,h,m,n=10,R=r){const [u,v]=at(a,d);cyl(u,y+t,v,r,h,m,n,R)},
   rod([a,t,d],[b,T,D],r,m,n=4,caps=false){const [u,v]=at(a,d),[U,V]=at(b,D);beam([u,y+t,v],[U,y+T,V],r,m,n,r,caps)},
   quad(points,m){face(points.map(([a,t,d])=>{const [u,v]=at(a,d);return [u,y+t,v]}),m)},
   sheet(a,t,d,w,h,m){const [u,v]=at(a-w/2,d),[U,V]=at(a+w/2,d);panel(u,y+t,v,U,y+t+h,V,m)},
   slant(a,w,t,d,T,D,m,W=w){const [u,v]=at(a-w/2,d),[U,V]=at(a+w/2,d),[p,q]=at(a-W/2,D),[P,Q]=at(a+W/2,D);face([[u,y+t,v],[U,y+t,V],[P,y+T,Q],[p,y+T,q]],m)},
   flat(a,t,d,w,l,m){const [u,v]=at(a,d),W=(odd?l:w)/2,L=(odd?w:l)/2;floor(u-W,v-L,u+W,v+L,y+t,m)},
   lamp(a,t,d,...light){const [u,v]=at(a,d);lamp(u,y+t,v,...light)},
   glow(a,t,d,...light){const [u,v]=at(a,d);glow(u,y+t,v,...light)},
   block(a,d,w,l){const [u,v]=at(a,d);obstacle(u,v,odd?l:w,odd?w:l)}
  }
 }
 // A wall along x at z, or along z at x, with doorways. A second finish covers the
 // side that faces -z or -x.
 function run(axis,at,from,to,gaps=[],finish,sides=2,h=2.16){
  const [near,far]=Array.isArray(finish?.[0])?finish:[finish]
  const back=(a,b,t)=>far&&(axis?panel(at-.069,y+t,a,at-.069,y+top,b,far):panel(b,y+t,at-.069,a,y+top,at-.069,far))
  const piece=(a,b)=>{
   if(b-a<.01)return
   if(axis)wall(at,a,at,b,near,.12,sides,casing,crown);else wall(a,at,b,at,near,.12,sides,casing,crown)
   back(a,b,0)
  }
  for(const [a,b,H=h] of gaps){piece(from,a);opening(a,b,at,axis,H,near,casing);back(a,b,H);from=b}
  piece(from,to)
 }
 const across=(x,X,z,gaps,finish,sides,h)=>run(0,z,x,X,gaps,finish,sides,h)
 const along=(x,z,Z,gaps,finish,sides,h)=>run(1,x,z,Z,gaps,finish,sides,h)
 // A window from indoors. Floor-length ones are French doors, clear of the skirting.
 function sash(x,z,k,w,sill,h,{cols=3,rows=4,drapes,blind,light=1}={}){
  const p=place(x,z,k),d=sill<.2?.1:.066
  p.sheet(0,sill,d+.004,w,h,pane)
  if(blind)p.sheet(0,sill+h*(1-blind),d+.012,w,h*blind,tex(8,'e9dfc6',1))
  const wood=casing||trim
  for(const s of [-1,1])p.box(s*(w/2+.045),sill-.03,d+.02,.09,h+.05,.055,wood)
  p.box(0,sill+h,d+.025,w+.2,.1,.066,wood)
  p.box(0,sill-.05,d+.05,w+.24,.045,.13,wood)
  for(let i=1;i<cols;i++)p.box(w*(i/cols-.5),sill,d+.018,cols===2?.06:.022,h,.024,trim)
  for(let j=1;j<rows;j++)p.box(0,sill+h*j/rows-.011,d+.018,w,j*2===rows&&sill>.3?.045:.022,.027,trim)
  if(day)p.lamp(0,sill+h*.55,.42,light,day,4.6)
  if(drapes){
   const low=sill>.5?sill-.16:.03
   for(const s of [-1,1])for(let i=0;i<4;i++)p.box(s*(w/2-.02+i*.075),low,d+.1+i%2*.035,.082,sill+h+.1-low,.05,drapes)
   p.rod([-w/2-.32,sill+h+.12,d+.11],[w/2+.32,sill+h+.12,d+.11],.014,gold)
  }
  p.block(0,.12,w+(drapes?.62:.2),drapes?.24:.17)
 }
 // A door that stays shut, on the face of a wall.
 function shut(x,z,k,w=.82,h=2.05,m=door,knob=1){
  const p=place(x,z,k),d=.1
  for(const s of [-1,1])p.box(s*(w/2+.045),0,d+.014,.09,h+.02,.05,trim)
  p.box(0,h,d+.014,w+.18,.1,.05,trim)
  p.box(0,.012,d+.006,w,h-.012,.018,m)
  for(const [t,T] of [[.16,.62],[.92,.98]])for(const s of [-1,1])p.sheet(s*w*.225,t,d+.0165,w*.34,T,tex(8,'d9cfbb',1))
  p.cyl(knob*(w/2-.07),.98,d+.055,.027,.05,gold,7)
 }
 // A shut slab door, and one that stands open. Its hinge is at the point, and it reaches
 // the way it faces.
 const slab=tex(8,'9c5c33',1.6)
 function flush(x,z,k,w=.78,h=2.02,knob=1,m=slab){
  const p=place(x,z,k),d=.09,wood=casing||trim
  for(const s of [-1,1])p.box(s*(w/2+.04),0,d+.012,.08,h+.02,.045,wood)
  p.box(0,h,d+.012,w+.16,.08,.045,wood);p.box(0,.01,d+.004,w,h-.01,.016,m)
  p.cyl(knob*(w/2-.07),.96,d+.05,.027,.05,gold,7)
 }
 function ajar(x,z,k,w=.78,h=2.02,m=slab){
  const p=place(x,z,k)
  p.box(0,.01,w/2,.035,h,w,m);for(const s of [-1,1])p.cyl(s*.045,.95,w-.07,.025,.05,gold,7)
  p.block(0,w/2,.05,w)
 }
 function hearth(x,z,k,{w=1.6,face=trim,slip=tex(6,'e4ddcf',1.2),fire=true,breast=0,wide=w+.5,rise=top}={}){
  const p=place(x,z,k),d=.06+breast,span=w-.62
  if(breast)p.box(0,0,.05+breast/2,wide,rise,breast,face===trim?tex(8,'f2ecdd',1.5):face)
  for(const s of [-1,1]){
   p.box(s*(w/2-.13),0,d+.07,.26,1.12,.14,face)
   p.box(s*(span/2+.025),0,d+.03,.13,.92,.07,slip)
  }
  p.box(0,1.02,d+.07,w,.22,.14,face)
  p.box(0,.8,d+.03,span+.18,.24,.07,slip)
  p.box(0,1.24,d+.12,w+.26,.055,.27,face)
  p.box(0,1.19,d+.1,w+.1,.05,.2,face)
  p.sheet(0,0,d+.004,span,.82,'211c1b')
  p.box(0,0,d+.34,w+.04,.025,.44,slip)
  if(fire){
   for(const [a,t,o] of [[0,.09,.05],[.02,.17,.1],[-.03,.1,.14]])p.rod([a-span*.32,t,d+o],[a+span*.32,t+.03,d+o],.042,tex(13,'6d5345',.5),6)
   p.glow(0,.24,d+.12,.62,'ff9040',.95);p.glow(.05,.18,d+.12,.26,'ffd48a',1.1)
   p.lamp(0,.42,d+.5,1.25,'ff9f55',3.4)
  }
  p.block(0,d+.16,Math.max(w+.2,breast?wide:0),.44+breast)
 }
 // Rows of books show their spines, and their tops below eye level.
 const cloth=['6b3b34','2d4141','8d7350','43485e','5b4a35','7c2f31','3a4a36','a08a63','4b3440']
 function books(p,from,to,t,d,room=.3){
  for(let a=from;a<to-.035;){
   const w=Math.min(to-a,.042+random()*.05),h=room*(.6+random()*.28),m=cloth[Math.floor(random()*cloth.length)]
   if(random()>.07){p.sheet(a+w/2,t,d-random()*.02,w-.004,h,m);if(t<1.5)p.flat(a+w/2,t+h,d-.08,w-.004,.15,m)}
   a+=w
  }
 }
 function shelves(x,z,k,w,{h=2.3,depth=.3,rows=6,m=trim,full=true}={}){
  const p=place(x,z,k),pitch=(h-.18)/rows,bays=Math.max(1,Math.round(w/.95))
  p.box(0,0,depth/2,w,.12,depth,m);p.box(0,h-.06,depth/2+.02,w+.06,.09,depth+.07,m)
  p.sheet(0,.1,.012,w,h-.14,m===trim?'cfc6b2':'5b4032')
  for(let i=0;i<=bays;i++)p.box(w*(i/bays-.5),.1,depth/2,.045,h-.14,depth-.005,m)
  for(let j=0;j<rows;j++){
   const t=.12+j*pitch
   if(j)p.box(0,t-.022,depth/2,w-.03,.024,depth-.02,m)
   if(full)for(let i=0;i<bays;i++)books(p,w*(i/bays-.5)+.03,w*((i+1)/bays-.5)-.03,t,depth-.045,pitch-.03)
  }
  p.block(0,depth/2,w,depth)
 }
 function sofa(x,z,k,w,cover,{seats=2,skirt=true}={}){
  const p=place(x,z,k),arm=.17
  p.box(0,skirt?.03:.13,.43,w-.02,.27,.76,cover)
  for(let i=0;i<seats;i++)p.box((i+.5)/seats*(w-2*arm)-(w-2*arm)/2,.3,.51,(w-2*arm)/seats-.012,.15,.62,cover)
  p.box(0,.3,.14,w-2*arm+.02,.53,.21,cover)
  for(const s of [-1,1])p.box(s*(w/2-arm/2),.05,.44,arm,.55,.8,cover)
  if(!skirt)for(const s of [-1,1])for(const d of [.1,.76])p.box(s*(w/2-.09),0,d,.05,.13,.05,walnut)
  p.block(0,.43,w,.86)
 }
 function table(x,z,k,w,d,h,m=walnut,block=true){
  const p=place(x,z,k)
  p.box(0,h-.035,0,w,.035,d,m);p.box(0,h-.11,0,w-.1,.08,d-.1,m)
  for(const s of [-1,1])for(const q of [-1,1])p.box(s*(w/2-.065),0,q*(d/2-.065),.05,h-.1,.05,m)
  if(block)p.block(0,0,w,d)
 }
 function chair(x,z,k,m=walnut,seat=m){
  const p=place(x,z,k)
  for(const s of [-1,1]){p.box(s*.19,0,-.18,.036,.92,.036,m);p.box(s*.19,0,.19,.036,.44,.036,m)}
  p.box(0,.43,0,.44,.045,.43,seat)
  for(const t of [.6,.73,.86])p.box(0,t,-.18,.36,.05,.022,m)
  p.block(0,0,.42,.42)
 }
 function light(x,z,t,{m='5d7672',r=.19,power=1,range=3.4,tall=.3}={}){
  const p=place(x,z)
  p.cyl(0,t,0,.075,tall*.72,m,9,.045);p.cyl(0,t+tall*.7,0,.013,.12,gold,6)
  p.cyl(0,t+tall,0,r,.2,lit('ffe6bd',1.2),12,r*.68)
  p.glow(0,t+tall+.09,0,.7,'ffc88a',.5);p.lamp(0,t+tall+.12,0,power,'ffc98d',range)
 }
 function floorLamp(x,z,options={}){
  const p=place(x,z)
  p.cyl(0,0,0,.14,.03,gold,10);p.cyl(0,.03,0,.014,1.2,gold,6)
  light(x,z,1.05,{m:gold,r:.21,...options});p.block(0,0,.3,.3)
 }
 function bed(x,z,k,w,cover,{m=walnut,l=1.95,foot=.62,head=1.02,open}={}){
  const p=place(x,z,k)
  p.box(0,0,.035,w+.05,head,.05,m);p.box(0,0,l+.06,w+.05,foot,.045,m)
  p.box(0,.2,l/2+.045,w-.02,.13,l,m);p.box(0,.32,l/2+.045,w,.2,l-.02,linen)
  p.box(0,.36,l*.62,w+.05,.185,l*.72,cover)
  p.box(0,.535,l*.29,w+.055,.03,.2,linen)
  if(open)p.box(w*.14,.55,l*.46,w*.66,.05,.55,linen)
  for(let i=0,n=w>1.2?2:1;i<n;i++)p.box(n>1?(i-.5)*w*.48:0,.52,.27,Math.min(.66,w*.8),.12,.36,linen)
  p.block(0,l/2+.03,w+.06,l+.12)
 }
 function crib(x,z,k,{m='f4efe2',l=1.3,w=.7,cover='dfe7ea'}={}){
  const p=place(x,z,k),bars=(a,b,n)=>{for(let i=1;i<n;i++)p.rod([a[0]+(b[0]-a[0])*i/n,.36,a[1]+(b[1]-a[1])*i/n],[a[0]+(b[0]-a[0])*i/n,1.02,a[1]+(b[1]-a[1])*i/n],.011,m)}
  const L=l/2,ends=[[-L,.03],[L,.03],[L,w],[-L,w]]
  for(const [a,d] of ends)p.box(a,0,d,.045,1.13,.045,m)
  ends.forEach((a,i)=>{const b=ends[(i+1)%4];bars(a,b,i%2?6:11);for(const t of [.33,1.03])p.box((a[0]+b[0])/2,t,(a[1]+b[1])/2,i%2?.03:l,.035,i%2?w:.03,m)})
  p.box(0,.38,w/2+.01,l-.07,.13,w-.08,linen);p.box(.12,.5,w/2+.01,l*.62,.03,w-.06,cover);p.box(-l*.36,.51,w/2+.01,.24,.06,.4,linen)
  p.block(0,w/2,l+.05,w+.06)
 }
 function drawers(x,z,k,w,h,{d=.46,rows=4,cols=1,m=walnut,pull=gold}={}){
  const p=place(x,z,k)
  p.box(0,.06,d/2,w,h-.09,d,m);p.box(0,h-.035,d/2+.01,w+.05,.035,d+.05,m)
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const u=w*((i+.5)/cols-.5),t=.1+j*(h-.17)/rows
   p.box(u,t,d+.006,w/cols-.045,(h-.17)/rows-.028,.016,m)
   for(const s of w/cols>.6?[-1,1]:[0])p.box(u+s*w/cols*.25,t+(h-.17)/rows*.42,d+.022,.07,.02,.018,pull)
  }
  p.block(0,d/2,w,d)
 }
 // A plain rug with a border, or the patterned one.
 function rug(x,z,w,d,m,edge){
  if(!edge){floor(x-w/2,z-d/2,x+w/2,z+d/2,y+.013,m);return}
  floor(x-w/2,z-d/2,x+w/2,z+d/2,y+.011,edge);floor(x-w/2+.16,z-d/2+.16,x+w/2-.16,z+d/2-.16,y+.017,m)
 }
 const paper=(x,z,w,d,t,m=linen,k=0)=>place(x,z,k).box(0,t,0,w,.006,d,m)
 function radiator(x,z,k,w,h=.62){
  const p=place(x,z,k)
  p.box(0,h,.15,w+.06,.03,.2,trim)
  for(let i=0;i<Math.round(w/.075);i++)p.box(-w/2+.04+i*.075,.09,.14,.045,h-.12,.12,'e6dfcf')
  p.block(0,.13,w,.2)
 }
 // Kitchen and bath
 function counter(x,z,k,w,{m='f3eee0',work=tex(8,'c9c2b2',1),d=.6,sink,h=.9,doors=Math.max(1,Math.round(w/.5))}={}){
  const p=place(x,z,k)
  const l=sink-.26,r=sink+.26,back=d/2-.19,front=d/2+.23,mid=d/2+.02,deep=.14
  // A slab, from a to b out from the wall, with the sink cut out of it.
  function slab(t,h,w,a,b,m){
   const c=(a+b)/2
   if(sink===undefined)return p.box(0,t,c,w,h,b-a,m)
   p.box((l-w/2)/2,t,c,l+w/2,h,b-a,m);p.box((r+w/2)/2,t,c,w/2-r,h,b-a,m)
   p.box(sink,t,(a+back)/2,r-l,h,back-a,m);p.box(sink,t,(front+b)/2,r-l,h,b-front,m)
  }
  slab(.09,h-.13,w,.015,d-.015,m);p.box(0,0,d/2-.04,w,.1,d-.1,dark);slab(h-.04,.04,w+.02,-.005,d+.025,work)
  for(let i=0;i<doors;i++){
   const u=w*((i+.5)/doors-.5)
   p.box(u,.13,d-.008,w/doors-.03,h-.21,.016,m);p.box(u+w/doors*.36,h*.62,d+.008,.018,.09,.016,steel)
  }
  if(sink!==undefined){
   p.box(sink,h-deep-.01,mid,r-l,.01,front-back,china);p.cyl(sink,h-deep,mid,.032,.003,steel,9)
   for(const s of [-1,1]){
    const edge=s<0?back:front
    p.box(sink+s*.256,h-deep,mid,.008,deep+.008,front-back,china);p.box(sink,h-deep,edge-s*.004,r-l-.016,deep+.008,.008,china)
    p.box(sink+s*.285,h-.002,mid,.05,.01,front-back+.1,china);p.box(sink,h-.002,edge+s*.025,r-l,.01,.05,china)
   }
   p.rod([sink,h,.09],[sink,h+.24,.09],.014,steel,6);p.rod([sink,h+.24,.09],[sink,h+.22,.27],.013,steel,6)
  }
  p.block(0,d/2,w,d+.03)
 }
 function cabinet(x,z,k,w,{m='f3eee0',t=1.42,h=.78,d=.32,doors=Math.max(1,Math.round(w/.45)),glass}={}){
  const p=place(x,z,k)
  p.box(0,t,.06+d/2,w,h,d,m)
  for(let i=0;i<doors;i++){
   const u=w*((i+.5)/doors-.5)
   p.box(u,t+.03,.068+d,w/doors-.028,h-.06,.016,m)
   if(glass){
    p.sheet(u,t+.09,.0775+d,w/doors-.13,h-.18,lit('6f665a',.9))
    for(let j=0;j<3;j++){const T=t+.1+j*(h-.18)/3;p.box(u,T-.012,.079+d,w/doors-.13,.014,.004,m);for(const s of [-1,0,1])p.box(u+s*(w/doors-.13)*.31,T+.004,.079+d,(w/doors-.13)*.24,(h-.18)*(s?.13:.2),.003,china)}
   }
   p.box(u+w/doors*.34,t+.07,.082+d,.016,.08,.014,steel)
  }
 }
 function range(x,z,k,{w=1,m='f5f1e6',pots=true}={}){
  const p=place(x,z,k)
  p.box(0,.08,.33,w,.82,.62,m);p.box(0,0,.31,w-.06,.09,.54,dark)
  p.box(0,.9,.33,w+.01,.025,.63,'44474a');p.box(0,.92,.05,w,.22,.06,m)
  p.box(-w*.21,.2,.645,w*.52,.48,.014,m);p.box(-w*.21,.6,.67,w*.42,.022,.025,steel)
  p.box(w*.29,.2,.645,w*.32,.48,.014,m)
  for(let i=0;i<4;i++){p.cyl((i-1.5)*w*.19,.78,.655,.02,.03,dark,7);p.cyl((i%2?.24:-.24)*w,.925,i<2?.2:.46,.095,.012,'1d1d1f',10)}
  if(pots){p.cyl(-.24*w,.937,.46,.1,.12,steel,12,.105);p.cyl(.24*w,.937,.2,.085,.17,'b86f45',12,.06)}
  p.block(0,.33,w,.66)
 }
 function fridge(x,z,k,{w=.76,h=1.55,m='f6f3ea'}={}){
  const p=place(x,z,k)
  p.box(0,.07,.35,w,h-.07,.64,m);p.box(0,.1,.68,w-.03,h-.14,.035,m);p.box(w*.34,h*.52,.71,.03,.24,.03,steel);p.box(0,0,.33,w-.08,.08,.56,dark)
  p.block(0,.35,w,.7)
 }
 function tub(x,z,k,l=1.6,w=.72,china=white){
  const p=place(x,z,k)
  p.box(0,0,w/2,l,.5,w,china);p.box(0,.5,.05,l,.05,.09,china);p.box(0,.5,w-.05,l,.05,.09,china)
  for(const s of [-1,1])p.box(s*(l/2-.05),.5,w/2,.09,.05,w,china)
  p.box(0,.502,w/2,l-.2,.006,w-.19,'dfe5e2');p.rod([l/2-.05,.7,w/2],[l/2-.2,.7,w/2],.018,steel,6)
  p.block(0,w/2,l,w)
 }
 function basin(x,z,k,china=white){
  const p=place(x,z,k)
  p.cyl(0,0,.24,.09,.74,china,10,.07);p.box(0,.74,.24,.56,.13,.42,china);p.box(0,.872,.26,.42,.006,.28,'dfe5e2')
  p.rod([0,.87,.08],[0,.98,.08],.014,steel,6);p.rod([0,.98,.08],[0,.95,.2],.013,steel,6)
  p.box(0,1.28,.075,.5,.62,.03,trim);p.sheet(0,1.32,.093,.42,.54,lit('aebcc0',.8));p.block(0,.24,.56,.44)
 }
 function toilet(x,z,k,china=white){
  const p=place(x,z,k)
  p.box(0,.36,.12,.46,.36,.18,china);p.box(0,.72,.12,.49,.035,.2,china)
  p.cyl(0,0,.4,.12,.36,china,10,.19);p.cyl(0,.36,.4,.2,.04,china,12)
  p.block(0,.3,.46,.6)
 }
 function television(x,z,k,{w=.62,m=walnut,on='b9cdd6'}={}){
  const p=place(x,z,k)
  p.box(0,.02,.27,w,.98,.5,m);p.box(0,.5,.525,w-.07,.44,.02,'2a2523');p.sheet(0,.54,.537,w-.16,.36,lit(on,.95))
  p.sheet(0,.09,.524,w-.12,.34,tex(8,'8c7653',.4));for(const s of [-1,1])p.cyl(s*w*.28,.44,.53,.018,.025,gold,7)
  p.lamp(0,.8,.9,.5,on,2.4);p.block(0,.27,w,.52)
 }
 // A desk phone with a dial. The handset lies across the top, over its coiled cord.
 function telephone(x,z,t,k=0){
  const p=place(x,z,k),shell='2f2e31'
  const ring=(h,w,back,front)=>[[-w,t+h,back],[w,t+h,back],[w,t+h,front],[-w,t+h,front]]
  const low=ring(.002,.102,-.112,.114),lip=ring(.026,.1,-.11,.112),crown=ring(.108,.064,-.084,-.008)
  for(const [a,b] of [[low,lip],[lip,crown]])for(const [i,j] of [[3,2],[2,1],[1,0],[0,3]])p.quad([a[i],a[j],b[j],b[i]],shell)
  p.quad([3,2,1,0].map(i=>crown[i]),shell)
  // On the slope: across it, up it, then out from it.
  const on=(a,v,o)=>[a,t+.026+v*.564+o*.826,.112-v*.826+o*.564]
  const disc=(r,o,O,m,n)=>p.rod(on(0,.073,o),on(0,.073,O),r,m,n,true)
  disc(.054,0,.003,'ddd6c5',18);disc(.0455,.003,.008,'1a191b',18);disc(.0155,.008,.0095,'efe9da',10)
  for(let i=0;i<10;i++){
   const a=.5+i*.56,u=.0315*sin(a),v=.073+.0315*cos(a),h=.0058
   p.quad([[u-h,v-h],[u+h,v-h],[u+h,v+h],[u-h,v+h]].map(([a,b])=>on(a,b,.0086)),'ddd6c5')
  }
  for(const s of [-1,1]){
   p.box(s*.042,t+.108,-.046,.02,.032,.062,shell);p.cyl(s*.096,t+.1,-.046,.027,.034,shell,10,.022)
   p.rod([s*.1,t+.136,-.046],[s*.058,t+.151,-.046],.0135,shell,8,true)
  }
  p.rod([-.06,t+.151,-.046],[.06,t+.151,-.046],.0125,shell,8)
  const coil=i=>{
   const q=i/108,r=1-q,a=i*1.26,bend=(...c)=>c[0]*r**3+3*c[1]*r*r*q+3*c[2]*r*q*q+c[3]*q**3
   return [bend(-.098,-.18,-.24,-.1)+.0062*cos(a),t+Math.max(.009,bend(.1,.05,-.03,.018))+.0062*sin(a),bend(-.046,-.1,.07,.05)]
  }
  for(let i=0;i<108;i++)p.rod(coil(i),coil(i+1),.0021,shell,3)
 }
 // The straight stairs, on the line the walker climbs, with a handrail at each place given.
 function flight({l,r,start,end,sideways},rise,{steps=14,tread=maple,carpet,rails=[]}={}){
  const run=(end-start)/steps,mid=(l+r)/2,step=rise/steps,depth=Math.abs(run)
  const put=(u,v,t,w,d,h,m)=>sideways?box(v,t,u,d,h,w,m):box(u,t,v,w,h,d,m)
  for(let i=0;i<steps;i++){
   const v=start+run*(i+.5),t=(i+1)*step,out=v-run*.06
   put(mid,v,t-step-.05,r-l,depth,step+.01,trim);put(mid,out,t-.04,r-l,depth*1.12,.04,tread)
   if(carpet){put(mid,out,t-.002,(r-l)*.62,depth*1.14,.009,carpet);put(mid,start+run*i,t-step,(r-l)*.62,.012,step-.03,carpet)}
  }
  for(const u of rails){
   const at=(v,t)=>sideways?[v,t,u]:[u,t,v]
   beam(at(start-run,.92),at(end,rise+.92),.028,walnut,7)
  }
 }
 function balustrade(x,z,X,Z){
  const n=Math.round(Math.hypot(X-x,Z-z)/.125),at=(i,t)=>[x+(X-x)*i/n,y+t,z+(Z-z)*i/n]
  for(let i=1;i<n;i++)beam(at(i,0),at(i,.88),.014,trim,4,.014,false)
  beam(at(0,.9),at(n,.9),.034,walnut,6);beam(at(0,.05),at(n,.05),.03,trim,4)
  for(const i of [0,n]){const [u,,v]=at(i,0);box(u,y,v,.09,1.02,.09,walnut);box(u,y+1.02,v,.12,.04,.12,walnut)}
  obstacle((x+X)/2,(z+Z)/2,Math.abs(X-x)+.09,Math.abs(Z-z)+.09)
 }
 // The path to the front door, on the curve that the walk follows.
 function drive(half,surface,at,from=1.9,to=20.5,scale=.55){
  const middle=z=>-.036*Math.max(0,z-2)**2
  for(let z=from;z<to;z+=.55){
   const Z=Math.min(to,z+.55),p=[[middle(Z)-half,at,Z],[middle(Z)+half,at,Z],[middle(z)+half,at,z],[middle(z)-half,at,z]]
   face(p,surface,p.map(([x,,v])=>[x*scale,v*scale]))
  }
 }
 // A sash window from outdoors, lit from inside or dark, with its sill and shutters.
 function outside(x,t,z,w,h,{k=0,cols=3,rows=4,glass,shutters,frame='f3efe4',sill=true}={}){
  const level=y;y=0
  const p=place(x,z,k)
  p.box(0,t-.05,.01,w+.16,h+.13,.07,frame);p.sheet(0,t,.05,w,h,glass)
  for(let i=1;i<cols;i++)p.box(w*(i/cols-.5),t,.06,.026,h,.026,frame)
  for(let j=1;j<rows;j++)p.box(0,t+h*j/rows-.012,.06,w,j*2===rows?.045:.024,.028,frame)
  if(sill)p.box(0,t-.12,.05,w+.3,.075,.2,frame)
  if(shutters)for(const s of [-1,1]){
   const u=s*(w*.75+.1)
   p.box(u,t-.04,.02,w*.46,h+.1,.05,shutters)
   for(const [a,b] of [[.05,.4],[.53,.4]])p.box(u,t+h*a,.05,w*.35,h*b,.02,shutters)
  }
  y=level
 }
 // A roof slope in bands that narrow toward the ridge. Points run along the eave, then back.
 function slope(a,b,c,d,n,tints,size=3.1){
  const mix=(p,q,t)=>p.map((v,k)=>v+(q[k]-v)*t),rise=i=>1-(1-i/n)**1.35
  for(let i=0;i<n;i++)face([mix(a,d,rise(i)),mix(b,c,rise(i)),mix(b,c,rise(i+1)),mix(a,d,rise(i+1))],tex(2,tints[i%tints.length],size-.24*i))
 }
 // The end wall under a roof, if given a finish, with the two slopes behind it.
 function gable(mid,half,z,back,eave,ridge,roof,{m,edge='f4f0e6',gutter='6d7a72'}={}){
  const tri=[[mid-half,eave,z],[mid+half,eave,z],[mid,ridge,z],[mid,ridge,z]],pitch=(ridge-eave)/half
  if(m)face(tri,m,tri.map(([x,t])=>[x/m[2],-t/m[2]]))
  for(const k of [-1,1]){
   const x=mid+k*(half+.2),t=eave-.2*pitch,near=[[x,t,z+.2],[mid,ridge+.06,z+.2]],far=near.map(([u,v])=>[u,v,back])
   if(k<0)roof(far[0],near[0],near[1],far[1]);else roof(near[0],far[0],far[1],near[1])
   beam(...near,.075,edge,4);beam(near[0],far[0],.06,gutter,5)
  }
 }
 // Lapped boards. Each course leans back to its top, where a shaded bevel meets the next.
 // Under a roof, w gives the width at each height.
 function boards(x,z,k,w,t,T,{m=tex(8,'f3f0e6',1.6),shade='a3a49f',course=.15}={}){
  const p=place(x,z,k),n=Math.max(1,Math.round((T-t)/course)),h=(T-t)/n,at=w.call?w:()=>w
  for(let i=0;i<n;i++){const u=t+i*h,v=u+h-.022;p.slant(0,at(u),u,.024,v,.004,m,at(v));p.slant(0,at(v),v,.004,u+h,.024,shade,at(u+h))}
 }
 // A finish whose grain stands upright, such as boards or plywood. The first point is on
 // the left, seen from the room.
 function upright(x,z,X,Z,m,t=0,T=top){
  const s=m[2],d=Math.hypot(X-x,Z-z),q=random()
  face([[x,t,z],[X,t,Z],[X,T,Z],[x,T,z]],m,[[t/s+q,0],[t/s+q,d/s],[T/s+q,d/s],[T/s+q,0]])
 }
 // Distant trees stand in front of a low dark bank, so no sky shows under them.
 function bank(x,z,r,at,from,to){
  const n=16,p=i=>{const a=from+(to-from)*i/n;return [x+sin(a)*r,z+cos(a)*r]}
  for(let i=0;i<n;i++){const [u,v]=p(i),[U,V]=p(i+1);panel(u,at,v,U,at+1.5,V,lit('6a6f55',.8))}
 }
 // A chain-link fence
 function fence(x,z,X,Z,at){
  const n=Math.round(Math.hypot(X-x,Z-z)/2.9)
  for(let i=0;i<=n;i++){const u=x+(X-x)*i/n,v=z+(Z-z)*i/n;beam([u,at,v],[u,at+1.56,v],.028,'aeb3b1',4,.028,false)}
  for(const [t,r] of [[1.52,.022],[1.02,.007],[.52,.007],[.06,.007]])beam([x,at+t,z],[X,at+t,Z],r,'a9aeac',t>1.5?4:3,r,false)
 }
 // A bare tree: a trunk, forking limbs and sprays of twigs.
 function tree(x,z,h,at,{twigs,m=tex(13,'8d7a78',1.6),lean=.3}={}){
  const r=h*.022,fork=h*.36
  beam([x,at,z],[x+lean*.4,at+fork,z],r,m,7,r*.7,false)
  for(let i=0;i<7;i++){
   const a=i*2.4+x,s=h*(.2+random()*.12),u=x+lean+cos(a)*s,v=z+sin(a)*s,t=at+h*(.66+random()*.26)
   beam([x+lean*.4,at+fork*(.8+i*.03),z],[u,t,v],r*.5,m,5,r*.09,false)
   if(twigs)api.banner(u,t+h*.02,v,h*.42,h*.44,0,-a,twigs)
  }
 }
 // A tree in full leaf: a trunk that forks into a crown of leaf clumps.
 function leafy(x,z,h,at,{wide=.3,clumps=16,light=.9,m=tex(13,'8d7a78',1.6)}={}){
  const fork=at+h*.33,r=h*.024
  beam([x,at,z],[x,fork,z],r,m,8,r*.75,false)
  for(let i=0;i<clumps;i++){
   const v=1-2*(i+.5)/clumps,a=i*2.4+x,s=sqrt(1-v*v)*h*wide*.74,u=x+cos(a)*s,w=z+sin(a)*s,t=at+h*(.66+v*.24),R=h*(.115+random()*.035)
   if(i%3===1)beam([x,fork-.1,z],[u,t,w],r*.5,m,5,r*.12,false)
   api.bush(u,t-R*.9,w,R*.95,R*2,3,light*(.8+.2*v))
  }
 }
 // A neighbor's house under a low gable. Its front stands at the point, at ground level.
 function neighbor(x,z,k,w,d,m,{at=0,h=2.5,rise=1,roof=tex(2,'cdc6bd',2.9),glass=lit('5b6b70',.8),eave=.45,door='f3efe4'}={}){
  const level=y;y=0
  const p=place(x,z,k),[rx,rz]=turns[k],a=w/2,A=a+.3,e=at+h,top=e+rise,low=e-.06,half=d/2
  p.quad([[-a,at,0],[a,at,0],[a,e,0],[-a,e,0]],m);p.quad([[a,at,0],[a,at,-d],[a,e,-d],[a,e,0]],m);p.quad([[-a,at,-d],[-a,at,0],[-a,e,0],[-a,e,-d]],m)
  p.quad([[a,e,0],[a,e,-d],[a,top-.07,-half],[a,top-.07,-half]],m);p.quad([[-a,e,-d],[-a,e,0],[-a,top-.07,-half],[-a,top-.07,-half]],m)
  p.quad([[-A,low,eave],[A,low,eave],[A,top,-half],[-A,top,-half]],roof);p.quad([[A,low,-d-eave],[-A,low,-d-eave],[-A,top,-half],[A,top,-half]],roof)
  p.box(0,low-.07,eave,w+.6,.12,.05,door);for(const u of [-.33,.02,.36])outside(x+rx*w*u,at+.95,z+rz*w*u,1.4,1.15,{k,cols:3,rows:2,glass,sill:false})
  p.box(w*.19,at,.03,.95,2.1,.05,door);y=level
 }
 // A car, its nose toward the way it faces. Each row of the body is a distance along it
 // from the middle, half its width there, then the heights of its sill, waist and
 // shoulder. The cabin is the foot and head of the rear glass, the same of the windshield,
 // then its two heights and two half widths.
 function car(x,z,k,at,{body,cabin,wheels,r=.33,m,top=m,pane=lit('4d5b60',.9),chrome='dfe3e2',tail='9c2f28',pillars=[.5]}){
  const level=y;y=at
  const p=place(x,z,k),[foot,head,brow,cowl,lo,hi,wide,slim]=cabin,tyre='1d1c1d'
  // Turns each panel to face away from the middle of the car.
  function skin(q,m){
   const [u,v]=[1,3].map(i=>q[i].map((n,j)=>n-q[0][j])),c=[0,1,2].map(i=>(q[0][i]+q[2][i])/2-[0,lo*.7,0][i])
   const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
   p.quad(n[0]*c[0]+n[1]*c[1]+n[2]*c[2]*.3<0?[q[1],q[0],q[3],q[2]]:q,m)
  }
  const rib=([d,w,...t],s)=>[[s*w*.93,t[0],d],[s*w,t[1],d],[s*w*.9,t[2],d],[0,t[2]+.05,d]]
  for(const s of [-1,1]){
   for(let i=1;i<body.length;i++){
    const a=rib(body[i-1],s),b=rib(body[i],s);for(let j=0;j<3;j++)skin([a[j],b[j],b[j+1],a[j+1]],m)
    p.rod([a[1][0]+s*.006,a[1][1],a[1][2]],[b[1][0]+s*.006,b[1][1],b[1][2]],.012,chrome,3)
   }
   for(const row of [body[0],body.at(-1)]){const a=rib(row,s),b=rib(row,0);for(let j=0;j<2;j++)skin([a[j],b[j],b[j+1],a[j+1]],m)}
   const w=(t)=>s*(wide+(slim-wide)*(t-lo)/(hi-lo)),post=(a,b)=>p.rod([w(lo),lo,a],[w(hi),hi,b],.03,top)
   skin([[w(lo),lo,foot],[w(lo),lo,cowl],[w(hi),hi,brow],[w(hi),hi,head]],pane);post(foot,head);post(cowl,brow)
   for(const u of pillars)post(foot+(cowl-foot)*u,head+(brow-head)*u)
   p.rod([w(hi),hi,head],[w(hi),hi,brow],.035,top)
   for(const d of wheels){const side=body.find(q=>q[0]>=d)[1];p.rod([s*(side-.2),r,d],[s*(side+.005),r,d],r,tyre,12,true);p.rod([s*side,r,d],[s*(side+.015),r,d],r*.58,chrome,12,true)}
  }
  for(const [a,b] of [[foot,head],[cowl,brow]])skin([[-wide,lo,a],[wide,lo,a],[slim,hi,b],[-slim,hi,b]],pane)
  for(const s of [-1,1])skin([[0,hi+.06,head],[0,hi+.06,brow],[s*slim,hi,brow],[s*slim,hi,head]],top)
  for(const [row,o] of [[body[0],-1],[body.at(-1),1]]){
   const [d,w,t,,T]=row;p.box(0,t,d+o*.05,w*1.9,.13,.1,chrome)
   for(const s of [-1,1])p.box(s*w*.76,T-.17,d+o*.012,w*.24,.12,.03,o>0?'f4f1e4':tail)
  }
  const from=body[0][0]-.1,to=body.at(-1)[0]+.1
  p.block(0,(from+to)/2,2*Math.max(...body.map(row=>row[1])),to-from);y=level
 }
 // Stones for a wall, cut around its openings and set proud of the mortar. Points run along
 // the wall, then up. An opening is its two sides, its foot and its head.
 const on=(x,z,k)=>{const c=[1,0,-1,0][k],s=[0,1,0,-1][k];return (a,t,o=0)=>[x+a*c+o*s,t,z-a*s+o*c]}
 const blend=(a,b,t)=>a+(b-a)*t
 function cut(q,a,b,c){
  const out=[]
  q.forEach((p,i)=>{
   const r=q[(i+1)%q.length],u=a*p[0]+b*p[1]-c,v=a*r[0]+b*r[1]-c
   if(u<=0)out.push(p)
   if(u*v<0){const t=u/(u-v);out.push([blend(p[0],r[0],t),blend(p[1],r[1],t)])}
  })
  return out
 }
 function masonry(at,[a,b,t,T],holes,cells,tints,mortar){
  const sheet=(l,r,lo,hi)=>r-l>.01&&hi-lo>.01&&face([[l,lo],[r,lo],[r,hi],[l,hi]].map(q=>at(...q)),mortar)
  let from=a;for(const [l,r,lo,hi] of [...holes,[b,b,T,T]]){sheet(from,l,t,T);sheet(l,r,t,lo);sheet(l,r,hi,T);from=r}
  for(const cell of cells){
   let parts=[cell];const m=tints[Math.floor(random()*tints.length)],u=random()*9,v=random()*9
   for(const [l,r,lo,hi] of holes)parts=parts.flatMap(q=>{
    if(q.every(p=>p[0]<=l)||q.every(p=>p[0]>=r)||q.every(p=>p[1]<=lo)||q.every(p=>p[1]>=hi))return [q]
    const over=cut(cut(q,-1,0,-l),1,0,r);return [cut(q,1,0,l),cut(q,-1,0,-r),cut(over,0,1,lo),cut(over,0,-1,-hi)].filter(q=>q.length>2)
   })
   for(const q of parts)for(let i=1;i<q.length-1;i+=2){const c=[q[0],q[i],q[i+1],q[Math.min(i+2,q.length-1)]];face(c.map(([a,t])=>at(a,t,.014)),m,c.map(([a,t])=>[a/m[2]+u,v-t/m[2]]))}
  }
 }
 // Angular slabs. Each is the part of the wall that lies nearest to its own point.
 function slabs([a,b,t,T],s=.58){
  const n=Math.round((b-a)/s),rows=Math.round((T-t)/s/.8),w=(b-a)/n,h=(T-t)/rows,seeds=[],cells=[]
  for(let j=-1;j<=rows;j++)for(let i=-1;i<=n;i++)seeds.push([a+w*(i+.5+(j&1)*.5+(random()-.5)*.85),t+h*(j+.5+(random()-.5)*.85)])
  for(const [x,y] of seeds){
   let q=[[a,t],[b,t],[b,T],[a,T]]
   for(const [X,Y] of seeds){const u=X-x,v=Y-y,d=Math.hypot(u,v);if(d>.001&&d<s*3)q=cut(q,u/d,v/d,(u*(x+X)+v*(y+Y))/2/d-.012)}
   if(q.length>2)cells.push(q)
  }
  return cells
 }
 // Squared blocks of several sizes, fitted together
 function blocks([a,b,t,T]){
  const n=Math.round((b-a)/.21),rows=Math.round((T-t)/.17),w=(b-a)/n,h=(T-t)/rows,full=new Set(),cells=[]
  const free=(i,j,p,q)=>{for(let c=i;c<i+p;c++)for(let r=j;r<j+q;r++)if(c>=n||r>=rows||full.has(c+r*n))return false;return true}
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   if(full.has(i+j*n))continue
   const [p,q]=[[3,2],[2,1],[3,1],[1,2],[2,2],[4,1],[2,1],[1,1]].slice(Math.floor(random()*7)).find(([p,q])=>free(i,j,p,q)),x=a+i*w,y=t+j*h,g=.008
   for(let c=i;c<i+p;c++)for(let r=j;r<j+q;r++)full.add(c+r*n)
   cells.push([[x+g,y+g],[x+w*p-g,y+g],[x+w*p-g,y+h*q-g],[x+g,y+h*q-g]])
  }
  return cells
 }
 return {layer,place,ceiling,across,along,sash,shut,flush,ajar,hearth,shelves,sofa,table,chair,light,floorLamp,bed,crib,drawers,rug,paper,radiator,
  counter,cabinet,range,fridge,tub,basin,toilet,television,telephone,flight,balustrade,drive,outside,slope,gable,boards,upright,tree,leafy,bank,fence,
  neighbor,car,on,masonry,slabs,blocks,walnut,maple,iron,steel,china,linen,trim}
}
