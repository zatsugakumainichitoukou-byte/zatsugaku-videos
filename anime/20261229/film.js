// 12/29 映画版「年末の当たり前 本当？ウソ？」 12月29日の朝（閉まった役所）→家→町→デパート→ホール→1918年の板東→夜の役所→家
import * as K from 'film/props.js';import {person} from 'film/taro.js';import {hash,ss,mix,win,cl,V3} from 'film/core.js';import {tx} from 'film/hudkit.js';
const PI=Math.PI,{THREE}=K;
const face=(dx,dz)=>Math.atan2(-dz,dx);
const D=(g,c,m=[0,.25,0,0],q)=>K.deco(K.xf(g,q||{}),[c,m]);const M=(L,o)=>K.mesh(K.merge(L),K.mat(o));
const SANS='"Noto Sans CJK JP"',SERIF='"Noto Serif CJK JP"';
function T2(x,s,X,Y,sz,o={}){x.save();x.font=`${o.w||700} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'center';x.textBaseline='middle';x.globalAlpha*=o.a??1;if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'#fff';x.strokeText(s,X,Y)}x.fillStyle=o.c||'#222';x.fillText(s,X,Y);x.restore()}
function paper(x,w,h,c='#fbf4e2',e='#7a4a2a'){x.fillStyle=c;x.beginPath();x.roundRect(.04,.04,w-.08,h-.08,.12);x.fill();x.lineWidth=.06;x.strokeStyle=e;x.stroke()}
function live(w,h,draw,o){const b=K.board(w,h,draw,o);let last='';b.userData.set=(...a)=>{const k=JSON.stringify(a.map(v=>typeof v=='number'?Math.round(v*60)/60:v));if(k!=last){last=k;b.userData.redraw(...a)}};return b}
const CLOUDY={s:[[.62,.66,.70],[.48,.53,.60],[.30,.34,.42]],d:[.45,.72,.52],c:[.5,.5,.5],sun:[.50,.50,.52],amb:[.46,.48,.52],cl:1,cc:[.86,.88,.9],hz:.006};
// ---- 小物 ----
function office(g,night){// まちの役所（架空）
 const L=[D(K.box(18,7,8),0xe9e4d8,[0,.05,0,0],{p:[0,3.5,-6]}),D(K.box(18.6,.4,8.6),0x8a8478,[0,.2,0,0],{p:[0,7.1,-6]}),D(K.box(6,.3,3),0x9a9488,[0,.2,0,0],{p:[0,3.4,-.6]})];
 for(let i=0;i<7;i++)for(let j=0;j<2;j++){const lit=night&&hash(i*3+j)>.75;L.push(D(K.box(1.5,1.3,.08),lit?0xffe2a0:0x6a8aa8,[lit?.9:.05,.9,0,0],{p:[-7.2+i*2.4,j?5.6:4.0,-1.98]}))}
 for(const s of[1,-1])L.push(D(K.box(.4,3.4,.4),0xbfb8a8,[0,.1,0,0],{p:[s*2.6,1.7,.6]}));
 const sh=[];for(let i=0;i<14;i++)sh.push(D(K.box(4,.2,.1),i%2?0x9aa0a8:0x8a9098,[0,.6,0,0],{p:[0,.12+i*.21,-1.96]}));
 g.add(M(L,{pat:K.PAT.plaster}),M(sh,{}));
 const sign=K.board(6,1,(x,w,h)=>{x.fillStyle='#2a4a6a';x.fillRect(0,0,w,h);T2(x,'まちの役所',w/2,h/2,.6,{c:'#fff',f:SERIF})},{bright:.8});sign.position.set(0,6.2,-1.9);g.add(sign);
 g.add(K.ground(170,0x9a9a92,0x7a7a74,'stone',.3));for(let i=0;i<6;i++){const t=K.tree(4+hash(i)*2,0x3f6a3a,0x6a9a4a,i);t.position.set([-12,-15,12,15,-19,19][i],0,-4-hash(i+2)*4);g.add(t)}}
function notice(){return K.board(2.4,1.7,(x,w,h)=>{paper(x,w,h,'#fffef8','#b3231c');T2(x,'年末年始のお休み',w/2,.38,.24,{c:'#b3231c'});T2(x,'12月29日（火）',w/2,.82,.26);T2(x,'〜 1月3日（日）',w/2,1.2,.26);T2(x,'※架空の役所です',w/2,1.5,.12,{c:'#777'})},{bright:.72})}
function giftBox(c,r,s=1){return[D(K.rbox(.9*s,.6*s,.7*s,.05),c,[0,.4,0,0]),D(K.box(.92*s,.62*s,.1*s),r,[.05,.8,0,0],{p:[0,.3*s,0]}),D(K.box(.1*s,.62*s,.72*s),r,[.05,.8,0,0],{p:[0,.3*s,0]}),D(K.xf(K.tor(.12*s,.04*s,6,14),{}),r,[.05,.8,0,0],{p:[0,.64*s,0]})]}
function violin(s=1){return M([D(K.xf(K.ball(.22*s,14,10),{s:[1.5,.3,1]}),0x8a4a1a,[0,1,0,0]),D(K.box(.5*s,.03*s,.05*s),0x1a1210,[0,.6,0,0],{p:[.45*s,0,0]})])}
function cello(){return M([D(K.xf(K.ball(.4,16,12),{s:[.7,1.3,.3]}),0x7a3a14,[0,1,0,0],{p:[0,.6,0]}),D(K.box(.06,1.2,.06),0x1a1210,[0,.6,0,0],{p:[0,1.6,0]})])}
// 座った人（ホール用・たくさん並べる）
function seated(c){return[D(K.cyl(.22,.3,.7,10),c,[0,.2,0,0],{p:[0,.85,0]}),D(K.ball(.22,12,8),0xf2c49a,[0,.2,0,0],{p:[0,1.42,0]}),D(K.xf(new THREE.SphereGeometry(.23,12,6,0,PI*2,0,PI*.5)),0x2a1a12,[0,.3,0,0],{p:[0,1.46,0]})]}
function hall(g,H){g.add(M([D(K.box(30,.1,30),0x5a2a22,[0,.3,0,0],{p:[0,-.05,0]})],{pat:K.PAT.cloth}));
 g.add(M([D(K.box(18,.8,9),0x6a4a2e,[0,.4,0,0],{p:[0,.4,-6]}),...[0,1,2].map(i=>D(K.box(16-i*1.4,.5,1.4),0x5a3a22,[0,.4,0,0],{p:[0,1.05+i*.5,-8.6+i*-.0]})).map((q,i)=>K.xf(q,{p:[0,i*.5,-i*1.3]}))],{pat:K.PAT.wood}));
 const P=[];for(let i=0;i<26;i++){const h=4+Math.sin(i/25*PI)*4;P.push(D(K.cyl(.25,.25,h,10),0xd8b86a,[.05,1.4,0,0],{p:[-6.5+i*.52,3.4+h/2,-12.2]}))}P.push(D(K.box(16,6,.4),0x4a2a1a,[0,.3,0,0],{p:[0,3,-12.6]}));g.add(M(P,{}));
 const O=[];for(let r=0;r<3;r++)for(let i=0;i<9-r;i++){const a=(i-(8-r)/2)*.32;O.push(...seated([0x1a1a22,0x22222a,0x1a1a1a][r]).map(q=>K.xf(q,{p:[Math.sin(a)*(4+r*1.6),.8,-4.6-Math.cos(a)*(1.2+r*1.4)+2.2]})))}
 for(let i=0;i<9;i++)O.push(D(K.xf(K.ball(.4,12,8),{s:[.7,1.3,.3]}),0x7a3a14,[0,1,0,0],{p:[-4+i*1,1.6,-3.2+Math.abs(i-4)*-.2]}));g.add(M(O,{}));
 H.choir=new THREE.Group();const C=[];for(let r=0;r<3;r++)for(let i=0;i<16-r*2;i++){const x=-7+r*1.4/2*2+i*(14-r*2.8)/(15-r*2)*1;C.push(D(K.cyl(.22,.26,1.3,8),r%2?0x141414:0xf4f2ee,[0,.2,0,0],{p:[x,1.75+r*.5+.65,-8.6-r*1.3]}),D(K.ball(.22,10,8),0xf2c49a,[0,.2,0,0],{p:[x,1.75+r*.5+1.55,-8.6-r*1.3]}))}H.choir.add(M(C,{}));g.add(H.choir);
 const S=[];for(let r=0;r<6;r++)for(let i=0;i<14;i++)S.push(D(K.rbox(.9,1.1,.9,.1),0x8a1a22,[0,.3,0,0],{p:[-6.5+i*1,0,5+r*1.4]}));g.add(M(S,{pat:K.PAT.cloth}));
 const cd=person({hat:'none',shirt:0x141414,pants:0x141414,hair:0x5a5048});cd.g.position.set(0,.8,-1.4);cd.g.rotation.y=face(0,-1);g.add(cd.g);H.cond=cd;
 H.notes=K.petals(70,0xffe9a0);g.add(H.notes)}
// ---- 図（板） ----
function verdict(x,X,Y,kind,a,pop,sz=1){if(a<=0)return;x.save();x.globalAlpha=a;const k=1+.6*(1-ss(0,.3,pop)),R=120*sz*k;const col={hon:'#e8452c',uso:'#2f7ae0',q:'#8a4ad0',half:'#e89a20'}[kind];x.translate(X,Y);x.rotate(-.12);x.lineWidth=14*sz;x.strokeStyle=col;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.fillStyle='rgba(255,255,255,.88)';x.beginPath();x.arc(0,0,R-8*sz,0,7);x.fill();const s={hon:'本当',uso:'ウソ',q:'不明',half:'半分'}[kind];x.font=`900 ${86*sz*k}px ${SERIF}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(s,0,4);x.restore()}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const mom=()=>person({hairStyle:'bun',hair:0x2a1a12,shirt:0xc06a4a,pants:0x3a3a5a,hat:'none',apron:0xf2efe6});const dad=()=>person({hat:'none',shirt:0x4a5a7a,pants:0x2a2a34});const grandma=()=>person({hairStyle:'bun',hair:0xc9c2b8,shirt:0x8a4a5a,pants:0x4a3a3a,hat:'none'});
 const taro=(o={})=>person({shirt:0x2f79c9,...o});
 // ===== 0 12月29日の朝・閉まった役所 =====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'morning',shadow:{c:[0,1,0],r:16},build(g){office(g,0);H.nt0=notice();H.nt0.position.set(0,1.6,-1.85);g.add(H.nt0);
   const t=taro();t.g.position.set(4.5,0,7);g.add(t.g);H.t0=t;for(let i=0;i<5;i++){const q=K.cloud(2.6+hash(i)*2,i*7);q.position.set(-40+i*20,26+hash(i)*6,-80);g.add(q)}},
  update(t){const wk=ss(0,T('o2',-.3),t);H.t0.g.position.set(mix(7,3.4,wk),0,mix(8,2.6,wk));H.t0.g.rotation.y=mix(face(-.5,-1),face(-1,.4),ss(T('o2',-.6),T('o2',.2),t));
   H.t0.set(t,{walk:(1-ss(T('o1',3),T('o2',-.3),t))*1.1,talk:talk('T'),sup:win(t,T('o2',-.1),E('o2',.5),.15,.3),arm:[{up:win(t,T('o2'),E('o2',.3),.15,.3)*2.4,out:.3},{up:win(t,T('o2'),E('o2',.3),.15,.3)*2.4+win(t,T('o4'),E('o4'),.2)*2.8,out:.3,bend:.3}],look:win(t,T('o3'),E('o3'),.5)*-.4,hop:win(t,T('o4'),E('o4'),.1,.3)*.25*Math.abs(Math.sin((t-T('o4'))*7))})}});
 // ===== 1 台所の大掃除 =====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xe8e2d2}));g.add(M([D(K.box(16.4,.06,12.4),0xb08a5a,[0,.5,0,0],{p:[0,.03,0]})],{pat:K.PAT.wood}));
   g.add(M([D(K.rbox(9,1.9,1.6,.05),0xf2f0ea,[0,.4,0,0],{p:[-1,0,-4.8]}),D(K.box(9.1,.12,1.7),0x8a8a8a,[0,1.2,0,0],{p:[-1,1.95,-4.8]}),D(K.box(1.6,.06,1),0x2a2a2a,[0,.8,0,0],{p:[-3,2.03,-4.8]}),D(K.box(2.4,1.2,1.6),0xc8ccd0,[0,1.4,0,0],{p:[-3,4.6,-4.9]}),D(K.box(1.2,2.4,.6),0xb8bcc0,[0,1.4,0,0],{p:[-3,6.2,-5.2]})],{}));
   H.oil=[];for(let i=0;i<14;i++){const o=M([D(K.xf(K.ball(.14+hash(i)*.08,12,8),{s:[1,.5,.4]}),0xb88a2a,[.05,1.6,0,0])]);o.position.set(-4.1+hash(i+3)*2.2,4.1+hash(i+5)*1,-4.08);g.add(o);H.oil.push(o)}
   H.butter=M([D(K.rbox(.8,.45,.45,.05),0xf6dc7a,[0,.6,0,0])]);H.butter.position.set(1.8,2.1,-4.6);g.add(H.butter);g.add(M([D(K.cyl(.6,.5,.06,24),0xffffff,[0,.8,0,0],{p:[1.8,2.04,-4.6]})]));
   H.th=live(3.4,2.2,(x,w,h,u)=>{paper(x,w,h,'#fffaf0','#3a5a7a');const col=u<.5?'#4a8ad0':'#e8603a';T2(x,u<.5?'冬':'夏',w/2,.45,.42,{c:col,f:SERIF});x.fillStyle='#ddd';x.fillRect(w/2-.12,.8,.24,1.1);x.fillStyle=col;const hh=mix(.25,1.0,u);x.fillRect(w/2-.12,1.9-hh,.24,hh);x.beginPath();x.arc(w/2,1.92,.2,0,7);x.fill();T2(x,u<.5?'油がかたまる':'油がゆるむ',w/2,1.55,.22,{c:'#333',al:'center'})},{bright:.66});H.th.position.set(3.6,4.4,-5.7);g.add(H.th);
   const m=mom();m.g.position.set(-1.6,0,-3);m.g.rotation.y=face(-.3,-1);g.add(m.g);H.m1=m;H.cl=M([D(K.rbox(.4,.08,.3,.03),0xf2d04a,[0,.2,0,0])]);g.add(H.cl);
   const t=taro();t.g.position.set(3.4,0,0);t.g.rotation.y=face(-1,-.6);g.add(t.g);H.t1=t},
  update(t){const u=ss(T('a4',1),T('a4',3.5),t);H.th.userData.set(u);H.th.visible=t>T('a3',.5);
   H.oil.forEach((o,i)=>{const dr=ss(T('a4',2.5+hash(i)*2),T('a4',4.5+hash(i)*2),t)*(i%3?1:0);o.scale.set(1,1+dr*1.5,1);o.position.y=4.1+hash(i+5)*1-dr*.6;o.visible=t<T('a7')||i%3});
   const bs=ss(T('a5',1),T('a5',3),t);H.butter.scale.set(1+bs*.35,1-bs*.45,1+bs*.35);
   const sc=win(t,T('a6'),E('a8'),.4,.4),sw=Math.sin(t*6)*.5*sc;H.cl.position.set(-3+sw,4.3,-4.05);H.cl.rotation.set(PI/2,0,0);H.cl.visible=sc>.02;
   H.m1.set(t,{arm:[{up:2.4*sc+.3,bend:.4+sw*.4},{up:.4,bend:.5}],look:-.2});
   H.t1.set(t,{talk:talk('T'),sup:win(t,T('a2',-.1),E('a2',.5),.15,.3)*.6,arm:[{up:win(t,T('a2'),E('a2',.3),.2)*1.4+win(t,T('a6'),E('a6',.3),.2)*1.6,out:.3,bend:.5},{up:win(t,T('a9'),E('a9'),.2)*2.6,out:.2}],look:win(t,T('a4'),E('a5'),.5)*.4,hop:win(t,T('a9'),E('a9'),.1,.3)*.2*Math.abs(Math.sin((t-T('a9'))*7))})}});
 // ===== 2 窓ふき（晴れ→くもり） =====
 const sc2={from:S('b1'),to:S('c1'),origin:[OX(2),0,0],shadow:{c:[0,1,0],r:12},build(g){g.add(K.ground(170,0x8fae62,0x5f8a48,'grass',1));const h=K.house(10,5,4,{wall:0xf2e6cc,roof:0x3a4250});h.position.set(0,0,-4);g.add(h);
   H.win=M([D(K.box(4.4,2.6,.1),0x9cc4e0,[.05,2.2,0,0],{p:[0,1.9,-1.4]}),D(K.box(4.7,.16,.16),0x6b4a2e,[0,.3,0,0],{p:[0,.6,-1.38]}),D(K.box(4.7,.16,.16),0x6b4a2e,[0,.3,0,0],{p:[0,3.2,-1.38]}),D(K.box(.14,2.7,.16),0x6b4a2e,[0,.3,0,0],{p:[0,1.9,-1.36]})]);g.add(H.win);
   H.dirt=[];for(let i=0;i<10;i++){const d=M([D(K.cyl(.08+hash(i)*.1,.08+hash(i)*.1,.02,12),0x7a7060,[0,.1,0,0],{r:[PI/2,0,0]})]);d.position.set(-1.9+hash(i+1)*3.8,.9+hash(i+2)*2,-1.32);g.add(d);H.dirt.push(d)}
   H.glare=K.board(4.4,2.6,(x,w,h)=>{const gr=x.createRadialGradient(w*.65,h*.35,.1,w*.65,h*.35,w*.7);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,250,235,.85)');gr.addColorStop(1,'rgba(220,235,250,.7)');x.fillStyle=gr;x.fillRect(0,0,w,h)},{bright:1});H.glare.position.set(0,1.9,-1.28);g.add(H.glare);
   H.cls=[];for(let i=0;i<7;i++){const q=K.cloud(3+hash(i)*2,i*5);g.add(q);H.cls.push(q)}
   const t=taro();t.g.position.set(3.4,0,.8);t.g.rotation.y=face(-.7,-1);g.add(t.g);H.t2=t;H.rag=M([D(K.rbox(.36,.06,.3,.03),0xf6f6f0,[0,.2,0,0])]);g.add(H.rag)},
  update(t){H.ck=cl(ss(T('b3',.3),T('b3',2.5),t)-win(t,T('b5'),E('b6'),1,1));
   H.glare.visible=H.ck<.5;H.dirt.forEach(d=>d.visible=H.ck>.45);
   H.cls.forEach((q,i)=>q.position.set(-60+i*20+t*.8,24+hash(i)*6,-60+mix(-40,0,H.ck)));
   const wp=win(t,T('b8',.5),E('b9'),.4,.4),sw=Math.sin(t*5)*.8*wp;H.rag.position.set(1.2+sw,1.4+Math.cos(t*5)*.5*wp+.6*wp,-1.25);H.rag.rotation.set(PI/2,0,0);H.rag.visible=wp>.02;
   H.dirt.forEach((d,i)=>{if(t>T('b9',1+i*.3))d.visible=false});
   H.t2.set(t,{talk:talk('T'),sup:win(t,T('b4',-.1),E('b4',.4),.15,.3)*.8,arm:[{up:wp*2.6+win(t,T('b2'),E('b2'),.2)*1.2,out:.1,bend:.3},{up:win(t,T('b8'),E('b8',.3),.2)*2.4,out:.3}],look:win(t,T('b2'),E('b4'),.4)*.5,hop:win(t,T('b8'),E('b8'),.1,.3)*.2*Math.abs(Math.sin((t-T('b8'))*7))})}};
 Object.defineProperty(sc2,'sky',{get:()=>['day',CLOUDY,H.ck||0]});scenes.push(sc2);
 // ===== 3 和室のこたつ → イランのコルシ =====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'room',shadow:{c:[0,1,0],r:10},build(g){g.add(K.room(16,12,{wall:0xe6d8b8}));g.add(M([D(K.box(.2,7,12),0xe6d8b8,[0,.02,0,0],{p:[8.1,3.5,0]})],{pat:K.PAT.plaster}));
   g.add(M([D(K.rbox(5.2,.75,5.2,.25),0xd8543a,[0,.2,0,0],{p:[0,.05,0]}),D(K.rbox(4.4,.14,4.4,.08),0x7a4a2a,[0,.9,0,0],{p:[0,.8,0]})],{pat:K.PAT.cloth}));
   const mk=[D(K.cyl(.9,.6,.3,24),0xf2ece0,[0,.8,0,0],{p:[0,.95,0]})];for(let i=0;i<6;i++){const a=i/6*PI*2;mk.push(D(K.xf(K.ball(.24,16,12),{s:[1,.85,1]}),0xf28a1c,[0,.6,0,0],{p:[Math.cos(a)*.42,1.25+(i%2)*.1,Math.sin(a)*.42]}))}mk.push(D(K.xf(K.ball(.24,16,12),{s:[1,.85,1]}),0xf28a1c,[0,.6,0,0],{p:[0,1.55,0]}));g.add(M(mk,{}));
   // コルシ（奥の別室）
   g.add(M([D(K.box(14,.1,10),0x7a1a1a,[0,.2,0,0],{p:[40,.02,0]}),D(K.box(14,7,.2),0xe8dcc0,[0,.05,0,0],{p:[40,3.5,-5]})],{pat:K.PAT.plaster}));
   H.rug=K.board(12,9,(x,w,h)=>{x.fillStyle='#7a1a22';x.fillRect(0,0,w,h);x.strokeStyle='#e8c070';x.lineWidth=.18;x.strokeRect(.4,.4,w-.8,h-.8);x.strokeStyle='#1a3a6a';x.lineWidth=.3;x.strokeRect(.9,.9,w-1.8,h-1.8);for(let i=0;i<8;i++){x.save();x.translate(w/2,h/2);x.rotate(i*PI/4);x.fillStyle=i%2?'#e8c070':'#2a5a8a';x.beginPath();x.ellipse(1.6,0,1.1,.45,0,0,7);x.fill();x.restore()}x.fillStyle='#e8c070';x.beginPath();x.arc(w/2,h/2,.6,0,7);x.fill()},{px:48,bright:.7});H.rug.rotation.x=-PI/2;H.rug.position.set(40,.09,0);g.add(H.rug);
   g.add(M([D(K.rbox(5.6,.9,5.6,.3),0x2a3a7a,[0,.2,0,0],{p:[40,.1,0]}),D(K.rbox(4.6,.12,4.6,.08),0x6a3a1a,[0,.9,0,0],{p:[40,.98,0]}),...[0,1,2,3].map(i=>D(K.rbox(1.6,.4,1.0,.2),[0xc8a040,0x8a2a2a,0x3a6a4a,0xc06a2a][i],[0,.2,0,0],{p:[40+[0,3.4,0,-3.4][i],.1,[3.4,0,-3.4,0][i]],r:[0,i%2?PI/2:0,0]}))],{pat:K.PAT.cloth}));
   const pm=[D(K.cyl(.9,.6,.25,24),0xd8c090,[0,.8,0,0],{p:[40,1.15,0]})];for(let i=0;i<4;i++){const a=i/4*PI*2+.4;pm.push(D(K.xf(K.ball(.3,16,12),{s:[1,.9,1]}),0xb8202a,[0,.7,0,0],{p:[40+Math.cos(a)*.45,1.5,Math.sin(a)*.45]}))}g.add(M(pm,{}));
   H.ppl3=[];[[38.6,2.7,[.4,-1]],[42.6,1.2,[-1,-.3]],[37.2,-1.4,[1,.4]]].forEach(([x,z,f],i)=>{const p=i==1?dad():i==2?grandma():mom();p.g.position.set(x,0,z);p.g.rotation.y=face(...f);p.g.scale.setScalar(.92);g.add(p.g);H.ppl3.push(p)});
   H.map3=live(4.4,2.6,(x,w,h,u)=>{paper(x,w,h,'#fffaf0','#2a5a8a');T2(x,'イラン',w/2,.45,.36,{c:'#2a5a8a',f:SERIF});T2(x,'「コルシ」',w/2,1.15,.5,{c:'#b3231c',f:SERIF});x.globalAlpha=u;T2(x,'低いテーブル＋下に暖房＋大きな布団',w/2,1.85,.2,{c:'#333'});x.globalAlpha=1},{bright:.66});H.map3.position.set(40,4.4,-4.85);g.add(H.map3);
   const t=taro();t.g.position.set(2.2,0,2.6);t.g.rotation.y=face(-.6,-1);g.add(t.g);H.t3=t;const t2=taro();t2.g.position.set(43.4,0,-1.6);t2.g.rotation.y=face(-1,.6);t2.g.scale.setScalar(.92);g.add(t2.g);H.t3b=t2},
  update(t){c.G.uP1.value.set(OX(3)+40,.6,0);const hk=ss(T('c6',-.5),T('c6',1.5),t);const fk=.9+.1*Math.sin(t*13);c.G.uC1.value.set(1.6*hk*fk,.6*hk*fk,.15*hk);
   H.map3.userData.set(ss(T('c4',3),T('c4',4.5),t));
   H.ppl3.forEach((p,i)=>p.set(t,{nod:Math.sin(t*1.2+i)*.04,arm:[{up:.6,bend:1},{up:.5,bend:1}],look:Math.sin(t*.4+i)*.2,happy:win(t,T('c7'),E('c7'),.5)*.6}));
   H.t3.set(t,{talk:talk('T'),happy:win(t,T('c2'),E('c2'),.2)*.7,arm:[{up:win(t,T('c2'),E('c2'),.2)*2.2,out:.3},{up:.3,bend:.4}],look:.2});
   H.t3b.set(t,{talk:talk('T'),sup:win(t,T('c5',-.1),E('c5',.4),.15,.3),arm:[{up:win(t,T('c5'),E('c5',.3),.2)*2.4,out:.3},{up:win(t,T('c8'),E('c8'),.2)*1.4,bend:1.2}],look:.3})}});
 // ===== 4 師走の町（夕方） =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:'sunset',shadow:{c:[0,1,0],r:16},build(g){g.add(K.ground(170,0xa8a090,0x847c6c,'stone',.3));
   for(let i=0;i<8;i++)for(const s of[1,-1]){const h=K.house(5,4,3+hash(i)*1.5,{wall:[0xf2e6cc,0xe8d8c0,0xd8dcd8][i%3],roof:[0x3a4250,0x5a3a2a,0x2a3a3a][i%3]});h.position.set(-21+i*6,0,s*7.5);h.rotation.y=s>0?PI:0;g.add(h)}
   for(let i=0;i<10;i++){const lx=-20+i*4.4;if(Math.abs(lx)<5)continue;const l=K.lantern(i%2?0xe8452c:0xf2b43a);l.scale.setScalar(.7);l.position.set(lx,3.4,(i%2?1:-1)*4.6);g.add(l)}
   H.walk=[];for(let i=0;i<6;i++){const p=[mom,dad,grandma,dad,mom,dad][i]();g.add(p.g);H.walk.push(p)}
   const mk=person({hat:'none',hairStyle:'bald',skin:0xf2c49a,shirt:0x2a2a2a,pants:0x2a2a2a,shoe:0x1a1a1a});g.add(mk.g);H.monk=mk;
   H.bd4=live(6.4,3.6,(x,w,h,n,q)=>{paper(x,w,h,'#fffaf0','#5a3a2a');T2(x,'「師走」の語源',w/2,.45,.36,{c:'#5a3a2a',f:SERIF});[['師馳す','お坊さんが走る'],['年果つ','年が果てる'],['四極','四季が果てる'],['為果つ','仕事をし終える']].forEach(([a,b],i)=>{if(i>=n)return;const X=.9+(i%2)*2.6,Y=1.25+(i>>1)*1.1;x.fillStyle=i?'#f2e6cc':'#ffe08a';x.fillRect(X-.4,Y-.38,2.4,.86);T2(x,a,X+.8,Y-.08,.3,{c:'#2a1a12',f:SERIF});T2(x,b,X+.8,Y+.27,.17,{c:'#5a4a3a'})});if(q>0){x.globalAlpha=q;T2(x,'どれも決め手なし',w/2,h-.3,.26,{c:'#b3231c'});x.globalAlpha=1}},{bright:.66});H.bd4.position.set(0,4.4,-4.2);H.bd4.rotation.y=.75;g.add(H.bd4);
   const t=taro({shirt:0xc04a3a});t.g.position.set(3,0,2.4);t.g.rotation.y=face(1,-.3);g.add(t.g);H.t4=t},
  update(t,lt){H.walk.forEach((p,i)=>{const sp=2.2+hash(i)*1.2,x=((lt*sp+i*9)%48)-24,z=(i%2?1.4:-1.6)+hash(i+3)*.6,dir=i%2?-1:1;p.g.position.set(dir*x,0,z);p.g.rotation.y=face(dir,0);p.set(lt+i,{walk:1.5})});
   const mx=((lt*3.4)%52)-26;H.monk.g.position.set(mx,0,0);H.monk.g.rotation.y=face(1,0);H.monk.set(lt,{walk:2,arm:[{up:.4,bend:1.2},{up:.4,bend:1.2}]});
   const n=t<T('d4',.5)?0:t<T('d5',.5)?1:t<T('d6',.3)?2:t<T('d6',2.8)?3:4;H.bd4.visible=t>T('d4',.3);H.bd4.userData.set(n,ss(T('d7',.3),T('d7',1),t));
   H.t4.set(t,{talk:talk('T'),sup:win(t,T('d3',-.1),E('d3',.4),.15,.3)*.7,arm:[{up:win(t,T('d2'),E('d2'),.2)*2.6,out:.2,bend:.2},{up:win(t,T('d8'),E('d8'),.2)*1.4,bend:1.3}],look:win(t,T('d1'),E('d1'),.5)*-.8})}});
 // ===== 5 デパートのお歳暮売り場 =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:'room',shadow:{c:[0,1,0],r:11},build(g){g.add(M([D(K.box(26,.1,20),0xd8d2c8,[0,.6,0,0],{p:[0,-.05,0]}),D(K.box(26,8,.3),0xf2ece0,[0,.05,0,0],{p:[0,4,-8]})],{pat:K.PAT.stone}));
   const L=[];for(let k=0;k<3;k++){const cx=-7+k*7;L.push(D(K.rbox(5,1.6,1.8,.06),0xffffff,[0,.6,0,0],{p:[cx,0,-3.4]}));for(let i=0;i<9;i++){const [c,r]=[[0xffffff,0xb3231c],[0xf2e0b0,0x2a5a8a],[0x2a4a3a,0xe8c070]][(i+k)%3];L.push(...giftBox(c,r,.9).map(q=>K.xf(q,{p:[cx-1.8+(i%3)*1.2+(i>2?.3:0),1.6+Math.floor(i/3)*.56,-3.4+(i%2)*.2]})))}}
   for(let i=0;i<5;i++)L.push(D(K.box(3.4,.12,.9),0xe8e0d0,[0,.4,0,0],{p:[-8+i*4,2.6,-7.5]}),...giftBox(0xb3231c,0xe8c070,1.1).map(q=>K.xf(q,{p:[-8+i*4,2.7,-7.4]})));g.add(M(L,{}));
   H.nos=live(3,4,(x,w,h,s)=>{x.fillStyle='#fffef8';x.fillRect(0,0,w,h);x.strokeStyle='#b3231c';x.lineWidth=.05;x.strokeRect(.1,.1,w-.2,h-.2);x.fillStyle='#b3231c';x.fillRect(w/2-.5,.9,1,.12);x.fillRect(w/2-.06,.4,.12,1);T2(x,s,w/2,2.55,s.length>3?.4:.62,{c:'#1a1a1a',f:SERIF});T2(x,'（のしの表書き）',w/2,3.6,.18,{c:'#777'})},{bright:.72});H.nos.position.set(-6.2,4.4,-7.7);g.add(H.nos);
   H.cal5=live(9,1.8,(x,w,h,n)=>{x.fillStyle='#1d3f66';x.fillRect(0,0,w,h);[['〜12月31日','お歳暮','#e8c070'],['松の内まで','御年賀','#e8735a'],['立春のころまで','寒中御見舞','#9cc4e0']].forEach(([a,b,cc],i)=>{if(i>=n)return;const X=.2+i*2.9;x.fillStyle=cc;x.fillRect(X,.25,2.7,1.3);T2(x,a,X+1.35,.6,.24,{c:'#1a1a1a'});T2(x,b,X+1.35,1.15,.36,{c:'#1a1a1a',f:SERIF});if(i<2)T2(x,'▶',X+2.82,.9,.22,{c:'#fff'})})},{bright:.72});H.cal5.position.set(2.4,5.6,-7.7);g.add(H.cal5);
   const st=person({hairStyle:'bun',hat:'none',shirt:0x1a2a4a,pants:0x1a2a4a});st.g.position.set(0,0,-5.2);st.g.rotation.y=face(0,1);g.add(st.g);H.st5=st;
   const t=taro({shirt:0x3a7a5a});t.g.position.set(2.4,0,1.8);t.g.rotation.y=face(-.5,-1);g.add(t.g);H.t5=t},
  update(t){const s=t<T('e4',1)?'お歳暮':t<T('e5',1)?'御年賀':'寒中御見舞';H.nos.userData.set(s);H.nos.visible=t>T('e1',1);const n=t<T('e3',.5)?1:t<T('e4',1)?1:t<T('e5',1)?2:3;H.cal5.userData.set(n);H.cal5.visible=t>T('e3',.3);
   H.st5.set(t,{nod:win(t,T('e6'),E('e6'),.3)*.1*Math.sin(t*4),arm:[{up:win(t,T('e4'),E('e5'),.4)*1.6,out:.3,bend:.3},{up:.3,bend:.6}]});
   H.t5.set(t,{talk:talk('T'),sup:win(t,T('e2',-.1),E('e2',.4),.15,.3),arm:[{up:win(t,T('e2'),E('e2',.3),.2)*2.6,out:.4},{up:win(t,T('e2'),E('e2',.3),.2)*2.6+win(t,T('e7'),E('e7'),.2)*2.4,out:.4}],happy:win(t,T('e7'),E('e7',.5),.2)*.8,hop:win(t,T('e7'),E('e7'),.1,.3)*.2*Math.abs(Math.sin((t-T('e7'))*7))})}});
 // ===== 6 コンサートホール（年末の第九） =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'studio',shadow:{c:[0,1,-4],r:14},build(g){H.h6={};hall(g,H.h6);
   H.bd6=live(6.4,3.4,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#2a3a5a');if(s=='five'){T2(x,'交響曲第5番「運命」',w/2,1.0,.4,{c:'#2a3a5a',f:SERIF});T2(x,'ジャジャジャジャーン♪',w/2,2.0,.36,{c:'#b3231c'})}else if(s=='jp'){T2(x,'日本の12月',w/2,.6,.34,{c:'#2a3a5a'});T2(x,'第九 約150公演',w/2,1.5,.56,{c:'#b3231c',f:SERIF});T2(x,'（2013年の記事より）',w/2,2.3,.2,{c:'#777'})}else if(s=='lz'){T2(x,'ドイツ・ライプツィヒ',w/2,.7,.34,{c:'#2a3a5a'});T2(x,'大みそかの第九',w/2,1.55,.5,{c:'#b3231c',f:SERIF});T2(x,'1918年から続く伝統',w/2,2.4,.28,{a:u})}else if(s=='47'){T2(x,'1947年12月',w/2,.7,.4,{c:'#2a3a5a'});T2(x,'日本交響楽団（今のN響）',w/2,1.5,.34);T2(x,'第九で大人気に',w/2,2.3,.36,{c:'#b3231c',a:u})}else if(s=='money'){T2(x,'合唱つき＝お客さんが多い',w/2,1.0,.34);T2(x,'→ 年越しの資金に？',w/2,1.9,.38,{c:'#b3231c',a:u});T2(x,'（ともいわれる）',w/2,2.6,.2,{c:'#777'})}},{bright:.66});H.bd6.position.set(9.4,5.2,-6);H.bd6.rotation.y=-.5;g.add(H.bd6);
   const t=taro();t.g.position.set(1.4,0,4.4);t.g.rotation.y=face(0,-1);g.add(t.g);H.t6=t},
  update(t,lt){c.G.uP1.value.set(OX(6),9,-4);c.G.uC1.value.set(1.1,1.0,.8);const h=H.h6;h.cond.set(t,{arm:[{up:2.2+Math.sin(t*4)*.5,out:.3,bend:.3},{up:2+Math.sin(t*4+1)*.4,out:.3,bend:.4}],look:Math.sin(t*.7)*.3});h.choir.position.y=0;h.notes.userData.fall(lt,V3(0,6,-4),[16,8,8],-.6);
   const s=t<T('f3',-.1)?'':t<T('f4')?'five':t<T('f6')?'jp':t<T('f7')?'lz':t<T('f8')?'47':'money';H.bd6.visible=s!='';if(s)H.bd6.userData.set(s,s=='lz'?ss(T('f6',2),T('f6',3),t):s=='47'?ss(T('f7',5),T('f7',6.5),t):ss(T('f8',2.5),T('f8',4),t));
   H.t6.set(t,{talk:talk('T'),arm:[{up:win(t,T('f2'),E('f2',.3),.2)*(2.2+Math.sin(t*12)*.4),out:.2,bend:.4},{up:win(t,T('f2'),E('f2',.3),.2)*(2.2+Math.sin(t*12+1)*.4),out:.2,bend:.4}],sup:win(t,T('f3'),E('f3'),.2)*.5,look:win(t,T('f9'),E('f9'),.3)*.4,happy:win(t,T('f9'),E('f9'),.3)*.6})}});
 // ===== 7 1918年・板東俘虜収容所 =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'morning',shadow:{c:[0,1,0],r:16},build(g){g.add(K.ground(170,0xa8a070,0x7a7a4a,'grass',.6));
   for(let i=0;i<4;i++){const b=K.house(14,4,2.8,{wall:0x8a7458,roof:0x3a3430});b.position.set(-10+(i%2)*20,0,-10-Math.floor(i/2)*8);g.add(b)}
   const F=[];for(let i=0;i<40;i++)F.push(D(K.cyl(.06,.06,1.6,6),0x6a5a40,[0,.1,0,0],{p:[-30+i*1.5,.8,9]}));F.push(D(K.box(60,.06,.06),0x6a5a40,[0,.1,0,0],{p:[0,1.3,9]}));g.add(M(F,{pat:K.PAT.wood}));
   const m=K.mountain(70,26);m.position.set(30,-2,-120);g.add(m);for(let i=0;i<6;i++){const t=K.tree(5+hash(i)*2,0x3f6a3a,0x6a9a4a,i);t.position.set(-24+i*9,0,-24-hash(i)*4);g.add(t)}
   g.add(M([D(K.box(10,.5,5),0x6a5034,[0,.2,0,0],{p:[0,.25,-2]})],{pat:K.PAT.wood}));
   H.sold=[];for(let i=0;i<9;i++){const s=person({hat:'cap',cap:0x4a5a44,band:0x2a3424,shirt:0x5a6a4e,pants:0x4a5440,shoe:0x2a2a24,skin:0xf6d0b0,hair:[0xc8a860,0x6a4a2a,0x2a1a12][i%3]});const row=i<5?0:1;s.g.position.set(-3.6+(i%5)*1.8+(row?.9:0),.5,-1+(row?-2.2:0));s.g.rotation.y=face(0,1);g.add(s.g);let ins=null;if(i<4){ins=violin(1);g.add(ins)}else if(i==4){ins=cello();g.add(ins)}H.sold.push([s,ins])}
   H.bd7=live(5.6,3,(x,w,h,s,u)=>{paper(x,w,h,'#f6ecd4','#5a4a2a');if(s=='p'){T2(x,'板東俘虜収容所',w/2,.8,.5,{c:'#3a2a1a',f:SERIF});T2(x,'徳島県（今の鳴門市）',w/2,1.6,.3);T2(x,'第一次世界大戦のドイツ兵捕虜',w/2,2.3,.26,{c:'#5a4a2a',a:u})}else{T2(x,'1918年6月1日',w/2,.8,.5,{c:'#b3231c',f:SERIF});T2(x,'第九 日本で初めて全楽章を演奏',w/2,1.65,.3);T2(x,'合唱もソリストも男性だけ',w/2,2.35,.28,{c:'#5a4a2a',a:u})}},{bright:.62});H.bd7.position.set(0,4.6,-7.4);g.add(H.bd7);
   const t=taro({shirt:0xc04a3a});t.g.position.set(5.6,0,5.4);t.g.rotation.y=face(-.6,-1);g.add(t.g);H.t7=t},
  update(t,lt){const play=ss(T('g6',-.3),T('g6',.5),t)+(t<T('g5')?ss(T('g5',-2),T('g5'),t)*0:0)+win(t,T('g5'),E('g5'),.5)*.6;
   H.sold.forEach(([s,ins],i)=>{const p=cl(play);const bow=Math.sin(lt*6+i)*.3*p;s.set(lt+i*.3,{arm:ins?[{up:1.3+bow,out:.5,bend:.8},{up:2.0,out:-.1,bend:1.4}]:[{up:.2,bend:.3},{up:.2,bend:.3}],talk:ins?0:p*(.5+.5*Math.sin(lt*5+i)),nod:p*Math.sin(lt*3+i)*.05,look:ins?.4:0});if(ins){const pp=s.g.position;if(i<4){ins.position.set(pp.x+.3,pp.y+1.85,pp.z+.25);ins.rotation.set(0,PI/2,.5)}else{ins.position.set(pp.x+.4,pp.y,pp.z+.5);ins.rotation.set(0,0,0)}}});
   const s=t<T('g6')?'p':'d';H.bd7.visible=t>T('g3',1);H.bd7.userData.set(s,s=='p'?ss(T('g4',.5),T('g4',2),t):ss(T('g7',.3),T('g7',1.5),t));
   H.t7.set(t,{talk:talk('T'),sup:win(t,T('g2',-.1),E('g2',.4),.15,.3),arm:[{up:win(t,T('g2'),E('g2',.3),.2)*1.6,out:.3,bend:.6},{up:win(t,T('g8'),E('g8'),.2)*2.2,out:.3}],look:.3})}});
 // ===== 8 ホール・第4楽章 =====
 scenes.push({from:S('h1'),to:S('i1'),origin:[OX(8),0,0],sky:'studio',shadow:{c:[0,1,-4],r:14},build(g){H.h8={};hall(g,H.h8);
   H.bd8=live(10,2.2,(x,w,h,p,q)=>{x.fillStyle='#1d2a44';x.fillRect(0,0,w,h);const Wd=[.24,.17,.25,.34];let X=.3;Wd.forEach((r,i)=>{const ww=(w-.6)*r;x.fillStyle=i==3?(q>0?'#e8a020':'#5a7aa8'):'#5a7aa8';x.fillRect(X,.5,ww-.08,.8);T2(x,`第${i+1}楽章`,X+ww/2,.9,.3,{c:'#fff'});if(i==3&&q>0){x.globalAlpha=q;T2(x,'♪ 合唱はここだけ',X+ww/2,1.7,.3,{c:'#ffe08a'});x.globalAlpha=1}X+=ww});x.fillStyle='#ff6a5a';x.fillRect(.3+(w-.6)*p-.04,.35,.08,1.1);if(q<=0){T2(x,'オーケストラだけ',.3+(w-.6)*.33,1.7,.28,{c:'#cfe2ff'})}},{bright:.75,px:160});H.bd8.position.set(0,8.6,-11.9);g.add(H.bd8);
   H.bd8b=live(4.6,2.4,(x,w,h)=>{paper(x,w,h,'#fffaf0','#2a3a5a');T2(x,'「歓喜の歌」',w/2,.8,.5,{c:'#b3231c',f:SERIF});T2(x,'詩：シラー（ドイツの詩人）',w/2,1.7,.28)},{bright:.66});H.bd8b.position.set(9.4,5,-6);H.bd8b.rotation.y=-.5;g.add(H.bd8b);H.bd8b.userData.set(1);
   const t=taro();t.g.position.set(1.4,0,4.4);t.g.rotation.y=face(0,-1);g.add(t.g);H.t8=t},
  update(t,lt){const h=H.h8;c.G.uP1.value.set(OX(8),9,-6);const p=ss(T('h4',1),T('h5',1),t)*.66+ss(T('h6',-1),T('h6',.5),t)*.34;const q=ss(T('h3',1.5),T('h3',2.5),t)*(1-ss(T('h4',.5),T('h4',1),t))+ss(T('h5',2),T('h5',3),t);
   H.bd8.userData.set(p*.9+.05*(t>T('h3',2)?1:0),cl(q));const sing=ss(T('h6',-.5),T('h6',.8),t);c.G.uC1.value.set(.8+sing*.6,.8+sing*.5,.7+sing*.2);h.choir.position.y=-.6+sing*.6+Math.sin(lt*3)*.02*sing;h.notes.visible=sing>.1||t<T('h3');h.notes.userData.fall(lt,V3(0,6,-6),[16,8,8],-.6-sing);
   h.cond.set(t,{arm:[{up:2.2+Math.sin(t*4)*.5*(1+sing),out:.3+sing*.4,bend:.3},{up:2+Math.sin(t*4+1)*.4*(1+sing),out:.3+sing*.4,bend:.4}],look:Math.sin(t*.7)*.3});H.bd8b.visible=t>T('h6',.3);
   H.t8.set(t,{talk:talk('T'),sup:win(t,T('h3',-.1),E('h3',.4),.15,.3)*.5,arm:[{up:win(t,T('h7'),E('h7',.3),.2)*2.6,out:.3},{up:win(t,T('h2'),E('h2'),.2)*1.3+win(t,T('h7'),E('h7',.3),.2)*2.6,bend:.6,out:.3}],happy:win(t,T('h7'),E('h7'),.2)*.8})}});
 // ===== 9 夜の役所（御用納め） → 10 法律 =====
 scenes.push({from:S('i1'),to:S('j4'),origin:[OX(9),0,0],sky:'night',shadow:{c:[0,1,0],r:16},build(g){office(g,1);const nt=notice();nt.position.set(0,1.6,-1.85);g.add(nt);
   for(let i=0;i<4;i++){const l=M([D(K.cyl(.08,.1,4.4,8),0x3a3a3a,[0,.4,0,0],{p:[0,2.2,0]}),D(K.ball(.3,12,8),0xfff0c0,[1.4,0,0,0],{p:[0,4.5,0]})]);l.position.set([-12,-6.5,6.5,12][i],0,4);g.add(l)}
   H.bd9=live(6.4,3.2,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#2a3a5a');if(s=='w'){T2(x,'年内の最後の仕事',w/2,.5,.28,{c:'#555'});T2(x,'御用納め',w*.27,1.5,.52,{c:'#b3231c',f:SERIF});T2(x,'役所',w*.27,2.3,.32);T2(x,'仕事納め',w*.73,1.5,.52,{c:'#2a5a8a',f:SERIF});T2(x,'会社など',w*.73,2.3,.32);x.globalAlpha=u;T2(x,'「御用」＝ 公の仕事',w/2,2.85,.24,{c:'#b3231c'});x.globalAlpha=1}else{T2(x,'国の役所の御用納め',w/2,.55,.3,{c:'#555'});T2(x,'12月28日',w/2,1.45,.7,{c:'#b3231c',f:SERIF});T2(x,'土日なら その前の金曜日',w/2,2.4,.3,{a:u})}},{bright:.66});H.bd9.position.set(-5.4,3.4,-1.4);g.add(H.bd9);
   const t=taro({shirt:0x2a4a8a});t.g.position.set(3,0,2.6);t.g.rotation.y=face(-1,.4);g.add(t.g);H.t9=t},
  update(t){c.G.uP1.value.set(OX(9),4,2);c.G.uC1.value.set(.7,.6,.4);const s=t<T('i6')?'w':'d';H.bd9.visible=t>T('i4',.3)&&t<S('j1')+.1;H.bd9.userData.set(s,s=='w'?ss(T('i5',.3),T('i5',1.5),t):ss(T('i6',4),T('i6',5),t));
   H.t9.set(t,{talk:talk('T'),sup:win(t,T('j2',-.1),E('j2',.4),.15,.3)*.6+win(t,T('i7'),E('i7'),.2)*.4,arm:[{up:win(t,T('i2'),E('i2'),.2)*1.4+win(t,T('j2'),E('j2'),.2)*1.8,out:.3,bend:.5},{up:win(t,T('i7'),E('i7'),.2)*1.3,bend:1.3}],look:win(t,T('i4'),E('i6'),.5)*-.5})}});
 scenes.push({from:S('j4'),to:S('z1'),origin:[OX(10),0,0],sky:'studio',shadow:{c:[0,1,0],r:12},build(g){g.add(M([D(K.xf(K.cyl(7,7.2,.3,64),{p:[0,-.15,0]}),0x2a4a86,[0,.8,0,0])]));
   H.law=live(7,5,(x,w,h,n,hl)=>{x.fillStyle='#fffef6';x.fillRect(0,0,w,h);x.strokeStyle='#3a3a3a';x.lineWidth=.04;x.strokeRect(.15,.15,w-.3,h-.3);T2(x,'行政機関の休日に関する法律',w/2,.6,.36,{c:'#1a1a1a',f:SERIF});T2(x,'第1条',.9,1.35,.32,{c:'#1a1a1a',f:SERIF,al:'left'});
     const it=['一　日曜日及び土曜日','二　国民の祝日に関する法律に規定する休日','三　12月29日から翌年の1月3日までの日'];it.forEach((s,i)=>{if(i>=n)return;if(i==2&&hl>0){x.fillStyle=`rgba(255,220,90,${.85*hl})`;x.fillRect(.6,2.15+i*.75-.3,w-1.2,.6)}T2(x,s,.9,2.15+i*.75,.27,{c:'#1a1a1a',al:'left',f:SERIF})});T2(x,'（要約）',w-.5,h-.35,.16,{c:'#888',al:'right'})},{bright:.72,px:200});H.law.position.set(-1.6,3.6,-1);g.add(H.law);
   H.yr=live(9,2.4,(x,w,h,n)=>{x.fillStyle='#1d3f66';x.fillRect(0,0,w,h);x.strokeStyle='#e8c070';x.lineWidth=.08;x.beginPath();x.moveTo(.6,1.3);x.lineTo(w-.6,1.3);x.stroke();[['1873年','明治6年 太政官の達し'],['1988年','今の法律'],['2026年','今年も同じ6日間']].forEach(([a,b],i)=>{if(i>=n)return;const X=1.2+i*3.3;x.fillStyle='#e8c070';x.beginPath();x.arc(X,1.3,.16,0,7);x.fill();T2(x,a,X,.7,.36,{c:'#fff',f:SERIF});T2(x,b,X,1.85,.22,{c:'#e4f2fa'})})},{bright:.75,px:160});H.yr.position.set(0,3.6,-1.2);g.add(H.yr);
   H.city=live(4.6,2.6,(x,w,h)=>{paper(x,w,h,'#fffaf0','#2a5a3a');T2(x,'市役所・町村役場',w/2,.55,.32,{c:'#2a5a3a'});T2(x,'地方自治法にもとづく',w/2,1.2,.28);T2(x,'それぞれの条例',w/2,1.75,.4,{c:'#b3231c',f:SERIF});T2(x,'多くは 12/29〜1/3',w/2,2.25,.24)},{bright:.66});H.city.position.set(5.2,3.2,-.2);H.city.rotation.y=-.45;g.add(H.city);H.city.userData.set(1);
   const t=taro({shirt:0x2a4a8a});t.g.position.set(4.8,0,2.8);t.g.rotation.y=face(-1,.3);g.add(t.g);H.t10=t},
  update(t){const n=t<T('j5',2.5)?0:t<T('j5',4)?1:t<T('j5',6)?2:3;H.law.userData.set(n,ss(T('j5',7),T('j5',8.5),t));H.law.visible=t<T('j8');H.city.visible=t>T('j7',.3)&&t<T('j8');
   const m=t<T('j8',2)?0:t<T('j9')?1:t<T('j9',3.5)?2:3;H.yr.userData.set(m);H.yr.visible=t>T('j8');
   H.t10.set(t,{talk:talk('T'),sup:win(t,T('j6',-.1),E('j6',.4),.15,.3)*.8,arm:[{up:win(t,T('j6'),E('j6',.3),.2)*2.4+win(t,T('j10'),E('j10',.4),.2)*2.8,out:.3},{up:win(t,T('j10'),E('j10',.4),.2)*2.8,out:.3}],look:.3,hop:win(t,T('j10'),E('j10'),.1,.3)*.25*Math.abs(Math.sin((t-T('j10'))*7))})}});
 // ===== 11 まとめ 夜の家 =====
 scenes.push({from:S('z1'),to:99999,origin:[OX(11),0,0],sky:'night',shadow:{c:[0,1,0],r:14},build(g){g.add(K.ground(170,0x5a6a4a,0x3a4a34,'grass',1));const h=K.house(10,5,4,{wall:0xf2e6cc,roof:0x3a4250});h.position.set(0,0,-4);g.add(h);
   g.add(M([D(K.box(4.4,2.6,.1),0xffe2a0,[1,.2,0,0],{p:[0,1.9,-1.42]})]));for(let i=0;i<8;i++){const t=K.tree(4+hash(i)*2,0x1c2a24,0x2c3a34,i);t.position.set(-16+i*4.4,0,-12-hash(i)*4);g.add(t)}
   H.sn=K.petals(120,0xffffff);g.add(H.sn);
   const t=taro();t.g.position.set(1.4,0,1.2);g.add(t.g);H.t11=t;const m=mom();m.g.position.set(-1.6,0,.6);m.g.rotation.y=face(1,.4);g.add(m.g);H.m11=m},
  update(t,lt){c.G.uP1.value.set(OX(11),2,0);c.G.uC1.value.set(1.4,1.1,.6);H.sn.userData.fall(lt,V3(0,5,1),[16,9,12],.5);
   H.t11.g.rotation.y=face(-.3,1);H.t11.set(t,{talk:talk('T'),happy:.6,hop:win(t,T('z2'),E('z2'),.1,.3)*.3*Math.abs(Math.sin((t-T('z2'))*7)),arm:[{up:win(t,T('z2'),E('z2',.6),.2)*2.8,out:.2},{up:win(t,T('z3'),END,.4)*2.2,out:.5,bend:.2}]});H.m11.set(t,{nod:Math.sin(t*1.2)*.05,arm:[{up:win(t,T('z3'),END,.4)*1.8,out:.4},null]})}});
 // ===== カメラ =====
 const cam=[],cuts=[];const k=(t,...v)=>cam.push([t,...v]);const kc=(t,...v)=>{cuts.push(t);k(t,...v)};const X=i=>OX(i);
 // 0 役所の前
 k(0,96,22,26,0,4,-3,44);k(T('o1',2),90,10,15,1.5,2.6,-1,42);kc(T('o2',-.15),150,6,7,3.4,1.8,2.6,40);kc(T('o3',-.15),95,6,7,0,1.8,-1.8,38);k(T('o3',5),110,10,11,1,2,0,42);k(T('o4'),160,6,6.5,3.4,1.7,2.6,40);k(E('o5',.6),88,30,22,0,3,-2,46);
 // 1 台所
 kc(S('a1'),92,12,13,X(1)-.5,2.8,-3,42);k(E('a1'),86,10,9,X(1)+.5,2.6,-2.5,40);kc(T('a2',-.15),165,6,6.5,X(1)+3.2,1.8,0,40);kc(T('a3',-.15),96,6,6,X(1)-3,4.4,-4.6,38);k(T('a4',2),88,4,4.6,X(1)-3,4.4,-4.6,36);k(T('a4',5),70,8,7,X(1)+3.6,4.3,-5.4,38);k(T('a5'),100,18,4.4,X(1)+1.8,2.2,-4.6,34);k(E('a5'),86,16,4,X(1)+1.8,2.2,-4.6,34);kc(T('a6',-.15),168,6,6,X(1)+3.2,1.8,0,40);kc(T('a7',-.15),92,10,8.5,X(1)-2,3.4,-4,40);k(T('a8',1),80,14,12,X(1),2.6,-2,44);k(T('a9'),195,6,6.4,X(1)+3.2,1.8,0,40);k(E('a9',.8),185,8,7.5,X(1)+2.6,1.9,-.4,42);
 // 2 窓
 kc(S('b1'),90,6,16,X(2),2.4,-2,44);k(T('b1',3),94,4,10,X(2),2.2,-1.4,40);kc(T('b2',-.15),10,6,6.5,X(2)+3.4,1.8,.8,40);kc(T('b3',-.15),92,8,12,X(2),4,-1.4,44);k(T('b5'),96,4,7.5,X(2)-.2,2,-1.4,38);k(T('b6'),84,4,6.4,X(2)-.6,1.9,-1.4,36);k(T('b7'),100,16,14,X(2),3,-1,44);kc(T('b8',-.15),18,6,6,X(2)+3.4,1.8,.8,40);kc(T('b9',-.15),94,6,7,X(2)+.6,1.8,-1,40);k(E('b9',.8),80,10,10,X(2)+.6,2,-1,42);
 // 3 こたつ → コルシ
 kc(S('c1'),94,16,11,X(3),1.4,0,42);k(T('c1',3),80,22,8,X(3),1,0,40);kc(T('c2',-.15),200,10,6,X(3)+2,1.6,2.2,40);kc(T('c3',-.15),100,20,10,X(3),1.2,0,42);kc(T('c4',-.15),90,10,14,X(3)+40,2.8,-1,44);k(T('c4',3),94,8,9,X(3)+40,3.6,-3,40);k(T('c5'),130,8,6,X(3)+42.6,1.8,-1.2,40);k(T('c6'),84,26,7,X(3)+40,.8,0,40);k(T('c7'),100,14,12,X(3)+40,1.6,0,44);k(T('c8'),125,8,6,X(3)+42.6,1.8,-1.2,40);kc(T('c9',-.15),210,12,9,X(3)+1.2,1.6,1.6,42);k(E('c9',.8),195,8,7,X(3)+1.8,1.6,2,40);
 // 4 師走の町
 kc(S('d1'),10,8,22,X(4),2.4,0,44);k(T('d1',3),16,5,15,X(4)-2,2,0,42);k(T('d2'),14,6,6.5,X(4)+3,1.8,2.4,40);k(T('d3'),8,10,16,X(4),3,0,44);k(T('d4'),46,6,10,X(4),4.2,-4.2,40);k(T('d5'),40,4,9,X(4)-.6,4.2,-4.2,38);k(T('d6'),50,4,9,X(4)+.4,4.2,-4.2,38);k(T('d7'),44,8,10.5,X(4),4,-4.2,40);k(T('d8'),18,6,6.5,X(4)+3,1.8,2.4,40);k(T('d9'),172,10,22,X(4)-4,2.4,0,46);k(E('d9',.8),178,8,18,X(4)-6,2.2,0,46);
 // 5 デパート
 kc(S('e1'),90,12,16,X(5),3,-3,44);k(T('e1',2.5),92,6,9,X(5),4.4,-6,40);kc(T('e2',-.15),210,6,6.4,X(5)+2.4,1.8,1.8,40);kc(T('e3',-.15),96,10,11,X(5),3.6,-4,42);k(T('e4'),94,4,8,X(5)-6.2,4.4,-7.7,38);k(T('e5'),86,4,10,X(5)-1.6,5,-7.7,42);k(T('e6'),110,12,10,X(5)-1,2.4,-3.4,42);kc(T('e7',-.15),215,6,6.4,X(5)+2.4,1.8,1.8,40);kc(T('e8',-.15),80,14,18,X(5),3,-3,46);k(E('e8',.8),95,10,14,X(5),3,-3,44);
 // 6 ホール
 kc(S('f1'),90,8,26,X(6),3.4,-4,46);k(T('f1',3),88,14,16,X(6),3,-6,44);kc(T('f2',-.15),300,8,5.6,X(6)+1.4,2,4.4,40);kc(T('f3',-.15),70,6,9,X(6)+9,5,-6,40);k(T('f4'),92,22,18,X(6),3,-6,46);k(T('f5'),74,6,10,X(6)+9,5,-6,40);k(T('f6'),66,6,10,X(6)+9,5,-6,40);k(T('f7'),100,10,14,X(6)+2,3,-7,44);k(T('f7',6),72,6,10,X(6)+9,5,-6,40);k(T('f8'),84,4,12,X(6)+5,4,-6,42);kc(T('f9',-.15),290,8,5.6,X(6)+1.4,2,4.4,40);kc(T('f10',-.15),90,4,20,X(6),3,-6,44);k(E('f10',.8),90,2,14,X(6),2.6,-6,42);
 // 7 板東
 kc(S('g1'),96,18,28,X(7),3,-6,46);k(T('g1',4),90,10,18,X(7),2.6,-4,44);kc(T('g2',-.15),225,6,6,X(7)+5.6,1.8,5.4,40);kc(T('g3',-.15),92,6,11,X(7),4.6,-7.4,40);k(T('g4'),100,8,14,X(7),3,-3,44);k(T('g5'),80,6,9,X(7),2.4,-1.6,42);k(T('g6'),94,4,10,X(7),4.6,-7,40);k(T('g6',3),120,8,8,X(7)-1,2.2,-1.4,42);k(T('g7'),88,12,10,X(7),4.4,-7,40);kc(T('g8',-.15),230,6,6,X(7)+5.6,1.8,5.4,40);kc(T('g9',-.15),96,16,24,X(7),3,-4,46);k(E('g9',.8),92,20,30,X(7),3,-4,48);
 // 8 第4楽章
 kc(S('h1'),90,6,22,X(8),4,-6,46);kc(T('h2',-.15),295,8,5.6,X(8)+1.4,2,4.4,40);kc(T('h3',-.15),92,4,14,X(8),6.6,-10,42);k(T('h4'),88,2,13,X(8),8,-11.5,40);k(T('h5'),94,8,14,X(8),4,-8,44);k(T('h6'),90,14,18,X(8),4,-8,46);k(T('h6',3),70,6,10,X(8)+9,5,-6,40);kc(T('h7',-.15),305,8,5.6,X(8)+1.4,2,4.4,40);kc(T('h8',-.15),90,6,24,X(8),4,-4,46);k(E('h8',.8),90,4,30,X(8),4,-2,48);
 // 9 夜の役所
 kc(S('i1'),92,14,22,X(9),3.4,-2,46);kc(T('i2',-.15),150,6,6.5,X(9)+3,1.8,2.6,40);kc(T('i4',-.15),90,6,9,X(9)-5.4,3.4,-1.4,40);k(T('i5'),84,4,8,X(9)-5.4,3.4,-1.4,38);k(T('i6'),96,6,8.5,X(9)-5.4,3.4,-1.4,40);kc(T('i7',-.15),158,6,6.5,X(9)+3,1.8,2.6,40);kc(T('i8',-.15),90,10,14,X(9),2.4,-1.6,44);k(T('j1'),92,4,9,X(9),1.8,-1.6,40);kc(T('j2',-.15),145,6,6.5,X(9)+3,1.8,2.6,40);kc(T('j3',-.15),96,4,4.4,X(9),1.6,-1.8,34);
 // 10 法律
 kc(S('j4'),90,8,12,X(10),3.4,-1,44);k(T('j5'),92,4,10.5,X(10)-1.6,3.6,-1,40);k(T('j5',6),88,2,9,X(10)-1.4,3.4,-1,38);kc(T('j6',-.15),150,6,6.4,X(10)+4.8,1.8,2.8,40);kc(T('j7',-.15),70,4,8,X(10)+5,3.2,-.2,40);k(T('j8'),90,6,13,X(10),3.6,-1.2,44);k(T('j9'),92,4,14,X(10),3.6,-1.2,44);kc(T('j10',-.15),155,8,7,X(10)+4.8,1.8,2.8,40);k(E('j10',.8),90,12,12,X(10),2.6,0,44);
 // 11 まとめ
 kc(S('z1'),90,6,14,X(11),2,-1,42);k(T('z1b'),84,8,10,X(11),2,-.4,42);k(T('z2'),74,6,8,X(11)+.4,1.9,.6,40);k(T('z3'),88,10,10,X(11),2.2,-.6,42);k(END,96,28,30,X(11),9,-3,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('a4',.5),E('a4'),'換気扇の油汚れ','',()=>W2(1,-3,4.4,-4.1),90,1],[T('c4',1),E('c4'),'コルシ','イラン',()=>W2(3,40,1,2.6),110,-1],[T('c1',1),E('c1'),'こたつ','',()=>W2(3,0,.9,2.4),100,1],[T('d1',3),E('d1'),'お坊さん','',()=>H.monk.g.position.clone().add(V3(OX(4),2.6,0)),100,1],[T('f1',1),E('f1'),'第九','ベートーヴェン 交響曲第9番',()=>W2(6,0,4,-9),100,1],[T('h3',1),E('h3',.3),'合唱団','',()=>W2(8,0,3.6,-9.5),90,1]];
 const titles=[[T('o3',3.6),E('o3',.4),'年末の当たり前','本当？ウソ？ 10個確かめる',250]];
 const TAG=[['a1','1つ目','大掃除は夏？'],['b1','2つ目','窓ふきは晴れの日？'],['c1','3つ目','こたつは日本だけ？'],['d1','4つ目','師走の語源'],['e1','5つ目','お歳暮が遅れたら'],['f1','6つ目','年末の第九'],['g1','7つ目','第九の日本初演'],['h1','8つ目','第九の合唱'],['i1','9つ目','仕事納めと御用納め'],['j1','10個目','役所の休みと法律'],['z1','','']];
 const VD=[['a3','hon'],['b3','uso'],['c3','uso'],['d3','q'],['e3','uso'],['f4','uso'],['g3','hon'],['h3','uso'],['i3','half'],['j3','hon']];
 function hud(x,t){for(let i=0;i<TAG.length-1;i++){const a=T(TAG[i][0],-.1),b=T(TAG[i+1][0],-.3);const b2=TAG[i][0]=='i1'?T('j1',-.3):b;if(t>a&&t<b2){const kk=win(t,a,b2,.3,.3);tx(x,TAG[i][1],64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,TAG[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  for(const[id,kd]of VD){const a=T(id,-.05),b=E(id,1.2);if(t>a&&t<b)verdict(x,1640,300,kd,win(t,a,b,.15,.4),t-a)}
  if(t>S('c1')&&t<S('d1')&&t>T('c4',-.2))tx(x,'※家具の形はイメージです',1856,1060,22,{al:'right',a:.8});
  if(t>S('j4')&&t<T('j8'))tx(x,'※条文は一部を要約しています',1856,1060,22,{al:'right',a:.8});
  if(t<S('a1')||(t>S('i1')&&t<S('j4')))tx(x,'※架空の役所です',1856,1060,22,{al:'right',a:.8})}
 function hudV(x,t){for(const[id,kd]of VD){const a=T(id,-.05),b=E(id,1.2);if(t>a&&t<b)verdict(x,880,700,kd,win(t,a,b,.15,.4),t-a,.9)}}
 function thumb(x){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,1920,1080);tx(x,'年末の当たり前',960,250,140,{al:'center',w:700,f:SERIF,st:24,c:'#fff'});tx(x,'半分ウソ！？',960,450,170,{al:'center',w:700,f:SERIF,st:26,c:'#ffdc6b'});tx(x,'役所の休みは法律で決まってる？',960,1000,58,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
