// 2027-01-08 Taro Explains Japan「Why is Japan so clean with almost no trash cans?」 朝の街（問い）→ 駅（1995・封印されたごみ箱）→ 通勤の道（持ち帰る・コンビニ・自販機の回収箱）→ 家（分別）→ PETボトル → 上勝町（45分別）→ 江戸の町（灰買い・紙くず買い）→ 江戸の直し屋 → 学校の掃除 → 永平寺（雑巾がけ）→ カタールのスタジアム → 答えのスタジオ → 夕方の街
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
function crowd(n,area,seed=1,cols,hats){const L=[];const C=cols||[0x2a2a34,0x4a3a2e,0x6a2a2a,0x2a3a5a,0x3a4a3a,0x8a7a6a,0x1a1a1a,0x5a4a6a,0xb04a3a,0x3a6a9a];for(let i=0;i<n;i++){const x=area[0]+hash(i*3+seed)*(area[1]-area[0]),z=area[2]+hash(i*7+seed)*(area[3]-area[2]),h=.9+hash(i+seed*9)*.25,c=C[(i+seed)%C.length];L.push(D(K.cyl(.26*h,.36*h,1.5*h,10),c,[0,.2,0,0],{p:[x,.75*h,z]}),D(K.ball(.24*h,12,8),0xf2c49a,[0,.2,0,0],{p:[x,1.75*h,z]}),D(K.xf(new THREE.SphereGeometry(.25*h,12,6,0,PI*2,0,PI*.5)),hats?hats[i%hats.length]:0x1a1210,[0,.3,0,0],{p:[x,1.8*h,z]}))}return M(L)}
const sign=(w,h,draw)=>K.board(w,h,draw,{bright:.9});
// ---- 小物 ----
// ペットボトル（高さ約1）
function bottleL(c=0x9ad8f0,s=1,lab=0x2a8a4a){return[D(K.cyl(.2*s,.2*s,.7*s,16),c,[.4,.9,0,0],{p:[0,.38*s,0]}),D(K.xf(K.ball(.2*s,16,10),{s:[1,.8,1]}),c,[.4,.9,0,0],{p:[0,.74*s,0]}),D(K.cyl(.08*s,.1*s,.16*s,12),c,[.4,.9,0,0],{p:[0,.88*s,0]}),D(K.cyl(.09*s,.09*s,.08*s,12),0xf4f4f4,[0,.4,0,0],{p:[0,.98*s,0]}),D(K.cyl(.205*s,.205*s,.22*s,16),lab,[0,.4,0,0],{p:[0,.42*s,0]})]}
const bottle=(c,s,l)=>M(bottleL(c,s,l));
function canL(c=0xd83a2a,s=1){return[D(K.cyl(.16*s,.16*s,.5*s,16),c,[.1,.9,0,0],{p:[0,.25*s,0]}),D(K.cyl(.14*s,.16*s,.04*s,16),0xc8c8c8,[.1,.9,0,0],{p:[0,.52*s,0]})]}
// ごみ箱
function binL(c=0x3a7a4a,h=1.6){return[D(K.cyl(.55,.48,h,20),c,[0,.5,0,0],{p:[0,h/2,0]}),D(K.cyl(.6,.6,.14,20),0x2a2a2a,[0,.4,0,0],{p:[0,h+.07,0]}),D(K.box(.5,.06,.2),0x111111,[0,.2,0,0],{p:[0,h+.15,0]})]}
const bin=(c,h)=>M(binL(c,h));
// ごみ袋
const bagL=(c=0x8ac8f0,s=1)=>[D(K.xf(K.ball(.5*s,16,12),{s:[1,1.15,1]}),c,[.2,.5,0,0],{p:[0,.55*s,0]}),D(K.cyl(.08*s,.14*s,.2*s,10),c,[.2,.5,0,0],{p:[0,1.15*s,0]})];
// 自販機（前は +z）
function vend(){const g=new THREE.Group();g.add(M([D(K.box(2.2,4,1.6),0xe8e8ec,[0,.6,0,0],{p:[0,2,0]}),D(K.box(1.9,2,.05),0xcfe8f8,[.4,.9,0,0],{p:[0,2.8,.81]}),D(K.box(1.2,.5,.08),0x2a2a2a,[0,.4,0,0],{p:[0,.6,.82]}),D(K.box(.3,.5,.06),0x3a3a3a,[.2,.6,0,0],{p:[.7,1.6,.82]})]));
 const L=[];for(let r=0;r<3;r++)for(let i=0;i<6;i++){const c=[0xd83a2a,0x2a8a4a,0x2a5ab0,0xf0b030,0x8a4a2a,0xf4f4f4][(i+r)%6];L.push(...(i%2?canL(c,.9):bottleL(0xa8d8f0,.55,c)).map(q=>K.xf(q,{p:[-.78+i*.31,2.05+r*.62,.6]})))}g.add(M(L));return g}
function recBox(){return M([D(K.box(1,1.5,.9),0x2a5ab0,[0,.5,0,0],{p:[0,.75,0]}),D(K.cyl(.2,.2,.05,16),0x111111,[0,.3,0,0],{p:[0,1.3,.46],r:[PI/2,0,0]}),D(K.cyl(.2,.2,.05,16),0x111111,[0,.3,0,0],{p:[0,1.0,.46],r:[PI/2,0,0]})])}
// 街のビル
function bldg(w,h,d,c,seed=1){const L=[D(K.box(w,h,d),c,[0,.2,0,0],{p:[0,h/2,0]})];for(let y=1.6;y<h-.6;y+=1.5)for(let x=-w/2+.8;x<w/2-.4;x+=1.3)L.push(D(K.box(.8,.9,.05),hash(x*7+y*3+seed)>.35?0x9ac0d8:0xffe8a8,[.3,.8,0,0],{p:[x,y,d/2+.02]}));return M(L,{pat:K.PAT.plaster})}
// コンビニ（ロゴなしの色帯）
function konbini(){const g=new THREE.Group();g.add(M([D(K.box(9,4,6),0xf4f4f0,[0,.2,0,0],{p:[0,2,0]}),D(K.box(9.1,.5,6.1),0x2a9a5a,[0,.3,0,0],{p:[0,3.5,0]}),D(K.box(9.1,.25,6.1),0xf0a020,[0,.3,0,0],{p:[0,3.1,0]}),D(K.box(6,2.4,.06),0xcfe8f8,[.5,.9,0,0],{p:[0,1.4,3.02]})]));[0x3a7a4a,0x2a5ab0,0xd8a030].forEach((c,i)=>{const b=bin(c,1.3);b.position.set(-3.6+i*1.2,0,3.8);g.add(b)});return g}
// 電車（+x 向き）
function train(n=3){const L=[];for(let i=0;i<n;i++){const x=i*10.4;L.push(D(K.rbox(10,3.6,3.2,.4),0xe8ecf0,[0,.6,0,0],{p:[x,2.3,0]}),D(K.box(10.02,.35,3.22),0x2a9a5a,[0,.4,0,0],{p:[x,1.5,0]}));for(let j=0;j<4;j++)L.push(D(K.box(1.6,1.2,.05),0x2a3a4a,[.3,.9,0,0],{p:[x-3.6+j*2.4,2.9,1.62]}))}return M(L)}
// 人の群れに青い袋
function blueBags(n,area,seed){const L=[];for(let i=0;i<n;i++)L.push(...bagL(0x8ac8f0,.9).map(q=>K.xf(q,{p:[area[0]+hash(i*5+seed)*(area[1]-area[0]),0,area[2]+hash(i*11+seed)*(area[3]-area[2])]})));return M(L)}
// ほうき
function broomL(){return[D(K.cyl(.05,.05,2.2,8),0xc8a070,[0,.3,0,0],{p:[0,1.1,0]}),D(K.cyl(.32,.08,.6,12),0xd8c060,[0,.2,0,0],{p:[0,.1,0]})]}
// 机
function desk(){return M([D(K.box(1.6,.1,1.1),0xc89a60,[0,.3,0,0],{p:[0,1.5,0]}),...[[.7,.45],[.7,-.45],[-.7,.45],[-.7,-.45]].map(([a,b])=>D(K.box(.08,1.5,.08),0x7a7a80,[0,.6,0,0],{p:[a,.75,b]}))],{pat:K.PAT.wood})}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const taro=(o={})=>person({shirt:0x2f79c9,...o});
 const TID=['o2','o5','o9','a4','b3','b7','c4','d3','e5','f2','f6','f9','g5','h4','k4','m4','p6','p8','z2','z4'];
 const react=t=>{let s=0;for(const id of TID)s=Math.max(s,win(t,T(id,-.1),E(id,.3),.15,.3));return s};
 const tset=(p,t,o={})=>{const r=react(t);p.set(t,{talk:talk('T'),sup:r*.7,arm:[{up:r*2.3,out:.3},{up:r*1.4,out:.3,bend:.4}],hop:r*.18*Math.abs(Math.sin(t*7)),...o})};
 const TP=[[3.2,3.2],[3.4,2.8],[3.6,2.8],[3.4,2.4],[3.6,2.4],[3.2,2.8],[3.6,2.6],[3.4,2.4],[3.6,2.6],[3.4,2.6],[3.6,2.8],[4,1.6],[3.2,3.2]];
 const TY=TP.map(()=>face(-.55,1));
 const putT=(g,i,o)=>{const t=taro(o);t.g.position.set(TP[i][0],0,TP[i][1]);t.g.rotation.y=TY[i];g.add(t.g);return t};
 const yawT=i=>-TY[i]*180/PI;
 const studio=(g,c1,c2)=>g.add(M([D(K.cyl(7,7.2,.3,64),c1,[0,.6,0,0],{p:[0,-.15,0]}),D(K.cyl(7.6,7.8,.2,64),c2,[0,.3,0,0],{p:[0,-.25,0]})]));
 const pop=(o,v,s=1)=>{o.visible=v>.01;o.scale.setScalar(Math.max(v,.001)*s)};
 const street=(g,seed,col)=>{g.add(K.ground(180,0x8a8a86,0x6a6a68,'stone',.2));g.add(M([D(K.box(60,.05,7),0x4a4a4e,[0,.1,0,0],{p:[0,.03,-3]}),...Array.from({length:12},(_,i)=>D(K.box(2,.06,.25),0xf4f4f0,[0,.2,0,0],{p:[-27+i*5,.06,-3]})),D(K.box(60,.2,4),0xb8b0a4,[0,.1,0,0],{p:[0,.1,2.5]})],{pat:K.PAT.stone}));
  for(let i=0;i<7;i++){const h=8+hash(i+seed)*10,b=bldg(6.5,h,5,col[i%col.length],i+seed);b.position.set(-21+i*7,0,-11-hash(i*3+seed)*3);g.add(b)}};
 // ===== 0 朝の街（問い）=====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'morning',shadow:{c:[0,1,-1],r:16},build(g){street(g,1,[0xd8d0c4,0xc8ccd4,0xe8dcc8,0xb8c0c8]);
   H.crowd0=crowd(10,[-14,10,-5,-1],3);g.add(H.crowd0);
   H.b0=bottle();H.b0.position.set(.6,1.25,-.3);H.b0.scale.setScalar(.7);H.q0=sign(1.2,1.2,(x,w,h)=>{T2(x,'?',w/2,h/2,1,{c:'#b3231c',w:900,st:.08})});H.q0.material.transparent=true;g.add(H.q0);
   H.rt0=[['駅','station'],['江戸','old city'],['学校','school'],['寺','temple'],['球技場','stadium']].map(([a,b],i)=>{const q=sign(2,2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,a,w/2,.85,a.length>1?.55:.75,{f:SERIF,c:'#b3231c',w:900});T2(x,b,w/2,1.6,.26,{c:'#2a1a12'})});g.add(q);return q});
   H.t0=putT(g,0);H.t0.g.add(H.b0)},
  update(t){H.crowd0.position.x=((t*.8)%12)-6;
   const qv=win(t,T('o2',.2),E('o2',.5),.3)+win(t,T('o7'),E('o7',.3),.3);pop(H.q0,Math.min(qv,1));H.q0.position.set(TP[0][0]+.3,3.6+Math.sin(t*3)*.08,TP[0][1]);
   H.rt0.forEach((q,i)=>{const v=ss(T('o8',.8+i*.9),T('o8',1.4+i*.9),t)*(1-ss(E('o9',-.2),E('o9',.4),t));pop(q,v);q.position.set(-4.4+i*2.3,3.9+Math.sin(t*1.2+i)*.08,-.6);q.rotation.y=(2-i)*.06});
   tset(H.t0,t,{look:-.2,arm:[{up:.9+react(t)*1.4,out:.2,bend:.8},{up:react(t)*1.4,out:.3,bend:.4}]})}});
 // ===== 1 駅（1995）=====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'day',shadow:{c:[0,1,-1],r:14},build(g){g.add(K.ground(180,0x7a7a76,0x5a5a58,'stone',.1));
   g.add(M([D(K.box(50,1.2,9),0xb8b4ac,[0,.2,0,0],{p:[0,-.6,0]}),D(K.box(50,.04,.5),0xf0c820,[0,.3,0,0],{p:[0,.02,-3.6]}),D(K.box(50,.6,6),0x5a5048,[0,.1,0,0],{p:[0,-1.6,-7.5]}),...[-1,1].map(s=>D(K.box(50,.2,.2),0x9a9aa0,[0,.9,0,0],{p:[0,-1.2,-7.5+s*.9]})),...Array.from({length:6},(_,i)=>D(K.box(.5,7,.5),0x8a8a90,[0,.4,0,0],{p:[-20+i*8,3.5,1.5]})),D(K.box(50,.4,10),0x6a6a70,[0,.4,0,0],{p:[0,7.2,-1]})],{pat:K.PAT.stone}));
   H.tr1=train(4);H.tr1.position.set(0,-1.3,-7.5);g.add(H.tr1);
   H.crowd1=crowd(14,[-16,12,-2.6,2.4],7);g.add(H.crowd1);
   H.bin1=bin(0x3a7a4a,1.6);g.add(H.bin1);H.y1=live(3.2,1.2,(x,w,h,k)=>{x.fillStyle='#2a1a12';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,k?'2015 · Tokyo Marathon':'1995',w/2,h/2,k?.32:.62,{c:'#ffdc6b',w:900})},{bright:1.1});g.add(H.y1);
   H.seal=M([D(K.box(1.5,.18,.02),0xf0c820,[0,.6,0,0],{p:[0,1.2,.6],r:[0,0,.5]}),D(K.box(1.5,.18,.02),0xf0c820,[0,.6,0,0],{p:[0,1.2,.6],r:[0,0,-.5]})]);g.add(H.seal);
   H.pol=person({hat:'cap',cap:0x1e2a44,band:0x1e2a44,shirt:0x2a3a5a,pants:0x1e2a44,shoe:0x111111});g.add(H.pol.g);
   H.mq1=sign(3.6,1.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'no trash,',w/2,.5,.34,{c:'#1e3f7a'});T2(x,'no trash cans?!',w/2,1,.36,{c:'#b3231c',w:900})});g.add(H.mq1);
   H.t1=putT(g,1)},
  update(t){H.tr1.position.x=-40+ss(T('a1',-.5),T('a1',5),t)*40;H.crowd1.position.x=Math.sin(t*.3)*1.2;
   const gone=ss(T('a2',6),T('a2',8.5),t)*(1-ss(T('a3',.2),T('a3',1.2),t));H.bin1.visible=gone<.98;H.bin1.scale.set(1,Math.max(.01,1-gone),1);H.bin1.position.set(-1.6,0,-1);
   const yv=win(t,T('a2',.2),E('a3',.3),.3);pop(H.y1,yv);H.y1.userData.set(t>T('a3')?1:0);H.y1.position.set(-1.6,4.4,-1.2);
   const sv=win(t,T('a3',3),E('a4',.3),.3);pop(H.seal,sv);H.seal.position.set(-1.6,0,-1);H.pol.g.visible=sv>.3;H.pol.g.position.set(-3.4,0,-.6);H.pol.g.rotation.y=face(1,.3);H.pol.set(t,{arm:[{up:sv*1.4,out:.3,bend:.5},null]});
   const mv=win(t,T('a5',3),E('a6',.3),.3);pop(H.mq1,mv);H.mq1.position.set(-1,4,-1);tset(H.t1,t,{look:-.2})}});
 // ===== 2 通勤の道（持ち帰る・コンビニ・自販機）=====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:'morning',shadow:{c:[0,1,-1],r:16},build(g){street(g,5,[0xe0d4c0,0xc0c8d0,0xd8c8b8]);
   H.man=person({hat:'none',hair:0x1a1210,shirt:0x2a2a34,pants:0x2a2a34,shoe:0x111111,skin:0xf2c49a});g.add(H.man.g);
   H.oni=M([D(K.xf(new THREE.CylinderGeometry(.22,.22,.12,3),{r:[PI/2,0,0]}),0xf8f8f2,[0,.2,0,0]),D(K.box(.3,.2,.13),0x1a2a1a,[0,.2,0,0],{p:[0,-.12,0]})]);g.add(H.oni);
   H.bag2=M([D(K.rbox(1,.8,.3,.08),0x3a2a22,[0,.4,0,0])]);g.add(H.bag2);
   H.kb=konbini();H.kb.position.set(-11,0,-4);H.kb.rotation.y=.3;g.add(H.kb);
   H.vm=vend();H.vm.position.set(-2,0,-1.4);g.add(H.vm);H.rb=recBox();H.rb.position.set(-.3,0,-1.2);g.add(H.rb);
   H.bb=bottle();H.bb.scale.setScalar(.7);g.add(H.bb);
   H.rule=sign(4.6,1.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'your trash,',w/2,.55,.4,{c:'#1e3f7a',w:900});T2(x,'your job',w/2,1.1,.46,{c:'#b3231c',w:900})});g.add(H.rule);
   H.vl=sign(3.4,1.3,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#2a5ab0');T2(x,'bottles & cans',w/2,.5,.32,{c:'#2a5ab0',w:900});T2(x,'from this machine',w/2,.95,.26,{c:'#2a1a12'})});g.add(H.vl);
   H.t2=putT(g,2)},
  update(t){const wk=ss(T('b1',-.5),E('b2',-2),t);H.man.g.position.set(mix(-8,1,wk),0,1.2);H.man.g.rotation.y=face(1,0);
   const eat=win(t,T('b1',2),T('b1',4.5),.3),fold=ss(T('b1',4.5),T('b1',6),t),inb=ss(T('b1',6.5),T('b1',7.5),t);
   H.man.set(t,{walk:wk>0&&wk<1?1.2:0,arm:[{up:eat*2.2+fold*.8*(1-inb),out:.1,bend:1},null]});
   H.oni.visible=t<T('b1',7.6)&&t>T('b1',1);H.oni.position.set(H.man.g.position.x+.6,mix(1.4,2.3,eat),1.0+.2);H.oni.scale.set(1,mix(1,.25,fold),1);
   H.bag2.position.set(H.man.g.position.x,1.2,1.2-.5);
   const rv=win(t,T('b2',.3),E('b3',.4),.3);pop(H.rule,rv);H.rule.position.set(-1,4.2,-.4);
   const vv=win(t,T('b5',2),E('b6',.3),.3);pop(H.vl,vv);H.vl.position.set(-.8,5.3,-1.2);
   const fly=ss(T('b7',.2),T('b7',1.4),t);const p0=W2(2,TP[2][0]+.3,1.25,TP[2][1]-.2),p1=W2(2,-.3,1.5,-.7);
   H.bb.visible=fly<.99;H.bb.position.set(mix(p0.x,p1.x,fly)-OX(2),mix(p0.y,p1.y,fly)+Math.sin(fly*PI)*1.6,mix(p0.z,p1.z,fly));H.bb.rotation.z=fly*6;
   tset(H.t2,t,{look:-.2,arm:[{up:.9*(1-fly)+react(t)*1.4,out:.2,bend:.8},{up:react(t)*1.4,out:.3,bend:.4}]})}});
 // ===== 3 家（分別）=====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'room',shadow:{c:[0,1,-1],r:10},build(g){g.add(M([D(K.box(26,.2,20),0xb88858,[0,.2,0,0],{p:[0,-.1,-2]}),D(K.box(26,9,.3),0xeae4d8,[0,.1,0,0],{p:[0,4.5,-8]}),D(K.box(8,1.8,1.6),0xe8e4dc,[0,.3,0,0],{p:[7,.9,-7]}),D(K.box(8,.1,1.7),0x8a8a90,[0,.8,0,0],{p:[7,1.82,-7]})],{pat:K.PAT.wood}));
   const B=[[0xd8402a,'burnable','燃える'],[0xf0b030,'plastics','プラ'],[0x2a8ad8,'PET bottles','PET'],[0x7a7a80,'cans','缶'],[0x2a9a5a,'glass','びん']];
   H.bins=B.map(([c,s,j],i)=>{const q=new THREE.Group();q.add(bin(c,1.5));const l=sign(1.5,.9,(x,w,h)=>{paper(x,w,h,'#ffffff',('#'+c.toString(16).padStart(6,'0')));T2(x,j,w/2,.32,.3,{f:SERIF,c:'#2a1a12',w:900});T2(x,s,w/2,.68,.2,{c:'#2a1a12'})});l.position.set(0,2.5,0);q.add(l);q.position.set(-5+i*2.1,0,-3);g.add(q);return q});
   H.items=[M([D(K.xf(K.ball(.3,10,8),{s:[1,.7,1]}),0xc8a070,[0,.3,0,0])]),M([D(K.box(.6,.1,.4),0xf0f0f0,[.2,.5,0,0])]),bottle(0xa8d8f0,.6),M(canL(0xd83a2a,.8)),M([D(K.cyl(.16,.2,.7,14),0x3a8a4a,[.4,.9,0,0],{p:[0,.35,0]})])];H.items.forEach(q=>g.add(q));
   H.map3=sign(5,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,'each city,',w/2,.6,.4,{c:'#1e3f7a',w:900});T2(x,'its own rules',w/2,1.2,.44,{c:'#b3231c',w:900});T2(x,'move → learn them again',w/2,1.75,.26,{c:'#2a1a12'})});g.add(H.map3);
   H.lan=[0,1,2,3,4].map(i=>{const q=K.lantern();g.add(q);return q});
   H.t3=putT(g,3)},
  update(t){H.bins.forEach((q,i)=>{const v=ss(T('c2',1+i*1.1),T('c2',1.5+i*1.1),t);pop(q,Math.max(v,.001))});
   H.items.forEach((q,i)=>{const a=T('c2',1.4+i*1.1),f=ss(a,a+.8,t);q.visible=t>a-.5&&f<.99;const x0=-5+i*2.1;q.position.set(x0,mix(4.5,1.6,f),-3+mix(1.5,0,f));q.rotation.y=t})
   ;const mv=win(t,T('c3',.2),E('c3',.5),.4);pop(H.map3,mv);H.map3.position.set(0,5.4,-4);
   const lv=win(t,T('c5',.2),S('d1'),.4);H.lan.forEach((q,i)=>{pop(q,lv,.9);q.position.set(-5+i*2.4,6+Math.sin(t*2+i)*.1,-5)});
   tset(H.t3,t,{look:-.2})}});
 // ===== 4 PETボトル（スタジオ）=====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){studio(g,0x1e3a5a,0x102030);
   H.big=bottle(0xa8d8f0,4);H.big.position.set(-3.6,0,-1.5);g.add(H.big);
   const geo=K.merge(bottleL(0xa8d8f0,.5));H.grid=[];for(let i=0;i<100;i++){const q=K.mesh(geo,K.mat({}));q.position.set(-.8+(i%10)*.5,.02,-3.8+Math.floor(i/10)*.5);g.add(q);H.grid.push(q)}
   H.glow=M([D(K.box(5.2,.05,5.2),0x2a9a5a,[.6,.5,0,0],{p:[1.45,.01,-1.55]})]);g.add(H.glow);
   H.cnt=live(4.4,1.4,(x,w,h,k,v)=>{x.fillStyle='#102030';x.beginPath();x.roundRect(0,0,w,h,.16);x.fill();T2(x,v,w/2,.55,.56,{c:'#ffdc6b',w:900});T2(x,k,w/2,1.1,.26,{c:'#fff'})},{bright:1.1});g.add(H.cnt);
   H.t4=putT(g,4)},
  update(t){const a=T('d2',.5),col=ss(a,a+5,t),rec=ss(T('d2',6),T('d2',9),t);H.grid.forEach((q,i)=>{const on=i<Math.round(col*93);q.visible=t>T('d1',2);q.scale.setScalar(on?1.15:.85);q.position.y=on?.05+Math.sin(t*3+i)*.03:.02;q.rotation.y=on?t*2:0});
   pop(H.glow,win(t,T('d2',6),E('d4',.3),.4)*rec);
   const cv=win(t,T('d2',.3),E('d4',.3),.3);pop(H.cnt,cv);H.cnt.userData.set(t<T('d2',6)?'collected':'recycled',t<T('d2',6)?(col*93).toFixed(1)+'%':(93-rec*(93-85.8)).toFixed(1)+'%');H.cnt.position.set(1.4,3.6,-3);
   H.big.rotation.y=t*.4;tset(H.t4,t,{look:-.2})}});
 // ===== 5 上勝町 =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:['day','sunset',0],shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(180,0x6a9a50,0x4a7a38,'grass',1.2));
   for(let i=0;i<14;i++){const p=K.tree(4+hash(i)*3,0x2f6a30,0x5a9a40,i);p.position.set(-30+i*5,0,-16-hash(i+2)*14);g.add(p)}for(let i=0;i<3;i++){const m=K.mountain(70,12+i*3);m.position.set(-60+i*55,-2,-110-i*15);g.add(m)}
   for(let i=0;i<4;i++){const q=K.house(5,4,3,{wall:0xe0d4bc,roof:0x3a4048});q.position.set(8+i*6,0,-12-hash(i)*4);q.rotation.y=-.2;g.add(q)}
   g.add(M([D(K.box(14,.15,6),0x9a9a94,[0,.1,0,0],{p:[-1,.07,-3.5]}),...Array.from({length:5},(_,i)=>D(K.box(.3,4,.3),0x6a4a2e,[0,.2,0,0],{p:[-7.6+i*3.3,2,-.8]})),D(K.box(14.6,.3,6.4),0x3a4048,[0,.3,0,0],{p:[-1,4.1,-3.5]})],{pat:K.PAT.wood}));
   const L=[];const C=[0xd8402a,0xf0b030,0x2a8ad8,0x7a7a80,0x2a9a5a,0x8a4a2a,0xf4f4f4,0x6a2a6a,0xe87aa0];for(let i=0;i<45;i++)L.push(D(K.rbox(1,.9,.9,.1),C[i%9],[0,.4,0,0],{p:[0,.45,0]}));H.b45=L.map(q=>{const m=M([q]);g.add(m);return m});
   H.zw=sign(5,1.5,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#2a9a5a');T2(x,'ZERO WASTE',w/2,.55,.5,{c:'#2a9a5a',w:900});T2(x,'2003 · first town in Japan',w/2,1.1,.28,{c:'#2a1a12'})});g.add(H.zw);
   H.truck=M([D(K.box(2,2,2.2),0xf4f4f0,[0,.4,0,0],{p:[2.4,1.3,0]}),D(K.box(4,2.4,2.2),0x2a8a5a,[0,.4,0,0],{p:[-.8,1.5,0]}),...[[2.2,1.1],[2.2,-1.1],[-1.8,1.1],[-1.8,-1.1]].map(([a,b])=>D(K.xf(K.cyl(.45,.45,.3,16),{r:[PI/2,0,0]}),0x1a1a1a,[0,.3,0,0],{p:[a,.45,b]}))]);g.add(H.truck);
   H.no5=sign(2.6,2.6,(x,w,h)=>{x.strokeStyle='#d8281e';x.lineWidth=.22;x.beginPath();x.arc(w/2,h/2,1.05,0,7);x.stroke();x.beginPath();x.moveTo(.55,.55);x.lineTo(2.05,2.05);x.stroke()});H.no5.material.transparent=true;g.add(H.no5);
   H.c45=live(3,1.4,(x,w,h,k)=>{x.fillStyle='#1e3f7a';x.beginPath();x.roundRect(0,0,w,h,.16);x.fill();T2(x,k+' kinds',w/2,h/2,.56,{c:'#ffdc6b',w:900})},{bright:1.1});g.add(H.c45);
   H.kk=sign(4.6,1.6,(x,w,h)=>{paper(x,w,h,'#fff8e0','#e87aa0');T2(x,'くるくる Kurukuru',w/2,.55,.38,{f:SERIF,c:'#b3231c',w:900});T2(x,'free to take · ~550 kg a month',w/2,1.1,.24,{c:'#2a1a12'})});g.add(H.kk);
   H.gift=M([D(K.box(.8,.6,.6),0x8a4a2a,[0,.3,0,0],{p:[0,.3,0]}),D(K.cyl(.3,.24,.5,14),0xf4f4f4,[0,.5,0,0],{p:[1,.25,.2]}),D(K.box(1,.2,.7),0x6a2a6a,[0,.3,0,0],{p:[-1,.1,.1]}),D(K.box(.9,.4,.6),0x2a8ad8,[0,.3,0,0],{p:[-1,.4,.1]})]);g.add(H.gift);
   H.vil=person({hat:'none',hair:0x8a8a8a,shirt:0xb05a3a,pants:0x3a3a4a,skin:0xf2c49a,apron:0x3a6a9a});g.add(H.vil.g);
   H.t5=putT(g,5)},
  update(t){const ph=ss(T('e7',-.5),E('e8'),t);this.sky=['day','sunset',ph*.6];
   const n=Math.round(ss(T('e4',.5),T('e4',4.5),t)*45);H.b45.forEach((q,i)=>{const v=i<n?1:0;q.visible=v>0&&t<S('f1');q.position.set(-6.6+(i%9)*1.4,mix(2,0,ss(0,1,v)),-5.6+Math.floor(i/9)*1.05);q.scale.setScalar(.95)});
   const cv=win(t,T('e4',.4),E('e6',-1),.3);pop(H.c45,cv);H.c45.userData.set(n);H.c45.position.set(-1,5.6,-2);
   const zv=win(t,T('e2',.3),E('e2',.6),.4);pop(H.zw,zv);H.zw.position.set(-1,5.4,-1);
   const tv=win(t,T('e3',.2),E('e3',.2),.4);H.truck.visible=tv>.01;H.truck.position.set(mix(-18,-9,ss(T('e3',.2),T('e3',3),t)),0,-.6);pop(H.no5,win(t,T('e3',2.6),E('e3',.2),.3));H.no5.position.set(-9,3.6,1);
   const wk=ss(T('e3',3.5),E('e3',-.2),t);H.vil.g.visible=t>T('e3',2);H.vil.g.position.set(mix(4,-1,wk),0,0);H.vil.g.rotation.y=face(-1,-.3);H.vil.set(t,{walk:wk>0&&wk<1?1:0,arm:[{up:.6,out:.2,bend:1},null]});
   const kv=win(t,T('e7',.3),E('e7',.6),.4);pop(H.kk,kv);H.kk.position.set(2,4.8,-1.6);pop(H.gift,kv);H.gift.position.set(2,0,-1.2);
   tset(H.t5,t,{look:-.2})}});
 // ===== 6 江戸の町（灰買い・紙くず買い）=====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'day',shadow:{c:[0,1,-2],r:16},build(g){g.add(K.ground(180,0xa89070,0x8a7450,'stone',.2));
   for(const z of[-9,-17])for(let i=0;i<7;i++){const q=K.house(5.5,4,3.6,{wall:0xd8c8a8,roof:0x2a2a30});q.position.set(-20+i*6.6+(z<-10?3.3:0),0,z);g.add(q)}for(const sx of[-1,1])for(let i=0;i<3;i++){const q=K.house(5,4,3.4,{wall:0xd0c0a0,roof:0x2a2a30});q.position.set(sx*(22+i*1.5),0,-2+i*5);q.rotation.y=sx*PI/2;g.add(q)}
   H.crowd6=crowd(12,[-16,14,-4,4],11,[0x3a4a6a,0x5a4a3a,0x6a3a2a,0x2a3a3a,0x7a6a4a]);g.add(H.crowd6);
   H.pd=person({hat:'none',hairStyle:'bun',hair:0x1a1210,shirt:0x5a4a3a,pants:0x3a3028,shoe:0xc8a070,skin:0xe8b890});g.add(H.pd.g);
   H.pole=M([D(K.cyl(.05,.05,3.2,8),0xc8a070,[0,.3,0,0],{p:[0,0,0],r:[PI/2,0,0]}),...[1.5,-1.5].map(z=>D(K.cyl(.45,.35,.6,14),0x8a6a44,[0,.3,0,0],{p:[0,-.9,z]})),...[1.5,-1.5].map(z=>D(K.cyl(.38,.38,.1,14),0x9a9a94,[0,.1,0,0],{p:[0,-.6,z]}))],{pat:K.PAT.wood});g.add(H.pole);
   H.field=M(Array.from({length:30},(_,i)=>D(K.cyl(.03,.18,.6,6),0x4a9a3a,[0,.2,0,0],{p:[(i%10)*.6,.3,Math.floor(i/10)*.7]})));g.add(H.field);
   H.edo=sign(4.6,1.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'江戸 Edo',w/2,.55,.5,{f:SERIF,c:'#b3231c',w:900});T2(x,'about 1,000,000 people',w/2,1.15,.28,{c:'#2a1a12'})});g.add(H.edo);
   H.ash=sign(3.6,1.3,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a7a80');T2(x,'灰買い',w/2,.5,.4,{f:SERIF,c:'#2a1a12',w:900});T2(x,'ash buyer',w/2,.98,.26,{c:'#555'})});g.add(H.ash);
   H.pp=new THREE.Group();H.pp.add(M([...Array.from({length:6},(_,i)=>D(K.box(1.2,.12,.9),0xe8dcb8,[0,.2,0,0],{p:[-1.4,.06+i*.13,0],r:[0,hash(i)*.3,0]})),D(K.xf(K.cyl(.35,.35,1.2,16),{r:[PI/2,0,0]}),0xfbf8f0,[0,.3,0,0],{p:[1.4,.35,0]})]));H.arrow=sign(1,.6,(x,w,h)=>{T2(x,'→',w/2,h/2,.5,{c:'#b3231c',w:900})});H.arrow.material.transparent=true;H.arrow.position.set(0,.6,0);H.pp.add(H.arrow);g.add(H.pp);
   H.ppl=sign(4,1.3,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,'old books → new paper',w/2,.5,.3,{c:'#1e3f7a',w:900});T2(x,'even toilet paper',w/2,.95,.26,{c:'#b3231c'})});g.add(H.ppl);
   H.t6=putT(g,6)},
  update(t){H.crowd6.position.x=Math.sin(t*.2)*2;
   const wk=ss(T('f4',-.3),E('f4',-.5),t);H.pd.g.position.set(mix(-10,2,wk),0,-.6);H.pd.g.rotation.y=face(1,0);H.pd.set(t,{walk:wk>0&&wk<1?1.1:0,arm:[{up:2.2,out:.1,bend:1},{up:2.2,out:.1,bend:1}]});H.pole.position.set(H.pd.g.position.x,2.9,-.6);H.pole.visible=t>T('f3');H.pd.g.visible=t>T('f3');
   const av=win(t,T('f4',.5),E('f4',.2),.3);pop(H.ash,av);H.ash.position.set(H.pd.g.position.x,5,-.6);
   const gv=ss(T('f4',5),E('f4'),t)*(1-ss(T('f5',-.5),T('f5',.2),t))+win(t,T('f8',.5),E('f9',.3),.4);H.field.visible=t>T('f4',3);H.field.position.set(4,0,1);H.field.scale.set(1,Math.max(.05,gv),1);
   const ev=win(t,T('f1',.3),E('f2',.3),.4);pop(H.edo,ev);H.edo.position.set(-1,5,-1);
   const pv=win(t,T('f5',.3),E('f6',.3),.4);pop(H.pp,pv);H.pp.position.set(-1,1.6,-1);H.arrow.position.x=Math.sin(t*3)*.2;pop(H.ppl,pv);H.ppl.position.set(-1,4.2,-1);
   tset(H.t6,t,{look:-.2})}});
 // ===== 7 江戸の直し屋 =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'room',shadow:{c:[0,1,-1],r:10},build(g){g.add(M([D(K.box(26,.2,20),0x8a6a44,[0,.2,0,0],{p:[0,-.1,-2]}),D(K.box(26,9,.3),0xd8ccb0,[0,.1,0,0],{p:[0,4.5,-8]}),...[-8,0,8].map(x=>D(K.box(.4,9,.4),0x5a3a22,[0,.2,0,0],{p:[x,4.5,-7.6]}))],{pat:K.PAT.wood}));
   H.rep=person({hat:'none',hairStyle:'bun',hair:0x1a1210,shirt:0x4a3a2a,pants:0x2a2a30,skin:0xe8b890,apron:0x6a5a4a});H.rep.g.position.set(-1,0,-4.6);H.rep.g.rotation.y=face(0,1);g.add(H.rep.g);
   H.wb=K.table(5,2,1.2,0x6a4a2e);H.wb.position.set(-1,0,-3);g.add(H.wb);
   H.pot=M([D(K.cyl(.6,.45,.7,20),0x3a3a3e,[.1,.8,0,0],{p:[0,.35,0]})]);g.add(H.pot);
   H.hole=M([D(K.cyl(.18,.18,.02,12),0x000000,[0,.0,0,0])]);g.add(H.hole);H.patch=M([D(K.cyl(.2,.2,.03,12),0xc8a060,[.2,1,0,0])]);g.add(H.patch);
   H.dish=[0,1].map(k=>{const q=M([D(new THREE.CylinderGeometry(.7,.4,.3,20,1,false,k*PI,PI),0xf4f0e6,[.1,.6,0,0])]);g.add(q);return q});H.seam=M([D(K.box(1.4,.05,.04),0xe0c060,[.2,1,0,0])]);g.add(H.seam);
   H.tub=M([D(K.cyl(.7,.6,.8,20),0xb88858,[0,.3,0,0],{p:[0,.4,0]})],{pat:K.PAT.wood});g.add(H.tub);H.hoop=M([D(K.cyl(.74,.74,.1,20),0x6a8a3a,[0,.3,0,0],{p:[0,.2,0]}),D(K.cyl(.72,.72,.1,20),0x6a8a3a,[0,.3,0,0],{p:[0,.62,0]})]);g.add(H.hoop);
   H.umb=new THREE.Group();H.ribs=M(Array.from({length:12},(_,i)=>D(K.box(.03,.03,1.6),0x8a6a44,[0,.3,0,0],{p:[Math.cos(i/12*PI*2)*.8,-.3,Math.sin(i/12*PI*2)*.8],r:[0,-i/12*PI*2+PI/2,.35]})));H.umb.add(H.ribs);H.cover=M([D(new THREE.ConeGeometry(1.7,.7,24,1,true),0xd8402a,[.1,.5,0,0],{p:[0,-.1,0]})]);H.umb.add(H.cover);H.umb.add(M([D(K.cyl(.04,.04,2.4,8),0x5a3a22,[0,.3,0,0],{p:[0,-1,0]})]));g.add(H.umb);
   H.cl=M(Array.from({length:8},(_,i)=>D(K.box(1.3,2.2,.08),[0x2a3a6a,0x8a2a2a,0x3a6a4a,0x6a4a8a,0xc8a050,0x2a5a7a,0xa85a3a,0x4a4a4a][i],[0,.3,0,0],{p:[-6+i*1.6,3.6,-6.8]})),{pat:K.PAT.cloth});g.add(H.cl);
   H.c4k=sign(4.4,1.5,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'~4,000',w/2,.55,.56,{c:'#b3231c',w:900});T2(x,'used-clothes dealers',w/2,1.12,.26,{c:'#2a1a12'})});g.add(H.c4k);
   H.rl=live(4.4,1.1,(x,w,h,k)=>{x.fillStyle='#2a1a12';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,['pots & kettles','dishes · rice starch','tubs · bamboo hoops','umbrellas · oiled paper'][k]||'',w/2,h/2,.32,{c:'#ffdc6b',w:900})},{bright:1.1});g.add(H.rl);
   H.t7=putT(g,7)},
  update(t){H.rep.set(t,{lean:.2,arm:[{up:1+Math.abs(Math.sin(t*4))*.4,out:.2,bend:.8},{up:1,out:.2,bend:.8}],nod:Math.sin(t*2)*.05});
   const k=t<T('g3')?0:t<T('g3',4)?1:t<T('g4')?2:3;H.rl.userData.set(k);pop(H.rl,win(t,T('g2',.2),E('g4',.2),.3));H.rl.position.set(-1,5,-3);
   const pv=win(t,T('g2',-.3),E('g2',.3),.3);pop(H.pot,pv);H.pot.position.set(-1,1.25,-2.8);const fx=ss(T('g2',2),T('g2',4),t);H.hole.visible=pv>.5&&fx<.5;H.patch.visible=pv>.5&&fx>=.5;for(const q of[H.hole,H.patch]){q.position.set(-1,1.96,-2.8);q.rotation.x=0}
   const dv=win(t,T('g3',-.2),T('g3',4),.3),j=ss(T('g3',.8),T('g3',2.6),t);H.dish.forEach((q,i)=>{pop(q,dv);q.position.set(-1+(i?-1:1)*mix(.5,0,j),1.4,-2.8)});pop(H.seam,dv*j);H.seam.position.set(-1,1.56,-2.8);H.seam.rotation.y=PI/2;
   const tv=win(t,T('g3',4),E('g3',.3),.3);pop(H.tub,tv);pop(H.hoop,tv*ss(T('g3',5),T('g3',6),t));H.tub.position.set(-1,1.2,-2.8);H.hoop.position.set(-1,1.2,-2.8);
   const uv=win(t,T('g4',-.2),E('g5',.3),.3);pop(H.umb,uv);H.umb.position.set(-1,3,-2.4);H.umb.rotation.y=t*.6;const cv=ss(T('g4',2.5),T('g4',4.5),t);H.cover.visible=cv>.02;H.cover.scale.setScalar(Math.max(.01,cv));
   const gv=win(t,T('g6',.2),E('g6',.5),.4);pop(H.c4k,gv);H.c4k.position.set(-1,5.4,-3);H.cl.visible=t>T('g6');
   tset(H.t7,t,{look:-.2})}});
 // ===== 8 学校の掃除 =====
 scenes.push({from:S('h1'),to:S('k1'),origin:[OX(8),0,0],sky:'room',shadow:{c:[0,1,-1],r:11},build(g){g.add(M([D(K.box(24,.2,18),0xc89a60,[0,.2,0,0],{p:[0,-.1,-2]}),D(K.box(24,9,.3),0xeae8e0,[0,.1,0,0],{p:[0,4.5,-9]}),D(K.box(.3,9,18),0xe4e2da,[0,.1,0,0],{p:[-12,4.5,-2]})],{pat:K.PAT.wood}));
   g.add(K.board(9,3.4,(x,w,h)=>{x.fillStyle='#2a4a3a';x.fillRect(0,0,w,h);x.strokeStyle='#8a6a44';x.lineWidth=.2;x.strokeRect(0,0,w,h);T2(x,'そうじ',w/2,1.2,.9,{f:SERIF,c:'#f4f4ec',w:700});T2(x,'cleaning time',w/2,2.3,.5,{c:'#f4f0c0',w:500})}).translateX(0).translateY(4.4).translateZ(-8.8));
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){const q=desk();q.position.set(-6+i*2.6,0,-6.6+j*1.6);g.add(q)}
   const KC=[0xf0c0a0,0xe8b890,0xf2c49a,0xe0b080,0xf6d0b0];H.kids=[0,1,2,3,4].map(i=>{const p=person({hat:'none',hair:0x1a1210,hairStyle:i%2?'bun':'boy',shirt:[0xf4f4f4,0xf0e8d0,0xe8f0f4,0xf4f4f4,0xf8e8e8][i],pants:0x2a3a5a,skin:KC[i]});p.g.scale.setScalar(.78);g.add(p.g);return p});
   H.brooms=[0,1,2].map(()=>{const q=M(broomL());g.add(q);return q});H.cloths=[0,1].map(()=>{const q=M([D(K.box(.5,.06,.35),0xf4f4f4,[0,.3,0,0])],{pat:K.PAT.cloth});g.add(q);return q});
   H.pl=live(4.6,1.1,(x,w,h,k)=>{x.fillStyle='#1e3f7a';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,['classroom','hallways','music room','schoolyard','bathrooms!'][k]||'',w/2,h/2,.42,{c:'#ffdc6b',w:900})},{bright:1.1});g.add(H.pl);
   H.zk=sign(3.4,1.3,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#2a5ab0');T2(x,'雑巾 zokin',w/2,.5,.42,{f:SERIF,c:'#2a5ab0',w:900});T2(x,'a cleaning cloth',w/2,.98,.26,{c:'#2a1a12'})});g.add(H.zk);
   H.os=sign(4.4,1.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'大掃除 o-soji',w/2,.52,.42,{f:SERIF,c:'#b3231c',w:900});T2(x,'big cleaning · waxing the floor',w/2,1.02,.24,{c:'#2a1a12'})});g.add(H.os);
   H.shine=K.petals(40,0xfff8c0);g.add(H.shine);
   H.t8=putT(g,8)},
  update(t){const up=ss(T('h1',3),T('h1',4.5),t);H.kids.forEach((p,i)=>{const sweep=i<3;const x0=-5+i*2.4,z0=-3.2+(i%2)*1.2;const wipe=!sweep?ss(T('h5',1),E('h7'),t):0;p.g.position.set(x0+(sweep?Math.sin(t*.8+i)*.6:mix(0,6,wipe)),0,z0);p.g.rotation.y=sweep?face(Math.cos(t*.8+i),.4):face(1,0);
    p.set(t,{lean:sweep?.15*up:.9*ss(T('h5'),T('h5',1),t),arm:[{up:sweep?up*1.2+Math.sin(t*5+i)*.3*up:1.8,out:.2,bend:.6},{up:sweep?up*1:1.8,out:.2,bend:.6}],nod:Math.sin(t*2+i)*.04})});
   H.brooms.forEach((q,i)=>{const p=H.kids[i].g;q.visible=up>.5;q.position.set(p.position.x+.55,0,p.position.z+.1);q.rotation.z=Math.sin(t*5+i)*.35})
   ;H.cloths.forEach((q,i)=>{const p=H.kids[3+i].g;q.visible=t>T('h5');q.position.set(p.position.x+1.1,.05,p.position.z)});
   const k=Math.min(4,Math.floor((t-T('h3'))/2.3));H.pl.userData.set(Math.max(0,k));pop(H.pl,win(t,T('h3',.2),E('h4',.2),.3));H.pl.position.set(-1,5.2,-3);
   pop(H.zk,win(t,T('h5',.5),E('h5',.4),.3));H.zk.position.set(-1,5,-3);const ov=win(t,T('h6',.3),E('h7',.3),.4);pop(H.os,ov);H.os.position.set(-1,5.2,-3);H.shine.visible=ov>.2;H.shine.userData.fall(t,W2(8,0,2,-3),[16,3,8],.2);
   tset(H.t8,t,{look:-.2})}});
 // ===== 9 永平寺（雑巾がけ）=====
 scenes.push({from:S('k1'),to:S('m1'),origin:[OX(9),0,0],sky:['night','morning',0],shadow:{c:[0,1,-1],r:16},build(g){g.add(K.ground(180,0x4a6a40,0x3a5a30,'grass',.8));
   for(let i=0;i<16;i++){const p=K.pine(7+hash(i)*4,i);p.position.set(-34+i*4.6,0,-16-hash(i+5)*12);g.add(p)}const m=K.mountain(80,16);m.position.set(0,-2,-120);g.add(m);
   g.add(M([D(K.box(40,1,4),0x6a4a2e,[0,.3,0,0],{p:[0,.5,-2.5]}),D(K.box(40,.04,3.6),0xa87a4a,[.05,.8,0,0],{p:[0,1.02,-2.5]}),...Array.from({length:11},(_,i)=>D(K.box(.4,5,.4),0x4a3020,[0,.2,0,0],{p:[-18+i*3.6,3.5,-.6]})),...Array.from({length:11},(_,i)=>D(K.box(.4,5,.4),0x4a3020,[0,.2,0,0],{p:[-18+i*3.6,3.5,-4.4]})),D(K.box(41,.5,6.4),0x2a2a2e,[0,.3,0,0],{p:[0,6.2,-2.5]}),D(K.box(40,5,.3),0xeae0c8,[0,.05,0,0],{p:[0,3.5,-4.6]})],{pat:K.PAT.wood}));
   H.monks=[0,1,2,3].map(i=>{const p=person({hat:'none',hair:0x3a2a22,hairStyle:'boy',shirt:0x1a1a1e,pants:0x1a1a1e,shoe:0xf4f4f4,skin:0xf0c8a0});g.add(p.g);return p});
   H.dg=sign(5,1.6,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#2a1a12');T2(x,'道元 Dogen (1200–1253)',w/2,.55,.36,{f:SERIF,c:'#2a1a12',w:900});T2(x,'Soto Zen · 永平寺 Eiheiji',w/2,1.1,.28,{f:SERIF,c:'#b3231c'})});g.add(H.dg);
   H.clk=live(2.8,1.4,(x,w,h,k)=>{x.fillStyle='#1a1a2a';x.beginPath();x.roundRect(0,0,w,h,.16);x.fill();T2(x,k?'4:30':'3:30',w/2,.55,.62,{c:'#ffdc6b',w:900});T2(x,k?'in winter':'a.m.',w/2,1.12,.24,{c:'#fff'})},{bright:1.1});g.add(H.clk);
   H.zg=sign(4,1.3,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');T2(x,'雑巾がけ',w/2,.5,.44,{f:SERIF,c:'#2a1a12',w:900});T2(x,'zokin-gake',w/2,.98,.26,{c:'#555'})});g.add(H.zg);
   H.t9=putT(g,9)},
  update(t){const mo=ss(T('k3',-.5),T('k5',2),t);this.sky=['night','morning',mo];
   const run=ss(T('k5'),E('k6'),t);H.monks.forEach((p,i)=>{const on=t>T('k5',-.5);p.g.visible=on||t<T('k3');p.g.position.set(on?-16+i*2.2+run*24:-10+i*4,1.04,-2.5+(i%2)*.6);p.g.rotation.y=on?face(1,0):face(0,1);
    p.set(t,{lean:on?1.1:0,walk:on?1.6:0,arm:on?[{up:1.5,out:.1},{up:1.5,out:.1}]:[{up:.9,out:.1,bend:1},{up:.9,out:.1,bend:1}],nod:on?0:Math.sin(t+i)*.04})});
   const dv=win(t,T('k2',.2),E('k2',.4),.4);pop(H.dg,dv);H.dg.position.set(-1,5.4,1);
   const cv=win(t,T('k3',.2),E('k4',.3),.3);pop(H.clk,cv);H.clk.userData.set(t>T('k3',3.4)?1:0);H.clk.position.set(-1,5.2,1);
   const zv=win(t,T('k5',3),E('k5',.6),.4);pop(H.zg,zv);H.zg.position.set(-1,5.4,1);
   tset(H.t9,t,{look:-.2})}});
 // ===== 10 カタールのスタジアム =====
 scenes.push({from:S('m1'),to:S('p1'),origin:[OX(10),0,0],sky:'night',shadow:{c:[0,1,-2],r:18},build(g){g.add(M([D(K.box(70,.1,40),0x3a8a3a,[0,.3,0,0],{p:[0,-.05,18]}),...Array.from({length:8},(_,i)=>D(K.box(70,.02,2.5),0x4a9a44,[0,.3,0,0],{p:[0,.01,4+i*5]}))],{pat:K.PAT.grass}));
   const L=[];for(let r=0;r<7;r++)L.push(D(K.box(44,.8+r*.8,1.6),0x5a5a64,[0,.2,0,0],{p:[0,(.8+r*.8)/2,-1-r*1.6]}),D(K.box(44,.05,.3),0x2a5ab0,[0,.3,0,0],{p:[0,.82+r*.8,-.6-r*1.6]}));L.push(D(K.box(46,10,1),0x3a3a44,[0,.2,0,0],{p:[0,5,-13]}));g.add(M(L,{pat:K.PAT.stone}));
   g.add(M([...Array.from({length:4},(_,i)=>D(K.box(.5,16,.5),0x8a8a90,[0,.4,0,0],{p:[-24+i*16,8,-14]})),...Array.from({length:4},(_,i)=>D(K.box(4,1.6,.4),0xfff8e0,[2,.2,0,0],{p:[-24+i*16,16,-13.6]}))]));
   H.fans=[];const FC=[0x1e3f9a,0x2a4aa8,0xf4f4f4,0x1a2a7a];for(let r=0;r<4;r++)for(let i=0;i<10;i++){const p=person({hat:'none',hair:0x1a1210,shirt:FC[(i+r)%4],pants:0x2a2a30,skin:0xf0c49a});p.g.position.set(-11+i*2.4+(r%2)*1.2,.8+r*.8,-1.6-r*1.6);p.g.rotation.y=face(0,1);p.g.scale.setScalar(.85);g.add(p.g);H.fans.push(p)}
   H.bags=new THREE.Group();for(let r=0;r<4;r++){const q=blueBags(7,[-11,11,-.4,.4],r*9+4);q.position.set(0,.8+r*.8,-1.6-r*1.6-.5);H.bags.add(q)}g.add(H.bags);
   H.sc=sign(5.4,1.6,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);T2(x,'JAPAN beat GERMANY',w/2,.55,.38,{c:'#ffdc6b',w:900});T2(x,'Qatar · Nov 23, 2022',w/2,1.15,.28,{c:'#fff'})},{bright:1.3});g.add(H.sc);
   H.ru=sign(4.4,1.4,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,'2018 · Russia',w/2,.5,.38,{c:'#1e3f7a',w:900});T2(x,'lost to Belgium · cleaned anyway',w/2,1.02,.24,{c:'#2a1a12'})});g.add(H.ru);
   H.t10=putT(g,10)},
  update(t){const cheer=win(t,T('m2',1),E('m2',.5),.3),clean=ss(T('m3',1),T('m3',3),t);
   H.fans.forEach((p,i)=>{p.set(t,{hop:cheer*.3*Math.abs(Math.sin(t*6+i)),arm:[{up:cheer*2.6+clean*.6,out:.3},{up:cheer*2.4+clean*.6,out:.3}],lean:clean*(.5+.3*Math.sin(t*2+i)),happy:cheer})});
   H.bags.visible=clean>.05;H.bags.scale.setScalar(Math.max(.01,clean));
   const sv=win(t,T('m1',1),E('m2',.5),.4);pop(H.sc,sv);H.sc.position.set(-1,9.4,-12.4);
   const rv=win(t,T('m6',.3),E('m6',.5),.4);pop(H.ru,rv);H.ru.position.set(-1,7.6,-6);
   tset(H.t10,t,{look:-.2})}});
 // ===== 11 答えのスタジオ =====
 scenes.push({from:S('p1'),to:S('z1'),origin:[OX(11),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){studio(g,0x2a3a2a,0x141e14);
   const IC=[['安全','bins went away'],['持ち帰る','take it home'],['江戸','waste nothing'],['禅','cleaning = practice'],['そうじ','every school day']];H.ic=IC.map(([a,b])=>{const q=sign(2.2,2.2,(x,w,h)=>{paper(x,w,h,'#fdf6e3','#2a9a5a');T2(x,a,w/2,.9,a.length>2?.46:.66,{f:SERIF,c:'#b3231c',w:900});T2(x,b,w/2,1.7,.22,{c:'#2a1a12'})});g.add(q);return q});
   H.bag11=M(bagL(0xf4f4f4,1.2));g.add(H.bag11);H.rs=sign(5.6,1.6,(x,w,h)=>{paper(x,w,h,'#fff8e0','#1e3f7a');T2(x,'a clean shared place',w/2,.55,.4,{c:'#1e3f7a',w:900});T2(x,'= respect for others',w/2,1.1,.38,{c:'#b3231c',w:900})});g.add(H.rs);
   H.t11=putT(g,11)},
  update(t){const ps=['p2','p2','p4','p4','p5'],po=[.3,4,.3,3,.3];H.ic.forEach((q,i)=>{const v=ss(T(ps[i],po[i]),T(ps[i],po[i]+.6),t)*(1-ss(T('p6',-.3),T('p6',.3),t))*(1-win(t,T('p3',-.2),E('p3',.2),.3));pop(q,v,1.1);const u=i/4;q.position.set(-4.6+u*9.2,(i%2?3.0:5.0)+Math.sin(t*1.3+i)*.06,-2.4-Math.sin(u*PI)*1);q.rotation.y=(.5-u)*.5});
   const rv=win(t,T('p3',.3),E('p3',.5),.4);pop(H.rs,rv);H.rs.position.set(-1,4.4,-2.4);pop(H.bag11,win(t,T('p2',3),E('p3',.5),.3));H.bag11.position.set(-1,.1,-2.6);H.bag11.rotation.y=t*.5;
   tset(H.t11,t,{look:-.2,happy:win(t,T('p6'),END,.4)*.5})}});
 // ===== 12 夕方の街 =====
 scenes.push({from:S('z1'),to:END,origin:[OX(12),0,0],sky:'sunset',shadow:{c:[0,1,-1],r:16},build(g){street(g,9,[0xe0c8b0,0xc8b8b0,0xd8c0a0]);
   {const q=K.house(8,5,3.8,{wall:0xeae0c8,roof:0x3a4048});q.position.set(-2,0,-6);g.add(q)}
   H.bag12=M(bagL(0xf4f4f4,.5));g.add(H.bag12);H.bin12=sign(2.6,1,(x,w,h)=>{x.fillStyle='#2a9a5a';x.beginPath();x.roundRect(0,0,w,h,.14);x.fill();T2(x,'a trash can!',w/2,h/2,.34,{c:'#fff',w:900})});g.add(H.bin12);H.b12=bin(0x3a7a4a,1.4);g.add(H.b12);
   H.t12=putT(g,12)},
  update(t){c.G.uP1.value.set(OX(12)-2,3,-3);c.G.uC1.value.set(1.2,.8,.4);const w=ss(T('z4',.5),T('z4',3.5),t);H.t12.g.position.set(mix(TP[12][0],-2,w),0,mix(TP[12][1],-3,w));H.t12.g.rotation.y=w>0?face(-.5,-1):TY[12];
   H.bag12.position.set(H.t12.g.position.x+.6,.5,H.t12.g.position.z+.5);
   const bv=win(t,T('z2',.2),E('z3',.2),.3);pop(H.b12,bv);H.b12.position.set(-3,0,0);pop(H.bin12,bv);H.bin12.position.set(-3,2.6,0);
   tset(H.t12,t,{walk:w>0&&w<1?1.4:0,look:-.1,happy:.4,arm:[{up:Math.max(react(t)*2.3,win(t,T('z4'),E('z4',.4),.3)*2.6),out:.3},{up:.6,out:.2,bend:.8}]})}});
 // ---- カメラ ----
 const cam=[],cuts=[];const k=(t,a,b,d,x,y,z,f=40)=>cam.push([t,a,b,d,x,y,z,f]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};const X=OX;
 const tc=(id,i,y0=2.05)=>{const y=yawT(i);kc(T(id,-.15),y,6,6,X(i)+TP[i][0],y0,TP[i][1],40);k(E(id,.08),y+7,6,5.5,X(i)+TP[i][0],y0,TP[i][1],40)};
 // 0
 k(0,100,12,32,X(0),4,-3,50);k(T('o1',4),90,6,16,X(0)+1,2.6,0,44);tc('o2',0);kc(T('o3',-.15),80,8,18,X(0),3,-1,46);k(T('o4'),95,6,15,X(0),3,-1,44);tc('o5',0);kc(T('o6',-.15),100,10,16,X(0),3,-1,46);k(T('o7'),110,14,28,X(0),3,-3,50);k(T('o8'),90,8,14,X(0)-.2,3.6,-.6,46);tc('o9',0);
 // 1
 kc(S('a1'),95,8,26,X(1),2.6,-3,50);k(T('a2'),88,8,11,X(1)-1.6,2.2,-1,44);k(T('a2',7),100,10,10,X(1)-1.6,1.6,-1,44);k(T('a3'),80,8,12,X(1)-2,2.2,-1,44);tc('a4',1);kc(T('a5',-.15),92,10,20,X(1),2.6,-2,48);k(T('a6'),100,8,12,X(1)-1,3,-1,44);k(E('a6'),96,8,14,X(1)-1,3,-1,46);
 // 2
 kc(S('b1'),95,8,14,X(2)-6,2,1,46);k(T('b1',6),85,8,10,X(2)-3,1.8,1,44);k(T('b2'),92,8,14,X(2)-1,3,0,46);tc('b3',2);kc(T('b4',-.15),70,8,18,X(2)-9,2.6,-2,46);k(T('b5'),95,6,11,X(2)-1.4,2.6,-1,44);k(T('b6'),88,6,10,X(2)-.6,2.4,-.6,44);tc('b7',2);
 // 3
 kc(S('c1'),92,14,18,X(3),2.6,-2,48);k(T('c2'),90,8,14,X(3)-1,2.2,-3,46);k(T('c3'),95,8,14,X(3),4.2,-3.6,46);tc('c4',3);kc(T('c5',-.15),100,14,18,X(3),3.6,-3,48);
 // 4
 kc(S('d1'),92,10,16,X(4)-1,2.6,-1.6,48);k(T('d2'),80,22,10,X(4)+1.4,1.6,-2.2,44);k(T('d2',7),100,26,9,X(4)+1.4,1.6,-2.2,44);tc('d3',4);kc(T('d4',-.15),92,8,16,X(4)-1,3,-1.6,48);k(T('d5'),100,10,14,X(4),3,-1.6,46);k(T('d6'),85,8,16,X(4)-2,4,-1.5,48);
 // 5
 kc(S('e1'),95,10,40,X(5),5,-8,52);k(T('e2'),90,6,16,X(5)-1,3.6,-2,46);k(T('e3'),70,8,18,X(5)-5,2,1,46);k(T('e3',5),95,8,14,X(5)-1,2,-1,46);k(T('e4'),92,24,14,X(5)-1,2,-3.5,46);tc('e5',5);kc(T('e6',-.15),100,18,16,X(5)-1,2.6,-3,48);k(T('e7'),85,8,12,X(5)+2,2.6,-1.4,44);k(T('e8'),100,10,30,X(5),4,-6,52);
 // 6
 kc(S('f1'),95,12,30,X(6),4,-1,50);tc('f2',6);kc(T('f3',-.15),92,8,16,X(6)-2,2.6,-.6,46);k(T('f4'),80,8,16,X(6)-4,2.8,-.6,46);k(T('f4',6),100,12,16,X(6)+2,2,0,46);tc('f6',6);k(T('f5'),92,10,11,X(6)-1,2.4,-1,44);
 // 7
 kc(S('g1'),92,10,16,X(7)-1,2.6,-3,48);k(T('g2'),85,18,8,X(7)-1,1.6,-2.8,42);k(T('g3'),95,20,8,X(7)-1,1.6,-2.8,42);k(T('g4'),88,10,10,X(7)-1,2.6,-2.6,44);tc('g5',7);kc(T('g6',-.15),92,8,16,X(7)-1,3.6,-5,48);k(T('g7'),100,10,18,X(7),3,-3,48);
 // 8
 kc(S('h1'),95,12,20,X(8),2.6,-3,48);k(T('h2'),85,14,14,X(8)-1,2,-3,46);k(T('h3'),100,10,16,X(8)-1,3,-3,46);tc('h4',8);kc(T('h5',-.15),80,20,12,X(8)+1,1,-3,44);k(T('h6'),95,12,16,X(8)-1,3.2,-3,46);k(T('h7'),100,14,22,X(8),3,-3,50);
 // 9
 kc(S('k1'),95,8,40,X(9),5,-6,52);k(T('k2'),90,6,16,X(9)-1,4,-1,46);k(T('k3'),100,8,14,X(9)-1,3.6,0,46);tc('k4',9);kc(T('k5',-.15),60,10,16,X(9)-6,2,-2.5,46);k(T('k5',6),120,10,16,X(9)+6,2,-2.5,46);k(T('k6'),95,10,26,X(9),3,-3,50);
 // 10
 kc(S('m1'),95,14,34,X(10),5,-6,52);k(T('m2'),88,8,20,X(10),3.4,-4,48);k(T('m3'),80,16,14,X(10),2.4,-2.4,46);k(T('m3',4),100,14,14,X(10)-2,2.4,-2.4,46);tc('m4',10);kc(T('m5',-.15),92,10,18,X(10),3.4,-4,48);k(T('m6'),95,8,16,X(10)-1,6,-5,46);k(T('m7'),110,16,30,X(10),4,-5,52);
 // 11
 kc(S('p1'),90,10,20,X(11),3.4,-1,48);k(T('p2'),92,4,15,X(11),3.6,-2,48);k(T('p3'),86,6,13,X(11)-1,3.2,-2.4,46);k(T('p4'),96,6,15,X(11),3.4,-2,48);k(T('p5'),88,8,14,X(11),3.4,-2,48);tc('p6',11);kc(T('p7',-.15),92,10,18,X(11),3,-1,48);tc('p8',11);
 // 12
 kc(S('z1'),95,8,22,X(12),3,-2,48);tc('z2',12);kc(T('z3',-.15),100,8,14,X(12),2.6,0,46);tc('z4',12);kc(T('z4',1.4),95,10,16,X(12)-1,2.4,-1.5,46);k(END,92,14,26,X(12),4,-3,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('a1',2),E('a1'),'a station in Tokyo','東京の駅',()=>W2(1,-8,7.8,-1),90,1],[T('b4',.5),E('b4'),'convenience store','コンビニ konbini',()=>W2(2,-11,4.8,-4),90,1],[T('b5',.5),E('b5',-2),'vending machine','自動販売機',()=>W2(2,-2,4.6,-1.4),90,-1],[T('e1',1.5),E('e1'),'Kamikatsu, Tokushima','上勝町',()=>W2(5,10,4,-12),90,1],[T('e3',5),E('e3'),'Zero Waste Center','ゼロ・ウェイストセンター',()=>W2(5,-1,4.6,-3.5),90,-1],[T('k1',1.5),E('k1'),'Eiheiji, Fukui','永平寺',()=>W2(9,0,6.8,-2.5),90,1],[T('m1',2.5),E('m1'),'Khalifa International Stadium','Doha, Qatar',()=>W2(10,-10,6,-20),90,1]];
 const titles=[[T('o7',.2),E('o8',-3),'Where Does the Trash Go?','follow the trash through Japan',250]];
 const TAG=[['a1','Clue 1','The missing trash cans'],['b1','Clue 2','Take it home'],['c1','Clue 3','Sort it'],['d1','Clue 4','One plastic bottle'],['e1','Clue 5','The 45-kind town'],['f1','Clue 6','Old Edo: ash and paper'],['g1','Clue 7','Edo: fix it, don\'t toss it'],['h1','Clue 8','Cleaning time at school'],['k1','Clue 9','A Zen temple'],['m1','Clue 10','The World Cup'],['p1','The answer','Everyone cleans'],['z1','','']];
 function hud(x,t){for(let i=0;i<TAG.length-1;i++){const a=T(TAG[i][0],-.1),b=T(TAG[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,TAG[i][1],64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,TAG[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  {const a=win(t,T('o4',1),E('o6',.4),.3);if(panel(x,1290,180,560,330,a)){x.globalAlpha=a;ht(x,'Foreign visitors: trouble in Japan',1570,230,26,{c:'#1e3f7a'});const R=[['few trash cans',17.2,'#b3231c'],['talking with staff',15.4,'#1e3f7a'],['crowded places',12.9,'#1e3f7a']];R.forEach(([s,v,c],i)=>{const g=ss(T('o4',1.5+i*.4),T('o4',2.5+i*.4),t);x.fillStyle=c;x.fillRect(1320,275+i*72,v*16*g,40);tx(x,s,1320,265+i*72,22,{c:'#2a1a12',sh:0});tx(x,v+'%',1330+v*16*g,303+i*72,26,{w:900,c:c,sh:0})});tx(x,'Japan Tourism Agency · Nov 2025–Jan 2026',1570,490,18,{al:'center',c:'#555',sh:0});x.globalAlpha=1}}
  {const a=win(t,T('d5',.2),E('d5',.5),.3);if(panel(x,1290,180,560,300,a)){x.globalAlpha=a;ht(x,'PET bottle recycling (about)',1570,230,28,{c:'#1e3f7a'});[['Japan',85,'#2a9a5a'],['Europe',40,'#1e3f7a'],['U.S.',20,'#1e3f7a']].forEach(([s,v,c],i)=>{const g=ss(T('d5',1+i*1.5),T('d5',2+i*1.5),t);x.fillStyle=c;x.fillRect(1440,270+i*62,v*3.4*g,40);tx(x,s,1425,300+i*62,26,{al:'right',c:'#2a1a12',sh:0,w:700});tx(x,v+'%',1450+v*3.4*g,300+i*62,26,{w:900,c:c,sh:0})});tx(x,'Kirin (2023)',1570,462,18,{al:'center',c:'#555',sh:0});x.globalAlpha=1}}
  {const a=win(t,T('e6',.2),E('e6',.5),.3);if(panel(x,1330,180,520,260,a)){x.globalAlpha=a;ht(x,'recycling rate',1590,230,30,{c:'#1e3f7a'});[['Kamikatsu',80,'#2a9a5a'],['Japan average',20,'#7a7a80']].forEach(([s,v,c],i)=>{const g=ss(T('e6',.5+i*2),T('e6',1.5+i*2),t);x.fillStyle=c;x.fillRect(1360,275+i*80,v*4.6*g,44);tx(x,s,1360,268+i*80,22,{c:'#2a1a12',sh:0});tx(x,'~'+v+'%',1370+v*4.6*g,308+i*80,28,{w:900,c:c,sh:0})});x.globalAlpha=1}}
  {const a=win(t,T('f1',2),E('f1',.4),.3);if(panel(x,1330,180,520,270,a)){x.globalAlpha=a;ht(x,'around 1800',1590,230,30,{c:'#1e3f7a'});ht(x,'Edo  ~1,000,000',1590,290,34,{c:'#b3231c'});ht(x,'London  ~860,000',1590,345,28);ht(x,'Paris  ~670,000',1590,395,28);x.globalAlpha=1}}
  {const a=win(t,T('d7',.2),E('d7',.4),.3);if(panel(x,1330,180,520,220,a)){x.globalAlpha=a;ht(x,'PET bottles collected',1590,235,30,{c:'#1e3f7a'});ht(x,'2009: 77.4%',1590,300,36,{c:'#555'});ht(x,'2019: 93.0%',1590,360,42,{c:'#2a9a5a'});x.globalAlpha=1}}
  {const a=win(t,T('e10',.2),E('e10',.4),.3);if(panel(x,1330,180,520,300,a)){x.globalAlpha=a;ht(x,'kinds of sorting',1590,235,30,{c:'#1e3f7a'});[['1997','9'],['1998','22'],['2001','35'],['now','45']].forEach(([y,v],i)=>{const g=ss(T('e10',2+i*1.6),T('e10',2.6+i*1.6),t);x.globalAlpha=a*g;ht(x,y+':  '+v,1590,295+i*48,i==3?40:32,{c:i==3?'#b3231c':'#2a1a12'})});x.globalAlpha=1}}
  {const a=win(t,T('f8',.2),E('f9',.4),.3);if(panel(x,1330,180,520,230,a)){x.globalAlpha=a;ht(x,'until ~1955',1590,235,30,{c:'#1e3f7a'});ht(x,'night soil =',1590,300,34,{c:'#2a1a12'});ht(x,'the top fertilizer',1590,355,36,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('g9',.2),E('g9',.4),.3);if(panel(x,1330,180,520,220,a)){x.globalAlpha=a;ht(x,'one arithmetic book',1590,240,32,{c:'#1e3f7a'});ht(x,'used for 109 years',1590,320,40,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('k7',.2),E('k7',.4),.3);if(panel(x,1330,180,520,220,a)){x.globalAlpha=a;ht(x,'the day ends with',1590,240,30,{c:'#1e3f7a'});ht(x,'zazen · until 9 p.m.',1590,320,38,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('m5',.2),E('m5',.4),.3);if(panel(x,1250,180,600,250,a)){x.globalAlpha=a;ht(x,'"What you think is special',1550,245,30,{c:'#1e3f7a'});ht(x,'is actually nothing unusual',1550,295,30,{c:'#1e3f7a'});ht(x,'for us."',1550,345,30,{c:'#1e3f7a'});ht(x,'a Japanese fan, to Al Jazeera',1550,400,22,{c:'#555'});x.globalAlpha=1}}
  if(t>T('p7',.3)&&t<S('z1')){const a=win(t,T('p7',.3),S('z1'),.4);x.save();x.globalAlpha=a;tx(x,'Clean streets = nobody drops anything',960,1000-130,50,{al:'center',w:900,c:'#ffdc6b',st:10});x.restore()}
  if(t>T('z3',-.2)){const a=ss(T('z3',-.2),T('z3',.8),t);tx(x,'See you next time!',960,330,84,{al:'center',w:700,f:SERIF,st:14,c:'#fff',a})}
  if(t>S('a1')&&t<S('p1'))tx(x,'*Illustration',1856,1060,22,{al:'right',a:.8})}
 function hudV(x,t){const a=win(t,T('e6',.2),E('e6',.5),.3);if(a>0&&panel(x,140,560,800,300,a)){x.globalAlpha=a;ht(x,'recycling rate',540,620,40,{c:'#1e3f7a'});ht(x,'Kamikatsu ~80%',540,700,52,{c:'#2a9a5a'});ht(x,'Japan average ~20%',540,780,40,{c:'#555'});x.globalAlpha=1}}
 function thumb(x){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,1920,1080);tx(x,'NO TRASH CANS,',960,250,160,{al:'center',w:900,st:24,c:'#fff'});tx(x,'NO TRASH?!',960,440,180,{al:'center',w:900,st:26,c:'#ffdc6b'});tx(x,'Why Japan\'s streets stay clean',960,1000,60,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
