import * as THREE from 'three';import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {THREE};const PV=typeof location!='undefined'&&location.search.includes('v=1');export const W=PV?1080:1920,H=PV?1920:1080,V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
export const win=(t,a,b,f=1,g=f)=>ss(a,a+f,t)*(1-ss(b-g,b,t));
// 単調にならない滑らかなキー補間（Catmull-Rom、時間間隔つき）
export function track(K){return t=>{const n=K.length;if(t<=K[0][0])return K[0].slice(1);if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>=K[i+1][0])i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(n-1,i+2)],h=c[0]-b[0],u=(t-b[0])/h,u2=u*u,u3=u2*u;
 return b.slice(1).map((_,j)=>{j++;let m0=(c[j]-a[j])/(c[0]-a[0]||1),m1=(d[j]-b[j])/(d[0]-b[0]||1);const s=(c[j]-b[j])/h;const s0=i?(b[j]-a[j])/(b[0]-a[0]):0,s1=i+2<n?(d[j]-c[j])/(d[0]-c[0]):0;if(s0*s<=0)m0=0;else m0=Math.sign(s)*Math.min(Math.abs(m0),3*Math.min(Math.abs(s0),Math.abs(s)));if(s1*s<=0)m1=0;else m1=Math.sign(s)*Math.min(Math.abs(m1),3*Math.min(Math.abs(s1),Math.abs(s)));
 return (2*u3-3*u2+1)*b[j]+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*c[j]+(u3-u2)*h*m1})}}
export const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
export const R=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});R.setSize(W,H,false);R.autoClear=false;R.outputColorSpace=THREE.LinearSRGBColorSpace;THREE.ColorManagement.enabled=false;
// ノイズ模様（つなぎ目なし）
function noiseTex(n=256){const d=new Uint8Array(n*n*4);for(let c=0;c<4;c++){const L=[];for(const f of[8,16,32,64]){const g=new Float32Array(f*f).map((_,i)=>hash(i*3.17+f*91.7+c*777.7));L.push([f,g])}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,a=.5;for(const[f,g]of L){const fx=x/n*f,fy=y/n*f,x0=fx|0,y0=fy|0,u=fx-x0,w=fy-y0,su=u*u*(3-2*u),sw=w*w*(3-2*w),q=(i,j)=>g[(j%f)*f+(i%f)];v+=a*mix(mix(q(x0,y0),q(x0+1,y0),su),mix(q(x0,y0+1),q(x0+1,y0+1),su),sw);a*=.5}d[(y*n+x)*4+c]=cl(v/.9375)*255}}
 const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
export const NT=noiseTex();
export const G={uT:{value:0},uLamp:{value:V3()},uLDir:{value:V3(1,0,0)},uLOn:{value:0},uAmb:{value:V3()},uUp:{value:V3()},uDn:{value:V3()},uVis:{value:.02},uP1:{value:V3()},uC1:{value:V3()},uP2:{value:V3()},uC2:{value:V3()},uRay:{value:0},uCaus:{value:0},uSun:{value:V3(.35,.86,.36).normalize()},uAir:{value:0},uS0:{value:V3(.80,.36,.17)},uS1:{value:V3(.24,.31,.50)},uS2:{value:V3(.05,.12,.31)},uSD:{value:V3(-.55,.085,-.83).normalize()},uSC:{value:V3(.75,.34,.12)},uCl:{value:.7},uClC:{value:V3(.74,.40,.30)},uSunL:{value:V3()},uHz:{value:0},uSh:{value:null},uShM:{value:new THREE.Matrix4()},uShP:{value:0},uShK:{value:0},uNT:{value:NT}};
export const COMMON=`precision highp float;
uniform float uT,uLOn,uVis,uRay,uCaus,uAir;uniform vec3 uS0,uS1,uS2,uSD,uSC,uClC,uSunL;uniform float uCl,uHz,uShP,uShK;uniform sampler2D uSh;uniform mat4 uShM;uniform vec3 uLamp,uLDir,uAmb,uUp,uDn,uP1,uC1,uP2,uC2,uSun;uniform sampler2D uNT;
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(uS0,uS1,smoothstep(0.,.24,h));c=mix(c,uS2,smoothstep(.2,.9,h));
 float s=max(dot(d,uSD),0.);c+=uSC*pow(s,14.)*.6+uSC*8.*smoothstep(.9990,.9995,s)+uSC*1.5*pow(s,260.);
 if(uCl>.01){vec2 q=d.xz/(h+.09);float n=texture2D(uNT,q*.028+vec2(uT*.0006,0.)).r*.6+texture2D(uNT,q*.09).g*.4;c=mix(c,uClC*(.55+pow(s,3.)),smoothstep(.5,.72,n)*uCl*smoothstep(.01,.12,h));}return c;}
float shade(vec3 P,vec3 N){if(uShK<.01)return 1.;vec4 q=uShM*vec4(P+N*.03,1.);vec3 s=q.xyz/q.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;float r=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)r+=step(s.z-.0016,texture2D(uSh,s.xy+vec2(float(i),float(j))*.0011).r);r/=9.;vec2 e=smoothstep(vec2(0.),vec2(.06),s.xy)*smoothstep(vec2(0.),vec2(.06),1.-s.xy);return mix(1.,r,uShK*e.x*e.y);}
vec3 water(vec3 d){float y=d.y;vec3 c=mix(uDn,uUp,pow(smoothstep(-.9,1.,y),2.2));
 if(uRay>.003){vec3 s=normalize(uSun);float a=max(dot(d,s),0.);c+=uUp*pow(a,5.)*1.3*uRay;vec3 e=d-s*dot(d,s);float an=atan(e.z,e.x);float r=texture2D(uNT,vec2(an*.95,uT*.011)).r*texture2D(uNT,vec2(an*2.3+.3,-uT*.017)).g;c+=uUp*smoothstep(.2,.52,r)*smoothstep(-.35,.95,y)*1.5*uRay;}
 return c;}
vec3 fogc(vec3 d){return uAir>.5?sky(d):water(d);}
vec3 absorb(float d){return exp(-d*vec3(.025,.0105,.006));}
`;
const VS=`
attribute vec3 color;attribute vec4 aM;
#ifdef INST
attribute float aPh;
#endif
uniform vec4 uSwim;uniform vec4 uArm;uniform float uOpen;
varying vec3 vP,vN,vC,vO;varying vec4 vM;
void main(){vec3 p=position,n=normal;float ph=0.;
#ifdef INST
ph=aPh;
#endif
 // 体のうねり aM: x=光る y=つや z=うねりの重み w=種類別
 float a=uSwim.x*aM.z*sin(p.x*uSwim.y+uT*uSwim.z+ph+uSwim.w);
#ifdef VERT
 p.y+=a;
#else
 p.z+=a;
#endif
#ifdef ARMS
 float s=aM.w;p.y+=uArm.x*s*s*sin(s*uArm.y-uT*uArm.z+aM.z*6.28);p.z+=uArm.x*s*s*cos(s*uArm.y*.8-uT*uArm.z*.83+aM.z*9.);
#endif
#ifdef JAW
 float j=aM.w*uOpen;float cs=cos(j),sn=sin(j);vec2 q=p.xy-vec2(JAWX,JAWY);if(aM.w!=0.){p.xy=vec2(JAWX,JAWY)+vec2(cs*q.x+sn*q.y,-sn*q.x+cs*q.y);n.xy=vec2(cs*n.x+sn*n.y,-sn*n.x+cs*n.y);}
#endif
#ifdef BELL
 float b=sin(uT*uArm.z+ph)*.5+.5;float k=1.-aM.w*.28*b;p.xz*=k;p.y+=aM.w*.16*b;p.x+=max(-p.y,0.)*.09*sin(p.y*1.4+uT*1.3+ph);p.z+=max(-p.y,0.)*.09*cos(p.y*1.1+uT*1.1+ph);
#endif
 vO=position;vec4 w=vec4(p,1.);
#ifdef INST
 w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
#endif
 w=modelMatrix*w;vP=w.xyz;vN=mat3(modelMatrix)*n;vC=color;vM=aM;
 gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`
uniform float uAlpha,uGlow,uBump,uBS,uTr,uSelf;uniform vec3 uTint;varying vec3 vP,vN,vC,vO;varying vec4 vM;
#ifndef PAT
#define PAT(c,o,m)
#endif
void main(){if(uShP>.5){gl_FragColor=vec4(1.);return;}vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=cameraPosition-vP;float D=length(E);vec3 V=E/D;vec3 c=vC*uTint;vec4 m=vM;
#ifdef BUMP
 vec4 b1=texture2D(uNT,BUV(vO)*uBS),b2=texture2D(uNT,BUV(vO)*uBS*4.3);vec3 g=(b1.rgb-.5)+(b2.gbr-.5)*.6;N=normalize(N+(g-N*dot(g,N))*uBump);c*=.72+.56*(b1.a*.6+b2.a*.4);
#endif
 PAT(c,vO,m);
 float up=N.y*.5+.5;vec3 li=uAmb*(.22+.78*up*up);
 if(uCaus>.003&&N.y>0.){vec2 q=vP.xz*.085+vP.y*.05;float k=texture2D(uNT,q+uT*.02).r-texture2D(uNT,q*1.13-uT*.017).g;li+=uAmb*N.y*uCaus*3.2*pow(1.-min(abs(k)*4.,1.),4.);}
 vec3 sp=vec3(0.);
 if(uAir>.5&&uSunL.g>.001){float nl=max(dot(N,uSD),0.);float sh=nl>0.?shade(vP,N):0.;li+=uSunL*nl*sh;sp+=uSunL*pow(max(dot(N,normalize(uSD+V)),0.),36.)*m.y*sh*.5;li+=uSunL*.10*max(-N.y,0.);}
 if(uLOn>.002){vec3 L=uLamp-vP;float d=length(L);L/=d;float cd=dot(-L,uLDir);float s=smoothstep(.80,.955,cd)*1.+.05;vec3 k=vec3(1.,.95,.84)*uLOn*s*30./(7.+d*d*.085)*absorb(d*1.3);li+=k*max(dot(N,L)*.82+.18,0.);sp+=k*pow(max(dot(N,normalize(L+V)),0.),42.)*m.y;}
 {vec3 L=uP1-vP;float d=length(L);L/=d;vec3 k=uC1/(1.+d*d*.35);li+=k*max(dot(N,L)*.75+.25,0.);sp+=k*pow(max(dot(N,normalize(L+V)),0.),30.)*m.y;}
 {vec3 L=uP2-vP;float d=length(L);L/=d;vec3 k=uC2/(1.+d*d*.1);li+=k*max(dot(N,L)*.75+.25,0.);sp+=k*pow(max(dot(N,normalize(L+V)),0.),30.)*m.y;}
 float r=pow(1.-max(dot(N,V),0.),3.);
 vec3 o=c*li+c*uSelf+sp+uAmb*r*.35*(.4+N.y*.6)+c*uTr*li*r*1.5;
 o+=c*m.x*uGlow;
 float al=uAlpha;
#ifdef GLASSY
 al=clamp(uAlpha+r*.8,0.,1.);o+=c*uGlow*(.12+r*1.1);
#endif
 vec3 fd=-V;
 if(uAir<.5){o*=absorb(D);float f=1.-exp(-pow(D*uVis,1.35));o=mix(o,water(fd),f);
#ifdef GLASSY
 al*=1.-f;
#endif
 }
 else if(uHz>0.){float f=1.-exp(-pow(D*uHz,1.4));o=mix(o,sky(normalize(vec3(fd.x,max(fd.y,.02),fd.z))),f);}
 gl_FragColor=vec4(o,al);}`;
export function sea(o={}){const d={...(o.def||{})};if(o.bump){d.BUMP='';d['BUV(o)']=o.buv||'(o.xy+o.zz*vec2(.7,.31))'}if(o.pat)d['PAT(c,o,m)']=o.pat;if(o.glassy)d.GLASSY='';
 return new THREE.ShaderMaterial({defines:d,uniforms:{...G,uSwim:{value:new THREE.Vector4(...(o.swim||[0,0,0,0]))},uArm:{value:new THREE.Vector4(...(o.arm||[0,0,0,0]))},uOpen:{value:0},uAlpha:{value:o.alpha??1},uGlow:{value:o.glow??1},uBump:{value:o.bump||0},uBS:{value:o.bs||.2},uTr:{value:o.tr||0},uSelf:{value:o.self||0},uTint:{value:V3(1,1,1)}},vertexShader:COMMON+VS,fragmentShader:COMMON+FS,side:o.side??THREE.FrontSide,transparent:!!(o.glassy||o.alpha!=null),depthWrite:!(o.glassy||o.alpha!=null),blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending})}
// ---- 形づくり ----
const C=c=>Array.isArray(c)?c:[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255].map(v=>Math.pow(v,2.2));export const col=C;
export function deco(g,f){// f(p,n)->[color,[glow,gloss,swim,extra]]
 if(!g.attributes.normal)g.computeVertexNormals();for(const k of Object.keys(g.attributes))if(k!='position'&&k!='normal')g.deleteAttribute(k);const P=g.attributes.position,N=g.attributes.normal,n=P.count,a=new Float32Array(n*3),b=new Float32Array(n*4),p=V3(),q=V3();for(let i=0;i<n;i++){p.fromBufferAttribute(P,i);q.fromBufferAttribute(N,i);const r=typeof f=='function'?f(p,q,i):f,c=C(r[0]);a.set(c,i*3);b.set(r[1]||[0,0,0,0],i*4)}g.setAttribute('color',new THREE.BufferAttribute(a,3));g.setAttribute('aM',new THREE.BufferAttribute(b,4));return g}
export function grid(nu,nv,f,closeV=false){const P=[],I=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)P.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();if(closeV){const N=g.attributes.normal;for(let i=0;i<=nu;i++){const a=i*(nv+1),b=a+nv,v=V3(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}}return g}
// 胴体: r(u)->[x,y中心,上半径,下半径,横半径,角ばり]
export const body=(nu,nv,r)=>grid(nu,nv,(u,v)=>{const[x,cy,ru,rd,rz,e=1]=r(u),a=v*Math.PI*2,s=Math.sin(a),c=Math.cos(a),f=q=>Math.sign(q)*Math.pow(Math.abs(q),e);return[x,cy+(s>0?ru:rd)*f(s),rz*f(c)]},true);
export function tube(pts,rad,nv=8,nu=pts.length*4){const cv=new THREE.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V3(...p)));const F=cv.computeFrenetFrames(nu);return grid(nu,nv,(u,v)=>{const i=Math.round(u*nu),p=cv.getPoint(u),r=typeof rad=='function'?rad(u):rad,a=v*Math.PI*2;const x=F.normals[i],y=F.binormals[i];return[p.x+(x.x*Math.cos(a)+y.x*Math.sin(a))*r,p.y+(x.y*Math.cos(a)+y.y*Math.sin(a))*r,p.z+(x.z*Math.cos(a)+y.z*Math.sin(a))*r]},true)}
// ひれ: 根元の線と先の線の間に張る薄い膜
export function fin(root,tip,nu=10,nv=5,th=.02,rd=.4){const a=new THREE.CatmullRomCurve3(root.map(p=>V3(...p))),b=new THREE.CatmullRomCurve3(tip.map(p=>V3(...p)));const f=s=>grid(nu,nv,(u,v)=>{const p=a.getPoint(u),q=b.getPoint(u),t=th*(1-v)*Math.sin(Math.PI*cl(u*.9+.05));return(k=>[mix(p.x,q.x,k),mix(p.y,q.y,k)+s[1]*t,mix(p.z,q.z,k)+s[0]*t])(v*(1-rd*Math.pow(Math.abs(2*u-1),6)))});return f([0,0])}
export const xf=(g,o={})=>{const m=new THREE.Matrix4().compose(V3(...(o.p||[0,0,0])),new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r||[0,0,0]))),Array.isArray(o.s)?V3(...o.s):V3(1,1,1).multiplyScalar(o.s||1));g.applyMatrix4(m);return g};
export const ball=(r=1,a=20,b=14)=>new THREE.SphereGeometry(r,a,b),cyl=(a,b,h,n=20,open=false)=>new THREE.CylinderGeometry(a,b,h,n,1,open),tor=(r,t,a=8,b=32,arc=Math.PI*2)=>new THREE.TorusGeometry(r,t,a,b,arc),box=(x,y,z)=>new THREE.BoxGeometry(x,y,z);
export const merge=L=>mergeGeometries(L.map(g=>{if(!g.index){const n=g.attributes.position.count;g.setIndex([...Array(n).keys()])}if(!g.attributes.color)deco(g,[0x888888]);return g}));
export const mesh=(g,m)=>{const q=new THREE.Mesh(g,m);q.frustumCulled=false;return q};
export function inst(g,m,n,phase){const q=new THREE.InstancedMesh(g,m,n);g.setAttribute('aPh',new THREE.InstancedBufferAttribute(new Float32Array(n).map((_,i)=>phase?phase(i):hash(i)*6.28),1));q.frustumCulled=false;return q}
// ---- 仕上げ（にじみ・周辺減光・粒子） ----
const HF=THREE.HalfFloatType,rt=(w,h,s=0)=>new THREE.WebGLRenderTarget(w,h,{type:HF,samples:s,depthBuffer:s>=0&&w==W});
const main=rt(W,H,4),q1=rt(W/4,H/4),q2=rt(W/4,H/4),e1=rt(W/16,H/16|0),e2=rt(W/16,H/16|0);
const fsq=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fsS=new THREE.Scene(),fsC=new THREE.Camera();fsS.add(fsq);fsq.frustumCulled=false;const VQ='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pm=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:VQ,fragmentShader:'precision highp float;varying vec2 v;'+f,depthTest:false,depthWrite:false});
const mBr=pm({a:{value:null},px:{value:new THREE.Vector2(1/W,1/H)}},`uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,v+px).rgb+texture2D(a,v-px).rgb+texture2D(a,v+px*vec2(1,-1)).rgb+texture2D(a,v+px*vec2(-1,1)).rgb;c*=.25;c=min(c,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.55,1.5,l),1.);}`);
const mBl=pm({a:{value:null},d:{value:new THREE.Vector2()}},`uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,v).rgb*.227;c+=(texture2D(a,v+d*1.385).rgb+texture2D(a,v-d*1.385).rgb)*.316;c+=(texture2D(a,v+d*3.231).rgb+texture2D(a,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
const mCp=pm({a:{value:null}},`uniform sampler2D a;void main(){gl_FragColor=vec4(texture2D(a,v).rgb,1.);}`);
export const POST={ex:{value:1},vg:{value:1},fade:{value:1},ab:{value:1},gr:{value:1}};
const mF=pm({a:{value:null},b:{value:null},c:{value:null},uT:G.uT,uNT:G.uNT,...POST},`uniform sampler2D a,b,c,uNT;uniform float uT,ex,vg,fade,ab,gr;
void main(){vec2 q=v-.5;float r=dot(q,q);vec2 o=q*r*.010*ab;vec3 k=vec3(texture2D(a,v+o).r,texture2D(a,v).g,texture2D(a,v-o).b);k+=texture2D(b,v).rgb*.55+texture2D(c,v).rgb*.6;k*=ex;k*=1.-r*1.15*vg;
k=(k*(2.51*k+.03))/(k*(2.43*k+.59)+.14);k=pow(clamp(k,0.,1.),vec3(1./2.2));vec2 gp=floor(gl_FragCoord.xy)+floor(vec2(fract(uT*7.13),fract(uT*3.77))*311.);vec3 g3=fract(vec3(gp.xyx)*.1031);g3+=dot(g3,g3.yzx+33.33);float g=fract((g3.x+g3.y)*g3.z)-.5;k+=g*.021*gr;gl_FragColor=vec4(k*fade,1.);}`);
const pass=(m,to)=>{fsq.material=m;R.setRenderTarget(to);R.render(fsS,fsC)};
const shRT=new THREE.WebGLRenderTarget(1536,1536,{type:THREE.UnsignedByteType});shRT.depthTexture=new THREE.DepthTexture(1536,1536);shRT.depthTexture.type=THREE.UnsignedIntType;const sCam=new THREE.OrthographicCamera(-1,1,1,-1,.1,200);
// 影を焼く。c=中心, r=範囲の半径。水中では使わない
export function shadow(scene,c,r=14){G.uSh.value=null;sCam.left=sCam.bottom=-r;sCam.right=sCam.top=r;sCam.position.copy(G.uSD.value).multiplyScalar(80).add(c);sCam.lookAt(c);sCam.updateProjectionMatrix();sCam.updateMatrixWorld();G.uShM.value.multiplyMatrices(sCam.projectionMatrix,sCam.matrixWorldInverse);G.uShP.value=1;G.uShK.value=0;const T=[];scene.traverse(o=>{if(o.visible&&o.material&&(o.material.transparent||o.material.userData.noShadow)){T.push(o);o.visible=false}});R.setRenderTarget(shRT);R.clear();R.render(scene,sCam);T.forEach(o=>o.visible=true);G.uShP.value=0;G.uShK.value=1;G.uSh.value=shRT.depthTexture}
export function shoot(scene,cam){R.setRenderTarget(main);R.clear();R.render(scene,cam);mBr.uniforms.a.value=main.texture;pass(mBr,q1);for(const s of[1,1.8]){mBl.uniforms.a.value=q1.texture;mBl.uniforms.d.value.set(s*4/W,0);pass(mBl,q2);mBl.uniforms.a.value=q2.texture;mBl.uniforms.d.value.set(0,s*4/H);pass(mBl,q1)}
 mCp.uniforms.a.value=q1.texture;pass(mCp,e1);for(const s of[1,2]){mBl.uniforms.a.value=e1.texture;mBl.uniforms.d.value.set(s*16/W,0);pass(mBl,e2);mBl.uniforms.a.value=e2.texture;mBl.uniforms.d.value.set(0,s*16/H);pass(mBl,e1)}
 mF.uniforms.a.value=main.texture;mF.uniforms.b.value=q1.texture;mF.uniforms.c.value=e1.texture;pass(mF,null)}
