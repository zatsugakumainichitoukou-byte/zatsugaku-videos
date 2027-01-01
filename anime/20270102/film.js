// 1/2 映画版「初詣の雑学クイズ10問」 1月2日の朝、太郎とじいちゃんの初詣 → 最後は汽車の時代へ
import * as K from 'film/props.js';import {person} from 'film/taro.js';import {hash,ss,mix,win,cl,V3} from 'film/core.js';import {tx} from 'film/hudkit.js';import JP from './jp.json';
const PI=Math.PI,{THREE}=K;
const face=(dx,dz)=>Math.atan2(-dz,dx);
const D=(g,c,m=[0,.25,0,0],q)=>K.deco(K.xf(g,q||{}),[c,m]);const M=(L,o)=>K.mesh(K.merge(L),K.mat(o));
const SANS='"Noto Sans CJK JP"',SERIF='"Noto Serif CJK JP"';
function T2(x,s,X,Y,sz,o={}){x.save();x.font=`${o.w||700} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'center';x.textBaseline='middle';x.globalAlpha*=o.a??1;if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'#fff';x.strokeText(s,X,Y)}x.fillStyle=o.c||'#222';x.fillText(s,X,Y);x.restore()}
function paper(x,w,h,c='#fbf4e2',e='#7a4a2a'){x.fillStyle=c;x.beginPath();x.roundRect(.04,.04,w-.08,h-.08,.12);x.fill();x.lineWidth=.06;x.strokeStyle=e;x.stroke()}
function live(w,h,draw,o){const b=K.board(w,h,draw,o);let last='';b.userData.set=(...a)=>{const k=JSON.stringify(a.map(v=>typeof v=='number'?Math.round(v*60)/60:v));if(k!=last){last=k;b.userData.redraw(...a)}};return b}
function mixc(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(u)).toString(16).padStart(2,'0')).join('')}
function roofG(w,d,h){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(0,h);s.lineTo(d/2,0);s.lineTo(-d/2,0);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.deleteAttribute('uv');g.translate(0,0,-w/2);g.rotateY(PI/2);return g}
// ---- 小物 ----
// 拝殿（正面が+z）
function hall(w=12,d=8,h=4,o={}){const g=new THREE.Group();g.add(M([D(K.box(w,h,d),o.wall||0xeadfc4,[0,.05,0,0],{p:[0,h/2+.6,0]}),D(K.box(w+1,.6,d+1),0x8a8478,[0,.1,0,0],{p:[0,.3,0]})],{pat:K.PAT.plaster}));const W=[];for(let i=0;i<7;i++)W.push(D(K.box(.3,h,.3),o.post||0xb8402a,[0,.3,0,0],{p:[-w/2+i*w/6,h/2+.6,d/2+.05]}));for(let i=0;i<6;i++)W.push(D(K.box(w/6-.4,h*.6,.06),0xd8c8a0,[.15,.1,0,0],{p:[-w/2+w/12+i*w/6,h*.4+.6,d/2+.06]}));W.push(D(K.box(w+.6,.3,.5),o.post||0xb8402a,[0,.3,0,0],{p:[0,h+.5,d/2+.1]}));g.add(M(W,{pat:K.PAT.wood}));g.add(M([D(roofG(w+3,d+4,3.2),o.roof||0x3a4a42,[0,.3,0,0],{p:[0,h+.6,0]})]));return g}
function saisen(){return M([D(K.box(2.6,1.0,1.1),0x6a4222,[0,.3,0,0],{p:[0,.5,0]}),...[...Array(9)].map((_,i)=>D(K.box(2.4,.05,.08),0x2a1a10,[0,.2,0,0],{p:[0,1.02,-.4+i*.1]}))],{pat:K.PAT.wood})}
function suzu(h=4){const g=new THREE.Group();const r=[];for(let i=0;i<3;i++)r.push(K.deco(K.tube([[i*.08-.08,h,0],[i*.08-.08,h*.5,.02],[i*.06-.06,.9,0]],.05,6,20),[[0xd23a2a,0xf4f0e6,0x2a6a3a][i],[0,.2,0,0]]));r.push(D(K.ball(.32,18,12),0xd8b040,[.1,1.5,0,0],{p:[0,h+.15,0]}));g.add(M(r));return g}
function stall(c=0xd23a2a){const g=new THREE.Group();g.add(M([D(K.box(2.4,1,1.2),0x8a6a44,[0,.2,0,0],{p:[0,.5,0]}),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>D(K.cyl(.05,.05,2.4,6),0x6a4a2e,[0,.2,0,0],{p:[a*1.15,1.2,b*.55]}))],{pat:K.PAT.wood}));const s=[];for(let i=0;i<6;i++)s.push(D(K.box(.4,.06,1.4),i%2?c:0xf6f0e2,[.05,.1,0,0],{p:[-1.0+i*.4,2.45,0],r:[.0,0,0]}));g.add(M(s,{pat:K.PAT.cloth}));const f=[];for(let i=0;i<6;i++)f.push(D(K.ball(.16,10,8),[0xf2b632,0xe8583a,0xfdfbf3,0x8ad06a][i%4],[.1,.5,0,0],{p:[-.9+i*.36,1.12,.1]}));g.add(M(f));return g}
function omikujiBox(){const g=new THREE.Group();g.add(M([D(K.cyl(.42,.42,1.5,6),0xf2ece0,[0,.3,0,0],{p:[0,.75,0]}),D(K.cyl(.44,.44,.12,6),0xb8402a,[0,.3,0,0],{p:[0,.1,0]}),D(K.cyl(.44,.44,.12,6),0xb8402a,[0,.3,0,0],{p:[0,1.44,0]}),D(K.box(.5,.5,.04),0xb8402a,[0,.2,0,0],{p:[0,.85,.37]})],{pat:K.PAT.wood}));const st=M([D(K.box(.06,.9,.06),0xe8d8a8,[.05,.2,0,0],{p:[0,.45,0]}),D(K.box(.07,.12,.07),0xb8402a,[0,.2,0,0],{p:[0,.86,0]})]);g.add(st);g.userData.st=st;return g}
function loco(){const g=new THREE.Group(),B=0x1f2226;g.add(M([D(K.cyl(.7,.7,4.2,24),B,[0,.9,0,0],{p:[.6,1.7,0],r:[0,0,PI/2]}),D(K.box(1.8,2.6,1.9),B,[0,.8,0,0],{p:[-2.2,2.0,0]}),D(K.box(2.2,.2,2.3),0x3a3e44,[0,.6,0,0],{p:[-2.2,3.35,0]}),D(K.cyl(.22,.3,1.1,16),B,[0,.8,0,0],{p:[2.2,2.9,0]}),D(K.cyl(.34,.2,.35,16),B,[0,.8,0,0],{p:[2.2,3.55,0]}),D(K.ball(.32,14,10),B,[0,.9,0,0],{p:[.8,2.5,0]}),D(K.box(6.6,.35,1.7),0x2a1e1a,[0,.5,0,0],{p:[-.3,.85,0]}),D(K.cyl(.25,.25,.1,16),0xffe9a8,[1.2,.2,0,0],{p:[2.75,1.9,0],r:[0,0,PI/2]}),D(K.box(.6,.5,.06),0xffd890,[.6,.2,0,0],{p:[-2.2,2.5,.96]}),D(K.box(.6,.5,.06),0xffd890,[.6,.2,0,0],{p:[-2.2,2.5,-.96]}),D(K.box(.5,.6,2.0),0xb8402a,[0,.6,0,0],{p:[3.05,.75,0]})]));const wh=[];for(const x of[-2.4,-1,.4,1.8])for(const z of[.88,-.88])wh.push(D(K.cyl(.55,.55,.14,20),0x3a3a3e,[0,.9,0,0],{p:[x,.6,z],r:[PI/2,0,0]}));const w=M(wh);g.add(w);g.userData.w=w;return g}
function coach(c=0x6a3a22){const g=new THREE.Group(),L=[D(K.rbox(6,2.2,2.1,.15),c,[0,.5,0,0],{p:[0,.9,0]}),D(K.box(6.3,.18,2.3),0x2a2a2a,[0,.4,0,0],{p:[0,3.15,0]})];for(let i=0;i<6;i++)for(const s of[1,-1])L.push(D(K.box(.6,.6,.05),0xffe6a0,[.5,.2,0,0],{p:[-2.3+i*.92,2.2,s*1.06]}));g.add(M(L,{pat:K.PAT.wood}));const wh=[];for(const x of[-2,2])for(const z of[.88,-.88])wh.push(D(K.cyl(.45,.45,.14,18),0x3a3a3e,[0,.9,0,0],{p:[x,.5,z],r:[PI/2,0,0]}));g.add(M(wh));return g}
function track(len=160){const L=[];for(const z of[.88,-.88])L.push(D(K.box(len,.14,.12),0x8a8a90,[0,1.2,0,0],{p:[0,.32,z]}));for(let i=0;i<len/1.2;i++)L.push(D(K.box(.34,.12,2.6),0x5a4030,[0,.1,0,0],{p:[-len/2+i*1.2,.2,0]}));L.push(D(K.box(len,.2,3.4),0x8a8478,[0,.05,0,0],{p:[0,.08,0]}));return M(L,{pat:K.PAT.stone})}
function puffs(n=14){const g=new THREE.Group(),L=[];for(let i=0;i<n;i++){const m=K.mesh(D(K.ball(.6,12,8),0xf6f4f0,[.35,0,0,0]),K.mat());m.material.userData.noShadow=true;g.add(m);L.push(m)}g.userData.set=(t,p,on=1)=>L.forEach((m,i)=>{const q=((t*.6+i/n)%1);m.position.set(p.x-q*6,p.y+q*3.5,p.z+Math.sin(i*3+t)*.4*q);m.scale.setScalar((.4+q*1.8)*on*(1-q*.35)+.001)});return g}
function ring(r,c=0xffe08a,th=.04,e=.35){return M([D(K.tor(r,th,6,80),c,[e,0,0,0],{r:[PI/2,0,0]})])}
function paperSlip(c=0xfdfbf3){return M([D(K.box(.34,.9,.02),c,[.15,.1,0,0])])}
// 関東の略図（鉄道）
function drawKanto(x,w,h,u,v,k){x.fillStyle='#cfe3f2';x.fillRect(0,0,w,h);x.fillStyle='#e9e2c8';x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,1.5);x.lineTo(5.6,1.7);x.lineTo(5.2,2.6);x.lineTo(5.6,3.8);x.lineTo(4.8,h);x.lineTo(4.2,h);x.lineTo(4.4,3.3);x.lineTo(3.7,2.9);x.lineTo(3.1,2.2);x.lineTo(2.6,2.5);x.lineTo(2.2,3.4);x.lineTo(1.6,h);x.lineTo(0,h);x.closePath();x.fill();
 T2(x,'東京湾',3.9,3.6,.26,{c:'#4a7aa0'});const P={si:[3.0,1.7],ka:[2.55,2.25],yo:[2.15,2.85],sa:[6.0,1.0],na:[6.9,.9]};
 const seg=(a,b,e,c)=>{if(e<=0)return;x.strokeStyle=c;x.lineWidth=.1;x.beginPath();x.moveTo(...a);x.lineTo(mix(a[0],b[0],e),mix(a[1],b[1],e));x.stroke()};
 seg(P.si,P.ka,ss(0,.5,u),'#2a2a2a');seg(P.ka,P.yo,ss(.5,1,u),'#2a2a2a');if(v>0){x.setLineDash([.12,.1]);seg(P.si,P.na,v,'#b3231c');x.setLineDash([])}
 const dot=(p,s,c,a=1)=>{x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.arc(p[0],p[1],.13,0,7);x.fill();T2(x,s,p[0]+.15,p[1]-.3,.26,{c:'#2a1a12',al:'left'});x.globalAlpha=1};
 dot(P.si,'新橋','#2a2a2a');dot(P.ka,'川崎','#b3231c',ss(.3,.5,u));dot(P.yo,'横浜','#2a2a2a',ss(.9,1,u));if(u>.5)T2(x,'川崎大師',P.ka[0]+.15,P.ka[1]+.35,.22,{c:'#b3231c',al:'left'});if(v>0){dot(P.na,'成田山','#b3231c',ss(.6,1,v))}
 if(k>0){x.fillStyle=`rgba(251,244,226,${.95*k})`;x.fillRect(.3,.3,w-.6,h-.6);T2(x,'運賃の割引',w/2,1.4,.5,{c:'#b3231c',a:k,f:SERIF});T2(x,'臨時列車',w/2,2.4,.5,{c:'#2a5f8a',a:k,f:SERIF});T2(x,'鉄道会社どうしで競争',w/2,3.3,.3,{c:'#2a1a12',a:k})}
 T2(x,'※略図です',w-.6,h-.2,.18,{c:'#5a5a5a'})}
const ms=3.2/640;
function drawJP(x,w,h,u){x.fillStyle='#14304f';x.fillRect(0,0,w,h);x.save();x.translate(.6,.1);x.scale(ms,ms);
 for(const q of JP.P){const on=q.id==35;x.fillStyle=on?mixc('#3a5478','#ffd36a',u):'#3a5478';x.strokeStyle='rgba(10,20,40,.7)';x.lineWidth=1.2;for(const g of q.r){x.beginPath();g.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();x.stroke()}}x.restore();
 const Y=JP.P.find(q=>q.id==35);if(Y){const X=.6+Y.c[0]*ms,YY=.1+Y.c[1]*ms;x.strokeStyle='#ffe08a';x.lineWidth=.05;x.globalAlpha=ss(.1,.4,u);x.beginPath();x.arc(X,YY,.16+.06*Math.sin(u*20),0,7);x.stroke();x.globalAlpha=1;T2(x,'山口県',X,YY+.42,.3,{c:'#ffe08a',a:ss(.2,.6,u)})}
 const cx=3.9,cy=1.4,r=.75,e=ss(.3,1,u)*.6;x.fillStyle='#3a5478';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#ffd36a';x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r,-PI/2,-PI/2+e*PI*2);x.closePath();x.fill();T2(x,'6割以上',cx,cy+1.05,.32,{c:'#ffe08a',a:ss(.7,1,u)});T2(x,'神社のおみくじ',cx,cy-1.0,.22,{c:'#cfe2ff'})}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const coat={shirt:0xc8402a,pants:0x2b3550,cap:0xf0e6d6,band:0x1e3f7a};const gramps=()=>person({hat:'none',hairStyle:'old',hair:0xd8d2c8,shirt:0x4a5a6a,pants:0x3a3a3a});
 const walker=(i)=>person({hat:'none',shirt:[0x7a3a3a,0x3a5a3a,0x5a4a7a,0x8a6a3a,0x3a4a6a,0xb86a3a,0x4a6a8a][i%7],hair:i%5==3?0xb8b2a8:0x2a1a12,hairStyle:['boy','bun','girl','boy','old','girl','boy'][i%7],skin:[0xffc9a0,0xf2c094,0xe8b48a][i%3]});
 const pines=(g,n=8,r0=16,seed=0)=>{for(let i=0;i<n;i++){const t=K.pine(5+hash(i+seed)*3,i+seed);const a=PI*1.1+hash(i+seed+1)*PI*.8,r=r0+hash(i+seed+2)*10;t.position.set(Math.cos(a)*r,0,Math.sin(a)*r*.8-4);g.add(t)}};
 const gravel=(g,w=4,l=30,z=0)=>g.add(M([D(K.box(w,.06,l),0xcfc8b8,[0,.05,0,0],{p:[0,.03,z]})],{pat:K.PAT.stone}));
 // ===== 0 1月2日の朝・家の前 =====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'morning',shadow:{c:[0,1,0],r:14},build(g){g.add(K.ground(170,0x86a860,0x5f8a48,'grass',1));const h=K.house(8,4.5,3.4,{wall:0xf2e6cc,roof:0x3a4250});h.position.set(-2,0,-5);g.add(h);for(const s of[1,-1]){const k=K.kadomatsu();k.position.set(-2+s*1.8,0,-2.2);g.add(k)}
   pines(g,8,18,3);const m=K.mountain(70,32);m.position.set(30,-2,-140);g.add(m);for(let i=0;i<5;i++){const q=K.cloud(2.6+hash(i)*2,i*9);q.position.set(-50+i*22,26+hash(i)*8,-80);g.add(q)}
   H.q0=[];for(let i=0;i<3;i++){const b=K.board(1.2,1.6,(x,w,h)=>{T2(x,'？',w/2,h/2,1.3,{c:['#ffdc6b','#ffffff','#ff9a6a'][i],st:.08,sc:'#2a1a12'})},{alpha:1,bright:1});g.add(b);H.q0.push(b)}
   const t=person(coat);t.g.position.set(3,0,2.4);g.add(t.g);H.t0=t;const gp=gramps();gp.g.position.set(.6,0,1.6);g.add(gp.g);H.g0=gp},
  update(t){c.G.uP1.value.set(0,3,2);c.G.uC1.value.set(.6,.5,.3);H.q0.forEach((b,i)=>{const k=win(t,T('o1',.8+i*.4),E('o2',.4),.4,.5);b.visible=k>.02;b.scale.setScalar(k+.001);b.position.set(-4.8+i*2.2,5.0+Math.sin(t*2+i)*.2,-1);b.rotation.y=Math.sin(t+i)*.3});
   H.t0.g.rotation.y=mix(face(1,.3),face(-1,-.4),ss(T('o1',.3),T('o1',1.6),t))+win(t,T('o4'),E('o4',.3),.4,.5)*1.6;
   H.t0.set(t,{talk:talk('T'),sup:win(t,T('o2',-.1),E('o2',.5),.15,.3)*.8,arm:[{up:win(t,T('o2'),E('o2',.3),.2)*1.8+win(t,T('o4'),E('o4',.3),.2)*2.8,out:.3},{up:win(t,T('o2'),E('o2',.3),.2)*1.2,out:.2,bend:.6}],look:.3,hop:win(t,T('o4'),E('o4'),.1,.3)*.25*Math.abs(Math.sin((t-T('o4'))*7))});
   H.g0.g.rotation.y=face(.4,1);H.g0.set(t,{nod:win(t,T('o4'),E('o4'),.3)*.1*Math.sin(t*5),arm:[{up:win(t,T('o5'),E('o5',.5),.4)*1.6,out:.3,bend:.2},null],look:.1})}});
 // ===== 1 和室・恵方 =====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xd8c8a0}));g.add(K.table(4,2.6,1.1));const kg=K.kagami();kg.position.set(-6,.3,-4.6);g.add(kg);
   H.eh=live(6.4,4,(x,w,h,st,yr,u)=>{paper(x,w,h,'#f6efd8','#6b4a2e');const cx=w/2,cy=2.1;x.strokeStyle='#c8b890';x.lineWidth=.03;for(let i=0;i<16;i++){const a=i/16*PI*2;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*1.7,cy+Math.sin(a)*1.7);x.stroke()}
    T2(x,'北',cx,.3,.26,{c:'#5a3a22'});T2(x,'南',cx,3.9,.26,{c:'#5a3a22'});T2(x,'東',cx+2.0,cy,.26,{c:'#5a3a22'});T2(x,'西',cx-2.0,cy,.26,{c:'#5a3a22'});
    x.fillStyle='#8a5a32';x.fillRect(cx-.22,cy-.18,.44,.36);x.fillStyle='#3a4250';x.beginPath();x.moveTo(cx-.3,cy-.18);x.lineTo(cx,cy-.42);x.lineTo(cx+.3,cy-.18);x.fill();
    const Y={2023:[.38,1],2024:[-.38,1],2025:[.38,-1],2026:[.38,1],2027:[-.38,-1]};const dirs=[[PI*.38,'南南東'],[-PI*.62+0,'北北西'],[-PI*.125,'東北東'],[PI*.875,'西南西']];
    dirs.forEach(([a,n],i)=>{const X=cx+Math.cos(a)*1.45,Yy=cy+Math.sin(a)*1.45;x.fillStyle='#b3231c';x.fillRect(X-.12,Yy-.05,.24,.08);x.fillRect(X-.1,Yy-.05,.04,.3);x.fillRect(X+.06,Yy-.05,.04,.3)});
    if(st==1){x.globalAlpha=u;x.strokeStyle='#2a8a6a';x.lineWidth=.06;x.beginPath();x.arc(cx+.55,cy+.35,.32,0,7);x.stroke();T2(x,'氏神様',cx+1.15,cy+.75,.24,{c:'#2a8a6a'});x.globalAlpha=1}
    if(st>=2){const map={2023:0,2024:2,2025:3,2026:0,2027:1};const a=dirs[map[yr]][0];x.globalAlpha=u;x.strokeStyle='#e8452c';x.fillStyle='#e8452c';x.lineWidth=.08;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*1.2,cy+Math.sin(a)*1.2);x.stroke();x.beginPath();x.arc(cx+Math.cos(a)*1.45,cy+Math.sin(a)*1.45,.3,0,7);x.lineWidth=.05;x.stroke();T2(x,yr+'年',.9,.5,.34,{c:'#2a1a12'});T2(x,'恵方：'+dirs[map[yr]][1],.9,.95,.26,{c:'#e8452c'});x.globalAlpha=1}},{bright:.66});H.eh.position.set(1,3.6,-5.6);g.add(H.eh);
   const t=person(coat);t.g.position.set(3.6,0,1.4);g.add(t.g);H.t1=t;const gp=gramps();gp.g.position.set(-2.6,0,-1.6);g.add(gp.g);H.g1=gp},
  update(t){c.G.uP1.value.set(OX(1),3.5,1);c.G.uC1.value.set(.6,.5,.3);
   const st=t<T('a3',2)?0:t<T('a4')?1:2;const yrs=[2023,2024,2025,2026,2027];let yr=2027;if(t>T('a6',1)&&t<E('a8')){const q=Math.floor((t-T('a6',1))/1.7)%5;yr=yrs[q]}H.eh.userData.set(st,yr,st==1?ss(T('a3',2),T('a3',3),t):st==2?ss(T('a4',1),T('a4',2),t):1);
   H.t1.g.rotation.y=mix(face(-.8,-1),face(-1,-.2),win(t,T('a2',-.3),E('a2'),.5,.5)+win(t,T('a5'),E('a5'),.4,.4));H.t1.set(t,{talk:talk('T'),sup:win(t,T('a2',-.1),E('a2',.4),.15,.3)*.3+win(t,T('a8',-.1),E('a8',.4),.15,.3)*.8,arm:[{up:win(t,T('a2'),E('a2'),.3)*1.3,bend:1.3},{up:win(t,T('a8'),E('a8',.3),.2)*2.6,out:.3}],look:.3,happy:win(t,T('a8'),E('a8'),.2)*.6});
   H.g1.g.rotation.y=face(1,.6)+win(t,T('a4'),E('a7'),.5)*.9;H.g1.set(t,{arm:[{up:win(t,T('a3',2),E('a7'),.5)*2.1,out:.2,bend:.1},null],nod:win(t,T('a6'),E('a6'),.3)*.1*Math.sin(t*5),look:.2})}});
 // ===== 2 縁日の通り =====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:'day',shadow:{c:[0,1,0],r:16},build(g){g.add(K.ground(170,0x9a9684,0x7a7a6a,'stone',.3));gravel(g,5,40,-4);
   const cols=[0xd23a2a,0x2a6ab0,0xe8a23a,0x2a8a5a,0xb04a8a,0xd23a2a];for(let i=0;i<8;i++){const s=stall(cols[i%6]);const side=i%2?1:-1;s.position.set(side*4.2,0,8-Math.floor(i/2)*5.5);s.rotation.y=side>0?-PI/2:PI/2;g.add(s)}
   for(let i=0;i<10;i++){const l=K.lantern(0xe8452c);l.scale.setScalar(.6);l.position.set((i%2?1:-1)*2.6,3.4,6-(i>>1)*5);g.add(l)}
   const hl=hall(10,7,3.6,{post:0x7a3a22,wall:0xe8dcc0,roof:0x2f3238});hl.position.set(0,0,-24);g.add(hl);
   H.ppl2=[];for(let i=0;i<9;i++){const p=walker(i);g.add(p.g);H.ppl2.push(p)}
   H.cal2=live(5,4,(x,w,h,st,u)=>{paper(x,w,h,'#fffaf0','#b3231c');x.fillStyle='#b3231c';x.fillRect(.1,.1,w-.2,.7);T2(x,'1月',w/2,.45,.45,{c:'#fff',f:SERIF});for(let d=1;d<=31;d++){const i=d-1+4,X=.35+(i%7)*.62,Y=1.2+Math.floor(i/7)*.52;const hl=(st>=1&&d==21),on3=(st>=2&&d<=3);if(hl||on3){x.fillStyle=hl?'rgba(232,69,44,'+(.25+.5*u)+')':'rgba(90,140,200,.35)';x.beginPath();x.arc(X,Y,.24,0,7);x.fill()}T2(x,String(d),X,Y,.26,{c:d==21&&st>=1?'#b3231c':'#2a1a12'})}
    if(st==1)T2(x,'初縁日「初大師」',w/2,3.8,.3,{c:'#b3231c',a:u});if(st==2)T2(x,'今は三が日に集中',w/2,3.8,.3,{c:'#2a5f8a',a:u})},{bright:.66});H.cal2.position.set(-6.5,3.4,2);H.cal2.rotation.y=.7;g.add(H.cal2);
   const t=person(coat);g.add(t.g);H.t2=t;const gp=gramps();g.add(gp.g);H.g2=gp},
  update(t){const lt=t-S('b1');H.ppl2.forEach((p,i)=>{const sp=.5+hash(i)*.4,z=10-((lt*sp+i*4.5)%34),x=-2.6+(i%3)*.5+Math.sin(i)*.2;p.g.position.set(x,0,z);p.g.rotation.y=face(0,-1);p.set(t,{walk:1,look:Math.sin(t*.5+i)*.3})});
   const wk=ss(S('b1'),T('b3'),t);H.t2.g.position.set(1.6,0,mix(12,5,wk));H.g2.g.position.set(.4,0,mix(11.4,4.4,wk));H.g2.g.rotation.y=face(0,-1);H.g2.set(t,{walk:t<T('b3')?1:0,look:.1});
   const st=t<T('b3',1)?0:t<T('b8')?1:2;H.cal2.userData.set(st,st==1?ss(T('b3',1.2),T('b3',2.4),t):ss(T('b8',1),T('b8',2),t));H.cal2.visible=t>T('b2',-.4);
   H.t2.g.rotation.y=t<T('b3')?face(0,-1):face(-1,-.3);H.t2.set(t,{walk:t<T('b3')?1:0,talk:talk('T'),sup:win(t,T('b4',-.1),E('b4',.4),.15,.3),arm:[{up:win(t,T('b4'),E('b4',.3),.15)*2.6,out:.4},{up:win(t,T('b4'),E('b4',.3),.15)*2.6,out:.4}],look:.3})}});
 // ===== 3 拝殿・作法 =====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'day',shadow:{c:[0,2,0],r:14},build(g){g.add(K.ground(170,0x86a860,0x5f8a48,'grass',.6));gravel(g,5,30,6);const hl=hall(12,8,4);hl.position.set(0,0,-7);g.add(hl);const tr=K.torii(5.4);tr.rotation.y=PI/2;tr.position.set(0,0,14);g.add(tr);
   const sb=saisen();sb.position.set(0,0,-1.6);g.add(sb);H.sz3=suzu(4.6);H.sz3.position.set(0,0,-2.6);g.add(H.sz3);pines(g,10,20,7);
   H.tl3=live(6,3.2,(x,w,h,st,u)=>{paper(x,w,h,'#fbf4e2','#5a3a22');x.strokeStyle='#5a3a22';x.lineWidth=.05;x.beginPath();x.moveTo(.4,1.8);x.lineTo(w-.4,1.8);x.stroke();const pt=(X,a,b,col,al)=>{x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.arc(X,1.8,.12,0,7);x.fill();T2(x,a,X,1.2,.34,{c:col});T2(x,b,X,2.45,.26,{c:'#2a1a12'});x.globalAlpha=1};
    pt(1.2,'それより前','ばらばら',"#7a5a3a",st>=2?1:.25);pt(3.0,'明治時代','儀式の作法を決める','#2a5f8a',st>=1?1:.25);pt(4.8,'戦後','一般の参拝に広まる','#b3231c',st>=0?1:.2);if(st==0)T2(x,'二礼二拍手一礼',w/2,.5,.36,{c:'#b3231c',a:u,f:SERIF})},{bright:.68});H.tl3.position.set(6.6,3.4,1);H.tl3.rotation.y=-.7;g.add(H.tl3);
   const t=person(coat);t.g.position.set(0,0,-.1);g.add(t.g);H.t3=t;const gp=gramps();gp.g.position.set(-1.6,0,.3);g.add(gp.g);H.g3=gp},
  update(t){c.G.uP1.value.set(OX(3),3,0);c.G.uC1.value.set(.4,.35,.2);
   // 二礼二拍手一礼を太郎がやってみせる（c3〜）
   const b0=T('c3',.4),ph=t-b0;const bow=(ph>0&&ph<1.4?Math.sin(ph/1.4*PI):0)+(ph>1.5&&ph<2.9?Math.sin((ph-1.5)/1.4*PI):0)+(ph>5.0&&ph<6.4?Math.sin((ph-5.0)/1.4*PI):0);const cl2=(ph>3.0&&ph<4.8)?Math.abs(Math.sin((ph-3)*PI/.9)):0;
   H.t3.g.rotation.y=t<T('c4',-.2)?face(0,-1):t<T('c5')?face(-.5,1):t<T('c8')?face(0,-1):face(.3,1);H.t3.set(t,{talk:talk('T'),lean:bow*.5,sup:win(t,T('c4',-.1),E('c4',.4),.15,.3),arm:[{up:(ph>2.9&&ph<5)?1.5:win(t,T('c4'),E('c4',.3),.15)*2.4,out:(ph>2.9&&ph<5)?-.55+cl2*.25:.3,bend:.3},{up:(ph>2.9&&ph<5)?1.5:win(t,T('c4'),E('c4',.3),.15)*2.4,out:(ph>2.9&&ph<5)?-.55+cl2*.25:.3,bend:.3}],look:0});
   const gj=win(t,T('c7',.5),E('c7',.5),.3);H.g3.g.rotation.y=face(0,-1);H.g3.set(t,{arm:[{up:1.4*gj,out:-.6*gj,bend:.4},{up:1.4*gj,out:-.6*gj,bend:.4}],lean:gj*.2,look:0});H.sz3.rotation.z=Math.sin(t*5)*.04*win(t,T('c2'),E('c2'),.2);
   const st=t<T('c5')?0:t<T('c7')?1:2;H.tl3.userData.set(st,ss(T('c3'),T('c3',1),t));H.tl3.visible=t>T('c3',-.2)}});
 // ===== 4 出雲大社（二礼四拍手一礼） =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:['day','sunset',.35],shadow:{c:[0,2,0],r:16},build(g){g.add(K.ground(170,0x86a860,0x5f8a48,'grass',.6));gravel(g,6,30,6);const hl=hall(14,9,4.6,{post:0x8a6a44,wall:0xe8dcc0,roof:0x4a4a44});hl.position.set(0,0,-8);g.add(hl);
   const sh=[];sh.push(K.deco(K.tube([[-6,6.6,-2.9],[-3,5.9,-2.6],[0,5.7,-2.5],[3,5.9,-2.6],[6,6.6,-2.9]],u=>.55*(1-Math.abs(u-.5)*.9),14,60),[0xd8c078,[0,.1,0,0]]));for(let i=0;i<5;i++)sh.push(D(K.cyl(.12,.03,1.4,8),0xd8c078,[0,.1,0,0],{p:[-3+i*1.5,4.9,-2.5]}));for(let i=0;i<4;i++)sh.push(D(K.box(.3,.8,.02),0xfdfbf3,[.1,.1,0,0],{p:[-2.2+i*1.5,4.9,-2.3]}));g.add(M(sh,{pat:K.PAT.cloth}));
   pines(g,12,20,11);H.rn4=[];for(let i=0;i<4;i++){const r=ring(1,0xffe08a,.03,.6);r.rotation.x=0;g.add(r);H.rn4.push(r)}
   H.cl4=live(6.4,2.4,(x,w,h,n,u)=>{paper(x,w,h,'#fffaf0','#5a3a22');T2(x,'二礼　四拍手　一礼',w/2,.6,.46,{c:'#b3231c',f:SERIF});for(let i=0;i<4;i++){const on=i<n;x.globalAlpha=on?1:.25;x.fillStyle='#e8a23a';x.beginPath();x.arc(1.5+i*1.15,1.6,.4,0,7);x.fill();T2(x,String(i+1),1.5+i*1.15,1.62,.42,{c:'#fff'});x.globalAlpha=1}},{bright:.68});H.cl4.position.set(-4.2,3.6,-.6);H.cl4.rotation.y=.9;g.add(H.cl4);
   H.us=live(4,1.4,(x,w,h)=>{paper(x,w,h,'#fffaf0','#2a5f8a');T2(x,'大分県・宇佐神宮も',w/2,.5,.32,{c:'#2a5f8a'});T2(x,'四拍手',w/2,1.0,.36,{c:'#b3231c',f:SERIF})},{bright:.68});H.us.position.set(-5.6,3.2,3);H.us.rotation.y=.6;g.add(H.us);
   const t=person(coat);t.g.position.set(.6,0,1.6);g.add(t.g);H.t4=t},
  update(t){c.G.uP1.value.set(OX(4),3,0);c.G.uC1.value.set(.5,.4,.2);
   const claps=[T('d3',.6),T('d3',1.1),T('d3',1.6),T('d3',2.1),T('d7'),T('d7',.4),T('d7',.8),T('d7',1.2)];let n=0,last=-9;for(const q of claps)if(t>q){n++;last=q}const cv=win(t,T('d3',-.2),E('d4',.3),.3)+win(t,T('d7',-.3),E('d7',.3),.3);H.cl4.visible=cv>.02;H.cl4.userData.set(t<T('d7')?Math.min(4,n):Math.min(4,n-4),1);
   H.rn4.forEach((r,i)=>{const q=t-claps[i+(t>T('d7',-.2)?4:0)];r.visible=q>0&&q<.8;r.position.set(.6,1.7,.7);r.rotation.set(0,PI/2,0);r.scale.setScalar(.2+q*1.6)});
   const inClap=(t>T('d3',.3)&&t<T('d3',2.5))||(t>T('d7',-.2)&&t<T('d7',1.6)),cp=inClap?Math.abs(Math.sin((t-last)*PI*2.4)):0;
   const uv=win(t,T('d5',-.2),E('d5',.6),.3);H.us.visible=uv>.02;H.us.scale.setScalar(uv+.001);
   H.t4.g.rotation.y=(t>T('d2',-.2)&&t<T('d3'))||(t>T('d4',-.2)&&t<T('d5'))||t>T('d8')?face(.5,.9):face(0,-1);H.t4.set(t,{talk:talk('T'),sup:win(t,T('d4',-.1),E('d4',.4),.15,.3),arm:[{up:inClap?1.5:win(t,T('d2'),E('d2'),.2)*1.2,out:inClap?-.5+cp*.3:.3,bend:.3},{up:inClap?1.5:win(t,T('d2'),E('d2'),.2)*.8,out:inClap?-.5+cp*.3:.3,bend:.3}],happy:win(t,T('d7',1.6),E('d7'),.2)*.7,look:.1})}});
 // ===== 5 おみくじ所・起源 =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:'day',shadow:{c:[0,1,0],r:12},build(g){g.add(K.ground(150,0x9a9684,0x7a7a6a,'stone',.3));const hl=hall(10,7,3.6,{post:0x7a3a22,roof:0x2f3238});hl.position.set(-4,0,-12);g.add(hl);
   g.add(M([D(K.box(4,1.1,1.4),0x8a2a1a,[0,.3,0,0],{p:[0,.55,-1.5]}),D(K.box(4.4,.2,1.8),0x5a2a18,[0,.3,0,0],{p:[0,3.4,-1.5]}),D(K.box(.15,3.4,.15),0x5a2a18,[0,.3,0,0],{p:[-2,1.7,-1.5]}),D(K.box(.15,3.4,.15),0x5a2a18,[0,.3,0,0],{p:[2,1.7,-1.5]})],{pat:K.PAT.wood}));
   H.box5=omikujiBox();g.add(H.box5);pines(g,8,18,21);
   H.glow=new THREE.Group();const mk=person({hat:'none',hairStyle:'bald',skin:0xf2c094,shirt:0x3a3a3a,pants:0x3a3a3a,shoe:0xe8e4da});H.glow.add(mk.g);H.mk5=mk;const halo=ring(1.0,0xffe08a,.08,.9);halo.rotation.x=0;H.halo=halo;H.glow.add(halo);H.glow.position.set(-4.6,0,-3);g.add(H.glow);
   H.bd5=live(5,3,(x,w,h,st,u)=>{paper(x,w,h,'#fbf4e2','#5a3a22');if(st==0){T2(x,'平安時代',w/2,.6,.36,{c:'#5a3a22'});T2(x,'良源（元三大師）',w/2,1.4,.48,{c:'#b3231c',f:SERIF});T2(x,'お寺のお坊さん',w/2,2.2,.32,{a:u})}else{T2(x,'観音様のお告げ',w/2,.55,.34,{c:'#5a3a22'});for(let i=0;i<100;i++){const X=.45+(i%20)*.218,Y=1.0+Math.floor(i/20)*.32;x.globalAlpha=ss(i/100,i/100+.05,u);T2(x,String(i+1),X,Y,.13,{c:'#2a1a12'})}x.globalAlpha=1;T2(x,'100番まで',w/2,2.75,.3,{c:'#b3231c',a:ss(.9,1,u)})}},{bright:.66});H.bd5.position.set(3.6,3.6,-2.6);H.bd5.rotation.y=-.35;g.add(H.bd5);
   const t=person(coat);t.g.position.set(1.4,0,.8);g.add(t.g);H.t5=t},
  update(t){c.G.uP1.value.set(OX(5),3,0);c.G.uC1.value.set(.5,.4,.2);
   const sh=win(t,T('e6',2),E('e7'),.3),tilt=sh*(1.9+.25*Math.sin(t*16));const hp=V3(2.2,1.6,.8);H.box5.position.copy(hp);H.box5.rotation.set(0,0,tilt);H.box5.scale.setScalar(.8);const out=ss(T('e7',1),E('e7'),t);H.box5.userData.st.position.set(0,.45+out*.8,0);
   const gv=win(t,T('e3',-.3),E('e5',.6),.6,.8);H.glow.visible=gv>.02;H.glow.scale.setScalar(gv+.001);H.mk5.g.rotation.y=face(1,.4);H.mk5.set(t,{arm:[{up:1.4,out:-.55,bend:.4},{up:1.4,out:-.55,bend:.4}],look:.2});H.halo.scale.setScalar(1+.06*Math.sin(t*2));H.halo.position.set(-.3,2.1,-.4);H.halo.rotation.set(0,face(1,.4),0);c.G.uP1.value.set(OX(5)-4.6,3,-2);c.G.uC1.value.set(1.2*gv,1.0*gv,.5*gv);
   const st=t<T('e5')?0:1;H.bd5.userData.set(st,st?ss(T('e5',.5),T('e6',3),t):ss(T('e3',3),T('e3',4),t));H.bd5.visible=t>T('e3',.2)&&t<T('e7');
   H.t5.g.rotation.y=t<T('e6',2)?face(-1,-.4):face(1,-.1);H.t5.set(t,{talk:talk('T'),sup:win(t,T('e4',-.1),E('e4',.4),.15,.3),arm:[{up:sh?2.2:win(t,T('e4'),E('e4',.3),.15)*2.4,out:sh?.1:.3,bend:sh?.5:0},{up:sh?2.0:0,out:.1,bend:.5}],look:.2+sh*.3,happy:win(t,T('e7',1),E('e7',.5),.2)*.6})}});
 // ===== 6 スタジオ・浅草寺の凶 =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'studio',shadow:{c:[0,1,0],r:10},build(g){g.add(M([D(K.xf(K.cyl(7,7.2,.3,64),{p:[0,-.15,0]}),0x3a2a4a,[0,.8,0,0])]));
   H.sticks=[];const sg=c2=>D(K.cyl(.09,.09,1.4,8),c2,[.05,.3,0,0],{p:[0,.7,0]}),sgc=c2=>D(K.cyl(.1,.1,1.42,8),c2,[.15,.3,0,0],{p:[0,.7,0]});const CC={d:0xe8a23a,k:0x3a9a5a,x:0xd23a2a,o:0x7a7a8a};const cat=i=>{const k=(i*37)%100;return k<17?'d':k<52?'k':k<82?'x':'o'};for(let i=0;i<100;i++){const q=cat(i),gg=new THREE.Group();gg.add(K.mesh(sg(0xece6d8),K.mat()));const cm=K.mesh(sgc(CC[q]),K.mat());gg.add(cm);let gm=null;if(q=='x'&&i%3==0){gm=K.mesh(sgc(CC.k),K.mat());gm.scale.setScalar(.001);gg.add(gm)}gg.position.set(-4.05+(i%10)*.9,0,-2.5+Math.floor(i/10)*.6);g.add(gg);H.sticks.push({g:gg,cm,gm,q})}
   H.bd6=live(6.4,3,(x,w,h,st,u)=>{paper(x,w,h,'#fbf4e2','#5a3a22');const R=[['大吉',17,'#e8a23a'],['吉',35,'#3a9a5a'],['凶',30,'#d23a2a'],['その他',18,'#7a7a8a']];let X=.4;const W=w-.8;R.forEach(([n,v,c],i)=>{const show=st>=2||(st>=1&&n=='凶');const ww=W*v/100;x.globalAlpha=show?1:.15;x.fillStyle=c;x.fillRect(X,1.0,ww*(show?u:1),.8);T2(x,n,X+ww/2,.6,.3,{c});T2(x,'約'+v+'枚',X+ww/2,2.2,.26,{c:'#2a1a12'});X+=ww;x.globalAlpha=1});T2(x,'浅草寺のおみくじ（100枚）',w/2,2.75,.24,{c:'#5a3a22'})},{bright:.68});H.bd6.position.set(0,4.2,-4.8);g.add(H.bd6);
   const t=person(coat);t.g.position.set(5.6,0,2.4);g.add(t.g);H.t6=t},
  update(t){const sx=ss(T('f3',.4),T('f3',1.6),t),sa=ss(T('f5'),T('f5',1.6),t),fl=win(t,T('f7',1.5),E('f7'),.5);
   H.sticks.forEach((o,i)=>{const on=o.q=='x'?sx:sa;o.cm.scale.set(1,1,1);o.cm.scale.setScalar(on>0?1:.001);o.cm.scale.y=Math.max(.001,on);o.cm.visible=on>0;const up=o.q=='x'?sx*.6*(1-sa*.8):0;o.g.position.y=up+Math.sin(t*3+i)*.03*sx;if(o.gm){o.gm.visible=fl>0;o.gm.scale.set(1.02,Math.max(.001,fl),1.02)}});
   const st=t<T('f3',.4)?0:t<T('f5')?1:2;H.bd6.userData.set(st,st==1?sx:st==2?sa:1);H.bd6.visible=t>T('f3',-.2);
   H.t6.g.rotation.y=face(-1,-.5);H.t6.set(t,{talk:talk('T'),sup:win(t,T('f4',-.1),E('f4',.4),.15,.3)+win(t,T('f2',-.1),E('f2'),.2)*.3,arm:[{up:win(t,T('f4'),E('f4',.3),.15)*2.7+win(t,T('f8'),E('f8',.3),.2)*2.8,out:.4},{up:win(t,T('f4'),E('f4',.3),.15)*2.7,out:.4}],look:.2,hop:win(t,T('f8'),E('f8'),.1,.3)*.25*Math.abs(Math.sin((t-T('f8'))*7))})}});
 // ===== 7 山口の工房・女子道社 =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xd8c8a0}));g.add(K.table(5,3,1.1,0x8a5a32));
   H.stk=[];for(let i=0;i<8;i++){const s=M([D(K.box(.7,.5+hash(i)*.6,.5),0xfdfbf3,[.05,.1,0,0],{p:[0,.3,0]})],{pat:K.PAT.cloth});s.position.set(-1.8+(i%4)*1.2,1.1,-.6+Math.floor(i/4)*1.0);g.add(s);H.stk.push(s)}
   H.jp7=live(6,3.6,(x,w,h,u)=>drawJP(x,w,h,u),{bright:.8});H.jp7.position.set(1.2,3.7,-5.6);g.add(H.jp7);
   H.bd7=live(5,2.8,(x,w,h,st,u)=>{paper(x,w,h,'#fffaf0','#7a2a4a');if(st==0){T2(x,'二所山田神社',w/2,.55,.34,{c:'#5a3a22'});T2(x,'女子道社',w/2,1.35,.62,{c:'#b3231c',f:SERIF});T2(x,'山口県周南市',w/2,2.15,.28,{a:u})}else{T2(x,'明治時代・宮司の運動',w/2,.55,.3,{c:'#5a3a22'});T2(x,'女性も神職に',w/2,1.3,.5,{c:'#b3231c',f:SERIF});T2(x,'↑ その資金づくりに おみくじ',w/2,2.15,.3,{a:u})}},{bright:.68});H.bd7.position.set(-5.2,3.2,-3);H.bd7.rotation.y=.7;g.add(H.bd7);
   const t=person(coat);t.g.position.set(3.8,0,1.8);g.add(t.g);H.t7=t},
  update(t){c.G.uP1.value.set(OX(7),3.5,1);c.G.uC1.value.set(.6,.5,.3);
   H.stk.forEach((s,i)=>{s.scale.y=.6+.4*ss(T('g1')+i*.3,T('g1',2)+i*.3,t)+.05*Math.sin(t*2+i)});
   H.jp7.visible=t>T('g3',-.3);H.jp7.userData.set(ss(T('g3'),E('g3',1),t));
   const st=t<T('g6')?0:1;H.bd7.visible=t>T('g4',-.2);H.bd7.userData.set(st,st?ss(T('g7'),T('g7',1.2),t):ss(T('g4',1.5),T('g4',2.5),t));
   H.t7.g.rotation.y=face(-1,-.6);H.t7.set(t,{talk:talk('T'),sup:win(t,T('g5',-.1),E('g5',.4),.15,.3)+win(t,T('g8',-.1),E('g8',.3),.2)*.4,arm:[{up:win(t,T('g5'),E('g5',.3),.15)*2.6+win(t,T('g2'),E('g2'),.2)*1.2,out:.4,bend:.3},{up:win(t,T('g5'),E('g5',.3),.15)*2.6,out:.4}],look:.3})}});
 // ===== 8 明治神宮の杜 =====
 scenes.push({from:S('h1'),to:S('i1'),origin:[OX(8),0,0],sky:'day',shadow:{c:[0,3,0],r:20},build(g){g.add(K.ground(200,0x6a8a50,0x4a6a3a,'grass',.6));gravel(g,8,60,0);const tr=K.torii(8.5);tr.rotation.y=PI/2;tr.position.set(0,0,-2);g.add(tr);
   H.trees=[];for(let i=0;i<40;i++){const side=i%2?1:-1,t=K.tree(6+hash(i)*5,0x2a5a2e,0x4f8a42,i);t.position.set(side*(6+hash(i+3)*16),0,18-Math.floor(i/2)*3.2+hash(i+7)*1.5);g.add(t);H.trees.push(t)}
   H.ppl8=[];for(let i=0;i<14;i++){const p=walker(i+2);g.add(p.g);H.ppl8.push(p)}
   H.bd8=live(5.2,2.6,(x,w,h,st,u)=>{paper(x,w,h,'#fffaf0','#2a5f4a');if(st==0){T2(x,'1920年',w/2,.85,.8,{c:'#b3231c',f:SERIF});T2(x,'大正9年 創建',w/2,1.85,.36,{a:u})}else{T2(x,'三が日の参拝者',w/2,.55,.32,{c:'#2a5f4a'});T2(x,'約'+Math.round(319*u)+'万人',w/2,1.4,.66,{c:'#b3231c',f:SERIF});T2(x,'全国1位（2009年 警察の発表）',w/2,2.2,.24,{a:ss(.9,1,u)})}},{bright:.7});H.bd8.position.set(-5,4.6,6);H.bd8.rotation.y=.5;g.add(H.bd8);
   const t=person(coat);t.g.position.set(2.8,0,10);g.add(t.g);H.t8=t},
  update(t){c.G.uP1.value.set(OX(8),4,6);c.G.uC1.value.set(.3,.3,.2);const lt=t-S('h1');
   H.ppl8.forEach((p,i)=>{const sp=.6+hash(i)*.3,z=24-((lt*sp+i*3.4)%40),x=-3.6+(i%4)*.9;p.g.position.set(x,0,z);p.g.rotation.y=face(0,-1);p.set(t,{walk:1,look:Math.sin(t*.4+i)*.2})});
   const gr=win(t,T('h6',-.2),E('h7',.5),.2,.5),gp=ss(T('h6',.3),T('h6',5),t);H.trees.forEach((tr,i)=>{const s=gr>0?cl(gp*1.3-hash(i)*.3):1;tr.scale.setScalar(Math.max(.05,s))});
   const st=t<T('h5')?0:1;H.bd8.visible=t>T('h3',-.2)&&t<T('h6');H.bd8.userData.set(st,st?ss(T('h5',3),T('h5',6),t):ss(T('h3',1.5),T('h3',2.5),t));
   H.t8.g.rotation.y=face(-.6,-1);H.t8.set(t,{talk:talk('T'),sup:win(t,T('h4',-.1),E('h4',.4),.15,.3)+win(t,T('h7',-.1),E('h7',.4),.15,.3)*.8,arm:[{up:win(t,T('h4'),E('h4',.3),.15)*2.6+win(t,T('h7'),E('h7',.3),.15)*2.2,out:.4},{up:win(t,T('h4'),E('h4',.3),.15)*2.6,out:.4}],look:.5})}});
 // ===== 9 明治の部屋・新聞 =====
 scenes.push({from:S('i1'),to:S('j1'),origin:[OX(9),0,0],sky:['room','studio',.35],shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xc8b48c}));g.add(K.table(4,2.4,.8,0x5a3a22));H.lamp=K.lantern(0xf0d8a0);H.lamp.scale.setScalar(.7);H.lamp.position.set(-1.2,1.3,0);g.add(H.lamp);
   H.np=live(5.6,4,(x,w,h,st,u)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,w,h);x.strokeStyle='#5a4a3a';x.lineWidth=.03;x.strokeRect(.1,.1,w-.2,h-.2);T2(x,'明治十八年一月二日',w-.5,.4,.2,{c:'#3a2a1a',al:'right'});T2(x,'（1885年）',w-.5,.7,.18,{c:'#3a2a1a',al:'right'});
    for(let c2=0;c2<10;c2++)for(let r=0;r<14;r++){if(c2==4&&r>=3&&r<=10)continue;x.fillStyle='rgba(60,40,26,'+(.25+.35*hash(c2*20+r))+')';x.fillRect(w-.9-c2*.44,1.0+r*.2,.16,.12)}
    const q='昨日より三ヶ日ハ川崎大師へ初詣のひとも多かるべき';[...q].forEach((ch,i)=>{const hl=(ch=='初'||ch=='詣');x.globalAlpha=hl?1:.9;if(hl&&st>=1){x.fillStyle=`rgba(255,214,90,${.8*u})`;x.fillRect(w-.9-4*.44-.12,1.0+i*.11-.03+0.0,.4,.11)}});x.globalAlpha=1;
    const X=w-.9-4*.44+.08;for(let i=0;i<q.length;i++){const ch=q[i];T2(x,ch,X,1.08+i*.118,.11,{c:(ch=='初'||ch=='詣')&&st>=1?'#b3231c':'#2a1a12',f:SERIF})}
    if(st==2){x.fillStyle='rgba(251,244,226,.95)';x.fillRect(.3,.9,w-.6,2.6);T2(x,'恵方 × 　縁日 ×',w/2,1.6,.42,{c:'#5a3a22',a:u});T2(x,'お正月にわざわざ出かける',w/2,2.4,.34,{c:'#2a1a12',a:u});T2(x,'＝ 初詣',w/2,3.1,.5,{c:'#b3231c',f:SERIF,a:ss(.5,1,u)})}},{bright:.7});H.np.position.set(1.2,3.5,-5.6);g.add(H.np);
   const t=person({...coat,hat:'none'});t.g.position.set(3.4,0,1.2);g.add(t.g);H.t9=t;const gp=gramps();gp.g.position.set(-2.8,0,.6);g.add(gp.g);H.g9=gp},
  update(t){c.G.uP1.value.set(OX(9)-1.2,1.6,0);c.G.uC1.value.set(1.4,.9,.45);
   const st=t<T('i4')?0:t<T('i6')?1:2;H.np.visible=t>T('i3',-.3);H.np.userData.set(st,st==1?ss(T('i4',1),T('i4',2),t):ss(T('i6'),T('i7',1),t));
   H.t9.g.rotation.y=face(-.6,-1)+win(t,T('i8'),E('i8'),.4)*.8;H.t9.set(t,{talk:talk('T'),sup:win(t,T('i2',-.1),E('i2',.4),.15,.3)*.6+win(t,T('i8',-.1),E('i8',.3),.2)*.5,arm:[{up:win(t,T('i5'),E('i5',.3),.15)*2.4,out:.3},{up:win(t,T('i8'),E('i8'),.3)*1.4,bend:1.2}],look:.3});
   H.g9.g.rotation.y=face(1,-.3);H.g9.set(t,{arm:[{up:win(t,T('i4'),E('i4'),.4)*1.8,out:.3,bend:.2},null],nod:win(t,T('i7'),E('i7'),.3)*.08*Math.sin(t*5),look:.2})}});
 // ===== 10 汽車・鉄道 =====
 scenes.push({from:S('j1'),to:S('z1'),origin:[OX(10),0,0],sky:['day','sunset',0],shadow:{c:[0,2,0],r:22},build(g){g.add(K.ground(220,0x86a860,0x5f8a48,'grass',.8));g.add(track(200));
   g.add(M([D(K.box(40,1.1,4),0xa8a08e,[0,.05,0,0],{p:[0,.55,4.2]})],{pat:K.PAT.stone}));g.add(M([D(K.box(14,.25,4.4),0x5a3a22,[0,.3,0,0],{p:[2,5.2,4.6]}),...[-4,2,8].map(x=>D(K.box(.2,4.2,.2),0x6b4a2e,[0,.2,0,0],{p:[x,3.1,5.8]}))],{pat:K.PAT.wood}));
   H.sign=K.board(3.2,1,(x,w,h)=>{x.fillStyle='#fdfbf3';x.fillRect(0,0,w,h);x.strokeStyle='#2a2a2a';x.lineWidth=.06;x.strokeRect(.05,.05,w-.1,h-.1);T2(x,'かはさき',w/2,.5,.46,{c:'#1a1a1a',f:SERIF})},{bright:.75});H.sign.position.set(-6,3.0,6.3);g.add(H.sign);g.add(M([D(K.box(.12,2.6,.12),0x6b4a2e,[0,.2,0,0],{p:[-7.2,1.3,6.3]}),D(K.box(.12,2.6,.12),0x6b4a2e,[0,.2,0,0],{p:[-4.8,1.3,6.3]})],{pat:K.PAT.wood}));
   H.train=new THREE.Group();H.lc=loco();H.train.add(H.lc);for(let i=0;i<3;i++){const cc=coach([0x6a3a22,0x3a4a2a,0x6a3a22][i]);cc.position.x=-7.2-i*6.6;H.train.add(cc)}g.add(H.train);H.pf=puffs(16);g.add(H.pf);
   const m=K.mountain(70,30);m.position.set(-40,-2,-150);g.add(m);for(let i=0;i<6;i++){const q=K.cloud(2.6+hash(i)*2,i*7);q.position.set(-60+i*24,26+hash(i)*8,-90);g.add(q)}
   H.map10=live(7.6,4.6,(x,w,h,u,v,k)=>drawKanto(x,w,h,u,v,k),{bright:.72});H.map10.position.set(22,4.4,-5);H.map10.rotation.y=-.25;g.add(H.map10);
   H.q10=live(4.6,2.2,(x,w,h,st)=>{paper(x,w,h,'#fffaf0','#5a3a22');if(st==0){T2(x,'人力車？ 馬車？',w/2,.75,.4,{c:'#2a1a12'});T2(x,'それとも…',w/2,1.5,.36,{c:'#7a5a3a'})}else{T2(x,'1872年',w/2,.7,.5,{c:'#b3231c',f:SERIF});T2(x,'新橋〜横浜 開通',w/2,1.5,.38,{c:'#2a1a12'})}},{bright:.7});H.q10.position.set(-3,4.0,-4);H.q10.rotation.y=.3;g.add(H.q10);
   const t=person(coat);t.g.position.set(1,1.1,4.8);g.add(t.g);H.t10=t;const gp=gramps();gp.g.position.set(-1,1.1,5.2);g.add(gp.g);H.g10=gp},
  update(t){c.G.uP1.value.set(OX(10),3,4);c.G.uC1.value.set(.3,.25,.15);
   const a=T('j3',-.4),X=-40+Math.max(0,t-a)*3;H.train.position.set(X,0,0);const sp=t>a?1:0;H.lc.userData.w.children;H.pf.userData.set(t*2.2,V3(X+2.2,4,0),sp?1:.3);
   const mv=t<T('j9')?0:1;H.map10.visible=t>T('j5',-.3);H.map10.userData.set(ss(T('j5',1),T('j6',2),t),ss(T('j9',2),E('j10'),t),ss(T('j11',.5),T('j11',1.5),t)*(1-ss(T('j12',-.2),T('j12',.4),t)));
   H.q10.visible=win(t,T('j2',-.3),E('j6'),.3)>0;H.q10.userData.set(t<T('j5')?0:1);
   H.t10.g.rotation.y=t<T('j3')?face(.3,-1):face(-1,-.6);H.t10.set(t,{talk:talk('T'),sup:win(t,T('j4',-.1),E('j4',.4),.15,.3),arm:[{up:win(t,T('j4'),E('j4',.3),.15)*2.6+win(t,T('j12'),E('j12',.3),.2)*2.8,out:.4},{up:win(t,T('j4'),E('j4',.3),.15)*2.2+win(t,T('j8'),E('j8'),.2)*1.2,out:.3}],look:.2,hop:win(t,T('j12'),E('j12'),.1,.3)*.25*Math.abs(Math.sin((t-T('j12'))*7)),happy:win(t,T('j8'),E('j8'),.2)*.6});
   H.g10.g.rotation.y=face(-1,-.5);H.g10.set(t,{nod:win(t,T('j7'),E('j7'),.3)*.08*Math.sin(t*5),look:.2})}});
 // ===== 11 夕方の神社 =====
 scenes.push({from:S('z1'),to:99999,origin:[OX(11),0,0],sky:['sunset','sunset',0],shadow:{c:[0,2,0],r:14},build(g){g.add(K.ground(170,0x86a860,0x5f8a48,'grass',.6));gravel(g,5,30,4);const hl=hall(12,8,4);hl.position.set(0,0,-9);g.add(hl);const tr=K.torii(5.4);tr.rotation.y=PI/2;tr.position.set(0,0,16);g.add(tr);pines(g,10,20,31);
   const R=[D(K.box(.14,2.4,.14),0x6b4a2e,[0,.2,0,0],{p:[-6.4,1.2,-1]}),D(K.box(.14,2.4,.14),0x6b4a2e,[0,.2,0,0],{p:[-2.6,1.2,-1]})];for(const y of[1.6,2.1])R.push(D(K.box(3.8,.05,.05),0x6b4a2e,[0,.2,0,0],{p:[-4.5,y,-1]}));for(let i=0;i<30;i++)R.push(D(K.box(.08,.26,.05),0xfdfbf3,[.1,.1,0,0],{p:[-6.2+(i%15)*.25,i<15?1.6:2.1,-1],r:[0,0,(hash(i)-.5)*.5]}));g.add(M(R,{pat:K.PAT.wood}));
   for(let i=0;i<6;i++){const l=K.lantern(0xf0d8a0);l.scale.setScalar(.7);l.position.set((i%2?1:-1)*2.6,1.3,8-(i>>1)*5);g.add(l)}
   H.p1=paperSlip();H.p2=paperSlip();g.add(H.p1,H.p2);
   H.dk=live(2,2.6,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#b3231c');T2(x,s,w/2,1.2,s.length>2?.56:.9,{c:'#b3231c',f:SERIF,a:u});T2(x,'おみくじ',w/2,.35,.24,{c:'#5a3a22'})},{bright:.72});g.add(H.dk);
   const t=person(coat);t.g.position.set(1.6,0,3);g.add(t.g);H.t11=t;const gp=gramps();gp.g.position.set(-.6,0,3.4);g.add(gp.g);H.g11=gp},
  update(t){c.G.uP1.value.set(OX(11),2,4);c.G.uC1.value.set(.9,.6,.3);
   H.t11.g.rotation.y=face(-1,.2);H.g11.g.rotation.y=face(1,-.1);const op=ss(T('z3',1),T('z4'),t);
   H.p1.visible=op>0;H.p1.position.set(2.3,1.1+op*.3,3.6);H.p2.visible=op>0;H.p2.position.set(-.2,1.1,4.0);
   const dv=win(t,T('z4',-.1),E('z5',.4),.3,.4);H.dk.visible=dv>.02;H.dk.position.set(.5,3.3,3.2);H.dk.scale.setScalar(dv+.001);H.dk.userData.set(t<T('z5',-.2)?'大吉':'凶でも',1);
   H.t11.set(t,{talk:talk('T'),happy:win(t,T('z4'),E('z4',.4),.2)*.9,arm:[{up:win(t,T('z3'),E('z4',.4),.3)*2.0+win(t,T('z4'),E('z4',.3),.15)*.8,out:.2},{up:win(t,T('z4'),E('z4',.3),.15)*2.6,out:.4}],hop:win(t,T('z4'),E('z4'),.1,.3)*.3*Math.abs(Math.sin((t-T('z4'))*7)),look:.3});
   H.g11.set(t,{arm:[{up:win(t,T('z3',1),END,.4)*1.6,bend:.4},null],nod:win(t,T('z5'),E('z5'),.3)*.1*Math.sin(t*5),happy:win(t,T('z5'),END,.4)*.5,look:.2})}});
 // ===== カメラ =====
 const cam=[],cuts=[];const k=(t,...q)=>cam.push([t,...q]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};
 // 0
 k(0,70,12,22,-3,3,-5,46);k(T('o1',3),76,8,15,0,2.6,0,44);k(T('o2'),62,6,7.5,2.6,1.8,2,40);k(T('o3'),84,12,17,0,3,-3,44);k(T('o4'),104,6,7.5,2.6,1.8,2.2,40);k(T('o5'),88,14,12,1,2.2,1,44);k(E('o5',.9),92,28,14,0,4.5,-2,48);
 // 1
 kc(S('a1'),92,10,11,OX(1)+1,3.2,-4,42);k(E('a1'),86,8,9,OX(1)+1,3.4,-5,42);k(T('a2'),100,6,8,OX(1)+3,2.4,-.6,42);k(T('a3'),96,8,9,OX(1)+1,3.4,-5,42);k(T('a5'),106,6,8,OX(1)+3,2.4,-.6,42);k(T('a6'),80,10,9,OX(1)-.6,2.8,-2.6,42);k(T('a7'),94,6,8,OX(1)+1,3.5,-5,40);k(T('a8'),98,6,7.6,OX(1)+3,2.4,-.6,42);k(E('a9',.9),96,20,13,OX(1),2.2,-1,44);
 // 2
 kc(S('b1'),90,8,14,OX(2),2.6,8,44);k(E('b1'),80,10,12,OX(2),2.8,5,44);k(T('b2'),84,6,6.8,OX(2)+1.4,1.9,5,40);k(T('b3'),72,6,8,OX(2)-6.2,3.2,2.2,42);k(T('b4'),88,6,6.4,OX(2)+1.4,1.9,5,40);k(T('b5'),96,6,12,OX(2),2.4,-2,44);k(T('b6'),68,6,8.4,OX(2)-6.2,3.2,2.2,42);k(T('b7'),80,8,7,OX(2)+1,1.9,4.8,40);k(T('b8'),76,6,8,OX(2)-6.2,3.2,2.2,42);k(E('b8',.9),90,20,18,OX(2),3,-4,46);
 // 3
 kc(S('c1'),90,6,16,OX(3),3,4,44);k(E('c1'),84,10,12,OX(3),2.6,0,44);k(T('c2'),100,6,6.6,OX(3),2,0,40);k(T('c3'),30,8,9,OX(3),1.6,-.4,42);k(T('c4'),118,6,6,OX(3),2,0,40);k(T('c5'),62,8,10,OX(3)+5,3.2,1,42);k(T('c7'),72,8,9,OX(3)-1,1.8,-.2,42);k(T('c8'),96,10,8,OX(3),2,.2,42);k(E('c9',.9),90,20,20,OX(3),4,-6,48);
 // 4
 kc(S('d1'),92,4,22,OX(4),5,-4,48);k(E('d1'),86,8,18,OX(4),5,-3,46);k(T('d2'),60,6,7,OX(4)+.6,1.9,1.6,40);k(T('d3'),30,8,9,OX(4)+.6,2.2,1.2,42);k(T('d4'),64,6,6.6,OX(4)+.6,1.9,1.6,40);k(T('d5'),72,8,9,OX(4)-4,3,2,42);k(T('d6'),90,12,18,OX(4),4.6,-3,46);k(T('d7'),44,14,10,OX(4),2.6,.8,42);k(T('d8'),86,14,14,OX(4),3.4,0,46);k(E('d8',.9),94,20,17,OX(4),4,-2,48);
 // 5
 kc(S('e1'),92,8,12,OX(5),2.4,0,44);k(E('e1'),80,6,9,OX(5)+2,2,.4,42);k(T('e2'),116,6,6.2,OX(5)+1.4,1.9,.8,40);k(T('e3'),64,8,10,OX(5)-3.8,2.6,-2,42);k(T('e4'),116,6,6,OX(5)+1.4,1.9,.8,40);k(T('e5'),84,8,9,OX(5)+2.4,3.2,-2.2,42);k(T('e6',2),96,10,6,OX(5)+2,1.8,.6,40);k(T('e7'),72,6,5,OX(5)+2,1.9,.6,38);k(E('e8',.9),92,16,12,OX(5),2.6,0,44);
 // 6
 kc(S('f1'),90,30,13,OX(6),1,-.5,46);k(E('f1'),80,26,12,OX(6),1,-.5,46);k(T('f2'),118,6,6.4,OX(6)+5.6,1.9,2.4,40);k(T('f3'),92,14,12,OX(6),2.4,-1.5,44);k(T('f4'),120,6,6,OX(6)+5.6,1.9,2.4,40);k(T('f5'),88,6,11,OX(6),3.6,-3.4,44);k(T('f6'),70,34,11,OX(6),.8,-.5,46);k(T('f7'),100,22,10,OX(6),1,-.5,44);k(T('f8'),116,6,6.4,OX(6)+5.6,1.9,2.4,40);k(E('f9',.9),90,18,14,OX(6),2.4,-1,46);
 // 7
 kc(S('g1'),88,14,11,OX(7),1.6,0,44);k(E('g1'),96,12,10,OX(7),1.8,-.5,44);k(T('g2'),118,6,6.4,OX(7)+3.8,1.9,1.8,40);k(T('g3'),92,4,8,OX(7)+1.2,3.7,-5.6,42);k(T('g4'),70,8,8,OX(7)-5,3.2,-3,42);k(T('g5'),120,6,6.2,OX(7)+3.8,1.9,1.8,40);k(T('g6'),64,8,8.4,OX(7)-5,3.2,-3,42);k(T('g7'),92,16,9,OX(7),1.6,0,42);k(T('g8'),116,6,6.4,OX(7)+3.8,1.9,1.8,40);k(E('g9',.9),92,18,13,OX(7),2.6,-1,44);
 // 8
 kc(S('h1'),90,6,30,OX(8),6,-4,50);k(E('h1'),86,8,24,OX(8),6,-2,50);k(T('h2'),50,6,7,OX(8)+2.8,1.9,10,40);k(T('h3'),80,6,11,OX(8)-5,4.4,6,44);k(T('h4'),56,6,6.6,OX(8)+2.8,1.9,10,40);k(T('h5'),86,6,11.5,OX(8)-5,4.4,6,44);k(T('h6'),96,20,34,OX(8),4,0,52);k(T('h7'),46,8,7.4,OX(8)+2.8,1.9,10,40);k(T('h8'),92,4,20,OX(8),5,-4,48);k(E('h8',.9),88,6,16,OX(8),6,-6,48);
 // 9
 kc(S('i1'),92,10,10,OX(9),2.4,-1,44);k(E('i1'),88,8,9,OX(9),2.2,-1,42);k(T('i2'),116,6,6.4,OX(9)+3.4,1.9,1.2,40);k(T('i3'),90,4,7.6,OX(9)+1.2,3.5,-5.6,42);k(T('i4'),92,4,6.4,OX(9)+.6,3.2,-5.6,40);k(T('i5'),118,6,6.2,OX(9)+3.4,1.9,1.2,40);k(T('i6'),90,6,8,OX(9)+1.2,3.5,-5.6,42);k(T('i8'),110,8,7,OX(9)+3.4,1.9,1.2,40);k(T('i9'),88,14,12,OX(9),2.4,-1,44);k(E('i9',1),94,20,13,OX(9),2.6,-1,46);
 // 10
 kc(S('j1'),96,6,16,OX(10)-2,3,4,46);k(E('j1'),90,8,14,OX(10)-2,3,3,46);k(T('j2'),116,6,7,OX(10)+1,3,4.8,40);k(T('j3'),110,8,24,OX(10)-30,2.6,0,46);k(T('j4'),120,6,7,OX(10)+1,3,4.8,40);k(T('j5'),92,6,10,OX(10)+22,4.4,-5,44);k(T('j6'),86,6,10,OX(10)+22.4,4.4,-5,44);k(T('j7'),60,6,16,OX(10)+14,2.6,0,46);k(T('j8'),118,6,7,OX(10)+1,3,4.8,40);k(T('j9'),88,6,10,OX(10)+22,4.4,-5,44);k(T('j11'),95,6,9.6,OX(10)+22.4,4.4,-5,44);k(T('j12'),118,8,7,OX(10)+1,3,4.8,40);k(T('j13'),100,14,26,OX(10)+10,3,0,48);k(E('j14',1),92,20,34,OX(10)+20,4,-4,50);
 // 11
 kc(S('z1'),90,6,20,OX(11),4,0,48);k(T('z2'),88,10,14,OX(11),3,1,46);k(T('z3'),112,6,7.4,OX(11)+.6,2.2,3.2,40);k(T('z4'),100,6,8,OX(11)+.6,2.6,3.4,42);k(T('z5'),80,8,8,OX(11)+.4,2.6,3.4,42);k(T('z6'),94,16,16,OX(11),3.4,0,46);k(END,92,28,26,OX(11),6,-2,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('c1',2),E('c1'),'鈴','',()=>W2(3,0,4.6,-2.6),80,-1],[T('d1',1),E('d1'),'しめ縄','',()=>W2(4,-3,5.9,-2.6),90,-1],[T('b5',.5),E('b5'),'縁日','',()=>W2(2,-4.2,2.4,2.5),100,1],[T('j6',.5),E('j6'),'川崎の駅','',()=>W2(10,-6,3,6.3),100,1]];
 const titles=[[T('o3',2.2),E('o3',.4),'初詣クイズ','10問',250]];
 const Q=['a1','b1','c1','d1','e1','f1','g1','h1','i1','j1','z1'];const QN=['昔のお正月のお参り','川崎大師のお参りの日','二礼二拍手一礼','出雲大社の拍手','おみくじのはじまり','浅草寺の「凶」','おみくじはどこで？','明治神宮','「初詣」という言葉','初詣を広めた乗り物'];
 function hud(x,t){for(let i=0;i<10;i++){const a=T(Q[i],-.1),b=T(Q[i+1],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,`第${i+1}問`,64,140,44,{w:700,c:'#ffdc6b',st:8,a:kk,f:SERIF});tx(x,QN[i],64,192,30,{w:700,st:6,a:kk*.9})}
   const e=E(Q[i]),p=t-e;if(p>-.2&&p<3){const n=Math.ceil(3-Math.max(p,0)),kk=win(t,e-.2,e+3,.2,.2),z=1+.25*(1-((3-p)%1));x.save();x.globalAlpha=kk;x.fillStyle='rgba(0,8,20,.45)';x.beginPath();x.arc(1700,250,90,0,7);x.fill();x.strokeStyle='#ffdc6b';x.lineWidth=8;x.beginPath();x.arc(1700,250,90,-PI/2,-PI/2+PI*2*cl((3-p)/3));x.stroke();x.restore();tx(x,String(Math.max(1,n)),1700,250+34*z,96*z,{w:700,al:'center',c:'#fff',st:10,a:kk,f:SERIF})}}
  if(t>T('o1',1.2)&&t<T('o3')){const kk=win(t,T('o1',1.2),T('o3'),.3,.3);tx(x,'初詣を広めた',1480,330,58,{w:700,al:'center',st:10,a:kk});tx(x,'乗り物は？',1480,430,76,{w:700,al:'center',c:'#ffdc6b',st:10,a:kk,f:SERIF})}
  if(t>T('d3',.2)&&t<E('d4')){}
  if(t>T('j3',.2)&&t<E('j4',.6)){const kk=win(t,T('j3',.2),E('j4',.6),.3,.4);tx(x,'鉄道',960,420,170,{w:700,al:'center',c:'#ffdc6b',st:16,a:kk,f:SERIF})}
  if(t>T('f3')&&t<E('f4',.4)){const kk=win(t,T('f3'),E('f4',.4),.3,.3);tx(x,'約30枚',1500,400,110,{w:700,al:'center',c:'#ff6a5a',st:14,a:kk,f:SERIF});tx(x,'3枚に1枚が「凶」',1500,480,40,{w:700,al:'center',st:8,a:kk})}
  if(t>T('h3')&&t<E('h4',.4)){const kk=win(t,T('h3'),E('h4',.4),.3,.3);tx(x,'約100年前',1500,300,80,{w:700,al:'center',c:'#ffdc6b',st:12,a:kk,f:SERIF})}
  if(t>T('z2')&&t<E('z2',.5)){const kk=win(t,T('z2'),E('z2',.5),.3,.3);tx(x,'1885年 →'+' 2027年',960,380,80,{w:700,al:'center',c:'#ffe08a',st:12,a:kk,f:SERIF});tx(x,'約140年',960,470,56,{w:700,al:'center',st:10,a:kk})}
  if(t>T('e3')&&t<E('e5'))tx(x,'※人物はイメージです',1856,1060,22,{al:'right',a:.8});
  if((t>S('e1')&&t<S('f1')))tx(x,'※見やすさのため実物より大きく描いています',1856,1030,22,{al:'right',a:.8});
  if(t>S('g3')&&t<S('h1'))tx(x,'地図：国土地理院「地球地図日本」を加工して作成',1856,1062,20,{al:'right',a:.85});
  if(t>S('j5')&&t<S('z1'))tx(x,'※地図は略図です。駅名の看板はイメージです',1856,1062,20,{al:'right',a:.85});
  if(t>S('d1')&&t<S('e1'))tx(x,'※建物はイメージです',1856,1062,22,{al:'right',a:.8})}
 function hudV(x,t){if(t>S('g3')&&t<S('h1'))tx(x,'地図：国土地理院「地球地図日本」を加工して作成',1040,1290,20,{al:'right',a:.85});if(t>S('j5')&&t<S('z1'))tx(x,'※地図は略図です',1040,1290,22,{al:'right',a:.8});if(t>T('e3')&&t<E('e5'))tx(x,'※人物はイメージです',1040,1290,22,{al:'right',a:.8})}
 function thumb(x){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,0,1920,1080);tx(x,'初詣を広めたのは',960,250,120,{al:'center',w:700,f:SERIF,st:22,c:'#fff'});tx(x,'神社じゃない！？',960,440,150,{al:'center',w:700,f:SERIF,st:24,c:'#ffdc6b'});tx(x,'凶が3割・出雲は4拍手…初詣クイズ10問',960,1000,54,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
