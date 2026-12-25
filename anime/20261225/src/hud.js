import {cl,ss,mix,win,W,H,track} from './core.js';
const SERIF='"Noto Serif CJK JP"',SANS='"Noto Sans CJK JP"';
const tx=(x,s,X,Y,sz,o={})=>{x.save();x.globalAlpha*=o.a??1;x.font=`${o.w||500} ${sz}px ${o.f||SANS}`;x.textAlign=o.al||'left';x.textBaseline=o.bl||'alphabetic';if(o.ls)x.letterSpacing=o.ls+'px';if(o.sh!==0){x.shadowColor=o.sc||'rgba(0,8,16,.75)';x.shadowBlur=o.sh||14}x.fillStyle=o.c||'#fff';x.fillText(s,X,Y);x.restore()};
const ZONE=[[0,200,'有光層','太陽の光が届く海'],[200,1000,'トワイライトゾーン','水深 200〜1,000m'],[1000,4000,'ミッドナイトゾーン','水深 1,000〜4,000m'],[4000,6000,'アビス','水深 4,000〜6,000m'],[6000,11000,'ヘイダルゾーン','水深 6,000m〜']];
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,',');
function gauge(x,t,d,o){const a=ss(o.tS+1.2,o.tS+3,t)*(1-ss(o.END-9.5,o.END-8,t));if(a<=0)return;x.save();x.globalAlpha=a;const X=1812,Y0=170,Y1=800,n=v=>Y0+(Y1-Y0)*v/10900;
 // 縦の目盛り（海全体のどこにいるか）
 const g=x.createLinearGradient(0,Y0,0,Y1);g.addColorStop(0,'rgba(120,220,255,.95)');g.addColorStop(.1,'rgba(60,140,220,.8)');g.addColorStop(1,'rgba(120,150,190,.35)');x.fillStyle=g;x.fillRect(X-1.5,Y0,3,Y1-Y0);
 for(let v=0;v<=10;v++){const y=n(v*1000),L=v%5==0?20:11;x.fillStyle='rgba(255,255,255,.55)';x.fillRect(X-L,y-1,L,2);if(v%5==0)tx(x,v?fmt(v*1000):'0',X+14,y+7,20,{c:'rgba(255,255,255,.65)',sh:8})}
 const y=n(d);x.shadowColor='rgba(255,200,60,.9)';x.shadowBlur=18;x.fillStyle='#ffd257';x.beginPath();x.moveTo(X-6,y);x.lineTo(X-24,y-10);x.lineTo(X-24,y+10);x.closePath();x.fill();x.shadowBlur=0;
 const yy=cl(y,Y0+30,Y1-6);x.textBaseline='alphabetic';tx(x,'m',X-42,yy+14,30,{al:'right',c:'rgba(255,255,255,.85)'});tx(x,fmt(d),X-76,yy+14,58,{al:'right',w:300,sh:18});
 const z=ZONE.find(q=>d<q[1])||ZONE[4];tx(x,z[2],X-42,yy+48,21,{al:'right',c:'rgba(190,225,245,.85)',sh:8});x.restore()}
function sub(x,t,o){for(const l of o.TL.lines){const a=win(t,l.t-.12,l.t+l.dur+.45,.18,.25);if(a<=0||t<l.t-.12||t>l.t+l.dur+.45)continue;x.save();x.globalAlpha=a;x.font=`700 47px ${SANS}`;const s=l.cap;let L=[s];const max=1360;if(x.measureText(s).width>max){let best=0,bd=1e9;for(let i=6;i<s.length-4;i++)if('、。？！'.includes(s[i-1])&&!'」'.includes(s[i])){const w=Math.abs(x.measureText(s.slice(0,i)).width-x.measureText(s.slice(i)).width);if(w<bd){bd=w;best=i}}if(best)L=[s.slice(0,best),s.slice(best)]}
  const c=l.who=='T'?'#ffdc6b':'#ffffff';L.forEach((q,i)=>{const Y=1010-(L.length-1-i)*64;x.save();x.font=`700 47px ${SANS}`;x.textAlign='center';x.lineJoin='round';x.lineWidth=9;x.strokeStyle='rgba(2,10,20,.72)';x.shadowColor='rgba(0,6,14,.6)';x.shadowBlur=16;x.strokeText(q,W/2,Y);x.shadowBlur=0;x.fillStyle=c;x.fillText(q,W/2,Y);x.restore()});x.restore()}}
function big(x,t,a,b,s,s2,y=430){const k=win(t,a,b,1.1,1);if(k<=0)return;x.save();x.globalAlpha=k;const e=(t-a)*1.4;x.font=`700 92px ${SERIF}`;x.letterSpacing=(10+e)+'px';x.textAlign='center';x.shadowColor='rgba(0,14,30,.8)';x.shadowBlur=34;x.fillStyle='#fff';x.fillText(s,W/2,y);x.letterSpacing='0px';const w=mix(0,330,ss(a+.3,a+1.6,t));x.shadowBlur=8;x.fillStyle='rgba(255,255,255,.7)';x.fillRect(W/2-w,y+36,w*2,2);tx(x,s2,W/2,y+92,33,{al:'center',c:'rgba(214,238,250,.95)',ls:4});x.restore()}
function label(x,t,a,b,n,s,p,up=110){const k=win(t,a,b,.5,.35);if(k<=0||p[2]>1)return;x.save();x.globalAlpha=k;const dx=p[0]>W*.55?-1:1,e=ss(a,a+.6,t),X=p[0],Y=p[1],X1=X+dx*90*e,Y1=Y-up*e;x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2.5;x.beginPath();x.arc(X,Y,7,0,7);x.moveTo(X+dx*5,Y-6);x.lineTo(X1,Y1);x.lineTo(X1+dx*40*e,Y1);x.stroke();x.globalAlpha=k*ss(a+.3,a+.8,t);tx(x,n,X1+dx*54,Y1+13,38,{al:dx>0?'left':'right',w:700,sh:16});if(s)tx(x,s,X1+dx*54,Y1+54,24,{al:dx>0?'left':'right',c:'rgba(214,238,250,.95)',sh:12});x.restore()}
// 左の図: 高さくらべ
function panel(x,a,X,Y,f){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);f();x.restore()}
export function hud(x,t,d,o){const{T,E,tS}=o;
 // 上下のうっすらした影（字幕を読みやすく）
 const g=x.createLinearGradient(0,820,0,H);g.addColorStop(0,'rgba(0,6,14,0)');g.addColorStop(1,'rgba(0,6,14,.42)');x.fillStyle=g;x.fillRect(0,820,W,260);
 tx(x,'雑学太郎',64,82,30,{w:700,c:'rgba(255,255,255,.82)',a:ss(1.5,3,t),ls:3});
 big(x,t,tS+2.6,T('sun1',-.2),'深海1万メートル','海の底まで、カメラを止めずに潜る',230);
 big(x,t,T('d200',2.2),E('d200',2.9),'トワイライトゾーン','水深 200〜1,000m',190);
 big(x,t,E('d1000a',-.6),T('light',-.3),'ミッドナイトゾーン','水深 1,000〜4,000m',170);
 big(x,t,T('had1',3.6),T('had2',-.1),'ヘイダルゾーン','水深 6,000m より深い海',240);
 big(x,t,T('bot2',2.6),T('bot3',-.4),'チャレンジャー海淵','世界でいちばん深い海の底　およそ10,900m',220);
 for(const[a,b,n,s,f,up]of o.LAB)if(t>a&&t<b)label(x,t,a,b,n,s,o.project(f(t)),up);
 // スキューバ
 panel(x,win(t,T('scuba2'),E('scuba3',.8),.6,.6),150,360,()=>{const k=ss(T('scuba2',.4),T('scuba2',2),t),q=ss(T('scuba2',3.2),T('scuba2',6.4),t);tx(x,'潜る',0,0,34,{w:700});x.fillStyle='#7fe0ff';x.fillRect(110,-24,12*k+.1,26);tx(x,'15分たらず',150,0,40,{w:700,a:k});tx(x,'戻る',0,92,34,{w:700,a:ss(T('scuba2',2.8),T('scuba2',3.4),t)});x.fillStyle='#ffcf5a';x.fillRect(110,68,430*q,26);tx(x,'13時間以上',110,148,46,{w:700,c:'#ffdc6b',a:ss(.8,1,q)})});
 // 富士山
 panel(x,win(t,T('avg3',1),E('fuji',2),.8,.8),130,220,()=>{const HH=520,y=v=>v/10900*HH,k=ss(T('avg3',1.2),T('avg3',2.6),t),m=ss(T('fuji',.2),T('fuji',2),t);const g=x.createLinearGradient(0,0,0,HH);g.addColorStop(0,'rgba(90,190,240,.55)');g.addColorStop(.35,'rgba(20,70,140,.55)');g.addColorStop(1,'rgba(4,10,30,.75)');x.fillStyle=g;x.beginPath();x.roundRect(0,0,420,HH*k,10);x.fill();x.save();x.globalAlpha*=m;x.fillStyle='rgba(255,255,255,.92)';const f=y(3776);x.beginPath();x.moveTo(40,0);x.bezierCurveTo(130,20,160,f*.75,182,f);x.lineTo(208,f);x.bezierCurveTo(230,f*.75,260,20,350,0);x.closePath();x.fill();x.fillStyle='rgba(70,120,190,.95)';x.beginPath();x.moveTo(40,0);x.bezierCurveTo(110,16,140,f*.42,157,f*.62);x.lineTo(172,f*.55);x.lineTo(186,f*.66);x.lineTo(203,f*.54);x.lineTo(218,f*.66);x.lineTo(233,f*.6);x.bezierCurveTo(250,f*.42,280,16,350,0);x.closePath();x.fill();tx(x,'富士山 3,776m',195,58,30,{al:'center',w:700,sh:10});x.restore();
  const yy=y(3800);x.strokeStyle='#ffd257';x.lineWidth=3;x.setLineDash([10,8]);x.beginPath();x.moveTo(0,yy);x.lineTo(420,yy);x.stroke();x.setLineDash([]);tx(x,'いまここ',412,yy+38,28,{al:'right',c:'#ffdc6b',w:700,a:k});const q=ss(T('avg3',2),T('avg3',4),t),y2=y(10900);x.save();x.globalAlpha*=q;x.fillStyle='#fff';x.fillRect(60,yy+60,3,(y2-yy-110)*q);x.beginPath();x.moveTo(50,yy+60+(y2-yy-110)*q);x.lineTo(73,yy+60+(y2-yy-110)*q);x.lineTo(61.5,yy+78+(y2-yy-110)*q);x.fill();tx(x,'あと およそ7,000m',92,mix(yy,y2,.52)+10,33,{w:700});tx(x,'目的地 10,900m',210,y2-16,28,{al:'center',c:'#ffdc6b',w:700});x.restore()});
 // 27人
 panel(x,win(t,T('bot5',.6),E('bot6',1.2),.6,.8),140,300,()=>{tx(x,'ここへ来た人',0,0,32,{w:700});const n=Math.round(27*ss(T('bot5',1),T('bot5',3.4),t));for(let i=0;i<27;i++){const X=16+(i%9)*46,Y=54+Math.floor(i/9)*84;x.save();x.globalAlpha*=i<n?1:.18;x.fillStyle=i<n?'#ffd257':'#fff';x.shadowColor='rgba(255,190,60,.7)';x.shadowBlur=i<n?14:0;x.beginPath();x.arc(X,Y,10,0,7);x.fill();x.beginPath();x.roundRect(X-13,Y+13,26,36,[13,13,5,5]);x.fill();x.restore()}tx(x,n+'人',0,372,76,{w:700,c:'#ffdc6b'});tx(x,'2022年7月まで',190,368,25,{c:'rgba(214,238,250,.9)'})});
 // 0.001%
 {const a=win(t,T('end2',4.4),E('end2',1.2),.8,.8);if(a>0){x.save();x.globalAlpha=a;tx(x,'0.001% 未満',W/2,360,112,{al:'center',f:SERIF,w:700,sh:36,ls:4});tx(x,'人類が目で見た、深海の底の割合',W/2,424,32,{al:'center',c:'rgba(214,238,250,.95)',ls:3});x.restore()}}
 gauge(x,t,d,o);
 // 終わり
 const a=win(t,T('out',-1.2),o.END-1,1.2,.8);if(a>0){x.save();x.globalAlpha=a;x.fillStyle='rgba(0,14,30,.34)';x.fillRect(0,0,W,H);tx(x,'あなたは、どの深さへ？',W/2,190,72,{al:'center',f:SERIF,w:700,sh:26,ls:5});const L=[['200m','深海の入り口'],['1,000m','光が消える海'],['3,800m','眠る巨大な船'],['8,336m','世界一深い場所の魚'],['10,900m','いちばん深い海の底']];L.forEach((q,i)=>{const k=ss(T('out',i*.35),T('out',.7+i*.35),t),Y=310+i*98;x.save();x.globalAlpha*=k;tx(x,q[0],500,Y+(1-k)*16,48,{al:'right',w:300});tx(x,q[1],550,Y+(1-k)*16,36,{w:700,c:'#ffdc6b'});x.restore()});x.restore()}
 sub(x,t,o)}
