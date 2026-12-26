// 12/27 映画版「正月飾りを10のステップで深掘り」 12/29の夕方 → 12/13にさかのぼり → 年神様を迎えて送るまで
import * as K from 'film/props.js';import {person} from 'film/taro.js';import {hash,ss,mix,win,cl,V3} from 'film/core.js';import {tx} from 'film/hudkit.js';import JP from './jp.json';
const PI=Math.PI,{THREE}=K;
const face=(dx,dz)=>Math.atan2(-dz,dx);
const D=(g,c,m=[0,.25,0,0],q)=>K.deco(K.xf(g,q||{}),[c,m]);const M=(L,o)=>K.mesh(K.merge(L),K.mat(o));
const SANS='"Noto Sans CJK JP"',SERIF='"Noto Serif CJK JP"';
function T2(x,s,X,Y,sz,o={}){x.save();x.font=`${o.w||700} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'center';x.textBaseline='middle';if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'#fff';x.strokeText(s,X,Y)}x.fillStyle=o.c||'#222';x.globalAlpha*=o.a??1;x.fillText(s,X,Y);x.restore()}
function paper(x,w,h,c='#fbf4e2',e='#7a4a2a'){x.fillStyle=c;x.beginPath();x.roundRect(.04,.04,w-.08,h-.08,.12);x.fill();x.lineWidth=.06;x.strokeStyle=e;x.stroke()}
function live(w,h,draw,o){const b=K.board(w,h,draw,o);let last='';b.userData.set=(...a)=>{const k=JSON.stringify(a.map(v=>typeof v=='number'?Math.round(v*60)/60:v));if(k!=last){last=k;b.userData.redraw(...a)}};return b}
// ---- 小物 ----
// 年神様のしるし（光の玉）
function orb(){const g=new THREE.Group();g.add(M([D(K.ball(.28,24,16),0xfff0b0,[1,.1,0,0])]));const r=M([D(K.ball(.5,24,16),0xffd870,[.45,0,0,0])]);r.scale.setScalar(.9);g.add(r);g.userData.r=r;return g}
function shide(n=1){const L=[];for(let i=0;i<4;i++)L.push(D(K.box(.16,.2,.02),0xfbfbf6,[.05,.1,0,0],{p:[(i%2?.06:-.06),-.12-i*.19,0]}));return L}
function rope(a,b,sag,r=.12,col=0xd9c27a){const P=[];for(let i=0;i<=8;i++){const u=i/8;P.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-Math.sin(u*PI)*sag,mix(a[2],b[2],u)])}return K.deco(K.tube(P,u=>r*(1-.35*Math.pow(Math.abs(u-.5)*2,2)),12,80),(p,n)=>[K.lerpC(col,0xb89a50,.5+.5*Math.sin(p.x*9+p.y*9+Math.atan2(n.y,n.z)*2)),[0,.2,0,0]])}
function daidai(s=1){return[D(K.xf(K.ball(.3*s,24,18),{s:[1,.9,1]}),0xf28a1c,[.04,.6,0,0]),D(K.xf(K.ball(.12*s,10,8),{s:[1.6,.12,.7]}),0x2f6a35,[0,.4,0,0],{p:[.1*s,.28*s,0],r:[0,0,.4]})]}
function fern(s=1){const L=[];for(const sd of[1,-1])L.push(K.xf(K.deco(K.xf(K.ball(.5*s,20,10),{s:[1.5,.06,.5]}),(p,n)=>[n.y>0?0x3f7a35:0xeef0e6,[0,.3,0,0]]),{p:[sd*.65*s,0,0],r:[0,0,sd*-.25]}));return L}
function leaf(len,col,s=1,flat){return K.deco(K.xf(K.ball(.5,16,8),{s:flat?[len*s,.05*s,.3*s]:[len*s,.3*s,.05*s]}),[col,[0,.4,0,0]])}
function kazari(){// しめ飾り
 const L=[];L.push(K.deco(K.tube([[-1,0,0],[-.5,.15,0],[0,.2,0],[.5,.15,0],[1,0,0]],.16,10,60),(p,n)=>[K.lerpC(0xe2cf8a,0xb89a50,.5+.5*Math.sin(p.x*14+Math.atan2(n.y,n.z)*2)),[0,.2,0,0]]));
 L.push(...fern(.6).map(g=>K.xf(g,{p:[0,.05,.12]})));L.push(...daidai(.9).map(g=>K.xf(g,{p:[0,.05,.32]})));
 for(let i=0;i<5;i++)L.push(K.xf(leaf(1.4,0x2f5a2e,.5,1),{p:[(i-2)*.18,-.25,.18],r:[0,PI/2,PI/2+(i-2)*.25]}));
 for(const x of[-.7,.7])L.push(...shide().map(g=>K.xf(g,{p:[x,-.05,.08]})));
 for(let i=0;i<9;i++)L.push(D(K.cyl(.012,.012,.8,4),0xd9c27a,[0,.2,0,0],{p:[-.3+i*.075,-.5,.02]}));
 return M(L)}
function bronze(r=1){return M([D(K.cyl(r,r,.08,48),0xa8823e,[.05,1.2,0,0],{r:[PI/2,0,0]}),D(K.tor(r,.06,8,48),0x7a5a2a,[0,1,0,0]),D(K.ball(.12*r,12,8),0x7a5a2a,[0,1,0,0],{p:[0,0,-.06]})])}
function stick(len){return[K.deco(K.tube([[0,0,0],[0,len,0]],.04,6,10),[0x8a6a3a,[0,.2,0,0]])]}
function pineBranch(s=1){const L=[K.deco(K.tube([[0,0,0],[.5,.2,0],[1.1,.25,.1],[1.6,.4,0]],.05*s,6,30),[0x6a4a2e,[0,.2,0,0]])];for(let i=0;i<40;i++){const u=hash(i)*1.5,a=hash(i+3)*6.28;L.push(D(new THREE.ConeGeometry(.012,.35,3),0x2f6a35,[0,.1,0,0],{p:[u+.1,.2+u*.12+Math.sin(a)*.12,Math.cos(a)*.12],r:[Math.sin(a),0,Math.cos(a)]}))}return M(L)}
function envelope(){return M([D(K.rbox(.5,.75,.04,.02),0xfbf7ef,[0,.2,0,0]),D(K.box(.5,.12,.045),0xd2342e,[0,.2,0,0],{p:[0,.12,0]}),D(K.xf(K.ball(.06,10,8),{s:[1,1,.3]}),0xe8b830,[.1,.6,0,0],{p:[0,.12,.03]})])}
function needles(len,th,n=70,col=0x2f6a35){const L=[];for(let i=0;i<n;i++){const a=hash(i*3)*6.28,r=.08+hash(i+9)*.25,h=len*(.7+hash(i+5)*.5);L.push(D(new THREE.ConeGeometry(th,h,3),col,[0,.1,0,0],{p:[Math.cos(a)*r,h/2,Math.sin(a)*r],r:[Math.sin(a)*.7,0,-Math.cos(a)*.7]}))}return M(L)}
function bonfire(){const L=[];for(let i=0;i<14;i++){const a=i/14*6.28;L.push(D(K.cyl(.06,.06,6,5),0x8a7a3a,[0,.1,0,0],{p:[Math.cos(a)*.9,2.6,Math.sin(a)*.9],r:[Math.sin(a)*.3,0,-Math.cos(a)*.3]}))}L.push(D(new THREE.ConeGeometry(1.6,4.2,16,1,true),0xc9b06a,[0,.1,0,0],{p:[0,2.1,0]}));L.push(D(K.cyl(.09,.09,7.5,8),0x6f9a4a,[0,.2,0,0],{p:[0,3.7,0]}));return M(L)}
// 日本地図（松の内）
const MS=24,ms=MS/640;const SKm=JP.M.sk;
const EAST=[8,9,10,11,12,13,14],WEST=[25,26,27,28,29,30],MIXP=[16,17,18,21,22,23,24];
function drawJP(x,w,h,st={}){x.fillStyle='#1d3f66';x.fillRect(0,0,w,h);x.save();x.translate(1,1);x.scale(ms,ms);x.translate(-10,0);
 for(const q of JP.P){let c='#f3ead2';if(EAST.includes(q.id))c=mixc('#f3ead2','#5a8fd6',st.e||0);if(WEST.includes(q.id))c=mixc('#f3ead2','#e8735a',st.w||0);if(MIXP.includes(q.id))c=mixc('#f3ead2','#b58ad0',st.m||0);
  x.fillStyle=c;x.strokeStyle='rgba(60,40,20,.55)';x.lineWidth=.9;for(const g of q.r){x.beginPath();g.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();x.stroke()}}
 const lab=(s,X,Y,a,c)=>{if(a<=0)return;x.globalAlpha=a;x.font=`700 34px ${SANS}`;x.textAlign='center';x.lineWidth=10;x.strokeStyle='#1d3f66';x.strokeText(s,X,Y);x.fillStyle=c;x.fillText(s,X,Y);x.globalAlpha=1};
 const c=(ids)=>{let X=0,Y=0;for(const i of ids){X+=JP.P[i-1].c[0];Y+=JP.P[i-1].c[1]}return[X/ids.length,Y/ids.length]};
 lab('関東',545,350,st.e||0,'#cfe2ff');lab('7日まで',545,400,st.e||0,'#cfe2ff');lab('関西',300,420,st.w||0,'#ffd2c4');lab('15日まで',300,470,st.w||0,'#ffd2c4');lab('東海・中部',345,225,st.m||0,'#ecd6ff');lab('両方まじる',345,272,st.m||0,'#ecd6ff');x.restore()}
function mixc(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(u)).toString(16).padStart(2,'0')).join('')}
// こよみ
function cal(x,w,h,st){x.fillStyle='#fbf4e2';x.fillRect(0,0,w,h);x.fillStyle='#b3231c';x.fillRect(0,0,w,.9);T2(x,st.head||'12月',w/2,.47,.55,{c:'#fff',f:SERIF});const ds=st.days||[26,27,28,29,30,31];const cw=(w-.4)/ds.length;
 ds.forEach((d,i)=>{const X=.2+i*cw,Y=1.1,hh=h-1.3,m=(st.mark||{})[d];x.fillStyle=m&&m[0]=='hi'?'#ffe08a':'#fff';x.globalAlpha=st.dim&&!m?.45:1;x.fillRect(X+.05,Y,cw-.1,hh);x.strokeStyle='#7a4a2a';x.lineWidth=.04;x.strokeRect(X+.05,Y,cw-.1,hh);T2(x,String(d),X+cw/2,Y+hh*.4,Math.min(.9,cw*.55),{c:d==31?'#b3231c':'#2a1a12',f:SERIF});x.globalAlpha=1;
  if(m){const a=m[1]??1;if(m[0]=='x'){x.save();x.globalAlpha=a;x.strokeStyle='#e8452c';x.lineWidth=.14;x.lineCap='round';const cx=X+cw/2,cy=Y+hh*.4,r=cw*.32;x.beginPath();x.moveTo(cx-r,cy-r);x.lineTo(cx+r,cy+r);x.moveTo(cx+r,cy-r);x.lineTo(cx-r,cy+r);x.stroke();x.restore()}if(m[0]=='o'||m[0]=='hi'){x.save();x.globalAlpha=a;x.strokeStyle=m[0]=='o'?'#2f9a4a':'#e8a020';x.lineWidth=.12;x.beginPath();x.arc(X+cw/2,Y+hh*.4,cw*.36,0,7);x.stroke();x.restore()}if(m[2])T2(x,m[2],X+cw/2,Y+hh*.82,Math.min(.34,cw*.22),{c:m[0]=='x'?'#b3231c':'#2a5f3a',a})}})}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);
 const TS=(i)=>i?T(i,-.15):0;const B=['a1','a8','b1','c1','d1','e1','f1','g1','h1','i1','z1'];const S=k=>T(k,-.15);
 const grandpa=()=>person({hat:'none',hair:0xb8b2a8,shirt:0x4a5a4a,pants:0x3a3a3a});const grandma=()=>person({hairStyle:'bun',hair:0xc9c2b8,shirt:0x8a4a5a,pants:0x4a3a3a,hat:'none',apron:0xf2efe6});const mom=()=>person({hairStyle:'bun',hair:0x2a1a12,shirt:0xc06a4a,pants:0x3a3a5a,hat:'none'});
 const yard=(g,o={})=>{g.add(K.ground(170,o.c1||0x9b9568,o.c2||0x6f7a4a,o.pat||'grass',1));const h=K.house(8,4.5,3.4,{wall:0xf2e6cc,roof:0x3a4250});h.position.set(0,0,-5);g.add(h);for(let i=0;i<6;i++){const t=K.pine(4.5+hash(i)*2.5,i);t.position.set([-11,-8.5,7.5,10,-14,13][i],0,-6-hash(i+4)*5);g.add(t)}const m=K.mountain(70,34);m.position.set(30,-2,-130);g.add(m);for(let i=0;i<6;i++){const q=K.cloud(2.6+hash(i)*2,i*9);q.position.set(-50+i*20,24+hash(i)*8,-80);g.add(q)}};
 // ===== 0 12月29日の夕方・家の前 =====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'sunset',shadow:{c:[0,1,0],r:14},build(g){yard(g);
   for(const s of[1,-1]){const k=K.kadomatsu();k.position.set(4.1+s*.6,0,1.0+s*.4);g.add(k)}
   H.cal0=live(3.2,2.4,(x,w,h,d,u)=>cal(x,w,h,{days:d==29?[26,27,28,29,30,31]:[d-2,d-1,d,d+1,d+2],head:'12月',mark:d==29?{29:['x',u]}:{[d]:['hi',1,d==13?'事始め':'']}}),{bright:.7});H.cal0.position.set(-2.6,2.0,-1.6);g.add(H.cal0);g.add(M([D(K.box(.12,2.2,.12),0x6b4a2e,[0,.2,0,0],{p:[-3.9,.8,-1.65]}),D(K.box(.12,2.2,.12),0x6b4a2e,[0,.2,0,0],{p:[-1.3,.8,-1.65]})],{pat:K.PAT.wood}));
   const t=person();t.g.position.set(2,0,2.6);g.add(t.g);H.t0=t},
  update(t){const u=ss(T('o1',1.6),T('o1',3),t);const back=ss(T('o5',.4),E('o5',.6),t);const d=Math.round(mix(29,13,back));H.cal0.userData.set(back>0?d:29,u);
   H.t0.g.rotation.y=mix(face(1,.3),face(-1,-.8),ss(T('o1',.5),T('o1',2),t));const hold=1-ss(T('o2',-.2),T('o2',.2),t);
   H.t0.set(t,{talk:talk('T'),sup:win(t,T('o2',-.1),E('o2',.5),.15,.3)*.9+win(t,T('o4'),E('o4'),.2)*.3,arm:[{up:win(t,T('o2'),E('o2',.3),.15,.3)*2.4,out:.3},{up:win(t,T('o2'),E('o2',.3),.15,.3)*2.4+win(t,T('o4'),E('o4'),.2)*1.2,out:.3,bend:.5}],look:win(t,T('o1',2),E('o1'),.4)*.3,lean:win(t,T('o4'),E('o4'),.3)*.08})}});
 // ===== 1 12月13日・すす払い =====
 scenes.push({from:S('a1'),to:S('a8'),origin:[OX(1),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xcdb894}));
   H.br=new THREE.Group();H.br.add(M([K.deco(K.tube([[0,0,0],[0,4.2,0]],.05,6,10),[0x8aa04a,[0,.2,0,0]]),...Array.from({length:30},(_,i)=>D(K.xf(K.ball(.5,8,6),{s:[.25,.9,.06]}),0x6f8a3a,[0,.1,0,0],{p:[(hash(i)-.5)*.5,4.5+hash(i+3)*.4,(hash(i+6)-.5)*.5],r:[(hash(i+2)-.5)*.9,hash(i)*6,(hash(i+4)-.5)*.9]}))]));g.add(H.br);
   H.soot=K.petals(140,0x2a2624);g.add(H.soot);
   H.bd1=live(5.6,3.2,(x,w,h,s,u)=>{paper(x,w,h);if(s=='kot'){cal(x,w,h-.2,{days:[11,12,13,14,15],head:'12月',mark:{13:['hi',1,'正月事始め']}})}else if(s=='kis'){T2(x,'鬼宿日（きしゅくにち）',w/2,.8,.46,{c:'#b3231c',f:SERIF});T2(x,'何をするにも縁起がいい日',w/2,1.7,.36,{a:u});T2(x,'（婚礼だけは別）',w/2,2.4,.26,{c:'#7a5a3a',a:u})}else if(s=='kami'){T2(x,'年神様（としがみさま）',w/2,.85,.5,{c:'#b3231c',f:SERIF});T2(x,'新しい年の神様',w/2,1.75,.36);T2(x,'→ 清らかな家に迎える',w/2,2.5,.34,{c:'#2a5f8a',a:u})}},{bright:.62});H.bd1.position.set(1.6,3.1,-5.55);g.add(H.bd1);
   H.orb1=orb();g.add(H.orb1);const b=grandma();b.g.position.set(-2.6,0,-1.6);b.g.rotation.y=face(.6,1);g.add(b.g);H.b1=b;const t=person({shirt:0x3a7a5a});t.g.position.set(2.8,0,1.2);t.g.rotation.y=face(-1,-.5);g.add(t.g);H.t1=t},
  update(t){c.G.uP1.value.set(OX(1)+1,4,0);const ob=ss(T('a5',.8),T('a5',3.5),t);c.G.uC1.value.set(1.2*ob,1.0*ob,.6*ob);
   const sw=win(t,T('a2',.5),E('a4c'),.6,.6),a=Math.sin(t*3.2)*.6*sw;H.br.position.set(-2.2,1.0,-1.2);H.br.rotation.set(-.2,0,a-.35*sw);H.soot.visible=sw>.02;H.soot.userData.fall(t,V3(-2,3,-1.5),[6,5,5],.6+sw);H.soot.scale.setScalar(sw+.001);
   const st=t<T('a4c',4)?'kot':t<T('a5',-.3)?'kis':'kami';H.bd1.userData.set(st,st=='kis'?ss(T('a4d',2),T('a4d',3),t):st=='kami'?ss(T('a5',3),T('a5',4.5),t):0);H.bd1.visible=t>T('a1',.5)&&!(t>T('a2',.4)&&t<T('a4d'))||t>T('a5',-.3);
   H.orb1.position.set(.4,mix(9,3.2,ob)+Math.sin(t*1.4)*.08,0);H.orb1.visible=ob>0;H.orb1.userData.r.scale.setScalar(.9+.1*Math.sin(t*3));
   H.b1.set(t,{arm:[{up:1.6+a*.5,bend:.4,out:.2},{up:1.4+a*.5,bend:.5}],look:-.2+Math.sin(t*.7)*.1,nod:win(t,T('a4'),E('a4'),.3)*.1*Math.sin(t*5)});
   H.t1.set(t,{talk:talk('T'),sup:win(t,T('a6',-.1),E('a6',.4),.15,.3)*.9+win(t,T('a4b',-.1),E('a4b',.3),.15,.3)*.4,arm:[{up:win(t,T('a3'),E('a3',.3),.2)*1.2+win(t,T('a6'),E('a6',.4),.2)*2.4,out:.3,bend:.4},{up:win(t,T('a4b'),E('a4b',.3),.2)*1.4,bend:1.4}],look:win(t,T('a5'),E('a7'),.6)*.6})}});
 // ===== 2 山の松迎え（朝） =====
 scenes.push({from:S('a8'),to:S('b1'),origin:[OX(2),0,0],sky:'morning',shadow:{c:[0,1,0],r:12},build(g){g.add(K.ground(170,0xe8eef4,0xb9c9d8,'snow',1.4));for(let i=0;i<22;i++){const p=K.pine(5+hash(i)*4,i+3);const a=hash(i+1)*6.28,r=7+hash(i+2)*16;p.position.set(Math.cos(a)*r,0,Math.sin(a)*r-4);g.add(p)}const m=K.mountain(80,40);m.position.set(-40,-2,-140);g.add(m);const m2=K.mountain(60,28);m2.position.set(50,-2,-120);g.add(m2);
   H.pb=pineBranch(1.2);g.add(H.pb);const gp=grandpa();gp.g.position.set(-1.6,0,0);g.add(gp.g);H.g2=gp;const t=person({shirt:0xc04a3a});t.g.position.set(2.4,0,1.4);g.add(t.g);H.t2=t},
  update(t){const k=ss(T('a8',2),T('a8',4),t);const wk=ss(T('a9',-.2),T('a10',2),t);H.pb.position.set(mix(-1.2,-1.2+wk*2.5,1),mix(3.4,1.4,k),mix(-.6,.2,k));H.pb.rotation.set(0,0,mix(.2,-.5,k));
   H.g2.g.position.set(-1.6+wk*2.5,0,mix(0,.4,wk));H.g2.g.rotation.y=face(1,.25);H.g2.set(t,{walk:win(t,T('a9',-.2),T('a10',2),.4,.4)*1.1,arm:[{up:mix(2.6,1.1,k)+Math.sin(t*9)*.25*(1-k)*win(t,T('a8'),T('a8',2),.2,.2),out:.2},{up:.9,bend:1}],look:-.1});
   H.t2.g.position.set(2.4+wk*2.5,0,1.4);H.t2.g.rotation.y=face(-1,-.4);H.t2.set(t,{talk:talk('T'),sup:win(t,T('a9',-.1),E('a9',.4),.15,.3)*.7,arm:[{up:win(t,T('a9'),E('a9'),.2)*1.4,bend:1},null],look:.2})}});
 // ===== 3 門松（家の門・昼） =====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(3),0,0],sky:'day',shadow:{c:[0,1,0],r:13},build(g){yard(g);
   H.km=[];for(const s of[1,-1]){const k=new THREE.Group();k.add(K.kadomatsu());const n=s<0?needles(.75,.035,80,0x2a5a2e):needles(.42,.018,90,0x4a8a45);n.position.y=.75;k.add(n);k.position.set(s*1.5,0,-2.6);g.add(k);H.km.push(k)}
   H.orb3=orb();g.add(H.orb3);
   H.bd3=live(5.2,2.6,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#2a5f3a');if(s=='trees'){T2(x,'依り代に使われた木',w/2,.42,.32,{c:'#2a5f3a'});['榊','杉','椿','松'].forEach((n,i)=>{const X=.85+i*1.17,a=i==3?1:1-.75*u;x.globalAlpha=a;x.fillStyle=i==3?'#2f6a35':'#5a8a4a';x.beginPath();x.moveTo(X,.9);x.lineTo(X-.4,1.9);x.lineTo(X+.4,1.9);x.closePath();x.fill();x.fillStyle='#6b4a2e';x.fillRect(X-.06,1.9,.12,.25);T2(x,n,X,2.35,.3,{c:'#2a1a12'});x.globalAlpha=1});if(u>.5)T2(x,'→ 松が代表に',w-1.2,.42,.28,{c:'#b3231c',a:(u-.5)*2})}},{bright:.66});H.bd3.position.set(0,3.3,-3.3);g.add(H.bd3);
   const t=person();t.g.position.set(4.4,0,2.8);g.add(t.g);H.t3=t},
  update(t){const up=ss(T('b1',-.1),T('b1',1.6),t);H.km.forEach((k,i)=>{k.scale.setScalar(up*.9+.1+.001);k.position.y=0});
   const od=ss(T('b1',1.5),T('b1',5),t);H.orb3.position.set(-1.5,mix(14,3.6,od)+Math.sin(t*1.3)*.08,-2.6);H.orb3.visible=od>0&&t<T('b6');H.orb3.userData.r.scale.setScalar(.9+.1*Math.sin(t*3));
   H.bd3.visible=t>T('b4',-.3)&&t<T('b5',.6);H.bd3.userData.set('trees',ss(T('b4',2),T('b4',4),t));
   H.t3.g.rotation.y=mix(face(-.8,-.6),face(-.6,.8),win(t,T('b2',-.3),E('b2'),.4,.4)+win(t,T('b4b',-.3),E('b4b'),.4,.4)+win(t,T('b8',-.3),E('b8'),.4,.4)+win(t,T('b10b',-.3),E('b11'),.4,.4)+win(t,T('b5',-.3),E('b5'),.4,.4));H.t3.set(t,{talk:talk('T'),sup:win(t,T('b2',-.1),E('b2',.4),.15,.3)*.6+win(t,T('b8',-.1),E('b8',.4),.15,.3),arm:[{up:win(t,T('b2'),E('b2'),.2)*1.8+win(t,T('b5'),E('b5'),.2)*2.6+win(t,T('b11'),E('b11',.4),.2)*2.2,out:.3,bend:.3},{up:win(t,T('b4b'),E('b4b'),.2)*1.4,bend:1.2}],look:win(t,T('b1',1),E('b1'),.5)*.7,hop:win(t,T('b5'),E('b5'),.1,.3)*.25*Math.abs(Math.sin((t-T('b5'))*7))})}});
 // ===== 4 神社のしめ縄 → 家の玄関（夕方） =====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(4),0,0],sky:'sunset',shadow:{c:[0,2,0],r:16},build(g){g.add(K.ground(170,0xb8a878,0x8a7a58,'stone',.5));const o=K.torii(5);o.rotation.y=-PI/2;g.add(o);
   const R=M([rope([-2.3,4.1,.25],[2.3,4.1,.25],.5,.16),...[-1.4,-.5,.5,1.4].flatMap(x=>shide().map(q=>K.xf(q,{p:[x,3.55-.18*Math.cos(x/2.3*PI/2)*0,.3]})))]);g.add(R);
   for(let i=0;i<6;i++){const l=K.lantern();l.position.set((i%2?1:-1)*3.2,1.5,3-(i>>1)*3.4);g.add(l)}for(let i=0;i<9;i++){const t=K.tree(5+hash(i)*2,0x24382c,0x3c5a44,i);t.position.set(-14+i*3.4,0,-10-hash(i)*3);g.add(t)}
   H.ring=M([D(K.tor(5.5,.05,6,90),0xffe08a,[1,0,0,0],{r:[PI/2,0,0]})]);H.ring.position.set(0,.2,-3);g.add(H.ring);
   const h=K.house(8,4.5,3.4,{wall:0xf2e6cc,roof:0x3a4250});h.position.set(30,0,-5);g.add(h);H.kz4=kazari();H.kz4.position.set(30,2.3,-2.55);g.add(H.kz4);
   const t=person();t.g.position.set(1.8,0,4.2);g.add(t.g);H.t4=t;const t2=person();t2.g.position.set(33.4,0,.8);g.add(t2.g);H.t4b=t2},
  update(t){c.G.uP1.value.set(OX(4),3.5,2);c.G.uC1.value.set(.6,.35,.15);const r=win(t,T('c2',.5),E('c3',.6),.8,.6);H.ring.scale.setScalar(.2+.8*ss(T('c2',.5),T('c2',2.5),t));H.ring.visible=r>.02;H.ring.position.y=.2+Math.sin(t*2)*.05;
   H.kz4.scale.setScalar(ss(T('c5',2),T('c5',3.4),t)*1.3+.001);
   H.t4.g.rotation.y=face(-.3,-1);H.t4.set(t,{look:.4,talk:talk('T'),arm:[null,{up:.2,bend:.3}]});
   H.t4b.g.rotation.y=face(-.7,.7);H.t4b.set(t,{talk:talk('T'),sup:win(t,T('c4',-.1),E('c4',.3),.15,.3)*.5,arm:[{up:win(t,T('c4'),E('c4'),.2)*1.6+win(t,T('c6'),E('c6',.4),.2)*1.2,out:.3,bend:.5},null],look:.5,nod:win(t,T('c6'),E('c6',.4),.2)*.12*Math.sin(t*6)})}});
 // ===== 5 しめ飾りの縁起物（舞台） =====
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(5),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){g.add(M([D(K.xf(K.cyl(5.5,5.7,.3,64),{p:[0,-.15,0]}),0x7a2a2a,[0,.8,0,0])]));
   H.kz5=kazari();H.kz5.scale.setScalar(1.8);H.kz5.position.set(0,3.4,-1.5);g.add(H.kz5);
   // 橙の木（代々）
   H.dd=[];const br=M([K.deco(K.tube([[0,0,0],[.4,1.4,0],[.2,2.6,0]],.08,6,20),[0x6b4a2e,[0,.2,0,0]]),K.deco(K.tube([[.3,1.2,0],[1.2,1.8,0]],.05,6,10),[0x6b4a2e,[0,.2,0,0]]),K.deco(K.tube([[.25,2.2,0],[-.7,2.7,0]],.05,6,10),[0x6b4a2e,[0,.2,0,0]])]);br.position.set(-3.2,0,.6);g.add(br);H.br5=br;[[1.2,1.6,0],[-.7,2.5,0],[.5,2.0,.3]].forEach((p,i)=>{const d=M(daidai(1.2-i*.15));d.position.set(-3.2+p[0],p[1]-.3,.6+p[2]);g.add(d);H.dd.push(d)});
   H.fern=M(fern(1.4));H.fern.position.set(0,1.6,1.2);g.add(H.fern);
   H.yz=new THREE.Group();H.yzOld=M([leaf(1.6,0x2a4a2a)]);H.yzNew=M([leaf(1.6,0x6aa04a)]);H.yz.add(H.yzOld,H.yzNew,M([K.deco(K.tube([[0,-1,0],[0,0,0]],.05,6,8),[0xb3231c,[0,.3,0,0]])]));H.yz.position.set(3.2,1.8,.6);g.add(H.yz);
   const t=person();t.g.position.set(5.6,0,2.4);g.add(t.g);H.t5=t},
  update(t){const kd=ss(T('d1',.5),T('d1',2),t),sp=1-ss(T('d2',-.2),T('d2',.6),t);H.kz5.visible=sp>.02;H.kz5.scale.setScalar(1.8*sp+.001);H.kz5.rotation.y=Math.sin(t*.5)*.25;
   const a=win(t,T('d2',-.2),E('d3',.6),.4,.4);H.br5.scale.setScalar(a+.001);H.dd.forEach((d,i)=>{d.scale.setScalar(ss(T('d2',2+i*1.2),T('d2',2.6+i*1.2),t)*a+.001)});
   const f=win(t,T('d4',-.2),E('d4',.4),.4,.4);H.fern.scale.setScalar(f*1.0+.001);H.fern.rotation.set(PI*ss(T('d4',2.5),T('d4',4),t),t*.3,0);
   const y=win(t,T('d5',-.2),E('d6',.6),.4,.4);H.yz.scale.setScalar(y+.001);const g2=ss(T('d5',1),T('d5',3.5),t),fl=ss(T('d5',3),T('d5',6),t);H.yzNew.scale.set(.2+.8*g2,1,.2+.8*g2);H.yzNew.position.set(.6*g2,.3,0);H.yzNew.rotation.z=.6;H.yzOld.position.set(-.6,.1-fl*2.2,fl*.6);H.yzOld.rotation.set(fl*1.5,0,-.6-fl*1.2);
   H.t5.g.rotation.y=face(-.6,.8);H.t5.set(t,{talk:talk('T'),happy:win(t,T('d3'),E('d3',.4),.2)*.8,hop:win(t,T('d3'),E('d3'),.1,.3)*.25*Math.abs(Math.sin((t-T('d3'))*7)),arm:[{up:win(t,T('d3'),E('d3',.4),.2)*2.6,out:.3},{up:win(t,T('d6'),E('d6'),.2)*1.2,bend:1.2}],look:.3})}});
 // ===== 6 床の間の鏡餅 =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(6),0,0],sky:'room',shadow:{c:[0,1,0],r:9},build(g){g.add(K.room(16,12,{wall:0xeadcbc}));g.add(M([D(K.box(5,.35,2.4),0x5a3a22,[0,.4,0,0],{p:[-.5,.17,-4.6]})],{pat:K.PAT.wood}));
   H.kg=K.kagami();H.kg.scale.setScalar(1.5);H.kg.position.set(-.5,.35,-4.4);g.add(H.kg);H.mir=bronze(1.3);H.mir.position.set(-.5,3.4,-4.6);g.add(H.mir);
   H.kaki=M([D(K.xf(K.ball(.18,14,10),{s:[1,.8,1]}),0xd87a2a,[0,.5,0,0])]);H.kaki.position.set(-.5,2.9,-4);g.add(H.kaki);
   H.bd6=live(4.4,2.4,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#7a4a2a');if(s=='sun'){x.fillStyle='#f4c430';x.beginPath();x.arc(1.2,1.1,.55,0,7);x.fill();x.fillStyle='#f6efd2';x.beginPath();x.arc(3.2,1.1,.5,0,7);x.fill();x.fillStyle='#fffaf0';x.beginPath();x.arc(3.42,.98,.45,0,7);x.fill();T2(x,'太陽・陽',1.2,2.0,.3);T2(x,'月・陰',3.2,2.0,.3);x.globalAlpha=u;T2(x,'円満に年を重ねる',w/2,.3,.24,{c:'#b3231c'});x.globalAlpha=1}else if(s=='jingi'){T2(x,'三種の神器に見立てる説',w/2,.35,.26,{c:'#b3231c'});[['お餅','鏡'],['橙','勾玉'],['干し柿','剣']].forEach(([a,b],i)=>{const X=.75+i*1.45;x.globalAlpha=ss(i*.3,i*.3+.3,u);T2(x,a,X,1.0,.34);T2(x,'↓',X,1.45,.28);T2(x,b,X,1.9,.36,{c:'#7a4a2a',f:SERIF});x.globalAlpha=1})}},{bright:.62});H.bd6.position.set(3.6,3.2,-5.4);g.add(H.bd6);
   const t=person();t.g.position.set(3.0,0,-1.6);g.add(t.g);H.t6=t},
  update(t){c.G.uP1.value.set(OX(6)-.5,3,-2);c.G.uC1.value.set(.5,.45,.35);const m=win(t,T('e3',.3),E('e4',.4),.6,.6);H.mir.scale.setScalar(m+.001);H.mir.position.y=3.4+Math.sin(t*1.2)*.06;H.mir.rotation.y=Math.sin(t*.6)*.3;
   H.bd6.visible=(t>T('e5',.3)&&t<T('e5b'))||(t>T('e5b',.2)&&t<T('e6'));H.bd6.userData.set(t<T('e5b')?'sun':'jingi',t<T('e5b')?ss(T('e5',3),T('e5',4),t):ss(T('e5b',.5),T('e5b',4),t));
   H.kaki.visible=t>T('e5b',.3)&&t<T('e6');H.kaki.position.set(.9,1.0,-3.4);H.kaki.scale.setScalar(1.6*ss(T('e5b',.3),T('e5b',1),t)+.001);
   H.t6.g.rotation.y=face(-1,.15);H.t6.set(t,{talk:talk('T'),sup:win(t,T('e2',-.1),E('e2',.4),.15,.3)*.6,arm:[{up:win(t,T('e6'),E('e6',.4),.2)*2.2,out:.2,bend:.2},{up:win(t,T('e2'),E('e2'),.2)*1.4,bend:1.3}],look:.3})}});
 // ===== 7 元日の朝・お年玉 =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(7),0,0],sky:'room',shadow:{c:[0,1,0],r:10},build(g){g.add(K.room(16,12,{wall:0xeadcbc}));g.add(K.table(5,3,1.1,0x3a1a12));H.kg7=K.kagami();H.kg7.position.set(0,1.1,0);g.add(H.kg7);H.orb7=orb();g.add(H.orb7);
   H.pc=[];for(let i=0;i<4;i++){const m=K.mochi('round');m.scale.setScalar(.35);g.add(m);H.pc.push(m)}H.env=envelope();g.add(H.env);
   H.ppl=[];[[grandpa(),[-3.4,0,0],[1,0]],[grandma(),[-1.4,0,-2.6],[.2,1]],[mom(),[3.6,0,-2.0],[-1,.3]],[person(),[1.4,0,-2.6],[-.2,1]]].forEach(([p,pos,f])=>{p.g.position.set(...pos);p.g.rotation.y=face(...f);g.add(p.g);H.ppl.push(p)});
   H.bd7=live(4.6,2.4,(x,w,h,s,u)=>{paper(x,w,h,'#fffaf0','#b3231c');if(s=='tama'){T2(x,'御年魂',w/2,1.0,.95,{c:'#b3231c',f:SERIF});T2(x,'おとしだま',w/2,1.9,.36,{c:'#7a4a2a'})}else if(s=='tama2'){T2(x,'玉 ＝ 魂',w/2,1.0,.8,{c:'#b3231c',f:SERIF});T2(x,'ほかに「年賜（としたま）」説も',w/2,1.9,.28,{a:u})}},{bright:.62});H.bd7.position.set(0,3.7,-5.5);g.add(H.bd7)},
  update(t){c.G.uP1.value.set(OX(7),3.2,0);const ob=ss(T('f2',-.2),T('f2',2.6),t),inn=ss(T('f2',2.6),T('f2',3.6),t);c.G.uC1.value.set(.9*ob,.75*ob,.4*ob);H.orb7.position.set(0,mix(8,2.5,ob)-inn*.6,0);H.orb7.scale.setScalar(1-inn*.8+.001);H.orb7.visible=ob>0;
   const sp=ss(T('f3',1.5),T('f3',3.5),t);const dst=[[-2.8,1.4,0],[-1.4,1.4,-2.0],[2.9,1.4,-1.6],[1.4,1.4,-2.0]];H.pc.forEach((m,i)=>{const p=dst[i];m.position.set(p[0]*sp,1.9+Math.sin(sp*PI)*1.2-sp*.3,p[2]*sp);m.visible=sp>0&&t<T('f6',2)});
   const ev=ss(T('f6',1.2),T('f6',2.4),t);H.env.visible=ev>0;H.env.position.set(2.0,1.35+Math.sin(t*1.5)*.04,-1.8);H.env.scale.setScalar(ev*1.2+.001);H.env.rotation.y=Math.sin(t*.8)*.4;
   H.bd7.visible=t>T('f4',.2)&&t<T('f7');H.bd7.userData.set(t<T('f6',.5)?'tama':'tama2',ss(T('f6b',.2),T('f6b',1.2),t));
   const [gp,gm,mo,ta]=H.ppl;gp.set(t,{arm:[{up:win(t,T('f3'),E('f3',.6),.3)*1.6,bend:.6,out:.2},{up:win(t,T('f3'),E('f3',.6),.3)*1.4,bend:.6}],nod:Math.sin(t*1.1)*.04});gm.set(t,{arm:[{up:.5,bend:1},{up:.5,bend:1}],nod:Math.sin(t*1.3+1)*.05});mo.set(t,{arm:[{up:.4,bend:1},null],look:.1});
   ta.set(t,{talk:talk('T'),sup:win(t,T('f5',-.1),E('f5',.5),.15,.3),arm:[{up:win(t,T('f5'),E('f5',.3),.2)*2.2+win(t,T('f7'),E('f7'),.2)*1.6,out:.3,bend:.4},{up:win(t,T('f7'),E('f7'),.2)*1.4,bend:1.2}],look:.3,lean:win(t,T('f7'),E('f7'),.3)*.06})}});
 // ===== 8 飾る日（こよみの舞台） =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(8),0,0],sky:'studio',shadow:{c:[0,1,0],r:10},build(g){g.add(M([D(K.xf(K.cyl(6.5,6.7,.3,64),{p:[0,-.15,0]}),0x2a4a86,[0,.8,0,0])]));
   H.cal8=live(9,4.2,(x,w,h,s)=>cal(x,w,h,s),{bright:.7,px:200});H.cal8.position.set(0,3.2,-3);g.add(H.cal8);H.km8=K.kadomatsu();H.km8.position.set(-4.6,0,-1.6);g.add(H.km8);H.kz8=kazari();H.kz8.position.set(4.6,2.2,-1.8);g.add(H.kz8);
   const t=person();t.g.position.set(4.8,0,1.6);g.add(t.g);H.t8=t},
  update(t){const mk={};const days=[13,26,27,28,29,30,31];if(t>T('g2',.5))mk[13]=['hi',1,'事始め'];if(t>T('g2',3.5))mk[28]=['o',ss(T('g2',3.5),T('g2',4),t),'末広がり'];if(t>T('g4',.6))mk[29]=['x',ss(T('g4',.6),T('g4',1.1),t),'苦立て'];if(t>T('g7',.4))mk[31]=['x',ss(T('g7',.4),T('g7',.9),t),'一夜飾り'];if(t>T('g9',.2))mk[30]=['o',ss(T('g9',.2),T('g9',.7),t),'遅くとも'];H.cal8.userData.set({days,head:'正月飾りは いつ飾る？',mark:mk,dim:t>T('g9',.2)});
   H.km8.rotation.y=t*.2;H.t8.g.rotation.y=face(-.5,.85);H.t8.set(t,{talk:talk('T'),sup:win(t,T('g3b',-.1),E('g3b',.4),.15,.3)*.8,arm:[{up:win(t,T('g5'),E('g5',.3),.2)*2.4+win(t,T('g8'),E('g8',.5),.2)*2.8,out:.3},{up:win(t,T('g3b'),E('g3b'),.2)*1.3,bend:1.3}],look:.5,hop:win(t,T('g8'),E('g8'),.1,.3)*.25*Math.abs(Math.sin((t-T('g8'))*7))})}});
 // ===== 9 片づける日（地図と年表） =====
 scenes.push({from:S('h1'),to:S('i1'),origin:[OX(9),0,0],sky:'studio',shadow:{c:[0,1,0],r:13},build(g){H.map=live(24,24,(x,w,h,e,wv,m)=>drawJP(x,w,h,{e,w:wv,m}),{px:64,bright:.75});H.map.rotation.x=-PI/2;H.map.position.set(0,.02,0);g.add(H.map);
   H.bd9=live(6,3,(x,w,h,u,v)=>{paper(x,w,h,'#fbf4e2','#3a2a1a');T2(x,'1651年 徳川家光が亡くなる',w/2,.45,.32,{c:'#3a2a1a'});T2(x,'4月20日',w/2,1.0,.4,{c:'#b3231c',f:SERIF});const r=(a,b,y,k)=>{x.globalAlpha=k;T2(x,a,1.7,y,.36);T2(x,'→',w/2,y,.34);T2(x,b,4.3,y,.4,{c:'#b3231c'});x.globalAlpha=1};r('鏡開き 20日','11日',1.75,ss(0,.5,u));r('松の内 15日','7日',2.45,ss(0,.5,v))},{bright:.66});H.bd9.position.set(-1,3.6,-6);g.add(H.bd9);
   const t=person();t.g.position.set(14,0,8);g.add(t.g);H.t9=t},
  update(t){H.map.userData.set(ss(T('h3',.5),T('h3',2),t),ss(T('h3',3),T('h3',4.5),t),ss(T('h3b',.3),T('h3b',1.5),t));H.bd9.visible=t>T('h6',.5);H.bd9.userData.set(ss(T('h7',2),T('h7',3.5),t),ss(T('h8',1),T('h8',2.5),t));
   H.t9.g.rotation.y=face(-.5,.85);H.t9.set(t,{talk:talk('T'),sup:win(t,T('h4',-.1),E('h4',.4),.15,.3)*.8,arm:[{up:win(t,T('h4'),E('h4',.3),.2)*1.5+win(t,T('h9'),E('h9'),.2)*1.2,out:.3,bend:.5},null],look:-.3})}});
 // ===== 10 どんど焼き（夜） =====
 scenes.push({from:S('i1'),to:S('z1'),origin:[OX(10),0,0],sky:'night',shadow:{c:[0,2,0],r:16},build(g){g.add(K.ground(170,0xeef3fa,0xd3deee,'snow',1));H.bf=bonfire();g.add(H.bf);
   H.kzs=[];for(let i=0;i<5;i++){const k=i%2?kazari():K.kadomatsu();k.scale.setScalar(.6);k.position.set(Math.cos(i*1.3)*2,.3+i*.5,Math.sin(i*1.3)*2);k.rotation.y=i;g.add(k);H.kzs.push(k)}
   H.fl=[];for(let i=0;i<7;i++){const f=M([D(new THREE.ConeGeometry(.9,2.6,10),i%2?0xffb030:0xff6a20,[1.2,0,0,0])]);f.position.set(Math.cos(i*.9)*.9,1.3,Math.sin(i*.9)*.9);g.add(f);H.fl.push(f)}
   H.emb=K.petals(150,0xffa040);g.add(H.emb);H.orb10=orb();g.add(H.orb10);
   H.mo=M([...stick(3).map(q=>K.xf(q,{r:[0,0,-.9]})),D(K.xf(K.ball(.22,14,10),{s:[1,.5,1]}),0xfdfbf3,[0,.3,0,0],{p:[2.4,1.75,0]})]);H.mo.position.set(4.2,.6,1.4);g.add(H.mo);
   H.kk=M([D(K.box(.6,1.1,.01),0xfbfbf6,[.1,.1,0,0]),D(K.box(.08,.6,.012),0x111111,[0,.1,0,0],{p:[0,.1,0]})]);g.add(H.kk);
   for(let i=0;i<10;i++){const t=K.tree(5+hash(i)*2,0x1c2a24,0x2c3a34,i);t.position.set(-18+i*4,0,-14-hash(i)*4);g.add(t)}
   const t=person({shirt:0x2a4a8a});t.g.position.set(5.2,0,3.2);g.add(t.g);H.t10=t;const gp=grandpa();gp.g.position.set(-4.4,0,2.4);g.add(gp.g);H.g10=gp},
  update(t){const on=ss(T('i2',1.5),T('i2',4),t);c.G.uP1.value.set(OX(10),2.5,0);const fk=.85+.15*Math.sin(t*17)*Math.sin(t*5.3);c.G.uC1.value.set(3.2*on*fk,1.6*on*fk,.5*on*fk);
   H.fl.forEach((f,i)=>{const s=on*(.7+.3*Math.sin(t*(6+i)+i));f.scale.set(s,s*(1+.25*Math.sin(t*9+i*2)),s);f.position.y=1.3*s+.2});H.kzs.forEach((k,i)=>{k.visible=on<.6});H.emb.visible=on>.05;H.emb.userData.fall(t,V3(0,5,0),[3,10,3],-1.6);H.emb.scale.setScalar(on+.001);
   const up=ss(T('i3',.5),E('i3',1.5),t);H.orb10.visible=up>0&&up<1;H.orb10.position.set(0,mix(3,18,up),0);
   H.mo.visible=t>T('i5',-.3)&&t<T('i6');H.mo.rotation.y=Math.sin(t*.8)*.2;
   const kk=ss(T('i6',1),E('i6',.8),t);H.kk.visible=kk>0&&kk<1;H.kk.position.set(Math.sin(kk*9)*.6,2.5+kk*12,Math.cos(kk*7)*.5);H.kk.rotation.set(kk*6,kk*9,kk*4);
   H.t10.g.rotation.y=face(-1,-.6);H.t10.set(t,{talk:talk('T'),arm:[{up:win(t,T('i4'),E('i4'),.2)*2.4,out:.3},{up:win(t,T('i5'),E('i5'),.3)*1.6,bend:.4}],look:win(t,T('i3'),E('i4'),.5)*.8,happy:.3});H.g10.g.rotation.y=face(1,-.3);H.g10.set(t,{arm:[{up:.6,bend:1},{up:.6,bend:1}],look:win(t,T('i3'),E('i3'),.5)*.8})}});
 // ===== 11 まとめ 12月30日・家の前 =====
 scenes.push({from:S('z1'),to:99999,origin:[OX(11),0,0],sky:'day',shadow:{c:[0,1,0],r:14},build(g){yard(g);for(const s of[1,-1]){const k=new THREE.Group();k.add(K.kadomatsu());k.add(s<0?needles(.75,.035,80,0x2a5a2e):needles(.42,.018,90,0x4a8a45));k.children[1].position.y=.75;k.position.set(s*1.5,0,-2.6);g.add(k)}H.kz11=kazari();H.kz11.position.set(0,2.3,-2.55);g.add(H.kz11);
   H.cal11=live(2.6,2.0,(x,w,h)=>cal(x,w,h,{days:[29,30,31],head:'12月',mark:{30:['o',1,'今日']}}),{bright:.7});H.cal11.position.set(-3.4,2.0,-2.6);g.add(H.cal11);H.cal11.userData.set(1);
   const t=person();t.g.position.set(1.2,0,.4);g.add(t.g);H.t11=t;const gp=grandpa();gp.g.position.set(-2.2,0,.6);gp.g.rotation.y=face(1,.4);g.add(gp.g);H.g11=gp},
  update(t){H.t11.g.rotation.y=face(-.3,1);H.t11.set(t,{talk:talk('T'),happy:.6,hop:win(t,T('z2'),E('z2'),.1,.3)*.3*Math.abs(Math.sin((t-T('z2'))*7)),arm:[{up:win(t,T('z2'),E('z2',.6),.2)*2.8,out:.2},{up:win(t,T('z3'),END,.4)*2.2,out:.5,bend:.2}]});H.g11.set(t,{nod:Math.sin(t*1.2)*.05,arm:[{up:win(t,T('z3'),END,.4)*1.8,out:.4},null]})}});
 // ===== カメラ =====
 const cam=[],cuts=[];const k=(t,...v)=>cam.push([t,...v]);const kc=(t,...v)=>{cuts.push(t);k(t,...v)};
 // 0
 k(0,70,8,15,1.5,1.6,0,40);k(E('o1'),60,6,10,2.2,1.6,1.2,40);k(T('o2',.3),40,4,6.4,2.2,1.6,2.4,38);k(T('o3',.5),95,10,13,1.5,1.8,.5,42);k(T('o4'),185,6,6.5,2,1.6,2.6,40);k(T('o5'),100,8,8,-2.6,2,-1.6,38);k(E('o5',.6),95,4,4.6,-2.6,2,-1.6,34);
 // 1
 kc(S('a1'),84,10,8,OX(1)+1.6,2.9,-5,38);k(E('a1'),78,12,10,OX(1)+.6,2.4,-3,42);k(T('a2',1),58,16,11,OX(1)-1.6,2.6,-1.2,42);k(T('a3'),40,8,7,OX(1)+2.2,1.8,1,38);k(T('a4',.5),70,20,12,OX(1)-.6,2.4,-1.4,42);k(T('a4d'),88,8,8,OX(1)+1.6,3,-5,36);k(T('a5'),96,18,12,OX(1)+.4,3.5,-1,44);k(T('a6'),56,10,7.5,OX(1)+1.6,2.2,.4,40);k(E('a7',.6),100,24,14,OX(1)+.4,3,-1,44);
 // 2
 kc(S('a8'),120,6,16,OX(2),3,0,44);k(T('a8',2),100,8,9,OX(2)-1,2.2,0,40);k(T('a9'),70,6,7.5,OX(2)+2,1.6,1,40);k(E('a10',.6),40,10,12,OX(2)+2.6,1.6,.6,44);
 // 3
 kc(S('b1'),90,4,14,OX(3),2,-2.6,42);k(T('b1',2),92,22,13,OX(3),4.5,-2.6,46);k(T('b1',5),82,8,9,OX(3)-1.5,2.6,-2.6,38);k(T('b2'),110,6,6,OX(3)+4.4,1.8,2.8,40);k(T('b3',1),76,10,8,OX(3)-1.5,2.4,-2.6,36);k(T('b4'),94,6,9,OX(3),3,-3.2,42);k(T('b4b'),115,6,6,OX(3)+4.4,1.8,2.8,40);k(T('b5',.6),78,8,9,OX(3),2,-2,42);k(T('b6'),100,26,5,OX(3)-1.5,2.4,-2.6,34);k(E('b6'),80,30,4.2,OX(3)-1.5,2.5,-2.6,34);k(T('b7'),92,10,10,OX(3),1.6,-2.6,42);k(T('b8'),112,6,5.6,OX(3)+4.4,1.8,2.8,40);k(T('b9',.3),110,14,4.6,OX(3)-1.5,1.4,-2.6,38);k(T('b9',3.5),70,14,4.6,OX(3)+1.5,1.2,-2.6,38);k(T('b10'),90,12,11,OX(3),1.8,-2.4,44);k(T('b10b'),100,8,9,OX(3)+1.5,1.8,0,42);k(E('b11',.6),105,8,7,OX(3)+4.4,1.8,2.8,40);
 // 4
 kc(S('c1'),92,4,18,OX(4),3.6,0,44);k(T('c1',2.5),88,6,9,OX(4),4,0,40);k(T('c2',.5),90,34,18,OX(4),1,-2,46);k(E('c3'),76,26,15,OX(4),1.2,-2,46);kc(T('c4',-.15),120,6,7,OX(4)+32.2,1.9,.2,42);k(T('c5',2),94,8,6.5,OX(4)+30,2.2,-3.2,38);k(E('c5'),88,6,5,OX(4)+30,2.2,-3.2,36);k(T('c6'),125,6,6,OX(4)+33.4,1.8,.8,40);kc(T('c7',-.15),96,10,17,OX(4),3.2,0,44);k(E('c7',.8),100,14,13,OX(4),3.8,0,42);
 // 5
 kc(S('d1'),90,8,11,OX(5),3,-1.5,42);k(T('d2',-.2),84,6,8,OX(5),3.2,-1.5,40);k(T('d2',1),110,8,8,OX(5)-2.8,1.8,.6,40);k(E('d2'),96,6,6.5,OX(5)-2.8,1.9,.6,38);k(T('d3'),96,6,6,OX(5)+5.6,1.8,2.4,40);k(T('d4'),100,14,6,OX(5),1.6,1.2,38);k(E('d4'),104,24,5.4,OX(5),1.6,1.2,36);k(T('d5'),105,6,6,OX(5)+3.2,1.8,.6,38);k(E('d5'),112,8,5.6,OX(5)+3.2,1.6,.6,38);k(T('d6'),90,8,8,OX(5)+4.4,1.8,1.6,40);k(E('d6',.6),80,10,10,OX(5)+2,1.8,1.6,42);
 // 6
 kc(S('e1'),90,10,9,OX(6)-.5,2,-4.4,40);k(T('e2'),140,6,6,OX(6)+3,1.8,-1.6,40);k(T('e3'),92,8,9,OX(6)-.5,2.6,-4.4,40);k(E('e4'),88,12,8,OX(6)-.5,3,-4.4,40);k(T('e5'),96,10,8,OX(6)+1.5,2.6,-4.6,40);k(T('e5b'),100,12,8.5,OX(6)+1.2,2.6,-4.4,40);k(T('e4b'),145,6,6,OX(6)+3,1.8,-1.6,40);k(T('e6'),140,6,6,OX(6)+3,1.8,-1.6,40);k(T('e7'),96,22,4.2,OX(6)-.5,2.6,-4.4,34);k(E('e7',.6),84,18,4.6,OX(6)-.5,2.6,-4.4,34);
 // 7
 kc(S('f1'),94,22,13,OX(7),1.8,0,42);k(T('f2'),90,12,10,OX(7),3,0,42);k(T('f3'),70,30,13,OX(7),1.4,0,44);k(T('f4'),94,8,10,OX(7),3.2,-3,40);k(T('f5'),80,8,6.5,OX(7)+1.4,1.9,-2.4,40);k(T('f6'),96,10,10,OX(7),2.8,-2,42);k(T('f7'),78,6,5.6,OX(7)+1.4,1.9,-2.4,38);k(E('f8',.6),80,30,15,OX(7),1.5,0,44);
 // 8
 kc(S('g1'),90,8,14,OX(8),2.6,-2,44);k(T('g2'),88,6,10,OX(8)-2,3.2,-3,40);k(E('g2'),92,6,9,OX(8),3.2,-3,40);k(T('g3b'),100,6,6,OX(8)+4.8,1.9,1.6,40);k(T('g4'),92,4,7,OX(8)+.6,3.2,-3,36);k(T('g5'),105,8,6,OX(8)+4.8,1.9,1.6,40);k(T('g5b'),92,6,9,OX(8)+.5,3,-3,42);k(T('g6'),96,4,7,OX(8)+3.4,3.2,-3,36);k(E('g7'),86,4,8,OX(8)+3,3.2,-3,38);k(T('g8'),100,6,6,OX(8)+4.8,1.9,1.6,40);k(T('g9'),92,6,11,OX(8)+.6,3,-2,44);k(E('g9',1),98,10,13,OX(8),3,-1,44);
 // 9
 kc(S('h1'),90,70,30,OX(9),0,0,52);k(T('h3'),92,64,24,OX(9)+1,0,0,52);k(T('h3b'),88,60,22,OX(9)-1,0,-1,52);k(T('h4'),105,8,6,OX(9)+14,1.8,8,40);k(T('h5'),94,56,26,OX(9),0,0,52);k(T('h6',.4),92,8,10,OX(9)-1,3.4,-6,40);k(E('h8'),86,10,9,OX(9)-1,3.4,-6,40);k(T('h9'),110,8,6,OX(9)+14,1.8,8,40);k(E('h9',.6),100,50,26,OX(9),0,0,52);
 // 10
 kc(S('i1'),96,6,20,OX(10),3,0,44);k(T('i2',1.5),84,8,13,OX(10),3,0,44);k(T('i3'),100,18,15,OX(10),6,0,48);k(E('i3',1),94,30,16,OX(10),10,0,50);k(T('i4'),56,6,8,OX(10)+4,2.2,2,42);k(T('i5'),80,8,7,OX(10)+4.6,1.8,1.4,40);k(T('i6'),104,14,14,OX(10),6,0,46);k(E('i6',.6),96,30,16,OX(10),10,0,48);k(T('i7'),76,10,16,OX(10),3,0,46);k(E('i7',1),62,10,18,OX(10),3,0,46);
 // 11
 kc(S('z1'),90,6,14,OX(11),2,-1,42);k(T('z2'),74,6,8,OX(11)+.4,1.9,0,40);k(T('z3'),88,10,10,OX(11),2.2,-.6,42);k(END,96,28,30,OX(11),9,-3,50);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('a5',3.6),E('a7'),'年神様','',()=>H.orb1.position.clone().add(V3(OX(1),0,0)),90,1],[T('b3',1),E('b3'),'依り代','',()=>W2(3,-1.5,3.0,-2.6),100,1],[T('b6',2),E('b6',.4),'そぎ','',()=>W2(3,-1.5,2.75,-2.6),70,1],
  [T('b9',.6),T('b9',3.3),'雄松','葉が長くて太い',()=>W2(3,-1.5,1.4,-2.6),110,-1],[T('b9',3.6),E('b9',.6),'雌松','葉が短くて細い',()=>W2(3,1.5,1.3,-2.6),110,1],[T('c2',1),E('c2',.5),'しめ縄','',()=>W2(4,0,4,.25),100,1],[T('c5',3),E('c5',.4),'しめ飾り','',()=>W2(4,30,2.3,-2.5),80,1],
  [T('d2',.4),E('d2'),'橙','代々',()=>W2(5,-2,1.3,.6),100,1],[T('d4',.4),E('d4'),'裏白','',()=>W2(5,0,1.8,1.2),100,1],[T('d5',.4),E('d5'),'ゆずり葉','',()=>W2(5,3.2,2.4,.6),100,-1],
  [T('e3',.8),E('e4'),'銅鏡','',()=>W2(6,-.5,4.6,-4.6),70,1],[T('e7',.3),E('e7',.5),'橙','',()=>W2(6,-.5,2.75,-4.4),80,1],[T('i5',.4),E('i5'),'焼いたお餅','',()=>W2(10,6.4,2.4,1.4),90,1],[T('i6',.8),E('i6'),'書き初め','',()=>H.kk.position.clone().add(V3(OX(10),0,0)),80,1]];
 const titles=[[T('o3',1.2),E('o3',.4),'正月飾り','10のステップで深掘り',250]];
 const STEP=[['a1',1,'正月事始め'],['b1',2,'門松は目印'],['b7',3,'雄松と雌松'],['c1',4,'しめ縄'],['d1',5,'しめ飾りの縁起物'],['e1',6,'鏡餅'],['f1',7,'お年玉のルーツ'],['g1',8,'飾る日'],['h1',9,'片づける日'],['i1',10,'どんど焼き'],['z1',0,'']];
 function hud(x,t){for(let i=0;i<STEP.length-1;i++){const a=T(STEP[i][0],-.1),b=T(STEP[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,`ステップ${STEP[i][1]}`,64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,STEP[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  if(t>S('d1')&&t<S('e1'))tx(x,'※実物より大きく描いています',1856,1060,22,{al:'right',a:.8});
  if(t>T('o1',1.6)&&t<T('o3')){const kk=win(t,T('o1',1.6),T('o3'),.3,.3);tx(x,'12月29日',1500,330,64,{w:700,al:'center',c:'#ff8a6a',st:10,a:kk});tx(x,'縁起が悪い？',1500,420,48,{w:700,al:'center',st:8,a:kk})}
  if(t>T('o5',.4)&&t<E('o5',.8)){const kk=win(t,T('o5',.4),E('o5',.8),.3,.3);tx(x,'◀◀ 12月13日へ',960,520,70,{w:700,al:'center',c:'#9cd4ff',st:10,a:kk})}
  if(t>S('h1')&&t<S('i1'))tx(x,'地図：国土地理院「地球地図日本」を加工して作成',1856,1062,20,{al:'right',a:.85});
  if(t>T('z1',-.15))0}
 function hudV(x,t){if(t>S('h1')&&t<S('i1'))tx(x,'地図：国土地理院「地球地図日本」を加工して作成',1040,1290,20,{al:'right',a:.85});if(t>S('d1')&&t<S('e1'))tx(x,'※実物より大きく描いています',1040,1290,22,{al:'right',a:.8})}
 function thumb(x){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,0,1920,1080);tx(x,'正月飾り',960,260,150,{al:'center',w:700,f:SERIF,st:24,c:'#fff'});tx(x,'29日はNG！？',960,460,150,{al:'center',w:700,f:SERIF,st:24,c:'#ffdc6b'});tx(x,'門松・しめ縄・鏡餅を10ステップで深掘り',960,1000,56,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
