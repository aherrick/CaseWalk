// O.J. Simpson's house on Rockingham Avenue, which was torn down in 1998. The outside walls,
// the guest wing, the pool and the drives follow two diagrams from the trial, and the stone,
// timber and roofs follow photographs. No exhibit found draws the inside of the main house,
// so its rooms are arranged from what witnesses said. Furniture and colors are illustrative.
import {modern} from './modern.mjs'
export function simpson(api,{height:H,stair}){
 const {box,beam,cyl,face,floor,panel,frame,hinged,deck,obstacle,banner,bush,lamp,glow,painting,tex,lit,random,gold,dark,walls}=api
 const kit=modern(api,{pane:lit('6f83ab',.95),trim:'f4efe3',day:'90a6d4'}),{layer,place,ceiling,across,along,sash,shut,hearth,shelves,sofa,table,chair,light,floorLamp,drawers,rug,counter,cabinet,range,flight,boards,slope,gable,leafy,bank,car,on,masonry,slabs,walnut,iron,steel,china,linen,trim}=kit
 const {sin,cos,PI,min,max}=Math
 // Walls, from north to south and from the drive to the pool. The house faces west.
 const W=-1.6,Q=2,K=3.7,S=9.5,T=10.2,G=10.8,U=14.9,A=-5.3,B=-9,C=-17.2,D=-16.6,E=-19.7,F=-23.7,Y=-28.2
 const turf=tex(9,'87a25e',2.3),cobble=tex(10,'c39a8e',1.3),brick=tex(1,'e6bdaa',1.2),cement=tex(6,'cbc6bb',2),soil=tex(9,'64503f',1.4),asphalt=tex(6,'85838a',2.3)
 const timber=tex(4,'9a8878',1.6),stucco=tex(8,'f4eee0',1.7),siding=tex(8,'aba294',1.6),warm=lit('ffd598',1.03),white=tex(8,'f5f1e6',1.3)

 // The ground falls a little from the house to the drive.
 const lie=z=>-.1*max(0,min(1,(z-.35)/2.6))
 const plot=(p,m,up=0,far)=>{
  const s=m[2]||1,[u,v]=p[0].map(q=>Math.round(q/s));face(p.map(([x,z])=>[x,lie(z)+up,z]),m,p.map(([x,z])=>[x/s-u,z/s-v]))
  if(far){const f=api.faces.at(-1);f.w=min(f.w,2.4);f.h=min(f.h,2.4)}
 }
 function lay(x,z,X,Z,m,up,far){
  const cuts=[z,...[.35,2.95].filter(q=>q>z&&q<Z),Z]
  for(let i=1;i<cuts.length;i++)plot([[x,cuts[i]],[X,cuts[i]],[X,cuts[i-1]],[x,cuts[i-1]]],m,up,far)
 }
 for(const q of [[-15.9,C,-6.2,14],[-6.2,.1,9.6,14],[9.6,9.3,16.4,14],[-15.9,-51,10.7,C]])lay(...q,turf,-.03)
 for(const q of [[-51,14,0,51],[0,14,51,51],[-51,-51,-15.9,14],[10.7,-51,51,-36],[16.4,-36,51,14]])lay(...q,turf,-.03,true)
 // The drive runs from the Ashford gate to the garage, then west to the Rockingham gate.
 const edge=[[-17.2,9.4,12.9],[-12.5,9.2,12.9],[-9.3,8.1,13],[-6.4,6.3,13.1],[-3.4,5.6,13.2],[9.6,5.6,13.2]]
 for(let i=1;i<edge.length;i++){
  const [x,z,Z]=edge[i-1],[X,v,V]=edge[i];plot([[x,Z],[X,V],[X,v],[x,z]],cobble,.012)
  plot([[x,z+.36],[X,v+.36],[X,v],[x,z]],brick,.018);plot([[x,Z],[X,V],[X,V-.36],[x,Z-.36]],brick,.018)
 }
 lay(9.6,9.35,16.4,13.2,cobble,.012);lay(12.3,13.2,16.4,44,cobble,.012);lay(11.9,13.2,12.3,44,brick,.014)
 lay(-1.25,0,1.25,5.6,brick,.014);for(const s of [-1,1])lay(min(s*1.25,s*2.9),.72,max(s*1.25,s*2.9),2.3,brick,.014)
 lay(-6.1,.72,-2.9,3.6,soil,.01);lay(2.9,.12,4.55,5.1,soil,.01);lay(7.85,.12,9.55,5.1,soil,.01);lay(-2.9,2.3,-1.25,5.3,soil,.01);lay(1.25,2.3,2.9,5.3,soil,.01)
 lay(U,-36,16.4,9.35,cement);lay(12.8,-9.35,U,-1.9,cement);lay(T,-11.5,U,-9.35,cement);lay(-24.6,-51,-17.2,51,asphalt,.01,true);lay(-17.2,-51,-16.8,51,cement,.03,true)

 // Walls of pale fieldstone below, and half-timber above
 const stone=['e9dfc8','dccfb5','d3c7b0','ece3cf','cdbd9e','e0d5be','c4b79f','e5d7b4'].map(c=>tex(6,c,1)),joint=tex(6,'9d9485',1.2)
 const rock=(x,z,k,rect,holes=[],s=.5)=>masonry(on(x,z,k),rect,holes,slabs(rect,s),stone,joint)
 // Casements with leaded diamond panes, in a frame that fills its hole
 function leaded(x,z,k,[l,r,lo,hi],n,glass=warm){
  const p=place(x,z,k),w=(r-l)/n,h=hi-lo
  for(const t of [lo-.05,hi-.03])p.box((l+r)/2,t,-.01,r-l+.12,.08,.15,timber);for(let i=0;i<=n;i++)p.box(l+w*i,lo,-.015,.075,h,.13,timber)
  for(let i=0;i<n;i++){
   const a=l+w*i+.03,b=a+w-.06;p.sheet((a+b)/2,lo,-.05,b-a,h,glass)
   for(let j=0;j<2;j++)for(const [t,u] of [[lo+h*j/2,lo+h*(j+1)/2],[lo+h*(j+1)/2,lo+h*j/2]])p.quad([[a,t-.012,-.04],[b,u-.012,-.04],[b,u+.012,-.04],[a,t+.012,-.04]],'cfc8b8')
  }
 }
 const holes={left:[-4.9,-3.6,.95,2.15],slit:[-2.45,-1.85,.95,2.1],right:[1.75,2.45,.95,2.1],side:[1,2.7,.95,2.2],front:[6.2,7.45,.95,2.2],link:[8.1,9.35,.95,2.2],shop:[5.5,6.9,1.1,2.1]}
 rock(0,.72,0,[-6.1,-1.15,-.12,2.72],[holes.left,holes.slit]);rock(0,.72,0,[1.15,3.6,-.12,2.72],[holes.right])
 rock(-1.15,0,1,[-.72,0,-.06,2.62]);rock(1.15,0,3,[0,.72,-.06,2.62]);rock(0,.1,0,[-1.15,1.15,-.05,2.62],[[-.69,.69,-.05,2.36]],.42)
 rock(3.6,0,1,[-.72,-.12,-.06,3.2]);rock(0,.12,0,[3.6,4.6,-.06,3.2]);rock(0,.12,0,[7.8,9.6,-.06,3.25],[holes.link])
 rock(4.6,0,3,[.12,3.72,-.12,3],[holes.side]);rock(0,3.72,0,[4.6,7.8,-.12,3],[[4.85,5.75,-.12,2.1],holes.front]);rock(7.8,0,1,[-3.72,-.12,-.12,3],[[-2.7,-1,.95,2.2]])
 rock(9.6,0,3,[.12,9.35,-.12,2.6],[holes.shop],.62);rock(0,9.35,0,[9.6,10,-.12,2.6]);rock(0,9.35,0,[14.5,U,-.12,2.6])
 leaded(0,.72,0,holes.left,3);leaded(0,.72,0,holes.slit,1);leaded(0,.72,0,holes.right,1);leaded(0,.12,0,holes.link,3)
 leaded(4.6,0,3,holes.side,3);leaded(7.8,0,1,[-2.7,-1,.95,2.2],3);leaded(0,3.72,0,holes.front,2);leaded(9.6,0,3,holes.shop,3,lit('5d6678',.85))
 // Doors of brown planks. One is the way in, and the other opens on the kitchen.
 const plank=(p,a,t,d,w,h)=>{p.box(a,t,d,w,h,.05,tex(4,'7d543a',1.2));for(let i=1;i<5;i++)p.sheet(a-w/2+w*i/5,t,d+.027,.014,h,'4b3123');for(const u of [.22,h-.3])p.box(a,t+u,d+.03,w*.94,.1,.025,tex(4,'6b4630',1.2))}
 {const p=place(0,3.72);plank(p,5.3,-.1,-.06,.84,2.18);p.box(5.3,2.06,0,1.02,.1,.14,timber);for(const s of [-1,1])p.box(5.3+s*.46,-.1,0,.08,2.2,.14,timber);p.cyl(4.97,.95,0,.03,.05,gold,8)}
 floor(-1.15,0,1.15,1.05,2.6,siding,false);frame(0,0,.121,1.144,2.215,0,timber);box(0,2.27,.13,1.52,.16,.16,timber)
 hinged(0,0,.009,1.157,2.226,'Front door',-1,1,true,()=>{
  const m=tex(4,'8a5d40',1.2,.9),band=tex(4,'6d4730',1.2,.9);box(0,.004,.009,1.15,2.21,.045,m)
  for(const s of [-1,1]){
   const z=.009+s*.024;for(let i=1;i<6;i++)box(-.575+i*.1917,.01,z,.012,2.2,.004,'3d281c');for(const t of [.2,.95,2])box(0,t,z+s*.008,1.09,.12,.02,band)
   box(0,1.42,z+s*.01,.34,.42,.024,band);box(0,1.46,z+s*.012,.26,.34,.03,lit('e9b978',.95));beam([-.47,1,z],[-.47,1,z+s*.07],.028,gold,9)
  }
 })
 // The wide gable over the way in: a beam, white panels, five casements and weathered boards
 const top=7.95,mid=.3,pitch=1.083
 box(mid,2.6,.9,6.94,.26,.34,timber);panel(mid-3.3,2.86,1,mid+3.3,3.95,1,stucco);for(let i=0;i<=6;i++)box(mid-3.23+i*1.0767,2.86,1.01,.15,1.07,.06,timber)
 boards(mid,1,0,t=>min(6.6,2*(top-t)/pitch),3.95,7.6,{m:siding,shade:'71695d',course:.27});box(mid,3.9,1.03,6.7,.13,.1,timber);box(mid,5.16,1.03,3.5,.1,.08,timber)
 leaded(0,1.07,0,[mid-1.6,mid+1.6,4.05,5.14],5)
 const tints=['cfa488','bd9274','d6ad92','ae8467'],roof=(a,b,c,d)=>slope(a,b,c,d,5,tints,2.7)
 gable(mid,3.3,1,-6.8,4.38,top,roof,{edge:timber,gutter:'6f655a'})
 for(const [x,s] of [[mid-3.3,-1],[mid+3.3,1]]){const q=[[x,2.72,1],[x,4.3,1],[x,4.3,-1.3],[x,2.72,1]];face(s<0?[q[2],q[0],q[1],q[1]]:[q[0],q[2],q[1],q[1]],stucco)}
 // The main roof, with its two ends and the skylights beside the garage
 const pane=lit('b7c8de',.95)
 slope([-6.5,3.09,.5],[10.6,3.09,.5],[10.6,9,-8.19],[-6.5,9,-8.19],8,tints,2.9);slope([-6.5,2.66,1.13],[mid-3.3,2.66,1.13],[mid-3.3,3.09,.5],[-6.5,3.09,.5],1,tints,2.9)
 for(const [x,X,z,t] of [[-6.5,mid-3.5,1.13,2.62],[mid+3.5,4.4,.5,3.05],[8,10.6,.5,3.05]])box((x+X)/2,t-.05,z,X-x,.12,.07,timber)
 beam([-6.5,9.03,-8.19],[10.6,9.03,-8.19],.08,'9a7a66',5)
 for(const [x,s] of [[-6.2,-1],[10.4,1]]){
  const q=[[x,2.95,.6],[x,2.95,C],[x,8.95,-8.19],[x,8.95,-8.19]];face(s>0?q:[q[1],q[0],q[2],q[3]],stucco,q.map(([,t,z])=>[z/1.7,-t/1.7]));beam([x+s*.25,2.9,.95],[x+s*.25,9.02,-8.19],.085,timber,4)
  box(x+s*.02,2.9,-8.3,.07,.2,17.6,timber);for(let i=0;i<9;i++){const z=-.9-i*1.85,h=6*(1-Math.abs(z+8.19)/9)-.15;if(h>.3)box(x+s*.02,3.1,z,.06,h,.15,timber)}
  if(s<0)for(const z of [-5.6,-9.6])leaded(x-.04,z,3,[0,1.5,3.9,5],2)
 }
 panel(-6.15,-.1,-13.9,-6.15,2.95,.72,stucco);for(const z of [-4,-9.5])leaded(-6.19,z,3,[0,1.7,.95,2.2],3)
 for(const a of [8,8.85]){const at=(x,z)=>[x,3.13+.68*(.5-z),z];face([at(a,-.25),at(a+.78,-.25),at(a+.78,-2.5),at(a,-2.5)],pane);for(const x of [a,a+.78])beam(at(x,-.25),at(x,-2.5),.035,'d9d4c8',4);beam(at(a,-.25),at(a+.78,-.25),.035,'d9d4c8',4)}
 gable(6.2,1.6,3.72,-2.1,3,4.7,roof,{m:siding,edge:timber,gutter:'6f655a'})
 // Ivy climbs over the north side of the gable.
 for(let i=0;i<34;i++){const u=random(),z=.8-random()*5;banner(mid-3.5+u*3.2,4.25+u*3.5+random()*.2,z,1,1,3,i%2?.5:-.9,'c7d3a6',.62+random()*.2)}
 for(let i=0;i<9;i++)banner(-3.2+random()*.5,2.7+i*.2,1.12,.9,.9,3,0,'c7d3a6',.66+random()*.16)

 // The garage, and the rest of the south side
 gable(12.25,2.65,9.35,-2.9,2.6,5.05,roof,{m:siding,edge:timber,gutter:'6f655a'});leaded(0,9.4,0,[11.9,12.6,3.3,4],1,lit('5d6678',.85));box(12.25,2.52,9.38,5.5,.16,.14,timber)
 {const p=place(12.25,9.29);p.box(0,-.12,0,4.5,2.34,.06,tex(4,'8a6348',1.3));for(let i=0;i<8;i++)for(let j=0;j<4;j++)p.box(-1.95+i*.557,-.06+j*.56,.035,.46,.46,.02,tex(4,'9a7054',1.3));p.box(0,2.18,.05,4.7,.1,.14,timber)}
 const flank=(x,z,X,Z,t,u,m=stucco)=>panel(x,t,z,X,u,Z,m)
 flank(U,9.35,U,-1.9,-.12,2.6);flank(U,-1.9,12.8,-1.9,0,2.6);flank(12.8,-1.9,12.8,-9.35,0,2.9);flank(12.8,-9.35,10.4,-9.35,0,2.9);flank(10.4,-9.35,10.4,-11.5,0,2.95);flank(10.4,-11.5,15,-11.5,0,2.75);flank(15,-11.56,15,-36,-.02,2.75)
 {const q=[[U,2.6,-1.9],[9.6,2.6,-1.9],[12.25,5,-1.9],[12.25,5,-1.9]];face(q,stucco);face([[13.1,2.72,-1.9],[13.1,2.72,-9.6],[10.4,4.5,-9.6],[10.4,4.5,-1.9]],tex(2,tints[1],2.7));const w=[[13.1,2.66,-9.35],[10.4,2.66,-9.35],[10.4,4.45,-9.35],[10.4,4.45,-9.35]];face(w,stucco)}
 flank(10.44,-11,10.44,C,2.95,5.6);{const a=12.85;for(const [x,s] of [[15.38,1],[10.32,-1]]){const q=[[x,2.72,-11.2],[x,2.72,-36.5],[a,4.5,-36.5],[a,4.5,-11.2]];face(s>0?q:[q[1],q[0],q[3],q[2]],tex(2,tints[1],2.7))}
  face([[10.4,2.75,-11.5],[15.3,2.75,-11.5],[a,4.45,-11.5],[a,4.45,-11.5]],stucco);box(15.3,2.64,-23.8,.16,.12,24.8,timber);box(10.4,2.64,-27.9,.16,.12,17,timber)}
 floor(15,-36.4,15.34,-11.3,2.7,siding,false)
 // The path behind the guest wing, between the wall and a fence lost in vines
 {const p=place(15,-26.9,1);p.box(0,1.72,.15,.68,.44,.34,'c3c5bd');for(let i=0;i<7;i++)p.box(0,1.76+i*.052,.325,.6,.018,.012,'8b9089');p.box(0,1.66,.13,.76,.07,.3,timber);for(const s of [-1,1])p.rod([s*.3,1.68,.27],[s*.3,1.3,.01],.014,iron);p.rod([.2,1.72,.2],[.24,.02,.06],.012,'d8d4c8',5)
  p.box(1.5,1.2,.02,.95,.75,.06,timber);p.sheet(1.5,1.26,.055,.83,.63,lit('e9cf9c',.85));obstacle(15.17,-26.9,.34,.76)
  const q=place(12.8,-2.8,1);q.box(0,0,.02,.95,2.15,.07,timber);q.box(0,.02,.05,.82,2.05,.05,white);q.cyl(.32,.98,.09,.028,.05,gold,8);q.box(3.6,1,.02,1.2,.95,.07,timber);q.sheet(3.6,1.06,.058,1.08,.83,warm)
  const r=place(12.86,-5.6,1);for(const [a,m] of [[-.5,'4c5a4c'],[.25,'3f4a55']]){r.box(a,0,.38,.58,.95,.6,m);r.box(a,.95,.38,.64,.07,.68,m)}}
 const vines=(x,z,Z,t,n,rot,tone=.62)=>{for(let i=0;i<n;i++)banner(x+(random()-.5)*.16,t+(random()-.5)*.35,z+(Z-z)*(i+.5)/n,1.5,1.5,3,rot+(random()-.5)*.5,'c4d0a8',tone+random()*.2)}
 panel(16.5,-.1,9.9,16.5,2.5,-36,lit('30382b',.8));kit.fence(16.22,9.5,16.22,-34,-.05);vines(16.32,9.6,-34,.75,34,PI/2);vines(16.4,9.6,-34,1.75,34,PI/2,.7);vines(16.35,1,-31,2.55,17,PI/2,.5)
 for(let i=0;i<120;i++){const z=9-random()*39,x=15.1+random()**.6*1.02,s=.035+random()*.05,a=random()*6.3,c=cos(a)*s,d=sin(a)*s*.7,y=lie(z)+.006+random()*.006;face([[x-c,y,z-d],[x+d,y+.004,z-c],[x+c,y+.008,z+d],[x-d,y+.004,z+c]],['7d5f3c','93713f','5f4a30','86805a','a58248'][i%5])}
 for(const z of [7.7,.5]){for(const x of [15.02,16.14])box(x,-.1,z,.09,1.95,.09,iron);for(const t of [.12,1.7])beam([16.1,t,z],[16.1,t,z-.98],.018,iron,4);for(let i=0;i<8;i++)beam([16.1,0,z-.1-i*.12],[16.1,1.8,z-.1-i*.12],.01,iron,3,.01,false)}
 {// The glove
  const x=15.62,z=-26,y=.03,m='3a271d',at=(a,d,t=0)=>[x+a*.8-d*.6,y+t,z+a*.6+d*.8]
  beam(at(0,-.1),at(0,.02),.048,m,8,.052);beam(at(0,-.17),at(0,-.1),.045,m,8,.046);for(let i=0;i<4;i++)beam(at(-.042+i*.028,.01),at(-.052+i*.033+(i===3?.012:0),.1+(i%3?.018:0),-.01),.0155,m,6,.011);beam(at(.045,-.05),at(.1,.03,-.008),.018,m,6,.012)}

 // The Bronco, and lights, pots and planting in front of the house
 car(6.3,10.1,1,-.088,{r:.39,m:tex(8,'f6f7f5',1.4),body:[[-2.34,.92,.55,.9,1.14],[-2.2,.99,.46,.92,1.19],[.9,1,.46,.92,1.19],[2.12,.98,.46,.9,1.13],[2.34,.93,.56,.86,1.05]],cabin:[-2.3,-2.22,.38,.96,1.18,1.84,.95,.83],wheels:[-1.22,1.44],pane:lit('2f3944',.9),pillars:[.6],tail:'b8342c'})
 {const p=place(6.3,10.1,1);for(const s of [-1,1]){p.box(s*.62,.82,2.35,.34,.17,.03,lit('f4f0dc',.95));p.rod([s*1,1.2,.62],[s*1.17,1.24,.6],.02,iron,5);p.box(s*1.17,1.16,.6,.08,.17,.13,'efefec')}p.box(0,.8,2.345,.86,.2,.03,'3a3c3e');p.box(0,.47,2.42,1.98,.17,.12,'cfd3d2');p.box(0,.47,-2.42,1.98,.17,.12,'cfd3d2');p.box(0,.68,-2.38,.34,.16,.02,'e6e2d0')}
 const clay=tex(8,'c0714b',.8),pot=(x,z,r=.2,h=.6,s=6)=>{const y=lie(z);beam([x,y,z],[x,y+r*1.5,z],r*.72,clay,10,r,false);cyl(x,y+r*1.4,z,r*1.08,.05,clay,10);bush(x,y+r*1.5,z,r*1.15,h,s,.9);obstacle(x,z,r*2,r*2)}
 pot(-1.5,2,.2,.62);pot(1.5,2,.2,.62);for(const [x,z,r,h] of [[9.1,5.5,.27,.8],[8.4,5.35,.22,.5],[9.05,6.3,.24,.7],[7.9,5.3,.18,.4]])pot(x,z,r,h,3)
 const bloom=['e8607c','f2c14a','f4efe2','b98ad6','e0482f']
 function bed(x,z,X,Z,n,h=.5){for(let i=0;i<n;i++){const u=x+(X-x)*random(),v=z+(Z-z)*(i+.5)/n,t=h*(.6+random()*.6),y=lie(v);bush(u,y-.03,v,t*.62,t,i%3?3:5,.85);for(let j=0;j<4;j++){const a=random()*6.3,w=.04+random()*.025,X=u+cos(a)*t*.5,Y=y+t*(.75+random()*.3),Z=v+sin(a)*t*.5;face([[X-w,Y,Z],[X,Y-w*.6,Z+w],[X+w,Y,Z],[X,Y+w,Z-w*.4]],lit(bloom[(i+j)%5],.8))}}}
 bed(-5.8,1.3,-3.2,3.3,9,.6);bed(-2.7,2.7,-1.6,5,6,.42);bed(1.6,2.7,2.7,5,6,.42);bed(3.1,1,4.3,4.9,9,.7);bed(8.1,.8,9.2,4.6,8,.75)
 for(const s of [-1,1]){const p=place(s*2.05,.78),m=tex(4,'8a5c3c',1);for(const a of [-.52,.52]){p.box(a,-.05,.1,.06,.85,.06,m);p.box(a,-.05,.42,.06,.47,.06,m);p.box(a,.56,.27,.06,.05,.4,m)}for(const d of [.16,.27,.38])p.box(0,.4,d,1.16,.035,.09,m);for(const t of [.52,.64,.76])p.box(0,t,.1,1.16,.08,.03,m)}
 {const p=place(.98,.12);p.box(0,1.78,.04,.1,.34,.05,iron);p.rod([0,2.08,.05],[0,2.1,.2],.014,iron);p.cyl(0,1.84,.2,.06,.22,lit('ffe2a8',1.45),6,.085);p.cyl(0,2.06,.2,.1,.06,iron,6,.02);glow(.98,1.95,.34,.75,'ffbd70',.55);lamp(.72,1.95,.75,1.15,'ffc27a',4.4)}
 for(const [x,z] of [[-1.45,4.9],[1.45,4.9],[-6.9,6],[-10,7.9],[3.2,5.2],[9.2,7.3],[-3.9,13.7],[3.5,13.7]]){const y=lie(z);beam([x,y,z],[x,y+.42,z],.016,iron,5);beam([x,y+.42,z],[x,y+.5,z],.1,iron,7,.012,false);glow(x,y+.38,z,.3,'ffcf8a',.6);lamp(x,y+.5,z,.42,'ffc680',2.6)}
 for(const [x,t,z,p] of [[-4.2,1.2,2.9,.5],[mid,3.3,3.4,.75],[6.8,1.5,5,.6],[12.2,2.4,10.9,.8],[9,1.4,2.2,.5]])lamp(x,t,z,p,'ffcb8c',5)
 lamp(15.95,1.1,-25.2,.3,'e9eef4',4);lamp(15.7,2.1,-15,.3,'ffdcae',4.5);lamp(15.6,2.3,4.6,.5,'ffd6a0',5)

 // The Ashford gate: iron leaves between stone piers, a hedge on either side, and the post
 // with a speaker and a button that opens the gate from inside
 for(const z of [9,13.2]){const m=tex(15,'e2d7c0',1.1);box(-15.75,-.12,z,.56,2.2,.56,m);box(-15.75,2.08,z,.7,.1,.7,cement);cyl(-15.75,2.18,z,.1,.28,lit('ffe3b0',1.35),6,.13);cyl(-15.75,2.46,z,.17,.1,iron,6,.02);glow(-15.45,2.32,z,.8,'ffc27c',.5);lamp(-15.1,2.1,z+(z<11?.4:-.4),.9,'ffc888',4.6)}
 for(const [z,Z] of [[9.32,11.07],[11.13,12.88]]){for(const t of [.02,1.05,1.72])beam([-15.75,t,z],[-15.75,t,Z],.022,iron,4);const n=12;for(let i=0;i<=n;i++){const v=z+(Z-z)*i/n;beam([-15.75,-.04,v],[-15.75,1.9,v],.012,iron,4,.012,false);beam([-15.75,1.88,v],[-15.75,1.97,v],.022,iron,4,.002,false)}}
 {const p=place(-14,13.02,2);p.box(0,-.1,0,.1,1.05,.1,iron);p.box(0,.9,.03,.24,.36,.13,'6f7376');p.box(0,1.26,.05,.28,.03,.2,iron);for(let i=0;i<5;i++)p.box(0,1.08+i*.028,.098,.15,.01,.006,'2a2c2e');p.cyl(0,.97,.1,.024,.024,lit('d9d4c4',.95),9);lamp(-13.9,1.9,12.2,.55,'ffd7a6',2.8)}
 const hedge=(x,z,X,Z,h,tone=.6)=>{
  const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/1.15),rot=Math.abs(X-x)>Math.abs(Z-z)?0:PI/2;panel(x,-.12,z,X,h-.25,Z,lit('323b2c',.8))
  for(let i=0;i<n;i++)for(let j=0;j<Math.round(h/.95);j++){const k=(i+.5)/n;banner(x+(X-x)*k+(rot?.22*(x<0?1:-1):0),.4+j*.92+random()*.15,z+(Z-z)*k+(rot?0:.2),1.75,1.6,3,rot+(random()-.5)*.4,'c8d3ae',tone+random()*.18)}
 }
 hedge(-15.95,8.7,-15.95,-7,2.6);hedge(-15.95,13.5,-15.95,24,2.6);hedge(-25.6,2,-25.6,24,2.4,.5);hedge(16.9,10,16.9,24,2.4);hedge(11.2,37,-14,37,2.6,.5)
 for(let i=0;i<7;i++)bush(-14.7+i*.72,-.15,8.05-i*.16,.62,1.25+random()*.5,3,.72)

 // The pool, its rocks and the terrace, seen through the family room's French doors
 {const near=[[-11,-19.6],[-6,-20.1],[-2,-20.9],[1,-21.9],[4,-24],[6.5,-27],[8.6,-31],[9.6,-34]],far=[[-11.6,-23],[-8,-25.5],[-5,-28],[-2.5,-31],[0,-33.4],[3,-35.4],[6,-36.6],[9.4,-36.3]],wave=['4fb9c9','57c4d2','49afc3','5ccad6','4db6c8','58c6d3','47aabf']
  lay(-9,-36.8,10.6,C,tex(15,'d8ccb6',2.4),.012)
  for(let i=1;i<8;i++){
   const [a,b,c,d]=[near[i-1],near[i],far[i],far[i-1]];plot([a,b,c,d],lit(wave[i-1],.92),.02)
   const e=([x,z],s)=>[x+s*.16,z+s*.24];plot([e(a,1),e(b,1),b,a],cement,.03);const m=near[i].map((v,k)=>(v+far[i][k])/2);glow(m[0],.05,m[1],1.9,'7fe6ee',.3)
  }
  for(let i=0;i<26;i++){const k=i<9?i/8*7:(i-9)/16*7,j=min(6,Math.floor(k)),s=i<9?near:far,x=s[j][0]+(s[j+1][0]-s[j][0])*(k-j),z=s[j][1]+(s[j+1][1]-s[j][1])*(k-j),r=.22+random()*.3;if(i<9&&i>1&&i<7)continue;beam([x,-.1,z-(i<9?0:.3)],[x+.06,r*1.15,z-(i<9?0:.34)],r*1.2,tex(6,['b9ad98','a79c89','c6baa4'][i%3],.9),6,r*.5)}
  // Water falls over a ledge at the far side.
  for(let i=0;i<9;i++){const x=1.2+i*.45,z=-35.3-i*.18;beam([x,-.1,z-.5],[x,1.15+.5*sin(i*1.7),z-.5],.48,tex(6,i%2?'a79c89':'b9ad98',.9),7,.34)}
  for(const x of [2.1,3.1,4])face([[x-.3,.02,-35.1-x*.05],[x+.3,.02,-35.3-x*.05],[x+.26,1.05,-35.5-x*.05],[x-.26,1.05,-35.3-x*.05]],lit('d4ecf2',.95));glow(3,.6,-34.9,1.7,'cdeef6',.35)
  for(const [x,z,p,c] of [[6.5,-20,.8,'ffcb90'],[3,-22.5,.7,'9fe4ec'],[6,-27.5,.8,'9fe4ec'],[2,-33,1,'bfeaf0'],[9.6,-22,.6,'ffcb90']])lamp(x,1.5,z,p,c,7)
  const wicker=tex(4,'7b5a40',.9);for(const [x,z] of [[4.9,-19.2],[7.6,-20]]){const p=place(x,z,2),pad=tex(8,'efe8d6',.8);p.box(0,.3,.95,.62,.09,1.25,pad);for(const s of [-1,1]){for(const d of [.42,1.45])p.box(s*.27,0,d,.045,.3,.045,wicker);p.box(s*.29,.24,.95,.045,.06,1.3,wicker)}for(let i=0;i<4;i++)p.box(0,.34+i*.11,.3-i*.075,.62,.12,.11,pad)}
  for(const [x,z,r,h] of [[9.3,-21.5,.5,1.2],[8.9,-24.6,.6,1],[2.6,-21.2,.4,.7],[9.9,-28,.5,1.3],[-1,-20,.5,.8]])bush(x,-.05,z,r,h,3,.75)}
 // The guest wing beyond the terrace, with shuttered doors to the pool
 flank(12.62,E,12.62,-16.68,0,2.75);flank(10.4,-16.72,12.62,-16.72,0,2.95);panel(10.72,0,-36,10.72,2.75,E,stucco);panel(10.72,0,-19.62,12.62,2.75,-19.62,stucco)
 for(const [z,w] of [[-21.7,1.3],[-26,1.6],[-31,1.4]]){const p=place(10.7,z,3);p.box(0,0,.02,w+.2,2.2,.06,timber);for(const s of [-1,1]){p.box(s*w/4,.05,.05,w/2-.04,2.05,.05,white);for(let i=0;i<9;i++)p.slant(s*w/4,w/2-.18,.2+i*.2,.1,.27+i*.2,.077,'ddd6c6')}}
 {const p=place(10.9,-16.74,2);p.box(-.45,0,.02,1,2.25,.06,timber);p.sheet(-.45,.1,.055,.78,2.02,warm)}
 hedge(-15,-39.5,16,-39.5,3.4,.5);hedge(16.6,-34,16.6,-45,3,.5)

 // Big trees stand around the house and along both streets.
 for(const [x,z,h,w,n] of [[-7.6,3.4,5.8,.28,12],[-15,-6.4,13,.36,20],[-12.4,5.2,8.5,.34,14],[-9.5,17.5,12,.36,18],[1.5,18.5,13,.38,20],[9.3,21,11,.36,16],[19.5,3,12,.36,15],[19.2,-9,11.5,.36,14],[19.5,-22,12,.36,14],[13.5,-41.5,12.5,.38,15],[-3,-43,13,.38,15],[5,-44.5,11.5,.38,14],[-12,-36,12,.38,14],[-28.5,6,12,.38,14],[-29,17,11,.38,14],[-18.6,-16,11,.36,13]])leafy(x,z,h,lie(z)-.05,{wide:w,clumps:n,light:.72})
 for(let i=0;i<44;i++){const a=i/44*2*PI,r=39+(i%3)*2.2;banner(sin(a)*r,3.4,-5+cos(a)*r,11,8.5,3,-a,i%3?'c3cda9':'d9dcb8',.42+random()*.12)}
 bank(0,-5,45,-.1,0,2*PI)
 {// A street lamp on Ashford Street
  beam([-17,0,15.5],[-17,5.2,15.5],.06,iron,6,.045);beam([-17,5.2,15.5],[-18.2,5.45,15.5],.035,iron,5);glow(-18.2,5.35,15.5,1.3,'ffd49a',.6);lamp(-18.2,5,15.5,1.3,'ffcf96',9)}

 // Inside. Cream plaster, white woodwork, and wood floors in the front of the house.
 layer(0,0,0,H)
 const cream=tex(8,'f4ebd9',1.7),butter=tex(8,'f6ebcb',1.7),den=tex(8,'e8dcc4',1.7),green=tex(8,'7d8f78',1.7),sand=tex(8,'eadfca',1.7),oak=tex(3,[1.24,.96,.7],1.5),tile=tex(10,'f0d2ae',1.9),carpet=tex(8,'d9cfbd',.9),ceil=tex(8,'fffcf4',1.7),wood=tex(4,'8a5a3a',1.3),pine=tex(4,'b98150',1.4)
 // A framed photograph. Side is the way it faces, as for a painting.
 const photo=(x,y,z,w,h,side,tone='c9c3b8')=>painting(x,y,z,w,h,side,tex(14,tone,0))
 // A push-button phone, and a small white card that marks where something was found
 function phone(x,z,t,k=0,m='ece7da'){
  const p=place(x,z,k);p.box(0,t,0,.19,.035,.22,m);p.slant(0,.19,t+.035,.11,t+.075,-.11,m);p.box(-.055,t+.07,-.005,.05,.035,.21,m);for(const d of [-.085,.075])p.box(-.055,t+.045,d,.055,.05,.05,m);p.slant(.04,.085,t+.046,.08,t+.07,-.055,'4a4a4c');for(let i=0;i<12;i++)p.box(.014+i%3*.026,t+.052+Math.floor(i/3)*.0068,.052-Math.floor(i/3)*.032,.018,.008,.02,'f6f3ea')
  for(let i=0;i<9;i++)p.rod([-.1-.03*sin(i*.35),t+.02+.01*(i%2),.09-i*.022],[-.1-.03*sin(i*.35+.35),t+.02+.01*((i+1)%2),.068-i*.022],.006,m,4)}
 const marker=(x,z,y,k=0)=>{const p=place(x,z,k);p.slant(0,.085,y,.035,y+.08,.002,'fbf9f2');p.slant(0,.085,y+.08,-.002,y,-.035,'fbf9f2');p.sheet(0,y+.028,.026,.03,.026,'3a3a3a')}
 // A television of the 1990s
 const set=(p,a,t,d,w)=>{p.box(a,t,d,w,w*.8,.46,'2a2a2d');p.sheet(a,t+w*.12,d+.233,w*.86,w*.62,lit('90a8c8',.85));p.box(a,t+.02,d+.232,w*.3,.018,.006,'6b6d70')}

 // Foyer, its stairs, and the hall that leads to the family room
 deck(W,A,Q,0,oak,0);for(const [x,z,X,Z] of [[-.34,A,Q,0],[W,-1.5,-.34,0]])floor(x,z,X,Z,H-.044,ceil,false);deck(.68,-10.5,Q,A,oak)
 across(W,Q,0,[[-.58,.58]],cream,1);along(W,A,0,[],cream);across(W,Q,A,[[.8,1.88]],cream);along(Q,A,0,[[-2.42,-1.48]],[butter,cream]);along(.68,-10.5,A,[],cream);along(Q,B,A,[],cream);across(.68,Q,-10.5,[],cream)
 flight(stair,H,{steps:15,tread:oak,carpet:tex(8,'ece4d4',.6),rails:[stair.r-.03]})
 {const {l,r,start,end}=stair,n=15,run=(end-start)/n,step=H/n
  for(let i=0;i<n;i++){const z=start+run*(i+.5),t=(i+1)*step;face([[r+.012,0,z-run/2],[r+.012,0,z+run/2],[r+.012,t,z+run/2],[r+.012,t,z-run/2]],cream);for(const u of [-.3,.2])beam([r-.03,t,z+run*u],[r-.03,.9+H*(i+1.5+u)/(n+1),z+run*u],.013,trim,4,.013,false)}
  box(r-.03,0,start+.06,.1,1.08,.1,wood);box(r-.03,1.08,start+.06,.14,.05,.14,wood);box(r+.03,H-.24,(start+end)/2,.13,.27,start-end,trim);box((l+r)/2,H-.24,start+.03,r-l+.1,.27,.1,trim)
  const p=place(r+.02,-3.5,1);for(const [a,w] of [[.9,1.3],[-.75,1.5]])p.box(-a,.18,0,w,a>0?.55:1.1,.02,trim)}
 shut(W,-.76,1,.78);shut(Q,-3.3,3,.74);shut(1.34,-10.5,0,.82);shut(.68,-7.6,1,.82)
 {// A table with flowers under a mirror, and the keypad for the alarm
  const p=place(Q-.06,-4.2,3);p.box(0,.78,.19,.84,.04,.36,wood);p.box(0,.68,.19,.78,.1,.32,wood);for(const a of [-.37,.37])for(const d of [.06,.32])p.box(a,0,d,.045,.7,.045,wood);p.block(0,.19,.84,.36);p.cyl(.1,.82,.19,.06,.24,'9db2b8',10,.085);const [x,z]=[Q-.25,-4.1];bush(x,1.02,z,.17,.42,5,1.25);for(let i=0;i<9;i++){const a=i*2.4;box(x+cos(a)*.13,1.22+.05*(i%4),z+sin(a)*.13,.05,.05,.05,lit(bloom[i%5],.95))}
  p.box(0,1.28,.02,.66,.9,.03,gold);p.sheet(0,1.33,.038,.56,.8,lit('b5bdbb',.85));light(Q-.25,-4.5,.82,{m:'c4b48f',r:.14,tall:.28,power:.5})
  const q=place(.98,-.06,2);q.box(0,1.3,.015,.13,.2,.03,'e9e5d8');q.sheet(0,1.42,.032,.09,.045,lit('9fc79a',.9));for(let i=0;i<9;i++)q.box(-.03+i%3*.03,1.315+Math.floor(i/3)*.03,.032,.02,.02,.006,'8d8a80')}
 rug(.75,-3.5,1.5,1.5,tex(11,'f4e6d4',0),'7d4a3a');ceiling(.75,-2.5,2.28,.2,.5);ceiling(1.34,-7.9,2.42,.15,.45);marker(.36,-.98,.004,2);lamp(0,1.9,-.9,.45,'ffe0b4',2.6)
 for(const [z,w] of [[-5.95,.44],[-6.7,.34],[-8.4,.44]])photo(Q-.07,1.55,z,w,w*1.25,-2);photo(.75,1.55,-6.3,.5,.4,2);photo(.75,1.55,-9.4,.44,.56,2)
 photo(W+.07,1.72,-1.95,.34,.42,2)

 const fruit=(x,y,z,r,m)=>{for(const s of [-1,1])beam([x,y,z],[x,y+s*r*.9,z],r,m,7,r*.25,false)}

 // Kitchen, with its table in the bay
 deck(Q,-2.7,K,0,tile);deck(K,B,S,0,tile);deck(4.7,0,7.7,3.6,tile)
 across(Q,4.7,0,[],butter,1);across(7.7,S,0,[],butter,1);box(6.2,2.46,0,3,H-2.46,.15,butter);for(const x of [4.7,7.7])box(x,0,-.02,.16,H-.05,.2,trim);box(6.2,2.4,-.02,3.1,.1,.22,trim)
 across(4.7,7.7,3.6,[],butter,1);along(4.7,0,3.6,[],butter);along(7.7,0,3.6,[],butter,1);along(S,B,0,[],butter,1);along(K,B,-2.7,[],butter);across(Q,K,-2.7,[],butter);across(Q,T,B,[[6.2,7.25]],[butter,den])
 const wd={cols:3,rows:2,light:.35}
 sash(4.7,1.85,1,1.7,.95,1.25,wd);sash(7.7,1.85,3,1.7,.95,1.25,wd);sash(6.82,3.6,2,1.25,.95,1.25,{...wd,cols:2});shut(5.3,3.6,2,.82,2.05,tex(4,'8a5d40',1.2));sash(8.6,0,2,1.2,1.1,1.1,{...wd,cols:2})
 {const p=place(6.2,1.8);p.cyl(0,0,0,.3,.05,wood,14,.22);p.cyl(0,.05,0,.06,.66,wood,10);p.cyl(0,.71,0,.64,.04,tex(4,'b07a4e',1.2),22);p.block(0,0,1.1,1.1);for(const [x,z,k] of [[6.2,2.68,2],[6.2,.92,0]])chair(x,z,k,wood,tex(8,'c9b48f',.5));p.cyl(0,.75,0,.13,.06,'5f86a8',14,.19);for(let i=0;i<5;i++)fruit(6.2+.085*cos(i*1.26),.84,1.8+.085*sin(i*1.26),.045,['d8563c','e6b64a','c9d05a'][i%3]);p.box(-.36,.752,.1,.3,.004,.22,'f0ebdc');ceiling(6.2,1.8,1.82,.24,.7)}
 const cab='f3eddf',granite=tex(6,'6f6a66',.8)
 counter(8.6,-.06,2,1.74,{m:cab,work:granite,sink:0,doors:4});counter(S-.06,-2.5,3,2.5,{m:cab,work:granite,doors:5});cabinet(S-.06,-2.5,3,2.4,{m:cab,t:1.5,h:.9,glass:true});counter(S-.06,-6.15,3,2.2,{m:cab,work:granite,doors:4});cabinet(S-.06,-6.15,3,2.2,{m:cab,t:1.5,h:.9,doors:4})
 {range(S-.06,-4.4,3,{w:1.2,m:'c2c6c6'});const p=place(S-.06,-4.4,3);p.box(0,1.75,.28,1.3,.22,.54,'c2c6c6');p.slant(0,1.3,1.97,.55,2.84,.3,'c2c6c6',.6);p.quad([[-.65,1.97,0],[-.65,1.97,.55],[-.3,2.84,.3],[-.3,2.84,0]],'c2c6c6');p.quad([[.65,1.97,.55],[.65,1.97,0],[.3,2.84,0],[.3,2.84,.3]],'c2c6c6');p.sheet(0,1.02,.012,1.2,.74,tex(5,'dfe5e6',.3));p.lamp(0,1.6,.55,.4,'fff0d8',2)
  const q=place(S-.06,-7.85,3);q.box(0,.05,.34,1.05,2.1,.64,'c7cacb');for(const s of [-1,1]){q.box(s*.265,.12,.67,.5,1.98,.03,'d3d6d6');q.cyl(s*.06,.7,.72,.014,.9,'8f9496',6)}q.box(0,2.15,.32,1.1,.5,.6,cab);q.block(0,.34,1.05,.68)}
 {// The island, under a rack of copper pans
  box(6,.09,-4.8,1.2,.8,2.7,cab);box(6,0,-4.8,1.1,.09,2.6,dark);box(6,.89,-4.8,1.36,.05,2.86,tex(4,'c08d5c',1.2));obstacle(6,-4.8,1.3,2.8);for(const s of [-1,1])for(let i=0;i<5;i++)box(6+s*.605,.16,-5.88+i*.54,.016,.64,.48,'e9e2d1');for(let i=0;i<2;i++)box(6-.28+i*.56,.16,-3.442,.5,.64,.016,'e9e2d1')
  cyl(5.85,.94,-5.5,.15,.07,'6d8a62',14,.22);for(let i=0;i<5;i++)fruit(5.85+.1*cos(i*1.26),1.04,-5.5+.1*sin(i*1.26),.05,i%2?'e0b23c':'9fb34a');box(6.2,.94,-4.3,.4,.03,.28,tex(4,'a9774a',.8));cyl(6.35,.94,-5.2,.07,.2,tex(8,'4d6b86',.5),10,.06);for(let i=0;i<5;i++)beam([6.35,1.1,-5.2],[6.35+.07*cos(i*1.3),1.38,-5.2+.07*sin(i*1.3)],.008,['c9c4b8','a9774a'][i%2],4)
  for(const s of [-1,1]){beam([6+s*.28,2.12,-5.8],[6+s*.28,2.12,-3.8],.014,iron,5);for(const z of [-5.7,-3.9])beam([6+s*.28,2.12,z],[6+s*.28,H,z],.008,iron,3)}for(const z of [-5.8,-4.8,-3.8])beam([5.72,2.12,z],[6.28,2.12,z],.014,iron,5)
  for(let i=0;i<6;i++){const x=6+(i%2?.28:-.28),z=-5.6+i*.33;beam([x,2.1,z],[x,1.92,z],.006,iron,3);beam([x-.05,1.84,z],[x+.05,1.84,z],.09+.02*(i%3),'c07a4c',12,.11+.02*(i%3))}
  for(const z of [-5.3,-4.1]){ceiling(6,z,1.86,.13,.55)}for(const z of [-5.5,-4.8,-4.1]){const p=place(4.98,z,1);for(const a of [-.14,.14])for(const d of [-.14,.14])p.box(a,0,d,.035,.62,.035,wood);p.cyl(0,.62,0,.19,.06,tex(8,'b5573f',.5),14);p.block(0,0,.36,.36)}}
 {// The desk by the door, where the phone is
  const p=place(4.2,-.06,2);p.box(0,.74,.28,.88,.04,.56,tex(4,'c08d5c',1.2));for(const s of [-1,1]){p.box(s*.3,.06,.27,.27,.68,.5,cab);for(let i=0;i<3;i++){p.box(s*.3,.1+i*.215,.525,.23,.19,.016,'e9e2d1');p.cyl(s*.3,.19+i*.215,.54,.013,.02,gold,7)}}p.block(0,.28,.88,.56)
  phone(4.14,-.32,.78,2);p.box(-.22,.78,.3,.15,.02,.21,'f3e9a8');p.rod([-.3,.805,.24],[-.18,.805,.38],.006,'3b5b8c',5);p.cyl(-.34,.78,.14,.035,.1,'8a5a3a',9);for(let i=0;i<4;i++)p.rod([-.34,.84,.14],[-.34+.02*cos(i*1.6),.97,.14+.02*sin(i*1.6)],.004,['c8432f','3b5b8c','d9a33c','3d3d3f'][i],3);p.box(.34,.78,.12,.18,.22,.16,'6b3b34')
  p.box(0,1.16,.02,.78,.62,.03,wood);p.sheet(0,1.19,.037,.72,.56,tex(6,'d9ae76',.6));for(const [a,t,w,h,m] of [[-.22,1.45,.17,.22,'f6f2e6'],[.02,1.48,.2,.15,'f3e9a8'],[.24,1.42,.15,.2,'cfe0e6'],[-.12,1.24,.2,.15,'f2d6cf'],[.16,1.22,.18,.13,'f6f2e6']])p.sheet(a,t,.042,w,h,m);light(3.9,-.28,.78,{m:'b5573f',r:.12,tall:.24,power:.45});chair(4.2,-1.02,0,wood,tex(8,'c9b48f',.5))}
 {const p=place(K+.06,-5.6,1);p.box(0,.06,.3,1.9,2.4,.56,cab);for(let i=0;i<4;i++)for(const [t,h] of [[.12,.78],[1.5,.9]])p.box(-.7+i*.467,t,.585,.43,h,.016,'e9e2d1');p.box(0,.92,.31,1.8,.56,.5,'4c4640');set(p,-.35,.94,.34,.62);for(let i=0;i<9;i++)p.box(.3+i*.06,.94,.4,.045,.2+.03*(i%3),.2,['6b3b34','2d4141','c9b07a','43485e'][i%4]);p.block(0,.3,1.9,.58);p.lamp(-.35,1.3,1.1,.3,'a9bcd8',2)}
 photo(K+.07,1.6,-8,.5,.62,2);photo(2.9,1.6,-2.63,.5,.62,1);ceiling(2.85,-1.4,2.4,.15,.45);lamp(8,2.3,-2.2,.55,'ffe7c4',4);lamp(8,2.3,-6.9,.55,'ffe7c4',4);lamp(4.6,2.3,-7.6,.45,'ffe7c4',3.6)

 // Family room: the television in its wall, a stone hearth, the bar, and tall French doors
 deck(Q,C,T,B,oak);along(Q,C,B,[[-10.32,-9.24]],[den,cream]);across(Q,4.5,C,[],den);across(8.5,T,C,[],den);along(T,C,B,[[-14.8,-12.6,2.3]],[green,den])
 walls.push([4.5,C,8.5,C,0]);obstacle(6.5,C,4,.16);box(6.5,2.52,C,4,H-2.52,.12,den);box(6.5,2.49,C,4.1,.1,.2,trim);for(const x of [4.5,8.5])box(x,0,C,.12,2.55,.2,trim)
 for(let i=0;i<4;i++){const p=place(5+i,C),m=trim;for(const s of [-1,1])p.box(s*.445,0,0,.09,2.5,.05,m);for(const [t,h] of [[0,.34],[2.4,.1]])p.box(0,t,0,.82,h,.045,m);p.box(0,.34,0,.02,2.06,.03,m);for(let j=1;j<5;j++)p.box(0,.34+j*.412,0,.8,.02,.03,m);p.cyl(i%2?-.42:.42,1,.05,.014,.16,gold,6)}
 {const cloth=tex(8,'e9dfc9',.7),p=place(6.5,C);for(const s of [-1,1])for(let i=0;i<6;i++)p.box(s*(2.02+i*.075),.03,.14+i%2*.04,.085,2.62,.05,cloth);p.rod([-2.6,2.66,.15],[2.6,2.66,.15],.02,wood,7)}
 for(const z of [-10.6,-12.2,-13.8,-15.4])box(6.1,H-.2,z,8.1,.16,.2,wood)
 hearth(3.1,C,0,{w:1.7,face:tex(4,'8a5a3a',1.3),slip:tex(6,'d8cdb6',.8),fire:true,breast:.12,wide:2.1});{const p=place(3.1,C);const at=(a,t,o=0)=>[3.1+a,t,C+.19+o],r=[-1.02,1.02,1.32,H-.05];masonry(at,r,[],slabs(r,.44),stone,joint)}
 painting(3.1,1.95,C+.25,.95,.66)
 {// Shelves on either side of the television
  const p=place(Q+.06,-13.7,1);p.box(0,0,.25,1.5,.8,.48,wood);p.box(0,1.94,.25,1.5,.5,.48,wood);p.box(0,.8,.1,1.5,1.14,.14,'3b2a20');set(p,0,.86,.36,1.16);for(const s of [-1,1]){p.box(s*.74,0,.25,.05,2.44,.5,wood);p.box(s*.37,.08,.498,.68,.64,.016,tex(4,'9a6845',1.3));p.box(s*.37,2,.498,.68,.38,.016,tex(4,'9a6845',1.3))}p.block(0,.25,1.5,.5);p.lamp(0,1.4,1.2,.45,'a9bcd8',2.8)
  for(const s of [-1,1])shelves(Q+.06,-13.7-s*1.3,1,1.06,{h:2.46,depth:.42,rows:6,m:wood})}
 const ivory=tex(8,'f1e8d6',.9),hide=tex(8,'7d4f35',.9)
 rug(4.25,-13.7,3.2,3.5,tex(11,'fff0dd',0),'7c3f33');sofa(6.02,-13.7,3,2.3,ivory,{seats:3});sofa(4.05,-11.15,2,1.75,ivory,{seats:2})
 table(4.15,-13.65,1,1.25,.72,.42,wood);{const p=place(4.15,-13.65,1);p.box(-.3,.42,0,.3,.05,.24,'3e5a63');p.box(-.29,.47,.01,.26,.035,.2,'a3552f');p.cyl(.28,.42,0,.07,.16,'c9b48f',10,.09);bush(4.15,.56,-13.93,.13,.32,5,1.2);p.box(.02,.42,.2,.05,.022,.17,'2a2a2d')}
 for(const z of [-12.25,-15.15]){table(5.72,z,0,.48,.48,.56,wood);light(5.72,z,.56,{m:'6f8a8a',r:.18,tall:.32,power:.65})}
 {const p=place(2.62,-15.95,1);p.box(0,.16,.1,.66,.26,.62,hide);p.box(0,.4,-.16,.66,.5,.16,hide);for(const s of [-1,1])p.box(s*.33,.1,.08,.12,.5,.68,hide);p.block(0,.08,.78,.74)}
 {// The bar. Its stools are the height of ordinary chairs.
  const p=place(9.05,B-.06,2);p.box(0,0,.2,2.1,.92,.38,wood);p.box(0,.92,.2,2.14,.04,.42,granite);p.sheet(0,1,.012,2.1,1.5,lit('8d9796',.72));for(const t of [1.28,1.66,2.04])p.box(0,t,.13,2.06,.022,.22,lit('c9d2d0',.7));for(const s of [-1,1])p.box(s*1.05,.96,.14,.05,1.6,.26,wood);p.box(0,2.5,.16,2.16,.08,.3,wood)
  const glassy=['7a4a22','3d5b34','a8763a','d9d2bd','5a2b25','8ea3a0'];for(const [j,t] of [1.302,1.682].entries())for(let i=0;i<17;i++){const x=10.01-i*.12,z=B-.19,h=.2+.06*((i*5+j)%3),c=glassy[(i*3+j)%6];beam([x,t,z],[x,t+h*.66,z],.034,lit(c,.75),6,.034,false);beam([x,t+h*.66,z],[x,t+h,z],.034,lit(c,.6),5,.011,false)}for(let i=0;i<14;i++)beam([9.98-i*.143,2.062,B-.19],[9.98-i*.143,2.162,B-.19],.02,lit('dfe6e4',.8),6,.034,false);p.lamp(0,2.35,.5,.6,'ffdba8',2.6);p.block(0,.2,2.1,.4)
  const q=place(9.05,-10.42,2);q.box(0,.1,.2,2.18,.68,.3,wood);q.box(0,.78,.22,2.28,.05,.56,granite);q.box(0,0,.2,2.1,.1,.24,dark);for(let i=0;i<4;i++)q.box(-.8+i*.533,.18,.355,.46,.52,.016,tex(4,'9a6845',1.3));q.block(0,.2,2.2,.44);obstacle(8.675,-11.28,.3,.42);for(const a of [-.75,0,.75]){const r=place(9.05-a,-11.28);for(const u of [-.16,.16])for(const d of [-.16,.16])r.box(u,0,d,.035,.44,.035,wood);r.cyl(0,.44,0,.22,.07,hide,14);for(let i=0;i<7;i++){const b=PI+.35+i*.41,c=b+.41;r.quad([[.21*cos(b),.52,.21*sin(b)],[.21*cos(c),.52,.21*sin(c)],[.23*cos(c),.84,.23*sin(c)],[.23*cos(b),.84,.23*sin(b)]],hide)}r.block(0,0,.42,.42)}
  q.cyl(.5,.83,.2,.035,.09,lit('cfd8d6',.8),9,.042);q.cyl(-.4,.83,.24,.08,.03,lit('a9b6b4',.8),12);for(const a of [-.6,.6])ceiling(9.05+a,-10.68,1.95,.11,.4)}
 {// The rear door, and framed photographs beside the steps down
  const p=place(9.5,C);p.box(0,0,.08,1.02,2.3,.05,trim);p.sheet(0,.14,.108,.72,2,lit('6f83ab',.95));p.box(0,.14,.112,.02,2,.014,trim);for(let i=1;i<5;i++)p.box(0,.14+i*.4,.112,.72,.02,.014,trim);p.cyl(.42,1,.13,.014,.15,gold,6);p.block(0,.1,1.02,.1)}
 for(const [z,y,w,h] of [[-11.95,1.85,.4,.5],[-11.95,1.25,.4,.42],[-15.35,1.9,.5,.4],[-15.35,1.4,.5,.42],[-16.05,1.65,.44,.56]])photo(T-.07,y,z,w,h,-2);photo(5.1,1.62,B-.07,.7,.86,-1);photo(3.3,1.62,B-.07,.8,.62,-1)
 ceiling(7.6,-13.2,2.3,.19,.6);ceiling(3.3,-12,2.3,.17,.4);lamp(6.6,2.2,-15.6,.5,'cfdcf0',4.5)

 // The trophy room, with its billiard table
 const felt=tex(8,'2f7a55',.6),rich=tex(4,'6f4128',1.3),dull=tex(3,[.95,.68,.48],1.5)
 deck(T,D,U,-11.5,dull);across(T,U,-11.5,[],green);along(U,D,-11.5,[],green,1);across(T,U,D,[[13.45,14.35]],[green,sand])
 {const p=place(12.15,-14);p.box(0,.62,0,2.3,.2,1.28,rich);p.box(0,.8,0,2.06,.02,1.04,felt);for(const s of [-1,1]){p.box(0,.78,s*.58,2.34,.07,.14,rich);p.box(s*1.1,.78,0,.14,.07,1.3,rich);p.box(0,.8,s*.495,2.04,.035,.05,felt);p.box(s*1.005,.8,0,.05,.035,1.04,felt);for(const d of [-1,1])p.cyl(s*.95,0,d*.46,.07,.62,rich,9,.1)}
  for(const s of [-1,0,1])for(const d of [-1,1])p.cyl(s*1.0,.822,d*(s?.49:.51),.05,.03,'17130f',9);const tri=['d9a33c','2f4f9c','c8432f','5d3a84','e07a34','2f7a4c','7a2b25','1b1b1d','e0c24a','3f66b0'];let n=0;for(let i=0;i<4;i++)for(let j=0;j<=i;j++)p.cyl(.35+i*.05,.821,(j-i/2)*.056,.02,.045,tri[n++],7,.02);p.cyl(-.6,.821,.06,.02,.045,'f4f0e2',7);p.rod([-1,.86,.3],[.3,.85,-.1],.009,tex(4,'d9b07a',.6),5);p.block(0,0,2.34,1.3)
  p.rod([-.8,1.98,0],[.8,1.98,0],.018,gold,6);for(const a of [-.6,.6])p.rod([a,1.98,0],[a,H,0],.01,gold,4);for(const a of [-.7,0,.7]){p.cyl(a,1.72,0,.21,.2,'2f5f48',14,.06);p.cyl(a,1.71,0,.19,.014,lit('fff1cf',1.35),14);p.glow(a,1.68,0,.4,'ffe0a4',.3);p.lamp(a,1.6,0,.55,'ffe3b4',3.2)}}
 {// Glass shelves of trophies, and two football helmets
  const p=place(12.5,-11.56,2);p.box(0,0,.2,4.1,.74,.38,rich);p.box(0,.74,.2,4.14,.04,.42,rich);for(let i=0;i<8;i++)p.box(-1.79+i*.511,.08,.398,.46,.58,.016,tex(4,'835034',1.3));p.sheet(0,.78,.012,4.1,1.56,lit('a79f86',.72));for(const t of [1.3,1.82])p.box(0,t,.16,4.06,.02,.28,lit('cfd8d2',.72));for(let i=0;i<5;i++)p.box(-2.03+i*1.015,.78,.17,.045,1.6,.32,rich);p.box(0,2.34,.18,4.16,.08,.38,rich);p.block(0,.2,4.1,.4)
  const z=-11.73,up=(x,t,h,r,R,m,n)=>beam([x,t,z],[x,t+h,z],r,m,n,R,false)
  const cup=(x,t,s,m)=>{box(x,t,z,.12*s,.05*s,.12*s,'2a211c');up(x,t+.05*s,.1*s,.034*s,.01*s,m,5);up(x,t+.15*s,.16*s,.025*s,.07*s,m,8);for(const u of [-1,1])face([[x+u*.055*s,t+.29*s,z],[x+u*.1*s,t+.27*s,z],[x+u*.095*s,t+.24*s,z],[x+u*.04*s,t+.19*s,z]],m)}
  const column=(x,t,s)=>{box(x,t,z,.15*s,.07*s,.12*s,rich);for(const u of [-.045,.045])up(x+u*s,t+.07*s,.17*s,.013*s,.013*s,'b8c4cc',5);box(x,t+.24*s,z,.14*s,.025*s,.1*s,gold);up(x,t+.265*s,.11*s,.02*s,.03*s,gold,5)}
  const ball=(x,t)=>{box(x,t,z,.1,.04,.1,rich);for(const u of [-1,1])beam([x,t+.11,z],[x+u*.14,t+.11,z],.078,'7c4426',7,.015,false)}
  for(let i=0;i<19;i++){const x=14.38-i*.209,s=.95+.3*((i*7)%4)/3;for(const [j,t] of [.78,1.322,1.842].entries()){const k=(i*3+j*5)%11;if(k===7)continue;if(k===4)ball(x,t);else if(k%4===0)column(x,t,s);else cup(x,t,s,(i+j)%3?gold:'c4c8c6')}}
  for(let i=0;i<4;i++)p.lamp(-1.5+i,2.2,.5,.3,'ffe2ae',2)}
 {// A large painting in quick, bright strokes on the south wall
  const p=place(U-.06,-14.25,3),m=['e0482f','f2b83c','3c78b8','2f8a5a','f4efe0','7a3f8c','e98436','54b3c4'];p.box(0,1.02,.03,2.1,1.36,.05,gold);p.sheet(0,1.08,.058,1.98,1.24,'e9dfca');for(let i=0;i<64;i++){const a=(random()-.5)*1.7,t=1.16+random()*1.02,l=.1+random()*.26,h=.03+random()*.07,s=(random()-.5)*.26,A=max(-.96,a-l/2),Z=min(.96,a+l/2),y=min(2.26,max(1.12,t));p.quad([[A,y-s*.4,.06+i*.0003],[Z,y+s*.4,.06+i*.0003],[Z,y+s*.4+h*.6,.06+i*.0003],[A,y-s*.4+h*.6,.06+i*.0003]],m[i%8])}}
 {const p=place(14.3,-12.55,3);p.box(0,.16,.1,.66,.26,.62,hide);p.box(0,.4,-.16,.66,.5,.16,hide);for(const s of [-1,1])p.box(s*.33,.1,.08,.12,.5,.68,hide);p.block(0,.08,.78,.74)}
 for(const [x,w] of [[10.75,.5],[11.55,.5],[12.4,.56]])photo(x,1.6,D+.07,w,w*1.2,1)

 // The back hall and the office that lead to the guest wing
 deck(12.7,E,U,D,carpet);along(12.7,E,D,[],sand);along(U,F,D,[],sand,1);across(G,U,E,[[13.4,14.3]],sand);deck(G,F,U,E,carpet);along(G,F,E,[],sand);across(G,U,F,[[12.1,13.3]],sand)
 for(const [z,w] of [[-17.3,.46],[-18.15,.46],[-19,.46]])photo(12.77,1.6,z,w,w*1.25,2);ceiling(13.8,-18.1,2.4,.15,.5);sash(G,-21.7,1,1.1,.9,1.2,wd)
 {table(11.35,-21.7,1,1.6,.78,.75,wood,false);obstacle(11.3,-21.7,.84,1.6);const p=place(G+.1,-21.7,1);for(const a of [-.55,.55]){p.box(a,.06,.5,.42,.66,.7,wood)}phone(11.35,-21.15,.75,1);p.box(-.2,.75,.5,.42,.012,.3,'f4efe0');p.box(.1,.75,.35,.3,.06,.24,'43485e');light(11.15,-22.3,.75,{m:'4d6b57',r:.16,tall:.3,power:.6})
  const q=place(12.3,-21.7,3);q.cyl(0,.03,0,.24,.04,iron,10);q.cyl(0,.07,0,.03,.36,steel,7);q.box(0,.42,0,.5,.09,.48,'3c3f44');q.box(0,.55,-.24,.46,.5,.07,'3c3f44');q.block(0,0,.5,.5)
  for(const z of [-22.55,-23.15]){const r=place(U-.06,z,3);r.box(0,0,.3,.46,1.32,.58,'b9b3a0');for(let i=0;i<4;i++){r.box(0,.06+i*.315,.595,.42,.28,.014,'c9c3b0');r.box(0,.2+i*.315,.606,.12,.02,.014,steel)}r.block(0,.3,.46,.6)}
  shelves(U-.06,-21.2,3,1.5,{h:2.2,depth:.3,rows:6,m:wood});const r=place(11.45,F+.06);r.box(0,0,.24,.9,.72,.44,wood);r.box(-.1,.72,.24,.46,.16,.36,'d3d0c6');r.box(-.1,.88,.18,.3,.1,.02,'f6f3ea');r.block(0,.24,.9,.46);photo(11.45,1.65,F+.07,.62,.48,1);photo(12.1,1.65,E-.07,.7,.52,-1);ceiling(12.9,-21.9,2.4,.17,.6)}

 // Guest room. The bed stands against the paneled wall that Kaelin heard the thumps behind.
 deck(G,Y,U,F,carpet);along(G,Y,F,[],sand);across(G,U,Y,[],sand);along(U,Y,F,[],pine,1)
 for(let i=1;i<23;i++)panel(U-.0615,.16,F-i*.196+.006,U-.0615,H-.14,F-i*.196-.006,'6b4427')
 {const z=-25.85,p=place(U-.06,z,3),quilt=tex(8,'5d7488',.95),w=1.52;p.box(0,0,.035,w+.1,1,.06,wood);p.box(0,.1,1.06,w,.24,1.98,wood);p.box(0,.32,1.06,w,.22,2,'f6f0e2');p.box(.02,.37,1.3,w+.06,.2,1.56,quilt);p.box(0,.56,.66,w+.04,.03,.24,linen);for(const s of [-1,1]){p.box(s*.38,.54,.3,.62,.13,.38,linen);p.box(s*.3,.66,.34,.46,.1,.32,quilt)}p.block(0,1.06,w+.08,2.1)
  // The air conditioner above its lamp, and the picture that moved
  p.box(-1.05,1.72,.1,.7,.44,.16,'d9d6c8');for(let i=0;i<8;i++)p.box(-1.09,1.77+i*.034,.184,.54,.012,.008,'9b998c');p.box(-.77,1.76,.184,.08,.34,.01,'b9b6a8');floorLamp(U-.34,z-1.1,{power:.5})
  drawers(U-.06,-24.45,3,.9,.66,{rows:3,m:wood});phone(14.62,-24.7,.66,3);p.box(1.65,.66,.25,.13,.09,.1,'2a2a2d');p.sheet(1.65,.68,.301,.1,.05,lit('d8533a',1))
  const a=.11,c=cos(a),s=sin(a),at=(u,v,d)=>[1.38+u*c-v*s,1.6+u*s+v*c,d];for(const [w,h,d,m] of [[.33,.25,.028,wood],[.3,.22,.033,gold],[.27,.19,.037,'f2ead8'],[.21,.14,.04,tex(14,'fff2e2',0)]])p.quad([at(-w,-h,d),at(w,-h,d),at(w,h,d),at(-w,h,d)],m);p.lamp(1.38,1.5,.9,.5,'ffdcae',2.6)}
 {// Closets and the bathroom door on the east wall, and shuttered doors to the pool
  const p=place(12.1,Y+.06),m=white;for(let i=0;i<4;i++){p.box(-.9+i*.6,.02,.02,.57,2.1,.04,m);for(let j=0;j<12;j++)p.slant(-.9+i*.6,.45,.14+j*.16,.062,.2+j*.16,.042,'e6dfcf')}p.box(0,2.12,.03,2.6,.1,.07,trim);for(const s of [-1,1])p.box(s*1.25,0,.03,.09,2.14,.07,trim);p.block(0,.04,2.5,.12)
  const q=place(G+.06,-26,1);for(const s of [-1,1]){q.box(s*.42,.02,.02,.8,2.1,.04,m);for(let j=0;j<12;j++)q.slant(s*.42,.64,.14+j*.16,.062,.2+j*.16,.042,'e6dfcf');q.box(s*.88,0,.03,.09,2.14,.07,trim);q.cyl(s*.08,1,.06,.022,.05,gold,7)}q.box(0,2.12,.03,1.86,.1,.07,trim);q.block(0,.04,1.8,.12)}
 shut(14.1,Y,0,.76);{const p=place(11.14,-27.3,1);p.box(0,0,.02,.8,.62,.46,wood);set(p,0,.62,.02,.62);p.block(0,.02,.8,.5)}ceiling(12.4,-25.6,2.42,.17,.5)

 // Upstairs: the hall, and the bedroom over the family room
 layer(0,1,H,2.4)
 const plush=tex(8,'ece4d5',.8),rose=tex(8,'efe3d2',1.7)
 deck(W,-7,5,A,plush);deck(K,B,5,-7,plush);deck(W,A,-.34,-1.5,null)
 along(W,-7,-1.5,[],cream);across(W,-.34,-1.5,[],cream);along(-.34,A,-1.5,[],cream);across(-.34,5,A,[],cream);across(W,K,-7,[],cream);along(K,B,-7,[],cream);along(5,B,A,[],cream,1);across(3.5,9.9,B,[[3.88,4.84]],[cream,rose])
 for(const [x,w] of [[-.9,.78],[2.2,.78]])shut(x,-7,0,w);shut(5,-7.4,3,.78);painting(W+.07,H+1.55,-6.1,.9,1.15,2);for(const x of [.5,1.3,2.9])photo(x,H+1.6,A-.07,.44,.56,-1);for(const x of [.6,1.2])photo(x,H+1.6,-6.93,.38,.48,1)
 {const p=place(3.6,A-.06,2);p.box(0,.76,.18,1,.04,.34,wood);for(const a of [-.44,.44])for(const d of [.06,.3])p.box(a,0,d,.045,.76,.045,wood);p.box(0,.2,.18,.94,.03,.3,wood);p.block(0,.18,1,.34);light(3.35,A-.24,.76,{m:'c4b48f',r:.16,tall:.34,power:.6});cyl(3.9,H+.8,A-.24,.06,.2,'8fa3a6',10,.08);bush(3.9,H+.98,A-.24,.15,.36,5,1.2)}
 ceiling(1.4,-6.15,H+2.08,.16,.55);ceiling(4.35,-7.9,H+2.08,.14,.4);lamp(-.95,H+1.7,-3.6,.5,'ffe2b8',4)

 deck(3.5,-16.8,9.9,B,plush);along(3.5,-16.8,B,[],rose);along(9.9,-16.8,B,[],rose,1);across(3.5,9.9,-16.8,[],rose)
 {// The bed, and the rug at its foot where the socks were
  const z=-11.6,p=place(9.84,z,3),spread=tex(7,'dcc7a2',.9),w=1.95;p.box(0,0,.06,w+.2,1.35,.1,wood);p.box(0,.1,1.1,w,.26,2.05,wood);p.box(0,.34,1.1,w,.24,2.06,linen);p.box(0,.39,1.34,w+.07,.22,1.62,spread);p.box(0,.6,.62,w+.05,.03,.26,linen);for(const s of [-1,1]){p.box(s*.48,.58,.32,.78,.15,.4,linen);p.box(s*.42,.7,.42,.5,.1,.38,spread)}p.block(0,1.1,w+.1,2.2)
  for(const s of [-1,1]){drawers(9.84,z-s*1.36,3,.62,.62,{rows:3,m:wood});light(9.58,z-s*1.36,.62,{m:'c4b48f',r:.18,tall:.36,power:.65})}photo(9.7,H+.79,z-1.14,.13,.17,-2);photo(9.72,H+.79,z-1.55,.12,.16,-2);phone(9.62,z+1.18,.62,3);painting(9.83,H+1.72,z,1.25,.62,-2)
  rug(6.75,z,1.5,2.3,tex(11,'f4e2cf',0),'6b4a3c')
  const q=place(6.95,z),sock='23222a';for(const [a,d,k] of [[-.09,.03,0],[.12,-.06,1]]){q.box(a,.018,d,.085,.022,.25,sock);q.box(a+(k?.05:-.05),.02,d+.13,.17,.026,.085,sock);q.box(a,.04,d-.1,.082,.014,.05,sock)}marker(7.25,z+.3,.02,3)}
 hearth(4.75,-16.8,0,{w:1.5,face:white,slip:tex(6,'c9bda6',.7),fire:true,breast:.14,wide:1.9});painting(4.75,H+1.78,-16.8+.27,.85,.6)
 {const p=place(7.7,-16.8);for(const s of [-1,1]){p.sheet(s*.42,.08,.075,.78,2,lit('6f83ab',.95));for(const u of [-1,1])p.box(s*.42+u*.4,0,.09,.06,2.14,.05,trim);for(const t of [.06,.72,1.38,2.04])p.box(s*.42,t,.09,.78,.04,.03,trim)}p.box(0,2.12,.09,1.86,.09,.06,trim);for(const s of [-1,1])for(let i=0;i<6;i++)p.box(s*(.86+i*.07),.03,.13+i%2*.035,.08,2.24,.05,tex(8,'e3d3b6',.7));p.rod([-1.4,2.27,.14],[1.4,2.27,.14],.018,gold,7);p.block(0,.12,2.6,.2);p.lamp(0,1.3,.6,.4,'90a6d4',4)}
 {const p=place(3.56,-13.1,1);p.box(0,0,.28,1.5,.7,.54,wood);p.box(0,.7,.28,1.54,.04,.58,wood);for(let i=0;i<4;i++)p.box(-.555+i*.37,.06,.558,.33,.58,.016,tex(4,'9a6845',1.3));set(p,0,.74,.3,.86);p.block(0,.28,1.5,.58);p.lamp(0,1.2,1.1,.3,'a9bcd8',2.4)}
 for(const [x,z,k] of [[5.9,-15.3,3],[3.98,-15.1,1]]){const p=place(x,z,k);p.box(0,.16,.1,.66,.26,.62,ivory);p.box(0,.4,-.16,.66,.52,.16,ivory);for(const s of [-1,1])p.box(s*.33,.1,.08,.12,.5,.68,ivory);p.block(0,.08,.78,.74)}
 shut(9.9,-14.7,3,.78);{const p=place(9.84,-15.95,3);p.box(0,.02,.03,.8,1.9,.05,gold);p.sheet(0,.08,.058,.68,1.78,lit('b5bdbb',.8))}for(const [z,w] of [[-10,.5],[-11.9,.5]])photo(3.57,H+1.6,z,w,w*1.2,2);photo(7.2,H+1.62,B-.07,.9,.64,-1);ceiling(6.5,-12.6,H+2.08,.19,.6)
}
