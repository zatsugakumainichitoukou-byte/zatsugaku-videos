// 2027-01-01 Taro Explains Japan「Why New Year's Day Was Everyone's Birthday」 大みそかの夜の町 → 暦の板 → 門松の家 → 鏡餅の和室 → 除夜の鐘 → 元日の朝のおせち → お年玉 → 年賀状の町 → 初詣 → 数え年の答え → 初日の出
import * as K from 'film/props.js';import {person} from 'film/taro.js';import {hash,ss,mix,win,cl,V3} from 'film/core.js';import {tx} from 'film/hudkit.js';
const PI=Math.PI,{THREE}=K;
const face=(dx,dz)=>Math.atan2(-dz,dx);
const D=(g,c,m=[0,.25,0,0],q)=>K.deco(K.xf(g,q||{}),[c,m]);const M=(L,o)=>K.mesh(K.merge(L),K.mat(o));
const SANS='"Noto Sans CJK JP"',SERIF='"Noto Serif CJK JP"';
function T2(x,s,X,Y,sz,o={}){x.save();x.font=`${o.w||700} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'center';x.textBaseline='middle';x.globalAlpha*=o.a??1;if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'#fff';x.strokeText(s,X,Y)}x.fillStyle=o.c||'#222';x.fillText(s,X,Y);x.restore()}
function paper(x,w,h,c='#fbf4e2',e='#7a4a2a'){x.fillStyle=c;x.beginPath();x.roundRect(.04,.04,w-.08,h-.08,.12);x.fill();x.lineWidth=.06;x.strokeStyle=e;x.stroke()}
function live(w,h,draw,o){const b=K.board(w,h,draw,o);let last='';b.userData.set=(...a)=>{const k=JSON.stringify(a.map(v=>typeof v=='number'?Math.round(v*60)/60:v));if(k!=last){last=k;b.userData.redraw(...a)}};return b}
// 2Dの枠（HUD）
function panel(x,X,Y,w,h,a){if(a<=0)return false;x.save();x.globalAlpha=a;x.fillStyle='rgba(253,246,227,.94)';x.strokeStyle='#7a4a2a';x.lineWidth=5;x.beginPath();x.roundRect(X,Y,w,h,22);x.fill();x.stroke();x.restore();return true}
function ht(x,s,X,Y,sz,o={}){tx(x,s,X,Y,sz,{al:'center',w:700,c:'#2a1a12',sh:0,...o})}
// ---- 小物 ----
function shrimp(){const L=[];const P=[[1.25,.55,0],[.7,.85,0],[.05,.82,0],[-.5,.55,0],[-.78,.1,0],[-.62,-.28,0],[-.3,-.42,0]];L.push(K.deco(K.tube(P,u=>.34*(1-u*.62),16,60),(p,n)=>[K.lerpC(0xd8321e,0xf7a56a,cl(.5+.5*Math.sin(Math.atan2(p.y-.2,p.x)*9))*.6+(n.y*.5+.5)*.3),[0,.9,0,0]]));L.push(D(K.xf(K.ball(.36,16,12),{s:[1.25,.9,.9]}),0xe0452a,[0,.9,0,0],{p:[1.35,.58,0]}));for(const s of[1,-1]){L.push(K.deco(K.tube([[1.6,.7,s*.08],[2.4,1.4,s*.3],[3.4,1.75,s*.9],[4.3,1.5,s*1.4]],.025,5,40),[0xc8321e,[0,.4,0,0]]),D(K.ball(.07,10,8),0x111111,[0,1,0,0],{p:[1.62,.78,s*.2]}));for(let i=0;i<5;i++)L.push(K.deco(K.tube([[.9-i*.32,.55-i*.06,s*.18],[.85-i*.32,.2-i*.05,s*.32],[.95-i*.32,-.05-i*.03,s*.36]],.025,5,10),[0xe8603a,[0,.4,0,0]]))}L.push(D(K.xf(K.ball(.4,14,8),{s:[.5,.16,1.1]}),0xd8321e,[0,.6,0,0],{p:[-.18,-.5,0],r:[0,0,.3]}));return M(L)}
function envelope(){return M([D(K.rbox(.5,.75,.04,.02),0xfbf7ef,[0,.2,0,0]),D(K.box(.5,.12,.045),0xd2342e,[0,.2,0,0],{p:[0,.12,0]}),D(K.xf(K.ball(.06,10,8),{s:[1,1,.3]}),0xe8b830,[.1,.6,0,0],{p:[0,.12,.03]})])}
// 寺の鐘（梵鐘）と鐘つき堂
function bonsho(){const p=[[0,2.5],[.35,2.5],[.55,2.42],[.72,2.2],[.8,1.8],[.84,.6],[.9,.2],[.95,.06],[.95,0],[.84,0],[.8,.1],[.76,.6],[.72,1.8],[0,1.9]].map(([a,b])=>new THREE.Vector2(a,b));const g=new THREE.LatheGeometry(p,48);const L=[K.deco(g,(q,n)=>{const band=Math.abs(q.y-1.25)<.05||Math.abs(q.y-.45)<.05||Math.abs(q.y-2.05)<.04;const knob=q.y>1.5&&q.y<2.0&&Math.sin(Math.atan2(q.z,q.x)*12)>.6&&Math.sin(q.y*30)>.2;return[band||knob?0x8a7448:0x4e4030,[0,1.4,0,0]]})];L.push(D(K.tor(.22,.07,8,20),0x4e4030,[0,1.2,0,0],{p:[0,2.62,0]}));for(const a of[0,PI/2])L.push(D(K.xf(K.cyl(.13,.13,.04,16),{r:[0,0,PI/2]}),0x8a7448,[0,1,0,0],{p:[Math.cos(a)*.84,.55,Math.sin(a)*.84],r:[0,-a,0]}));return M(L)}
function belfry(){const L=[],c=0x5a3a24;for(const a of[1,-1])for(const b of[1,-1])L.push(D(K.box(.32,5.6,.32),c,[0,.2,0,0],{p:[a*1.9,2.8,b*1.9]}));for(const b of[1,-1])L.push(D(K.box(4.4,.3,.34),c,[0,.2,0,0],{p:[0,5.4,b*1.9]}),D(K.box(.34,.3,4.4),c,[0,.2,0,0],{p:[b*1.9,5.4,0]}));L.push(D(K.box(4.2,.3,.4),c,[0,.2,0,0],{p:[0,5.6,0]}));const s=new THREE.Shape();s.moveTo(-3.4,0);s.quadraticCurveTo(-1.2,.6,0,2.1);s.quadraticCurveTo(1.2,.6,3.4,0);const g=new THREE.ExtrudeGeometry(s,{depth:6.6,bevelEnabled:false});g.deleteAttribute('uv');L.push(D(g,0x2a2c30,[0,.35,0,0],{p:[0,5.75,-3.3]}));L.push(D(K.box(5.4,.5,5.4),0x8a8478,[0,.1,0,0],{p:[0,.25,0]}));return M(L,{pat:K.PAT.wood})}
function postbox(){return M([D(K.cyl(.45,.45,1.6,28),0xd2281e,[0,.9,0,0],{p:[0,1.3,0]}),D(K.xf(K.ball(.47,28,12),{s:[1,.45,1]}),0xd2281e,[0,.9,0,0],{p:[0,2.1,0]}),D(K.box(.5,.07,.2),0x1a1210,[0,.2,0,0],{p:[.0,1.75,.4]}),D(K.cyl(.2,.24,.5,16),0x3a3a3a,[0,.3,0,0],{p:[0,.25,0]})])}
function crowd(n,area,seed=1){const L=[];const C=[0x2a2a34,0x4a3a2e,0x6a2a2a,0x2a3a5a,0x3a4a3a,0x8a7a6a,0x1a1a1a,0x5a4a6a];for(let i=0;i<n;i++){const x=area[0]+hash(i*3+seed)*(area[1]-area[0]),z=area[2]+hash(i*7+seed)*(area[3]-area[2]),h=.9+hash(i+seed*9)*.25,c=C[i%C.length];L.push(D(K.cyl(.26*h,.36*h,1.5*h,10),c,[0,.2,0,0],{p:[x,.75*h,z]}),D(K.ball(.24*h,12,8),0xf2c49a,[0,.2,0,0],{p:[x,1.75*h,z]}),D(K.xf(new THREE.SphereGeometry(.25*h,12,6,0,PI*2,0,PI*.5)),hash(i)>.8?0xb8b0a8:0x1a1210,[0,.3,0,0],{p:[x,1.8*h,z]}))}return M(L)}
function lowTable(w=4,d=2.6,h=.75,c=0x6a3a20){return K.table(w,d,h,c)}
// 年齢の札
function ageTag(){return live(1.4,1,(x,w,h,n,a)=>{x.globalAlpha=a??1;paper(x,w,h,'#fffef6','#b3231c');T2(x,String(n),w/2,h/2+.04,.62,{c:'#b3231c',f:SERIF})},{alpha:true,bright:.85})}
export default c=>{const {T,E,talk,END}=c;const scenes=[],H={};const OX=i=>i*200;const W2=(i,x,y,z)=>V3(OX(i)+x,y,z);const S=k=>T(k,-.15);
 const taro=(o={})=>person({shirt:0x2f79c9,...o});const mom=()=>person({hairStyle:'bun',hair:0x2a1a12,shirt:0xc06a4a,pants:0x3a3a5a,hat:'none'});const dad=()=>person({hat:'none',shirt:0x4a5a7a,pants:0x2a2a34});const grandma=()=>person({hairStyle:'bun',hair:0xc9c2b8,shirt:0x8a4a5a,pants:0x4a3a3a,hat:'none'});
 const TID=['o2','o5','o8','a6','b2','b8','c7','c10','d4','d8','e5','e11','f3','f7','g4','h5','h8','i4','i7','z4'];
 const react=t=>{let s=0;for(const id of TID)s=Math.max(s,win(t,T(id,-.1),E(id,.3),.15,.3));return s};
 const tset=(p,t,o={})=>{const r=react(t);p.set(t,{talk:talk('T'),sup:r*.7,arm:[{up:r*2.3,out:.3},{up:r*1.4,out:.3,bend:.4}],hop:r*.18*Math.abs(Math.sin(t*7)),...o})};
 const sky0=()=>{for(let i=0;i<5;i++){}};
 // ===== 0 大みそかの夜の町（赤ちゃんの年の板） =====
 scenes.push({from:0,to:S('a1'),origin:[0,0,0],sky:'night',shadow:{c:[0,1,0],r:16},build(g){g.add(K.ground(170,0xeef3fa,0xd3deee,'snow',1));
   const h=K.house(8,3.6,3.4,{wall:0xeae2d0,roof:0x2a3038});h.position.set(-1,0,-5);g.add(h);for(let i=0;i<4;i++){const q=K.house(6+hash(i)*2,3.4,3+hash(i+3),{wall:[0xd8d0c0,0xe6dccb,0xcfc6b5,0xe0d6c6][i],roof:[0x3a4048,0x4a3a34,0x2a3038,0x3a3430][i]});q.position.set([-14,11,-22,20][i],0,[-7,-7,-14,-15][i]);g.add(q)}
   for(const s of[1,-1]){const k=K.kadomatsu();k.position.set(-1+s*1.6,0,-2.6);g.add(k)}
   for(let i=0;i<6;i++){const t=K.pine(4+hash(i)*2,i);t.position.set([-9,-7,7,9,-18,17][i],0,-8-hash(i+4)*5);g.add(t)}
   for(let i=0;i<4;i++){const l=K.lantern();l.scale.setScalar(.7);const lx=[-11,-7,7,11][i];l.position.set(lx,2.6,-1.8);g.add(l);g.add(M([D(K.cyl(.06,.06,2.2,8),0x3a2a1a,[0,.2,0,0],{p:[lx,1.1,-1.8]})]))}
   H.b0=live(4.6,3,(x,w,h,ph)=>{paper(x,w,h,'#fdf6e3','#1e3f7a');T2(x,'Old Japan',w/2,.38,.3,{c:'#1e3f7a'});const A=[['Dec 31','born','1'],['Jan 1','next day','2']];A.forEach(([d,s,n],i)=>{const X=w*(i?.73:.27),a=i?ph:1;x.globalAlpha=a;x.fillStyle=i?'#ffe9b0':'#e8f0fa';x.beginPath();x.roundRect(X-1,.75,2,1.95,.12);x.fill();T2(x,d,X,1.0,.3,{c:'#b3231c',f:SERIF});x.fillStyle='#f6d2b0';x.beginPath();x.arc(X,1.48,.22,0,7);x.fill();x.fillStyle='#2a1a12';x.beginPath();x.arc(X-.07,1.45,.03,0,7);x.arc(X+.07,1.45,.03,0,7);x.fill();T2(x,'age',X-.35,2.25,.22,{c:'#555'});T2(x,n,X+.28,2.22,.5,{c:'#b3231c',f:SERIF});x.globalAlpha=1});x.globalAlpha=ph;T2(x,'→',w/2,1.7,.5,{c:'#b3231c'});x.globalAlpha=1},{bright:.78});H.b0.position.set(-6.4,3.2,-1.2);H.b0.rotation.y=.35;g.add(H.b0);
   const t=taro();t.g.position.set(3.4,0,1.6);g.add(t.g);H.t0=t;H.sn=K.petals(220,0xffffff);g.add(H.sn)},
  update(t){c.G.uP1.value.set(-1,2.4,-1.2);c.G.uC1.value.set(1.4,.9,.45);c.G.uP2.value.set(-6.4,3.4,.6);c.G.uC2.value.set(.6,.55,.5);H.sn.userData.fall(t,V3(0,4,0),[30,10,20]);H.b0.userData.set(ss(T('o1',3),T('o1',4.2),t));
   const wk=ss(T('o6'),T('o8',-1),t);H.t0.g.position.set(mix(3.4,1.6,wk),0,mix(1.6,.2,wk));H.t0.g.rotation.y=mix(face(-.6,1),face(-1,-.6),ss(T('o6',-.5),T('o6',1.5),t));tset(H.t0,t,{walk:win(t,T('o6'),T('o8',-1),.5,.5)*1.0,look:win(t,T('o1',1),E('o1'),.5)*.5})}});
 // ===== 1 暦の板（スタジオ） =====
 scenes.push({from:S('a1'),to:S('b1'),origin:[OX(1),0,0],sky:'studio',shadow:{c:[0,1,0],r:9},build(g){g.add(M([D(K.cyl(7,7.2,.3,64),0x2a4a86,[0,.6,0,0],{p:[0,-.15,0]}),D(K.cyl(7.6,7.8,.2,64),0x1a2a4a,[0,.3,0,0],{p:[0,-.25,0]})]));
   H.cal=live(8,5,(x,w,h,ph,u)=>{paper(x,w,h,'#fdf6e3','#7a4a2a');
     if(ph==0){T2(x,'When was New Year?',w/2,.6,.42,{c:'#1e3f7a'});[['Old lunar calendar',0],['Western calendar',1]].forEach(([s,i])=>{const X=w*(i?.73:.27);x.fillStyle=i?'#ffe9b0':'#dfe8f6';x.beginPath();x.roundRect(X-1.7,1.2,3.4,3.3,.15);x.fill();T2(x,s,X,1.6,.3,{c:'#2a1a12'});x.fillStyle=i?'#e8a020':'#6a8ad0';x.beginPath();x.arc(X,2.7,.6,0,7);x.fill();if(!i){x.fillStyle='#dfe8f6';x.beginPath();x.arc(X+.3,2.55,.55,0,7);x.fill()}T2(x,i?'Jan 1':'a different day',X,3.9,.3,{c:'#b3231c'})});T2(x,'≠',w/2,2.8,.8,{c:'#b3231c'})}
     else if(ph==1){T2(x,'November 1872',w/2,.75,.5,{c:'#b3231c',f:SERIF});T2(x,'改暦',w/2,2.1,1.1,{c:'#2a1a12',f:SERIF});T2(x,'kaireki = calendar reform',w/2,3.2,.32,{c:'#1e3f7a'});T2(x,'Meiji government: "Switch to the solar calendar"',w/2,4.1,.26,{c:'#444'})}
     else{T2(x,'12th month, Meiji 5 (1872)',w/2,.55,.36,{c:'#1e3f7a'});const cw=1.02,ch=.72;for(let i=0;i<30;i++){const X=.45+(i%7)*cw,Y=1.0+Math.floor(i/7)*ch;x.fillStyle=i<2?'#ffffff':'#f1ead6';x.fillRect(X,Y,cw-.08,ch-.08);T2(x,String(i+1),X+cw/2-.04,Y+ch/2-.04,.3,{c:i<2?'#2a1a12':'#999'});if(i>=2&&u>0){const k=cl(u*30-(i-2)*.6);x.save();x.globalAlpha=k;x.strokeStyle='#e8452c';x.lineWidth=.06;x.beginPath();x.moveTo(X+.15,Y+.1);x.lineTo(X+cw-.23,Y+ch-.18);x.moveTo(X+cw-.23,Y+.1);x.lineTo(X+.15,Y+ch-.18);x.stroke();x.restore()}}
       if(u>0){x.save();x.globalAlpha=cl(u*3);x.fillStyle='#ffe08a';x.beginPath();x.roundRect(2.6,3.86,4.9,.86,.12);x.fill();x.strokeStyle='#b3231c';x.lineWidth=.06;x.stroke();T2(x,'Day 3  =  January 1, 1873',5.05,4.3,.34,{c:'#b3231c'});x.restore()}}},{bright:.8});
   H.cal.position.set(0,3.6,-2.6);g.add(H.cal);const t=taro();t.g.position.set(4.6,0,1);t.g.rotation.y=face(-1,-.4);g.add(t.g);H.t1=t},
  update(t){const ph=t<T('a3',-.2)?0:t<T('a5',-.2)?1:2;H.cal.userData.set(ph,ph==2?ss(T('a5',1),T('a5',4),t)+(t>T('a7')?0:0):0);tset(H.t1,t,{look:.3})}});
 // ===== 2 門松の家（昼） =====
 scenes.push({from:S('b1'),to:S('c1'),origin:[OX(2),0,0],sky:'day',shadow:{c:[0,1,0],r:13},build(g){g.add(K.ground(160,0x86a860,0x5f8a48,'grass',1));g.add(K.mesh(K.merge([K.deco(K.xf(K.box(6,.08,5),{p:[0,.03,0]}),[0xb9b2a4,[0,.05,0,0]])]),K.mat({pat:K.PAT.stone})));
   const h=K.house(8,3.4,3.6,{wall:0xeee4cc,roof:0x3a4250});h.position.set(0,0,-4.4);g.add(h);H.km=[];for(const s of[1,-1]){const k=K.kadomatsu();k.position.set(s*1.7,0,-2.2);g.add(k);H.km.push(k)}
   for(let i=0;i<5;i++){const t=K.pine(4.5+hash(i)*2,i);t.position.set([-9,-7,7,9.5,12][i],0,-5-hash(i+4)*5);g.add(t)}const m=K.mountain(60,30);m.position.set(-40,-2,-120);g.add(m);for(let i=0;i<5;i++){const q=K.cloud(2.4+hash(i)*2,i*9);q.position.set(-40+i*19,22+hash(i)*8,-70);g.add(q)}
   H.god=M([D(K.ball(.35,20,14),0xfff0b0,[3,0,0,0])]);H.god.material.userData.noShadow=true;g.add(H.god);H.gs=K.petals(60,0xffe08a);g.add(H.gs);
   const t=taro();t.g.position.set(3.2,0,2.2);t.g.rotation.y=face(-1,-.5);g.add(t.g);H.t2=t},
  update(t){const u=ss(T('b4',1),T('b5',2),t);H.god.position.set(mix(6,-1.7,u),mix(14,3.1,u),mix(-12,-2.2,u));H.god.visible=t>T('b3',2);const pul=1+.12*Math.sin(t*5);H.god.scale.setScalar(H.god.visible?pul:0.001);H.gs.userData.fall(t,V3(H.god.position.x,H.god.position.y-.5,H.god.position.z),[2.4,2.4,2.4],.3);H.gs.visible=H.god.visible;
   if(H.god.visible){c.G.uP1.value.set(OX(2)+H.god.position.x,H.god.position.y,H.god.position.z);c.G.uC1.value.set(1.2,1,.4)}
   tset(H.t2,t,{look:win(t,T('b4'),E('b6'),.6)*.5})}});
 // ===== 3 鏡餅の和室 =====
 scenes.push({from:S('c1'),to:S('d1'),origin:[OX(3),0,0],sky:'room',shadow:{c:[0,1,0],r:8},build(g){g.add(K.room(14,11));const tb=lowTable(3,2.2,.8);tb.position.set(-.6,0,-2.6);g.add(tb);
   H.kg=K.kagami();H.kg.scale.setScalar(1.5);H.kg.position.set(-.6,.8,-2.6);g.add(H.kg);
   H.pc=new THREE.Group();for(let i=0;i<9;i++){const p=M([D(K.xf(K.ball(.32,10,8),{s:[1.2,.6,.9]}),0xfdfbf3,[0,.4,0,0])]);p.position.set((hash(i)-.5)*1.6,.14,(hash(i+5)-.5)*1);p.rotation.set(hash(i+2)*2,hash(i+3)*3,hash(i+4));H.pc.add(p)}H.pc.position.set(-.6,.8,-2.6);g.add(H.pc);
   H.ham=M([D(K.box(.5,.5,.9),0x8a5a2e,[0,.3,0,0],{p:[0,0,0]}),D(K.cyl(.06,.06,1.6,8),0x6a4022,[0,.3,0,0],{p:[0,.8,0]})],{pat:K.PAT.wood});g.add(H.ham);
   const t=taro();t.g.position.set(2.6,0,.2);t.g.rotation.y=face(-1,-.9);g.add(t.g);H.t3=t},
  update(t){const br=T('c8',3);const k=ss(br-.1,br+.1,t);H.kg.visible=k<.5;H.pc.visible=k>=.5;const hu=win(t,T('c8',1.4),br+.6,.8,.4);H.ham.position.set(-.6+.9-hu*.2,2.4+hu*.6-(t>br-.3&&t<br+.2?1.2*Math.sin((t-br+.3)/.5*PI):0),-2.6);H.ham.rotation.z=.6;H.ham.visible=hu>.01;
   for(let i=0;i<H.pc.children.length;i++){const p=H.pc.children[i],q=ss(br,br+.8,t);p.position.x=(hash(i)-.5)*(.6+q*1.6);p.position.z=(hash(i+5)-.5)*(.4+q*1)}
   tset(H.t3,t,{look:.4,happy:win(t,T('c10'),E('c10',.5),.3)*.8})}});
 // ===== 4 除夜の鐘（夜の寺） =====
 const STR=[T('d2',3),T('d3',.2)];{let a=T('d3',4),b=T('d9',2);const n=104;for(let i=0;i<n;i++)STR.push(mix(a,b,Math.pow(i/(n-1),1.6)));STR.push(T('d9',4.5));STR.push(T('d10',2.4))}
 const hits=t=>{let n=0;for(const s of STR)if(t>=s)n++;return n};
 scenes.push({from:S('d1'),to:S('e1'),origin:[OX(4),0,0],sky:'night',shadow:{c:[0,2,0],r:14},build(g){g.add(K.ground(150,0xeef3fa,0xd3deee,'snow',1));g.add(belfry());H.bell=bonsho();H.bell.position.set(0,2.75,0);g.add(H.bell);
   H.log=new THREE.Group();const lg=M([D(K.xf(K.cyl(.2,.2,2.4,14),{r:[0,0,PI/2]}),0x9a7a4a,[0,.3,0,0])],{pat:K.PAT.wood});lg.position.set(1.2,-1.3,0);H.log.add(lg,M([D(K.cyl(.03,.03,1.3,6),0xd9c27a,[0,.1,0,0],{p:[.5,-.65,0]}),D(K.cyl(.03,.03,1.3,6),0xd9c27a,[0,.1,0,0],{p:[1.9,-.65,0]})]));H.log.position.set(.9,5.3,0);g.add(H.log);
   const tp=K.house(12,5,4.4,{wall:0x6a4a34,roof:0x2a2c30});tp.position.set(-2,0,-11);g.add(tp);for(let i=0;i<6;i++){const l=K.lantern();l.position.set((i%2?1:-1)*5.6,1.5,6-(i>>1)*3.4);g.add(l)}
   for(let i=0;i<7;i++){const t=K.tree(4+hash(i)*2,0x24382c,0x3c5a44,i);t.position.set(-12+i*4,0,-16-hash(i)*3);g.add(t)}
   const mk=person({hat:'none',hairStyle:'bald',shirt:0x2a2a30,pants:0x2a2a30,skin:0xf2c49a});mk.g.position.set(3.8,0,.4);mk.g.rotation.y=face(-1,0);g.add(mk.g);H.monk=mk;
   const t=taro();t.g.position.set(-3.6,0,3);t.g.rotation.y=face(1,-.8);g.add(t.g);H.t4=t;H.sn=K.petals(200,0xffffff);g.add(H.sn)},
  update(t){c.G.uP1.value.set(OX(4)+5.6,1.8,4.6);c.G.uC1.value.set(1.5,.8,.35);c.G.uP2.value.set(OX(4)-5.6,1.8,1.2);c.G.uC2.value.set(1.2,.6,.3);H.sn.userData.fall(t,V3(0,4,1),[24,10,16]);
   let last=-99,next=99;for(const s of STR){if(s<=t)last=s;else{next=s;break}}const back=ss(next-1.4,next-.35,t)*(next-last>1.2?1:0),hit=ss(next-.35,next,t);let sw=back*.55-hit*.55;if(t-last<.5)sw=-(1-ss(last,last+.5,t))*.05;let px=Math.max(0,back-hit)*.7;if(next-last<=1.2&&next<99){const q=Math.sin(t*PI*1.6);px=Math.max(0,q)*.45;sw=-q*.2}H.log.rotation.z=-sw*.6;H.log.position.x=.9+px;
   const sh=Math.exp(-(t-last)*3)*(t>=last?1:0);H.bell.rotation.z=sh*.02*Math.sin((t-last)*18);
   H.monk.set(t,{arm:[{up:1.4+back*.6,out:.2,bend:.3},{up:1.3+back*.6,out:.2,bend:.3}],lean:-back*.15});tset(H.t4,t,{look:-.2})}});
 // ===== 5 元日の朝・おせち =====
 scenes.push({from:S('e1'),to:S('f1'),origin:[OX(5),0,0],sky:'room',shadow:{c:[0,1,0],r:8},build(g){g.add(K.room(16,12,{wall:0xe9dcc0}));const tb=lowTable(7,3.4,.8,0x5a2a1a);tb.position.set(0,0,-1.6);g.add(tb);
   H.jb=[0,1,2].map(i=>{const j=new THREE.Group();j.add(K.jubako(2,.6));g.add(j);return j});H.lid=K.lid(2);g.add(H.lid);
   // 中身
   const kur=[];for(let i=0;i<40;i++)kur.push(D(K.xf(K.ball(.11,10,8),{s:[1.1,.9,1]}),0x141018,[0,1.6,0,0],{p:[-.7+(i%8)*.2,.2+Math.floor(i/8)%2*.1,-.7+Math.floor(i/8)*.3]}));H.jb[0].add(M(kur));
   const sp=shrimp();sp.scale.setScalar(.32);sp.position.set(0,.35,0);sp.rotation.y=.4;H.jb[1].add(sp);const sp2=shrimp();sp2.scale.setScalar(.28);sp2.position.set(-.3,.32,.5);sp2.rotation.y=-2.4;H.jb[1].add(sp2);
   const kz=[];for(let i=0;i<6;i++)kz.push(D(K.rbox(.6,.22,.32,.08),0xf2c84a,[0,.9,0,0],{p:[-.45+(i%2)*.9,.12,-.6+Math.floor(i/2)*.6]}));H.jb[2].add(M(kz,{bump:1.4,bs:4}));
   const m=mom();m.g.position.set(-5.2,0,-3.8);m.g.rotation.y=face(1,.6);g.add(m.g);H.m5=m;const t=taro();t.g.position.set(4.6,0,.6);t.g.rotation.y=face(-1,-.4);g.add(t.g);H.t5=t},
  update(t){const lu=ss(T('e2',.5),T('e2',2.2),t);H.lid.position.set(lu*2.6,.8+.6*3+.02+Math.sin(lu*PI)*.9-lu*1.8,lu*.4);H.lid.rotation.z=-Math.sin(lu*PI)*.3;
   const sp=ss(T('e6',.4),T('e6',3),t);H.jb.forEach((j,i)=>{const sx=(i-1)*2.5;j.position.set(mix(0,sx,sp),.8+mix(i*.6,0,sp)+Math.sin(sp*PI)*.4*(i?1:0),0-1.6+.0);});
   H.lid.visible=true;H.m5.set(t,{arm:[{up:win(t,T('e2',.3),T('e2',2.4),.3)*1.6,out:.2},null],look:.2});tset(H.t5,t,{look:-.2,happy:win(t,T('e11'),E('e11',.4),.3)*.7})}});
 // ===== 6 お年玉 =====
 scenes.push({from:S('f1'),to:S('g1'),origin:[OX(6),0,0],sky:'room',shadow:{c:[0,1,0],r:8},build(g){g.add(K.room(14,11,{wall:0xdcd0b4}));const tb=lowTable(3.4,2.4,.7,0x7a4a2a);tb.position.set(0,0,-2.6);g.add(tb);const k=K.kagami();k.position.set(-4.4,.3,-4.2);g.add(k);
   const gm=grandma();gm.g.position.set(-1.6,0,0);gm.g.rotation.y=face(1,.1);g.add(gm.g);H.gm=gm;const t=taro();t.g.position.set(1.6,0,.2);t.g.rotation.y=face(-1,0);g.add(t.g);H.t6=t;
   H.env=envelope();g.add(H.env);H.mo=K.mochi('round');H.mo.scale.setScalar(.7);g.add(H.mo);H.glow=K.petals(40,0xffe08a);g.add(H.glow)},
  update(t){const give=ss(T('f2',.5),T('f2',3),t);const P=V3(mix(-1.0,.95,give),mix(1.6,1.2,give)+Math.sin(give*PI)*.25,.15);const sw=ss(T('f4',.2),T('f4',1.2),t);H.env.position.copy(P);H.env.rotation.y=PI/2;H.env.scale.setScalar(1-sw+.001);H.mo.position.copy(P).add(V3(0,-.05,0));H.mo.scale.setScalar(.6*sw+.001);H.glow.visible=sw>.1;H.glow.userData.fall(t,P,[1.2,1.2,1.2],.2);
   H.gm.set(t,{arm:[{up:1.3*(1-give*.6)*win(t,T('f2'),T('f6'),.4),out:.1,bend:.2},null],look:.1,happy:.4});tset(H.t6,t,{arm:[{up:Math.max(react(t)*2.3,1.2*ss(T('f2',2),T('f2',3),t)),out:.2,bend:.3},null]})}});
 // ===== 7 年賀状の町（朝） =====
 scenes.push({from:S('g1'),to:S('h1'),origin:[OX(7),0,0],sky:'morning',shadow:{c:[0,1,0],r:14},build(g){g.add(K.ground(170,0x9a9a92,0x7a7a74,'stone',.3));for(let i=0;i<5;i++){const q=K.house(6,3.4,3.4,{wall:[0xe6dccb,0xd8d0c0,0xeee4cc,0xcfc6b5,0xe0d6c6][i],roof:[0x3a4048,0x4a3a34,0x2a3038,0x3a3430,0x30383e][i]});q.position.set(-16+i*8,0,-6);g.add(q)}
   const pb=postbox();pb.position.set(-3,0,0);g.add(pb);H.pm=person({hat:'cap',cap:0x2a3a5a,band:0x1a2a4a,shirt:0x2a3a5a,pants:0x2a3a5a});g.add(H.pm.g);
   H.cards=K.petals(120,0xfffaf0);g.add(H.cards);
   H.ch=live(5,3.4,(x,w,h,a,b)=>{paper(x,w,h,'#fdf6e3','#b3231c');T2(x,'New Year postcards issued',w/2,.4,.28,{c:'#2a1a12'});const base=3.0,mx=1.75;[[a,'for 2004','about 4.4 billion','#e8452c'],[b,'for 2027','about 556 million','#2f7ae0']].forEach(([u,l,s,cc],i)=>{const X=1.3+i*2.4,hh=mx*(i?.556/4.4:1)*u;x.fillStyle=cc;x.fillRect(X-.45,base-hh,.9,hh);T2(x,l,X,base+.2,.22,{c:'#2a1a12'});if(u>.95)T2(x,s,X,base-hh-.2,.2,{c:cc})})},{bright:.8});H.ch.position.set(4.6,2.8,-2.4);H.ch.rotation.y=-.3;g.add(H.ch);
   H.nc=K.board(1.1,.75,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);T2(x,'謹賀新年',w/2,.24,.16,{c:'#b3231c',f:SERIF});T2(x,'Happy New Year',w/2,.48,.1,{c:'#2a1a12'});x.fillStyle='#e8452c';x.beginPath();x.arc(w-.2,h-.15,.07,0,7);x.fill()},{bright:.8});g.add(H.nc);
   const t=taro();t.g.position.set(.6,0,2);t.g.rotation.y=face(1,1);g.add(t.g);H.t7=t},
  update(t){const wk=cl((t-S('g1'))/(T('g3')-S('g1')));H.pm.g.position.set(mix(-12,-4.2,wk),0,1.2);H.pm.g.rotation.y=face(1,0);H.pm.set(t,{walk:wk<1?1:0,arm:[{up:.6,out:.3},null]});H.cards.visible=t<T('g3');H.cards.userData.fall(t*1.3,V3(-6,2.5,-3),[14,4,4],.4);
   H.ch.userData.set(ss(T('g3',2),T('g3',4),t),ss(T('g5',2),T('g5',4),t));const r=ss(T('g6',-1),T('g6'),t);H.nc.position.set(.6+.55,1.6+r*.2,2+.35);H.nc.rotation.set(-.3,-.6,0);H.nc.visible=t>T('g6',-1.2);tset(H.t7,t,{arm:[{up:Math.max(react(t)*2.3,1.1*r),out:.1,bend:.6},null],look:r*.3})}});
 // ===== 8 初詣 =====
 scenes.push({from:S('h1'),to:S('i1'),origin:[OX(8),0,0],sky:'day',shadow:{c:[0,1,0],r:18},build(g){g.add(K.ground(180,0x8a8a7a,0x6a7a5a,'stone',.4));g.add(K.mesh(K.merge([K.deco(K.xf(K.box(8,.06,40),{p:[0,.03,-8]}),[0xcfc8b4,[0,.05,0,0]])]),K.mat({pat:K.PAT.stone})));
   const o=K.torii(6);o.rotation.y=-PI/2;o.position.set(0,0,4);g.add(o);const hall=K.house(14,6,5,{wall:0xc8321e,roof:0x3a5a4a});hall.position.set(0,0,-24);g.add(hall);for(let i=0;i<10;i++){const l=K.lantern();l.position.set((i%2?1:-1)*4.6,1.6,2-(i>>1)*5);g.add(l)}
   for(let i=0;i<12;i++){const t=K.tree(6+hash(i)*3,0x2f5a35,0x5a8a48,i);t.position.set((i%2?1:-1)*(9+hash(i)*5),0,6-i*3.4);g.add(t)}
   H.cr=crowd(260,[-3.6,3.6,-22,8],3);g.add(H.cr);
   H.om=K.board(.6,1.3,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);T2(x,'大',w/2,.35,.26,{c:'#b3231c',f:SERIF});T2(x,'吉',w/2,.65,.26,{c:'#b3231c',f:SERIF});T2(x,'great luck',w/2,1.0,.08,{c:'#2a1a12'})},{bright:.8});g.add(H.om);
   const t=taro();t.g.position.set(5.6,0,7.4);t.g.rotation.y=face(-1,-1);g.add(t.g);H.t8=t},
  update(t){H.cr.position.z=-(t-S('h1'))*.12;const r=ss(T('h6',.5),T('h6',1.5),t);H.om.visible=r>0;H.om.position.set(5.6+.55,1.6+r*.4,7.4+.6);H.om.rotation.y=-.6;tset(H.t8,t,{arm:[{up:Math.max(react(t)*2.3,1.2*r),out:.1,bend:.6},null],look:r*.3})}});
 // ===== 9 答え・数え年 =====
 const FAM=[['gm',72,-4.2],['dad',41,-1.6],['mom',39,.9],['baby',0,3.0]];
 const ageAdd=t=>(t>T('i3',2)&&t<T('i6',-.2))||t>T('i6',4.2)?1:0;
 scenes.push({from:S('i1'),to:S('z1'),origin:[OX(9),0,0],sky:'studio',shadow:{c:[0,1,0],r:10},build(g){g.add(M([D(K.cyl(8,8.2,.3,64),0x6a2a2a,[0,.6,0,0],{p:[0,-.15,0]}),D(K.cyl(8.6,8.8,.2,64),0x3a1a1a,[0,.3,0,0],{p:[0,-.25,0]})]));
   H.fam={};H.tag={};for(const[k,a,x]of FAM){const p=k=='gm'?grandma():k=='dad'?dad():k=='mom'?mom():person({hat:'none',hairStyle:'bald',shirt:0xf6efe0,pants:0xf6efe0});if(k=='baby')p.g.scale.setScalar(.42);p.g.position.set(x,0,-1);p.g.rotation.y=face(0,1);g.add(p.g);H.fam[k]=p;const tg=ageTag();tg.position.set(x,k=='baby'?2.0:3.5,-1);g.add(tg);H.tag[k]=tg}
   H.dc=live(3.6,2.4,(x,w,h,ph)=>{paper(x,w,h,'#fffef6','#b3231c');x.fillStyle='#b3231c';x.fillRect(.04,.04,w-.08,.6);T2(x,ph?'JANUARY':'DECEMBER',w/2,.35,.3,{c:'#fff'});T2(x,ph?'1':'31',w/2,1.4,1.0,{c:ph?'#b3231c':'#2a1a12',f:SERIF})},{bright:.8});H.dc.position.set(0,5.9,-5.6);g.add(H.dc);
   const t=taro();t.g.position.set(5.6,0,1.6);t.g.rotation.y=face(-1,-.4);g.add(t.g);H.t9=t;H.cf=K.petals(120,0xffd34d);g.add(H.cf)},
  update(t){const add=ageAdd(t);for(const[k,a]of FAM){let n=a+add;let vis=1;if(k=='baby'){vis=t>T('i2',-.2)?1:0;n=1+(t>T('i6',4.2)?1:(t>T('i3',2)&&t<T('i6',-.2)?1:0))}H.tag[k].visible=!!vis;H.fam[k].g.visible=!!vis;H.tag[k].userData.set(n,1);const pop=Math.max(win(t,T('i3',2),T('i3',3),.1,.5),win(t,T('i6',4.2),T('i6',5.2),.1,.5));H.tag[k].scale.setScalar(1+pop*.35);H.fam[k].set(t,{hop:pop*.2,happy:add*.5,arm:[{up:pop*2.4,out:.4},{up:pop*2.4,out:.4}]})}
   H.dc.userData.set(add);H.cf.visible=add>0&&(t<T('i4')||(t>T('i6',4)&&t<T('i8')));H.cf.userData.fall(t,V3(0,6,-1),[14,8,6],1.2);tset(H.t9,t,{look:-.3})}});
 // ===== 10 初日の出 =====
 scenes.push({from:S('z1'),to:99999,origin:[OX(10),0,0],sky:'morning',shadow:{c:[0,1,0],r:12},build(g){g.add(K.ground(200,0x7a9a58,0x5a7a40,'grass',2));const m=K.mountain(70,36);m.position.set(-20,-2,-130);g.add(m);const m2=K.mountain(50,24);m2.position.set(40,-2,-110);g.add(m2);for(let i=0;i<6;i++){const q=K.cloud(2.4+hash(i)*2,i*9);q.position.set(-50+i*20,20+hash(i)*8,-80);g.add(q)}
   for(const s of[1,-1]){const k=K.kadomatsu();k.position.set(s*3.2,0,-1.6);g.add(k)}
   const ps=[grandma(),dad(),mom()];ps.forEach((p,i)=>{p.g.position.set(-2.4+i*1.4,0,.2);p.g.rotation.y=face(0,-1);g.add(p.g)});H.fz=ps;const t=taro();t.g.position.set(1.8,0,.6);t.g.rotation.y=face(.2,-1);g.add(t.g);H.t10=t},
  update(t){H.fz.forEach((p,i)=>p.set(t,{seed:i,arm:[{up:win(t,T('z4'),E('z4',2),.4)*2.6,out:.3},null]}));tset(H.t10,t,{arm:[{up:Math.max(react(t)*2.6,win(t,T('z4'),END,.4)*2.6),out:.3},{up:win(t,T('z4'),END,.4)*2.6,out:.3}]})}});
 // ---- カメラ ----
 const cam=[],cuts=[];const k=(t,a,b,d,x,y,z,f=40)=>cam.push([t,a,b,d,x,y,z,f]);const kc=(t,...q)=>{cuts.push(t);k(t,...q)};const X=OX;
 // 0
 k(0,95,14,24,X(0)-1,2.6,-2,44);k(T('o1',2),80,8,11,X(0)-5,3,-1.5,40);k(E('o1',.2),70,6,9,X(0)-5.6,3.1,-1.2,40);kc(T('o2',-.15),110,4,5.4,X(0)+3.4,2,1.6,40);k(E('o2',.4),118,4,5,X(0)+3.4,2,1.6,40);kc(T('o3',-.15),88,10,17,X(0)-1,2.4,-2,44);k(T('o4'),92,16,24,X(0)-1,3,-3,46);k(T('o5'),96,8,7,X(0)+3,2.2,1.2,40);kc(T('o6',-.15),60,10,15,X(0),2,-1,42);k(T('o7'),40,8,12,X(0),2,-1,42);k(T('o8'),30,6,7,X(0)+1.6,2,.2,40);
 // 1
 kc(S('a1'),90,8,16,X(1),3.2,-1.5,44);k(T('a2'),84,6,13,X(1)-.4,3.4,-2,42);k(T('a3'),92,4,10,X(1),3.6,-2.6,40);k(T('a4'),98,6,11,X(1),3.6,-2.6,40);k(T('a5'),88,4,9.5,X(1),3.6,-2.6,40);kc(T('a6',-.15),140,6,6,X(1)+4.6,2,1,40);k(E('a6',.3),146,6,5.6,X(1)+4.6,2,1,40);kc(T('a7',-.15),94,6,10,X(1),3.6,-2.6,40);k(T('a8'),86,10,13,X(1)+.6,3.2,-1.8,42);k(T('a9'),70,14,16,X(1)+1,2.6,-1,44);
 // 2
 kc(S('b1'),92,10,20,X(2),2.4,-2,44);k(T('b1',4),84,6,9,X(2)-1.7,1.8,-2.2,40);kc(T('b2',-.15),130,6,6,X(2)+3.2,2,2.2,40);k(E('b2',.3),136,6,5.6,X(2)+3.2,2,2.2,40);kc(T('b3',-.15),96,18,22,X(2),4,-3,46);k(T('b4'),88,14,18,X(2)+1,5,-5,46);k(T('b5'),80,6,8,X(2)-1.7,2.4,-2.2,40);k(T('b6'),70,10,24,X(2)-3,4,-5,46);k(T('b7'),100,8,12,X(2),2.2,-2.2,42);kc(T('b8',-.15),140,6,6,X(2)+3.2,2,2.2,40);kc(T('b9',-.15),90,10,13,X(2),2.4,-2.4,42);k(T('b10'),100,6,10,X(2)+.5,2.2,-2,40);
 // 3
 kc(S('c1'),70,16,14,X(3)-.6,1.8,-1.8,44);k(T('c2'),90,10,6.5,X(3)-.6,1.6,-2.6,40);k(T('c3'),100,8,7.5,X(3)-.6,1.6,-2.6,40);k(T('c4'),84,6,5.2,X(3)-.6,1.7,-2.6,38);k(T('c6'),92,12,4.2,X(3)-.6,2.6,-2.6,36);kc(T('c7',-.15),140,6,6,X(3)+2.6,2,.2,40);kc(T('c8',-.15),75,14,8,X(3)-.6,1.6,-2.4,40);k(T('c9'),95,16,7,X(3)-.6,1.4,-2.4,40);kc(T('c10',-.15),130,6,6,X(3)+2.6,2,.2,40);
 // 4
 kc(S('d1'),92,8,22,X(4),3.2,-1,46);k(T('d2'),70,8,11,X(4)+1,3.2,0,42);k(T('d2',4),60,4,9,X(4)+1.6,3.4,0,40);k(T('d3'),88,6,10,X(4),3.4,0,40);kc(T('d4',-.15),55,6,6,X(4)-3.6,2,3,40);kc(T('d5',-.15),100,20,16,X(4),3,-1,44);k(T('d6'),84,12,12,X(4),3.4,0,42);k(T('d7'),110,10,15,X(4),3,0,44);kc(T('d8',-.15),62,6,6,X(4)-3.6,2,3,40);kc(T('d9',-.15),70,6,9,X(4)+1,3.4,0,40);k(T('d10'),92,4,8,X(4)+.4,3.6,0,38);k(T('d11'),95,18,24,X(4),3,-2,46);
 // 5
 kc(S('e1'),90,24,13,X(5),1.4,-1.6,44);k(T('e2'),84,18,10,X(5),1.6,-1.6,42);k(T('e3'),96,14,10,X(5),1.8,-1.6,42);k(T('e4'),88,10,12,X(5)-.5,1.8,-1.4,44);kc(T('e5',-.15),140,6,6,X(5)+4.6,2,.6,40);kc(T('e6',-.15),90,22,12,X(5),1.4,-1.6,44);k(T('e7'),84,40,5.4,X(5)-2.5,1,-1.6,38);k(T('e8'),96,44,5,X(5)-2.5,1,-1.6,38);k(T('e9'),88,40,5,X(5),1,-1.6,38);k(T('e10'),94,42,5,X(5)+2.5,1,-1.6,38);kc(T('e11',-.15),135,6,6,X(5)+4.6,2,.6,40);
 // 6
 kc(S('f1'),90,10,11,X(6),1.8,0,42);k(T('f2'),84,6,7.5,X(6),1.8,.1,40);kc(T('f3',-.15),150,6,5.4,X(6)+1.6,2,.2,40);kc(T('f4',-.15),90,6,4.6,X(6),1.6,.1,36);k(T('f5'),96,8,5,X(6),1.6,.1,36);k(T('f6'),80,10,9,X(6),1.8,0,40);kc(T('f7',-.15),150,6,5.4,X(6)+1.6,2,.2,40);
 // 7
 kc(S('g1'),88,10,18,X(7)-3,2.4,0,44);k(T('g2'),76,8,14,X(7)-3,2.2,0,42);kc(T('g3',-.15),100,6,10,X(7)+4.6,2.8,-2.4,40);k(T('g4',-.3),92,6,9,X(7)+4.6,2.8,-2.4,40);kc(T('g4',-.15),60,6,6,X(7)+.6,2,2,40);kc(T('g5',-.15),96,6,9,X(7)+4.6,2.8,-2.4,40);k(T('g6'),70,8,6,X(7)+.9,1.8,2,40);k(T('g7'),90,10,12,X(7)-.5,2,0,42);
 // 8
 kc(S('h1'),90,10,20,X(8),3,0,46);k(T('h2'),92,22,34,X(8),2,-8,48);k(T('h3'),88,14,30,X(8),4,-14,46);k(T('h4'),94,30,40,X(8),2,-8,50);kc(T('h5',-.15),130,6,6,X(8)+5.6,2,7.4,40);kc(T('h6',-.15),110,8,6,X(8)+5.8,1.9,7.8,40);kc(T('h7',-.15),92,8,14,X(8)+2,2.4,2,44);kc(T('h8',-.15),140,6,6,X(8)+5.6,2,7.4,40);
 // 9
 kc(S('i1'),90,10,16,X(9),2.6,-1,44);k(T('i2'),84,8,7,X(9)+3,1.4,-1,40);k(T('i3'),92,8,14,X(9),2.8,-1,44);k(T('i3',3),96,6,13,X(9),3,-1,44);kc(T('i4',-.15),140,6,6,X(9)+5.6,2,1.6,40);kc(T('i5',-.15),88,8,14,X(9)-.4,2.6,-1,44);k(T('i6'),82,6,10,X(9)+2,2,-1,40);k(T('i6',5),94,8,10.5,X(9)+2,2.2,-1,40);kc(T('i7',-.15),140,6,6,X(9)+5.6,2,1.6,40);kc(T('i8',-.15),90,6,15,X(9),3,-2,44);k(T('i9'),96,10,14,X(9),3.4,-2,44);k(T('i10'),86,8,16,X(9),2.6,-1,44);
 // 10
 kc(S('z1'),90,4,18,X(10),3,-4,46);k(T('z2'),92,8,14,X(10),2.6,-2,44);k(T('z3'),100,6,10,X(10),2,0,42);kc(T('z4',-.15),262,6,8,X(10)+.3,1.9,.4,40);k(E('z4'),276,6,7.4,X(10)+.3,1.9,.4,40);kc(T('z5',-.15),90,6,10,X(10),2,0,42);k(END,90,14,26,X(10),6,-6,48);
 cam.sort((a,b)=>a[0]-b[0]);
 {const P=q=>{const y=q[1]*PI/180,p=q[2]*PI/180;return[q[4]+q[3]*Math.cos(p)*Math.cos(y),q[5]+q[3]*Math.sin(p),q[6]+q[3]*Math.cos(p)*Math.sin(y)]};const add=[];for(let i=0;i+1<cam.length;i++){const A=cam[i],Bk=cam[i+1],dt=Bk[0]-A[0];if(cuts.some(c=>Math.abs(c-Bk[0])<.02))continue;const a=P(A),b=P(Bk),d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),dd=Math.hypot(A[4]-Bk[4],A[5]-Bk[5],A[6]-Bk[6]);if((d+dd)/Math.max(dt,.01)>2.2&&dt>.1){cuts.push(Bk[0]);add.push([Bk[0]-.04,A[1]+4,A[2],A[3]*.94,A[4],A[5],A[6],A[7]])}}cam.push(...add);cam.sort((a,b)=>a[0]-b[0]);for(let i=cam.length-1;i>0;i--)if(cam[i][0]-cam[i-1][0]<.025)cam.splice(i-1,1);cuts.sort((a,b)=>a-b)}
 const labels=[[T('b1',1),E('b1',.5),'kadomatsu','門松',()=>W2(2,-1.7,2.4,-2.2),110,-1],[T('c2',1),E('c2'),'kagami mochi','鏡餅',()=>W2(3,-.6,2.2,-2.6),110,1],[T('c6',.5),E('c6'),'daidai','橙',()=>W2(3,-.6,3.2,-2.6),90,1],[T('d2',.5),T('d2',4),'bonsho','temple bell',()=>W2(4,0,4,0),100,-1],[T('e7',.3),E('e8'),'kuromame','黒豆',()=>W2(5,-2.5,1.1,-1.6),120,1],[T('e9',.3),E('e9'),'ebi','shrimp',()=>W2(5,0,1.2,-1.6),120,1],[T('e10',.3),E('e10'),'kazunoko','数の子',()=>W2(5,2.5,1.1,-1.6),120,-1],[T('h3',.5),E('h3'),'Meiji Jingu','Tokyo, founded 1920',()=>W2(8,0,5,-24),100,1]];
 const titles=[[T('o4',.3),E('o5',.3),'Why New Year Matters','The biggest day in Japan',250]];
 const TAG=[['a1','Clue 1','The calendar'],['b1','Clue 2','The gate'],['c1','Clue 3','The offering'],['d1','Clue 4','The bell'],['e1','Clue 5','The food'],['f1','Clue 6','The gift'],['g1','Clue 7','The cards'],['h1','Clue 8','The shrine'],['i1','The answer','Kazoe-doshi'],['z1','','']];
 const stmp=(x,X,Y,s,a,c='#b3231c')=>{if(a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(-.08);x.lineWidth=10;x.strokeStyle=c;x.beginPath();x.roundRect(-230,-70,460,140,20);x.stroke();x.fillStyle='rgba(255,255,255,.85)';x.fill();tx(x,s,0,22,64,{al:'center',w:900,c,sh:0});x.restore()};
 function hud(x,t){for(let i=0;i<TAG.length-1;i++){const a=T(TAG[i][0],-.1),b=T(TAG[i+1][0],-.3);if(t>a&&t<b){const kk=win(t,a,b,.3,.3);tx(x,TAG[i][1],64,140,40,{w:700,c:'#ffdc6b',st:8,a:kk});tx(x,TAG[i][2],64,192,30,{w:700,st:6,a:kk*.9})}}
  // 門：kado = gate
  {const a=win(t,T('b5'),E('b5',.3),.3);if(panel(x,1440,240,400,300,a)){x.globalAlpha=a;ht(x,'門',1640,400,150,{f:SERIF,c:'#b3231c'});ht(x,'kado = gate',1640,500,36);x.globalAlpha=1}}
  {const a=win(t,T('b7'),E('b7',.4),.3);if(panel(x,1320,220,520,280,a)){x.globalAlpha=a;ht(x,'松  pine',1580,300,48,{f:SERIF});ht(x,'1,000 years',1580,350,30,{c:'#b3231c'});ht(x,'竹  bamboo',1580,420,48,{f:SERIF});ht(x,'10,000 years',1580,468,30,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('b9',1),E('b10',.4),.3);if(panel(x,460,200,1000,230,a)){x.globalAlpha=a;ht(x,'松の内  matsu no uchi',960,260,40,{f:SERIF});for(let i=0;i<7;i++){x.fillStyle='#ffe08a';x.fillRect(520+i*126,300,112,100);ht(x,'Jan '+(i+1),576+i*126,364,30,{c:'#b3231c'})}x.globalAlpha=1}}
  {const a=win(t,T('c4',.3),E('c5',.3),.3);if(panel(x,1380,200,460,240,a)){x.globalAlpha=a;x.fillStyle='#e8a020';x.beginPath();x.arc(1540,285,38,0,7);x.fill();ht(x,'+',1610,300,56);x.fillStyle='#6a8ad0';x.beginPath();x.arc(1680,285,38,0,7);x.fill();x.fillStyle='rgba(253,246,227,1)';x.beginPath();x.arc(1698,275,34,0,7);x.fill();ht(x,'sun and moon',1610,360,34);ht(x,'happiness piling up',1610,410,28,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('c8',.3),E('c9',.3),.3);if(panel(x,1400,200,440,220,a)){x.globalAlpha=a;ht(x,'鏡開き',1620,290,64,{f:SERIF,c:'#b3231c'});ht(x,'kagami biraki',1620,345,30);ht(x,'January 11',1620,392,30,{c:'#1e3f7a'});x.globalAlpha=1}}
  // 鐘の数
  if(t>T('d2',2.5)&&t<S('e1')){const n=Math.min(108,hits(t)),a=win(t,T('d2',2.5),S('e1'),.3,.3);x.save();x.globalAlpha=a;x.fillStyle='rgba(0,8,20,.55)';x.beginPath();x.roundRect(1500,90,360,170,24);x.fill();tx(x,String(n),1680,215,110,{al:'center',w:900,c:n>=108?'#ffdc6b':'#fff',st:8});tx(x,'/ 108',1800,240,30,{al:'center',w:700,c:'#cfe'});x.restore()}
  {const a=win(t,T('d7',.3),E('d8',.4),.3);if(panel(x,360,180,1200,200,a)){x.globalAlpha=a;ht(x,'12 months + 24 seasons + 72 mini seasons',960,250,42);ht(x,'= 108',960,330,60,{c:'#b3231c'});x.globalAlpha=1}}
  {const a=win(t,T('d9',.5),E('d10',.6),.3);if(a>0){x.save();x.globalAlpha=a;x.fillStyle='rgba(0,8,20,.6)';x.beginPath();x.roundRect(80,250,360,130,20);x.fill();const s=t<T('d10',2.3)?'23:59':'0:00';tx(x,s,260,345,84,{al:'center',w:900,c:s=='0:00'?'#ffdc6b':'#fff'});x.restore()}}
  {const a=win(t,T('f6',.3),E('f6',.4),.3);if(panel(x,1380,200,460,250,a)){x.globalAlpha=a;ht(x,'年玉',1610,300,80,{f:SERIF,c:'#b3231c'});ht(x,'toshidama =',1610,365,30);ht(x,'spirit of the year god',1610,410,30);x.globalAlpha=1}}
  {const a=win(t,T('h4',.3),E('h5',.4),.3);if(panel(x,1320,200,520,250,a)){x.globalAlpha=a;const u=ss(T('h4',1),T('h4',4),t);ht(x,(3.19*u).toFixed(2)+' million',1580,300,56,{c:'#b3231c'});ht(x,'visitors, Jan 1–3, 2009',1580,360,30);ht(x,'(police count)',1580,404,26,{c:'#555'});x.globalAlpha=1}}
  {const a=win(t,T('i1',.5),E('i1',.4),.3);if(panel(x,1400,200,440,220,a)){x.globalAlpha=a;ht(x,'数え年',1620,300,72,{f:SERIF,c:'#b3231c'});ht(x,'kazoe-doshi',1620,370,34);x.globalAlpha=1}}
  stmp(x,1620,300,'+1 for all',win(t,T('i3',2),E('i3',1),.2,.3));
  {const a=win(t,T('i8',.2),E('i9',.4),.3);if(panel(x,320,190,1280,230,a)){x.globalAlpha=a;x.fillStyle='#7a4a2a';x.fillRect(420,300,1080,8);const q=[[1902,'Law: count age from birth',ss(T('i8'),T('i8',1),t)],[1950,'New law: use full age',ss(T('i9'),T('i9',1),t)]];q.forEach(([y,s,k],i)=>{if(k<=0)return;x.globalAlpha=a*k;const X=i?1320:600;x.fillStyle='#b3231c';x.beginPath();x.arc(X,304,18,0,7);x.fill();ht(x,String(y),X,268,44,{c:'#b3231c'});ht(x,s,X,370,30)});x.globalAlpha=1}}
  {const a=win(t,T('i10',.3),E('i10',.4),.3);if(panel(x,1400,200,440,220,a)){x.globalAlpha=a;ht(x,'厄年',1620,300,72,{f:SERIF,c:'#b3231c'});ht(x,'yakudoshi',1620,370,34);x.globalAlpha=1}}
  if(t>T('z5',-.2)){const a=ss(T('z5',-.2),T('z5',.8),t);tx(x,'Happy New Year',960,330,96,{al:'center',w:700,f:SERIF,st:14,c:'#fff',a});tx(x,'あけましておめでとう',960,420,48,{al:'center',w:700,f:SERIF,st:10,c:'#ffdc6b',a})}
  if(t>S('c1')&&t<S('d1'))tx(x,'*Kagami mochi drawn larger than real size',1856,1060,22,{al:'right',a:.8});
  if(t>S('h1')&&t<S('i1'))tx(x,'*Illustration, not the real shrine',1856,1060,22,{al:'right',a:.8});
  if(t>S('d1')&&t<S('e1')&&t>T('d3',4))tx(x,'*Strikes sped up',1856,1060,22,{al:'right',a:.8})}
 function hudV(x,t){if(t>T('i3',1.5)&&t<E('i3',1)){x.save();x.translate(-420,560);stmp(x,960,400,'+1 for all',win(t,T('i3',2),E('i3',1),.2,.3));x.restore()}}
 function thumb(x){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,1920,1080);tx(x,'BORN DEC 31',960,250,150,{al:'center',w:900,st:24,c:'#fff'});tx(x,'= AGE 2 ?!',960,440,190,{al:'center',w:900,st:26,c:'#ffdc6b'});tx(x,'Japanese New Year',960,1000,64,{al:'center',w:700,st:12})}
 return{scenes,cam,cuts,titles,labels,hud,hudV,thumb}};
