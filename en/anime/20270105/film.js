// 2027-01-05 Taro Explains Japan「Why are there vending machines everywhere in Japan?」 夜の町角の自販機 → 数の板 → アレクサンドリアの聖水 → 明治の俵谷高七（1888特許・1904切手はがき）→ 二戸の酒自販機（大正ごろ）→ 1957 噴水式ジュース → 1962 自販機が全国へ → 駅の売店と缶コーヒー（1969・万博）→ 冬の高速道路とホット缶（1973）→ 上尾市役所の災害支援型（2003）→ 夏のピークシフト（2013）→ 答えのスタジオ（安全と信頼）→ 夜の町角
import * as K from 'film/props.js';import {person} from 'film/taro.js';import {hash,ss,mix,win,cl,V3} from 'film/core.js';import {tx} from 'film/hudkit.js';
const PI=Math.PI,{THREE}=K;
const face=(dx,dz)=>Math.atan2(-dz,dx);
const D=(g,c,m=[0,.25,0,0],q)=>K.deco(K.xf(g,q||{}),[c,m]);const M=(L,o)=>K.mesh(K.merge(L),K.mat(o));
const SANS='"Noto Sans CJK JP"',SERIF='"Noto Serif CJK JP"';
function T2(x,s,X,Y,sz,o={}){x.save();x.font=`${o.w||700} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'center';x.textBaseline='middle';x.globalAlpha*=o.a??1;if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'#fff';x.strokeText(s,X,Y)}x.fillStyle=o.c||'#222';x.fillText(s,X,Y);x.restore()}
function paper(x,w,h,c='#fbf4e2',e='#7a4a2a'){x.fillStyle=c;x.beginPath();x.roundRect(.04,.04,w-.08,h-.08,.12);x.fill();x.lineWidth=.06;x.strokeStyle=e;x.stroke()}
function live(w,h,draw,o){const b=K.board(w,h,draw,o);let last='';b.userData.set=(...a)=>{const k=JSON.stringify(a.map(v=>typeof v=='number'?Math.round(v*60)/60:v));if(k!=last){last=k;b.userData.redraw(...a)}};return b}
function panel(x,X,Y,w,h,a){if(a<=0)return false;x.save();x.globalAlpha=a;x.fillStyle='rgba(253,246,227,.94)';x.strokeStyle='#7a4a2a';x.lineWidth=5;x.beginPath();x.roundRect(X,Y,w,h,22);x.fill();x.stroke();x.restore();return true}
function ht(x,s,X,Y,sz,o={}){tx(x,s,X,Y,sz,{al:'center',w:700,c:'#2a1a12',sh:0,...o})}
function bar(x,X,Y,w,h,c){x.fillStyle=c;x.beginPath();x.roundRect(X,Y-h,w,Math.max(h,.02),.06);x.fill()}
// ---- 小物 ----
const CANS=[0xc8281e,0x2a5ab0,0xe8c040,0x3a8a4a,0x8a4a2a,0xf2f2ea,0xe86a2a,0x5a3a8a];
// 自販機（正面が +z、高さ約2.8＝人の身長の約1.1倍）
function vm(o={}){const c=o.c??0xeeeef2,lit=o.lit??.7,L=[];L.push(D(K.rbox(1.6,2.8,1.1,.08),c,[.02,.35,0,0]));
 L.push(D(K.box(1.36,1.36,.04),0xeef4ff,[lit*.9,.9,0,0],{p:[0,1.95,.56]}));
 for(let r=0;r<3;r++)for(let i=0;i<7;i++){const X=-.54+i*.18,Y=1.42+r*.44;L.push(D(K.cyl(.065,.065,.28,10),CANS[(i*3+r*5+(o.seed||0))%8],[lit*.5,.5,0,0],{p:[X,Y+.17,.6]}));const hot=o.split?i<3:(r==2&&i>3);L.push(D(K.box(.11,.05,.03),hot?0xe8281e:0x1e6ae8,[lit*1.6+.1,.5,0,0],{p:[X,Y-.03,.6]}))}
 L.push(D(K.box(1.36,.55,.04),0xd8d8dc,[.04,.4,0,0],{p:[0,.98,.56]}),D(K.box(.28,.38,.05),0x3a3a40,[lit*.25,.5,0,0],{p:[.46,1.0,.58]}),D(K.box(1.0,.3,.06),0x141418,[0,.3,0,0],{p:[-.12,.34,.57]}),D(K.box(1.5,.2,.05),o.top??0xffffff,[lit*1.3,.5,0,0],{p:[0,2.72,.56]}));
 return M(L)}
const can=(c1=0x8a4a2a,c2=0xf2f2ea)=>M([D(K.cyl(.3,.3,1,24),c1,[.05,.8,0,0],{p:[0,.5,0]}),D(K.cyl(.305,.305,.35,24),c2,[.05,.6,0,0],{p:[0,.5,0]}),D(K.cyl(.28,.28,.04,24),0xc8c8cc,[0,.9,0,0],{p:[0,1.01,0]})]);
const coin=(c=0xd8b048,r=.3)=>M([D(K.xf(K.cyl(r,r,.06,28),{r:[PI/2,0,0]}),c,[.25,.9,0,0])]);
function crowd(n,area,seed=1,cols,hats){const L=[];const C=cols||[0x2a2a34,0x4a3a2e,0x6a2a2a,0x2a3a5a,0x3a4a3a,0x8a7a6a,0x1a1a1a,0x5a4a6a,0xb04a3a,0x3a6a9a];for(let i=0;i<n;i++){const x=area[0]+hash(i*3+seed)*(area[1]-area[0]),z=area[2]+hash(i*7+seed)*(area[3]-area[2]),h=.9+hash(i+seed*9)*.25,c=C[(i+seed)%C.length];L.push(D(K.cyl(.26*h,.36*h,1.5*h,10),c,[0,.2,0,0],{p:[x,.75*h,z]}),D(K.ball(.24*h,12,8),0xf2c49a,[0,.2,0,0],{p:[x,1.75*h,z]}),D(K.xf(new THREE.SphereGeometry(.25*h,12,6,0,PI*2,0,PI*.5)),hats?hats[i%hats.length]:hash(i)>.85?0xb8b0a8:0x1a1210,[0,.3,0,0],{p:[x,1.8*h,z]}))}return M(L)}
function tower(w,h,d,c=0xb8c0c8,seed=1,lit=.5){const L=[D(K.box(w,h,d),c,[0,.15,0,0],{p:[0,h/2,0]})];const nx=Math.floor(w/1.4),ny=Math.floor(h/1.8);for(let j=1;j<ny;j++)for(let i=0;i<nx;i++){const on=hash(i*7+j*13+seed)>.55;L.push(D(K.box(.9,1.1,.06),on?0xffe8b0:0x4a5a6a,[on?lit:.05,.9,0,0],{p:[-w/2+.7+i*1.4,j*1.8,d/2+.02]}))}return M(L,{pat:K.PAT.stone})}
function pole(h=8){return M([D(K.cyl(.14,.18,h,10),0x8a8680,[0,.2,0,0],{p:[0,h/2,0]}),D(K.box(1.6,.12,.12),0x6a6660,[0,.2,0,0],{p:[0,h-.6,0]})])}
function column(h=6){return M([D(K.cyl(.42,.5,h,16),0xeadfc4,[0,.25,0,0],{p:[0,h/2,0]}),D(K.box(1.2,.3,1.2),0xe0d4b8,[0,.25,0,0],{p:[0,h+.15,0]}),D(K.box(1.2,.3,1.2),0xe0d4b8,[0,.25,0,0],{p:[0,.15,0]})],{pat:K.PAT.stone})}
function barrel(){const L=[D(K.cyl(1,1,2.2,22),0xb8905a,[0,.3,0,0],{p:[0,1.1,0]})];for(const y of[.3,1.1,1.9])L.push(D(K.tor(1.01,.05,6,26),0x3a2a1a,[0,.3,0,0],{p:[0,y,0],r:[PI/2,0,0]}));return M(L,{pat:K.PAT.wood})}
function train(){const L=[D(K.rbox(34,2.8,2.6,.3),0xe8e4d8,[.02,.5,0,0],{p:[0,.4,0]}),D(K.box(34.1,.3,2.62),0x2a7a3a,[0,.5,0,0],{p:[0,1.3,0]})];for(let i=0;i<20;i++)L.push(D(K.box(1,.8,2.64),0x3a5a7a,[.25,.9,0,0],{p:[-16+i*1.7,2.3,0]}));return M(L)}
function truck(c=0x3a6ab0){const L=[D(K.rbox(1.8,2,2.2,.15),c,[.05,.6,0,0],{p:[2.6,.7,0]}),D(K.box(.05,.8,1.8),0x8ac8e8,[.3,1.4,0,0],{p:[3.51,2,0]}),D(K.box(5.4,2.6,2.3),0xe8e8e4,[.05,.4,0,0],{p:[-1.2,2,0]})];for(const [a,b] of[[2.6,1.1],[2.6,-1.1],[-2.6,1.1],[-2.6,-1.1]])L.push(D(K.xf(K.cyl(.5,.5,.35,18),{r:[PI/2,0,0]}),0x1a1a1a,[0,.3,0,0],{p:[a,.5,b]}));return M(L)}
function car(c=0xc83a2a){const L=[D(K.rbox(3.6,1,1.7,.25),c,[.05,.7,0,0],{p:[0,.35,0]}),D(K.rbox(2,.7,1.5,.2),0x9ac8e8,[.2,.9,0,0],{p:[-.2,1.3,0]})];for(const [a,b] of[[1.2,.85],[1.2,-.85],[-1.2,.85],[-1.2,-.85]])L.push(D(K.xf(K.cyl(.36,.36,.25,16),{r:[PI/2,0,0]}),0x1a1a1a,[0,.3,0,0],{p:[a,.36,b]}));return M(L)}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const taro=(o={})=>person({shirt:0x2f79c9,...o});
 const TID=['o2','o5','o8','a4','b4','c3','d3','d6','e4','f4','g3','h4','k4','p4','m3','m6','z3'];
 const react=t=>{let s=0;for(const id of TID)s=Math.max(s,win(t,T(id,-.1),E(id,.3),.15,.3));return s};
 const tset=(p,t,o={})=>{const r=react(t);p.set(t,{talk:talk('T'),sup:r*.7,arm:[{up:r*2.3,out:.3},{up:r*1.4,out:.3,bend:.4}],hop:r*.18*Math.abs(Math.sin(t*7)),...o})};
 const TP=[[2.8,1.4],[4.4,1],[3.4,2.2],[3.4,2],[3.2,2.2],[3.2,1.8],[3.6,2.4],[3.4,2.4],[3.4,2],[3.6,2.2],[3.4,1.8],[4.4,1],[2.8,1.4]];
 const TY=[face(-.4,1),face(-1,-.3),face(-.6,1),face(-.6,1),face(-.6,1),face(-.6,1),face(-.6,1),face(-.5,1),face(-.6,1),face(-.6,1),face(-.6,1),face(-1,-.3),face(-.4,1)];
 const putT=(g,i,o)=>{const t=taro(o);t.g.position.set(TP[i][0],0,TP[i][1]);t.g.rotation.y=TY[i];g.add(t.g);return t};
 const yawT=i=>-TY[i]*180/PI;
 const studio=(g,c1,c2)=>g.add(M([D(K.cyl(7,7.2,.3,64),c1,[0,.6,0,0],{p:[0,-.15,0]}),D(K.cyl(7.6,7.8,.2,64),c2,[0,.3,0,0],{p:[0,-.25,0]})]));
 const pop=(o,v,s=1)=>{o.visible=v>.01;o.scale.setScalar(Math.max(v,.001)*s)};
 // 夜の町角（最初と最後）
 const nightStreet=(g,seed)=>{g.add(M([D(K.box(160,.1,80),0x6a6660,[0,.1,0,0],{p:[0,-.05,0]}),D(K.box(160,.04,7),0x3a3a40,[0,.1,0,0],{p:[0,.02,5.5]}),...Array.from({length:30},(_,i)=>D(K.box(2,.02,.2),0xd8d8d0,[.2,.1,0,0],{p:[-70+i*5,.06,5.5]}))],{pat:K.PAT.stone}));
  for(let i=0;i<7;i++){const q=K.house(6.4,5,4.2,{wall:[0xc8c0b0,0xb8b0a0,0xd0c8b8,0xa8a090,0xc0b8a8,0xb0a898,0xc8c0b0][i],roof:0x2a2c34});q.position.set(-24+i*8,0,-9);g.add(q)}
  [-21,-10.5,10,20].forEach(px=>{const p=pole(8);p.position.set(px,0,-1.2);g.add(p)})
  const mn=K.board(4,4,(x,w,h)=>{x.fillStyle='#fff8d8';x.beginPath();x.arc(w/2,h/2,1.6,0,7);x.fill()},{bright:1});mn.position.set(18,26,-60);g.add(mn)};
 // ===== 0 夜の町角 =====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'night',shadow:{c:[0,1,-2],r:14},build(g){nightStreet(g,1);
   H.vm0=vm({lit:.9});H.vm0.position.set(0,0,-3);g.add(H.vm0);
   H.more0=[[-14,-3],[13,-3],[-28,-3],[26,-3],[-7,-3.2],[7,-3.2]].map(([x,z],k)=>{const m=vm({lit:.9,seed:k+1,c:[0xeeeef2,0x2a5ab0,0xc8281e,0xeeeef2,0x3a8a4a,0xe8c040][k]});m.position.set(x,0,z);g.add(m);return m});
   H.t0=putT(g,0)},
  update(t){c.G.uP1.value.set(0,1.8,-1.8);c.G.uC1.value.set(1.5,1.6,1.9);c.G.uP2.value.set(13,1.8,-1.8);c.G.uC2.value.set(.8,.9,1.2);
   H.more0.forEach((m,k)=>pop(m,k<2?1:ss(T('o3',k*.9),T('o3',k*.9+.6),t)));tset(H.t0,t,{look:.2})}});
 // ===== 1 数の板 =====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){studio(g,0x2a4a6a,0x14243a);
   H.b1=live(9,5,(x,w,h,ph,u)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');
     if(ph==0){T2(x,'Japan · end of 2006',w/2,.55,.36,{c:'#1e3f7a'});x.fillStyle='#7a4a2a';x.fillRect(1,4.2,w-2,.05);[['5.52 million','all machines',5.52,'#b3231c'],['4.27 million','vending machines',4.27,'#1e3f7a']].forEach(([a,b,v,cc],i)=>{const X=2.6+i*3.8,k=cl(u*2-i*.8);bar(x,X-.8,4.2,1.6,v*.45*k,cc);x.globalAlpha=k;T2(x,a,X,4.2-v*.45-.3,.36,{c:cc});T2(x,b,X,4.55,.26,{c:'#2a1a12'});x.globalAlpha=1});x.globalAlpha=cl(u*2-1.2);T2(x,'(incl. machines that sell services)',2.6,4.82,.2,{c:'#555'});x.globalAlpha=1}
     else if(ph==1){T2(x,'1 vending machine for every 30 people',w/2,.55,.34,{c:'#1e3f7a'});for(let i=0;i<30;i++){const X=.9+(i%10)*.62,Y=1.4+Math.floor(i/10)*1.05,v=cl(u*30-i);x.globalAlpha=v;x.fillStyle='#3a6a9a';x.beginPath();x.arc(X,Y,.16,0,7);x.fill();x.fillRect(X-.16,Y+.2,.32,.4);x.globalAlpha=1}x.globalAlpha=cl(u*2-1);x.fillStyle='#b3231c';x.beginPath();x.roundRect(7.3,1.3,1,2.6,.08);x.fill();x.fillStyle='#eef4ff';x.fillRect(7.42,1.45,.76,1.1);T2(x,'= 1',7.8,4.35,.4,{c:'#b3231c'});x.globalAlpha=1}
     else if(ph==2){T2(x,'More than half sell drinks',w/2,.55,.36,{c:'#1e3f7a'});const k=cl(u*2);x.fillStyle='#d8d8d8';x.beginPath();x.arc(2.6,2.7,1.5,0,7);x.fill();x.fillStyle='#b3231c';x.beginPath();x.moveTo(2.6,2.7);x.arc(2.6,2.7,1.5,-PI/2,-PI/2+PI*2*.53*k);x.fill();T2(x,'drinks',2.6,2.7,.36,{c:'#fff'});x.globalAlpha=cl(u*2-1);T2(x,'自動販売機',6.4,1.8,.58,{c:'#2a1a12',f:SERIF,w:900});T2(x,'jidōhanbaiki',6.4,2.5,.32,{c:'#1e3f7a'});T2(x,'↓',6.4,3.0,.36,{c:'#555'});T2(x,'自販機  jihanki',6.4,3.6,.46,{c:'#b3231c',f:SERIF,w:900});x.globalAlpha=1}
     else{T2(x,'Fewer now… but still a lot',w/2,.55,.36,{c:'#1e3f7a'});x.fillStyle='#7a4a2a';x.fillRect(.8,4.0,w-1.6,.05);[['2006','5.52 M',5.52,'#b3231c'],['2023','3.93 M',3.93,'#b3231c']].forEach(([a,b,v,cc],i)=>{const X=2.2+i*2.4,k=cl(u*3-i);bar(x,X-.55,4.0,1.1,v*.5*k,cc);x.globalAlpha=k;T2(x,b,X,4-v*.5-.25,.3,{c:cc});T2(x,a,X,4.35,.3,{c:'#2a1a12'});x.globalAlpha=1});x.globalAlpha=cl(u*3-1.6);T2(x,'all machines',3.4,4.75,.24,{c:'#555'});bar(x,6.35,4.0,1.1,2.22*.5,'#1e3f7a');T2(x,'2.22 M',6.9,4-2.22*.5-.25,.3,{c:'#1e3f7a'});T2(x,'drink machines',6.9,4.35,.26,{c:'#2a1a12'});T2(x,'(2023)',6.9,4.75,.24,{c:'#555'});x.globalAlpha=1}},{bright:.8});
   H.b1.position.set(0,3.6,-2.6);g.add(H.b1);
   H.mini=Array.from({length:12},(_,k)=>{const m=vm({lit:.7,seed:k,c:CANS[k%8]});m.scale.setScalar(.45);m.position.set(-5.6+(k%6)*1.2,0,1.2+Math.floor(k/6)*1.3);g.add(m);return m});
   H.t1=putT(g,1)},
  update(t){const ph=t<T('a3',-.2)?0:t<T('a5',-.2)?1:t<T('a6',-.2)?2:3;const u=ph==0?ss(T('a1',2),E('a2'),t):ph==1?ss(T('a3'),E('a3'),t):ph==2?ss(T('a5'),E('a5b'),t):ss(T('a6',1),E('a7'),t);H.b1.userData.set(ph,cl(u));
   H.mini.forEach((m,k)=>pop(m,ss(T('a1',1+k*.4),T('a1',1.4+k*.4),t)*(1-.4*ss(T('a6'),T('a6',1),t)*(k>8?1:0)),.45));tset(H.t1,t,{look:.3})}});
 // ===== 2 アレクサンドリアの神殿 =====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:['day','sunset',.35],shadow:{c:[0,1,-2],r:15},build(g){g.add(K.ground(170,0xd8c08a,0xbfa46c,'stone',.6));
   g.add(M([D(K.box(22,1,10),0xe0d4b8,[0,.25,0,0],{p:[0,.5,-12]}),D(K.box(22,1.4,10),0xe6dcc4,[0,.25,0,0],{p:[0,8.2,-12]}),D(K.xf(new THREE.CylinderGeometry(0,13,3,4,1),{s:[1,1,.45],r:[0,PI/4,0]}),0xe0d4b8,[0,.25,0,0],{p:[0,10.4,-12]})],{pat:K.PAT.stone}));
   for(let i=0;i<8;i++){const cc=column(6.6);cc.position.set(-9.6+i*2.75,1,-7.6);g.add(cc)}
   g.add(M([D(K.box(1.6,1.6,1.6),0xd8ccb0,[0,.25,0,0],{p:[-1,.8,-3]}),D(K.cyl(.75,.6,1.4,20),0xc89a5a,[0,.4,0,0],{p:[-1,2.3,-3]}),D(K.cyl(.4,.75,.4,20),0xc89a5a,[0,.4,0,0],{p:[-1,3.2,-3]}),D(K.box(.4,.06,.2),0x2a2a2a,[0,.3,0,0],{p:[-1,3.42,-3]}),D(K.xf(K.cyl(.07,.07,.6,8),{r:[PI/2,0,0]}),0xb08a40,[.1,.8,0,0],{p:[-1,1.7,-2.0]})],{pat:K.PAT.stone}));
   for(let i=0;i<5;i++){const p=K.tree(4+hash(i)*2,0x5a7a3a,0x8aa85a,i);p.position.set(i<3?-16-i*3:12+i*2,0,-6-hash(i)*5);g.add(p)}
   H.cn2=coin(0xc89a3a,.16);g.add(H.cn2);H.wat=K.petals(60,0x9ad8ff);g.add(H.wat);
   H.vis2=person({hat:'none',hairStyle:'old',hair:0x3a2a1a,shirt:0xe8e0c8,pants:0xe8e0c8});H.vis2.g.position.set(-2.6,0,-1.8);H.vis2.g.rotation.y=face(1,-.6);g.add(H.vis2.g);
   H.cr2=crowd(18,[-14,-3,2,7],7,[0xe8e0c8,0xd8c8a8,0xc8b090,0xb89070]);g.add(H.cr2);H.t2=putT(g,2)},
  update(t){const dr=ss(T('b2',.5),T('b2',2),t);H.cn2.visible=t>T('b2',.3)&&t<E('b3');H.cn2.position.set(-1+mix(.6,0,dr),mix(3.0,3.5,ss(0,.4,dr))-ss(.6,1,dr)*.5+ (t>T('b3')?-3*ss(T('b3'),T('b3',1),t):0),-3+mix(1.6,0,dr));
   const wv=win(t,T('b3',2.5),E('b3',1.5),.3);H.wat.visible=wv>0;H.wat.userData.fall(t,W2(2,-1,1.5,-1.9),[.15,.6,.15],2);
   H.vis2.set(t,{arm:[{up:win(t,T('b2'),E('b3'),.4)*1.4,out:.2,bend:.4},null],look:-.3});tset(H.t2,t,{look:-.2})}});
 // ===== 3 明治の町 =====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'day',shadow:{c:[0,1,0],r:15},build(g){g.add(K.ground(170,0xa89a80,0x8a7c64,'stone',.3));for(let i=0;i<6;i++){const q=K.house(7,4,3.6,{wall:[0xd8c8a8,0xcbb894,0xe0d0b0,0xc8b898,0xd8c4a4,0xccb890][i],roof:0x2a3038});q.position.set(-22+i*8.4,0,-11);g.add(q)}
   H.pat=K.board(3.4,4.2,(x,w,h)=>{paper(x,w,h,'#f8f0dc','#7a4a2a');T2(x,'特許願',w/2,.6,.5,{c:'#2a1a12',f:SERIF,w:900});T2(x,'PATENT · 1888',w/2,1.1,.26,{c:'#1e3f7a'});T2(x,'自動販売器',w/2,1.75,.4,{c:'#b3231c',f:SERIF,w:900});T2(x,'tobacco & other goods',w/2,2.3,.22,{c:'#2a1a12'});T2(x,'俵谷高七',w/2,3.1,.42,{c:'#2a1a12',f:SERIF});T2(x,'Tawaraya Kōshichi',w/2,3.6,.24,{c:'#555'})},{bright:.85});g.add(H.pat);
   H.mb=M([D(K.cyl(.75,.75,2.4,20),0xb3231c,[0,.4,0,0],{p:[0,1.2,0]}),D(K.cyl(.9,.9,.2,20),0x3a2a1a,[0,.3,0,0],{p:[0,2.5,0]}),D(K.box(1.1,1.2,.9),0x8a5a30,[0,.3,0,0],{p:[0,3.2,.0]}),D(K.box(.7,.5,.05),0xf0e0b0,[.25,.6,0,0],{p:[0,3.35,.46]}),D(K.box(.3,.06,.05),0x1a1a1a,[0,.3,0,0],{p:[0,2.85,.46]}),D(K.box(.4,.1,.08),0x1a1a1a,[0,.3,0,0],{p:[0,1.9,.75]})],{pat:K.PAT.wood});H.mb.position.set(-1,0,-3);g.add(H.mb);
   H.st=K.board(1.4,1,(x,w,h)=>{x.fillStyle='#e8e0c8';x.fillRect(0,0,w,h);x.strokeStyle='#3a7a3a';x.lineWidth=.06;x.setLineDash([.08,.06]);x.strokeRect(.06,.06,w-.12,h-.12);T2(x,'3銭',w/2,h/2,.36,{c:'#3a7a3a',f:SERIF,w:900})},{bright:.85});g.add(H.st);
   H.cr3=crowd(24,[-16,0,3,8],17,[0x3a3a4a,0x5a4a3a,0x2a3a5a,0x6a5a4a,0x4a3a2e]);g.add(H.cr3);H.t3=putT(g,3)},
  update(t){const pv=win(t,T('c1',1),E('c2',.3),.4);pop(H.pat,pv);H.pat.position.set(-1,3.6+Math.sin(t*1.3)*.1,-2);H.pat.rotation.y=.1;const mv=ss(T('c4'),T('c4',1.2),t);pop(H.mb,mv);
   const sv=win(t,T('c5',2),E('c5b'),.4);pop(H.st,sv);H.st.position.set(-1+sv*1.6,3.2+sv*.8,-2.2);H.st.rotation.z=Math.sin(t*2)*.1;H.cr3.position.x=Math.sin(t*.2)*2;tset(H.t3,t,{look:-.1})}});
 // ===== 4 二戸の酒蔵 =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:'room',shadow:{c:[0,1,0],r:10},build(g){g.add(M([D(K.box(36,.1,26),0x7a5a3a,[0,.1,0,0],{p:[0,-.05,0]}),D(K.box(36,12,.3),0xe6dcc6,[0,.1,0,0],{p:[0,6,-9]}),D(K.box(36,.6,.4),0x3a2a1a,[0,.1,0,0],{p:[0,7,-8.8]})],{pat:K.PAT.wood}));
   for(let i=0;i<6;i++){const b=barrel();b.scale.setScalar(1.3);b.position.set(-12+i*3,0,-6.6);g.add(b)}for(let i=0;i<3;i++){const b=barrel();b.position.set(8+i*2.4,2.9*0,-4.5-i*.3);g.add(b)}
   g.add(M([D(K.ball(.7,14,12),0x3a6a2a,[0,.3,0,0],{p:[4.6,5,-3]}),D(K.cyl(.02,.02,2,6),0x3a2a1a,[0,.3,0,0],{p:[4.6,6.6,-3]})]));
   g.add(M([D(K.box(1.5,2.6,1.1),0x8a5a30,[0,.3,0,0],{p:[-1,1.3,-3]}),D(K.box(1.2,.8,.05),0xf0e0b0,[.2,.6,0,0],{p:[-1,2.1,-2.42]}),D(K.box(.3,.06,.05),0x1a1a1a,[0,.3,0,0],{p:[-.6,1.5,-2.42]}),D(K.box(.7,.5,.4),0x2a1a12,[0,.3,0,0],{p:[-1,.75,-2.4]}),D(K.cyl(.04,.04,.3,8),0xb0b0b0,[0,.8,0,0],{p:[-1,1.05,-2.3]})],{pat:K.PAT.wood}));
   H.cup=M([D(K.cyl(.2,.16,.34,18),0xf2efe6,[.05,.6,0,0],{p:[0,.17,0]})]);H.cup.position.set(-1,.5,-2.3);g.add(H.cup);H.sk=M([D(K.cyl(.17,.15,.3,18),0xf6f0c0,[.3,.9,0,0],{p:[0,.15,0]})]);H.sk.position.set(-1,.53,-2.3);g.add(H.sk);
   H.drip=K.petals(20,0xf6f0d0);g.add(H.drip);H.cn4=coin(0xc8c8c0,.14);g.add(H.cn4);
   H.lab4=K.board(3,1.2,(x,w,h)=>{x.fillStyle='#fffaf0';x.beginPath();x.roundRect(.05,.05,w-.1,h-.1,.1);x.fill();x.strokeStyle='#7a4a2a';x.lineWidth=.05;x.stroke();T2(x,'酒  1合',w/2,.45,.36,{c:'#b3231c',f:SERIF,w:900});T2(x,'1 gō ≈ 180 ml',w/2,.88,.24,{c:'#2a1a12'})},{bright:.85});g.add(H.lab4);H.t4=putT(g,4)},
  update(t){const cv=ss(T('d4',.3),T('d4',1.6),t);H.cn4.visible=t>T('d4')&&t<T('d4',2);H.cn4.position.set(-.6,mix(2.4,1.5,cv),-2.3);
   const f=ss(T('d4',2),E('d5'),t);H.sk.scale.set(1,Math.max(f,.01),1);H.sk.visible=f>.01;H.drip.visible=f>0&&f<1;H.drip.userData.fall(t,W2(4,-1,.95,-2.3),[.03,.3,.03],1.2);
   const lv=win(t,T('d4',2),E('d5'),.4);pop(H.lab4,lv);H.lab4.position.set(1.4,3.4,-2.2);tset(H.t4,t,{look:-.3})}});
 // ===== 5 1957 噴水式ジュース =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:'room',shadow:{c:[0,1,0],r:12},build(g){g.add(M([D(K.box(40,.1,30),0xe8e2d4,[0,.1,0,0],{p:[0,-.05,0]}),D(K.box(40,12,.3),0xf2ead8,[0,.1,0,0],{p:[0,6,-9]}),...Array.from({length:12},(_,i)=>D(K.box(2.4,.08,2.4),i%2?0xd8d0c0:0xf0ead8,[0,.1,0,0],{p:[-13+i*2.4,.02,-1]}))],{pat:K.PAT.plaster}));
   for(let i=0;i<4;i++)g.add(M([D(K.box(5,3,1.4),0x8a6a4a,[0,.3,0,0],{p:[-14+i*9,1.5,-7.6]}),D(K.box(4.8,.6,1),0xf0e0c0,[.2,.5,0,0],{p:[-14+i*9,3.4,-7.6]})],{pat:K.PAT.wood}));
   g.add(M([D(K.rbox(1.8,2.4,1.2,.1),0xe8e0c8,[.02,.4,0,0],{p:[-1,0,-3]}),D(K.box(1.4,.5,.05),0xe86a2a,[.3,.5,0,0],{p:[-1,1.6,-2.38]}),D(K.box(.5,.4,.3),0x2a2a2a,[0,.3,0,0],{p:[-1,.8,-2.4]}),D(K.cyl(.9,.9,.2,24),0xc8c8cc,[0,.8,0,0],{p:[-1,2.5,-3]})]));
   H.dome=K.mesh(K.merge([D(K.xf(new THREE.SphereGeometry(.85,24,12,0,PI*2,0,PI*.5)),0xcfeaff,[.1,1,0,0])]),K.mat({alpha:.18,glassy:true}));H.dome.position.set(-1,2.6,-3);g.add(H.dome);
   g.add(M([D(K.xf(K.ball(.55,18,10),{s:[1,.5,1]}),0xffa020,[.5,.7,0,0],{p:[-1,2.62,-3]}),D(K.cyl(.06,.06,.5,8),0xffc060,[.6,.7,0,0],{p:[-1,2.95,-3]})]));H.jc=K.petals(80,0xffa020);g.add(H.jc);H.cup5=M([D(K.cyl(.16,.12,.3,16),0xf6f2e6,[.05,.5,0,0],{p:[0,.15,0]}),D(K.cyl(.14,.12,.22,16),0xffa020,[.3,.6,0,0],{p:[0,.17,0]})]);g.add(H.cup5);
   H.co5=[0,1,2].map(k=>{const m=coin([0xd8d8d0,0xd8b048,0xc88a4a][k],.45);g.add(m);return m});
   H.cr5=crowd(16,[-14,-4,1,5],29,[0xb04a3a,0x3a6a9a,0x8a7a6a,0xe8c8a0,0x5a4a6a]);g.add(H.cr5);H.t5=putT(g,5)},
  update(t){H.jc.userData.fall(t,W2(5,-1,3.1,-3),[.6,.4,.6],-.6);const cv=win(t,T('e3',2),E('e4'),.4);pop(H.cup5,cv,1.4);H.cup5.position.set(-.2,2.2+Math.sin(t*2)*.08,-1.6);
   H.co5.forEach((m,k)=>{const v=win(t,T('e5',k?3.5+k*.8:1),END,.4);pop(m,v);m.position.set(-1+(k-1)*1.3,4.6+Math.sin(t*1.5+k)*.12,-1.8);m.rotation.y=Math.sin(t*.8+k)*.5});tset(H.t5,t,{look:-.1})}});
 // ===== 6 1962 町の広場 =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'day',shadow:{c:[0,1,0],r:16},build(g){g.add(M([D(K.box(160,.1,80),0x9a9690,[0,.1,0,0],{p:[0,-.05,0]})],{pat:K.PAT.stone}));
   [[-22,10,14,8,0xc8c0b0],[-9,12,18,8,0xb8b0a0],[5,10,12,8,0xd0c8b8],[18,12,16,8,0xa8a8a0]].forEach(([x,w,h,d,cc],k)=>{const tw=tower(w,h,d,cc,k+3,.15);tw.position.set(x,0,-14);g.add(tw)});
   H.rows6=Array.from({length:14},(_,k)=>{const m=vm({c:k%3==0?0xc8281e:k%3==1?0xeeeef2:0x2a5ab0,lit:.25,seed:k});m.position.set(-12+(k%7)*2,0,-5.4-Math.floor(k/7)*3.2);g.add(m);return m});
   H.g6=live(5,3.6,(x,w,h,u)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'drink machines, 1967 → 1973',w/2,.4,.26,{c:'#1e3f7a'});x.fillStyle='#7a4a2a';x.fillRect(.4,3.1,w-.8,.04);for(let i=0;i<7;i++){const v=Math.pow(1.48,i)/10.5,k=cl(u*7-i);bar(x,.55+i*.6,3.1,.42,2.2*v*k,i==6?'#b3231c':'#e8a040');x.globalAlpha=k;T2(x,String(67+i),.76+i*.6,3.35,.18,{c:'#2a1a12'});x.globalAlpha=1}x.globalAlpha=cl(u*2-1);T2(x,'+48% a year',w*.32,1.1,.36,{c:'#b3231c'});x.globalAlpha=1},{bright:.85});g.add(H.g6);
   H.cr6=crowd(30,[-16,0,1,6],37);g.add(H.cr6);H.t6=putT(g,6)},
  update(t){const n=ss(T('f2'),E('f2'),t)*7+ss(T('f3',2),E('f3'),t)*7;H.rows6.forEach((m,k)=>pop(m,cl(n-k)));
   const gv=win(t,T('f3',.5),E('f4',.2),.4);pop(H.g6,gv);H.g6.position.set(3,4.2,-2);H.g6.rotation.y=-.2;H.g6.userData.set(ss(T('f3',1.5),E('f3'),t));H.cr6.position.x=Math.sin(t*.25)*1.5;tset(H.t6,t,{look:.2})}});
 // ===== 7 駅の売店と缶コーヒー =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:['morning','day',.4],shadow:{c:[0,1,-1],r:14},build(g){g.add(M([D(K.box(120,1.2,10),0xb8b4aa,[0,.1,0,0],{p:[0,.6,-1]}),D(K.box(120,.1,.4),0xe8d040,[.1,.3,0,0],{p:[0,1.22,-5.6]}),D(K.box(120,.3,8),0x5a5048,[0,.1,0,0],{p:[0,-.1,-10]})],{pat:K.PAT.stone}));
   for(let i=0;i<6;i++)g.add(M([D(K.cyl(.15,.15,6,8),0x6a6a70,[0,.2,0,0],{p:[-15+i*6,4.2,1.6]})]));g.add(M([D(K.box(40,.2,7),0x4a5058,[0,.2,0,0],{p:[0,7.3,-1]})]));
   g.add(M([D(K.box(3.4,1.5,1.6),0x6a4a2e,[0,.3,0,0],{p:[-1.2,1.95,-1.8]}),D(K.box(3.6,.2,1.9),0xe8e0c8,[0,.3,0,0],{p:[-1.2,2.8,-1.8]}),D(K.box(3.6,1.6,.1),0x8a6a4a,[0,.3,0,0],{p:[-1.2,3.6,-2.6]}),D(K.box(3.8,.5,2),0xb3231c,[.05,.4,0,0],{p:[-1.2,4.6,-1.8]})],{pat:K.PAT.wood}));
   H.bot=M([D(K.cyl(.12,.12,.55,12),0x7a4a24,[.1,.6,0,0],{p:[0,.27,0]}),D(K.cyl(.06,.1,.18,12),0x7a4a24,[.1,.6,0,0],{p:[0,.63,0]})]);g.add(H.bot);
   H.man=person({hat:'none',hairStyle:'old',hair:0x1a1210,shirt:0x3a3a48,pants:0x2a2a34});H.man.g.position.set(-3.4,1.2,0);H.man.g.rotation.y=face(.3,-1);g.add(H.man.g);
   H.tr=train();g.add(H.tr);H.bigcan=can(0x8a5a30,0xf2efe6);g.add(H.bigcan);H.cf7=K.petals(120,0xf0c848);g.add(H.cf7);
   H.cr7=crowd(20,[5,16,-4,.8],41);H.cr7.position.y=1.2;g.add(H.cr7);
   H.n7=K.board(3.6,1.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'1970  Osaka Expo',w/2,.5,.34,{c:'#1e3f7a'});T2(x,'chilled cans: a huge hit!',w/2,1.05,.26,{c:'#b3231c'})},{bright:.85});g.add(H.n7);
   H.t7=putT(g,7);H.t7.g.position.y=1.2},
  update(t){const tv=ss(T('g2',-.5),T('g2',3),t);H.tr.position.set(mix(60,8,tv),0,-8.2);
   const back=ss(T('g2',3),T('g2',5),t);H.bot.position.set(mix(-2.9,-1.6,back),mix(2.7,2.9,back),mix(.4,-1.6,back));
   H.man.set(t,{arm:[{up:(1-back)*1.6,out:.2,bend:.6},null],look:mix(-.2,.6,tv*(1-back)),walk:0});
   const cv=ss(T('g4',.5),T('g4',1.8),t)*(1-ss(E('g5b'),E('g6'),t));pop(H.bigcan,cv,2.2);H.bigcan.position.set(1,3.2+Math.sin(t*1.6)*.12,-.4);H.bigcan.rotation.y=t*.7;
   const ev=win(t,T('g5',.3),E('g5b'),.4);H.cf7.visible=ev>0;H.cf7.userData.fall(t,W2(7,0,8,-1),[16,6,6],.8);pop(H.n7,ev);H.n7.position.set(-6,5.8,-1.6);tset(H.t7,t,{look:-.2})}});
 // ===== 8 冬の高速道路のサービスエリア =====
 scenes.push({from:S('h1'),to:S('k1'),origin:[OX(8),0,0],sky:['day','sunset',.45],shadow:{c:[0,1,-1],r:16},build(g){g.add(K.ground(180,0xeef3fa,0xd3deee,'snow',.6));g.add(M([D(K.box(60,.06,10),0x4a4a50,[0,.1,0,0],{p:[0,.02,8]}),D(K.box(30,.05,8),0x5a5a60,[0,.1,0,0],{p:[-6,.02,-1]})],{pat:K.PAT.stone}));
   const hs=K.house(14,6,4,{wall:0xd8d0c0,roof:0x3a4a5a});hs.position.set(-4,0,-9);g.add(hs);for(let i=0;i<3;i++){const m=K.mountain(40,22+i*5);m.position.set(-60+i*55,-2,-110);g.add(m)}
   H.vm8=vm({lit:.8,split:true});H.vm8.position.set(-1,0,-3.4);g.add(H.vm8);H.vm8b=vm({lit:.8,split:true,c:0x2a5ab0,seed:3});H.vm8b.position.set(-2.8,0,-3.4);g.add(H.vm8b);
   const tk=truck(0x3a6ab0);tk.position.set(-14,0,7);g.add(tk);const tk2=truck(0x2a8a4a);tk2.position.set(14,0,9);tk2.rotation.y=PI;g.add(tk2);const cr=car(0xc83a2a);cr.position.set(6,0,-.4);g.add(cr);
   H.stm=K.petals(30,0xffffff);g.add(H.stm);H.snow8=K.petals(150,0xffffff);g.add(H.snow8);H.hc=can(0x8a4a2a,0xe8d8b0);g.add(H.hc);
   H.hc8=live(4.4,2.6,(x,w,h,ph)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');if(ph==0){T2(x,'at first',w/2,.4,.26,{c:'#1e3f7a'});x.fillStyle='#f6c0b8';x.beginPath();x.roundRect(.4,.75,1.6,1.4,.1);x.fill();x.fillStyle='#c0d8f6';x.beginPath();x.roundRect(2.4,.75,1.6,1.4,.1);x.fill();T2(x,'winter: HOT',1.2,1.45,.24,{c:'#b3231c'});T2(x,'summer: COLD',3.2,1.45,.24,{c:'#1e3f7a'});T2(x,'or',w/2,1.45,.26,{c:'#555'})}else{T2(x,'two rooms inside',w/2,.4,.26,{c:'#1e3f7a'});x.fillStyle='#f6c0b8';x.beginPath();x.roundRect(.6,.75,1.6,1.4,.1);x.fill();x.fillStyle='#c0d8f6';x.beginPath();x.roundRect(2.2,.75,1.6,1.4,.1);x.fill();T2(x,'HOT',1.4,1.45,.4,{c:'#b3231c'});T2(x,'COLD',3.0,1.45,.4,{c:'#1e3f7a'})}},{bright:.85});g.add(H.hc8);H.t8=putT(g,8)},
  update(t){H.snow8.userData.fall(t,W2(8,0,8,0),[30,10,16],.7);H.stm.userData.fall(t,W2(8,-1,3.2,-2.6),[.6,1.2,.4],-.5);
   const hv=win(t,T('h2',2),E('h4'),.4);pop(H.hc,hv,1.5);H.hc.position.set(.8,2.6+Math.sin(t*2)*.1,-1.8);H.hc.rotation.y=t*.8;
   const pv=win(t,T('h5'),E('h5',.3),.4);pop(H.hc8,pv);H.hc8.position.set(2.6,4.2,-2.4);H.hc8.rotation.y=-.25;H.hc8.userData.set(t>T('h5',4)?1:0);tset(H.t8,t,{look:-.2})}});
 // ===== 9 上尾市役所・災害支援型 =====
 scenes.push({from:S('k1'),to:S('p1'),origin:[OX(9),0,0],sky:'day',shadow:{c:[0,1,-1],r:15},build(g){g.add(M([D(K.box(160,.1,80),0xa8a49c,[0,.1,0,0],{p:[0,-.05,0]})],{pat:K.PAT.stone}));
   const tw=tower(26,16,10,0xd8d4c8,9,.2);tw.position.set(0,0,-13);g.add(tw);g.add(M([D(K.box(8,.4,3),0x6a6a70,[0,.2,0,0],{p:[0,4.2,-6.8]})]));
   for(let i=0;i<6;i++){const p=K.tree(3.6+hash(i)*1.5,0x3f7a35,0x8cbf58,i+2);p.position.set(i<3?-16+i*3:9+i*2,0,-5-hash(i)*2);g.add(p)}
   H.vm9=vm({c:0x2a8a4a,lit:.6,top:0xffe040,seed:5});H.vm9.position.set(-1,0,-3.6);g.add(H.vm9);
   H.fly=Array.from({length:8},(_,k)=>{const m=can(CANS[k%8],0xf2f2ea);m.scale.setScalar(.35);g.add(m);return m});
   H.free=K.board(3.4,1.4,(x,w,h)=>{x.fillStyle='#ffe040';x.beginPath();x.roundRect(.05,.05,w-.1,h-.1,.15);x.fill();T2(x,'FREE',w/2,.6,.62,{c:'#b3231c',w:900});T2(x,'in a disaster',w/2,1.12,.24,{c:'#2a1a12'})},{bright:.9});g.add(H.free);
   H.cr9=crowd(22,[-12,-2,1,5],53);g.add(H.cr9);H.t9=putT(g,9)},
  update(t){const fv=win(t,T('k3',1),E('k4',.5),.4);pop(H.free,fv);H.free.position.set(-1,4.4+Math.sin(t*3)*.08,-2.8);
   H.fly.forEach((m,k)=>{const q=((t-T('k3',1.2))*.6+k/8)%1;const on=t>T('k3',1.2)&&t<E('k4',.3);m.visible=on;if(on){m.position.set(-1.1+(k%4-1.5)*.5+q*(k%2?1.6:-1.6),.4+Math.sin(q*PI)*2.4,-2.6+q*1.8);m.rotation.set(q*6,k,0)}});
   const fl=t>T('k3')&&t<E('k3')?(Math.sin(t*12)>0?1:.3):.6;c.G.uP1.value.set(OX(9)-1,2,-2);c.G.uC1.value.set(fl*.8,fl*.7,.2);tset(H.t9,t,{look:-.1})}});
 // ===== 10 夏の電気・ピークシフト =====
 scenes.push({from:S('p1'),to:S('m1'),origin:[OX(10),0,0],sky:['day','sunset',.2],shadow:{c:[0,1,-1],r:15},build(g){g.add(M([D(K.box(160,.1,80),0xb8aa94,[0,.1,0,0],{p:[0,-.05,0]})],{pat:K.PAT.stone}));
   for(let i=0;i<5;i++){const q=K.house(6.4,5,4,{wall:[0xe8e0d0,0xd8d0c0,0xf0e8d8,0xd0c8b8,0xe0d8c8][i],roof:0x3a4a5a});q.position.set(-18+i*8,0,-10);g.add(q)}for(let i=0;i<3;i++){const p=pole(8);p.position.set(-12+i*12,0,-7);g.add(p)}
   H.vm10=vm({lit:.5,seed:2});H.vm10.position.set(-1,0,-3.6);g.add(H.vm10);
   H.sun=K.board(6,6,(x,w,h)=>{x.fillStyle='#fff0a0';x.beginPath();x.arc(w/2,h/2,2.2,0,7);x.fill()},{bright:1});H.sun.position.set(-26,30,-70);g.add(H.sun);
   H.p24=live(7,3.4,(x,w,h,u,ph)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');if(ph==0){T2(x,'A summer day: cooling power',w/2,.4,.28,{c:'#1e3f7a'});const X0=.5,W=w-1;for(let i=0;i<24;i++){const on=i<7||i>=23;const k=cl(u*24-i);x.globalAlpha=k;x.fillStyle=on?'#4a8ae8':'#e8e2d4';x.fillRect(X0+i*W/24,1.0,W/24-.03,1.1);x.globalAlpha=1;if(i%6==0)T2(x,i+':00',X0+i*W/24+.1,2.35,.18,{c:'#555',al:'left'})}x.globalAlpha=cl(u*2-1);T2(x,'cooling can stop for up to 16 hours',w/2,2.8,.26,{c:'#b3231c'});x.globalAlpha=1}else{T2(x,'power used by machines',w/2,.4,.28,{c:'#1e3f7a'});bar(x,1.4,2.8,1.4,2.0,'#9a9a9a');bar(x,4.2,2.8,1.4,2.0*.3*cl(u*2)+.02,'#3a8a4a');T2(x,'~1995',2.1,3.05,.22,{c:'#2a1a12'});T2(x,'2015',4.9,3.05,.22,{c:'#2a1a12'});x.globalAlpha=cl(u*2-.8);T2(x,'−70%',4.9,1.6,.5,{c:'#3a8a4a',w:900});x.globalAlpha=1}},{bright:.85});g.add(H.p24);
   H.heat=K.petals(40,0xfff0c0);g.add(H.heat);H.cr10=crowd(12,[-12,-1,2,5],61,[0xf2f2ea,0x8ac8e8,0xe8c8a0,0xb04a3a]);g.add(H.cr10);H.t10=putT(g,10)},
  update(t){H.heat.userData.fall(t,W2(10,0,1.5,0),[20,3,8],-.3);const ph=t<T('p6',-.2)?0:1;const pv=win(t,T('p2',1),E('p6',.4),.4);pop(H.p24,pv);H.p24.position.set(2.2,4.3,-2.6);H.p24.rotation.y=-.2;H.p24.userData.set(ph?ss(T('p6',.5),T('p6',3),t):ss(T('p3'),E('p3'),t),ph);tset(H.t10,t,{look:-.2})}});
 // ===== 11 答えのスタジオ =====
 scenes.push({from:S('m1'),to:S('z1'),origin:[OX(11),0,0],sky:['studio','sunset',.35],shadow:{c:[0,1,0],r:10},build(g){studio(g,0xb3231c,0x5a1410);
   H.ans=live(9,5,(x,w,h,ph,u)=>{paper(x,w,h,'#fdf6e3','#b3231c');
     if(ph==0){T2(x,'A vending machine is…',w/2,.6,.36,{c:'#1e3f7a'});[['drinks','#3a6a9a'],['cash','#c89a3a'],['alone, all night','#2a1a12']].forEach(([s,cc],i)=>{const k=cl(u*3-i);x.globalAlpha=k;x.fillStyle=['#e2ecf6','#f6ecd2','#e8e4f0'][i];x.beginPath();x.roundRect(.8+i*2.6,1.4,2.2,2.2,.15);x.fill();T2(x,s,1.9+i*2.6,2.5,.32,{c:cc});x.globalAlpha=1})}
     else if(ph==1){T2(x,'In Japan',w/2,.6,.36,{c:'#1e3f7a'});T2(x,'rarely broken into',w/2,1.6,.5,{c:'#2a1a12'});x.globalAlpha=cl(u*2-.6);T2(x,'→ a symbol of safety',w/2,2.6,.5,{c:'#b3231c'});x.globalAlpha=cl(u*2-1.4);T2(x,'信頼  trust',w/2,3.7,.56,{c:'#2a1a12',f:SERIF,w:900});x.globalAlpha=1}
     else{T2(x,'New jobs, again and again',w/2,.55,.34,{c:'#1e3f7a'});x.fillStyle='#7a4a2a';x.fillRect(.6,2.3,w-1.2,.05);[['1904','stamps'],['~1912','sake'],['1957','juice'],['1969','cans'],['1973','hot'],['2003','free'],['2013','power']].forEach(([a,b],i)=>{const X=1.0+i*1.17,k=cl(u*7-i);x.globalAlpha=k;x.fillStyle='#b3231c';x.beginPath();x.arc(X,2.33,.13,0,7);x.fill();T2(x,a,X,1.75,.3,{c:'#b3231c'});T2(x,b,X,2.85,.26,{c:'#2a1a12'});x.globalAlpha=1});x.globalAlpha=cl(u*7-6.5);x.fillStyle='#ffe08a';x.beginPath();x.roundRect(w/2-3.2,3.5,6.4,.95,.14);x.fill();T2(x,'safe streets + new ideas',w/2,3.97,.36,{c:'#b3231c'});x.globalAlpha=1}},{bright:.85});
   H.ans.position.set(0,3.8,-2.8);g.add(H.ans);H.cf11=K.petals(90,0xf0c848);g.add(H.cf11);H.t11=putT(g,11)},
  update(t){const ph=t<T('m4',-.2)?0:t<T('m7',-.2)?1:2;const u=ph==0?ss(T('m2',.5),E('m2'),t):ph==1?ss(T('m4'),E('m5b'),t):ss(T('m8'),E('m8'),t);H.ans.userData.set(ph,u);const cv=t>T('m9',2);H.cf11.visible=cv;H.cf11.userData.fall(t,W2(11,0,6,-1),[10,8,8],.6);tset(H.t11,t,{look:.3,happy:win(t,T('m6'),E('m9'),.4)*.6})}});
 // ===== 12 夜の町角（終わり） =====
 scenes.push({from:S('z1'),to:99999,origin:[OX(12),0,0],sky:'night',shadow:{c:[0,1,-2],r:14},build(g){nightStreet(g,5);H.vm12=vm({lit:.9,split:true,seed:4});H.vm12.position.set(0,0,-3);g.add(H.vm12);const m2=vm({lit:.9,c:0x2a5ab0,seed:6});m2.position.set(-13,0,-3);g.add(m2);
   H.hot12=can(0x8a4a2a,0xe8d8b0);g.add(H.hot12);H.stm12=K.petals(20,0xffffff);g.add(H.stm12);H.t12=putT(g,12)},
  update(t){c.G.uP1.value.set(OX(12),1.8,-1.8);c.G.uC1.value.set(1.6,1.5,1.6);c.G.uP2.value.set(OX(12)-13,1.8,-1.8);c.G.uC2.value.set(.7,.8,1.2);
   const hv=ss(T('z2',2),T('z2',3.5),t);pop(H.hot12,hv,.5);H.hot12.position.set(TP[12][0]-.2+hv*.3,mix(.4,2.0,hv),TP[12][1]-.8);H.stm12.visible=hv>.5;H.stm12.userData.fall(t,W2(12,TP[12][0]+.1,2.8,TP[12][1]-.8),[.2,.6,.2],-.4);
   tset(H.t12,t,{arm:[{up:Math.max(react(t)*2.3,hv*1.2),out:.2,bend:.5},{up:win(t,T('z4'),END,.4)*2.6,out:.3}],look:-.1,happy:.4})}});
 // ---- カメラ ----
 const cam=[],cuts=[];const k=(t,a,b,d,x,y,z,f=40)=>cam.push([t,a,b,d,x,y,z,f]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};const X=OX;
 const tc=(id,i,y0=2.05)=>{const y=yawT(i);kc(T(id,-.15),y,6,6,X(i)+TP[i][0],y0,TP[i][1],40);k(E(id,.3),y+7,6,5.5,X(i)+TP[i][0],y0,TP[i][1],40)};
 // 0
 k(0,95,8,26,X(0),4,-4,46);k(T('o1',4),88,6,12,X(0),2,-3,44);k(E('o1',.2),80,4,8,X(0)+.4,1.9,-2.6,42);tc('o2',0);kc(T('o3',-.15),70,10,24,X(0)-4,3,-3,48);k(E('o3'),110,12,34,X(0)+2,4,-3,50);k(T('o4'),92,6,14,X(0),2.4,-2.6,44);tc('o5',0);kc(T('o6',-.15),105,8,16,X(0)+1,2.6,-1,44);k(T('o7'),88,12,26,X(0),4,-4,48);tc('o8',0);
 // 1
 kc(S('a1'),90,6,11.5,X(1),3.6,-2.4,42);k(T('a2'),94,6,12,X(1)-.4,3.6,-2.4,42);k(T('a3'),88,4,11,X(1),3.6,-2.6,40);tc('a4',1);kc(T('a5',-.15),92,4,11,X(1),3.6,-2.6,40);k(T('a5b'),86,6,12,X(1)+.3,3.5,-2.4,42);k(T('a6'),94,6,11,X(1),3.6,-2.6,40);k(T('a7'),102,14,15,X(1)-1,2.6,-1,46);
 // 2
 kc(S('b1'),92,14,30,X(2),5,-8,50);k(T('b1',5),84,8,20,X(2),4,-6,46);k(T('b2'),100,8,9,X(2)-1,2.6,-2.6,42);k(T('b3'),70,4,5.5,X(2)-1,2.4,-2.6,40);tc('b4',2);kc(T('b5',-.15),95,10,18,X(2),4,-6,46);k(T('b6'),82,16,26,X(2),5,-8,48);
 // 3
 kc(S('c1'),95,10,24,X(3),3.4,-6,48);k(T('c1',3),88,6,11,X(3)-1,3.4,-2,42);k(T('c2'),96,6,12,X(3)-1,3.2,-2.4,42);tc('c3',3);kc(T('c4',-.15),80,8,13,X(3)-1,2.6,-3,44);k(T('c5'),92,6,8,X(3)-1,2.8,-3,40);k(T('c5b'),100,10,12,X(3),3,-2.4,44);k(T('c6'),88,14,24,X(3),4,-5,48);
 // 4
 kc(S('d1'),90,12,24,X(4),4,-5,48);k(T('d2'),82,6,11,X(4)-1,2.2,-3,44);tc('d3',4);kc(T('d4',-.15),95,8,6.5,X(4)-1,1.4,-2.4,40);k(T('d5'),80,14,4.2,X(4)-1,.8,-2.3,38);tc('d6',4);kc(T('d7',-.15),100,10,14,X(4),2.6,-3,46);
 // 5
 kc(S('e1'),92,10,22,X(5),3,-4,48);k(T('e2'),85,12,8,X(5)-1,2.8,-3,42);k(T('e3'),100,6,9,X(5)-1,2.4,-2.6,42);tc('e4',5);kc(T('e4b',-.15),90,8,14,X(5)-1,3,-3,44);k(T('e5'),92,4,10,X(5)-1,4,-2,42);k(E('e5'),84,6,11,X(5)-1,4,-2,42);
 // 6
 kc(S('f1'),95,10,30,X(6),4,-6,50);k(T('f2'),80,8,20,X(6)-5,3,-6,48);k(T('f3'),92,6,11,X(6)+3,4,-2,42);tc('f4',6);kc(T('f4b',-.15),105,14,22,X(6)-5,3,-7,48);k(T('f5'),88,10,18,X(6),3,-5,46);
 // 7
 kc(S('g1'),92,8,18,X(7)-1.5,3.4,-1.5,46);k(T('g1',4),80,6,9,X(7)-2.6,3.6,-1,42);k(T('g2'),100,8,20,X(7),3.4,-3,48);tc('g3',7,3.25);kc(T('g4',-.15),90,6,10,X(7)+1,3.6,-.4,42);k(T('g5'),96,14,24,X(7),5,-2,48);k(T('g5b'),86,8,11,X(7)+1,3.6,-.4,42);k(T('g6'),94,10,16,X(7),3.4,-1,46);
 // 8
 kc(S('h1'),95,10,30,X(8),4,-3,50);k(T('h1b'),84,6,12,X(8)-1.8,2.4,-3,44);k(T('h2'),96,6,9,X(8)-1,2.4,-3,42);k(T('h3'),110,12,22,X(8),3,-2,48);tc('h4',8);kc(T('h5',-.15),90,8,12,X(8),3.4,-3,44);k(T('h6'),92,4,5.5,X(8)-1,2,-2.8,40);k(E('h6'),86,4,6,X(8)-1,2,-2.8,40);
 // 9
 kc(S('k1'),92,12,32,X(9),6,-8,50);k(T('k2'),85,6,12,X(9)-1,2.4,-3.4,44);k(T('k3'),96,8,11,X(9)-1,2.6,-3,44);tc('k4',9);kc(T('k5',-.15),100,14,26,X(9),5,-6,48);k(T('k5b'),84,8,14,X(9)-1,3,-3.6,46);
 // 10
 kc(S('p1'),92,8,26,X(10),4,-4,48);k(T('p2'),84,6,12,X(10),3,-3,44);k(T('p3'),92,4,11,X(10)+1.6,4,-2.6,42);tc('p4',10);kc(T('p5',-.15),96,8,13,X(10)+.4,3,-3,44);k(T('p5b'),86,6,8,X(10)-1,2,-3.4,42);k(T('p6'),92,4,11,X(10)+1.8,4,-2.6,42);
 // 11
 kc(S('m1'),90,10,18,X(11),3.4,-2,46);k(T('m2'),92,4,12,X(11),3.8,-2.8,42);tc('m3',11);kc(T('m4',-.15),88,4,11.5,X(11),3.8,-2.8,40);k(T('m5b'),94,6,12,X(11),3.8,-2.8,42);tc('m6',11);kc(T('m7',-.15),90,4,12,X(11),3.8,-2.8,42);k(T('m9'),96,6,12,X(11),3.8,-2.8,42);k(E('m9'),100,12,18,X(11)+1,3.4,-1.6,46);
 // 12
 kc(S('z1'),95,8,26,X(12),4,-4,48);k(T('z2'),85,6,9,X(12)+1.4,2.2,-1.6,42);tc('z3',12);kc(T('z4',-.15),95,8,10,X(12)+1.6,2.4,-.6,42);k(END,92,14,30,X(12),5,-6,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('b1',2),E('b1'),'Alexandria','an ancient temple',()=>W2(2,0,9.6,-7),90,1],[T('c4',1.5),E('c4'),'stamps & postcards','自働郵便切手葉書売下機',()=>W2(3,-1,4.4,-3),90,1],[T('d1',2),E('d1'),'Ninohe, Iwate','二戸市 · a sake brewery',()=>W2(4,-1,3.2,-3),90,1],[T('e2',.5),E('e2'),'juice fountain','噴水式ジュース自販機',()=>W2(5,-1,3.8,-3),90,1],[T('g1',1),E('g1'),'station kiosk','駅の売店',()=>W2(7,-1.2,5.4,-1.8),90,1],[T('h1',1),E('h1'),'highway rest area','サービスエリア',()=>W2(8,-4,6.6,-9),90,1],[T('k1',1.5),E('k1'),'Ageo City Hall','上尾市役所',()=>W2(9,0,17,-8),90,1],[T('k2',.5),E('k2'),'disaster support machine','災害支援型自販機',()=>W2(9,-1,3.4,-3.6),90,-1],[T('p2',1),E('p2'),'peak shift machine','ピークシフト自販機',()=>W2(10,-1,3.4,-3.6),90,-1]];
 const titles=[[T('o4',.3),E('o5',.3),'Why So Many Vending Machines?','Japan, one machine at a time',250]];
 const TAG=[['a1','Clue 1','Counting the machines'],['b1','Clue 2','Holy water for a coin'],['c1','Clue 3','Stamps from a box'],['d1','Clue 4','A sake machine'],['e1','Clue 5','The juice fountain'],['f1','Clue 6','Machines everywhere'],['g1','Clue 7','Coffee in a can'],['h1','Clue 8','Hot drinks in winter'],['k1','Clue 9','Free in a disaster'],['p1','Clue 10','Saving power'],['m1','The answer','Safe streets, new ideas'],['z1','','']];
 function hud(x,t){for(let i=0;i<TAG.length-1;i++){const a=T(TAG[i][0],-.1),b=T(TAG[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,TAG[i][1],64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,TAG[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  {const a=win(t,T('b3',.2),E('b3',.6),.3);if(panel(x,1300,190,560,320,a)){x.globalAlpha=a;const q=ss(T('b3',.5),T('b3',3),t);ht(x,'coin → plate tips → valve opens',1580,240,26,{c:'#1e3f7a'});x.save();x.translate(1580,380);x.strokeStyle='#7a4a2a';x.lineWidth=10;x.beginPath();x.moveTo(-10,30);x.lineTo(0,0);x.lineTo(10,30);x.stroke();x.rotate(.35*q);x.fillStyle='#7a4a2a';x.fillRect(-170,-8,340,14);x.fillStyle='#c89a3a';x.beginPath();x.arc(-130,-22-q*0,16,0,7);x.fill();x.restore();x.fillStyle='#4a8ae8';if(q>.5){x.globalAlpha=a*(q-.5)*2;x.fillRect(1760,330,14,140)}x.globalAlpha=1}}
  {const a=win(t,T('b5',.3),E('b5',.4),.3);if(panel(x,1360,200,480,250,a)){x.globalAlpha=a;ht(x,'Hero of Alexandria',1600,270,36,{c:'#b3231c'});ht(x,'wrote about it…',1600,330,28);ht(x,'inventor? unknown',1600,395,30,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('c5',.3),E('c5',.4),.3);if(panel(x,1360,190,480,300,a)){x.globalAlpha=a;ht(x,'1904',1600,250,52,{c:'#b3231c'});ht(x,'wooden box · about 72 cm',1600,320,28);ht(x,'stamp: 3 sen',1600,380,32,{c:'#1e3f7a'});ht(x,'postcard: 1.5 sen',1600,435,32,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('c6',.3),E('c6',-1),.3);if(panel(x,1380,200,460,220,a)){x.globalAlpha=a;ht(x,'Japan\'s oldest',1610,270,40,{c:'#b3231c'});ht(x,'vending machine',1610,340,36);x.globalAlpha=1}}
  {const a=win(t,T('d2',.3),E('d2',.4),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;ht(x,'found 1987',1610,260,36,{c:'#1e3f7a'});ht(x,'around 1912',1610,335,48,{c:'#b3231c'});ht(x,'(estimated)',1610,400,26);x.globalAlpha=1}}
  {const a=win(t,T('d4',.3),E('d5',.4),.3);if(panel(x,1380,200,460,260,a)){x.globalAlpha=a;ht(x,'5 sen → 1 gō',1610,265,44,{c:'#b3231c'});ht(x,'≈ 180 ml',1610,330,32);const s=Math.min(35,Math.floor(ss(T('d5'),E('d5'),t)*35));x.globalAlpha=a*ss(T('d5'),T('d5',.5),t);ht(x,'⏱ '+s+' s',1610,405,48,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('d7',.3),E('d7',.4),.3);if(panel(x,1360,200,480,230,a)){x.globalAlpha=a;ht(x,'日本最初の飲料自販機',1600,280,40,{f:SERIF,c:'#b3231c'});ht(x,'Japan\'s first drink machine',1600,355,28);x.globalAlpha=1}}
  {const a=win(t,T('e1',.3),E('e1',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'October 1957',1610,270,40,{c:'#1e3f7a'});ht(x,'Hoshizaki',1610,345,44,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('e3',.3),E('e3',.4),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;ht(x,'first with cooling',1610,265,32,{c:'#1e3f7a'});ht(x,'1 cup',1610,330,34);ht(x,'10 yen',1610,400,58,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('e4b',.3),E('e4b',.4),.3);if(panel(x,1380,200,460,220,a)){x.globalAlpha=a;ht(x,'1961',1610,265,48,{c:'#b3231c'});ht(x,'“Oasis”',1610,345,48);x.globalAlpha=1}}
  {const a=win(t,T('e5',.3),E('e5',.4),.3);if(panel(x,1340,200,500,250,a)){x.globalAlpha=a;ht(x,'1957: 100-yen coin',1590,270,34,{c:'#1e3f7a'});ht(x,'1959: new 100, 50, 10',1590,340,34,{c:'#b3231c'});ht(x,'→ the “coin age”',1590,400,28);x.globalAlpha=1}}
  {const a=win(t,T('f1',.3),E('f2',.4),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;ht(x,'1962',1610,265,52,{c:'#b3231c'});ht(x,'880 machines',1610,340,44);ht(x,'in the first year',1610,400,26);x.globalAlpha=1}}
  {const a=win(t,T('f2b',.3),E('f2b',.4),.3);if(panel(x,1340,200,500,230,a)){x.globalAlpha=a;ht(x,'Mitsubishi Heavy Industries',1590,275,30,{c:'#1e3f7a'});ht(x,'+ Vendo (USA)',1590,345,38,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('f4b',.3),E('f4b',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'1970: can machines',1610,270,36,{c:'#1e3f7a'});ht(x,'just 37',1610,350,56,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('g2',.3),E('g2',.4),.3);if(panel(x,1380,200,460,220,a)){x.globalAlpha=a;ht(x,'もったいない',1610,280,56,{f:SERIF,c:'#b3231c'});ht(x,'mottainai · what a waste',1610,355,28);x.globalAlpha=1}}
  {const a=win(t,T('g4',.3),E('g4',.4),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;ht(x,'1969',1610,265,56,{c:'#b3231c'});ht(x,'UCC milk coffee',1610,340,36);ht(x,'world\'s first canned coffee',1610,400,24,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('g5b',.3),E('g5b',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'by 2018',1610,265,32,{c:'#1e3f7a'});ht(x,'~15 billion cans',1610,345,44,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('h1b',.3),E('h2',.4),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;ht(x,'1972: Pokka canned coffee',1610,260,28,{c:'#1e3f7a'});ht(x,'1973',1610,330,56,{c:'#b3231c'});ht(x,'hot cans from a machine',1610,400,28);x.globalAlpha=1}}
  {const a=win(t,T('h3',.3),E('h3',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'Yoro rest area',1610,270,40,{c:'#b3231c'});ht(x,'Meishin Expressway',1610,345,32);x.globalAlpha=1}}
  {const a=win(t,T('h6',.3),E('h6',.6),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;x.fillStyle='#e8281e';x.fillRect(1440,250,90,40);ht(x,'= HOT',1660,272,44,{c:'#e8281e'});x.fillStyle='#1e6ae8';x.fillRect(1440,350,90,40);ht(x,'= COLD',1660,372,44,{c:'#1e6ae8'});x.globalAlpha=1}}
  {const a=win(t,T('k1',.3),E('k1',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'March 2003',1610,270,44,{c:'#b3231c'});ht(x,'Ageo, Saitama',1610,345,36);x.globalAlpha=1}}
  {const a=win(t,T('k5',.3),E('k5',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'end of 2012',1610,265,32,{c:'#1e3f7a'});ht(x,'~8,000',1610,345,60,{c:'#b3231c'});x.globalAlpha=1}}{const a=win(t,T('k5b',.3),E('k5b',.4),.3);if(panel(x,1340,200,500,260,a)){x.globalAlpha=a;ht(x,'2011 earthquake',1590,260,32,{c:'#1e3f7a'});ht(x,'400+ machines',1590,330,40,{c:'#b3231c'});ht(x,'88,000+ free drinks',1590,395,34);x.globalAlpha=1}}
  {const a=win(t,T('p5b',.3),E('p5b',.4),.3);if(panel(x,1360,200,480,230,a)){x.globalAlpha=a;ht(x,'cooling heat',1600,275,40,{c:'#1e6ae8'});ht(x,'→ warms hot drinks',1600,345,36,{c:'#e8281e'});x.globalAlpha=1}}
  if(t>T('m9',.3)&&t<S('z1')){const a=win(t,T('m9',.3),S('z1'),.4);x.save();x.globalAlpha=a;tx(x,'Safe streets + 100 years of new ideas',960,1000-130,48,{al:'center',w:900,c:'#ffdc6b',st:10});x.restore()}
  if(t>T('z4',-.2)){const a=ss(T('z4',-.2),T('z4',.8),t);tx(x,'See you at the next machine!',960,330,84,{al:'center',w:700,f:SERIF,st:14,c:'#fff',a})}
  if(t>S('b1')&&t<S('f1'))tx(x,'*Illustration, not the real machine',1856,1060,22,{al:'right',a:.8});
  if(t>S('f1')&&t<S('m1'))tx(x,'*Illustration',1856,1060,22,{al:'right',a:.8})}
 function hudV(x,t){}
 function thumb(x){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,1920,1080);tx(x,'WHY SO MANY',960,250,170,{al:'center',w:900,st:24,c:'#fff'});tx(x,'VENDING MACHINES?',960,440,150,{al:'center',w:900,st:26,c:'#ffdc6b'});tx(x,'Japan · about 4 million machines',960,1000,60,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
