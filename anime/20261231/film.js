// 12/31 映画版「除夜の鐘と大みそかの夜を10のステップで深掘り」 大みそかの夕方 → 夜の家 → お寺 → 昭和の茶の間 → 0時
import * as K from 'film/props.js';import {person} from 'film/taro.js';import {hash,ss,mix,win,cl,V3} from 'film/core.js';import {tx} from 'film/hudkit.js';import JP from './jp.json';
const PI=Math.PI,{THREE}=K;
const face=(dx,dz)=>Math.atan2(-dz,dx);
const D=(g,c,m=[0,.25,0,0],q)=>K.deco(K.xf(g,q||{}),[c,m]);const M=(L,o)=>K.mesh(K.merge(L),K.mat(o));
const SANS='"Noto Sans CJK JP"',SERIF='"Noto Serif CJK JP"';
function T2(x,s,X,Y,sz,o={}){x.save();x.font=`${o.w||700} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'center';x.textBaseline='middle';x.globalAlpha*=o.a??1;if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'#fff';x.strokeText(s,X,Y)}x.fillStyle=o.c||'#222';x.fillText(s,X,Y);x.restore()}
function paper(x,w,h,c='#fbf4e2',e='#7a4a2a'){x.fillStyle=c;x.beginPath();x.roundRect(.04,.04,w-.08,h-.08,.12);x.fill();x.lineWidth=.06;x.strokeStyle=e;x.stroke()}
function live(w,h,draw,o){const b=K.board(w,h,draw,o);let last='';b.userData.set=(...a)=>{const k=JSON.stringify(a.map(v=>typeof v=='number'?Math.round(v*60)/60:v));if(k!=last){last=k;b.userData.redraw(...a)}};return b}
function mixc(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(u)).toString(16).padStart(2,'0')).join('')}
// ---- 小物 ----
// 屋根（棟がx方向）
function roofG(w,d,h){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(0,h);s.lineTo(d/2,0);s.lineTo(-d/2,0);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.deleteAttribute('uv');g.translate(0,0,-w/2);g.rotateY(PI/2);return g}
// 梵鐘（上が原点、下へ伸びる。高さ2.4）
function bellParts(){const H=2.4,R=u=>.5+.18*u+.1*ss(.82,1,u);const body=K.grid(28,48,(u,v)=>{const a=v*PI*2,r=R(u);return[Math.cos(a)*r,-u*H,Math.sin(a)*r]},true);
 const L=[K.deco(body,(p)=>[K.lerpC(0x5a4a2e,0x3a3a2a,.5+.5*Math.sin(p.y*3)),[.02,1.1,0,0]]),D(K.xf(K.ball(.5,28,14),{s:[1,.35,1]}),0x4a3e28,[.02,1.1,0,0]),D(K.tor(.2,.07,8,20),0x4a3e28,[.02,1,0,0],{p:[0,.32,0]})];
 for(const u of[.05,.5,.92])L.push(D(K.tor(R(u)+.01,.025,6,48),0x6a5a38,[.02,1,0,0],{p:[0,-u*H,0],r:[PI/2,0,0]}));
 for(let i=0;i<4;i++){const a=i/4*PI*2;L.push(D(K.box(.05,H*.42,.05),0x6a5a38,[.02,1,0,0],{p:[Math.cos(a)*(R(.25)+.01),-H*.26,Math.sin(a)*(R(.25)+.01)],r:[0,-a,0]}))}
 // 撞座（つくところ）
 for(const s of[1,-1])L.push(D(K.cyl(.13,.13,.04,20),0x7a6a40,[.03,1,0,0],{p:[s*(R(.68)+.01),-.68*H,0],r:[0,0,PI/2]}));
 const bumps=[];for(let i=0;i<4;i++){const a0=i/4*PI*2+PI/4;for(let r=0;r<5;r++)for(let c=0;c<5;c++){const u=.08+r*.06,a=a0+(c-2)*.13,rr=R(u)+.02;bumps.push(D(K.ball(.035,8,6),0x7a6a40,[.02,1,0,0],{p:[Math.cos(a)*rr,-u*H,Math.sin(a)*rr]}))}for(const q of[-1,1])bumps.push(D(K.ball(.035,8,6),0x7a6a40,[.02,1,0,0],{p:[Math.cos(a0+q*.42)*(R(.15)+.02),-.15*H,Math.sin(a0+q*.42)*(R(.15)+.02)]}))}
 return{body:M(L),bumps:M(bumps),H,R}}
function bonsho(){const g=new THREE.Group(),p=bellParts();g.add(p.body,p.bumps);g.userData.bumps=p.bumps;return g}
function shumoku(len=2.2,r=.17){return M([D(K.cyl(r,r,len,16),0x9a7a4a,[0,.3,0,0],{r:[0,0,PI/2]}),D(K.tor(r+.01,.03,6,16),0x5a3a22,[0,.2,0,0],{p:[len*.3,0,0],r:[0,PI/2,0]}),D(K.tor(r+.01,.03,6,16),0x5a3a22,[0,.2,0,0],{p:[-len*.3,0,0],r:[0,PI/2,0]})],{pat:K.PAT.wood})}
// 鐘楼  w=柱の間  h=はりの高さ
function shoro(w=3.4,h=4.8){const L=[D(K.box(w+1.6,.5,w+1.6),0x8a8478,[0,.1,0,0],{p:[0,.25,0]})],W=[];for(const a of[1,-1])for(const b of[1,-1])W.push(D(K.cyl(.14,.16,h,12),0x7a3a22,[0,.3,0,0],{p:[a*w/2,.5+h/2,b*w/2]}));for(const b of[1,-1]){W.push(D(K.box(w+.6,.24,.24),0x6a3220,[0,.3,0,0],{p:[0,.5+h,b*w/2]}));W.push(D(K.box(.24,.24,w+.6),0x6a3220,[0,.3,0,0],{p:[b*w/2,.5+h,0]}))}W.push(D(K.box(w+.4,.3,.3),0x5a2a18,[0,.3,0,0],{p:[0,.5+h-.15,0]}));
 const R=[D(roofG(w+2.4,w+2.4,1.5),0x2f3238,[0,.3,0,0],{p:[0,.5+h+.25,0]}),D(K.box(w+2.6,.2,w+2.6),0x2a2c30,[0,.3,0,0],{p:[0,.5+h+.2,0]})];const g=new THREE.Group();g.add(M(L,{pat:K.PAT.stone}),M(W,{pat:K.PAT.wood}),M(R));return g}
function gate(w=7,h=5){const W=[];for(const a of[-1,-.33,.33,1])for(const b of[1,-1])W.push(D(K.cyl(.2,.22,h,14),0x9a3a22,[0,.3,0,0],{p:[a*w/2,h/2,b*1.1]}));W.push(D(K.box(w+.8,.4,2.8),0x7a3020,[0,.3,0,0],{p:[0,h,0]}));const R=[D(roofG(w+3,4.6,1.8),0x2f3238,[0,.3,0,0],{p:[0,h+.2,0]}),D(K.box(w+3.2,.25,4.8),0x2a2c30,[0,.3,0,0],{p:[0,h+.2,0]})];const g=new THREE.Group();g.add(M(W,{pat:K.PAT.wood}),M(R));return g}
function hall(w=12,d=8,h=4){const g=new THREE.Group();g.add(M([D(K.box(w,h,d),0xe8dcc0,[0,.05,0,0],{p:[0,h/2+.6,0]}),D(K.box(w+1,.6,d+1),0x8a8478,[0,.1,0,0],{p:[0,.3,0]})],{pat:K.PAT.plaster}));const W=[];for(let i=0;i<7;i++)W.push(D(K.box(.3,h,.3),0x7a3a22,[0,.3,0,0],{p:[-w/2+i*w/6,h/2+.6,d/2+.05]}));for(let i=0;i<6;i++)W.push(D(K.box(w/6-.4,h*.6,.06),0xffe2a0,[.5,.1,0,0],{p:[-w/2+w/12+i*w/6,h*.4+.6,d/2+.06]}));g.add(M(W,{pat:K.PAT.wood}));g.add(M([D(roofG(w+3,d+4,3.2),0x2f3238,[0,.3,0,0],{p:[0,h+.6,0]})]));return g}
function radio(){return M([D(K.rbox(1.5,1.1,.7,.12),0x6a3a1a,[0,.6,0,0]),D(K.cyl(.32,.32,.04,28),0x3a2a18,[0,.1,0,0],{p:[-.28,.62,.36],r:[PI/2,0,0]}),D(K.box(.4,.18,.04),0xffd890,[.7,.2,0,0],{p:[.42,.78,.36]}),D(K.cyl(.08,.08,.08,14),0x2a1a10,[0,.4,0,0],{p:[.3,.36,.38],r:[PI/2,0,0]}),D(K.cyl(.08,.08,.08,14),0x2a1a10,[0,.4,0,0],{p:[.56,.36,.38],r:[PI/2,0,0]})],{pat:K.PAT.wood})}
function oldtv(){return M([D(K.rbox(1.6,1.3,1.2,.14),0x4a3a2a,[0,.5,0,0]),D(K.rbox(1.1,.85,.06,.12),0x9ab8c8,[.6,.6,0,0],{p:[-.12,.22,.6]}),D(K.cyl(.07,.07,.1,12),0x1a1a1a,[0,.4,0,0],{p:[.6,.9,.6],r:[PI/2,0,0]}),D(K.cyl(.02,.02,1.2,6),0x9a9a9a,[0,.6,0,0],{p:[-.2,1.7,0],r:[0,0,.5]}),D(K.cyl(.02,.02,1.2,6),0x9a9a9a,[0,.6,0,0],{p:[.2,1.7,0],r:[0,0,-.5]})],{pat:K.PAT.wood})}
function kotatsu(){const L=[D(K.rbox(3.4,.5,3.4,.25),0xc8504a,[0,.1,0,0],{p:[0,.35,0]}),D(K.rbox(3.0,.12,3.0,.1),0x8a5a32,[0,.6,0,0],{p:[0,.9,0]})];for(let i=0;i<4;i++)L.push(D(K.xf(K.ball(.3,16,10),{s:[1,.85,1]}),0xf08a1c,[0,.6,0,0],{p:[-.3+(i%2)*.45,1.25,-.2+(i>>1)*.4]}));L.push(D(K.cyl(.75,.7,.12,28),0x3a5a8a,[0,.4,0,0],{p:[0,1.03,0]}));return M(L,{pat:K.PAT.cloth})}
function orb(){const g=new THREE.Group();g.add(M([D(K.ball(.28,24,16),0xfff0b0,[1,.1,0,0])]));const r=M([D(K.ball(.5,24,16),0xffd870,[.45,0,0,0])]);r.scale.setScalar(.9);g.add(r);g.userData.r=r;return g}
function ring(r,c=0xffe08a,th=.04,e=.35){return M([D(K.tor(r,th,6,80),c,[e,0,0,0],{r:[PI/2,0,0]})])}
function rope(a,b,sag,r=.06,col=0xd9c27a){const P=[];for(let i=0;i<=8;i++){const u=i/8;P.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-Math.sin(u*PI)*sag,mix(a[2],b[2],u)])}return K.deco(K.tube(P,r,8,40),[col,[0,.2,0,0]])}
function elephant(x,X,Y,s,a=1){x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(s,s);x.fillStyle='#8a9aa8';x.beginPath();x.ellipse(0,0,.5,.32,0,0,7);x.fill();x.beginPath();x.ellipse(.48,-.12,.22,.2,0,0,7);x.fill();x.fillRect(.6,-.05,.08,.38);for(const q of[-.32,-.12,.12,.3])x.fillRect(q,.15,.12,.3);x.fillStyle='#6a7a88';x.beginPath();x.ellipse(.36,-.12,.12,.16,0,0,7);x.fill();x.restore()}
// 日本地図（ラジオで広まる）
const ms=3.4/640;
function drawJP(x,w,h,u){x.fillStyle='#14304f';x.fillRect(0,0,w,h);x.save();x.translate(1.5,.1);x.scale(ms,ms);
 for(const q of JP.P){const d=Math.hypot(q.c[0]-463,q.c[1]-311)/520,k=ss(d,d+.12,u);x.fillStyle=mixc('#3a5478','#ffd36a',k);x.strokeStyle='rgba(10,20,40,.7)';x.lineWidth=1.2;for(const g of q.r){x.beginPath();g.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();x.stroke()}}
 for(let i=0;i<3;i++){const r=((u*3+i/3)%1)*520;x.globalAlpha=(1-r/520)*ss(0,.05,u)*(u<1?1:0);x.strokeStyle='#ffe9a8';x.lineWidth=5;x.beginPath();x.arc(463,311,r,0,7);x.stroke()}x.globalAlpha=1;x.fillStyle='#ff6a4a';x.beginPath();x.arc(463,311,10,0,7);x.fill();x.restore()}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const monk=()=>person({hat:'none',hairStyle:'bald',skin:0xf2c094,shirt:0x2a2a30,pants:0x2a2a30,shoe:0xe8e4da});const grandpa=()=>person({hat:'none',hair:0xb8b2a8,shirt:0x4a5a4a,pants:0x3a3a3a});const mom=()=>person({hairStyle:'bun',hair:0x2a1a12,shirt:0x7a4a6a,pants:0x3a3a4a,hat:'none'});
 const coat={shirt:0x2a5a9a,pants:0x2b3550,cap:0xf0e6d6,band:0xb3231c};
 const snowyard=(g,o={})=>{g.add(K.ground(180,0xe9eef6,0xc4d2e2,'snow',o.hill??1));for(let i=0;i<12;i++){const t=K.pine(6+hash(i)*3,i+2);const a=hash(i+1)*PI+PI*1.05,r=16+hash(i+2)*12;t.position.set(Math.cos(a)*r,0,Math.sin(a)*r*.7-8);g.add(t)}H['sn'+o.k]=K.petals(220,0xffffff);g.add(H['sn'+o.k])};
 // ===== 0 大みそかの夕方・家の前 =====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:['sunset','night',0],shadow:{c:[0,1,0],r:14},build(g){g.add(K.ground(170,0xd8dee8,0xaab8c8,'snow',1));const h=K.house(8,4.5,3.4,{wall:0xf2e6cc,roof:0x3a4250});h.position.set(-2,0,-5);g.add(h);
   for(let i=0;i<6;i++){const t=K.pine(4.5+hash(i)*2.5,i);t.position.set([-12,-9,7.5,10,-15,14][i],0,-6-hash(i+4)*5);g.add(t)}const m=K.mountain(70,30);m.position.set(30,-2,-140);g.add(m);
   const tp=new THREE.Group();const hl=hall(10,7,3.6);tp.add(hl);const sr=shoro(3,4);sr.position.set(10,0,2);tp.add(sr);tp.position.set(-34,4,-62);tp.rotation.y=.3;g.add(tp);H.tl0=K.lantern();H.tl0.position.set(-26,6,-56);g.add(H.tl0);
   for(let i=0;i<5;i++){const q=K.cloud(2.6+hash(i)*2,i*9);q.position.set(-50+i*22,24+hash(i)*8,-80);g.add(q)}
   const t=person(coat);t.g.position.set(3,0,2.4);g.add(t.g);H.t0=t;H.r0=ring(1,0xb8a060,.05,.3);g.add(H.r0)},
  update(t){c.G.uP1.value.set(-26,6,-55);c.G.uC1.value.set(1.4,.8,.3);const r=((t-T('o1',.4))/3)%1;H.r0.visible=t>T('o1',.4);H.r0.position.set(-30,8,-58);H.r0.scale.setScalar(.5+r*18);
   H.t0.g.rotation.y=mix(face(1,.4),face(-1,-1.2),ss(T('o1',.5),T('o1',2.2),t))+win(t,T('o3'),E('o4'),.6,.6)*1.4;
   H.t0.set(t,{talk:talk('T'),sup:win(t,T('o2',-.1),E('o2',.5),.15,.3)*.9,arm:[{up:win(t,T('o2'),E('o2',.3),.15,.3)*2.2+win(t,T('o4'),E('o4',.3),.2)*2.8,out:.3},{up:win(t,T('o1',2),E('o1'),.3)*1.5,out:.2,bend:.4}],look:win(t,T('o1',2),E('o1'),.4)*.3,hop:win(t,T('o4'),E('o4'),.1,.3)*.2*Math.abs(Math.sin((t-T('o4'))*7))})}});
 // ===== 1 和室・こよみ =====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xd8c8a0}));g.add(K.table(4,2.6,1.1));
   H.cal=live(5.6,3.6,(x,w,h,s,u)=>{paper(x,w,h);x.fillStyle='#b3231c';x.fillRect(.1,.1,w-.2,.8);T2(x,'12月',w/2,.5,.5,{c:'#fff',f:SERIF});const ds=[27,28,29,30,31],cw=(w-.4)/5;ds.forEach((d,i)=>{const X=.2+i*cw,Y=1.05,hh=1.5;const on=(s>=1&&d==30)||(s>=2&&d==31);x.fillStyle=on?'#ffe08a':'#fff';x.fillRect(X+.05,Y,cw-.1,hh);x.strokeStyle='#7a4a2a';x.lineWidth=.04;x.strokeRect(X+.05,Y,cw-.1,hh);T2(x,String(d),X+cw/2,Y+.6,.7,{c:d==31?'#b3231c':'#2a1a12',f:SERIF})});
    if(s==1){T2(x,'三十日（みそか）',w/2,3.05,.5,{c:'#b3231c',f:SERIF,a:u})}if(s==2){T2(x,'31日も「みそか」',w/2,3.05,.46,{c:'#b3231c',f:SERIF,a:u})}if(s==3){T2(x,'月の終わりの日 ＝ みそか',w/2,3.05,.42,{c:'#2a5f8a',a:u})}if(s==4){T2(x,'大みそか ／ 大つごもり',w/2,3.05,.46,{c:'#b3231c',f:SERIF,a:u})}},{bright:.62});H.cal.position.set(1.6,3.1,-5.55);g.add(H.cal);
   H.moon=live(4.2,2.6,(x,w,h,u)=>{x.fillStyle='#0f1a33';x.beginPath();x.roundRect(0,0,w,h,.15);x.fill();T2(x,'月の終わりごろ、月は…',w/2,.35,.26,{c:'#cfe2ff'});for(let i=0;i<5;i++){const X=.55+i*.78,Y=1.35,r=.3,ph=i/4;x.fillStyle='#253050';x.beginPath();x.arc(X,Y,r,0,7);x.fill();if(i<4){x.save();x.beginPath();x.arc(X,Y,r,0,7);x.clip();x.fillStyle=mixc('#253050','#fff4c8',ss(i/5,i/5+.2,u*1.2));x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle='#253050';x.beginPath();x.arc(X+r*2*(1-ph)*.55+ph*0,Y,r,0,7);x.fill();x.restore()}}T2(x,'見えなくなる → 月隠り（つごもり）',w/2,2.2,.24,{c:'#ffe08a',a:ss(.7,1,u)})},{bright:.8});H.moon.position.set(-3.2,2.6,-1);H.moon.rotation.y=.5;g.add(H.moon);
   const t=person({shirt:0x3a7a5a});t.g.position.set(3.4,0,1.2);g.add(t.g);H.t1=t;const m=mom();m.g.position.set(-1.6,0,-2.4);g.add(m.g);H.m1=m},
  update(t,lt){c.G.uP1.value.set(OX(1),3.5,1);const dim=ss(T('a8',.5),E('a8',.6),t);c.G.uC1.value.set(.6*(1-dim),.5*(1-dim),.3*(1-dim));
   const st=t<T('a1',2.5)?0:t<T('a2')?1:t<T('a3')?2:t<T('a4')?3:4,bs=[0,T('a1',2.5),T('a2'),T('a3'),T('a4')][st];H.cal.userData.set(st,ss(bs,bs+.8,t));
   const mv=win(t,T('a6',-.5),E('a7',.6),.6,.6);H.moon.visible=mv>.02;H.moon.scale.setScalar(mv+.001);H.moon.userData.set(ss(T('a6',1.5),T('a6',6),t));
   H.t1.g.rotation.y=mix(face(-.6,-1),face(-1,-.2),win(t,T('a5',-.5),E('a7'),.5,.5));H.t1.set(t,{talk:talk('T'),sup:win(t,T('a2',-.1),E('a2',.4),.15,.3)*.8+win(t,T('a5',-.1),E('a5',.3),.15,.3)*.5,arm:[{up:win(t,T('a2'),E('a2',.3),.2)*2.0,out:.2,bend:.3},{up:win(t,T('a7'),E('a7',.3),.2)*1.6,bend:1.2}],look:win(t,T('a1'),E('a4'),.5)*.4});
   H.m1.g.rotation.y=face(1,.6);H.m1.set(t,{arm:[{up:win(t,T('a1',.5),E('a4'),.5)*1.4,out:.2,bend:.2},null],look:.3})}});
 // ===== 2 夜の茶の間・こたつ =====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:['room','studio',.55],shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xc8b48c}));g.add(kotatsu());
   H.win2=K.board(3.4,2.4,(x,w,h)=>{x.fillStyle='#0a1430';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,.8)';x.fillRect(hash(i)*w,hash(i+40)*h*.7,.03,.03)}x.fillStyle='#1a2440';x.fillRect(0,h*.75,w,h*.25);x.strokeStyle='#6b4a2e';x.lineWidth=.08;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke()},{bright:.9});H.win2.position.set(-5.4,3.2,-5.5);g.add(H.win2);
   H.clk=live(1.6,1.6,(x,w,h,hm)=>{x.fillStyle='#fdf6e3';x.beginPath();x.arc(w/2,h/2,.75,0,7);x.fill();x.strokeStyle='#5a3a22';x.lineWidth=.08;x.stroke();for(let i=0;i<12;i++){const a=i/12*PI*2;x.fillStyle='#333';x.fillRect(w/2+Math.cos(a)*.6-.02,h/2+Math.sin(a)*.6-.02,.04,.04)}const hh=hm/60%12/12*PI*2-PI/2,mm=hm%60/60*PI*2-PI/2;x.strokeStyle='#222';x.lineWidth=.07;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.cos(hh)*.38,h/2+Math.sin(hh)*.38);x.stroke();x.lineWidth=.04;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.cos(mm)*.58,h/2+Math.sin(mm)*.58);x.stroke()},{alpha:1,bright:.75});H.clk.position.set(2.2,4.3,-5.5);g.add(H.clk);
   H.orb2=orb();g.add(H.orb2);H.sign2=live(4.4,2.2,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#7a2a2a');if(s=='jo'){T2(x,'除夜',w/2,.8,.8,{c:'#b3231c',f:SERIF});T2(x,'古い年を除く夜',w/2,1.65,.38,{a:u})}else{T2(x,'年籠り（としごもり）',w/2,.75,.46,{c:'#b3231c',f:SERIF});T2(x,'神社にこもって年神様を待つ',w/2,1.55,.32,{a:u})}},{bright:.66});H.sign2.position.set(-1,3.4,-5.5);g.add(H.sign2);
   const mk=w=>{const t=person({hat:'none',shirt:0x3a5a8a,hair:w?0xf4f2ee:0x2a1a12});t.g.position.set(2.6,0,1.6);g.add(t.g);return t};H.t2=mk(0);H.t2w=mk(1);const gp=grandpa();gp.g.position.set(-2.8,0,1.4);g.add(gp.g);H.g2=gp},
  update(t){c.G.uP1.value.set(OX(2),2.6,0);c.G.uC1.value.set(1.0,.55,.25);H.clk.userData.set(Math.round(mix(22*60+5,23*60+15,ss(S('b1'),S('c1'),t))));
   const ob=ss(T('b2',2),T('b2',5),t);H.orb2.position.set(-5.4,mix(7,3.3,ob)+Math.sin(t*1.4)*.06,-5.2);H.orb2.visible=ob>0&&t<E('b4');H.orb2.userData.r.scale.setScalar(.9+.1*Math.sin(t*3));
   const sg=t<T('b4',-.2)?'jo':'ko';H.sign2.userData.set(sg,sg=='jo'?ss(T('b1',2),T('b1',3.5),t):ss(T('b4',1.5),T('b4',3),t));H.sign2.visible=win(t,T('b1',.3),E('b4',.5),.3,.3)>0;
   const wh=t>T('b5',3.4)&&t<E('b6',.3);H.t2.g.visible=!wh;H.t2w.g.visible=wh;
   for(const q of[H.t2,H.t2w]){q.g.rotation.y=face(-.8,-.6)+win(t,T('b6'),E('b6'),.2)*.8;q.set(t,{talk:talk('T'),sup:win(t,T('b3',-.1),E('b3',.4),.15,.3)*.6+win(t,T('b6',-.1),E('b6',.4),.1,.3),arm:[{up:win(t,T('b6'),E('b6',.3),.15)*2.8+win(t,T('b8'),E('b8',.3),.2)*2.8,out:.4},{up:win(t,T('b6'),E('b6',.3),.15)*2.8+(t<T('b1',4)?Math.max(0,Math.sin((t-T('b1'))*1.2))*2.2:0),out:.4,bend:.8}],look:.2,hop:win(t,T('b8'),E('b8'),.1,.3)*.25*Math.abs(Math.sin((t-T('b8'))*7))})}
   H.g2.g.rotation.y=face(1,.3);H.g2.set(t,{arm:[{up:win(t,T('b5'),E('b5'),.4)*1.6,bend:.3},null],nod:win(t,T('b7'),E('b7'),.3)*.12*Math.sin(t*5),look:-.1})}});
 // ===== 3 寺の山門・夜（雪） =====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'night',shadow:{c:[0,2,0],r:16},build(g){snowyard(g,{k:3});const gt=gate(7,5);gt.position.set(0,0,-4);g.add(gt);const hl=hall(12,8,4);hl.position.set(0,0,-24);g.add(hl);
   g.add(M([D(K.box(2.2,.06,26),0x9a948a,[0,.1,0,0],{p:[0,.03,4]})],{pat:K.PAT.stone}));for(let i=0;i<6;i++){const l=K.lantern(0xf0d8a0);l.scale.setScalar(.8);l.position.set((i%2?1:-1)*2.4,1.3,8-(i>>1)*5);g.add(l)}
   H.map3=live(6,3.6,(x,w,h,u,v,k)=>{paper(x,w,h,'#f6efd8','#6b4a2e');x.fillStyle='#d9c79a';x.beginPath();x.moveTo(.3,.6);x.lineTo(2.8,.5);x.lineTo(3.2,1.6);x.lineTo(2.6,3.2);x.lineTo(.3,3.1);x.closePath();x.fill();x.fillStyle='#e6b8a0';x.beginPath();x.moveTo(4.6,.6);x.lineTo(5.1,.9);x.lineTo(4.9,1.7);x.lineTo(4.2,2.5);x.lineTo(3.9,2.4);x.lineTo(4.5,1.6);x.closePath();x.fill();T2(x,'中国（宋）',1.5,1.9,.36,{c:'#5a3a22'});T2(x,'日本',4.6,2.8,.34,{c:'#b3231c'});
    if(u>0){x.strokeStyle='#b3231c';x.lineWidth=.08;x.setLineDash([.15,.1]);x.beginPath();x.moveTo(2.6,1.7);const e=Math.min(1,u);x.quadraticCurveTo(3.6,1.0,mix(2.6,4.4,e),mix(1.7,1.8,e));x.stroke();x.setLineDash([]);if(u>=1)T2(x,'鎌倉時代',3.6,.85,.32,{c:'#b3231c'})}
    if(v>0){x.fillStyle='rgba(255,250,235,.94)';x.fillRect(.2,.2,w-.4,h-.4);T2(x,'朝に108回',w/2,1.2,.5,{c:'#2a1a12',a:v});T2(x,'夕方に108回',w/2,2.2,.5,{c:'#2a1a12',a:v});T2(x,'（毎日）',w/2,2.95,.3,{c:'#7a5a3a',a:v})}
    if(k>0){x.fillStyle='rgba(255,250,235,.96)';x.fillRect(.2,.2,w-.4,h-.4);T2(x,'室町時代',w/2,1.0,.46,{c:'#5a3a22',a:k});T2(x,'大みそかの行事に',w/2,1.9,.44,{c:'#b3231c',a:k});T2(x,'でも、主に禅のお寺で',w/2,2.8,.34,{c:'#2a1a12',a:k})}},{bright:.75});H.map3.position.set(5.6,3.4,2);H.map3.rotation.y=-.6;g.add(H.map3);
   g.add(M([D(K.box(.2,2.2,.2),0x6b4a2e,[0,.2,0,0],{p:[4.0,1.1,3.0]}),D(K.box(.2,2.2,.2),0x6b4a2e,[0,.2,0,0],{p:[7.2,1.1,.8]})],{pat:K.PAT.wood}));
   const t=person(coat);g.add(t.g);H.t3=t},
  update(t){c.G.uP1.value.set(OX(3),2.5,6);c.G.uC1.value.set(1.4,.9,.45);H.sn3.userData.fall(t,V3(OX(3),5,2),[24,12,20],.7);const wk=ss(S('c1'),T('c2'),t);H.t3.g.position.set(0.6,0,mix(12,4.6,wk));H.t3.g.rotation.y=mix(face(0,-1),face(1,-.4),ss(T('c2',-.6),T('c2'),t));
   H.map3.visible=t>T('c2',-.4);H.map3.userData.set(ss(T('c2',1),E('c3'),t),win(t,T('c5',.5),E('c6',.4),.4,.4),ss(T('c7',.3),T('c7',1.3),t));
   H.t3.set(t,{walk:t<T('c2')?1:0,talk:talk('T'),sup:win(t,T('c6',-.1),E('c6',.4),.15,.3)*.9,arm:[{up:win(t,T('c6'),E('c6',.3),.15)*2.6+Math.sin(t*12)*.3*win(t,T('c6'),E('c6'),.1),out:.3},{up:win(t,T('c4'),E('c4'),.2)*1.4,bend:1.2}],look:win(t,T('c2'),E('c3'),.5)*.6})}});
 // ===== 4 鐘楼で梵鐘を見る =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:'night',shadow:{c:[0,2,0],r:12},build(g){snowyard(g,{k:4,hill:.4});const sr=shoro(3.4,4.8);g.add(sr);H.b4=bonsho();H.b4.position.set(0,5.0,0);g.add(H.b4);
   H.sm4=shumoku();g.add(H.sm4);
   // 西洋の鐘（くらべる）
   H.wb=new THREE.Group();const wbg=K.grid(20,40,(u,v)=>{const a=v*PI*2,r=.25+.35*u*u;return[Math.cos(a)*r,-u*1.0,Math.sin(a)*r]},true);H.wb.add(M([K.deco(wbg,[0xd8a83a,[.05,1.4,0,0]])]));H.cl=new THREE.Group();H.cl.add(M([D(K.cyl(.025,.025,.7,6),0x6a5a3a,[0,.4,0,0],{p:[0,-.35,0]}),D(K.ball(.1,12,8),0x6a5a3a,[0,.6,0,0],{p:[0,-.75,0]})]));H.wb.add(H.cl);g.add(H.wb);
   g.add(M([D(K.box(.12,3,.12),0x6b4a2e,[0,.2,0,0],{p:[-5.6,1.5,1]}),D(K.box(.12,3,.12),0x6b4a2e,[0,.2,0,0],{p:[-3.6,1.5,1]}),D(K.box(2.3,.12,.12),0x6b4a2e,[0,.2,0,0],{p:[-4.6,3,1]})],{pat:K.PAT.wood}));
   for(let i=0;i<4;i++){const l=K.lantern(0xf0d8a0);l.scale.setScalar(.7);l.position.set((i%2?1:-1)*3.6,1.1,4-(i>>1)*7);g.add(l)}
   const t=person(coat);t.g.position.set(3.4,0,3.4);g.add(t.g);H.t4=t},
  update(t){c.G.uP1.value.set(OX(4)+1,3.5,3);c.G.uC1.value.set(1.3,.85,.45);H.sn4.userData.fall(t,V3(OX(4),5,2),[20,12,16],.6);
   const wv=win(t,T('d2',-.3),E('d2',1.2),.5,.5);H.wb.visible=wv>.02;H.wb.position.set(-4.6,2.9,1);H.wb.scale.setScalar(wv+.001);const sw=Math.sin(t*4)*.5*wv;H.wb.rotation.z=sw*.4;H.cl.rotation.z=-sw*.7;
   // 撞木：d3で引いて、つく
   const pull=ss(T('d3',1.0),T('d3',2.6),t)*(1-ss(T('d3',2.6),T('d3',2.9),t)),hit=t>T('d3',2.9)?Math.exp(-(t-T('d3',2.9))*1.5):0;H.sm4.position.set(1.78+pull*1.4,3.37,0);H.sm4.rotation.z=pull*.05;
   H.b4.rotation.z=Math.sin((t-T('d3',2.9))*14)*.01*hit;const bp=win(t,T('d5',.5),E('d7'),.3,.5);H.b4.userData.bumps.scale.setScalar(1+.6*bp*(.5+.5*Math.sin(t*6)));
   H.t4.g.rotation.y=face(-.8,-.8);H.t4.set(t,{talk:talk('T'),sup:win(t,T('d4',-.1),E('d4',.4),.15,.3)*.6+win(t,T('d7',-.1),E('d7',.4),.15,.3),arm:[{up:win(t,T('d4'),E('d4'),.2)*1.6+win(t,T('d7'),E('d7',.3),.15)*2.6,out:.3,bend:.4},{up:win(t,T('d5'),E('d6'),.4)*1.8,bend:.2}],look:.5})}});
 // ===== 5 スタジオ・煩悩の数 =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){g.add(M([D(K.xf(K.cyl(6,6.2,.3,64),{p:[0,-.15,0]}),0x3a2a5a,[0,.8,0,0])]));
   H.bd5=live(7,3.4,(x,w,h,s,u)=>{x.fillStyle='#fbf4e2';x.beginPath();x.roundRect(0,0,w,h,.15);x.fill();const row=(L,Y,c,a)=>L.forEach((q,i)=>{const X=w/2+(i-(L.length-1)/2)*.98;x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.arc(X,Y,.36,0,7);x.fill();T2(x,q,X,Y+.02,q.length>1?.24:.36,{c:'#fff'});x.globalAlpha=1});
    if(s<5)row(['目','耳','鼻','舌','体','心'],.65,'#5a6ab0',1);if(s>=1&&s<5)row(['好き','嫌い','中'],1.5,'#d0702a',u||1);if(s>=2&&s<5){row(['清','汚'],2.3,'#2a8a6a',1);T2(x,'6×3×2 ＝ 36',w/2,3.0,.4,{c:'#2a1a12'})}if(s>=3){x.fillStyle='rgba(251,244,226,.96)';x.fillRect(0,0,w,h);row(['過去','現在','未来'],.9,'#8a4ab0',1);T2(x,'36 × 3 ＝ 108',w/2,2.2,.8,{c:'#b3231c',f:SERIF,a:s>=4?1:.25})}},{bright:.7});H.bd5.position.set(0,3.6,-2);g.add(H.bd5);
   H.dots=[];const dg=D(K.ball(.13,10,8),0xffd36a,[.8,.3,0,0]),dm=K.mat();for(let i=0;i<108;i++){const m=K.mesh(dg,dm);g.add(m);H.dots.push(m)}
   const t=person();t.g.position.set(4.6,0,1.6);g.add(t.g);H.t5=t},
  update(t){const n=t<T('e3')?0:t<T('e4')?6:t<T('e4',3.4)?18:t<T('e5')?36:t<T('e5',3.5)?36:108;const st=t<T('e4')?0:t<T('e4',3.4)?1:t<T('e5')?2:t<T('e5',3.5)?3:4;H.bd5.userData.set(st,1);H.bd5.visible=t>T('e3',-.4);
   const sc=ss(T('e7',-.2),E('e8'),t);H.dots.forEach((m,i)=>{const on=i<n;m.visible=on;const r=i%12,q=Math.floor(i/12);const X=(r-5.5)*.42,Y=.4+q*.18,Z=1.4+(q%2)*.2;const fl=sc*(hash(i)*2-1);m.position.set(X+fl*3,Y+sc*(1+hash(i+3)*4),Z+fl);m.scale.setScalar(on?(1-sc)*(1+.15*Math.sin(t*4+i))+.001:.001)});
   H.t5.g.rotation.y=face(-1,-.4);H.t5.set(t,{talk:talk('T'),sup:win(t,T('e2',-.1),E('e2',.4),.15,.3)*.8,happy:win(t,T('e6'),E('e6',.3),.2)*.8,arm:[{up:win(t,T('e2'),E('e2'),.2)*1.6+win(t,T('e6'),E('e6',.3),.15)*2.8,out:.3,bend:.3},{up:win(t,T('e6'),E('e6',.3),.15)*2.8,out:.3}],hop:win(t,T('e6'),E('e6'),.1,.3)*.25*Math.abs(Math.sin((t-T('e6'))*7)),look:.3})}});
 // ===== 6 スタジオ・暦と四苦八苦 =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'studio',shadow:{c:[0,1,0],r:10},build(g){g.add(M([D(K.xf(K.cyl(7,7.2,.3,64),{p:[0,-.15,0]}),0x1e4a5a,[0,.8,0,0])]));
   H.rg=[];const C=[[12,1.4,0xff8a6a],[24,2.6,0x8ad06a],[72,3.9,0x6ab8ff]];for(const[n,r,col]of C){const L=[];for(let i=0;i<n;i++){const a=i/n*PI*2;L.push(D(K.ball(n>30?.09:.14,10,8),col,[.8,.3,0,0],{p:[Math.cos(a)*r,0,Math.sin(a)*r]}))}const m=M(L);m.position.y=1.6;g.add(m);H.rg.push(m)}
   H.bd6=live(6,3,(x,w,h,s,u)=>{x.fillStyle='#fbf4e2';x.beginPath();x.roundRect(0,0,w,h,.15);x.fill();if(s==0){T2(x,'12か月',1.1,.7,.36,{c:'#d0502a'});T2(x,'二十四節気',3,.7,.34,{c:'#3a8a2a',a:u>.2?1:.2});T2(x,'七十二候',4.9,.7,.34,{c:'#2a6ab0',a:u>.6?1:.2});T2(x,'12 ＋ 24 ＋ 72 ＝ 108',w/2,1.9,.56,{c:'#b3231c',f:SERIF,a:ss(.8,1,u)})}else{T2(x,'四苦八苦',w/2,.65,.5,{c:'#5a3a22',f:SERIF});T2(x,'4×9 ＋ 8×9',w/2,1.5,.5,{c:'#2a1a12'});T2(x,'＝ 36 ＋ 72 ＝ 108',w/2,2.35,.5,{c:'#b3231c',f:SERIF,a:u})}},{bright:.7});H.bd6.position.set(0,4.6,-4.6);g.add(H.bd6);
   const t=person({shirt:0xc04a3a});t.g.position.set(5.6,0,3.2);g.add(t.g);H.t6=t},
  update(t){const a=[ss(T('f1',1.2),T('f1',2.2),t),ss(T('f1',3.6),T('f1',4.6),t),ss(T('f2',1.5),T('f2',2.6),t)],mg=ss(T('f3',2),T('f3',4),t),out=ss(T('f5',-.4),T('f5',.4),t);H.rg.forEach((m,i)=>{m.scale.setScalar(a[i]*(1-out)*(1+mg*.15*Math.sin(t*3))+.001);m.rotation.y=t*(.1+i*.05)*(i%2?-1:1);m.position.y=1.6+mg*.6*Math.sin(t*2+i)*(1-out)});
   const s=t<T('f5')?0:1;H.bd6.userData.set(s,s?ss(T('f6'),T('f6',1),t):(t<T('f1',3.6)?0:t<T('f2',1.5)?.4:ss(T('f3',1),T('f3',2.5),t)*.2+.8));H.bd6.visible=t>T('f1',.4);
   H.t6.g.rotation.y=face(-1,-.6);H.t6.set(t,{talk:talk('T'),happy:win(t,T('f4'),E('f4',.3),.2)*.7,sup:win(t,T('f7',-.1),E('f7',.4),.15,.3)*.5,arm:[{up:win(t,T('f4'),E('f4'),.2)*2.4+win(t,T('f7'),E('f7'),.2)*1.4,out:.4,bend:.3},{up:win(t,T('f7'),E('f7'),.2)*1.4,out:.4,bend:.9}],look:.2})}});
 // ===== 7 除夜の鐘の列（107と1） =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'night',shadow:{c:[0,2,0],r:14},build(g){snowyard(g,{k:7});const sr=shoro(3.4,4.8);g.add(sr);H.b7=bonsho();H.b7.position.set(0,5.0,0);g.add(H.b7);H.sm7=shumoku();g.add(H.sm7);const hl=hall(12,8,4);hl.position.set(-6,0,-18);g.add(hl);
   for(let i=0;i<6;i++){const l=K.lantern(0xf0d8a0);l.scale.setScalar(.7);l.position.set(-4+i*2.4,1.1,6.5);g.add(l)}
   H.q7=[];const cs=[0x7a3a3a,0x3a5a3a,0x5a4a7a,0x8a6a3a,0x3a4a6a];for(let i=0;i<5;i++){const p=i==1?person(coat):person({hat:'none',shirt:cs[i],hair:i==3?0xb8b2a8:0x2a1a12,hairStyle:i%2?'bun':'boy'});p.g.position.set(4.0+i*1.5,0,.8+i*.5);p.g.rotation.y=face(-1,-.3);g.add(p.g);H.q7.push(p)}
   H.clk7=live(2.6,1.2,(x,w,h,s)=>{x.fillStyle='#101a2e';x.beginPath();x.roundRect(0,0,w,h,.12);x.fill();T2(x,s,w/2,h/2,.62,{c:'#ffe08a',f:'"Noto Sans Mono CJK JP", '+SANS})},{bright:1});H.clk7.position.set(-4.2,3.4,1);g.add(H.clk7);g.add(M([D(K.box(.12,2.8,.12),0x6b4a2e,[0,.2,0,0],{p:[-4.2,1.4,.95]})],{pat:K.PAT.wood}))},
  update(t){c.G.uP1.value.set(OX(7)+2,3.5,3);c.G.uC1.value.set(1.3,.85,.45);H.sn7.userData.fall(t,V3(OX(7),5,2),[22,12,18],.6);
   const P=3.6,ph=((t-S('g1'))/P)%1,pull=ss(.2,.75,ph)*(1-ss(.75,.85,ph));H.sm7.position.set(1.78+pull*1.3,3.37,0);
   const ny=t>T('g4',.6);H.clk7.userData.set(ny?'0:00':(t<T('g3')?'23:58':'23:59'));
   H.q7.forEach((p,i)=>{p.set(t,{talk:i==1?talk('T'):0,sup:i==1?win(t,T('g2',-.1),E('g2',.3),.15,.3)*.6+win(t,T('g5',-.1),E('g5',.4),.15,.3)*.7:0,arm:[i==0?{up:1.4+pull*.6,out:.2,bend:.3}:i==1?{up:win(t,T('g5'),E('g5',.3),.2)*2.4+win(t,T('g8'),E('g8',.3),.2)*2.8,out:.3}:null,i==0?{up:1.4+pull*.6,out:-.1,bend:.3}:null],look:Math.sin(t*.4+i)*.15,hop:i==1?win(t,T('g8'),E('g8'),.1,.3)*.25*Math.abs(Math.sin((t-T('g8'))*7)):0,lean:i==0?pull*.15:0})})}});
 // ===== 8 知恩院の大鐘 =====
 scenes.push({from:S('h1'),to:S('i1'),origin:[OX(8),0,0],sky:'night',shadow:{c:[0,3,0],r:20},build(g){g.add(K.ground(180,0x8a8478,0x6a665e,'stone',.3));const sr=shoro(3.4,4.8);sr.scale.setScalar(2.1);g.add(sr);H.b8=bonsho();H.b8.scale.setScalar(2.1);H.b8.position.set(0,10.6,0);g.add(H.b8);
   H.sm8=shumoku(4.2,.34);g.add(H.sm8);for(let i=0;i<18;i++){const t=K.tree(6+hash(i)*3,0x24382c,0x3c5a44,i);t.position.set(-30+i*3.6,0,-18-hash(i)*8);g.add(t)}
   H.mk=[];for(let i=0;i<17;i++){const m=monk();g.add(m.g);H.mk.push(m)}
   H.rope8=new THREE.Group();{const x0=3.45+2.1;H.rope8.userData.x0=x0;H.rope8.add(K.mesh(K.merge([rope([x0,7.17,0],[x0+2+8*1.15,2.0,0],.4,.05,0xd9c27a)]),K.mat()));g.add(H.rope8);g.add(M([rope([1.2,10.6,0],[1.4,7.3,0],0,.04),rope([5.6,10.6,0],[5.4,7.3,0],0,.04)]))}
   H.bd8=live(5,2.6,(x,w,h,u)=>{paper(x,w,h,'#fffaf0','#5a3a22');T2(x,'約70トン',w/2,.5,.5,{c:'#b3231c',f:SERIF});for(let i=0;i<10;i++)elephant(x,.65+(i%5)*.92,1.35+(i>4?.75:0),.75,ss(i/10,i/10+.1,u));},{bright:.7});H.bd8.position.set(-7.6,5.8,3);H.bd8.rotation.y=.5;g.add(H.bd8);
   const t=person(coat);t.g.position.set(-6.4,0,8);g.add(t.g);H.t8=t},
  update(t){c.G.uP1.value.set(OX(8)+4,6,6);c.G.uC1.value.set(2.2,1.4,.7);
   const t0=T('h7',2.4)-.75*5.2,on=ss(T('h4',-.5),T('h4',1),t),ph=((t-t0)/5.2+100)%1,pull=on*ss(.05,.7,ph)*(1-ss(.72,.78,ph)),hit=ph>.75?Math.exp(-(ph-.75)*5.2*1.6):0;
   H.sm8.position.set(3.45+pull*2.6,7.17,0);H.sm8.rotation.z=-pull*.08;H.b8.rotation.z=Math.sin(t*14)*.004*hit*on;
   const sx=H.sm8.position.x+2.1;
   // 撞き手（撞木にぶら下がる）
   const s0=H.mk[0];s0.g.position.set(sx+.2,mix(0,1.6,pull),0);s0.g.rotation.set(0,face(-1,0),mix(0,-1.1,pull));s0.set(t,{arm:[{up:2.6,out:.1,bend:.1},{up:2.6,out:.1,bend:.1}],look:0});
   for(let i=1;i<17;i++){const m=H.mk[i],k=i-1,X=sx+2+Math.floor(k/2)*1.15+pull*.8,Z=(k%2?1:-1)*.75;m.g.position.set(X,0,Z);m.g.rotation.set(0,face(-1,0),pull*-.22);m.set(t,{arm:[{up:1.5,out:(k%2?-1:1)*.1,bend:.2},{up:1.4,out:(k%2?1:-1)*.1,bend:.3}],look:Math.sin(t+i)*.05,talk:win(t,T('h7',-.2),E('h7'),.2)*(.5+.5*Math.sin(t*8+i)),lean:pull*-.1,walk:0})}
   H.rope8.position.x=sx-H.rope8.userData.x0;
   const ev=win(t,T('h2',-.4),E('h2',1),.5,.5);H.bd8.visible=ev>.02;H.bd8.scale.setScalar(ev+.001);H.bd8.userData.set(ss(T('h2',1.4),T('h2',4),t));
   H.t8.g.rotation.y=face(1,-.8);H.t8.set(t,{talk:talk('T'),sup:win(t,T('h3',-.1),E('h3',.4),.15,.3)*.9+win(t,T('h8',-.1),E('h8',.4),.15,.3),arm:[{up:win(t,T('h3'),E('h3',.3),.15)*2.6+win(t,T('h8'),E('h8',.3),.15)*2.6,out:.4},{up:win(t,T('h3'),E('h3',.3),.15)*2.6,out:.4}],look:.5,happy:win(t,T('h10'),E('h10'),.2)*0})}});
 // ===== 9 スタジオ・音のうなり =====
 scenes.push({from:S('i1'),to:S('j1'),origin:[OX(9),0,0],sky:'studio',shadow:{c:[0,1,0],r:10},build(g){g.add(M([D(K.xf(K.cyl(7,7.2,.3,64),{p:[0,-.15,0]}),0x202a40,[0,.8,0,0])]));H.b9=bonsho();H.b9.position.set(0,4.4,0);g.add(H.b9);
   H.rn9=[];for(let i=0;i<4;i++){const r=ring(1,0x5a88a8,.012,.3);g.add(r);H.rn9.push(r)}
   H.wv=live(7,2.4,(x,w,h,s,ph,k)=>{x.fillStyle='#0e1830';x.beginPath();x.roundRect(0,0,w,h,.15);x.fill();const Y=h/2;
    const draw=(f,col,lw,a)=>{x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(let i=0;i<=400;i++){const X=.2+i/400*(w-.4),q=i/400*16+ph;const y=f(q);i?x.lineTo(X,Y-y):x.moveTo(X,Y-y)}x.stroke();x.globalAlpha=1};
    if(s>=1){draw(q=>.35*Math.sin(q*6)+.0,'#ff8a6a',.025,1-k*.7);draw(q=>.35*Math.sin(q*6.6),'#6ab8ff',.025,1-k*.7)}if(s>=2)draw(q=>(.35*Math.sin(q*6)+.35*Math.sin(q*6.6))*k,'#ffe08a',.04,k);if(s>=0&&s<1)draw(q=>.7*Math.sin(q*6)*(.55+.45*Math.cos(q*.6)),'#ffe08a',.04,1);
    if(s>=3){T2(x,'うなり 約1秒',w-1.2,.3,.24,{c:'#ffe08a'})}},{bright:.9});H.wv.position.set(0,6.4,-5);g.add(H.wv);
   H.tm=live(2.6,1.2,(x,w,h,n)=>{x.fillStyle='#101a2e';x.beginPath();x.roundRect(0,0,w,h,.12);x.fill();T2(x,n+'秒',w/2,h/2,.6,{c:'#9ad8ff'})},{bright:1});g.add(H.tm);
   const t=person({shirt:0x8a5ab0});t.g.position.set(4.4,0,2.4);g.add(t.g);H.t9=t},
  update(t){const t0=T('i1',.8),e=Math.exp(-Math.max(0,t-t0)*.05);H.rn9.forEach((r,i)=>{const q=((t-t0)/2.4+i/4)%1;r.visible=t>t0&&t<T('i5');r.position.set(0,3.2,0);r.scale.setScalar(1.4+q*2.6);r.rotation.x=0});
   const st=t<T('i5')?0:t<T('i6',3)?1:t<T('i7')?2:3,k=ss(T('i6',3),T('i6',5),t);H.wv.userData.set(st,(t*1.2)%(PI*2)*0+t*1.5,st>=2?Math.max(k,st>=3?1:0):0);H.wv.visible=t>T('i2',-.3);
   const tv=win(t,T('i8',-.2),E('i9',.4),.3,.3);H.tm.visible=tv>.02;H.tm.position.set(-4.6,2.4,1.5);H.tm.rotation.y=.5;H.tm.scale.setScalar(tv+.001);H.tm.userData.set(Math.round(mix(0,45,ss(T('i8',.5),E('i8',.5),t))));
   H.b9.rotation.y=t*.15;H.b9.position.x=Math.sin(t*6)*.006*win(t,T('i1'),E('i4'),.2,.2);
   H.t9.g.rotation.y=face(-1,-.5);H.t9.set(t,{talk:talk('T'),sup:win(t,T('i4',-.1),E('i4',.4),.15,.3)*.4,arm:[{up:win(t,T('i1',.5),E('i3'),.4)*2.3,out:1.1,bend:1.6},{up:win(t,T('i9'),E('i9'),.2)*1.2,bend:1}],look:.3+win(t,T('i1'),E('i3'),.4)*.4})}});
 // ===== 10 昭和の茶の間・ラジオ =====
 scenes.push({from:S('j1'),to:S('z1'),origin:[OX(10),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xc9b48c}));g.add(M([D(K.box(3.2,1.6,1.4),0x5a3a22,[0,.4,0,0],{p:[-1.6,.8,-4.6]}),D(K.box(3.0,.04,1.2),0x7a5a3a,[0,.4,0,0],{p:[-1.6,1.62,-4.6]})],{pat:K.PAT.wood}));
   H.rad=radio();H.rad.position.set(-1.8,1.64,-4.5);g.add(H.rad);H.tv=oldtv();H.tv.position.set(6.2,0,-2.4);H.tv.rotation.y=-.5;g.add(H.tv);g.add(K.table(3,2.2,.8));
   H.rr=[];for(let i=0;i<3;i++){const r=ring(1,0xc8b070,.012,.25);r.rotation.x=PI/2;g.add(r);H.rr.push(r)}
   H.bd10=live(6.4,3.6,(x,w,h,s,u)=>{if(s=='map'){drawJP(x,w,h,u);T2(x,'ラジオで',w-.75,1.4,.3,{c:'#ffe08a'});T2(x,'全国へ',w-.75,1.9,.3,{c:'#ffe08a'});return}paper(x,w,h,'#fbf4e2','#5a3a22');
    if(s=='y27'){T2(x,'1927年',w/2,.75,.7,{c:'#b3231c',f:SERIF});T2(x,'ラジオ番組「除夜の鐘」',w/2,1.75,.42);T2(x,'今のNHKの前身の放送局',w/2,2.55,.32,{c:'#5a3a22',a:u})}
    else if(s=='st'){T2(x,'1927・1928年',1.6,.8,.36,{c:'#2a5f8a'});T2(x,'スタジオの鐘',1.6,1.5,.4);T2(x,'→',w/2,1.2,.6,{c:'#b3231c',a:u});T2(x,'次の年から',4.8,.8,.36,{c:'#b3231c',a:u});T2(x,'お寺から中継',4.8,1.5,.4,{a:u})}
    else{x.fillStyle='#d63a2e';x.fillRect(.15,.15,w/2-.15,.9);x.fillStyle='#f4f2ee';x.fillRect(w/2,.15,w/2-.15,.9);T2(x,'紅白歌合戦',w/2,.6,.5,{c:'#2a1a12',f:SERIF,st:.12});T2(x,'第1回 1951年1月3日',w/2,1.6,.4,{c:'#2a1a12'});T2(x,'お正月のラジオ番組',w/2,2.2,.32,{c:'#5a3a22'});T2(x,'第4回 1953年から 大みそか・テレビも',w/2,3.0,.34,{c:'#b3231c',a:u})}},{bright:.66});H.bd10.position.set(2.8,3.9,-5.5);g.add(H.bd10);
   const t=person({hat:'none',shirt:0x6a5a3a,pants:0x3a3a2a});t.g.position.set(3,0,1.6);g.add(t.g);H.t10=t;const gp=grandpa();gp.g.position.set(-3,0,.8);g.add(gp.g);H.g10=gp;const m=mom();m.g.position.set(-1.2,0,2.6);g.add(m.g);H.m10=m},
  update(t){c.G.uP1.value.set(OX(10)-1.8,2.6,-3.6);const on=ss(T('j4'),T('j4',1),t);c.G.uC1.value.set(.4+.8*on,.3+.6*on,.15+.3*on);
   const rv=win(t,T('j4',-.3),E('j9'),.3,.6);H.rad.scale.setScalar(.6+.4*ss(T('j4',-.4),T('j4',.4),t)+.02*Math.sin(t*20)*on);H.rr.forEach((r,i)=>{const q=((t-T('j4'))/2+i/3)%1;r.visible=(t>T('j4')&&t<E('j5',.5))||(t>T('j8')&&t<E('j9'));r.position.set(-1.8,2.3,-4.5);r.scale.setScalar(.6+q*3.2);});
   const s=t<T('j6',-.2)?'none':t<T('j7')?'y27':t<T('j8')?'st':t<T('j10')?'map':'kh';const u=s=='y27'?ss(T('j6',3),T('j6',4),t):s=='st'?ss(T('j7',3.4),T('j7',4.4),t):s=='map'?ss(T('j8',.5),E('j9'),t):ss(T('j13',1),T('j13',2.4),t);H.bd10.visible=s!='none';H.bd10.userData.set(s,u);
   const tvv=ss(T('j13',2.5),T('j13',4),t);H.tv.scale.setScalar(tvv+.001);
   H.t10.g.rotation.y=face(-1,-.9);H.t10.set(t,{talk:talk('T'),sup:win(t,T('j3',-.1),E('j3',.3),.15,.3)*.6+win(t,T('j5',-.1),E('j5',.4),.15,.3)+win(t,T('j12',-.1),E('j12',.4),.15,.3),arm:[{up:win(t,T('j5'),E('j5',.3),.15)*2.6+win(t,T('j9'),E('j9',.3),.2)*2.4+win(t,T('j12'),E('j12',.3),.15)*2.2,out:.3},{up:win(t,T('j12'),E('j12',.3),.15)*2.2,out:.3}],look:.2,hop:win(t,T('j9'),E('j9'),.1,.3)*.25*Math.abs(Math.sin((t-T('j9'))*7))});
   H.g10.g.rotation.y=face(.6,-1);H.g10.set(t,{nod:on*.06*Math.sin(t*2),look:.3});H.m10.g.rotation.y=face(.2,-1);H.m10.set(t,{look:.4})}});
 // ===== 11 0時の寺 =====
 scenes.push({from:S('z1'),to:99999,origin:[OX(11),0,0],sky:['night','night',0],shadow:{c:[0,2,0],r:14},build(g){snowyard(g,{k:11});const sr=shoro(3.4,4.8);g.add(sr);H.b11=bonsho();H.b11.position.set(0,5.0,0);g.add(H.b11);H.sm11=shumoku();g.add(H.sm11);const hl=hall(12,8,4);hl.position.set(-4,0,-18);g.add(hl);
   for(let i=0;i<8;i++){const l=K.lantern(0xf0d8a0);l.scale.setScalar(.7);l.position.set(-7+i*2.2,1.1,6.5);g.add(l)}H.rn11=[];for(let i=0;i<4;i++){const r=ring(1,0x8a7a50,.015,.3);g.add(r);H.rn11.push(r)}
   const m=monk();m.g.position.set(4.0,0,0);m.g.rotation.y=face(-1,0);g.add(m.g);H.mk11=m;const t=person(coat);t.g.position.set(4.6,0,3.4);g.add(t.g);H.t11=t},
  update(t){c.G.uP1.value.set(OX(11)+2,3.5,3);c.G.uC1.value.set(1.3,.85,.45);H.sn11.userData.fall(t,V3(OX(11),5,2),[22,12,18],.6);
   const th=T('z2',.4),pull=ss(T('z1',.5),th-.3,t)*(1-ss(th-.3,th,t));H.sm11.position.set(1.78+pull*1.4,3.37,0);H.mk11.g.position.x=3.4+pull*1.4;H.mk11.set(t,{arm:[{up:1.4,bend:.3},{up:1.4,bend:.3}],lean:pull*-.2});
   H.rn11.forEach((r,i)=>{const q=((t-th)/3+i/4)%1;r.visible=t>th&&t<T('z3',-.1);r.position.set(0,3.2,0);r.scale.setScalar(1.4+q*4)});
   H.t11.g.rotation.y=face(-1,-.7);H.t11.set(t,{talk:talk('T'),happy:win(t,T('z3'),E('z3',.6),.2)*.8,arm:[{up:win(t,T('z3'),E('z3',.4),.15)*2.8+win(t,T('z5'),E('z5',.3),.2)*2.6,out:.4},{up:win(t,T('z3'),E('z3',.4),.15)*2.8,out:.4}],hop:win(t,T('z3'),E('z3'),.1,.3)*.3*Math.abs(Math.sin((t-T('z3'))*7)),look:.4})}});
 // ===== カメラ =====
 const cam=[],cuts=[];const k=(t,...q)=>cam.push([t,...q]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};
 // 0
 k(0,70,14,22,-6,3,-8,46);k(T('o1',3),74,10,15,-2,2.4,-2,44);k(T('o2'),62,6,7,2.6,1.8,2,40);k(T('o3'),40,8,26,-16,4,-30,46);k(E('o3'),50,10,22,-14,4,-26,46);k(T('o4'),76,6,7.5,2.8,1.8,2.2,40);k(T('o5'),86,22,14,0,4,-2,44);k(E('o5',.9),90,40,16,0,8,-4,48);
 // 1
 kc(S('a1'),90,10,11,OX(1)+1.4,2.6,-3,42);k(T('a2'),110,6,6.4,OX(1)+3.2,1.9,0,40);k(T('a3'),92,6,8,OX(1)+1.6,3,-4,40);k(T('a4',2),84,8,8.6,OX(1)+1.2,3,-4,40);k(T('a5'),120,6,6,OX(1)+3.2,1.9,0,40);k(T('a6'),66,8,8,OX(1)-2.6,2.6,-.6,40);k(E('a6'),56,6,6.6,OX(1)-3,2.6,-.8,38);k(T('a7'),110,6,6.4,OX(1)+3.2,1.9,.6,40);k(T('a8'),92,14,12,OX(1),2.2,-1,44);k(E('a8',.9),96,20,13,OX(1),2.2,-1,44);
 // 2
 kc(S('b1'),96,8,10,OX(2)-1,3,-3.6,42);k(T('b2',2),78,6,9,OX(2)-3.6,3.2,-4,42);k(T('b3'),110,8,7,OX(2)+2.4,1.9,1,40);k(T('b4'),92,8,9,OX(2)-1,3.2,-4,42);k(T('b5'),100,12,9,OX(2)+.6,1.8,.6,42);k(T('b6'),118,6,5.6,OX(2)+2.6,1.9,1.6,38);k(E('b6',.4),110,6,6,OX(2)+2.6,1.9,1.6,38);k(T('b7'),80,10,9,OX(2)-1.6,2,.6,42);k(T('b8'),104,6,6,OX(2)+2.6,1.9,1.6,40);k(E('b9',.9),90,18,13,OX(2),2.4,0,44);
 // 3
 kc(S('c1'),92,8,12,OX(3)+.6,2.4,10,44);k(T('c2'),70,10,12,OX(3)+3,3,2,44);k(T('c3',1),56,6,9,OX(3)+5,3.2,1.6,42);k(T('c4'),118,6,6.4,OX(3)+.6,1.8,4.6,40);k(T('c5'),60,6,9,OX(3)+5,3.2,1.6,42);k(T('c6'),120,6,6,OX(3)+.6,1.8,4.6,40);k(T('c7'),64,8,9.6,OX(3)+5,3.2,1.6,42);k(T('c8'),96,10,20,OX(3),4,-6,46);k(E('c8',.9),92,14,24,OX(3),5,-10,46);
 // 4
 kc(S('d1'),100,14,13,OX(4),4,0,44);k(T('d2'),70,8,8,OX(4)-4,2.6,1,42);k(E('d2'),64,6,7,OX(4)-4.4,2.4,1,40);k(T('d3'),96,6,8,OX(4)+1.6,3.4,0,42);k(T('d3',2.9),92,4,7,OX(4)+1.2,3.4,0,40);k(T('d4'),96,-35,5,OX(4),4.4,0,62);k(E('d4'),80,-33,5.4,OX(4),4.4,0,62);k(T('d5'),96,16,5.2,OX(4),4.4,0,40);k(E('d6'),72,18,4.8,OX(4),4.3,0,40);k(T('d7'),120,6,6.2,OX(4)+3.2,2.4,3.4,40);k(T('d8'),90,10,10,OX(4),3.6,0,44);k(E('d8',.9),100,12,11,OX(4),3.6,0,44);
 // 5
 kc(S('e1'),90,10,13,OX(5),2.6,0,44);k(T('e2'),112,6,6.4,OX(5)+4.4,1.9,1.4,40);k(T('e3'),92,8,10,OX(5),3,-1,44);k(T('e5'),86,10,10.5,OX(5),2.8,-.5,44);k(T('e6'),116,6,6.4,OX(5)+4.4,1.9,1.4,40);k(T('e7'),96,22,11,OX(5),2,.8,44);k(E('e8',.6),84,30,14,OX(5),3,0,46);
 // 6
 kc(S('f1'),90,32,15,OX(6),2.4,-1,48);k(T('f2'),80,26,13,OX(6),2.4,-1,48);k(T('f3'),96,16,13.5,OX(6),3,-1.6,46);k(T('f4'),118,6,6.4,OX(6)+5.4,1.9,3,40);k(T('f5'),92,10,9.6,OX(6),4.4,-3.6,42);k(T('f7'),118,6,6.4,OX(6)+5.4,1.9,3,40);k(T('f8'),86,12,14,OX(6),3,-1,46);k(E('f9',.9),94,16,15,OX(6),3,-1,46);
 // 7
 kc(S('g1'),96,14,16,OX(7)+2,3.4,1,46);k(T('g2'),112,6,6.4,OX(7)+5.7,2.2,1.9,40);k(T('g3'),80,6,9,OX(7)-2,3.2,1,42);k(T('g4',.4),76,6,8,OX(7)-2.6,3.4,1,42);k(T('g5'),116,6,6.4,OX(7)+5.7,2.2,1.9,40);k(T('g6'),94,10,11,OX(7)+1,3.6,0,44);k(T('g7'),100,14,15,OX(7)+3,2.6,1,46);k(T('g8'),120,6,6,OX(7)+5.7,2.2,1.9,40);k(E('g9',.9),96,20,18,OX(7)+1,3.6,0,48);
 // 8
 kc(S('h1'),96,4,26,OX(8),8,0,50);k(T('h2'),62,6,9,OX(8)-7.6,5.6,3,44);k(T('h3'),130,6,7,OX(8)-5,2,8,40);k(T('h4'),100,20,26,OX(8)+10,5,0,50);k(T('h5'),70,22,22,OX(8)+14,3,0,50);k(T('h6'),96,6,13,OX(8)+9,5,0,46);k(T('h7'),112,8,15,OX(8)+6,6,0,48);k(E('h7',.4),104,6,18,OX(8)+4,7,0,50);k(T('h8'),136,6,7,OX(8)-5,2,8,40);k(T('h9'),90,10,30,OX(8)+4,8,0,52);k(E('h10',.8),96,14,34,OX(8)+4,9,0,52);
 // 9
 kc(S('i1'),92,6,14,OX(9),3.6,0,44);k(T('i2'),90,14,15,OX(9),4.6,-1,46);k(T('i4'),116,6,6.4,OX(9)+4.2,1.9,2.4,40);k(T('i5'),90,8,13,OX(9),5.0,-3,46);k(T('i7'),94,6,12.5,OX(9),5.0,-4,46);k(T('i8'),70,8,9,OX(9)-3,3,0,42);k(T('i9'),116,6,6.4,OX(9)+4.2,1.9,2.4,40);k(T('i10'),90,12,15,OX(9),3.6,0,46);k(E('i10',1),96,14,17,OX(9),3.6,0,46);
 // 10
 kc(S('j1'),94,12,12,OX(10),2.4,-1,44);k(T('j3'),120,6,6.4,OX(10)+3,1.9,1.6,40);k(T('j4'),80,4,4.5,OX(10)-1.8,2.2,-4.2,40);k(E('j5'),70,6,4.6,OX(10)-1.8,2.2,-4,40);k(T('j6'),90,6,8.6,OX(10)+2.8,3.9,-4.6,42);k(T('j8'),88,4,8.4,OX(10)+2.8,3.9,-4.8,42);k(T('j9'),120,6,6.4,OX(10)+3,1.9,1.6,40);k(T('j10'),94,6,9,OX(10)+2.8,3.9,-4.6,42);k(T('j12'),122,6,6.2,OX(10)+3,1.9,1.6,40);k(T('j13'),70,8,10,OX(10)+3,2.6,-3,44);k(T('j14'),92,16,14,OX(10),2.4,-1,46);k(E('j14',1),96,24,16,OX(10),2.4,-1,46);
 // 11
 kc(S('z1'),96,8,11,OX(11)+2,3.4,0,44);k(T('z2'),88,4,8,OX(11)+1,3.6,0,42);k(T('z3'),120,6,6.4,OX(11)+4.6,2.3,3.4,40);k(T('z4'),94,16,20,OX(11),4,0,48);k(T('z5'),116,6,6.6,OX(11)+4.6,2.3,3.4,40);k(END,92,30,30,OX(11),7,-2,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('d3',.6),E('d3'),'撞木','しゅもく',()=>H.sm4.position.clone().add(V3(OX(4)+.6,0,0)),100,1],[T('d5',.6),E('d6'),'乳','ち',()=>W2(4,-.4,4.5,.6),90,-1],[T('h5',.4),E('h5',.4),'親綱','',()=>W2(8,H.mk[0].g.position.x,2.2,.3),120,-1],[T('h5',2.2),E('h5',.4),'子綱','16人',()=>W2(8,H.mk[5].g.position.x,1.6,.3),110,1],[T('b2',3),E('b2'),'年神様','',()=>H.orb2.position.clone().add(V3(OX(2),0,0)),90,1]];
 const titles=[[T('o3',2.6),E('o3',.4),'除夜の鐘','10のステップで深掘り',250]];
 const STEP=[['a1',1,'大みそかの「みそか」'],['b1',2,'除夜と年籠り'],['c1',3,'鐘の始まり'],['d1',4,'梵鐘のしくみ'],['e1',5,'108は煩悩の数？'],['f1',6,'108の別の説'],['g1',7,'107回と1回'],['h1',8,'知恩院の大鐘'],['i1',9,'鐘のうなり'],['j1',10,'鐘を広めたもの'],['z1',0,'']];
 function hud(x,t){for(let i=0;i<STEP.length-1;i++){const a=T(STEP[i][0],-.1),b=T(STEP[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,`ステップ${STEP[i][1]}`,64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,STEP[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  if(t>T('o1',1.2)&&t<T('o3')){const kk=win(t,T('o1',1.2),T('o3'),.3,.3);tx(x,'除夜の鐘を',1500,330,58,{w:700,al:'center',st:10,a:kk});tx(x,'広めたのは？',1500,420,70,{w:700,al:'center',c:'#ffdc6b',st:10,a:kk})}
  if(t>T('b5',2)&&t<E('b6',.4))tx(x,'※言い伝えです',1856,1060,24,{al:'right',a:.85});
  if((t>S('d1')&&t<S('e1'))||(t>S('h1')&&t<S('i1'))||(t>S('i1')&&t<S('j1')))tx(x,'※見やすさのため形や大きさを変えて描いています',1856,1060,22,{al:'right',a:.8});
  if(t>T('d6')&&t<E('d7',.3)){const kk=win(t,T('d6'),E('d7',.3),.3,.3);tx(x,'108個',1500,420,90,{w:700,al:'center',c:'#ffdc6b',st:12,a:kk,f:SERIF});tx(x,'京都・永観堂の鐘の例',1500,490,30,{w:700,al:'center',st:6,a:kk})}
  if(t>T('g3')&&t<E('g5',.6)){const n=t<T('g4',.6)?Math.min(107,Math.floor(mix(90,107,ss(T('g3'),E('g3'),t)))):108;tx(x,`${n}回目`,1560,400,96,{w:700,al:'center',c:n==108?'#ffdc6b':'#fff',st:12,f:SERIF});if(n==108)tx(x,'新しい年に',1560,480,40,{w:700,al:'center',c:'#ffdc6b',st:8})}
  if(t>T('h1',.5)&&t<E('h1',.6)){const kk=win(t,T('h1',.5),E('h1',.6),.3,.3);tx(x,'高さ 約3.3m',1520,380,64,{w:700,al:'center',st:10,a:kk})}
  if(t>T('h4')&&t<E('h4',.6)){const kk=win(t,T('h4'),E('h4',.6),.3,.3);tx(x,'17人がかり',1520,380,80,{w:700,al:'center',c:'#ffdc6b',st:12,a:kk,f:SERIF})}
  if(t>T('h7')&&t<E('h7',.4)){const kk=win(t,T('h7'),E('h7',.4),.2,.3);tx(x,'えーい、ひとーつ',600,340,64,{w:700,al:'center',f:SERIF,st:10,a:kk*ss(T('h7'),T('h7',.3),t)});tx(x,'そーれ',700,440,64,{w:700,al:'center',f:SERIF,c:'#ffdc6b',st:10,a:kk*ss(T('h7',1.3),T('h7',1.6),t)})}
  if(t>S('j8')&&t<S('j10'))tx(x,'地図：国土地理院「地球地図日本」を加工して作成',1856,1062,20,{al:'right',a:.85});
  if(t>T('z2',.4)&&t<T('z4')){const kk=win(t,T('z2',.4),T('z4'),.3,.4);tx(x,'2027',960,400,170,{w:700,al:'center',c:'#ffe08a',st:16,a:kk,f:SERIF});tx(x,'108回目',960,490,48,{w:700,al:'center',st:8,a:kk})}}
 function hudV(x,t){if(t>S('j8')&&t<S('j10'))tx(x,'地図：国土地理院「地球地図日本」を加工して作成',1040,1290,20,{al:'right',a:.85});if((t>S('d1')&&t<S('e1'))||(t>S('h1')&&t<S('j1')))tx(x,'※見やすさのため形や大きさを変えて描いています',1040,1290,22,{al:'right',a:.8})}
 function thumb(x){x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,0,1920,1080);tx(x,'除夜の鐘を広めたのは',960,250,110,{al:'center',w:700,f:SERIF,st:22,c:'#fff'});tx(x,'お坊さんじゃない！？',960,430,140,{al:'center',w:700,f:SERIF,st:24,c:'#ffdc6b'});tx(x,'108回・17人の大鐘・ラジオ…10ステップで深掘り',960,1000,52,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
