// 2027-01-07 Taro Explains Japan「Why do people in Japan take off their shoes indoors?」 家の前（問い）→ 玄関（たたき・上がりかまち・家に上がる）→ 雨の村（高床・ぬかるみ・足を洗う）→ 畳の歴史（置き畳→敷き詰め）→ 畳の部屋の暮らし（座る・食べる・寝る／リオの病院）→ 1853 長崎（ロシア船・オーバーシューズ・明治天皇）→ 横浜の仕立屋（スリッパ）→ 1924 銀座の百貨店（下足預かり廃止）→ 学校の昇降口（上履き）→ 夜の玄関（靴のそろえ方）→ 答えのスタジオ（ウチとソト・鳥居）→ 夕方の家（ただいま）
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
const sign=(w,h,draw)=>K.board(w,h,draw,{bright:.9});
// ---- 小物 ----
// 靴ひと組（つま先は +x）
function shoeL(c=0x3a2a22,s=1){const L=[];for(const z of[.22,-.22])L.push(D(K.rbox(.82*s,.3*s,.32*s,.1*s),c,[.05,.6,0,0],{p:[0,.15*s,z*s]}),D(K.xf(K.ball(.17*s,14,10),{s:[1.1,.8,1]}),c,[.05,.6,0,0],{p:[.36*s,.13*s,z*s]}),D(K.box(.86*s,.05*s,.34*s),0x1a1410,[0,.3,0,0],{p:[0,.025*s,z*s]}));return L}
const shoes=(c,s)=>M(shoeL(c,s));
function geta(){const L=[];for(const z of[.22,-.22])L.push(D(K.rbox(.8,.08,.3,.05),0xc8a070,[0,.3,0,0],{p:[0,.24,z]}),D(K.box(.08,.2,.28),0x8a6a44,[0,.2,0,0],{p:[.22,.1,z]}),D(K.box(.08,.2,.28),0x8a6a44,[0,.2,0,0],{p:[-.22,.1,z]}),D(K.box(.5,.04,.05),0xb3231c,[0,.2,0,0],{p:[.1,.3,z]}));return M(L,{pat:K.PAT.wood})}
// スリッパ（かかとなし・左右同じ形。つま先 +x）
function slipperL(c=0xb3231c,s=1){const L=[];for(const z of[.24,-.24]){L.push(D(K.rbox(.86*s,.07*s,.36*s,.1*s),0xe8dcc0,[0,.3,0,0],{p:[0,.035*s,z*s]}),D(K.xf(new THREE.SphereGeometry(.2*s,18,10,0,PI*2,0,PI*.5),{s:[1.25,.9,1]}),c,[.05,.4,0,0],{p:[.18*s,.06*s,z*s]}))}return L}
const slippers=(c,s)=>M(slipperL(c,s));
// 上履き（白とゴムの色）
function uwabakiL(c=0x2a5ab0){const L=[];for(const z of[.2,-.2])L.push(D(K.rbox(.78,.26,.3,.1),0xf4f2ea,[0,.5,0,0],{p:[0,.13,z]}),D(K.box(.8,.07,.32),c,[0,.3,0,0],{p:[0,.035,z]}),D(K.box(.22,.06,.31),c,[0,.3,0,0],{p:[.12,.24,z]}));return L}
// 玄関（たたき：z 0〜4、y=0。上がりかまち：z=0 の段、上の床 y=.9、z -8〜0）
function genkan(g,o={}){const W=o.w||12;g.add(M([D(K.box(W,.08,4.4),o.tat||0x8a8478,[0,.05,0,0],{p:[0,-.04,2.2]})],{pat:K.PAT.stone}));
 g.add(M([D(K.box(W,.9,8),0x9a7044,[0,.3,0,0],{p:[0,.45,-4]}),D(K.box(W,.22,.34),0x5a3a22,[0,.5,0,0],{p:[0,.8,.02]}),D(K.box(W,.02,8),0xb88858,[.02,.6,0,0],{p:[0,.91,-4]})],{pat:K.PAT.wood}));
 g.add(M([D(K.box(.3,7,12.4),o.wall||0xe6dcc6,[0,.05,0,0],{p:[-W/2-.15,3.5,-1.8]}),D(K.box(.3,7,12.4),o.wall||0xe6dcc6,[0,.05,0,0],{p:[W/2+.15,3.5,-1.8]}),D(K.box(W,7,.3),o.wall||0xe6dcc6,[0,.05,0,0],{p:[0,3.5,-8]})],{pat:K.PAT.plaster}));
 g.add(M([D(K.box(.3,6.2,.3),0x5a3a22,[0,.2,0,0],{p:[-W/2+.1,3.1,-.1]}),D(K.box(.3,6.2,.3),0x5a3a22,[0,.2,0,0],{p:[W/2-.1,3.1,-.1]}),D(K.box(W,.3,.3),0x5a3a22,[0,.2,0,0],{p:[0,6.1,-.1]}),D(K.box(3.4,5,.1),0xfff6e2,[.25,0,0,0],{p:[-2.4,3.4,-7.8]}),D(K.box(3.4,5,.1),0xfff6e2,[.25,0,0,0],{p:[1.2,3.4,-7.8]})],{pat:K.PAT.wood}));
 // 下駄箱
 g.add(M([D(K.box(1.4,2.6,1.2),0x7a5232,[0,.3,0,0],{p:[W/2-.9,1.3,2.4]}),D(K.box(1.42,.08,1.22),0x5a3a22,[0,.3,0,0],{p:[W/2-.9,2.0,2.4]}),D(K.box(.04,2.4,1.1),0x5a3a22,[0,.3,0,0],{p:[W/2-1.62,1.3,2.4]})],{pat:K.PAT.wood}));
 // 引き戸（左の壁）
 g.add(M([D(K.box(.2,5,3),0x6a4a2e,[0,.2,0,0],{p:[-W/2+.05,2.5,2.4]}),...Array.from({length:5},(_,i)=>D(K.box(.22,.06,3),0x5a3a22,[0,.2,0,0],{p:[-W/2+.05,.9+i*.95,2.4]})),D(K.box(.16,4.6,2.6),0xf4ecd8,[.35,0,0,0],{p:[-W/2+.1,2.5,2.4]})],{pat:K.PAT.wood}))}
// 高床の家
function stiltHouse(w=7,d=5,hh=1.4,o={}){const gg=new THREE.Group();const L=[];for(const a of[1,-1])for(const b of[1,-1,0])L.push(D(K.box(.3,hh,.3),0x5a3a22,[0,.2,0,0],{p:[a*(w/2-.3),hh/2,b*(d/2-.3)]}));L.push(D(K.box(w+.4,.25,d+.4),0x7a5232,[0,.2,0,0],{p:[0,hh,0]}),D(K.box(1.4,.25,.9),0x7a5232,[0,.2,0,0],{p:[0,hh*.5,d/2+.7]}));gg.add(M(L,{pat:K.PAT.wood}));const q=K.house(w,d,3.4,{wall:o.wall||0xd8c8a8,roof:o.roof||0x6a5a3a});q.position.y=hh+.1;gg.add(q);return gg}
// 船（+x 向き）
function ship(){const L=[D(K.rbox(16,3.4,4.6,1.2),0x2a1e18,[0,.3,0,0],{p:[0,-.4,0]}),D(K.box(16.4,.3,4.8),0xd8c8a0,[0,.3,0,0],{p:[0,2.6,0]}),D(K.box(14,.6,4.2),0x3a2a1e,[0,.3,0,0],{p:[0,2.9,0]})];for(const x of[-4.5,1,5.5])L.push(D(K.cyl(.16,.2,13,10),0x4a3020,[0,.3,0,0],{p:[x,9,0]}),D(K.cyl(.07,.07,6,8),0x4a3020,[0,.3,0,0],{p:[x,12,0],r:[PI/2,0,0]}),D(K.cyl(.07,.07,5,8),0x4a3020,[0,.3,0,0],{p:[x,8,0],r:[PI/2,0,0]}));L.push(D(K.cyl(.1,.1,6,8),0x4a3020,[0,.3,0,0],{p:[9.5,4.5,0],r:[0,0,-1.1]}));for(let i=0;i<8;i++)L.push(D(K.xf(K.cyl(.22,.22,.1,12),{r:[PI/2,0,0]}),0x1a1410,[0,.3,0,0],{p:[-6+i*1.7,1.5,2.32]}));return M(L,{pat:K.PAT.wood})}
function sails(){const L=[];for(const x of[-4.5,1,5.5])for(const [y,h,w] of[[11,3.2,3.6],[7.2,3.4,4]])L.push(D(K.xf(K.box(w,h,.08),{}),0xf2ead8,[.1,.0,0,0],{p:[x,y,.25]}));return M(L,{pat:K.PAT.cloth})}
function counter(w=5,c=0x6a4a2e){return M([D(K.box(w,1.6,1.4),c,[0,.3,0,0],{p:[0,.8,0]}),D(K.box(w+.1,.1,1.5),0x3a2a1a,[0,.3,0,0],{p:[0,1.62,0]}),D(K.box(w-.3,.9,1.2),0xbfe0f0,[.3,.9,0,0],{p:[0,2.1,0]})],{pat:K.PAT.wood})}
function crowd(n,area,seed=1,cols,hats){const L=[];const C=cols||[0x2a2a34,0x4a3a2e,0x6a2a2a,0x2a3a5a,0x3a4a3a,0x8a7a6a,0x1a1a1a,0x5a4a6a,0xb04a3a,0x3a6a9a];for(let i=0;i<n;i++){const x=area[0]+hash(i*3+seed)*(area[1]-area[0]),z=area[2]+hash(i*7+seed)*(area[3]-area[2]),h=.9+hash(i+seed*9)*.25,c=C[(i+seed)%C.length];L.push(D(K.cyl(.26*h,.36*h,1.5*h,10),c,[0,.2,0,0],{p:[x,.75*h,z]}),D(K.ball(.24*h,12,8),0xf2c49a,[0,.2,0,0],{p:[x,1.75*h,z]}),D(K.xf(new THREE.SphereGeometry(.25*h,12,6,0,PI*2,0,PI*.5)),hats?hats[i%hats.length]:0x1a1210,[0,.3,0,0],{p:[x,1.8*h,z]}))}return M(L)}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const taro=(o={})=>person({shirt:0x2f79c9,...o});
 const TID=['o2','o5','o9','a5','b5','c4','d5','e4','f4','g3','h5','k4','m8','z3'];
 const react=t=>{let s=0;for(const id of TID)s=Math.max(s,win(t,T(id,-.1),E(id,.3),.15,.3));return s};
 const tset=(p,t,o={})=>{const r=react(t);p.set(t,{talk:talk('T'),sup:r*.7,arm:[{up:r*2.3,out:.3},{up:r*1.4,out:.3,bend:.4}],hop:r*.18*Math.abs(Math.sin(t*7)),...o})};
 const TP=[[3.2,3.4],[3,2.6],[3.6,2.6],[3.6,2.4],[3.4,2.6],[4,2.6],[3.4,2.4],[3.6,2.4],[3.6,2.6],[3,2.8],[4,1.6],[3.2,3.2]];
 const TY=TP.map(()=>face(-.55,1));
 const TYY=[0,0,0,0,.9,0,0,0,0,0,0,0];
 const putT=(g,i,o)=>{const t=taro(o);t.g.position.set(TP[i][0],TYY[i],TP[i][1]);t.g.rotation.y=TY[i];g.add(t.g);return t};
 const yawT=i=>-TY[i]*180/PI;
 const studio=(g,c1,c2)=>g.add(M([D(K.cyl(7,7.2,.3,64),c1,[0,.6,0,0],{p:[0,-.15,0]}),D(K.cyl(7.6,7.8,.2,64),c2,[0,.3,0,0],{p:[0,-.25,0]})]));
 const pop=(o,v,s=1)=>{o.visible=v>.01;o.scale.setScalar(Math.max(v,.001)*s)};
 // ===== 0 家の前（朝）=====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'morning',shadow:{c:[0,1,-1],r:16},build(g){g.add(K.ground(180,0x86a860,0x5f8a48,'grass',.6));g.add(M([D(K.box(4,.06,16),0xb9b2a4,[0,.05,0,0],{p:[0,.03,2]})],{pat:K.PAT.stone}));
   {const q=K.house(10,6,4.2,{wall:0xeae0c8,roof:0x3a4048});q.position.set(0,0,-6);g.add(q)}
   g.add(M([D(K.box(3.2,3.4,.2),0x6a4a2e,[0,.2,0,0],{p:[0,1.7,-2.9]}),D(K.box(2.8,3,.1),0xf4ecd8,[.3,0,0,0],{p:[0,1.6,-2.8]}),...Array.from({length:4},(_,i)=>D(K.box(2.9,.05,.12),0x5a3a22,[0,.2,0,0],{p:[0,.6+i*.8,-2.74]}))],{pat:K.PAT.wood}));
   for(let i=0;i<4;i++){const p=K.pine(4+hash(i)*2,i);p.position.set([-11,-8,8,11][i],0,-4-hash(i+2)*5);g.add(p)}const m=K.mountain(60,26);m.position.set(30,-2,-130);g.add(m);
   // いろいろな場所の板
   H.ic0=[['旅館','ryokan inn'],['お寺','temple'],['学校','school']].map(([a,b])=>{const q=sign(2.4,2.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,a,w/2,.95,.7,{f:SERIF,c:'#b3231c',w:900});T2(x,b,w/2,1.8,.26,{c:'#2a1a12'})});g.add(q);return q});
   H.sg0=sign(3.4,1.6,(x,w,h)=>{paper(x,w,h,'#ffffff','#2a1a12');T2(x,'土足禁止',w/2,.62,.52,{f:SERIF,c:'#b3231c',w:900});T2(x,'No shoes, please',w/2,1.18,.26,{c:'#2a1a12'})});g.add(H.sg0);
   H.mat0=M([D(K.box(2.2,.05,1.2),0x6a5a48,[0,.1,0,0])],{pat:K.PAT.cloth});g.add(H.mat0);
   H.sh0=shoes(0x3a2a22);g.add(H.sh0);H.t0=putT(g,0)},
  update(t){H.ic0.forEach((q,i)=>{const id=['o3','o4','o4'][i],o=[.5,.3,4][i];const v=ss(T(id,o),T(id,o+.6),t)*(1-ss(E('o5',-.3),E('o5',.3),t));pop(q,v);q.position.set(-4+i*3.4,3.6+Math.sin(t*1.2+i)*.08,-1.2);q.rotation.y=(1-i)*.15});
   const sv=win(t,T('o4',.3),E('o4',-2),.3);pop(H.sg0,sv);H.sg0.position.set(0,4.2,-2.6);
   const mv=win(t,T('o6',1.5),E('o6',.4),.3);pop(H.mat0,mv);H.mat0.position.set(1.2,.04,-1.2);
   H.sh0.position.set(TP[0][0]+.2,0,TP[0][1]+.6);H.sh0.rotation.y=TY[0];H.sh0.visible=t>T('o2',.6);
   tset(H.t0,t,{look:-.2})}});
 // ===== 1 玄関（中）=====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'room',shadow:{c:[0,1,0],r:10},build(g){genkan(g);
   H.s1=[shoes(0x3a2a22),shoes(0x8a2a2a,.85),geta(),shoes(0x2a3a5a,.75)];H.s1.forEach((s,i)=>{s.position.set(-3.6+i*1.6,0,1.2+hash(i)*.4);s.rotation.y=PI;g.add(s)});
   H.sl1=slippers(0x2a5ab0);H.sl1.position.set(1.6,.92,-.6);H.sl1.rotation.y=PI/2;g.add(H.sl1);
   H.lb1=[['土間・たたき','tataki: shoes stay here','#7a4a2a'],['上がりかまち','agarikamachi: the step','#b3231c'],['家に上がる','"go up" into a house','#1e3f7a']].map(([a,b,cc])=>{const q=sign(3.8,1.5,(x,w,h)=>{paper(x,w,h,'#fdf6e3',cc);T2(x,a,w/2,.55,.44,{f:SERIF,c:cc,w:900});T2(x,b,w/2,1.1,.24,{c:'#2a1a12'})});g.add(q);return q});
   H.ap1=new THREE.Group();H.ap1.add(M([D(K.box(8,.1,5),0xc8c0b0,[0,.1,0,0],{p:[0,0,0]}),D(K.box(8,.35,3),0xb88858,[0,.2,0,0],{p:[0,.2,-1]}),D(K.box(.2,4,5),0xe8e4dc,[0,.1,0,0],{p:[-4,2,0]}),D(K.box(.2,4,5),0xe8e4dc,[0,.1,0,0],{p:[4,2,0]}),D(K.box(1.8,3.6,.15),0x8a9098,[.1,.6,0,0],{p:[-2.4,1.8,2.3]})],{pat:K.PAT.wood}));H.ap1.add(shoes(0x222222,.8).translateX(.8).translateZ(1.2));g.add(H.ap1);
   H.ap1t=sign(3.4,1,(x,w,h)=>{x.fillStyle='#1e3f7a';x.beginPath();x.roundRect(0,0,w,h,.12);x.fill();T2(x,'modern apartment',w/2,h/2,.34,{c:'#fff'})});g.add(H.ap1t);
   H.t1=putT(g,1)},
  update(t){H.lb1.forEach((q,i)=>{const id=['a2','a3','a4'][i];const v=win(t,T(id,.3),i==2?E('a5',.3):E(id,.2),.35);pop(q,v);q.position.set([-2.2,0,2][i],[1.9,2.6,3.9][i]+Math.sin(t+i)*.05,[1.6,.4,-1][i])});
   const up=ss(E('a5',.1),E('a5',1.1),t),dn=ss(T('a6',-.5),T('a6',.3),t);H.t1.g.position.set(TP[1][0],mix(0,.9,up)*(1-dn),mix(TP[1][1],-.6,up*(1-dn)));
   const av=win(t,T('a6',.3),E('a6',.5),.4);pop(H.ap1,av,.55);H.ap1.position.set(-2,3.4,-3);H.ap1.rotation.y=.4+t*.1;pop(H.ap1t,av);H.ap1t.position.set(-2,5.4,-2.6);
   tset(H.t1,t,{look:-.2,hop:react(t)*.18*Math.abs(Math.sin(t*7))+up*(1-up)*1.2})}});
 // ===== 2 雨の村（昔）=====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:['day','sunset',.15],shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(180,0x7a6a48,0x5a4a30,'stone',.4));
   H.h2=[0,1,2].map(i=>{const q=stiltHouse(7,5,1.4,{wall:[0xd8c8a8,0xcbb894,0xe0d0b0][i]});q.position.set(-12+i*11,0,-8-(i%2)*2);g.add(q);return q});
   for(let i=0;i<4;i++){const p=K.tree(4+hash(i)*2,0x3f6a35,0x6c9f48,i);p.position.set(-24+i*16,0,-20-hash(i+3)*8);g.add(p)}const m=K.mountain(70,30);m.position.set(-30,-2,-150);g.add(m);
   g.add(M(Array.from({length:7},(_,i)=>D(K.xf(K.ball(1,20,10),{s:[1.4+hash(i)*1.4,.04,.9+hash(i+4)*.8]}),0x4a3a26,[.1,.9,0,0],{p:[-10+i*3.4,.02,1+hash(i+9)*3]}))));
   H.rain=K.petals(160,0x9ac8ff);g.add(H.rain);
   H.air=[0,1,2,3,4].map(k=>{const q=sign(1.2,.5,(x,w,h)=>{T2(x,'→',w/2,h/2,.5,{c:'#4aa8ff',w:900,st:.06})});g.add(q);return q});
   H.cl2=sign(4.6,2.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,'summer: hot & humid',w/2,.6,.32,{c:'#b3231c'});T2(x,'winter: dry',w/2,1.2,.32,{c:'#1e3f7a'});T2(x,'→ wooden house, raised floor',w/2,1.8,.26,{c:'#2a1a12'})});g.add(H.cl2);
   H.tb2=sign(3.6,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'足袋 tabi',w/2,.7,.44,{f:SERIF,c:'#b3231c',w:900});T2(x,'wash feet, or',w/2,1.3,.26,{c:'#2a1a12'});T2(x,'put on clean socks',w/2,1.7,.26,{c:'#2a1a12'})});g.add(H.tb2);
   H.tub=M([D(K.cyl(.7,.6,.5,20),0x8a6a44,[0,.3,0,0],{p:[0,.25,0]}),D(K.cyl(.62,.62,.05,20),0x5aa8e8,[.2,.9,0,0],{p:[0,.45,0]})],{pat:K.PAT.wood});g.add(H.tub);
   H.t2=putT(g,2,{shoe:0x5a3a20})},
  update(t){H.rain.userData.fall(t,W2(2,0,9,-2),[34,10,16],6);
   const av=win(t,T('b3',.2),E('b3',.5),.4);H.air.forEach((q,k)=>{pop(q,av);q.position.set(-12+((t*2+k*1.6)%8)-4,.7,-5.2-(k%2)*.4)});
   const cv=win(t,T('b2',.2),E('b2',.6),.4);pop(H.cl2,cv);H.cl2.position.set(0,4.8,-1.6);
   const tv=win(t,T('b8',.2),E('b8',.5),.4);pop(H.tb2,tv);H.tb2.position.set(-1.4,3.8,-1);pop(H.tub,tv);H.tub.position.set(-.8,0,1.4);
   tset(H.t2,t,{look:-.2,lean:win(t,T('b5'),E('b5',.2),.2)*.25})}});
 // ===== 3 畳の歴史（置き畳→敷き詰め）=====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'room',shadow:{c:[0,1,-1],r:11},build(g){
   g.add(M([D(K.box(30,.2,22),0x8a6a44,[0,.2,0,0],{p:[0,-.1,-2]}),D(K.box(30,10,.3),0xe8dcc0,[0,.1,0,0],{p:[0,5,-10]}),D(K.box(30,.4,.4),0x5a3a22,[0,.2,0,0],{p:[0,7,-9.8]}),...[-10,-3,4,11].map(x=>D(K.cyl(.22,.22,10,12),0xb3231c,[0,.3,0,0],{p:[x,5,-9.2]}))],{pat:K.PAT.wood}));
   // 敷き詰め（あとで出る）
   H.full=K.room(14,9);H.full.position.set(0,.02,-2.5);g.add(H.full);
   // 置き畳
   H.oki=[0,1,2].map(i=>{const q=M([D(K.box(3.5,.18,1.7),0xc3bf7c,[0,.05,0,0],{p:[0,.09,0]}),D(K.box(3.56,.19,.14),[0xb3231c,0x2a5ab0,0x2f4a35][i],[.05,.3,0,0],{p:[0,.09,.82]}),D(K.box(3.56,.19,.14),[0xb3231c,0x2a5ab0,0x2f4a35][i],[.05,.3,0,0],{p:[0,.09,-.82]})],{pat:K.PAT.tatami});g.add(q);return q});
   H.noble=person({hat:'none',hairStyle:'bun',hair:0x1a1210,shirt:0x6a2a6a,pants:0x3a2a5a,skin:0xf6d8b8});H.noble.g.rotation.y=face(0,1);g.add(H.noble.g);
   H.fold=M([D(K.box(1.6,.05,1.6),0xd8d090,[0,.05,0,0],{p:[0,.025,0]})],{pat:K.PAT.tatami});H.fold2=M([D(K.box(1.6,.05,1.6),0xd8d090,[0,.05,0,0],{p:[0,0,.8]})],{pat:K.PAT.tatami});H.fg=new THREE.Group();H.fg.add(H.fold);H.fh=new THREE.Group();H.fh.position.z=-.8;H.fh.add(H.fold2);H.fg.add(H.fh);g.add(H.fg);
   H.wd3=sign(3.4,2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'畳む tatamu',w/2,.7,.46,{f:SERIF,c:'#b3231c',w:900});T2(x,'= to fold',w/2,1.35,.32,{c:'#1e3f7a'})});g.add(H.wd3);
   H.rk=sign(4.6,2.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'延喜式 Engishiki',w/2,.5,.34,{f:SERIF,c:'#2a1a12'});T2(x,'rank →',1.2,1.3,.3,{c:'#555'});[['#b3231c','high'],['#2a5ab0','middle'],['#2f4a35','lower']].forEach(([cc,s],i)=>{x.fillStyle=cc;x.fillRect(2.1,.95+i*.5,1.1,.2);T2(x,s,3.8,1.05+i*.5,.22,{c:'#2a1a12'})})});g.add(H.rk);
   H.era=live(5.4,1,(x,w,h,k)=>{x.fillStyle='#2a1a12';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();const E3=['Nara period (710–794)','Heian period (794–1185)','Muromachi period (1336–1573)'];T2(x,E3[k]||'',w/2,h/2,.34,{c:'#ffdc6b'})},{bright:1.1});g.add(H.era);
   H.t3=putT(g,3)},
  update(t){const full=ss(T('c7',2),T('c7',4),t);H.full.visible=full>.01;H.full.scale.set(1,1,Math.max(.001,full));
   const ov=ss(T('c5',.5),T('c5',2.5),t)*(1-full);H.oki.forEach((q,i)=>{pop(q,ov);q.position.set(-3+i*3.8,0,-3.5)});H.noble.g.visible=ov>.5;H.noble.g.position.set(.8,.18,-3.5);H.noble.set(t,{look:0});
   const fv=win(t,T('c2',.3),E('c3',.5),.3);H.fg.visible=fv>.01;H.fg.position.set(-1,1.2,-1.4);H.fg.scale.setScalar(1.5);H.fh.rotation.x=-PI*.98*(.5-.5*Math.cos(t*1.6));
   const wv=win(t,T('c3',.2),E('c4',.3),.4);pop(H.wd3,wv);H.wd3.position.set(-1,3.4,-1);
   const rv=win(t,T('c6',.2),E('c6',.5),.4);pop(H.rk,rv);H.rk.position.set(-1,4.6,-3);
   const k=t<T('c5')?0:t<T('c7')?1:2;H.era.userData.set(k);H.era.position.set(-1,7.2,-6);tset(H.t3,t,{look:-.2})}});
 // ===== 4 畳の部屋の暮らし =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:['room','night',0],shadow:{c:[0,1,-1],r:10},build(g){g.add(K.room(14,10));g.add(M([D(K.box(14,.9,10),0x7a5232,[0,.2,0,0],{p:[0,-.45,0]})],{pat:K.PAT.wood}));H.rm4=g.children[0];H.rm4.position.y=.9;
   H.tb4=K.table(4,2.6,.8,0x5a3a22);H.tb4.position.set(-1,.9,-1.5);g.add(H.tb4);
   H.dish=M([D(K.cyl(.36,.24,.28,18),0xb3231c,[.05,1,0,0],{p:[-1.8,1.84,-1.3]}),D(K.cyl(.36,.24,.28,18),0x2a1a12,[.05,1,0,0],{p:[-.6,1.84,-1.7]}),D(K.cyl(.5,.5,.06,20),0xf4f2ea,[.05,.6,0,0],{p:[.2,1.73,-1.2]}),D(K.ball(.24,14,10),0xf4a030,[.05,.4,0,0],{p:[.2,1.86,-1.2],s:[1,.5,1]})]);g.add(H.dish);
   H.zb=M([[-1,-3.3],[-1,.3],[-3.6,-1.5]].map(([x,z])=>D(K.rbox(1.4,.22,1.4,.2),0x8a2a4a,[0,.3,0,0],{p:[x,1.02,z]})),{pat:K.PAT.cloth});g.add(H.zb);
   H.fu=M([D(K.rbox(2.6,.35,5,.25),0xf4f0e6,[0,.3,0,0],{p:[0,.18,0]}),D(K.rbox(2.5,.3,3.4,.25),0x5a8ac8,[0,.3,0,0],{p:[0,.5,.7]}),D(K.rbox(1.2,.3,.7,.2),0xf4f0e6,[0,.3,0,0],{p:[0,.5,-2]})],{pat:K.PAT.cloth});g.add(H.fu);
   H.mud=shoes(0x5a3a20,1);g.add(H.mud);H.no4=sign(1.6,1.6,(x,w,h)=>{x.strokeStyle='#d8281e';x.lineWidth=.16;x.beginPath();x.arc(w/2,h/2,.66,0,7);x.stroke();x.beginPath();x.moveTo(.35,.35);x.lineTo(1.25,1.25);x.stroke()});H.no4.material.transparent=true;g.add(H.no4);
   H.bed4=new THREE.Group();H.bed4.add(M([D(K.box(4.4,.9,2.2),0xf4f4f4,[0,.3,0,0],{p:[0,1.1,0]}),D(K.box(4.6,.7,2.4),0x8a9aa8,[0,.5,0,0],{p:[0,.35,0]}),D(K.rbox(.9,.3,1.6,.15),0xffffff,[0,.3,0,0],{p:[-1.6,1.7,0]})]));H.bed4.add(shoes(0x3a2a22,.9).translateX(-.8).translateY(.2).translateZ(1.7));g.add(H.bed4);
   H.doc=person({hat:'none',hair:0x1a1210,shirt:0xf4f4f4,pants:0x2a3a5a,skin:0xe0b890});g.add(H.doc.g);
   H.rio=sign(3.8,1.1,(x,w,h)=>{x.fillStyle='#2a7a4a';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,'Rio de Janeiro · clinic',w/2,h/2,.3,{c:'#fff'})});g.add(H.rio);
   H.t4=putT(g,4)},
  update(t){const nt=ss(T('d3',-.3),T('d3',1.2),t)*(1-ss(T('d6',-.8),T('d6',.2),t));this.sky=['room','night',nt*.6];
   const eat=win(t,T('d2',.2),E('d2',1),.4);H.dish.visible=eat>.5;const fv=ss(T('d3',.3),T('d3',1.6),t)*(1-ss(T('d6',-.5),T('d6',.2),t));pop(H.fu,fv);H.fu.position.set(3.2,.9,-2);H.tb4.visible=H.zb.visible=fv<.5;H.dish.visible=H.dish.visible&&fv<.5;
   const mv=win(t,T('d4',.3),E('d5',.4),.3);pop(H.mud,mv);H.mud.position.set(3.2,1.55,-1.6+Math.sin(t*2)*.2);H.mud.rotation.y=PI/2;pop(H.no4,mv*win(t,T('d4',1.2),E('d5',.4),.3));H.no4.position.set(3.2,2.8,-1.6);
   const bv=win(t,T('d6',.2),E('d8',-2),.4);pop(H.bed4,bv,.9);H.bed4.position.set(-2.4,1.5,-2.6);H.bed4.rotation.y=.25;H.doc.g.visible=bv>.5;H.doc.g.position.set(0,.9,-1.6);H.doc.g.rotation.y=face(-1,0);H.doc.set(t,{talk:win(t,T('d7',.2),E('d7'),.2)*Math.abs(Math.sin(t*9))*.8,sup:win(t,T('d7'),E('d7'),.2),arm:[{up:win(t,T('d7'),E('d7'),.2)*2,out:.4},null]});pop(H.rio,bv);H.rio.position.set(-2,4.8,-3);
   tset(H.t4,t,{look:-.2})}});
 // ===== 5 1853 長崎 =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:['day','sunset',0],shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(120,0x9a9070,0x7a7050,'grass',.4).translateZ(30));g.add(M([D(K.box(400,.2,300),0x2a6a9a,[.05,.9,0,0],{p:[0,-.6,-150]})]));g.add(M([D(K.box(40,1,6),0x8a8478,[0,.1,0,0],{p:[0,-.2,-1]})],{pat:K.PAT.stone}));
   H.sp=ship();H.sp.position.set(-4,-.9,-26);g.add(H.sp);H.sl=sails();H.sl.position.copy(H.sp.position);g.add(H.sl);for(let i=0;i<3;i++){const h2=K.mountain(30,14+i*4);h2.position.set(-60+i*50,-1,-120-i*20);g.add(h2)}
   {const q=K.house(9,5,3.4,{wall:0xe0d4bc,roof:0x2a3038});q.position.set(18,0,-5);q.rotation.y=PI;g.add(q)}
   H.ru=[0,1].map(k=>{const p=person({hat:'none',hair:[0xb89060,0x4a3a2a][k],shirt:0x1e2a44,pants:0x1e2a44,shoe:0x111111,skin:0xf6dcc8});p.g.position.set(-3.6-k*1.6,0,.4+k*.6);p.g.rotation.y=face(1,0);g.add(p.g);return p});
   H.jp=[0,1].map(k=>{const p=person({hat:'none',hairStyle:'bun',hair:0x1a1210,shirt:[0x3a4a6a,0x5a4a3a][k],pants:0x2a2a30,shoe:0xf0ece0,skin:0xf2c49a});p.g.position.set(1.2+k*1.5,0,.2+k*.6);p.g.rotation.y=face(-1,0);g.add(p.g);return p});
   H.os=M([...shoeL(0x111111,1),...shoeL(0x5a4a3a,1.18).map(q=>K.xf(q,{p:[0,.06,0]}))]);g.add(H.os);
   H.gc=sign(3.8,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,'Goncharov',w/2,.6,.42,{c:'#1e3f7a',w:900});T2(x,'overshoes',w/2,1.2,.34,{c:'#b3231c'});T2(x,'over their shoes',w/2,1.7,.26,{c:'#2a1a12'})});g.add(H.gc);
   H.fk=sign(4.6,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'Fukuzawa Yukichi',w/2,.55,.36,{c:'#2a1a12',w:900});T2(x,'咸臨丸 Kanrin Maru',w/2,1.1,.3,{f:SERIF,c:'#1e3f7a'});T2(x,'shoes on the carpet?!',w/2,1.65,.3,{c:'#b3231c'})});g.add(H.fk);
   H.mj=sign(4.6,2.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'Meiji era',w/2,.55,.34,{c:'#1e3f7a'});T2(x,'shoes on tatami',w/2,1.2,.44,{c:'#b3231c',w:900});T2(x,'= looking "modern"',w/2,1.85,.3,{c:'#2a1a12'})});g.add(H.mj);
   H.t5=putT(g,5)},
  update(t){const ph=ss(T('e6',-.5),E('e7'),t);this.sky=['day','sunset',ph*.7];H.sp.position.y=-1.5+Math.sin(t*.8)*.15;H.sp.rotation.z=Math.sin(t*.6)*.02;H.sl.position.copy(H.sp.position);H.sl.rotation.z=H.sp.rotation.z;
   const arg=win(t,T('e2'),E('e2'),.3);H.jp[0].set(t,{talk:win(t,T('e2',.2),T('e2',3.5),.2)*Math.abs(Math.sin(t*8))*.7,arm:[{up:arg*1.4,out:.3,bend:.4},null]});H.jp[1].set(t,{nod:Math.sin(t*2)*.1});
   H.ru[0].set(t,{talk:win(t,T('e2',3.6),E('e2'),.2)*Math.abs(Math.sin(t*8))*.7,arm:[{up:win(t,T('e2',3.4),E('e3'),.3)*1.2,out:.6},{up:win(t,T('e2',3.4),E('e3'),.3)*1.2,out:.6}]});H.ru[1].set(t,{look:.2});
   const ov=win(t,T('e5',.3),E('e5',.6),.4);pop(H.os,ov,2.2);H.os.position.set(-1,3.4,-.4);H.os.rotation.y=t*.8;pop(H.gc,ov);H.gc.position.set(-4.6,4.4,-1.2);
   const fv=win(t,T('e8',.3),E('e8',.4),.4);pop(H.fk,fv);H.fk.position.set(-1,4.2,-1.2);
   const mv=win(t,T('e6',.3),E('e7',.4),.4);pop(H.mj,mv);H.mj.position.set(-1,4.4,-1.2);tset(H.t5,t,{look:-.2})}});
 // ===== 6 横浜の仕立屋（スリッパ）=====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'room',shadow:{c:[0,1,-1],r:10},build(g){g.add(M([D(K.box(30,.1,22),0x8a6a44,[0,.1,0,0],{p:[0,-.05,-2]}),D(K.box(30,10,.3),0xd8ccb4,[0,.1,0,0],{p:[0,5,-8]}),D(K.box(.3,10,22),0xd0c4ac,[0,.1,0,0],{p:[-12,5,-2]})],{pat:K.PAT.wood}));
   H.tb6=K.table(6,2.6,1.6,0x6a4a2e);H.tb6.position.set(-1,0,-3);g.add(H.tb6);
   g.add(M([...Array.from({length:6},(_,i)=>D(K.cyl(.3,.3,1.6,14),[0xb3231c,0x2a5ab0,0xd8b048,0x2f7a4a,0x6a2a6a,0xe8dcc0][i],[0,.5,0,0],{p:[-5+i*.9,6.2,-7.6],r:[0,0,PI/2]})),D(K.box(7,.2,1),0x5a3a22,[0,.3,0,0],{p:[-2.8,5.8,-7.5]})],{pat:K.PAT.cloth}));
   H.tl=person({hat:'none',hair:0x1a1210,shirt:0x4a3a2a,pants:0x2a2a30,skin:0xf2c49a,apron:0x8a6a44});H.tl.g.position.set(-1,0,-5);H.tl.g.rotation.y=face(0,1);g.add(H.tl.g);
   H.fg6=person({hat:'none',hair:0xb89060,shirt:0x6a2a2a,pants:0x2a2a44,shoe:0x111111,skin:0xf6dcc8});H.fg6.g.position.set(-5,0,-1);H.fg6.g.rotation.y=face(1,0);g.add(H.fg6.g);
   H.ov6=new THREE.Group();H.ov6.add(shoes(0x111111,1));H.ov6s=slippers(0xb3231c,1.25);H.ov6s.position.y=.05;H.ov6.add(H.ov6s);g.add(H.ov6);
   H.big=slippers(0xb3231c,2.6);g.add(H.big);
   H.cmp=sign(4.4,2.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'no heel back',w/2,.6,.36,{c:'#b3231c'});T2(x,'left = right',w/2,1.2,.36,{c:'#1e3f7a'});T2(x,'上靴 · 上沓 → slipper',w/2,1.9,.28,{f:SERIF,c:'#2a1a12'})});g.add(H.cmp);
   H.tw=sign(3.2,3,(x,w,h)=>{paper(x,w,h,'#ffffff','#2a5ab0');T2(x,'トイレ',w/2,.6,.44,{f:SERIF,c:'#2a5ab0',w:900});T2(x,'toilet',w/2,1.1,.28,{c:'#2a1a12'});T2(x,'slippers only!',w/2,2.3,.3,{c:'#b3231c'})});g.add(H.tw);H.tsl=slippers(0x2aa8a0,1.1);g.add(H.tsl);
   H.yr=live(3.6,1.1,(x,w,h,s)=>{x.fillStyle='#2a1a12';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,s||'',w/2,h/2,.44,{c:'#ffdc6b'})},{bright:1.1});g.add(H.yr);
   H.t6=putT(g,6)},
  update(t){const work=win(t,T('f2',2),E('f3'),.3);H.tl.set(t,{arm:[{up:.9+Math.sin(t*5)*.4*work,out:.2,bend:.7},{up:.8+Math.cos(t*4)*.3*work,out:.2,bend:.7}],look:-.3});H.fg6.set(t,{talk:win(t,T('f2'),T('f2',3),.2)*Math.abs(Math.sin(t*8))*.6,arm:[{up:win(t,T('f2'),E('f2'),.3)*1.2,out:.4,bend:.3},null]});
   const ov=win(t,T('f3',.2),E('f4',.2),.4);pop(H.ov6,ov,1.6);H.ov6.position.set(-1,2.2,-3);H.ov6.rotation.y=t*.7;H.ov6s.position.y=mix(1.2,.05,ss(T('f3',1),T('f3',2.5),t));
   const bv=win(t,T('f5',-.2),E('f6',.2),.4);pop(H.big,bv);H.big.position.set(-1,2.2,-3);H.big.rotation.y=PI/2+Math.sin(t*.8)*.4;pop(H.cmp,win(t,T('f5',.3),E('f5',.4),.4));H.cmp.position.set(2.8,4.4,-3.4);
   const tv=win(t,T('f8',.2),E('f8',.6),.4);pop(H.tw,tv);H.tw.position.set(-1,4,-3);pop(H.tsl,tv);H.tsl.position.set(-1,1.9,-2.6);H.tsl.rotation.y=t;
   const yv=win(t,T('f1',.5),E('f1'),.3)+win(t,T('f3',3),E('f3'),.3)+win(t,T('f7',.2),E('f7'),.3);pop(H.yr,Math.min(1,yv));H.yr.position.set(2.8,5.4,-2.6);H.yr.userData.set(t<T('f2')?'1854':t<T('f4')?'c. 1876':'c. 1950');
   tset(H.t6,t,{look:-.2})}});
 // ===== 7 1924 銀座の百貨店 =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'room',shadow:{c:[0,1,0],r:12},build(g){g.add(M([D(K.box(40,.1,26),0xb8a890,[0,.1,0,0],{p:[0,-.05,-3]}),D(K.box(40,12,.3),0xeae2d0,[0,.1,0,0],{p:[0,6,-10]}),...[-12,-4,4,12].map(x=>D(K.box(.8,12,.8),0xd8ccb4,[0,.1,0,0],{p:[x,6,-9]})),D(K.box(40,.5,.5),0xb89048,[.2,.6,0,0],{p:[0,8,-9.7]})],{pat:K.PAT.stone}));
   [[-6,-5],[0,-5.5],[6,-5]].forEach(([x,z])=>{const q=counter(4.6);q.position.set(x,0,z);g.add(q)});
   g.add(M(Array.from({length:12},(_,i)=>D(K.box(1.4,.5,1),[0xb3231c,0x2a5ab0,0xd8b048,0xe8dcc0,0x6a2a6a,0x2f7a4a][i%6],[.05,.5,0,0],{p:[-7.6+(i%4)*1.5+Math.floor(i/4)*6,1.95+.3*(i%2),-5]})),{pat:K.PAT.cloth}));
   // 下足預かり
   H.shelf=new THREE.Group();const L=[D(K.box(6.4,4,1.2),0x6a4a2e,[0,.3,0,0],{p:[0,2,0]})];for(let r=0;r<4;r++)for(let k=0;k<5;k++){L.push(D(K.box(1.1,.8,.2),0x3a2a1a,[0,.2,0,0],{p:[-2.5+k*1.25,.5+r*.95,.55]}))}H.shelf.add(M(L,{pat:K.PAT.wood}));for(let r=0;r<4;r++)for(let k=0;k<5;k++){if(hash(r*5+k)>.75)continue;const s=(k+r)%3?shoes([0x3a2a22,0x2a2a2a,0x5a3a2a][k%3],.55):geta();s.scale.setScalar(s.scale.x*.6);s.position.set(-2.5+k*1.25,.3+r*.95,.55);s.rotation.y=PI/2;H.shelf.add(s)}H.shelf.position.set(-9,0,-1);H.shelf.rotation.y=.5;g.add(H.shelf);
   H.tag=sign(1.8,1.2,(x,w,h)=>{paper(x,w,h,'#f8e8b0','#7a4a2a');T2(x,'下足札',w/2,.45,.34,{f:SERIF,c:'#2a1a12'});T2(x,'No. 108',w/2,.85,.26,{c:'#b3231c'})});g.add(H.tag);
   H.st7=person({hat:'cap',cap:0x2a2a44,band:0xb89048,shirt:0x2a2a44,pants:0x2a2a44,skin:0xf2c49a});H.st7.g.position.set(-6,0,1);H.st7.g.rotation.y=face(1,.5);g.add(H.st7.g);
   H.cr7=crowd(14,[-4,12,-2,3],7,[0x3a4a6a,0x8a4a3a,0x5a6a4a,0xb89070,0x4a3a5a,0x6a2a2a],[0x1a1210,0x2a2a2a,0xc8b890]);g.add(H.cr7);
   H.cal7=live(3.6,3.6,(x,w,h,k)=>{paper(x,w,h,'#ffffff','#2a1a12');T2(x,'1924',w/2,.6,.5,{c:'#2a1a12'});T2(x,k?'Dec 1':'Ginza',w/2,1.6,.8,{c:'#b3231c',w:900});T2(x,k?'shoes on, all floors':'銀座',w/2,2.7,k?.3:.5,{c:'#1e3f7a',f:k?SANS:SERIF})},{bright:.9});g.add(H.cal7);
   H.dust=K.petals(60,0xc8b890);g.add(H.dust);
   H.rl7=sign(5.4,1.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'Nagoya 1925 · Ueno 1926 · Osaka 1927',w/2,h/2,.28,{c:'#1e3f7a'})});g.add(H.rl7);
   H.t7=putT(g,7)},
  update(t){const sv=1-ss(T('g7',.5),T('g7',2.5),t);H.shelf.visible=sv>.02;H.shelf.position.y=-(1-sv)*4.2;H.st7.set(t,{lean:win(t,T('g2',.5),E('g2'),.4)*.4,arm:[{up:win(t,T('g2',1),E('g2'),.3)*1.2,out:.2,bend:.3},null]});
   const tg=win(t,T('g2',2),E('g3',.2),.4);pop(H.tag,tg);H.tag.position.set(-4.6,3.2,.4);H.cr7.position.x=Math.sin(t*.25)*1.5;
   const cv=win(t,T('g4',.3),E('g7',.6),.4);pop(H.cal7,cv);H.cal7.position.set(1,4.6,-2);H.cal7.userData.set(t>T('g7')?1:0);
   const dv=win(t,T('g5'),E('g5'),.5);H.dust.visible=dv>.2;H.dust.userData.fall(t,W2(7,0,3,-5),[12,4,3],.3);
   const rv=win(t,T('g6',.2),E('g6',.5),.4);pop(H.rl7,rv);H.rl7.position.set(0,4.8,-2);tset(H.t7,t,{look:-.2})}});
 // ===== 8 学校の昇降口 =====
 scenes.push({from:S('h1'),to:S('k1'),origin:[OX(8),0,0],sky:'day',shadow:{c:[0,1,-1],r:12},build(g){g.add(M([D(K.box(40,.1,26),0x9a9a94,[0,.1,0,0],{p:[0,-.05,-3]}),D(K.box(40,.25,12),0xb88858,[0,.2,0,0],{p:[0,.12,-9]}),D(K.box(40,10,.3),0xeaeae4,[0,.1,0,0],{p:[0,5,-14]})],{pat:K.PAT.stone}));
   H.box8=[];for(const bx of[-8,-2.4,3.2]){const L=[D(K.box(5,4.6,1.4),0x9aa4ac,[0,.5,0,0],{p:[0,2.3,0]})];for(let r=0;r<5;r++)for(let k=0;k<5;k++)L.push(D(K.box(.9,.78,.1),0x5a6470,[0,.3,0,0],{p:[-2+k*1,.5+r*.88,.66]}));const q=M(L);q.position.set(bx,0,-4.5);g.add(q);const U=[];for(let r=0;r<5;r++)for(let k=0;k<5;k++)if(hash(r*7+k+bx)>.3)U.push(...uwabakiL([0x2a5ab0,0xb3231c,0x2f7a4a][(r+k)%3]).map(q2=>K.xf(q2,{p:[bx-2+k*1,.18+r*.88,-4.2],s:[.55,.55,.55]})));g.add(M(U))}
   H.kids=[0,1,2].map(k=>{const p=person({hat:k==1?'none':'cap',cap:0xf4d040,band:0xd8b020,hairStyle:k==1?'girl':'boy',hair:0x1a1210,shirt:[0xe8e8e8,0xf4c0d0,0xc0d8f0][k],pants:0x2a3050,shoe:0xf4f2ea,skin:0xf2c49a});p.g.position.set(-6+k*3,0,-1.5);p.g.rotation.y=face(0,-1);g.add(p.g);return p});
   H.tera=new THREE.Group();H.tera.add(K.room(8,6));const dk=M([[-2,-1],[1.2,-1],[-2,1.2],[1.2,1.2]].map(([x,z])=>D(K.box(1.8,.7,.8),0x5a3a22,[0,.3,0,0],{p:[x,.35,z]})),{pat:K.PAT.wood});H.tera.add(dk);g.add(H.tera);
   H.tt8=sign(3.6,1.1,(x,w,h)=>{x.fillStyle='#5a3a22';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,'寺子屋 terakoya',w/2,h/2,.34,{c:'#fff',f:SERIF})});g.add(H.tt8);
   H.uw=M(uwabakiL(0x2a5ab0));g.add(H.uw);H.y8=live(4.4,2.2,(x,w,h,k)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');if(k==0){T2(x,'around 1930',w/2,.7,.42,{c:'#b3231c'});T2(x,'上履き uwabaki',w/2,1.45,.38,{f:SERIF,c:'#2a1a12'})}else{T2(x,'12 years',w/2,.75,.6,{c:'#b3231c',w:900});T2(x,'elementary → high school',w/2,1.5,.28,{c:'#1e3f7a'})}},{bright:.9});g.add(H.y8);
   H.t8=putT(g,8)},
  update(t){H.kids.forEach((p,k)=>{const sw=win(t,T('h1',1+k*.8),E('h1',.5),.3);p.set(t,{arm:[{up:sw*1.2+Math.sin(t*4+k)*.2*sw,out:.1,bend:.6},null],lean:sw*.3})});
   const tv=win(t,T('h2',.2),E('h2',.5),.4);pop(H.tera,tv,.42);H.tera.position.set(-1,2.2,-2.4);H.tera.rotation.set(.45,.2+Math.sin(t*.3)*.1,0);pop(H.tt8,tv);H.tt8.position.set(-1,5.6,-1.6);
   const uv=win(t,T('h3',.5),E('h5',.2),.4);pop(H.uw,uv,2.4);H.uw.position.set(-1,2.4,-1);H.uw.rotation.y=t*.7;pop(H.y8,uv);H.y8.position.set(-5.4,4.6,-2);H.y8.userData.set(t>T('h4')?1:0);
   tset(H.t8,t,{look:-.2})}});
 // ===== 9 夜の玄関（靴のそろえ方）=====
 scenes.push({from:S('k1'),to:S('m1'),origin:[OX(9),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){genkan(g,{wall:0xeae0c8,tat:0x7a7468});
   H.host=person({hat:'none',hairStyle:'bun',hair:0x3a2a1a,shirt:0x7a5a8a,pants:0x3a3a4a,shoe:0xf0ece0,skin:0xf2c49a});H.host.g.position.set(-1,.9,-3);H.host.g.rotation.y=face(0,1);g.add(H.host.g);
   H.ks=shoes(0xb3231c,1);g.add(H.ks);H.ks2=slippers(0x2a5ab0,1);g.add(H.ks2);
   H.stp=live(5,1.4,(x,w,h,k)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');const S3=['1. step out, facing in','2. kneel, toes to the door','3. to the side, not the middle','4. slippers face the house'];T2(x,S3[k]||'',w/2,h/2,.34,{c:'#1e3f7a'})},{bright:.9});g.add(H.stp);
   H.sox=sign(2.6,2.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'summer visit?',w/2,.55,.28,{c:'#1e3f7a'});T2(x,'bring socks',w/2,1.2,.36,{c:'#b3231c',w:900});T2(x,'靴下',w/2,1.85,.4,{f:SERIF,c:'#2a1a12'})});g.add(H.sox);
   H.t9=putT(g,9)},
  update(t){const turn=ss(T('k3',1.5),T('k3',3.5),t),side=ss(T('k5',.3),T('k5',2),t);H.ks.position.set(mix(.6,mix(.6,3.2,side),1),0,mix(.9,1.0,turn));H.ks.rotation.y=mix(-PI/2,PI/2,turn);
   H.ks2.position.set(mix(-.8,-.8,1),.92,-.6);const sl=ss(T('k5',4.5),T('k5',6.5),t);H.ks2.rotation.y=mix(PI/2,-PI/2,sl);
   H.host.set(t,{lean:win(t,T('k1',.5),E('k1'),.4)*.35,nod:Math.sin(t*1.5)*.05});
   const k=t<T('k3')?0:t<T('k5')?1:t<T('k5',4)?2:3;H.stp.userData.set(k);pop(H.stp,win(t,T('k2',.2),E('k5',.3),.3));H.stp.position.set(-1,4.3,-2);
   const sv=win(t,T('k6',.2),E('k6',.5),.4);pop(H.sox,sv);H.sox.position.set(-1,3.8,-1);
   const kneel=win(t,T('k3',.2),E('k4',.2),.4);tset(H.t9,t,{look:-.2,lean:kneel*.5})}});
 // ===== 10 答えのスタジオ（ウチとソト）=====
 scenes.push({from:S('m1'),to:S('z1'),origin:[OX(10),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){studio(g,0x3a2a4a,0x1a1428);
   const IC=[['雨','humid & rainy'],['高床','raised floor'],['泥','muddy roads'],['畳','sit · eat · sleep']];H.ic=IC.map(([a,b])=>{const q=sign(2,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,a,w/2,.9,a.length>1?.62:.8,{f:SERIF,c:'#b3231c',w:900});T2(x,b,w/2,1.75,.2,{c:'#2a1a12'})});g.add(q);return q});
   H.ut=new THREE.Group();H.ut.add(M([D(K.box(4,.1,3),0x8a7a60,[0,.1,0,0],{p:[-2,.05,0]}),D(K.box(4,.7,3),0xc89a60,[0,.3,0,0],{p:[2,.35,0]})],{pat:K.PAT.wood}));H.ut.add(shoes(0x3a2a22,.8).translateX(-2));H.ut.add(slippers(0x2a5ab0,.8).translateX(2).translateY(.7));g.add(H.ut);
   H.uso=sign(6.4,2,(x,w,h)=>{paper(x,w,h,'#fff8e0','#b3231c');T2(x,'外 soto',1.6,.75,.6,{f:SERIF,c:'#5a4a3a',w:900});T2(x,'outside · dirt',1.6,1.45,.26,{c:'#555'});T2(x,'|',w/2,h/2,.9,{c:'#b3231c'});T2(x,'内 uchi',4.8,.75,.6,{f:SERIF,c:'#b3231c',w:900});T2(x,'inside · clean · yours',4.8,1.45,.26,{c:'#555'})});g.add(H.uso);
   H.to=K.torii(4.2);g.add(H.to);
   H.td=sign(4.6,2,(x,w,h)=>{paper(x,w,h,'#fff8e0','#1e3f7a');T2(x,'ただいま tadaima',w/2,.7,.4,{f:SERIF,c:'#b3231c',w:900});T2(x,'おかえり okaeri',w/2,1.4,.36,{f:SERIF,c:'#1e3f7a',w:900})});g.add(H.td);
   H.t10=putT(g,10)},
  update(t){H.ic.forEach((q,i)=>{const v=ss(T('m2',i*1.4),T('m2',i*1.4+.6),t)*(1-ss(T('m3',-.3),T('m3',.4),t));pop(q,v,1.15);const u=i/3;q.position.set(-4.6+u*9.2,(i%2?3.0:5.2)+Math.sin(t*1.3+i)*.06,-2.4-Math.sin(u*PI)*1);q.rotation.y=(.5-u)*.5});
   const uv=win(t,T('m3',.3),E('m5',.5),.4);pop(H.ut,uv);H.ut.position.set(-1,.2,-3);pop(H.uso,win(t,T('m4',1),E('m5',.5),.4));H.uso.position.set(-1,4.6,-3);
   const tv=win(t,T('m6',-.2),E('m7',.6),.4);pop(H.to,tv);H.to.position.set(-1,0,-3);H.to.rotation.y=PI/2;
   const dv=win(t,T('m9',-.2),S('z1'),.4);pop(H.td,dv);H.td.position.set(-1,4.4,-2.6);
   tset(H.t10,t,{look:-.2,happy:win(t,T('m8'),END,.4)*.5})}});
 // ===== 11 夕方の家（ただいま）=====
 scenes.push({from:S('z1'),to:END,origin:[OX(11),0,0],sky:'sunset',shadow:{c:[0,1,-1],r:16},build(g){g.add(K.ground(180,0x86a860,0x5f8a48,'grass',.6));g.add(M([D(K.box(4,.06,16),0xb9b2a4,[0,.05,0,0],{p:[0,.03,2]})],{pat:K.PAT.stone}));
   {const q=K.house(10,6,4.2,{wall:0xeae0c8,roof:0x3a4048});q.position.set(0,0,-6);g.add(q)}
   H.dr11=M([D(K.box(3.2,3.4,.2),0x6a4a2e,[0,.2,0,0],{p:[0,1.7,-2.9]}),D(K.box(2.8,3,.1),0xffe8b0,[1.2,0,0,0],{p:[0,1.6,-2.8]})],{pat:K.PAT.wood});g.add(H.dr11);
   for(let i=0;i<4;i++){const p=K.pine(4+hash(i)*2,i+3);p.position.set([-11,-8,8,11][i],0,-4-hash(i+6)*5);g.add(p)}
   g.add(M([D(K.box(.2,2.4,.2),0x5a3a22,[0,.2,0,0],{p:[3,1.2,-2.2]}),D(K.ball(.5,14,10),0xffa040,[1.4,.3,0,0],{p:[3,2.7,-2.2],s:[1,1.3,1]})]));
   H.t11=putT(g,11)},
  update(t){c.G.uP1.value.set(OX(11)+3,2.7,-2.2);c.G.uC1.value.set(1.4,.9,.4);const w=ss(T('z4',.5),T('z4',4),t);H.t11.g.position.set(mix(TP[11][0],0,w),0,mix(TP[11][1],-2.2,w));H.t11.g.rotation.y=w>0?face(0,-1):TY[11];
   tset(H.t11,t,{walk:w>0&&w<1?1.4:0,arm:[{up:Math.max(react(t)*2.3,win(t,T('z3'),E('z3',.4),.3)*2.6),out:.3},{up:react(t)*1.4,out:.3,bend:.4}],look:-.1,happy:.4})}});
 // ---- カメラ ----
 const cam=[],cuts=[];const k=(t,a,b,d,x,y,z,f=40)=>cam.push([t,a,b,d,x,y,z,f]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};const X=OX;
 const tc=(id,i,y0=2.05)=>{const y=yawT(i),yy=y0+(TYY[i]||0);kc(T(id,-.15),y,6,6,X(i)+TP[i][0],yy,TP[i][1],40);k(E(id,.08),y+7,6,5.5,X(i)+TP[i][0],yy,TP[i][1],40)};
 // 0
 k(0,100,10,30,X(0),3,-3,48);k(T('o1',4),90,6,16,X(0),3,-2,44);tc('o2',0);kc(T('o3',-.15),80,8,18,X(0),3.4,-1.6,46);k(T('o4'),92,6,14,X(0),3.8,-1.6,44);k(T('o4',5),100,6,12,X(0)+1,3.6,-1.6,44);tc('o5',0);kc(T('o6',-.15),70,14,14,X(0)+1,1.4,-1.2,46);k(T('o7'),95,10,26,X(0),3,-3,48);k(T('o8'),110,12,30,X(0)-2,3.4,-4,50);tc('o9',0);
 // 1
 kc(S('a1'),92,12,18,X(1),2.4,-1,48);k(T('a2'),75,22,11,X(1)-2,1,1.4,44);k(T('a3'),95,14,10,X(1),1.4,.2,44);k(T('a4'),90,8,12,X(1)+1,2.6,0,44);tc('a5',1);kc(T('a6',-.15),92,8,12,X(1)-2,3.6,-2.8,44);k(T('a7'),100,10,16,X(1),2.6,-1,46);k(E('a7'),96,8,18,X(1),2.6,-1,48);
 // 2
 kc(S('b1'),95,10,36,X(2),4,-6,52);k(T('b2'),88,8,16,X(2),4,-3,46);k(T('b3'),75,4,14,X(2)-8,1.6,-5,44);k(T('b4'),100,20,14,X(2)-2,.6,1.6,46);tc('b5',2);kc(T('b6',-.15),85,10,16,X(2)-1,2,-1,46);k(T('b8'),95,8,12,X(2)-1.2,2.6,0,44);k(T('b7'),110,12,26,X(2),4,-5,50);
 // 3
 kc(S('c1'),92,14,20,X(3),2,-2,48);k(T('c2'),85,12,10,X(3)-1,1.4,-.5,44);k(T('c3'),95,6,10,X(3)-1,2.6,-1,42);tc('c4',3);kc(T('c5',-.15),92,16,18,X(3),1.8,-3.5,46);k(T('c6'),88,6,12,X(3)-1,4.2,-3,44);k(T('c7'),100,24,20,X(3),1.5,-3,48);k(T('c8'),80,20,22,X(3),1.5,-3,50);
 // 4
 kc(S('d1'),95,14,18,X(4),2.4,-1.5,48);k(T('d2'),80,12,10,X(4)-1,2,-1.5,44);k(T('d3'),100,18,12,X(4)+2.4,1.6,-2,46);k(T('d4'),90,8,9,X(4)+3,2.4,-1.6,44);tc('d5',4);kc(T('d6',-.15),92,8,14,X(4)-1.6,3,-2.4,46);k(T('d7'),80,6,10,X(4)-1,2.8,-2,44);k(T('d8'),100,10,18,X(4),2.6,-2,48);
 // 5
 kc(S('e1'),95,8,40,X(5)-2,6,-14,52);k(T('e2'),90,6,14,X(5)-1,2.6,0,46);k(T('e3'),80,6,12,X(5)-3,2.4,.4,44);tc('e4',5);kc(T('e5',-.15),92,6,12,X(5)-2.6,3.4,-.6,44);k(T('e8'),96,6,11,X(5)-1,3.8,-1.2,44);k(T('e6'),88,8,12,X(5)-1,4,-1.2,44);k(T('e7'),110,10,30,X(5)-2,5,-10,50);
 // 6
 kc(S('f1'),92,10,20,X(6)-2,3.4,-2,48);k(T('f2'),80,6,12,X(6)-3,2.4,-3,44);k(T('f3'),95,8,9,X(6)-1,2.4,-3,42);tc('f4',6);kc(T('f5',-.15),92,14,8,X(6)-1,2.2,-3,42);k(T('f6'),75,10,9,X(6)-1,2.2,-3,42);k(T('f7'),100,8,16,X(6)-1,3.4,-2,46);k(T('f8'),92,6,9,X(6)-1,3.2,-3,42);
 // 7
 kc(S('g1'),95,8,28,X(7),4,-3,50);k(T('g2'),70,8,14,X(7)-7,2.6,-1,46);tc('g3',7);kc(T('g4',-.15),92,6,14,X(7),3.6,-2,46);k(T('g7'),88,4,11,X(7)+1,4.4,-2,44);k(T('g5'),100,10,20,X(7),3,-4,48);k(T('g6'),92,6,12,X(7),4.4,-2,44);
 // 8
 kc(S('h1'),92,8,22,X(8)-2,2.6,-3,48);k(T('h1',6),80,6,12,X(8)-4,2,-3,44);k(T('h2'),95,6,11,X(8)-1,3.4,-2,44);k(T('h3'),88,6,10,X(8)-2.6,3.2,-1.6,44);k(T('h4'),98,6,12,X(8)-3,3.6,-2,44);tc('h5',8);kc(T('h6',-.15),95,10,24,X(8)-2,2.6,-4,50);
 // 9
 kc(S('k1'),92,12,16,X(9),2.4,-1.5,48);k(T('k2'),80,14,10,X(9)+.5,1.2,.6,44);k(T('k3'),95,30,8,X(9)+.8,.6,.9,42);tc('k4',9);kc(T('k5',-.15),90,26,11,X(9)+1,.8,.2,44);k(T('k5',4),100,22,9,X(9)-.4,1.2,-.4,44);k(T('k6'),92,8,12,X(9),3,-1,46);
 // 10
 kc(S('m1'),90,10,20,X(10),3.4,-1,48);k(T('m2'),92,4,15,X(10),3.6,-2,48);k(T('m3'),86,6,14,X(10),3,-2,48);k(T('m4'),92,8,11,X(10)-1,2.6,-3,44);k(T('m6'),85,4,13,X(10)-1,3.2,-3,46);k(T('m7'),98,6,12,X(10)-1,3.2,-3,46);tc('m8',10);kc(T('m9',-.15),92,6,10,X(10)-1,4,-2.6,44);
 // 11
 kc(S('z1'),95,8,22,X(11),3,-2,48);k(T('z1',3),80,6,12,X(11)+1,2.2,-1,44);k(T('z2'),100,10,20,X(11),3,-3,48);tc('z3',11);kc(T('z4',-.15),95,8,12,X(11)+1.6,2.2,0,44);k(END,92,14,26,X(11),4,-3,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('a1',2),E('a1'),'genkan','玄関 · the entrance',()=>W2(1,0,6.4,-1),90,1],[T('b1',2),E('b1'),'long ago','a village on a rainy day',()=>W2(2,-12,6,-8),90,1],[T('c1',1.5),E('c1'),'tatami','畳 · woven rush grass',()=>W2(3,0,1,-2.5),90,1],[T('c7',1),E('c7'),'shoin-zukuri','書院造',()=>W2(3,-4,3,-4),90,-1],[T('d3',.5),E('d3'),'futon','布団',()=>W2(4,3.2,1.6,-2),90,1],[T('e1',2),E('e1'),'Nagasaki, 1853','長崎',()=>W2(5,-4,12,-26),90,1],[T('f2',.5),E('f2'),'Tokuno Risaburo','徳野利三郎 · tailor',()=>W2(6,-1,3.2,-5),90,1],[T('g4',.3),E('g4'),'Matsuzakaya, Ginza','松坂屋 銀座店',()=>W2(7,0,7,-8),90,1],[T('h1',1),E('h1'),'shoe boxes','下駄箱 getabako',()=>W2(8,-2.4,4.8,-4.5),90,1],[T('k3',.5),E('k3'),'toes to the door','靴をそろえる',()=>W2(9,.6,.5,1),90,1],[T('m6',.5),E('m6'),'torii','鳥居 · shrine gate',()=>W2(10,-1,4.6,-3),90,-1]];
 const titles=[[T('o7',.2),E('o8',-3),'Shoes Off in Japan','why? a journey through the genkan',250]];
 const TAG=[['a1','Clue 1','The step at the door'],['b1','Clue 2','Rain, wood and mud'],['c1','Clue 3','The story of tatami'],['d1','Clue 4','Life on the floor'],['e1','Clue 5','Nagasaki, 1853'],['f1','Clue 6','The first slipper'],['g1','Clue 7','Shoes in the store'],['h1','Clue 8','Indoor shoes at school'],['k1','Clue 9','How to take them off'],['m1','The answer','Inside and outside'],['z1','','']];
 function hud(x,t){for(let i=0;i<TAG.length-1;i++){const a=T(TAG[i][0],-.1),b=T(TAG[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,TAG[i][1],64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,TAG[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  {const a=win(t,T('b2',.2),E('b3',.4),.3);if(panel(x,1340,200,500,230,a)){x.globalAlpha=a;ht(x,'air flows under the floor',1590,265,32,{c:'#1e3f7a'});ht(x,'→ dry wood, cool house',1590,340,34,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('b4',.2),E('b6',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'no paved roads',1610,265,38,{c:'#1e3f7a'});ht(x,'rain → mud',1610,345,44,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('d6',.2),E('d6',.4),.3);if(panel(x,1300,200,540,240,a)){x.globalAlpha=a;ht(x,'Shoichi Inoue',1570,260,36,{c:'#1e3f7a'});ht(x,'historian · Kyoto',1570,320,28);ht(x,'"Why Do the Japanese',1570,375,26,{c:'#555'});ht(x,'Take Off Their Shoes?"',1570,410,26,{c:'#555'});x.globalAlpha=1}}
  {const a=win(t,T('e3',.2),E('e3',.4),.3);if(panel(x,1340,200,500,230,a)){x.globalAlpha=a;ht(x,'shoes off in public',1590,270,34,{c:'#1e3f7a'});ht(x,'= "unseemly"',1590,345,44,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('e7',.2),E('e7',.4),.3);if(panel(x,1300,200,540,250,a)){x.globalAlpha=a;ht(x,'Emperor Meiji',1570,265,36,{c:'#1e3f7a'});ht(x,'visiting Iwakura Tomomi',1570,325,30);ht(x,'in shoes, on tatami',1570,395,34,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('f6',.2),E('f6',.4),.3);if(panel(x,1380,200,460,230,a)){x.globalAlpha=a;ht(x,'foreigners: over shoes',1610,265,30,{c:'#1e3f7a'});ht(x,'Japanese: bare feet',1610,345,36,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('g5',.2),E('g5',.4),.3);if(panel(x,1340,200,500,230,a)){x.globalAlpha=a;ht(x,'"The dust will',1590,265,36,{c:'#1e3f7a'});ht(x,'dirty the goods!"',1590,335,36,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('h6',.2),E('h6',.4),.3);if(panel(x,1380,200,460,220,a)){x.globalAlpha=a;ht(x,'some schools:',1610,265,30,{c:'#555'});ht(x,'sneakers inside',1610,340,40,{c:'#1e3f7a'});x.globalAlpha=1}}
  {const a=win(t,T('m4',.2),E('m4',.4),.3);if(panel(x,1340,560,500,200,a)){x.globalAlpha=a;ht(x,'Chie Nakane',1590,625,38,{c:'#1e3f7a'});ht(x,'social anthropologist',1590,695,30);x.globalAlpha=1}}
  if(t>T('m7',.3)&&t<S('z1')){const a=win(t,T('m7',.3),S('z1'),.4);x.save();x.globalAlpha=a;tx(x,'Shoes off = "I\'m home"',960,1000-130,52,{al:'center',w:900,c:'#ffdc6b',st:10});x.restore()}
  if(t>T('z4',-.2)){const a=ss(T('z4',-.2),T('z4',.8),t);tx(x,'See you next time!',960,330,84,{al:'center',w:700,f:SERIF,st:14,c:'#fff',a})}
  if(t>S('a1')&&t<S('m1'))tx(x,'*Illustration',1856,1060,22,{al:'right',a:.8})}
 function hudV(x,t){}
 function thumb(x){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,1920,1080);tx(x,'WHY SHOES',960,250,180,{al:'center',w:900,st:24,c:'#fff'});tx(x,'OFF IN JAPAN?',960,440,160,{al:'center',w:900,st:26,c:'#ffdc6b'});tx(x,'It started with rain, mud and tatami',960,1000,60,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
