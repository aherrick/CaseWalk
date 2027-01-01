import {clamp} from './layout.mjs'
import {stride} from './mesh.mjs'
export function lens(a,p,aspect){
 const f=[Math.sin(a)*Math.cos(p),Math.sin(p),-Math.cos(a)*Math.cos(p)]
 const R=[Math.cos(a),0,Math.sin(a)]
 const U=[-Math.sin(p)*Math.sin(a),Math.cos(p),Math.sin(p)*Math.cos(a)]
 const V=clamp(.676/Math.pow(aspect,.345),.503,1.1)
 return {f,R,U,V,X:V*aspect}
}
// Where a world point lands on a w by h screen, and how far ahead it is.
export function project([x,y,z],eye,{a,p},w,h){
 const {f,U,R,X,V}=lens(a,p,w/h)
 const dot=v=>v[0]*(x-eye[0])+v[1]*(y-eye[1])+v[2]*(z-eye[2]),d=dot(f)
 return [(.5+.5*dot(R)/(X*d))*w,(.5-.5*dot(U)/(V*d))*h,d]
}
// Turn a view just far enough to bring a stop's subject out from behind its
// note: below a card that spans a phone, beside one that does not.
export function clearOf(card,point,eye,view,w,h){
 const {X,V}=lens(view.a,view.p,w/h)
 let {a,p}=view
 for(let i=0;i<5;i++){
  const [u,v,d]=project(point,eye,{a,p},w,h)
  if(d<.24)break
  if(card.width>w*.6)p+=Math.max(0,card.bottom+h*.1-v)/h*2*V
  else if(v<card.bottom+12)a-=Math.max(0,card.right+w*.15-u)/w*2*X
 }
 return {...view,a,p}
}
// Which layers to skip from a viewpoint. 0 is the main floor, 1 the lower level,
// 2 outdoors, 3 upstairs and 4 the exterior surfaces that pass through a room.
// A house with a clear window on the street is drawn whole.
export function hidden({g,d},[x,y,z],{pool,clear},outside,facing=0){
 if(g===4)return !outside
 if(clear)return false
 if(g===3)return y<.6||z>1.74
 if(g===2)return y<.05||!d&&(z<-2.5||z<-.23&&facing<-.89)
 if(g===1)return pool?z>-.44:y>.08&&(z>-1.799||z<-8.61||x<-1.32)
 return outside&&z>2.23||y<-.58&&(x<-.48||z<-5.7)
}
export function renderer(canvas,house,textures){
 const options={alpha:false,antialias:false,powerPreference:'low-power',depth:true,stencil:false,preserveDrawingBuffer:false}
 const gl=canvas.getContext('webgl2',options)||canvas.getContext('webgl',options)
 if(!gl)throw new Error('WebGL is unavailable in this browser.')
 let webgl2=!!gl.texStorage2D
 const vtx=`
 attribute vec3 position;
 attribute vec2 texel,atlas;
 attribute vec3 tint;
 attribute float surface;
 uniform vec3 eye,front,right,up;
 uniform vec2 proj,hinge,rotation;
 uniform float mode;
 varying vec3 shade;
 varying vec2 uv,lightUV,tile;
 varying vec3 world;
 varying float depth;
 void main(){
   vec3 pos=position/640., rgb=tint/120.;
   vec2 st=texel/1024., lm=atlas/32768.;
   float mat=surface/256.;
   vec3 t=pos-eye;
   if(mode==0.){
    gl_Position=vec4(pos.xy,.999999,1.);
    world=front+right*pos.x*proj.x+up*pos.y*proj.y;
    return;
   }
   if(rotation.x<.999999){
     vec2 p=pos.xz-hinge;
     t.xz=hinge- eye.xz + mat2(rotation.x,rotation.y,-rotation.y,rotation.x)*p;
   }
   if(mode==3.) t+=(right*st.x+up*st.y)*mat;
   world=t;
   vec3 p=vec3(dot(t,right),dot(t,up),dot(t,front));
   gl_Position=vec4(p.xy/proj,p.z*1.00125-.09006,p.z);
   depth=p.z;shade=rgb;uv=st;lightUV=lm;
   tile=vec2(mod(mat,4.),floor(mat*.25));
 }`
 const frag=`precision highp float;
 uniform sampler2D detail,illum,cutout;
 uniform float mode;
 varying vec3 shade;
 varying vec2 uv,lightUV,tile;
 varying vec3 world;
 varying float depth;
 void main(){
   if(mode==0.){
    vec3 d=normalize(world);
    float k=clamp(d.y,0.,1.);
    vec3 c=mix(vec3(.985,.762,.623),vec3(.435,.54,.715),smoothstep(-.035,.335,k));
    c=mix(c,vec3(.133,.238,.39),smoothstep(.27,.90,k));
    c+=vec3(.11,.065,.044)*pow(max(dot(d,vec3(-.75,.22,-.615)),0.),6.);
    ${house.daylight?'c=mix(vec3(.93,.856,.718),vec3(.293,.546,.765),smoothstep(.0,.68,k));':''}
    c+=.0035*sin(gl_FragCoord.x*.67+gl_FragCoord.y*1.69);
    gl_FragColor=vec4(c,1.);return;
   }
   if(mode==3.){
     float q=length(uv);
     float alpha=(.49*pow(max(0.,1.-q),3.)+.67*exp(-q*11.)+2.1*exp(-q*q*86.));
     gl_FragColor=vec4(shade*alpha,1.);return;
   }
   vec3 rgb=shade;
   if(mode==2.){
     vec4 fg=texture2D(cutout,(tile+clamp(uv,.002,.998))*.25);
     if(fg.a<.315)discard;
     rgb*=fg.rgb;
   }else{
     if(lightUV.x>0.)rgb*=texture2D(illum,lightUV).rgb*2.161;
     // Read inside the margin that art.cjs draws around each tile.
     vec2 coords=(tile+(1.+32.*fract(uv))/34.)*.25;
     rgb*=${webgl2?'textureGrad(detail,coords,dFdx(uv)*.25,dFdy(uv)*.25)':'texture2D(detail,coords,-.45)'}.rgb;
   }
   ${house.pool?`
   // Reflect the ceiling ribs and daylight from the glazing on rippled water.
   if(mode==1. && abs(tile.x-1.)<.25 && tile.y>2.75){
     vec2 q=uv;
     vec2 ripple=vec2(sin(15.*q.y+sin(q.x*9.))+sin(38.*q.x+q.y*12.),
                     cos(13.*q.x+q.y*4.)+cos(42.*q.y+sin(26.*q.x)));
     vec3 d=normalize(world);
     vec3 h=reflect(d,normalize(vec3(.021*ripple.x,1.,.024*ripple.y)));
     vec2 sky=q+3.08*h.xz/max(.055,h.y);
     float beams=smoothstep(.43,.49,abs(fract((sky.x+9.927)/1.807)-.5));
     float glint=smoothstep(.41,.49,abs(fract((sky.y+8.41)/5.104)-.5));
     float wave=sin(q.x*8.+ripple.x)+cos(q.y*13.+ripple.y);
     vec3 base=mix(vec3(.025,.339,.444),vec3(.171,.686,.73),.53+.21*wave);
     float distanceToWall=min(5.316-abs(q.x+2.751),2.56-abs(q.y+11.666));
     base*=.69+.31*smoothstep(.0,.54,distanceToWall);
     vec3 reflected=mix(vec3(.85,.81,.714),vec3(.62,.874,1.),smoothstep(13.,17.,-sky.y));
     reflected+=vec3(.7,.8,.88)*glint*beams;
     rgb=mix(base,reflected,.101+.78*pow(1.-abs(d.y),3.1))+.041*wave;
   }`:''}
   float haze=clamp((depth-7.)*.017,0.,.92);
   rgb=mix(rgb,vec3(.57,.61,.718),haze*haze);
   rgb=rgb*1.055-.012;
   rgb=rgb-max(rgb-.84,vec3(0.))*.32;
   gl_FragColor=vec4(rgb,1.);
 }`
 function compile(s,t){
  if(webgl2)s='#version 300 es\n'+(t===gl.VERTEX_SHADER?s.replaceAll('attribute ','in ').replaceAll('varying ','out '):'out highp vec4 result;\n'+s.replaceAll('varying ','in ').replaceAll('gl_FragColor','result').replaceAll('texture2D','texture'))
  let sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh)
  return sh
 }
 // Specialize the cutout and solid passes. Early depth rejection stays
 // available for the opaque surfaces even on tile-based mobile GPUs.
 const programs=[0,1,2,3].map(m=>{
  const specialize=src=>src.replace('uniform float mode;', 'const float mode='+m+'.0;')
  const pr=gl.createProgram(),vs=compile(specialize(vtx),gl.VERTEX_SHADER),fs=compile(specialize(frag),gl.FRAGMENT_SHADER)
  gl.attachShader(pr,vs);gl.attachShader(pr,fs)
  ;['position','texel','atlas','tint','surface'].forEach((k,i)=>gl.bindAttribLocation(pr,i,k))
  gl.linkProgram(pr)
  return pr
 })
 const params=programs.map(pr=>{
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('Could not prepare the 3D view. '+gl.getProgramInfoLog(pr))
  gl.useProgram(pr)
  const u=Object.fromEntries('eye front right up hinge proj rotation illum detail cutout'.split(' ').map(k=>[k,gl.getUniformLocation(pr,k)]))
  ;['detail','illum','cutout'].forEach((k,i)=>gl.uniform1i(u[k],i))
  return u
 })
 const {count,calls}=house
 const vbuffer=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,vbuffer);gl.bufferData(gl.ARRAY_BUFFER,house.data,gl.STATIC_DRAW)
 for(const [i,n,offset] of [[0,3,0],[1,2,6],[2,2,10],[3,3,16],[4,1,14]]){
  gl.enableVertexAttribArray(i)
  gl.vertexAttribPointer(i,n,i===3?gl.UNSIGNED_BYTE:gl.SHORT,false,stride,offset)
 }
 const uint=webgl2||gl.getExtension('OES_element_index_uint')
 const buf=gl.createBuffer()
 const indices=uint?new Uint32Array(count*6):new Uint16Array(count*6)
 for(let j=0;j<count;j++){let k=j*4;indices.set([k,k+1,k+2,k,k+2,k+3],j*6)}
 if(!uint&&count>16384)throw new Error('32-bit mesh indices are unavailable.')
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
 // The packaged site ships only these textures, with no material fetches during walks.
 for(let i=0;i<3;i++){
  let tex=gl.createTexture()
  gl.activeTexture(gl.TEXTURE0+i)
  gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,textures[i])
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i===1||(!webgl2&&i===0)?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR)
  if(i===2||i===0&&webgl2)gl.generateMipmap(gl.TEXTURE_2D)

 }
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 gl.blendFunc(gl.ONE,gl.ONE)
 const draw=(a,b)=>gl.drawElements(gl.TRIANGLES,b*6,uint?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,a*(uint?24:12))
 const doors=house.doors
 return function render(pos,a,p,outside){
  const {f,R,U,V,X}=lens(a,p,canvas.width/canvas.height)
  gl.viewport(0,0,canvas.width,canvas.height)
  gl.disable(gl.BLEND);gl.depthMask(true)
  gl.clear(gl.DEPTH_BUFFER_BIT)
  function activate(m){
   gl.useProgram(programs[m]);const un=params[m]
   gl.uniform3fv(un.eye,pos);gl.uniform3fv(un.front,f);gl.uniform3fv(un.right,R);gl.uniform3fv(un.up,U)
  gl.uniform2f(un.proj,X,V);return un
  }
  let un=activate(0)
  draw(0,1)
  // Drop hidden cells with four view-plane tests and coalesce adjacent draws.
  const planes=[-1,1].flatMap(k=>[f.map((v,j)=>v*X+R[j]*k),f.map((v,j)=>v*V+U[j]*k)])
  let mode=0,leaf=-1,first=-1,endAt=-1
  function flush(){if(first!==-1){draw(first,endAt-first);first=-1}}
  for(const call of calls){
   if(hidden(call,pos,house,outside,f[2]))continue
   const {m,d,start,end,lo,hi}=call
   if(!d&&m!==3&&planes.some(n=>n[0]*((n[0]>0?hi:lo)[0]-pos[0])+n[1]*((n[1]>0?hi:lo)[1]-pos[1])+n[2]*((n[2]>0?hi:lo)[2]-pos[2])<-.035))continue
   if(m!==mode||d!==leaf||endAt!==start)flush()
   if(m!==mode){
    mode=m;un=activate(mode)
    if(m===3){gl.enable(gl.BLEND);gl.depthMask(false)}
   }
   leaf=d
   if(first!==-1){endAt=end;continue}
   let q=doors[d-1]
   gl.uniform2f(un.hinge,q?.x||0,q?.z||0)
   gl.uniform2f(un.rotation,q?Math.cos(q.angle):1,q?Math.sin(q.angle):0)
   first=start;endAt=end
  }
  flush()
 }
}

