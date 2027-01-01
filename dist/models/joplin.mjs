// The garage apartment in Joplin, after the plan and photographs in its National Register
// nomination and the city engineer's drawing of April 1933, which measures the front. The
// wooden garage doors, the bare trees and the open country follow a newspaper photograph
// taken that week. Furniture, the colors of the cars and the neighbors are illustrative.
import {modern} from './modern.mjs'
export function joplin(api,{height:H,stair}){
 const {box,beam,cyl,face,floor,panel,hinged,deck,obstacle,banner,bush,lamp,glow,painting,tex,lit,random,gold,dark,walls,portals}=api
 const kit=modern(api,{trim:'f1ede2',day:'f3f2e6'}),{layer,place,ceiling,across,along,shut,ajar,sofa,table,chair,light,floorLamp,drawers,rug,paper,counter,tub,basin,toilet,flight,neighbor,slope,tree,bank,on,masonry,slabs,blocks,walnut,maple,iron,steel,china,linen,trim}=kit
 const {sin,cos,PI,hypot,min,max,abs,round,floor:whole}=Math
 // Walls, from west to east and from front to back. The stone stands outside them.
 const W=-.68,P=.68,Q=3.7,B=4.84,E=7.03,N=-8.32,M=-5,D=-3.05,west=-1.06,east=7.27,south=.2,north=-8.58
 const turf=tex(9,'a9a262',2.3),gravel=tex(6,'cdbc9b',1.9),concrete=tex(6,'d5cdbd',2),lime=tex(6,'e3dac4',1.4),paint=tex(8,'f0ebdd',1.2),roller=tex(8,'dccd9f',1.2)

 // The ground. 34th Street falls away to the east, and the drive slopes down to it.
 const clamp=t=>max(0,min(1,t)),ease=t=>(t=clamp(t))*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t
 const soft=u=>u>0?u*u/(u+4):0,fall=x=>-.095*soft(x-7.6)+.045*soft(-9-x)
 function lie(x,z){
  const road=fall(x)-.43,drive=-.01-.42*clamp((z-.5)/4.1),lawn=x=>mix(x<0?.3+fall(x):-.12-.6*ease((x-east)/1.8)+.5*fall(x),road,ease(z/4.6))
  if(z>=4.6)return road+max(0,z-17)*.02
  return x<=west||x>=east?lawn(x):x<-.69?mix(lawn(west),drive,(x-west)/(-.69-west)):x>6.86?mix(drive,lawn(east),(x-6.86)/(east-6.86)):drive
 }
 const xs=[-51,-38,-28,-20,-14,-9,-5.5,-2.8,west,-.69,.74,6.86,east,8.2,9.2,10.8,13,16.5,21,27,35,43,51],zs=[-51,-36,-24,-16,north,-5.6,-2.7,south,1.6,3.1,4.6,6,6.4,9,11.7,14.4,14.8,16.2,19,24,32,41,51]
 for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
  const x=xs[i-1],X=xs[i],z=zs[j-1],Z=zs[j],u=(x+X)/2,v=(z+Z)/2
  if(u>west&&u<east&&v>north&&v<south)continue
  const walk=(v>4.6&&v<6||v>14.8&&v<16.2)&&u<9.2||v>south&&v<4.6&&u>-.69&&u<.74,m=walk?concrete:v>6.4&&v<14.4||v>south&&v<4.6&&u>.74&&u<6.86?gravel:turf
  const p=[[x,Z],[X,Z],[X,z],[x,z]];face(p.map(([a,b])=>[a,lie(a,b),b]),m,p.map(([a,b])=>[a/m[2],b/m[2]]))
  // Far ground needs no fine shadows
  const f=api.faces.at(-1),d=max(-10-x,X-14,-12-z,Z-17);if(d>0){f.w=min(f.w,2.4);f.h=min(f.h,2.4)}
 }

 // Stone in angular slabs and in squared blocks
 const buff=['d9c398','cbb891','bdae90','e2cfa2','c9ae7c','d3c4a4','b9a988','dcbc84'].map(c=>tex(6,c,1.1)),grey=['d9ceb6','ccc0a7','ded4be','c5b9a0','d4c8ae'].map(c=>tex(6,c,.9)),joint=tex(6,'8d816c',1.2),bed=tex(6,'aa9f8a',1.2)

 // Craftsman windows: small lights over one large pane, in a surround of dressed stone. The
 // two over the drive are real openings.
 const glass=lit('77827f',.9)
 function sashes(x,z,k,[l,r,lo,hi],n,{lights=4,open,both}={}){
  const p=place(x,z,k),f=.05,d=-.1,u=(r-l-2*f-(n-1)*.1)/n,h=hi-lo-2*f,mid=lo+f+h/2,c=(l+r)/2
  p.box(c,lo-.12,.03,r-l+.3,.12,.2,lime);p.box(c,hi,.01,r-l+.34,.19,.06,lime)
  p.quad([[l,lo,0],[l,lo,-.15],[l,hi,-.15],[l,hi,0]],lime);p.quad([[r,lo,-.15],[r,lo,0],[r,hi,0],[r,hi,-.15]],lime);p.quad([[l,hi,-.15],[r,hi,-.15],[r,hi,0],[l,hi,0]],lime)
  for(const a of [l+f/2,r-f/2])p.box(a,lo,d,f,hi-lo,.07,paint);for(const t of [lo,hi-f])p.box(c,t,d,r-l,f,.07,paint)
  for(let i=0;i<n;i++){
   const a=l+f+u/2+i*(u+.1);if(i)p.box(a-u/2-.05,lo,d+.01,.1,hi-lo,.08,paint)
   p.box(a,mid-.02,d,u,.04,.045,paint)
   if(!open){p.sheet(a,lo+f,d-.025,u,h,glass);p.sheet(a,mid-.12,d-.018,u,h/2+.12,lit('b7ab87',.9))}
   for(const t of both?[lo+f,mid]:[mid])for(let j=1;j<lights;j++)open?p.box(a+u*(j/lights-.5),t,d,.022,h/2,.026,paint):p.sheet(a+u*(j/lights-.5),t,d+.004,.022,h/2,paint)
  }
 }
 // A wall of both kinds of stone, with a beveled course of cut stone between them
 const belt=2.46,top=5.12
 function side(x,z,k,a,b,foot,low,high){
  const at=on(x,z,k),p=place(x,z,k)
  masonry(at,[a,b,foot,belt],low,blocks([a,b,foot,belt]),grey,bed);masonry(at,[a,b,belt+.18,top],high,slabs([a,b,belt+.18,top]),buff,joint)
  p.quad([[a-.08,belt,0],[b+.08,belt,0],[b+.08,belt,.08],[a-.08,belt,.08]],lime);p.sheet((a+b)/2,belt,.08,b-a+.16,.11,lime);p.quad([[a-.08,belt+.11,.08],[b+.08,belt+.11,.08],[b,belt+.19,0],[a,belt+.19,0]],lime)
 }
 const sill=H+.56,head=H+2.03,triple=[.33,2.99,sill,head],pair=[3.9,5.7,sill,head]
 side(0,south,0,west,east,-.25,[[-.69,.69,-.25,2.22],[1,3.265,-.25,2.2],[3.74,6.01,-.25,2.2]],[triple,pair])
 sashes(0,south,0,triple,3,{open:true});sashes(0,south,0,pair,2,{open:true})
 {const vent=[-4.92,-4.18,1.42,2],alcove=[-.92,-.18,sill,head],stairs=[-3.86,-3.06,H+.46,H+1.44],small=[-7.84,-7.1,H+.84,head],tall=[-6.18,-5.44,sill,head]
  side(west,0,3,north,south,.2,[vent],[small,tall,stairs,alcove]);for(const q of [small,tall,alcove])sashes(west,0,3,q,1);sashes(west,0,3,stairs,1,{both:true});sashes(west,0,3,vent,1,{lights:3,both:true})}
 {const low=[[1.38,2.12,1.42,2],[6.33,7.07,1.42,2]],first=[.63,2.43,sill,head],bath=[3.78,4.42,H+1,head],second=[5.4,7.2,sill,head]
  side(east,0,1,-south,-north,-.3,low,[first,bath,second]);for(const q of low)sashes(east,0,1,q,1,{lights:3,both:true});sashes(east,0,1,first,2);sashes(east,0,1,second,2);sashes(east,0,1,bath,1)}
 // The back, which visitors do not pass
 panel(east,-.3,north,west,belt,north,tex(15,'d2c6ac',1.7));panel(east,belt,north,west,top,north,tex(6,'cdbd98',1.2))

 // The way in and the two stalls. A chip in the concrete over the door is laid to a bullet.
 box(0,2.24,south+.005,1.74,.22,.07,concrete);for(const x of [2.1325,4.875])box(x,2.2,south+.005,2.52,.26,.07,concrete)
 {const at=on(0,south+.0425,0),c=[[-.3,2.3],[-.235,2.285],[-.19,2.32],[-.205,2.37],[-.27,2.385],[-.315,2.35]];for(const i of [1,3])face([c[0],c[i],c[i+1],c[min(i+2,5)]].map(q=>at(...q)),'8f8674')}
 box(0,-.6,.14,1.38,.596,.36,concrete);floor(P+.06,-.06,E-.06,south+.02,-.006,concrete)
 for(const s of [-1,1])box(s*.632,0,.105,.1,2.19,.2,paint);box(0,2.17,.105,1.364,.075,.2,paint)
 for(const [l,r] of [[1,3.265],[3.74,6.01]]){const p=place(0,south);p.quad([[l,-.05,0],[l,-.05,-.14],[l,2.2,-.14],[l,2.2,0]],concrete);p.quad([[r,-.05,-.14],[r,-.05,0],[r,2.2,0],[r,2.2,-.14]],concrete);p.quad([[l,2.2,-.14],[r,2.2,-.14],[r,2.2,0],[l,2.2,0]],concrete)}
 hinged(0,0,.009,1.157,2.226,'Front door',1,-1,true,()=>{
  const m=tex(8,'e9dfc8',1.2),edge=tex(8,'c3b697',1);box(0,.006,.009,1.15,2.16,.045,m)
  for(const u of [-.33,0,.33])box(u,1.44,.009,.25,.54,.051,lit('6b7876',.95))
  for(const u of [-.245,.245]){box(u,.2,.009,.4,1.06,.049,edge);box(u,.225,.009,.35,1.01,.052,m)}
  for(const s of [-1,1]){const z=.009+s*.03;beam([.49,1,z],[.49,1,z+s*.035],.016,gold,7);beam([.49,1,z+s*.03],[.49,1,z+s*.07],.03,gold,9)}
 })
 // A frame on any heading. Its points run across, up, then forward.
 const turned=(x,y,z,a)=>{const c=cos(a),s=sin(a);return (u,t,d)=>[x+u*c+d*s,y+t,z+u*s-d*c]}
 function outward(at){
  return (q,m,c)=>{
   const w=q.map(v=>at(...v)),o=at(...c),u=w[1].map((n,i)=>n-w[0][i]),v=w[3].map((n,i)=>n-w[0][i])
   const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],g=[0,1,2].map(i=>(w[0][i]+w[2][i])/2-o[i])
   face(n[0]*g[0]+n[1]*g[1]+n[2]*g[2]<0?[w[1],w[0],w[3],w[2]]:w,m)
  }
 }
 function bar(skin,u,t,d,w,h,l,m){
  const c=[u,t+h/2,d],[a,b,e,f,y,Y]=[u-w/2,u+w/2,d-l/2,d+l/2,t,t+h]
  for(const q of [[[a,y,e],[a,y,f],[a,Y,f],[a,Y,e]],[[b,y,e],[b,y,f],[b,Y,f],[b,Y,e]],[[a,y,e],[b,y,e],[b,Y,e],[a,Y,e]],[[a,y,f],[b,y,f],[b,Y,f],[a,Y,f]],[[a,Y,e],[b,Y,e],[b,Y,f],[a,Y,f]],[[a,y,e],[b,y,e],[b,y,f],[a,y,f]]])skin(q,m,c)
 }
 // One leaf of a garage door, on a hinge. Four lights over two panels.
 const gate=tex(8,'ebe5d3',1.3),inset=tex(8,'d8d0ba',1.3)
 function leaf(x,z,a,w,holes=[]){
  const at=turned(x,.02,z,a),skin=outward(at),h=2.15,b=.1
  for(const d of [b/2,w-b/2])bar(skin,0,0,d,.05,h,b,gate);for(const [t,T] of [[0,.14],[.76,.1],[1.5,.1],[2.05,.1]])bar(skin,0,t,w/2,.05,T,w-2*b,gate)
  for(const [t,T] of [[.14,.62],[.86,.64]])bar(skin,0,t,w/2,.02,T,w-2*b,inset)
  for(let i=1;i<4;i++)bar(skin,0,1.6,b+(w-2*b)*i/4,.035,.45,.04,gate)
  for(const [d,t] of holes)for(const s of [-1,1]){const c=Array.from({length:6},(_,i)=>[s*.0265,t+sin(i*PI/3)*.016,d+cos(i*PI/3)*.016]);for(const i of [1,3])skin([c[0],c[i],c[i+1],c[i+2]],'2c2925',[0,t,d])}
  for(let d=.1;d<w;d+=.13){const [u,,v]=at(0,0,d);obstacle(u,v,.1,.1)}
 }
 leaf(1.01,south+.02,3.24,1.125,[[.2,.93],[.52,1.31],[.85,1.12],[.62,.44],[.31,1.24],[.055,1.7]]);leaf(3.255,south+.02,-2.3,1.125,[[.72,1.18],[.4,.5]])
 leaf(3.745,south-.05,PI/2,1.13);leaf(6.005,south-.05,-PI/2,1.13)

 // A low hipped roof. The rafters show under its wide eaves.
 {const eave=4.97,out=.72,pitch=.29,x=west-out,X=east+out,z=north-out,Z=south+out,half=(X-x)/2,c=(x+X)/2,ridge=eave+half*pitch,tints=['b3b2b0','c6c4c0','a9a8a6','bdbbb7'],board=tex(8,'e9e2d0',1.4),T=eave+out*pitch-.035
  slope([x,eave,Z],[X,eave,Z],[c,ridge,Z-half],[c,ridge,Z-half],4,tints,2.6);slope([X,eave,z],[x,eave,z],[c,ridge,z+half],[c,ridge,z+half],3,tints,2.6)
  slope([X,eave,Z],[X,eave,z],[c,ridge,z+half],[c,ridge,Z-half],4,tints,2.6);slope([x,eave,z],[x,eave,Z],[c,ridge,Z-half],[c,ridge,z+half],4,tints,2.6)
  for(const [u,v,k,a,b] of [[0,south,0,west,east],[west,0,3,north,south],[east,0,1,-south,-north]]){
   const p=place(u,v,k),t=eave+.03-.035,n=round((b-a+.9)/.54)
   p.quad([[a-out,eave-.03,out],[a,eave+out*pitch-.03,0],[b,eave+out*pitch-.03,0],[b+out,eave-.03,out]],board)
   for(let i=0;i<=n;i++){const s=a-.45+(b-a+.9)*i/n,l=s-.032,r=s+.032;p.quad([[l,T-.13,0],[l,t-.09,.63],[l,t,.63],[l,T,0]],paint);p.quad([[r,t-.09,.63],[r,T-.13,0],[r,T,0],[r,t,.63]],paint);p.quad([[l,T-.13,0],[r,T-.13,0],[r,t-.09,.63],[l,t-.09,.63]],paint);p.quad([[l,t-.09,.63],[r,t-.09,.63],[r,t,.63],[l,t,.63]],paint)}
  }
  box(2.3,5.6,-5.2,.62,1.25,.62,tex(1,'e0b9a2',1.6));box(2.3,6.85,-5.2,.7,.09,.7,concrete)}

 // A car of about 1930: an upright cabin behind a long hood, with open fenders and running
 // boards. Measures run from the middle of its wheelbase. The open one has its top folded.
 function auto(x,z,a,y,{m,wing=m,roof=m,rim='d9caa0',open}){
  const at=turned(x,y,z,a),skin=outward(at),mid=[0,.75,0],black='1e1e20',chrome='d0d3d1',pane=lit('4c5654',.9),canvas=tex(8,'cdb98e',.7),lo=1.1,hi=1.58
  const both=f=>{f(-1);f(1)},join=(rows,m,c=mid)=>{for(let i=1;i<rows.length;i++)for(let j=1;j<rows[i].length;j++)skin([rows[i-1][j-1],rows[i][j-1],rows[i][j],rows[i-1][j]],m,c)}
  const rod=(p,q,r,m,n=4,R=r)=>beam(at(...p),at(...q),r,m,n,R,false)
  // A flat ring or disc of a wheel, given the way around it
  const ring=(p,r,R,m,c,n=12)=>{for(let i=0;i<n;i++){const t=i*2*PI/n,T=t+2*PI/n;skin([p(r,t),p(r,T),p(R,T),p(R,t)],m,c)}},disc=(p,r,m,c,n=10)=>{const q=Array.from({length:n},(_,i)=>p(r,i*2*PI/n));for(let i=1;i<n-1;i+=2)skin([q[0],q[i],q[i+1],q[i+2]||q[0]],m,c)}
  const body=open?[[-1.98,.42,.58,.8],[-1.7,.6,.44,.93],[-.74,.68,.36,1.08],[.56,.63,.36,1.08]]:[[-1.94,.5,.56,1],[-1.8,.63,.42,1.1],[-1,.69,.36,1.12],[.56,.63,.36,1.1]]
  both(s=>{
   join(body.map(([d,w,t,T])=>[[s*w*.95,t,d],[s*w,(t+T)/2,d],[s*w*.97,T,d]]),m)
   join([[.56,.61,1.1],[1.34,.36,1.02]].map(([d,w,T])=>[[s*w,.48,d],[s*w,T-.1,d],[s*w*.7,T-.01,d],[0,T+.03,d]]),m)
   for(let i=0;i<8;i++){const d=.68+i*.075,w=q=>s*(.614-.32*(q-.56));skin([[w(d),.6,d],[w(d+.028),.6,d+.028],[w(d+.028),.9,d+.028],[w(d),.9,d]],black,mid)}
   for(const arc of [[[1.86,.36],[1.85,.56],[1.72,.76],[1.5,.87],[1.24,.86],[1,.74],[.74,.5],[.5,.36]],[[-.8,.36],[-.92,.6],[-1.1,.8],[-1.34,.88],[-1.6,.82],[-1.79,.62],[-1.9,.42]]])join(arc.map(([d,t])=>[[s*.46,t+.01,d],[s*.7,t+.035,d],[s*.84,t,d],[s*.86,t-.07,d]]),wing,[s*.66,.1,arc[3][0]])
   skin([[s*.55,.355,-.84],[s*.86,.355,-.84],[s*.86,.355,.54],[s*.55,.355,.54]],black,[0,0,0]);skin([[s*.86,.3,-.84],[s*.86,.3,.54],[s*.86,.355,.54],[s*.86,.355,-.84]],chrome,mid)
   for(const d of [-1.345,1.345]){const c=[0,.37,d],p=o=>(r,t)=>[s*o,.37+r*sin(t),d+r*cos(t)];ring(p(.76),.27,.35,black,c);for(let i=0;i<12;i++){const t=i*PI/6,T=t+PI/6,q=p(.76),v=p(.62);skin([q(.35,t),q(.35,T),v(.37,T),v(.37,t)],black,[s*.66,.37,d])};disc(p(.745),.275,rim,c);ring(p(.752),.24,.27,'a9997a',c,10);disc(p(.765),.075,chrome,c,8)}
   {const p=(r,t)=>[s*.41+r*cos(t),.89+r*sin(t),1.54];rod([s*.41,.89,1.36],[s*.41,.89,1.54],.05,chrome,8,.105);disc(p,.1,lit('f2edd6',.95),[s*.41,.89,1.4],8)}
   rod([s*.5,.72,-1.98],[s*.5,.72,-2.04],.045,lit('9c3129',.8),6);for(const q of [[.3,1.42,1.98],[.3,-2,-2.16]])rod([s*q[0],.44,q[1]],[s*q[0],.44,q[2]],.014,iron)
   rod([s*.655,1.02,-.28],[s*.685,1.02,-.28],.014,chrome,5)
  })
  const plate=(w,t,T,d,m)=>skin([[-w,t,d],[w,t,d],[w,T,d],[-w,T,d]],m,mid),[d,w,t,T]=body[0]
  plate(w*.96,t,T,d,m);plate(.38,.46,1.06,1.38,chrome);plate(.315,.52,.98,1.384,'2b2d2e');for(let i=-3;i<4;i++)skin([[i*.082-.006,.52,1.387],[i*.082+.006,.52,1.387],[i*.082+.006,.98,1.387],[i*.082-.006,.98,1.387]],chrome,mid)
  both(s=>skin([[s*.38,.46,1.3],[s*.38,.46,1.38],[s*.38,1.06,1.38],[s*.38,1.06,1.3]],chrome,mid));skin([[-.38,1.06,1.3],[.38,1.06,1.3],[.38,1.06,1.38],[-.38,1.06,1.38]],chrome,mid)
  for(const [t,d] of [[.41,1.99],[.49,1.99],[.41,-2.17],[.49,-2.17]])rod([-.8,t,d],[.8,t,d],.019,chrome);rod([-.41,.84,1.45],[.41,.84,1.45],.014,chrome);plate(.15,.33,.44,d<0?-2.19:d,lit('b9b18e',.8))
  if(open){
   both(s=>{rod([s*.58,1.08,.52],[s*.56,1.5,.42],.02,chrome,5)});rod([-.56,1.5,.42],[.56,1.5,.42],.02,chrome,5);rod([-.58,1.12,.51],[.58,1.12,.51],.018,chrome,5)
   join(body.slice(0,3).map(([d,w,,T])=>[[-w*.97,T,d],[0,T+.035,d],[w*.97,T,d]]),m,[0,.2,-1.3]);skin([[-.6,.6,-.7],[.6,.6,-.7],[.6,.6,.5],[-.6,.6,.5]],'2f2721',[0,0,0])
   const hide=tex(8,'5d3d2c',.6);bar(skin,0,.62,-.3,1.14,.17,.5,hide);bar(skin,0,.66,-.58,1.14,.46,.13,hide);skin([[-.6,.62,.5],[.6,.62,.5],[.6,1.07,.5],[-.6,1.07,.5]],m,[0,.8,1])
   for(const [t,d,r] of [[1.15,-.72,.085],[1.09,-.86,.07]])beam(at(-.63,t,d),at(.63,t,d),r,canvas,8,r,true)
   rod([.3,.72,.42],[.3,1,.18],.014,iron,5);for(let i=0;i<10;i++){const p=i=>{const t=i*PI/5;return [.3+.19*cos(t),1+.13*sin(t),.18+.1*sin(t)]};rod(p(i),p(i+1),.012,black,4)}
  }else{
   both(s=>{
    skin([[s*.625,lo,-1.28],[s*.625,lo,.52],[s*.57,hi,.43],[s*.57,hi,-1.28]],pane,mid);skin([[s*.61,lo,-1.8],[s*.625,lo,-1.28],[s*.57,hi,-1.28],[s*.54,hi,-1.68]],roof,mid)
    for(const [d,D] of [[.52,.43],[-.36,-.38],[-1.28,-1.28]])rod([s*.63,lo,d],[s*.575,hi,D],.03,roof,4);rod([s*.655,lo,-1.8],[s*.645,lo,.56],.018,black)
   })
   skin([[-.61,lo,-1.8],[.61,lo,-1.8],[.54,hi,-1.68],[-.54,hi,-1.68]],roof,mid);skin([[-.24,1.27,-1.775],[.24,1.27,-1.775],[.23,1.46,-1.725],[-.23,1.46,-1.725]],pane,mid)
   skin([[-.6,lo,.55],[.6,lo,.55],[.56,hi,.45],[-.56,hi,.45]],pane,mid);join([[-1.76,-.05],[-1.5,0],[.2,0],[.62,-.07]].map(([d,e])=>[[-.6,hi-.02,d],[-.52,hi+.1+e,d],[0,hi+.15+e,d],[.52,hi+.1+e,d],[.6,hi-.02,d]]),roof)
   {const c=[0,.9,-1.7],p=(r,t)=>[r*cos(t),.92+r*sin(t),-2.09];ring(p,.26,.34,black,c);for(let i=0;i<12;i++){const t=i*PI/6,T=t+PI/6,q=(r,t,d)=>[r*cos(t),.92+r*sin(t),d];skin([q(.34,t,-2.09),q(.34,T,-2.09),q(.36,T,-1.97),q(.36,t,-1.97)],black,[0,.92,-2])};disc(p,.265,rim,c);disc((r,t)=>[r*cos(t),.92+r*sin(t),-2.1],.07,chrome,c,8)}
  }
 }
 // The police car stopped slantwise across the drive.
 auto(4.3,3.05,-1.38,-.27,{m:'26282b',wing:'1c1c1e',roof:tex(8,'3a3a3c',.8),rim:'8d8a80'})
 for(const d of [-1.7,-.85,0,.85,1.6])obstacle(4.3+d*sin(-1.38),3.05-d*cos(-1.38),.95,1.72)

 // Trees with no leaves yet. Three stand close to the west wall, and across the street is
 // one where the police car came to rest.
 const bark=tex(13,[.95,.94,.87],1.6),bare=(x,z,h,lean=.3)=>tree(x,z,h,lie(x,z)-.06,{twigs:[1.12,1.1,1],m:bark,lean})
 for(const [x,z,h,l] of [[-2.9,.7,12,.1],[-3.3,-3.4,10.5,.3],[-2.7,-7.4,10,.2],[-12.5,2.8,12,.3],[10.4,-4.4,8.5,.3],[13.6,-.6,9.5,-.3],[12,-10,11,.2],[21.5,22.8,14,.3],[-10,19.5,12,.2],[3.5,25,11,.3],[35,30,12,.1]])bare(x,z,h,l)
 for(let i=0;i<7;i++){const x=8.4+random()*3,z=-.4-i*1.15;bush(x,lie(x,z)-.1,z,.5,1.2+random()*.5,0,.9)}
 for(let i=0;i<46;i++){
  const a=i/46*2*PI,r=31+random()*13,x=2+sin(a)*r,z=3+cos(a)*r,h=7+random()*4.5
  if(x<9||abs(z-10)>6)banner(x,lie(x,z)+h*.45,z,h*1.05,h,0,-a,[1.35,1.33,1.24],.94)
 }
 for(let i=0;i<30;i++){const a=i/30*2*PI,x=1+sin(a)*43,z=2+cos(a)*43;banner(x,lie(x,z)+2.6,z,13,7.5,7,-a,[1.6,1.44,1.18],1)}
 {// A utility pole, with the wires along the street
  const x=12.9,z=5.3,y=lie(x,z),wood=tex(13,'9a8877',1.2);beam([x,y,z],[x,y+8.6,z],.14,wood,7,.1,false)
  for(const t of [7.4,8.1]){box(x,y+t,z,.1,.11,1.9,'85735f');for(const s of [-.85,-.45,.45,.85]){cyl(x,y+t+.11,z+s,.03,.09,'d7dcd6',6);if(t>8)for(const [X,Y] of [[-44,y+10.5],[50,y+5.2]])beam([x,y+t+.2,z+s],[X,Y,z+s],.011,'5a5652',3,.011,false)}}}

 // The owner's stone bungalow next door, and the brick house beyond it
 {const m=tex(15,'d8c9a6',2.1),k=tex(2,'bdbab5',2.9);neighbor(-24,-4.75,3,9.9,15.3,m,{at:lie(-16,-4)-.15,h:3,rise:1.5,roof:k});for(const x of [-21.5,-17.2,-12.6])kit.outside(x,1.5,.24,x<-20?1.9:1.3,1.35,{cols:x<-20?6:4,rows:2,glass:lit('6f7b7a',.85),frame:'f1ede2'})
  box(-15.2,5,-4.2,.7,1.2,.6,tex(1,'e0b9a2',1.6));neighbor(-24,-19,3,10.4,14.4,tex(1,'e6c3ae',1.8),{at:.6,h:3,rise:1.6,roof:k});neighbor(-41.5,-6,1,11,9,tex(8,'d9d2c1',1.6),{at:1.3,h:3,rise:1.7,roof:k});neighbor(-41.5,20,1,11,9,tex(8,'c6cdbd',1.6),{at:1.3,h:3,rise:1.7,roof:k})}

 // The garage. Concrete walls, bare joists and a pillar in the middle.
 layer(0,0,0,H)
 const rough=tex(6,'c6c0b3',2.3),smooth=tex(8,'d3cec1',1.9),lino=tex(6,'bfb9ab',2.4),joist=tex(4,'a98565',1.3),plaster=tex(8,'eee6d3',1.7)
 deck(P,N,E,0,lino,0);deck(W,N,P,-4,lino,0)
 api.wall(W,N,W,-4,rough,.12,0);api.wall(W,N,E,N,rough,.12,0);api.wall(E,N,E,0,rough,.12,0);across(W,P,-4,[],[plaster,rough],0);along(P,-4,-1.3,[],[smooth,plaster],0)
 along(P,-1.3,0,[[-1.13,-.23]],[smooth,plaster],0);ajar(.775,-1.15,2,.84,2.02,tex(4,'9a7658',1.2))
 api.wall(P,0,1,0,rough,.12,0);api.wall(3.265,0,3.74,0,rough,.12,0);api.wall(6.01,0,E,0,rough,.12,0);portals.push([1,3.265,0,0,0])
 for(const x of [2.1325,4.875])box(x,2.2,0,2.27,H-2.2,.12,rough);walls.push([3.74,0,6.01,0,0]);obstacle(4.875,.06,2.3,.3)
 floor(P,N,E,0,H-.02,tex(3,'a98a72',1.6),false);floor(W,N,P,-4,H-.02,tex(3,'a98a72',1.6),false)
 for(let z=-.34;z>N;z-=.406){const x=z>-4?P:W;for(const s of [-1,1])panel(s>0?x:E,H-.26,z+s*.022,s>0?E:x,H-.02,z+s*.022,joist);floor(x,z-.022,E,z+.022,H-.26,joist,false)}
 box(3.6,H-.45,(N-.06)/2,.2,.19,-N-.06,joist);box(3.6,0,-4.95,.44,H-.45,.44,rough);obstacle(3.6,-4.95,.44,.44)
 function vent(x,z,k){const p=place(x,z,k);p.sheet(0,1.44,.066,.72,.55,lit('eef3ee',1.05));for(const [a,t,w,h] of [[0,1.4,.84,.05],[0,1.97,.84,.05],[-.39,1.42,.05,.56],[.39,1.42,.05,.56],[-.12,1.44,.022,.54],[.12,1.44,.022,.54]])p.box(a,t,.08,w,h,.04,'8c8a82');p.lamp(0,1.7,.5,.9,'eef3ee',4)}
 vent(W,-4.55,1);vent(E,-1.75,3);vent(E,-6.7,3);vent(1.45,N,0);vent(4.75,N,0)
 lamp(2.1,1.3,-.5,.9,'fff3dc',3.4);lamp(2.2,1.9,-.9,.5,'fff3dc',3)
 for(const [x,z] of [[1.7,-5.6],[5,-4.2],[5.2,-7.1]]){cyl(x,H-.5,z,.006,.3,dark,4);cyl(x,H-.54,z,.022,.06,gold,7);cyl(x,H-.64,z,.035,.1,lit('ffe6b4',1.4),8,.022);glow(x,H-.59,z,.45,'ffcf8a',.4);lamp(x,H-.75,z,.85,'ffe0ae',4.6)}
 // The stolen roadster in the west stall, and the V-8 convertible sedan in the east one
 auto(2.2,-3.45,PI,0,{m:tex(8,'56697c',1.2),wing:'1d1e22',open:true});obstacle(2.2,-3.55,1.72,4.3)
 auto(4.98,-3.4,PI,0,{m:tex(8,'6b6354',1.2),wing:'201f1e',roof:tex(8,'cdb98e',.8),rim:'e3d3a4'});obstacle(4.98,-3.5,1.72,4.3)
 {// A ledge along the back of the west side, a workbench, and what collects in a garage
  box(-.05,0,-6.16,1.14,.16,4.2,rough);obstacle(-.05,-6.16,1.14,4.2);const crate=tex(4,'c79f70',1),tyre='26252a'
  for(const [x,z,w,h] of [[-.25,-4.7,.6,.42],[-.2,-5.45,.52,.5]]){box(x,.16,z,w,h,.5,crate);for(const t of [.1,.3])box(x,.16+t,z,w+.02,.018,.52,'6f5439')}
  for(let i=0;i<3;i++)for(const [r,t] of [[.37,0],[.34,.035]])cyl(-.1,.17+i*.14+t,-6.5,r,.07,tyre,14);cyl(-.1,.59,-6.5,.2,.004,'0f0f12',12);for(const [x,z,m] of [[-.35,-7.3,'7c4a38'],[0,-7.25,'5b6a5a'],[-.3,-7.7,'8d8a84'],[.1,-7.7,'a98b4a']])cyl(x,.16,z,.11,.3,m,10)
  table(5.75,-7.93,0,1.9,.62,.9,tex(4,'a7845c',1.2));const p=place(5.75,-8.2);p.box(-.6,.9,.42,.16,.14,.2,'4a4f52');p.box(-.6,1,.52,.24,.07,.05,'5a5f62');p.box(.1,.9,.2,.46,.17,.22,'7c3b31');p.rod([-.13,1.1,.2],[.33,1.1,.2],.014,steel,5);for(const [a,m] of [[.55,'6d7a5c'],[.68,'b59a4e'],[.8,'5a4a44']])p.cyl(a,.9,.2,.05,.13,m,9)
  for(let i=0;i<6;i++)p.rod([-.5+i*.17,1.72-i%3*.09,.03],[-.5+i*.17,1.42,.03],.01,i%2?'9a7650':steel,5);p.box(-.07,1.72,.02,1.2,.05,.03,crate)
  for(const [x,l,m] of [[3.1,1.5,'a8845a'],[3.3,1.45,'9a7650'],[2.9,1.35,'a8845a']])beam([x,.04,N+.28],[x+.03,l,N+.09],.014,m,5);box(3.1,.02,N+.3,.22,.28,.03,steel);box(3.3,.02,N+.3,.3,.06,.04,iron);obstacle(3.1,N+.2,.6,.34)
  cyl(1,0,-7.85,.26,.34,'a9afae',14,.3);obstacle(1,-7.85,.56,.56);floor(2,-4.4,2.7,-3.6,.003,'8f887b');floor(4.7,-3.9,5.3,-3.2,.003,'938c7f')}

 // The entry, and the stairs up. The door to the garage is at their foot.
 deck(W,-1.68,P,0,concrete);across(W,P,0,[[-.58,.58]],plaster,1);along(W,-4,0,[],plaster,0);flight(stair,H,{steps:13,tread:tex(4,'77543f',1.1),rails:[.545]})
 box(0,H-.28,-1.7,1.24,.28,.05,trim);for(const x of [W+.068,P-.068])box(x,.003,-.64,.02,.15,1.3,trim)
 cyl(0,H-.08,-.82,.055,.07,dark,9);cyl(0,H-.23,-.82,.06,.15,lit('fff0d2',1.35),12,.13);glow(0,H-.16,-.82,.6,'ffcf8a',.35);lamp(0,H-.5,-.82,.6,'ffe2b4',3.6)

 // The apartment. Plaster in pale colors, white woodwork and oak floors.
 layer(0,1,H,2.4)
 const cream=tex(8,'f0e6cc',1.7),sage=tex(8,'cfdcc4',1.7),blue=tex(8,'cbd9dc',1.7),butter=tex(8,'f4e9c4',1.7),mint=tex(8,'dfe9dd',1.7),oak=tex(3,[1.3,1.02,.74],1.45),white=tex(8,'f4f1e8',1.3),wood=tex(4,'8a5f43',1.2)
 deck(P,M,Q,0,oak);deck(W,-1.68,P,0,oak);deck(W,M,P,-3.9,oak);floor(W,-3.9,P,-1.68,H+2.4,tex(8,'fffcf4',1.7),false);deck(W,N,Q,M,tex(5,'cfbd94',1.25));deck(Q,M,B,D,oak);deck(B,M,E,D,tex(5,'e6e6df',.62));deck(Q,N,E,M,oak);deck(Q,D,E,0,oak)
 // Outside walls. The two windows over the drive give onto the street.
 along(W,N,M,[],butter);along(W,M,0,[],cream);across(W,Q,N,[],butter);across(Q,E,N,[],blue);along(E,N,M,[],blue,1);along(E,M,D,[],mint,1);along(E,D,0,[],sage,1)
 function gap(x,l,r,X,m){
  const a=l+.03,b=r-.03,t=sill-H+.02,T=head-H-.03;across(x,a,0,[],m,1);across(b,X,0,[],m,1);walls.push([a,0,b,0,1]);obstacle((a+b)/2,0,b-a,.12)
  for(const [v,h] of [[0,t],[T,2.4-T]])box((a+b)/2,H+v,0,b-a,h,.12,m);box((a+b)/2,H+.003,-.085,b-a,.154,.055,trim);box((a+b)/2,H+2.27,-.09,b-a,.12,.06,'f5e9d6')
 }
 gap(W,triple[0],triple[1],Q,cream);gap(Q,pair[0],pair[1],E,sage)
 along(P,M,-1.11,[[-4.88,-3.94]],cream);across(W,P,-1.68,[],cream);across(W,Q,M,[[.84,1.76]],[cream,butter]);across(Q,B,M,[[3.84,4.74]],[cream,blue]);across(B,E,M,[],[mint,blue])
 along(Q,N,M,[],[blue,butter]);along(Q,M,-4.41,[],cream);along(Q,-3.49,D,[],cream);along(Q,D,0,[],[sage,cream]);across(Q,B,D,[[3.84,4.74]],[sage,cream]);across(B,E,D,[],[sage,mint]);along(B,M,D,[[-4.87,-3.98]],[mint,cream])
 // The bedroom closets
 along(5.5,-3.75,D,[],mint);across(B,5.56,-3.75,[],mint);along(3.22,-5.93,M,[],butter);across(3.16,Q,-5.93,[],butter)
 {// A plaster arch, with no casing, between the living room and the hall
  portals.push([-4.41,-3.49,Q,1,1]);const c=-3.95,w=.46,n=12,at=i=>{const u=-1+2*i/n;return [c+u*w,1.62+.5*(1-abs(u)**3)**.55]},y=H
  for(let i=0;i<n;i++){const [z,t]=at(i),[Z,T]=at(i+1);for(const s of [-1,1]){const x=Q+s*.06,q=[[x,y+t,z],[x,y+T,Z],[x,y+2.4,Z],[x,y+2.4,z]];face(s<0?q:[q[1],q[0],q[3],q[2]],cream)};face([[Q-.06,y+t,z],[Q+.06,y+t,z],[Q+.06,y+T,Z],[Q-.06,y+T,Z]],cream)}}
 // The same windows from indoors, with roller blinds
 const sky=lit('eaf0ea',1)
 function window(x,z,k,n,w,lo,h,{lights=4,shade=.34,both,open,cloth,glare=1}={}){
  const p=place(x,z,k),g=.1,all=n*w+(n-1)*g,mid=lo+h/2
  for(const s of [-1,1])p.box(s*(all/2+.05),lo-.02,.08,.1,h+.04,.05,trim);p.box(0,lo+h,.085,all+.26,.11,.06,trim);p.box(0,lo-.05,.115,all+.28,.045,.14,trim);p.box(0,lo-.14,.075,all+.2,.09,.04,trim)
  for(let i=0;i<n;i++){
   const c=(i-(n-1)/2)*(w+g);if(i)p.box(c-w/2-g/2,lo,.08,g,h,.05,trim)
   if(!open){p.sheet(c,lo,.064,w,h,sky);p.sheet(c,mid-.02,.07,w,.04,trim);for(const t of both?[lo,mid]:[mid])for(let j=1;j<lights;j++)p.sheet(c+w*(j/lights-.5),t,.068,.02,h/2,trim)}
   if(shade){p.sheet(c,lo+h*(1-shade),.084,w-.01,h*shade,roller);p.box(c,lo+h*(1-shade)-.012,.088,w,.022,.012,'b9a676')}
  }
  if(cloth){for(const s of [-1,1])for(let i=0;i<4;i++)p.sheet(s*(all/2-.06+i*.075),lo-.2,.125+i%2*.03,.084,h+.34,cloth);p.rod([-all/2-.24,lo+h+.13,.13],[all/2+.24,lo+h+.13,.13],.011,gold)}
  p.lamp(0,mid,.75,glare*.6,'f3f2e6',5);p.block(0,.12,all+.2,.17)
 }
 const low=sill-H+.02,tall=head-sill-.06,net=tex(8,'f4efdf',.5)
 window(1.66,0,2,3,.76,low,tall,{open:true,shade:.3,cloth:net,glare:1.3});window(4.8,0,2,2,.78,low,tall,{open:true,shade:.42,cloth:net,glare:1.1})

 // Living room
 const mohair=tex(8,'7f5a44',.8),green=tex(8,'6d7c5f',.9)
 sofa(Q-.06,-1.95,3,1.9,mohair,{seats:3});sofa(3.18,-.1,2,.86,green,{seats:1});rug(2.15,-2.3,1.9,2.7,tex(11,'ffe9d8',0),'6e3d33')
 {// A card table, with a game of solitaire left on it
  table(1.38,-2.3,0,.74,.74,.72,tex(4,'7d5238',1.2));box(1.38,H+.721,-2.3,.66,.006,.66,tex(8,'4f6a50',.5));chair(1.38,-2.95,0,wood);chair(1.38,-1.66,2,wood)
  const p=place(1.38,-2.3,2);for(let i=0;i<7;i++)for(let j=0;j<=i%4+1;j++){p.box(-.27+i*.09,.728+j*.0012,.13-j*.035,.064,.001,.09,'f6f1e2');p.box(-.27+i*.09+(i+j)%3*.012-.012,.7292+j*.0012,.15-j*.035,.014,.0008,.018,(i+j)%2?'a8322c':'25242a')}
  p.box(-.27,.727,-.22,.064,.012,.09,'8f3a34');for(let i=0;i<3;i++)p.box(-.02+i*.09,.727,-.22,.064,.002,.09,'f6f1e2');p.cyl(.28,.727,-.24,.045,.02,lit('a5b0a8',.8),10)}
 {// A table radio
  const p=place(2.72,M+.06);table(2.72,M+.29,0,.62,.4,.72,wood);p.box(0,.72,.22,.34,.2,.22,wood);p.rod([0,.92,.11],[0,.92,.33],.17,wood,18,true);p.rod([0,.93,.33],[0,.93,.336],.11,tex(8,'a98c5c',.3),14,true);for(const a of [-.1,0,.1])p.cyl(a,.765,.335,.014,.018,dark,7);p.sheet(0,.79,.3325,.09,.04,lit('e8c878',.9))}
 floorLamp(3.42,-3.14,{power:.4});for(const z of [-3.1,-1.9])painting(P+.07,H+1.55,z,.42,.32,2);painting(2.72,H+1.6,M+.07,.5,.38)
 ceiling(2.1,-2.4,H+2.08,.17,.5)
 // The glazed door from the top of the stairs
 {const p=place(.79,-3.9);p.box(0,.01,.4,.036,.86,.78,white);for(const d of [.05,.75])p.box(0,.87,d,.036,1.15,.09,white);for(const t of [.87,1.2,1.53,1.92])p.box(0,t,.4,.036,t>1.9?.1:.035,.7,white);p.box(0,.87,.4,.034,1.1,.035,white);p.cyl(.05,.95,.72,.025,.05,gold,7);p.block(0,.4,.05,.8)}
 {const p=place(0,M);p.box(-.46,0,.08,.09,2.1,.05,trim);p.box(.46,0,.08,.09,2.1,.05,trim);p.box(0,2.08,.08,1.02,.1,.05,trim);p.box(0,.01,.066,.84,2.07,.02,white)}
 window(W,-3.46,1,1,.68,.5,.9,{both:true,shade:0,glare:1});lamp(0,H+1.9,-4.2,.4,'f3f2e6',3.4)

 // The alcove over the entry, with a tall cabinet built across its back
 window(W,-.55,1,1,.62,low,tall,{shade:.3})
 {const p=place(0,-1.11),m=tex(4,'8a5b3d',1.3),pale=tex(4,'a06f4c',1.3),inside=tex(8,'c0a283',1)
  for(const s of [-1,1])p.box(s*.58,0,0,.1,2.2,.06,m);p.box(0,2.12,0,1.26,.28,.06,m);p.box(0,0,0,1.06,.09,.06,m);p.box(0,2.1,.03,1.3,.05,.11,m)
  // Four narrow doors, folded open
  for(const s of [-1,1]){p.box(s*.515,.1,.15,.025,2,.255,m);p.box(s*.545,.1,.15,.025,2,.255,m);for(const [t,T] of [[.2,.72],[1.04,.94]])p.box(s*.505,t,.15,.02,T,.165,pale);p.cyl(s*.49,1,.25,.014,.03,gold,7);p.block(s*.53,.14,.06,.27)}
  p.sheet(0,0,-.5,1.24,2.2,inside);for(const a of [-.6,.6])p.box(a,0,-.27,.02,2.2,.5,inside);p.box(0,0,-.27,1.22,.02,.5,wood);p.box(0,1.46,-.3,1.22,.03,.42,wood)
  // Long guns on end, and boxes of shells on the shelf
  for(const [a,l,d] of [[-.4,1.14,-.36],[-.2,1.2,-.4],[.02,.86,-.38],[.24,1.18,-.4]]){p.rod([a,.03,d+.19],[a+.01,.34,d+.12],.034,wood,6);p.rod([a+.01,.34,d+.12],[a+.015,.62,d+.07],.025,wood,6);p.rod([a+.015,.5,d+.09],[a+.02,l,d-.02],.012,'3c3f43',6);p.box(a+.012,.42,d+.105,.028,.15,.055,'34373b')}
  for(const [a,w,m] of [[-.42,.18,'a8483a'],[-.2,.16,'c9b27a'],[.02,.17,'5d6f5a'],[.26,.2,'8a7a62']])p.box(a,1.49,-.3,w,.1,.14,m);p.block(0,0,1.26,.1);p.lamp(.1,1.2,.5,.4,'f3f2e6',2.2)}

 // Kitchen
 const enamel=tex(8,'f4efdf',1.2),dado=tex(8,'c5d3ba',1.6)
 for(const [x,z,X,Z] of [[W+.068,M-.07,W+.068,N+.07],[W+.06,N+.068,Q-.06,N+.068],[1.9,M-.068,W+.06,M-.068]]){panel(x,H+.16,z,X,H+1.06,Z,dado);const a=abs(X-x),b=abs(Z-z);box((x+X)/2,H+1.06,(z+Z)/2,max(a,.035),.05,max(b,.035),trim)}
 window(W,-5.81,1,1,.66,low,tall,{shade:.3});window(W,-7.47,1,1,.66,.86,1.14,{shade:.3});window(.12,N,0,1,.46,1,1,{shade:.25,lights:1,glare:.6});window(2.24,N,0,2,.52,1.1,.9,{lights:3,shade:.24})
 counter(2.34,N+.06,0,2.48,{m:enamel,work:tex(8,'a9b59a',1),sink:-.1,doors:5});counter(Q-.06,-7.3,3,.82,{m:enamel,work:tex(8,'a9b59a',1),doors:2});box(.83,H,N+.36,.5,2.24,.58,enamel);for(const [t,T] of [[.1,1.3],[1.46,.72]])box(.83,H+t,N+.655,.44,T,.016,white);obstacle(.83,N+.36,.5,.58)
 {// An oak icebox
  const p=place(Q-.06,-6.42,3),m=tex(4,'b98556',1.2);p.box(0,.06,.3,.74,1.24,.56,m);for(const [a,t,w,h] of [[-.18,.12,.33,1.1],[.19,.12,.33,.5],[.19,.68,.33,.54]]){p.box(a,t,.59,w,h,.025,m);p.box(a+w*.36,t+h*.45,.61,.05,.07,.02,gold)}p.block(0,.3,.76,.6)}
 {// A gas range on legs, with its oven at the side, under a plaster hood
  const p=place(2.52,M-.06,2),m=enamel,leg='3b3a38';for(const a of [-.53,.53])for(const d of [.1,.54])p.rod([a,0,d],[a,.66,d],.022,leg,5)
  p.box(.18,.66,.33,.76,.16,.56,m);p.box(.18,.82,.33,.78,.03,.58,leg);p.box(-.36,.62,.33,.36,.66,.56,m);p.box(-.36,.68,.612,.3,.54,.02,tex(8,'b9c4a4',1));p.box(-.36,1.1,.63,.2,.02,.03,steel);p.box(0,.28,.32,1.06,.03,.46,leg);p.box(.18,.84,.06,.76,.36,.03,m)
  for(let i=0;i<4;i++){p.cyl(.02+i*.1,.74,.62,.018,.03,dark,7);p.cyl(i%2?.36:.02,.852,i<2?.2:.46,.09,.01,'26262a',10)}
  // Beans, cabbage and a pan of cornbread
  p.cyl(.02,.862,.46,.12,.17,tex(8,'3f5a78',.6),14,.125);p.cyl(.02,1.022,.46,.11,.004,'6d2c24',12);p.rod([.13,1,.46],[.19,1,.46],.012,dark,5);p.cyl(.36,.862,.2,.115,.14,steel,14,.12);p.cyl(.36,.99,.2,.1,.03,'b4c489',10,.06)
  p.cyl(.36,.862,.46,.12,.045,'232325',14,.13);p.cyl(.36,.9,.46,.115,.012,'d9a746',14);p.rod([.48,.895,.46],[.63,.9,.5],.014,'232325',5);p.cyl(-.38,1.28,.34,.07,.17,steel,10,.05);p.rod([-.33,1.34,.34],[-.27,1.42,.34],.012,steel,5);glow(2.16,H+.9,M-.52,.16,'6f9dff',.5)
  p.block(0,.33,1.14,.64)
  const at=i=>{const u=-1+i/5;return [u*.64,1.72+.24*(1-u*u)]};for(let i=0;i<10;i++){const [a,t]=at(i),[b,T]=at(i+1);p.quad([[a,t,.7],[b,T,.7],[b,2.4,.7],[a,2.4,.7]],butter);p.quad([[a,t,0],[b,T,0],[b,T,.7],[a,t,.7]],butter)}
  p.quad([[.64,1.72,.7],[.64,1.72,0],[.64,2.4,0],[.64,2.4,.7]],butter);p.quad([[-.64,1.72,0],[-.64,1.72,.7],[-.64,2.4,.7],[-.64,2.4,0]],butter)}
 {// Shelves where a door once led to the landing
  const p=place(-.05,M-.06,2);for(const s of [-1,1])p.box(s*.46,0,.03,.09,2.12,.05,trim);p.box(0,2.08,.03,1.02,.1,.05,trim);p.box(0,.03,.02,.84,.76,.05,white);p.box(0,.78,.06,.9,.035,.16,trim);p.sheet(0,.8,.012,.84,1.28,'d9d3c0');for(const t of [1.1,1.42,1.74])p.box(0,t,.04,.84,.025,.1,trim)
  for(const [t,n,m] of [[.815,5,'7fa7a0'],[1.125,6,'e7dcc0'],[1.445,5,'c98a63'],[1.765,4,'8fa98a']])for(let i=0;i<n;i++)p.cyl((i-(n-1)/2)*.14,t,.06,.035,.06+.05*(i%3),m,8,.05)}
 {const cloth=tex(8,'b9534a',.5);table(.16,-6.62,0,.8,1,.76,tex(4,'c9a26e',1.2));box(.16,H+.761,-6.62,.84,.006,1.04,tex(5,'d9887c',.5));for(const [x,z,k] of [[.16,-7.3,0],[.16,-5.94,2],[.78,-6.62,3]])chair(x,z,k,tex(4,'d8c8a0',1.1),cloth)
  for(const [x,z] of [[-.05,-6.3],[.34,-6.3],[-.05,-6.9],[.34,-6.9],[.4,-6.6]]){cyl(x,H+.767,z,.07,.012,china,14,.11);cyl(x+.13,H+.767,z+.05,.03,.07,'d8c49a',8,.035)}}
 {const m=tex(8,'e9dfc2',.5);ceiling(1.6,-6.6,H+2.1,.16,.8)}

 // Hall and bathroom
 cyl(4.27,H+2.27,-4,.1,.13,lit('fff3d8',1.25),12,.07);lamp(4.27,H+2,-4,.5,'fff0d6',3.2)
 window(E,-4.1,3,1,.54,1.02,1,{shade:.3});tub(6.24,D-.06,2,1.42,.72);basin(5.86,M+.06,0);toilet(6.52,M+.06,0);ajar(4.93,-3.925,1,.8,2.02,white)
 {const p=place(5.5,-3.36,1);for(const [t,T,m] of [[1.02,.5,'d98f86'],[1.02,.5,'e6ddc4']].slice(0,1))p.box(.1,t,.1,.34,T,.03,tex(8,m,.5));p.rod([-.12,1.53,.1],[.32,1.53,.1],.01,steel,5)}
 cyl(5.9,H+2.27,-4.05,.1,.12,lit('fff3e2',1.25),12,.07);lamp(5.9,H+1.95,-4.05,.5,'fff3e2',3.6);rug(5.7,-4.3,.7,.5,tex(8,'8fb0a4',.4),'e9e4d4')

 // Iron beds, and doors that stand open against the walls
 function cot(x,z,k,w,{m='2e3033',l=1.88,cover,quilt,back}={}){
  const p=place(x,z,k),arch=(d,h)=>{for(const s of [-1,1])p.rod([s*w/2,0,d],[s*w/2,h-.1,d],.018,m,6);const at=i=>{const a=i*PI/8;return [-cos(a)*w/2,h-.1+.12*sin(a),d]};for(let i=0;i<8;i++)p.rod(at(i),at(i+1),.016,m,5);p.rod([-w/2,.34,d],[w/2,.34,d],.014,m,5);for(let i=1;i<6;i++)p.rod([w*(i/6-.5),.34,d],[w*(i/6-.5),h-.02-.03*abs(i-3),d],.009,m,4)}
  arch(.05,1.16);arch(l+.1,.86);p.box(0,.28,l/2+.07,w-.05,.24,l-.04,linen);for(const s of [-1,1])p.box(s*w*.23,.52,.3,w*.42,.12,.38,linen)
  if(quilt){const c=['c98a7a','e6d3a8','8fa9a6','d9b46c','a8697a','dfe0cf','7f9a7c'],n=7,r=8,d0=back?.86:.56,L=l+.02-d0;for(let i=0;i<n;i++)for(let j=0;j<r;j++)p.box((i+.5-n/2)*(w+.02)/n,.5,d0+L*(j+.5)/r,(w+.02)/n,.05+.006*((i+j)%2),L/r,tex(8,c[(i*3+j*2)%7],.4));for(const s of [-1,1])p.quad([[s*(w/2+.014),.3,s<0?d0:d0+L],[s*(w/2+.014),.3,s<0?d0+L:d0],[s*(w/2+.014),.53,s<0?d0+L:d0],[s*(w/2+.014),.53,s<0?d0:d0+L]],tex(8,'c98a7a',.4))}
  else{const d0=back?.9:.52;p.box(0,.34,(d0+l+.04)/2,w+.03,.2,l+.04-d0,cover);if(back){p.box(-.06,.53,d0+.03,w*.84,.07,.24,linen);p.box(w*.12,.54,d0+.3,w*.5,.06,.44,cover)}}
  p.block(0,l/2+.06,w+.06,l+.14)
 }
 // Blanche and Buck Barrow's room, over the drive
 window(E,-1.53,3,2,.74,low,tall,{shade:.4,cloth:net});cot(Q+.07,-1.4,1,1.34,{cover:tex(8,'93a58a',.8),back:true});ajar(3.8,-2.99,0,.8,2.02,white);shut(5.18,D,0,.56,1.98,white)
 drawers(6.28,D+.06,0,1.1,.84,{rows:3,cols:2,m:wood});{const p=place(6.28,D+.06);p.box(0,.9,.06,.84,.72,.04,wood);p.sheet(0,.95,.083,.72,.62,lit('b7c2b8',.85))
  // The purse, and papers from it
  p.box(-.26,.84,.3,.3,.17,.1,tex(8,'2f2a29',.4));p.rod([-.34,1.01,.3],[-.26,1.1,.3],.008,dark,5);p.rod([-.26,1.1,.3],[-.18,1.01,.3],.008,dark,5);p.box(-.26,1.005,.3,.24,.015,.07,gold)
  for(const [a,d,w,l,m] of [[.06,.3,.22,.28,'f3ecd6'],[.22,.28,.2,.26,'e9ddb9'],[.33,.34,.14,.2,'f6f1e2']])p.box(a,.841+a*.004,d,w,.002,l,m);p.cyl(.16,.845,.3,.022,.003,'a8322c',10);p.cyl(.46,.84,.16,.04,.12,'c9a9b4',9,.03)}
 {const p=place(6.62,-.44);table(6.62,-.44,0,.5,.5,.68,wood);light(6.62,-.44,.68,{m:'c9b38c',r:.15,tall:.26,power:.4})}chair(5.72,-.36,2,wood);rug(5.9,-1.5,.9,1.7,tex(8,'b98d6d',.8),'e0cfa8');ceiling(5.5,-1.5,H+2.1,.15,.45)
 {// A suitcase, still packed
  const p=place(4.9,-.34);p.box(0,0,0,.66,.2,.42,tex(8,'7a5136',.6));for(const a of [-.2,.2])p.box(a,-.002,0,.04,.206,.43,'54371f');p.box(0,.08,.22,.14,.03,.03,'3c2818');p.block(0,0,.68,.44)}

 // Bonnie Parker and Clyde Barrow's room
 window(5.22,N,0,2,.76,low,tall,{shade:.3,cloth:net});window(E,-6.3,3,2,.74,low,tall,{shade:.3,cloth:net});cot(5.86,M-.07,2,1.34,{quilt:true});ajar(4.765,-5.07,2,.8,2.02,white);shut(Q,-5.44,1,.6,1.98,white)
 drawers(Q+.06,-7.05,1,1.02,.86,{rows:3,cols:2,m:wood});{const p=place(Q+.06,-7.05,1);p.box(0,.9,.05,.66,.74,.04,wood);p.sheet(0,.95,.073,.56,.64,lit('b7c2bd',.85));p.box(-.3,.86,.3,.26,.07,.17,'e6dcc2');p.cyl(.34,.86,.26,.1,.02,tex(8,'57493c',.4),14);p.cyl(.34,.88,.26,.062,.09,tex(8,'57493c',.4),12,.055)}
 {// The camera, its film, and pages of a poem on a writing table
  const p=place(6.5,N+.06);table(6.5,N+.36,0,.84,.54,.74,wood);{const q=place(6.24,N+.38,3);q.box(0,.74,-.03,.15,.1,.05,'232326');q.rod([0,.79,-.005],[0,.79,.07],.04,'34323a',10,false);q.rod([0,.79,.07],[0,.79,.08],.034,steel,10,true);q.rod([0,.79,.08],[0,.79,.084],.018,lit('6a7f8c',.9),9,true)}
  for(const [a,d] of [[-.14,.16],[-.1,.52]]){p.rod([a,.765,d],[a+.06,.765,d+.02],.024,'b5392c',9,true);p.rod([a-.004,.765,d-.001],[a+.064,.765,d+.021],.01,'e6c65a',7,true)}
  for(const [a,d,r] of [[.2,.34,0],[.24,.3,1],[.17,.37,2]]){p.box(a,.741+r*.0022,d,.2,.002,.27,'f6f1df');if(r===2)for(let i=0;i<12;i++)p.box(a-.012+i%3*.006,.7476,d-.11+i*.019,.13+.02*(i%2),.0006,.004,'5a5560')}p.rod([.31,.755,.4],[.42,.755,.28],.005,'d9a441',5)}
 chair(6.5,N+.95,2,wood);rug(5.1,-6.75,1,1.5,tex(8,'7d93a0',.8),'e2d9bf');ceiling(5.3,-6.7,H+2.1,.15,.5);painting(E-.07,H+1.6,-7.6,.3,.38,-2)
 // Dead ends behind the furniture, too tight to walk into
 for(const q of [[.02,-7.82,.56,.2],[-.25,-7.5,.1,.3],[-.42,-6.65,.08,.5],[4.13,-.45,.5,.1],[5.18,-3.4,.3,.36],[6.76,-5.25,.1,.08]])obstacle(...q)

 // Afternoon sun in April is warmer and brighter than the sky.
 for(const f of api.faces)if(f.group===2&&!f.full)f.c=f.c.map((v,i)=>v*[1.5,1.41,1.27][i])
}
