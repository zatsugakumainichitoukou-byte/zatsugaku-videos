// 2027-01-06 Taro Explains Japan「Why do Japanese trains leave on time to the second?」 朝の南流山のホーム（20秒早発）→ 能登川のホーム（25秒・取り残された人）→ 江戸の町（不定時法）→ 石町の時の鐘 → 1872 新橋の汽車 → 明治の役所（改暦・24時間・標準時と明石）→ 1920 時の記念日と漏刻 → 運転台の指差喚呼 → 富士と新幹線（平均遅延）→ 東京駅の7分清掃 → 改札と遅延証明書 → 答えのスタジオ（約束の鎖）→ 夕方のホーム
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
const hms=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s/60)%60,q=s%60;return h+':'+String(m).padStart(2,'0')+':'+String(q).padStart(2,'0')};
// ---- 小物 ----
// 今の電車（+x 向きに長い。床が y=0、車体は y=-1〜3.6）
function emu(n=3,c=0xd8dce0,st=0x2a5ab0,st2=0xc8281e){const L=[],len=16;for(let k=0;k<n;k++){const x0=-k*(len+.4);L.push(D(K.rbox(len,4.6,3.2,.35),c,[.02,.7,0,0],{p:[x0,-1,0]}),D(K.box(len+.02,.28,3.68),st,[.05,.5,0,0],{p:[x0,.5,0]}),D(K.box(len+.02,.12,3.68),st2,[.05,.5,0,0],{p:[x0,.85,0]}));for(let i=0;i<5;i++)L.push(D(K.box(1.5,1.2,3.7),0x3a5a7a,[.35,.95,0,0],{p:[x0-6+i*3,2.2,0]}));for(const dx of[-4.5,1.5])L.push(D(K.box(1.3,3.2,3.72),0x8a9098,[.02,.6,0,0],{p:[x0+dx,.7,0]}),D(K.box(.5,1.2,3.76),0x3a5a7a,[.35,.9,0,0],{p:[x0+dx-.3,2.2,0]}),D(K.box(.5,1.2,3.76),0x3a5a7a,[.35,.9,0,0],{p:[x0+dx+.3,2.2,0]}));L.push(D(K.box(len,.3,3),0x3a3a3e,[0,.3,0,0],{p:[x0,-1.1,0]}))}
 L.push(D(K.box(.1,1.4,2.6),0x1a2a3a,[.3,.9,0,0],{p:[len/2+.24,2.3,0]}),D(K.box(.12,.3,.5),0xfff0c0,[1.5,.5,0,0],{p:[len/2+.25,.2,1.1]}),D(K.box(.12,.3,.5),0xfff0c0,[1.5,.5,0,0],{p:[len/2+.25,.2,-1.1]}));return M(L)}
// 新幹線（白・青いすじ・長い鼻。先頭は +x）
function bullet(n=3){const L=[],len=18;for(let k=0;k<n;k++){const x0=-k*(len+.3);L.push(D(K.rbox(len,3.8,3.3,.5),0xf4f4f2,[.02,.8,0,0],{p:[x0,-.8,0]}),D(K.box(len+.02,.34,3.96),0x1e4aa8,[.05,.5,0,0],{p:[x0,.6,0]}),D(K.box(len+.02,.1,3.96),0x1e4aa8,[.05,.5,0,0],{p:[x0,1.05,0]}));for(let i=0;i<10;i++)L.push(D(K.box(.9,.7,3.98),0x3a5a7a,[.35,.9,0,0],{p:[x0-7.6+i*1.6,1.9,0]}))}
 L.push(D(K.xf(K.ball(1,28,18),{s:[6.5,1.9,1.65]}),0xf4f4f2,[.02,.8,0,0],{p:[len/2,1.0,0]}),D(K.xf(K.ball(1,20,12),{s:[2.2,.55,1.2]}),0x1a2a3a,[.3,.9,0,0],{p:[len/2+1.2,2.15,0]}),D(K.xf(K.ball(1,20,12),{s:[6.3,.22,1.67]}),0x1e4aa8,[.05,.5,0,0],{p:[len/2,.6,0]}));return M(L)}
// 蒸気機関車と客車（1872）
function steam(){const L=[D(K.xf(K.cyl(1.1,1.1,6,22),{r:[0,0,PI/2]}),0x1a1a1e,[0,.6,0,0],{p:[1,1.9,0]}),D(K.cyl(.35,.5,1.8,14),0x1a1a1e,[0,.6,0,0],{p:[3.4,3.6,0]}),D(K.cyl(.6,.35,.5,14),0x1a1a1e,[0,.6,0,0],{p:[3.4,4.6,0]}),D(K.box(2.4,3.6,2.6),0x2a5a3a,[0,.4,0,0],{p:[-2.8,2.2,0]}),D(K.box(2.8,.25,3),0x1a1a1e,[0,.4,0,0],{p:[-2.8,4.1,0]}),D(K.box(8.4,.4,2.4),0x3a2a1a,[0,.3,0,0],{p:[0,.55,0]}),D(K.ball(.4,12,8),0xd8b048,[.1,.9,0,0],{p:[1.2,3.1,0]}),D(K.box(.3,.5,.5),0xfff0c0,[1,.5,0,0],{p:[4.1,2.4,0]})];
 for(const x of[-2.6,-.6,1.6,3.4])for(const z of[1.2,-1.2])L.push(D(K.xf(K.cyl(x>0&&x<3?.85:.55,x>0&&x<3?.85:.55,.2,20),{r:[PI/2,0,0]}),0xa8281e,[0,.4,0,0],{p:[x,x>0&&x<3?.85:.55,z]}));
 for(let k=0;k<3;k++){const x0=-10-k*8;L.push(D(K.box(7.2,2.8,2.6),[0x7a4a2a,0x8a5a30,0x6a3a22][k],[0,.3,0,0],{p:[x0,2.2,0]}),D(K.box(7.6,.25,2.9),0x2a2a2a,[0,.3,0,0],{p:[x0,3.7,0]}),D(K.box(7.2,.3,2.4),0x2a1a10,[0,.3,0,0],{p:[x0,.7,0]}));for(let i=0;i<4;i++)L.push(D(K.box(.9,.8,2.64),0xe8d8a8,[.3,.6,0,0],{p:[x0-2.6+i*1.7,2.6,0]}));for(const x of[-2.4,2.4])for(const z of[1.2,-1.2])L.push(D(K.xf(K.cyl(.5,.5,.18,16),{r:[PI/2,0,0]}),0x3a2a1a,[0,.3,0,0],{p:[x0+x,.5,z]}))}
 return M(L,{pat:K.PAT.wood})}
function rails(len=200,z=0,y=-1.15){return M([D(K.box(len,.12,.14),0x8a8a90,[0,.8,0,0],{p:[0,y+.2,z+.75]}),D(K.box(len,.12,.14),0x8a8a90,[0,.8,0,0],{p:[0,y+.2,z-.75]}),...Array.from({length:Math.floor(len/1.2)},(_,i)=>D(K.box(.35,.12,2.4),0x5a4a3a,[0,.1,0,0],{p:[-len/2+i*1.2,y+.06,z]})),D(K.box(len,.08,4.4),0x7a7468,[0,.05,0,0],{p:[0,y,z]})],{pat:K.PAT.stone})}
// ホーム（上面 y=0、線路側の端 z=-2.2、奥に線路）
function platform(g,o={}){g.add(M([D(K.box(70,1.2,8),o.c||0xb8b4ac,[0,.1,0,0],{p:[0,-.6,1.8]}),D(K.box(70,.02,.4),0xe8c030,[.05,.3,0,0],{p:[0,.01,-1.5]}),D(K.box(70,.02,.12),0xf4f4f0,[.05,.3,0,0],{p:[0,.012,-2.1]})],{pat:K.PAT.stone}));g.add(rails(200,-4.2));
 if(o.roof!==false){const L=[];for(let i=0;i<8;i++)L.push(D(K.cyl(.16,.16,6,10),0x6a7078,[0,.5,0,0],{p:[-28+i*8,3,1.6]}));L.push(D(K.box(70,.3,6),o.rc||0x8a9098,[0,.3,0,0],{p:[0,6.1,1.2]}));g.add(M(L))}
 g.add(K.ground(260,o.g1||0x7f9a5a,o.g2||0x5f7a48,'grass',.5).translateY(-1.3).translateZ(-60))}
function sign(w,h,draw){return K.board(w,h,draw,{bright:.9})}
function crowd(n,area,seed=1,cols,hats){const L=[];const C=cols||[0x2a2a34,0x4a3a2e,0x6a2a2a,0x2a3a5a,0x3a4a3a,0x8a7a6a,0x1a1a1a,0x5a4a6a,0xb04a3a,0x3a6a9a];for(let i=0;i<n;i++){const x=area[0]+hash(i*3+seed)*(area[1]-area[0]),z=area[2]+hash(i*7+seed)*(area[3]-area[2]),h=.9+hash(i+seed*9)*.25,c=C[(i+seed)%C.length];L.push(D(K.cyl(.26*h,.36*h,1.5*h,10),c,[0,.2,0,0],{p:[x,.75*h,z]}),D(K.ball(.24*h,12,8),0xf2c49a,[0,.2,0,0],{p:[x,1.75*h,z]}),D(K.xf(new THREE.SphereGeometry(.25*h,12,6,0,PI*2,0,PI*.5)),hats?hats[i%hats.length]:hash(i)>.85?0xb8b0a8:0x1a1210,[0,.3,0,0],{p:[x,1.8*h,z]}))}return M(L)}
function edoHouses(g,seed=0){for(let i=0;i<8;i++){const q=K.house(6.6,4.2,3.6,{wall:[0xd8c8a8,0xcbb894,0xe0d0b0,0xc8b898,0xd8c4a4,0xccb890][(i+seed)%6],roof:0x2a3038});q.position.set(-30+i*8.2,0,-11-(i%2)*1.5);g.add(q)}}
function bellTower(){const L=[];for(const a of[1,-1])for(const b of[1,-1])L.push(D(K.box(.4,7,.4),0x5a3a22,[0,.2,0,0],{p:[a*1.6,3.5,b*1.6]}));L.push(D(K.box(4.2,.4,4.2),0x4a3020,[0,.2,0,0],{p:[0,1.2,0]}),D(K.box(4.4,.3,4.4),0x4a3020,[0,.2,0,0],{p:[0,7,0]}),D(K.xf(new THREE.CylinderGeometry(.3,3.9,1.8,4,1),{r:[0,PI/4,0]}),0x2a3038,[0,.3,0,0],{p:[0,8,0]}),D(K.box(4.6,.4,4.6),0x8a8070,[0,.1,0,0],{p:[0,.2,0]}));return M(L,{pat:K.PAT.wood})}
function bell(){const L=[D(K.cyl(.75,.95,1.9,24),0x5a6a4a,[0,.7,0,0],{p:[0,-1.2,0]}),D(K.xf(new THREE.SphereGeometry(.75,24,10,0,PI*2,0,PI*.5)),0x5a6a4a,[0,.7,0,0],{p:[0,-.25,0]}),D(K.tor(.2,.07,8,16),0x4a5a3a,[0,.7,0,0],{p:[0,.55,0]})];for(const y of[-.6,-1.6])L.push(D(K.tor(.86,.05,6,28),0x4a5a3a,[0,.7,0,0],{p:[0,y,0],r:[PI/2,0,0]}));return M(L)}
function tank(w=1.4,h=1){return M([D(K.box(w,h,w),0x8a6a44,[0,.3,0,0],{p:[0,h/2,0]}),D(K.box(w*.86,.06,w*.86),0x5aa8e8,[.2,.9,0,0],{p:[0,h-.06,0]})],{pat:K.PAT.wood})}
function clockTower(){const L=[D(K.box(2.2,9,2.2),0xe8e4d8,[0,.2,0,0],{p:[0,4.5,0]}),D(K.xf(new THREE.CylinderGeometry(.2,1.8,2,4,1),{r:[0,PI/4,0]}),0x3a6a8a,[0,.3,0,0],{p:[0,10,0]}),D(K.xf(K.cyl(.9,.9,.1,28),{r:[PI/2,0,0]}),0xffffff,[.3,.5,0,0],{p:[0,7.6,1.12]}),D(K.box(.08,.7,.05),0x1a1a1a,[0,.3,0,0],{p:[0,7.9,1.2]}),D(K.box(.5,.08,.05),0x1a1a1a,[0,.3,0,0],{p:[.22,7.6,1.2]})];return M(L,{pat:K.PAT.stone})}
function poleClock(){return M([D(K.cyl(.14,.18,6,12),0x3a3a3e,[0,.4,0,0],{p:[0,3,0]}),D(K.xf(K.cyl(1,1,.3,28),{r:[PI/2,0,0]}),0x2a2a2e,[0,.5,0,0],{p:[0,6.6,0]}),D(K.xf(K.cyl(.88,.88,.32,28),{r:[PI/2,0,0]}),0xfaf6ea,[.35,.4,0,0],{p:[0,6.6,0]}),D(K.box(.08,.7,.36),0x1a1a1a,[0,.3,0,0],{p:[0,6.88,0]}),D(K.box(.5,.08,.36),0x1a1a1a,[0,.3,0,0],{p:[.22,6.6,0]})])}
function signal(){return M([D(K.cyl(.12,.12,5,10),0x5a5a60,[0,.4,0,0],{p:[0,2.5,0]}),D(K.rbox(.9,2.2,.6,.15),0x1a1a1e,[0,.4,0,0],{p:[0,4.4,0]}),D(K.xf(K.cyl(.28,.28,.1,18),{r:[PI/2,0,0]}),0x30ff70,[2.5,.5,0,0],{p:[0,5.0,.32]}),D(K.xf(K.cyl(.28,.28,.1,18),{r:[PI/2,0,0]}),0x3a1a1a,[0,.5,0,0],{p:[0,4.4,.32]}),D(K.xf(K.cyl(.28,.28,.1,18),{r:[PI/2,0,0]}),0x3a3a1a,[0,.5,0,0],{p:[0,3.8,.32]})])}
function gate(){return M([D(K.rbox(3.2,2.2,.9,.12),0xd8dce0,[0,.5,0,0]),D(K.box(3,.1,.7),0x2a2a2e,[0,.5,0,0],{p:[0,2.22,0]}),D(K.box(.6,.3,.5),0x2a8a4a,[.6,.5,0,0],{p:[1.1,2.3,0]})])}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const taro=(o={})=>person({shirt:0x2f79c9,...o});
 const TID=['o2','o6','o9','a4','b5','c4','d3','e4','f4','g4','h5','k4','p4','m7','z3'];
 const react=t=>{let s=0;for(const id of TID)s=Math.max(s,win(t,T(id,-.1),E(id,.3),.15,.3));return s};
 const tset=(p,t,o={})=>{const r=react(t);p.set(t,{talk:talk('T'),sup:r*.7,arm:[{up:r*2.3,out:.3},{up:r*1.4,out:.3,bend:.4}],hop:r*.18*Math.abs(Math.sin(t*7)),...o})};
 const TP=[[4,1.4],[4,1.4],[3.6,2.2],[3.6,2.4],[4.4,2.6],[3.6,2.2],[3.8,2.4],[2.6,1.8],[4,3],[4.6,1.6],[3.2,2.2],[3.4,1.6],[4,1.4]];
 const TY=[face(-.5,1),face(-.5,1),face(-.6,1),face(-.6,1),face(-.6,1),face(-.6,1),face(-.6,1),face(-.4,1),face(-.6,1),face(-.5,1),face(-.6,1),face(-.4,1),face(-.5,1)];
 const putT=(g,i,o)=>{const t=taro(o);t.g.position.set(TP[i][0],0,TP[i][1]);t.g.rotation.y=TY[i];g.add(t.g);return t};
 const yawT=i=>-TY[i]*180/PI;
 const studio=(g,c1,c2)=>g.add(M([D(K.cyl(7,7.2,.3,64),c1,[0,.6,0,0],{p:[0,-.15,0]}),D(K.cyl(7.6,7.8,.2,64),c2,[0,.3,0,0],{p:[0,-.25,0]})]));
 const pop=(o,v,s=1)=>{o.visible=v>.01;o.scale.setScalar(Math.max(v,.001)*s)};
 const clockBoard=(w=2.6)=>live(w,1,(x,W,h,s)=>{x.fillStyle='#14181e';x.beginPath();x.roundRect(0,0,W,h,.1);x.fill();T2(x,s||'',W/2,h/2+.02,.62,{c:'#ffb020',w:700,f:'"DejaVu Sans Mono"'})},{bright:1.2});
 const depBoard=(a,b,c2)=>sign(4.4,1.4,(x,w,h)=>{x.fillStyle='#10161e';x.fillRect(0,0,w,h);T2(x,a,w/2,.32,.24,{c:'#8ad8ff'});T2(x,b,w*.32,.92,.42,{c:'#ffb020',f:'"DejaVu Sans Mono"'});T2(x,c2,w*.76,.92,.32,{c:'#ffffff'})});
 // ===== 0 南流山のホーム（朝）=====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'morning',shadow:{c:[0,1,-1],r:16},build(g){platform(g,{});
   H.tr0=emu(3,0xdfe3e8,0xc8281e,0x2a5ab0);H.tr0.position.set(6,0,-4.2);g.add(H.tr0);
   H.ck0=clockBoard();H.ck0.position.set(-1.5,4.6,-.4);g.add(H.ck0);H.db0=depBoard('Local · Departs','9:44:40','on time');H.db0.position.set(2.4,4.6,-.4);g.add(H.db0);
   H.ap0=sign(4.6,2.6,(x,w,h)=>{paper(x,w,h,'#ffffff','#2a3a5a');T2(x,'お詫び',w/2,.5,.5,{f:SERIF,c:'#b3231c',w:900});T2(x,'Our apology',w/2,.95,.26,{c:'#2a3a5a'});T2(x,'Nov 14, 2017 · Minami-Nagareyama',w/2,1.4,.2,{c:'#333'});T2(x,'left 9:44:20 instead of 9:44:40',w/2,1.8,.22,{c:'#1e3f7a'});T2(x,'“We sincerely apologize”',w/2,2.2,.22,{c:'#b3231c'})});g.add(H.ap0);
   H.cr0=crowd(14,[-16,-6,-.8,4],3);g.add(H.cr0);H.cr0b=crowd(8,[9,18,0,4],11);g.add(H.cr0b);H.t0=putT(g,0)},
  update(t){const dep=T('o4',3.6),sec=9*3600+44*60+20+(t-dep);H.ck0.userData.set(hms(sec));
   const mv=Math.max(0,t-dep);H.tr0.position.x=6+mv*mv*.9;H.tr0.visible=H.tr0.position.x<140;
   const av=win(t,T('o5',.5),E('o6',.2),.4);pop(H.ap0,av);H.ap0.position.set(1,3.2+Math.sin(t*1.2)*.08,-1.6);H.ap0.rotation.y=.05;tset(H.t0,t,{look:-.2})}});
 // ===== 1 能登川のホーム（朝・田んぼ）=====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'day',shadow:{c:[0,1,-1],r:16},build(g){platform(g,{roof:false,g1:0x8aa858,g2:0x6a8a40});
   for(let i=0;i<5;i++){const p=K.tree(4+hash(i)*2,0x3f7a35,0x8cbf58,i);p.position.set(-30+i*14,-1.3,-22-hash(i+3)*10);g.add(p)}const m=K.mountain(60,20);m.position.set(20,-1.3,-140);g.add(m);
   H.tr1=emu(3,0xf0ece0,0x2a5ab0,0x2a5ab0);H.tr1.position.set(8,0,-4.2);g.add(H.tr1);
   H.ck1=clockBoard();H.ck1.position.set(-1.5,4.2,-.2);g.add(H.ck1);H.db1=depBoard('Notogawa · Departs','7:12:00','12 cars');H.db1.position.set(2.4,4.2,-.2);g.add(H.db1);
   g.add(M([D(K.cyl(.12,.12,4,8),0x5a5a60,[0,.3,0,0],{p:[-1.5,2,-.2]}),D(K.cyl(.12,.12,4,8),0x5a5a60,[0,.3,0,0],{p:[2.4,2,-.2]})]));
   H.run=[0,1,2].map(k=>{const p=person({hat:'none',hairStyle:k==1?'girl':'boy',hair:0x1a1210,shirt:[0x3a3a44,0xb04a3a,0x4a6a3a][k],pants:0x2a2a30,skin:0xf2c49a});p.g.position.set(-12-k*2.2,0,.6+k*.6);p.g.rotation.y=face(1,0);g.add(p.g);return p});
   H.rule=sign(5.6,2.6,(x,w,h)=>{paper(x,w,h,'#fbf4e2','#7a4a2a');T2(x,'鉄道運輸規程 第22条',w/2,.5,.32,{f:SERIF,c:'#2a1a12'});T2(x,'Railway rules, Article 22',w/2,.92,.22,{c:'#555'});T2(x,'A train must not leave',w/2,1.5,.34,{c:'#b3231c'});T2(x,'before its timetable time.',w/2,1.95,.34,{c:'#b3231c'})});g.add(H.rule);
   H.tt1=sign(3.4,4.2,(x,w,h)=>{paper(x,w,h,'#ffffff','#2a3a5a');T2(x,'時刻表',w/2,.5,.44,{f:SERIF,c:'#2a1a12',w:900});T2(x,'timetable = a promise',w/2,.95,.22,{c:'#1e3f7a'});for(let i=0;i<6;i++){T2(x,String(7+i),.6,1.5+i*.44,.26,{c:'#b3231c'});T2(x,['02 12 27 42','05 12 20 35 50','08 21 36 51','06 24 44','10 30 50','05 35'][i],2,1.5+i*.44,.22,{c:'#222',w:500})}});g.add(H.tt1);H.t1=putT(g,1)},
  update(t){const dep=T('a3',.3),sec=7*3600+11*60+35+(t-dep);H.ck1.userData.set(hms(sec));const mv=Math.max(0,t-dep);H.tr1.position.x=8+mv*mv*.8;H.tr1.visible=H.tr1.position.x<140;
   H.run.forEach((p,k)=>{const r=ss(dep,dep+3.5,t);p.g.position.x=-12-k*2.2+r*8;p.set(t,{walk:(r>0&&r<1)?1.6:0,arm:r>=1&&k==0?[{up:1.6,out:.2,bend:.2},null]:[],look:.3,lean:r>0&&r<1?-.12:0})});
   const rv=win(t,T('a7',.2),E('a7',.6),.4);pop(H.rule,rv);H.rule.position.set(1,3.2+Math.sin(t)*.06,-1.2);const tv=win(t,T('a8',.2),E('a8',.5),.4);pop(H.tt1,tv);H.tt1.position.set(.6,3,-1.2);tset(H.t1,t,{look:-.2})}});
 // ===== 2 江戸の町（昼→夕）=====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:['day','sunset',0],shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(170,0xb8a680,0x9a8a68,'stone',.3));edoHouses(g,0);
   H.sun2=K.board(3,3,(x,w,h)=>{const r=x.createRadialGradient(w/2,h/2,.1,w/2,h/2,1.5);r.addColorStop(0,'#fff8d0');r.addColorStop(.5,'#ffd070');r.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=r;x.fillRect(0,0,w,h)},{bright:1.4,alpha:true});g.add(H.sun2);
   H.cr2=crowd(22,[-18,10,-4,6],5,[0x3a4a6a,0x8a4a3a,0x5a6a4a,0xb89070,0x4a3a5a,0x6a4a2a],[0x1a1210,0x1a1210,0xc8b890]);g.add(H.cr2);
   H.dial=live(6,3.4,(x,w,h,u)=>{paper(x,w,h,'#fbf4e2','#7a4a2a');const d=mix(.5,.62,u);T2(x,u>.5?'summer':'winter',w/2,.38,.3,{c:'#1e3f7a'});const cx=w/2,cy=2.1,R=1.35;for(let i=0;i<12;i++){const day=i<6,a0=day?PI+(i/6)*PI*0+PI*(1-d)*0:0;}
     const dayA=d*2*PI,st=PI+(PI-dayA/2)-PI/2;let a=-PI/2-dayA/2;for(let i=0;i<6;i++){x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a,a+dayA/6);x.closePath();x.fillStyle=i%2?'#f5c04a':'#f8d878';x.fill();x.strokeStyle='#7a4a2a';x.lineWidth=.02;x.stroke();a+=dayA/6}const nA=2*PI-dayA;for(let i=0;i<6;i++){x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a,a+nA/6);x.closePath();x.fillStyle=i%2?'#2a3a6a':'#3a4a80';x.fill();x.stroke();a+=nA/6}
     T2(x,'day = 6 parts',cx-2,cy-1.1,.22,{c:'#b3231c',al:'left'});T2(x,'night = 6 parts',cx+2,cy+1.1,.22,{c:'#1e3f7a',al:'right'});void st},{bright:.9});g.add(H.dial);H.t2=putT(g,2)},
  update(t,lt){const ph=ss(S('b1'),S('c1'),t);this.sky=['day','sunset',ph*.8];const a=mix(.3,2.8,ph);H.sun2.position.set(Math.cos(a)*40,6+Math.sin(a)*22,-60);H.sun2.lookAt(c.camera?c.camera.position:W2(2,0,3,20));H.sun2.scale.setScalar(4);
   H.cr2.position.x=Math.sin(t*.15)*3;const dv=win(t,T('b3',.2),E('b6',.3),.4);pop(H.dial,dv);H.dial.position.set(-.6,3.4+Math.sin(t)*.06,-1.2);H.dial.userData.set(1-ss(T('b4',3.5),T('b4',5),t));tset(H.t2,t,{look:-.2})}});
 // ===== 3 石町の時の鐘（夜→朝）=====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:['night','morning',0],shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(170,0x8a7c64,0x6a5c48,'stone',.3));edoHouses(g,3);
   H.tw=bellTower();H.tw.position.set(-1,0,-4);g.add(H.tw);H.bl=bell();H.bl.position.set(-1,6.7,-4);g.add(H.bl);
   H.ring=[0,1,2].map(k=>{const r=M([D(K.tor(1,.04,6,48),0xffe8a0,[1.2,.3,0,0])]);r.material.transparent=true;r.position.set(-1,5.6,-4);g.add(r);return r});
   H.poem=sign(2.2,5,(x,w,h)=>{paper(x,w,h,'#f8f0dc','#7a4a2a');x.save();const s='石町は江戸を寝せたり起こしたり';x.font=`900 .36px ${SERIF}`;x.fillStyle='#2a1a12';x.textAlign='center';[...s.slice(0,8)].forEach((ch,i)=>x.fillText(ch,1.45,.6+i*.52));[...s.slice(8)].forEach((ch,i)=>x.fillText(ch,.8,.6+i*.52));x.restore()});g.add(H.poem);
   g.add(M([D(K.box(.2,2.4,.2),0x5a3a22,[0,.2,0,0],{p:[4.5,1.2,-6]}),D(K.ball(.6,14,10),0xffa040,[1.4,.3,0,0],{p:[4.5,2.8,-6],s:[1,1.3,1]})]));
   H.cr3=crowd(10,[-14,10,1,6],9,[0x3a4a6a,0x8a4a3a,0x5a6a4a,0xb89070],[0x1a1210]);g.add(H.cr3);H.t3=putT(g,3)},
  update(t){const ph=ss(T('c2',3),T('c4'),t);this.sky=['night','morning',ph];c.G.uP1.value.set(OX(3)+4.5,2.8,-6);c.G.uC1.value.set(1.6,1.0,.5).multiplyScalar(1-ph*.8);
   const hit=[T('c2',3.5),T('c2',6),T('c3',1),T('c5',2)];let sw=0;hit.forEach(h=>{if(t>h)sw+=Math.exp(-(t-h)*1.2)*Math.sin((t-h)*5)*.12});H.bl.rotation.z=sw;
   H.ring.forEach((r,k)=>{let v=0,s=1;hit.forEach(h=>{const u=t-h-k*.35;if(u>0&&u<2.4){v=1-u/2.4;s=1+u*5}});r.visible=v>0;r.scale.set(s,s,s);r.rotation.x=PI/2;r.material.opacity=v});
   const pv=win(t,T('c3',.2),E('c4',.3),.4);pop(H.poem,pv);H.poem.position.set(2.4,3.4,-1.5);H.poem.rotation.y=-.25;tset(H.t3,t,{look:-.3})}});
 // ===== 4 1872 新橋の汽車 =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:'day',shadow:{c:[0,1,-2],r:18},build(g){g.add(K.ground(200,0x9aa070,0x7a8458,'grass',.4));g.add(rails(200,-5,0));
   g.add(M([D(K.box(60,.5,5),0xa89a80,[0,.1,0,0],{p:[0,.25,0]}),...Array.from({length:6},(_,i)=>D(K.box(.3,5,.3),0x5a3a22,[0,.2,0,0],{p:[-20+i*8,2.75,1.8]})),D(K.box(50,.3,4.4),0x3a3038,[0,.2,0,0],{p:[-4,5.3,1.2]})],{pat:K.PAT.wood}));
   {const q=K.house(14,6,5,{wall:0xe8dcc0,roof:0x3a3a44});q.position.set(-4,0,-16);g.add(q)}
   H.lo=steam();H.lo.position.set(-6,0,-5);g.add(H.lo);H.st4=K.petals(70,0xffffff);H.st4.scale.setScalar(3.2);g.add(H.st4);
   H.map4=live(7,3,(x,w,h,u)=>{paper(x,w,h,'#f6ecd4','#7a4a2a');x.strokeStyle='#5a8ac8';x.lineWidth=.5;x.beginPath();x.moveTo(0,h);x.quadraticCurveTo(w*.5,h*.5,w,h*.9);x.stroke();x.strokeStyle='#2a1a12';x.lineWidth=.08;x.beginPath();x.moveTo(1,1.1);x.quadraticCurveTo(3.5,1.9,6,2.2);x.stroke();T2(x,'新橋 Shimbashi',1,.7,.26,{c:'#b3231c'});T2(x,'横浜 Yokohama',6,1.75,.26,{c:'#b3231c'});const k=u,px=mix(1,6,k),py=1.1+(2.2-1.1)*(k*k*.3+k*.7);x.fillStyle='#1a1a1e';x.beginPath();x.arc(px,py-.05,.14,0,7);x.fill();T2(x,'29 km · 53 min',w/2,h-.35,.3,{c:'#1e3f7a'})},{bright:.9});g.add(H.map4);
   H.cr4=crowd(20,[-22,8,.8,3.4],4,[0x2a2a34,0x4a3a2e,0x3a4a6a,0x8a4a3a,0x5a6a4a],[0x1a1a1a,0x1a1210,0x3a2a1a]);H.cr4.position.y=.5;g.add(H.cr4);H.t4=putT(g,4);H.t4.g.position.y=.5},
  update(t){const go=T('d2',.5),mv=Math.max(0,t-go);H.lo.position.x=-6+mv*mv*.35;H.lo.visible=H.lo.position.x<120;
   H.st4.userData.fall(t,W2(4,H.lo.position.x+3.4,8,-5),[6,8,4],-1.6);H.st4.position.set(0,0,0);H.st4.scale.setScalar(1);
   const mp=win(t,T('d2',.3),E('d3',.4),.4);pop(H.map4,mp);H.map4.position.set(0,5.2,-1.2);H.map4.userData.set(ss(T('d2',1),E('d2'),t));tset(H.t4,t,{look:-.3})}});
 // ===== 5 明治の役所（改暦・24時間・標準時）=====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:'room',shadow:{c:[0,1,-1],r:11},build(g){g.add(M([D(K.box(36,.1,24),0x7a5a3a,[0,.1,0,0],{p:[0,-.05,0]}),D(K.box(36,12,.3),0xe6dcc6,[0,.1,0,0],{p:[0,6,-8]}),D(K.box(.3,12,24),0xe0d4bc,[0,.1,0,0],{p:[-14,6,0]}),D(K.box(36,.5,.4),0x3a2a1a,[0,.1,0,0],{p:[0,7.4,-7.8]})],{pat:K.PAT.wood}));g.add(K.table(6,3,1.3,0x6a3a20).translateX(-3).translateZ(-2));
   H.cal=live(4,5,(x,w,h,ph,u)=>{paper(x,w,h,'#ffffff','#2a1a12');if(ph<1){T2(x,'明治5年 12月',w/2,.5,.36,{f:SERIF,c:'#2a1a12'});T2(x,'December 1872',w/2,.95,.24,{c:'#555'});for(let d=1;d<=31;d++){const i=(d-1)%7,j=Math.floor((d-1)/7),gone=d>3;x.globalAlpha=gone?1-u:1;T2(x,String(d),.5+i*.5,1.6+j*.62,.26,{c:d==3?'#b3231c':'#222',w:d==3?900:500});x.globalAlpha=1}}else{T2(x,'明治6年',w/2,.6,.44,{f:SERIF,c:'#2a1a12'});T2(x,'1月1日',w/2,1.9,1.1,{f:SERIF,c:'#b3231c',w:900});T2(x,'January 1, 1873',w/2,3.2,.36,{c:'#1e3f7a'});T2(x,'new calendar',w/2,3.9,.28,{c:'#555'})}},{bright:.9});g.add(H.cal);
   H.dial5=live(4,4,(x,w,h,u)=>{x.fillStyle='#fbf4e2';x.beginPath();x.arc(2,2,1.9,0,7);x.fill();x.strokeStyle='#2a1a12';x.lineWidth=.08;x.stroke();for(let i=0;i<24;i++){const a=i/24*PI*2-PI/2;x.strokeStyle=i%6?'#7a4a2a':'#b3231c';x.lineWidth=i%6?.03:.07;x.beginPath();x.moveTo(2+Math.cos(a)*1.55,2+Math.sin(a)*1.55);x.lineTo(2+Math.cos(a)*1.8,2+Math.sin(a)*1.8);x.stroke();if(i%3==0)T2(x,String(i),2+Math.cos(a)*1.3,2+Math.sin(a)*1.3,.2,{c:'#2a1a12'})}T2(x,'24 equal hours',2,2.6,.22,{c:'#1e3f7a'});const a=u*PI*2-PI/2;x.strokeStyle='#2a1a12';x.lineWidth=.08;x.beginPath();x.moveTo(2,2);x.lineTo(2+Math.cos(a)*1.2,2+Math.sin(a)*1.2);x.stroke()},{bright:.9,alpha:true});g.add(H.dial5);
   H.map5=live(7,4,(x,w,h,u)=>{paper(x,w,h,'#eaf2f6','#2a3a5a');x.fillStyle='#9ac08a';[[1.2,2.9,1,.5],[2.3,2.5,.9,.45],[3.4,2.2,1,.5],[4.6,1.6,.9,.6],[5.6,.9,.7,.5],[2.8,3.2,.5,.3]].forEach(([a,b,rx,ry])=>{x.beginPath();x.ellipse(a,b,rx,ry,-.5,0,7);x.fill()});const lx=mix(-1,3.55,u);x.strokeStyle='#b3231c';x.lineWidth=.07;x.setLineDash([.15,.1]);x.beginPath();x.moveTo(lx,.2);x.lineTo(lx,h-.2);x.stroke();x.setLineDash([]);if(u>.99){x.fillStyle='#b3231c';x.beginPath();x.arc(3.55,2.35,.12,0,7);x.fill();T2(x,'Akashi 明石',4.5,2.9,.26,{c:'#b3231c'})}T2(x,'135° E',lx+.55,.5,.3,{c:'#b3231c'});T2(x,'Japan Standard Time · 1886',w/2,h-.35,.26,{c:'#2a3a5a'})},{bright:.9});g.add(H.map5);
   H.ct=clockTower();H.ct.scale.setScalar(.45);g.add(H.ct);H.t5=putT(g,5)},
  update(t){const cv=win(t,T('e1',1),E('e4',.3),.4);pop(H.cal,cv);H.cal.position.set(-3,4.2,-6.5);H.cal.userData.set(t>T('e3',3)?1:0,ss(T('e3',.5),T('e3',2.5),t));
   const dv=win(t,T('e2',.1),E('e2',1.5),.4);pop(H.dial5,dv);H.dial5.position.set(2.6,4.4,-5);H.dial5.userData.set((t*.5)%1);
   const mv=win(t,T('e5',.1),E('e7',.3),.4);pop(H.map5,mv);H.map5.position.set(-1,4.4,-6);H.map5.userData.set(ss(T('e5',2),T('e5',5),t));
   const tv=ss(T('e6',.3),T('e6',2),t)*(1-ss(E('e7'),E('e7',.5),t));pop(H.ct,tv,.45);H.ct.position.set(4.2,0,-4);tset(H.t5,t,{look:-.3})}});
 // ===== 6 1920 時の記念日・漏刻 =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'day',shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(170,0xa89a80,0x8a7c64,'stone',.3));for(let i=0;i<6;i++){const q=K.house(7,5,3.8,{wall:[0xe8e0d0,0xd8c8a8,0xc8d0d8,0xe0d0b0,0xd8d0c0,0xc8b898][i],roof:[0x8a3a2a,0x2a3038,0x3a5a6a][i%3]});q.position.set(-24+i*9,0,-11);g.add(q)}
   H.pc=poleClock();H.pc.position.set(-6,0,-3);g.add(H.pc);
   H.post=sign(3.2,4.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'時の記念日',w/2,.75,.5,{f:SERIF,c:'#b3231c',w:900});T2(x,'Time Day',w/2,1.3,.3,{c:'#1e3f7a'});T2(x,'6月10日',w/2,2.2,.6,{f:SERIF,c:'#2a1a12',w:900});T2(x,'June 10 · since 1920',w/2,2.85,.24,{c:'#555'});T2(x,'時間を守ろう',w/2,3.6,.32,{f:SERIF,c:'#b3231c'});T2(x,'keep your time',w/2,4.0,.2,{c:'#555'})});H.post.position.set(1.8,2.8,-4.6);g.add(H.post);
   H.wc=new THREE.Group();[0,1,2,3].forEach(k=>{const tk=tank(1.3,1);tk.position.set(-k*1.5,(3-k)*1.1,0);H.wc.add(tk);if(k<3){const st=M([D(K.box(1.1,(3-k)*1.1,1.1),0x6a4a2a,[0,.2,0,0],{p:[0,(3-k)*.55,0]})],{pat:K.PAT.wood});st.position.set(-k*1.5,0,0);H.wc.add(st)}});H.fl=M([D(K.box(.08,1.4,.08),0x2a1a12,[0,.3,0,0],{p:[0,.7,0]}),D(K.box(.5,.08,.08),0xb3231c,[.2,.3,0,0],{p:[0,1.35,0]})]);H.wc.add(H.fl);for(let k=0;k<3;k++){const w=M([D(K.cyl(.05,.05,1.1,8),0x5aa8e8,[.5,.9,0,0],{p:[0,0,0]})]);w.position.set(-k*1.5-.75,(3-k)*1.1-.5,0);H.wc.add(w)}H.drip=K.petals(40,0x7ac0ff);g.add(H.drip);g.add(H.wc);
   H.cr6=crowd(16,[-16,12,1,6],6,[0x2a2a34,0x4a3a2e,0x3a4a6a,0x8a4a3a,0x5a6a4a,0xe8e0c8],[0x1a1a1a,0xc8b890,0x3a2a1a]);g.add(H.cr6);H.t6=putT(g,6)},
  update(t){H.cr6.position.x=Math.sin(t*.2)*2;const wv=win(t,T('f3',3),E('f6',-2),.5);pop(H.wc,wv);H.wc.position.set(1.2,0,-2);H.drip.visible=wv>.5;H.drip.userData.fall(t,W2(6,1.2-2.2,2.4,-2),[3.6,2.6,.2],1.4);H.fl.position.set(-4.5,mix(.2,.9,((t-T('f3'))*.05)%1),0);
   const pv=win(t,T('f1',2),E('f2',.6),.4)+win(t,T('f6',.3),E('f6',.6),.4);pop(H.post,Math.min(1,pv));tset(H.t6,t,{look:-.2})}});
 // ===== 7 運転台の指差喚呼 =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'day',shadow:{c:[0,1,0],r:10},build(g){g.add(K.ground(260,0x8aa858,0x6a8a40,'grass',.6).translateY(-1.3));H.rl7=rails(300,0,-1.15);H.rl7.rotation.y=PI/2;H.rl7.position.set(0,0,-20);g.add(H.rl7);
   g.add(M([D(K.box(7,.2,5),0x3a3a44,[0,.2,0,0],{p:[0,-.1,1]}),D(K.box(7,.6,.2),0xd8dce0,[0,.2,0,0],{p:[0,5.7,-1.4]}),D(K.box(.3,5.4,.3),0xd8dce0,[0,.2,0,0],{p:[-3.4,2.7,-1.4]}),D(K.box(.3,5.4,.3),0xd8dce0,[0,.2,0,0],{p:[3.4,2.7,-1.4]}),D(K.box(7,1.4,1.4),0x2a2a30,[0,.4,0,0],{p:[0,1.2,-.7]}),D(K.box(1.6,.5,.2),0x30ff90,[.9,.5,0,0],{p:[-1.4,1.8,-.05]}),D(K.box(1.2,.5,.2),0xffb020,[.8,.5,0,0],{p:[1.2,1.8,-.05]}),D(K.box(.2,.6,.2),0xc8281e,[.5,.5,0,0],{p:[.2,2.1,-.3]})]));
   H.sg=signal();g.add(H.sg);H.dr=person({hat:'cap',cap:0x1e2a44,band:0xd8b048,shirt:0x1e2a44,pants:0x1e2a44,shoe:0x1a1a1a,skin:0xf2c49a,hair:0x1a1210});H.dr.g.position.set(-1.2,0,1.2);H.dr.g.rotation.y=face(0,-1);g.add(H.dr.g);
   H.ex=live(6,3.6,(x,w,h,u)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'wrong-button errors · 1994',w/2,.4,.26,{c:'#1e3f7a'});[['neither',2.38,'#8a8a8a'],['calling',1.0,'#c89a3a'],['pointing',.75,'#c89a3a'],['both',.38,'#b3231c']].forEach(([a,v,cc],i)=>{const X=1.1+i*1.3,k=cl(u*4-i);bar(x,X-.4,3,.8,v*.9*k,cc);x.globalAlpha=k;T2(x,v.toFixed(2)+'%',X,3-v*.9-.2,.24,{c:cc});x.globalAlpha=1;T2(x,a,X,3.3,.2,{c:'#2a1a12'})})},{bright:.9});g.add(H.ex);H.t7=putT(g,7)},
  update(t){const sp=ss(S('g1'),S('g1')+1,t);const z=((t*9)%60);H.rl7.position.z=-20+z%1.2;H.sg.position.set(1.6,-1.3,-58+((t*9)%60));
   const pt=win(t,T('g1',1.5),E('g2',.5),.3)+win(t,T('g8',.2),E('g8',.2),.3);H.dr.set(t,{arm:[{up:Math.min(1,pt)*1.5,out:.1,bend:.05},null],look:0,talk:win(t,T('g2',1),E('g2'),.2)*Math.abs(Math.sin(t*8))*.6});
   const ev=win(t,T('g5',1),E('g7',.4),.4);pop(H.ex,ev);H.ex.position.set(0,4.2,-.6);H.ex.userData.set(ss(T('g6'),T('g6',6),t));tset(H.t7,t,{look:-.2})}});
 // ===== 8 富士と新幹線 =====
 scenes.push({from:S('h1'),to:S('k1'),origin:[OX(8),0,0],sky:'day',shadow:{c:[0,1,-2],r:18},build(g){g.add(K.ground(300,0x8aa858,0x6a8a40,'grass',.6));const m=K.mountain(70,38);m.position.set(-20,0,-170);g.add(m);for(let i=0;i<3;i++){const cl2=K.cloud(4,i);cl2.position.set(-40+i*35,34+i*3,-120);g.add(cl2)}
   g.add(M([D(K.box(400,1.6,6),0xb8b4ac,[0,.1,0,0],{p:[0,.8,-6]})],{pat:K.PAT.stone}));g.add(rails(400,-6,1.75));for(let i=0;i<12;i++){const p=K.tree(3+hash(i)*2,0x3f7a35,0x8cbf58,i);p.position.set(-60+i*11,0,-16-hash(i)*10);g.add(p)}
   H.sk=bullet(4);H.sk.position.set(-40,2.9,-6);g.add(H.sk);
   H.sw=live(4,4,(x,w,h,u,lab)=>{x.fillStyle='#fbf4e2';x.beginPath();x.arc(2,2.1,1.8,0,7);x.fill();x.strokeStyle='#2a1a12';x.lineWidth=.1;x.stroke();x.fillStyle='#2a1a12';x.fillRect(1.8,.05,.4,.25);const a=u*PI*2-PI/2;x.strokeStyle='#b3231c';x.lineWidth=.08;x.beginPath();x.moveTo(2,2.1);x.lineTo(2+Math.cos(a)*1.4,2.1+Math.sin(a)*1.4);x.stroke();T2(x,lab,2,2.9,.5,{c:'#b3231c',w:900});T2(x,'average delay',2,1.4,.24,{c:'#1e3f7a'})},{bright:.95,alpha:true});g.add(H.sw);H.t8=putT(g,8)},
  update(t){const L=4*18.3+14;H.sk.position.x=-100+((t-S('h1'))*26)%(200+L);
   const sv=win(t,T('h3',.2),E('h6',.4),.4);pop(H.sw,sv);H.sw.position.set(-1,5.4,-1.5);const u=t<T('h6')?ss(T('h3',2),T('h3',4),t)*.4:ss(T('h6',.5),T('h6',3),t)*(84/60)%1;H.sw.userData.set(u,t<T('h6')?'24 s':'1.4 min');tset(H.t8,t,{look:-.3})}});
 // ===== 9 東京駅の7分清掃 =====
 scenes.push({from:S('k1'),to:S('p1'),origin:[OX(9),0,0],sky:'day',shadow:{c:[0,1,-1],r:16},build(g){platform(g,{c:0xc8c4bc,rc:0xe8e8e8,g1:0x7a7a78,g2:0x6a6a68});for(let i=0;i<8;i++){const b=new THREE.Group();b.add(M([D(K.box(8,14+hash(i)*16,8),[0xb8c0c8,0xa8b0b8,0xc8ccd0][i%3],[0,.2,0,0],{p:[0,7,0]})],{pat:K.PAT.stone}));b.position.set(-40+i*12,-1.3,-34-hash(i+2)*10);g.add(b)}
   H.sk9=bullet(2);H.sk9.position.set(30,0,-4.2);g.add(H.sk9);
   H.crew=[0,1,2,3,4].map(k=>{const p=person({hat:'cap',cap:0xf2f2f0,band:0xd84a7a,shirt:0xe86a9a,pants:0x2a2a3a,skin:0xf2c49a,hair:0x1a1210});p.g.position.set(-9+k*3.4,0,-1.2);p.g.rotation.y=face(0,-1);g.add(p.g);return p});
   H.tm=clockBoard(3.2);g.add(H.tm);H.cr9=crowd(10,[10,22,0,4],12);g.add(H.cr9);H.t9=putT(g,9)},
  update(t){const arr=T('k1',.2),leave=E('k6',-1.5);const ina=ss(arr,arr+4,t),out=Math.max(0,t-leave);H.sk9.position.x=mix(60,14,ina)+out*out*.9;H.sk9.visible=H.sk9.position.x<160;
   const c0=T('k2',2.6),rem=7*60-cl((t-c0)/(E('k3')-c0))*420;H.tm.userData.set(t<c0?'7:00':(Math.floor(rem/60)+':'+String(Math.floor(rem%60)).padStart(2,'0')));const tv=win(t,T('k2',1),E('k4',.3),.4);pop(H.tm,tv);H.tm.position.set(-1,4.6,-.6);
   const bow=win(t,T('k5',.2),T('k5',3.2),.5)+win(t,T('k5',4.5),E('k5',.3),.5);H.crew.forEach((p,k)=>{const work=win(t,T('k2',2.6),E('k4'),.3);p.set(t,{lean:-Math.min(1,bow)*.6,arm:work>.1?[{up:.8+Math.sin(t*6+k)*.5,out:.2,bend:.6},{up:.6+Math.cos(t*5+k)*.4,out:.2,bend:.6}]:[],look:0})});tset(H.t9,t,{look:-.2})}});
 // ===== 10 改札と遅延証明書 =====
 scenes.push({from:S('p1'),to:S('m1'),origin:[OX(10),0,0],sky:'room',shadow:{c:[0,1,0],r:11},build(g){g.add(M([D(K.box(40,.1,26),0xc8c4bc,[0,.1,0,0],{p:[0,-.05,0]}),D(K.box(40,10,.3),0xe8e8e4,[0,.1,0,0],{p:[0,5,-8]}),D(K.box(40,.6,.2),0x2a5ab0,[.1,.3,0,0],{p:[0,6.4,-7.8]})],{pat:K.PAT.stone}));for(let i=0;i<5;i++){const q=gate();q.position.set(-8+i*4,0,-4);g.add(q)}
   H.dsg=sign(7,1.2,(x,w,h)=>{x.fillStyle='#1a2a44';x.fillRect(0,0,w,h);T2(x,'改札  Ticket gates',w/2,h/2,.45,{c:'#fff'})});H.dsg.position.set(0,7.6,-7.6);g.add(H.dsg);
   H.cert=sign(3,4,(x,w,h)=>{paper(x,w,h,'#ffffff','#2a5ab0');T2(x,'遅延証明書',w/2,.6,.44,{f:SERIF,c:'#2a1a12',w:900});T2(x,'Delay Certificate',w/2,1.1,.26,{c:'#2a5ab0'});x.fillStyle='#2a5ab0';x.fillRect(.3,1.45,w-.6,.03);T2(x,'This train was late',w/2,1.9,.22,{c:'#333'});T2(x,'by',w/2,2.35,.22,{c:'#333'});T2(x,'5 min',w/2,2.9,.6,{c:'#b3231c',w:900});T2(x,'〇〇 Railway',w/2,3.55,.22,{c:'#555'})});g.add(H.cert);
   H.cr10=crowd(14,[-14,14,-1,5],21);g.add(H.cr10);H.t10=putT(g,10)},
  update(t){H.cr10.position.z=Math.sin(t*.3)*.6;const cv=win(t,T('p2',.2),E('p5',.4),.4);pop(H.cert,cv);const fl=ss(T('p3',.3),T('p3',2.5),t);H.cert.position.set(mix(-1,TP[10][0]-1.4,fl),mix(4,3.3,fl)+Math.sin(t*1.5)*.08,mix(-3,TP[10][1]-.6,fl));H.cert.rotation.y=mix(0,.2,fl);
   tset(H.t10,t,{look:-.2,arm:[{up:Math.max(react(t)*2.3,fl*1.2),out:.3,bend:.5},{up:react(t)*1.4,out:.3,bend:.4}]})}});
 // ===== 11 答えのスタジオ（約束の鎖）=====
 const IC=[['鐘','a bell in Edo','m3',0],['鉄道','one fixed time','m3',3.2],['24','equal hours','m4',0],['135°','one standard time','m4',2.6],['時','Time Day','m4',4.6],['指差','point & call','m5',2.4],['7分','clean & bow','m5',3.6],['⏱','check the clock','m5',4.8]];
 scenes.push({from:S('m1'),to:S('z1'),origin:[OX(11),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){studio(g,0x2a4a6a,0x14243a);
   H.ic=IC.map(([a,b])=>{const q=sign(2,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,a,w/2,.9,a.length>2?.6:.8,{f:SERIF,c:'#b3231c',w:900});T2(x,b,w/2,1.75,.2,{c:'#2a1a12'})});g.add(q);return q});
   H.pr=sign(6,2.2,(x,w,h)=>{paper(x,w,h,'#fff8e0','#b3231c');T2(x,'約束',1.3,h/2,1,{f:SERIF,c:'#b3231c',w:900});T2(x,'timetable =',3.9,.8,.34,{c:'#1e3f7a'});T2(x,'a promise',3.9,1.4,.5,{c:'#2a1a12',w:900})});g.add(H.pr);
   H.t11=putT(g,11)},
  update(t){H.ic.forEach((q,i)=>{const [,,id,o]=IC[i];const v=ss(T(id,o),T(id,o+.6),t)*(1-ss(T('m6',-.3),T('m6',.4),t));pop(q,v,1.15);const u=i/(IC.length-1);q.position.set(-6.3+u*12.6,(i%2?3.0:5.4)+Math.sin(t*1.3+i)*.06,-2.6-Math.sin(u*PI)*1.2);q.rotation.y=(.5-u)*.5});
   const pv=win(t,T('m6',.2),E('m8',.5),.4);pop(H.pr,pv);H.pr.position.set(-.6,3.8,-2);tset(H.t11,t,{look:-.2,happy:win(t,T('m7'),END,.4)*.5})}});
 // ===== 12 夕方のホーム =====
 scenes.push({from:S('z1'),to:END,origin:[OX(12),0,0],sky:'sunset',shadow:{c:[0,1,-1],r:16},build(g){platform(g,{});H.tr12=emu(3,0xdfe3e8,0xc8281e,0x2a5ab0);H.tr12.position.set(6,0,-4.2);g.add(H.tr12);H.ck12=clockBoard();H.ck12.position.set(-1.5,4.6,-.4);g.add(H.ck12);
   H.dr12=person({hat:'cap',cap:0x1e2a44,band:0xd8b048,shirt:0x1e2a44,pants:0x1e2a44,shoe:0x1a1a1a,skin:0xf2c49a});H.dr12.g.position.set(-5,0,-1.2);H.dr12.g.rotation.y=face(1,0);g.add(H.dr12.g);H.cr12=crowd(10,[-16,-8,0,4],31);g.add(H.cr12);H.t12=putT(g,12)},
  update(t){const dep=E('z2',-1),sec=17*3600+30*60+(t-dep);H.ck12.userData.set(hms(sec));const mv=Math.max(0,t-dep);H.tr12.position.x=6+mv*mv*.9;H.tr12.visible=H.tr12.position.x<140;
   H.dr12.set(t,{arm:[{up:win(t,T('z1',2),E('z1',1),.3)*1.5,out:.1,bend:.05},null]});tset(H.t12,t,{arm:[{up:Math.max(react(t)*2.3,win(t,T('z4'),END,.4)*2.6),out:.3},{up:react(t)*1.4,out:.3,bend:.4}],look:-.1,happy:.4})}});
 // ---- カメラ ----
 const cam=[],cuts=[];const k=(t,a,b,d,x,y,z,f=40)=>cam.push([t,a,b,d,x,y,z,f]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};const X=OX;
 const tc=(id,i,y0=2.05)=>{const y=yawT(i);kc(T(id,-.15),y,6,6,X(i)+TP[i][0],y0+(i==4?.5:0),TP[i][1],40);k(E(id,.08),y+7,6,5.5,X(i)+TP[i][0],y0+(i==4?.5:0),TP[i][1],40)};
 // 0
 k(0,100,10,30,X(0),3,-3,48);k(T('o1',4),90,6,16,X(0),3.4,-2,44);tc('o2',0);kc(T('o3',-.15),70,8,22,X(0)+2,2.6,-3,46);k(T('o4'),92,4,9,X(0)-.5,4.2,-.4,42);k(T('o4',4),120,8,16,X(0)+6,2,-3,46);k(T('o5'),95,6,10,X(0)+1,3.4,-1.6,42);tc('o6',0);kc(T('o7',-.15),85,14,30,X(0),4,-4,50);k(T('o8'),100,8,20,X(0)-2,3,-2,46);tc('o9',0);
 // 1
 kc(S('a1'),95,10,28,X(1),3,-4,48);k(T('a2'),92,4,10,X(1),4.2,-.2,42);k(T('a3'),75,8,18,X(1)-6,2.2,0,46);tc('a4',1);kc(T('a5',-.15),100,10,20,X(1)-3,2.4,0,46);k(T('a6'),88,8,14,X(1),3,-1,44);k(T('a7'),92,4,9,X(1)+1,3.2,-1.2,40);k(T('a8'),86,4,8,X(1)+.6,3,-1.2,40);k(E('a8'),94,6,9,X(1)+.6,3,-1.2,40);
 // 2
 kc(S('b1'),95,14,34,X(2),5,-6,50);k(T('b2'),84,8,18,X(2),3,-4,46);k(T('b3'),92,4,10,X(2)-.6,3.4,-1.2,42);k(T('b4'),86,4,9.5,X(2)-.6,3.4,-1.2,42);tc('b5',2);kc(T('b6',-.15),96,4,10,X(2)-.6,3.4,-1.2,42);k(T('b7'),80,20,30,X(2),5,-6,50);
 // 3
 kc(S('c1'),90,6,22,X(3)-1,5,-4,48);k(T('c2'),80,-4,14,X(3)-1,6,-4,46);k(T('c2',6),100,2,10,X(3)-1,6,-4,44);k(T('c3'),95,4,10,X(3)+1.5,3.6,-2,42);tc('c4',3);kc(T('c5',-.15),85,-6,9,X(3)-1,6,-4,44);k(T('c6'),98,12,28,X(3),5,-5,50);
 // 4
 kc(S('d1'),110,10,30,X(4)-4,4,-3,48);k(T('d1',5),85,6,18,X(4)-2,3,-4,46);k(T('d2'),92,6,12,X(4),5,-1.2,44);tc('d3',4);kc(T('d4',-.15),60,8,26,X(4)+4,3.6,-4,48);k(T('d5'),100,12,34,X(4)+10,4,-4,50);
 // 5
 kc(S('e1'),92,8,20,X(5),3.6,-4,48);k(T('e1',4),90,4,10,X(5)-3,4.2,-6.5,42);k(T('e2'),80,4,9,X(5)+2.6,4.4,-5,42);k(T('e3'),94,2,8,X(5)-3,4.2,-6.5,40);tc('e4',5);kc(T('e5',-.15),92,4,11,X(5)-1,4.4,-6,42);k(T('e6'),75,6,14,X(5)+2,4,-5,44);k(T('e7'),96,10,20,X(5),3.6,-4,48);
 // 6
 kc(S('f1'),95,10,26,X(6),4,-4,48);k(T('f1',4),88,4,9,X(6)+1.8,2.8,-4.6,42);k(T('f2'),100,8,16,X(6)-3,4,-3,46);k(T('f3'),92,6,12,X(6)-1,2.4,-2,44);tc('f4',6);kc(T('f5',-.15),80,10,9,X(6),1.8,-2,42);k(T('f6'),96,8,14,X(6)+1.8,3,-4.6,44);
 // 7
 kc(S('g1'),90,4,9,X(7)-.8,2.6,0,48);k(T('g1',4),70,2,6,X(7)-1.2,2.4,.6,44);kc(T('g2',-.15),-40,6,6,X(7)-1.2,2.8,.6,44);k(E('g2'),-55,6,5.5,X(7)-1.2,2.8,.6,44);k(T('g3'),88,10,12,X(7),2.6,-4,50);tc('g4',7);kc(T('g5',-.15),92,4,9,X(7),4.2,-.6,42);k(T('g7'),86,4,9,X(7),4.2,-.6,42);kc(T('g8',-.15),-45,6,6,X(7)-1.2,2.8,.6,46);
 // 8
 kc(S('h1'),95,6,40,X(8),6,-10,52);k(T('h2'),70,4,22,X(8)+6,3,-6,46);k(T('h3'),92,4,11,X(8)-1,5,-1.5,42);k(T('h4'),110,10,30,X(8),5,-8,50);tc('h5',8);kc(T('h6',-.15),88,4,11,X(8)-1,5,-1.5,42);k(T('h7'),80,8,40,X(8)-10,8,-20,52);
 // 9
 kc(S('k1'),100,8,30,X(9),3,-3,48);k(T('k2'),92,4,10,X(9)-1,4.4,-.6,42);k(T('k3'),80,6,14,X(9)-3,2,-1.5,46);tc('k4',9);kc(T('k5',-.15),95,6,18,X(9)-2,2,-1.2,46);k(T('k6'),110,10,30,X(9)+4,3,-4,50);
 // 10
 kc(S('p1'),92,8,22,X(10),3.6,-3,48);k(T('p2'),90,4,9,X(10)-1,4,-3,42);k(T('p3'),100,6,10,X(10)+1.5,3,-.5,44);tc('p4',10);kc(T('p5',-.15),85,8,14,X(10),3,-2,46);k(T('p6'),95,10,20,X(10),3.6,-3,48);
 // 11
 kc(S('m1'),90,10,20,X(11),3.4,-1,48);k(T('m3'),92,4,15,X(11),3.6,-2,48);k(T('m5'),86,4,15,X(11),3.6,-2,48);k(T('m6'),92,4,10,X(11)-.6,3.8,-2,42);tc('m7',11);kc(T('m8',-.15),95,8,14,X(11),3.2,-1,46);
 // 12
 kc(S('z1'),95,8,22,X(12),3,-2,48);k(T('z1',3),75,4,10,X(12)-5,2.4,-1.2,44);k(T('z2'),100,6,20,X(12)+2,2.6,-3,46);tc('z3',12);kc(T('z4',-.15),95,8,10,X(12)+4,2.4,1,42);k(END,92,14,30,X(12),5,-4,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('o3',1),E('o3'),'Minami-Nagareyama','南流山駅 · Tsukuba Express',()=>W2(0,-8,4,-1),90,1],[T('a1',2),E('a1'),'Notogawa Station','能登川駅 · Shiga',()=>W2(1,-8,4,-1),90,1],[T('b1',2),E('b1'),'Edo','江戸 · old Tokyo',()=>W2(2,-6,6,-10),90,1],[T('c1',2),E('c1'),'time bell','石町時の鐘',()=>W2(3,-1,9.6,-4),90,1],[T('d1',2),E('d1'),'Shimbashi, 1872','新橋',()=>W2(4,-4,7.2,8),90,1],[T('f1',2),E('f1'),'1920','Tokyo Astronomical Observatory',()=>W2(6,-6,8,-3),90,1],[T('f5',.5),E('f5'),'water clock','漏刻 rokoku',()=>W2(6,1,4.6,-2),90,-1],[T('g2',.5),E('g2'),'shisa kanko','指差喚呼',()=>W2(7,-1.2,3.6,1.2),90,1],[T('h1',2),E('h1'),'Tokaido Shinkansen','東海道新幹線',()=>W2(8,-10,6,-6),90,1],[T('k1',1),E('k1'),'Tokyo Station','東京駅',()=>W2(9,0,7,1),90,1],[T('p2',.5),E('p2'),'chien shōmeisho','遅延証明書',()=>W2(10,-1,6.4,-3),90,-1]];
 const titles=[[T('o7',.2),E('o8',-3),'Why Are Japanese Trains Never Early?','Japan, one second at a time',250]];
 const TAG=[['a1','Clue 1','25 seconds early'],['b1','Clue 2','Hours that stretch'],['c1','Clue 3','The time bell of Edo'],['d1','Clue 4','The first train, 1872'],['e1','Clue 5','New calendar, equal hours'],['f1','Clue 6','Time Day'],['g1','Clue 7','Point and call'],['h1','Clue 8','The Shinkansen'],['k1','Clue 9','The 7-minute clean'],['p1','Clue 10','The delay certificate'],['m1','The answer','A timetable is a promise'],['z1','','']];
 function hud(x,t){for(let i=0;i<TAG.length-1;i++){const a=T(TAG[i][0],-.1),b=T(TAG[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,TAG[i][1],64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,TAG[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  {const a=win(t,T('o4',.2),E('o4',1.5),.3);if(panel(x,1380,190,460,280,a)){x.globalAlpha=a;ht(x,'timetable',1610,240,28,{c:'#1e3f7a'});ht(x,'9:44:40',1610,300,52);ht(x,'actual',1610,365,28,{c:'#b3231c'});ht(x,'9:44:20',1610,425,52,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('a2',.3),E('a3',.6),.3);if(panel(x,1380,190,460,280,a)){x.globalAlpha=a;ht(x,'timetable',1610,240,28,{c:'#1e3f7a'});ht(x,'7:12:00',1610,300,52);ht(x,'actual',1610,365,28,{c:'#b3231c'});ht(x,'7:11:35',1610,425,52,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('a5',.2),E('a5',.4),.3);if(panel(x,1340,200,500,230,a)){x.globalAlpha=a;ht(x,'next train: +6 min',1590,265,36,{c:'#1e3f7a'});ht(x,'“truly inexcusable”',1590,345,40,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('a6',.2),E('a6',.4),.3);if(panel(x,1340,200,500,250,a)){x.globalAlpha=a;ht(x,'late train → still comes',1590,270,34,{c:'#1e3f7a'});ht(x,'early train →',1590,340,34,{c:'#b3231c'});ht(x,'leaves people behind',1590,395,34,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('c2',.2),E('c2',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'every ~2 hours',1610,270,40,{c:'#b3231c'});ht(x,'day and night',1610,345,34);x.globalAlpha=1}}
  {const a=win(t,T('c5',.2),E('c5',.4),.3);if(panel(x,1380,200,460,260,a)){x.globalAlpha=a;ht(x,'1711',1610,265,60,{c:'#b3231c'});ht(x,'about 1.7 m tall',1610,340,32);ht(x,'Jisshi Park · 十思公園',1610,400,26,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('e2',.2),E('e2',.6),.3);if(panel(x,1300,200,540,240,a)){x.globalAlpha=a;ht(x,'Edo hours → stretch & shrink',1570,265,30,{c:'#555'});ht(x,'1873 → 24 equal hours',1570,345,40,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('f2',.2),E('f2',.4),.3);if(panel(x,1340,200,500,240,a)){x.globalAlpha=a;ht(x,'Keep your time.',1590,270,42,{c:'#b3231c'});ht(x,'Make daily life',1590,335,32);ht(x,'more efficient.',1590,385,32);x.globalAlpha=1}}
  {const a=win(t,T('f3',.2),E('f3',.4),.3);if(panel(x,1340,200,500,260,a)){x.globalAlpha=a;ht(x,'Nihon Shoki · 日本書紀',1590,260,30,{c:'#1e3f7a'});ht(x,'June 10, 671',1590,335,46,{c:'#b3231c'});ht(x,'water clock at the palace',1590,400,28);x.globalAlpha=1}}
  {const a=win(t,T('g3',.2),E('g3',.4),.3);if(panel(x,1340,200,500,250,a)){x.globalAlpha=a;ht(x,'1910s: calling out',1590,270,34,{c:'#1e3f7a'});ht(x,'late 1920s: + pointing',1590,340,34,{c:'#b3231c'});ht(x,'(steam train crews)',1590,400,26);x.globalAlpha=1}}
  {const a=win(t,T('g7',.2),E('g7',.4),.3);if(panel(x,1380,560,460,220,a)){x.globalAlpha=a;ht(x,'about 1/6',1610,630,56,{c:'#b3231c'});ht(x,'as many mistakes',1610,700,30);x.globalAlpha=1}}
  {const a=win(t,T('h1',.3),E('h2',.4),.3);if(panel(x,1380,200,460,260,a)){x.globalAlpha=a;ht(x,'1964',1610,265,60,{c:'#b3231c'});ht(x,'faster than 200 km/h',1610,340,30);ht(x,'~380 trains a day (FY2024)',1610,400,24,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('h4',.2),E('h4',.4),.3);if(panel(x,1340,560,500,200,a)){x.globalAlpha=a;ht(x,'includes earthquakes,',1590,630,32,{c:'#1e3f7a'});ht(x,'heavy rain & snow',1590,690,32,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('h7',.2),E('h7',.4),.3);if(panel(x,1300,200,540,220,a)){x.globalAlpha=a;ht(x,'passengers killed or injured',1570,265,28);ht(x,'in train accidents: 0',1570,340,40,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('k1',.5),E('k1',.4),.3);if(panel(x,1380,200,460,220,a)){x.globalAlpha=a;ht(x,'stop: 12 min',1610,270,46,{c:'#1e3f7a'});ht(x,'cleaning: ~7 min',1610,345,40,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('k3',.2),E('k3',.4),.3);if(panel(x,1340,200,500,280,a)){x.globalAlpha=a;ht(x,'1 person · 1 car · ~100 seats',1590,255,28,{c:'#1e3f7a'});['trash','turn the seats','sweep','final check'].forEach((s,i)=>{x.globalAlpha=a*ss(T('k3',2+i*1.2),T('k3',2.5+i*1.2),t);ht(x,(i+1)+'. '+s,1590,310+i*45,30)});x.globalAlpha=1}}
  {const a=win(t,T('p5',.2),E('p5',.4),.3);if(panel(x,1340,200,500,220,a)){x.globalAlpha=a;ht(x,'some railways:',1590,265,30,{c:'#555'});ht(x,'print it from the web',1590,340,38,{c:'#1e3f7a'});x.globalAlpha=1}}
  if(t>T('m6',.3)&&t<S('z1')){const a=win(t,T('m6',.3),S('z1'),.4);x.save();x.globalAlpha=a;tx(x,'20 seconds early = a broken promise',960,1000-130,48,{al:'center',w:900,c:'#ffdc6b',st:10});x.restore()}
  if(t>T('z4',-.2)){const a=ss(T('z4',-.2),T('z4',.8),t);tx(x,'See you on the next train!',960,330,84,{al:'center',w:700,f:SERIF,st:14,c:'#fff',a})}
  if(t>S('b1')&&t<S('m1'))tx(x,'*Illustration',1856,1060,22,{al:'right',a:.8})}
 function hudV(x,t){}
 function thumb(x){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,1920,1080);tx(x,'SORRY FOR',960,250,170,{al:'center',w:900,st:24,c:'#fff'});tx(x,'20 SECONDS EARLY?',960,440,150,{al:'center',w:900,st:26,c:'#ffdc6b'});tx(x,'Why Japanese trains are never early',960,1000,60,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
