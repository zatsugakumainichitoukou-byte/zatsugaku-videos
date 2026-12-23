// アニメ版ショートの共通部品。使い方は pipeline/anime/ANIME.md
const c=document.getElementById('c'),x=c.getContext('2d'),T=Math.PI*2,W=c.width,H=c.height;
const FONT='"Noto Sans CJK JP"',INK='#2a1a2e',WHITE='#fff';
// ---- 時間と動き（tは秒。乱数・Date・setTimeoutは使わない）
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),p=(t,a,b)=>cl((t-a)/(b-a)),L=(a,b,u)=>a+(b-a)*u,
io=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,o=u=>1-Math.pow(1-u,3),
bk=u=>u<=0?0:u>=1?1:1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2),
hop=(t,a,b)=>Math.sin(p(t,a,b)*Math.PI),
pop=(t,a,b=1e9)=>bk(p(t,a,a+.35))*(1-p(t,b-.18,b)); // aで出てbで消える拡大率
// ---- 文字。幅maxwを超えると自動で縮む。out=ふち色
function tx(s,X,Y,z,col,al='center',k=1,rot=0,out,maxw=W-80){if(!s||k<=0)return;x.save();x.translate(X,Y);x.rotate(rot);x.scale(k,k);
 x.font=`900 ${z}px ${FONT}`;const w=x.measureText(s).width;if(w>maxw){z*=maxw/w;x.font=`900 ${z}px ${FONT}`}
 x.textAlign=al;x.textBaseline='middle';if(out){x.lineJoin='round';x.lineWidth=z*.2;x.strokeStyle=out;x.strokeText(s,0,0)}x.fillStyle=col;x.fillText(s,0,0);x.restore()}
// 上の2行見出し（aで出てbで消える。a<0なら最初から出ている）
function title(t,a,b,A,B,s1=100,s2=130,col=INK,o2={}){const e=1-p(t,b-.18,b),k=u=>a<0?e:bk(p(t,a+u,a+u+.35))*e,out=o2.out===undefined?WHITE:o2.out;
 tx(A,W/2,235,s1,o2.c1||INK,'center',k(0),0,out);tx(B,W/2,390,s2,col,'center',k(.12),0,out)}
// ---- 顔。どんな図形にも付けられる。mood: smile / o / flat / happy / sleepy
function face(X,Y,r,t,o2={}){const m=o2.mood||'smile',lx=(o2.look||0)*r*.08,e=r*.32,bl=((t+(o2.seed||0))%2.7)<.12,I=o2.ink||INK;x.save();x.translate(X,Y);x.fillStyle=I;x.strokeStyle=I;x.lineCap='round';x.lineWidth=r*.055;
 for(const s of[-1,1]){x.beginPath();if(m=='happy'){x.arc(s*e+lx,r*.04,r*.1,Math.PI*1.1,Math.PI*1.9);x.stroke()}else if(m=='sleepy'){x.moveTo(s*e-r*.1,0);x.lineTo(s*e+r*.1,0);x.stroke()}else{x.ellipse(s*e+lx,0,r*.075,bl?r*.015:r*.1,0,0,T);x.fill()}}
 x.fillStyle=o2.cheek||'#FF9F8F';for(const s of[-1,1]){x.beginPath();x.ellipse(s*r*.55+lx,r*.2,r*.12,r*.075,0,0,T);x.fill()}
 x.beginPath();if(m=='o'){x.ellipse(lx,r*.24,r*.07,r*.1,0,0,T);x.fillStyle=I;x.fill()}else if(m=='flat'||m=='sleepy'){x.moveTo(lx-r*.09,r*.24);x.lineTo(lx+r*.09,r*.24);x.stroke()}else{x.arc(lx,r*.12,r*.14,.35,Math.PI-.35);x.stroke()}x.restore()}
// 円形に広がる場面転換。draw()の中に次の場面を描く
function wipe(u,X,Y,draw){if(u<=0)return;x.save();if(u<1){x.beginPath();x.arc(X,Y,2300*u*u,0,T);x.clip()}draw();x.restore()}
function box(X,Y,w,h,r,fill,line=INK,lw=8){x.beginPath();x.roundRect(X,Y,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=lw;x.stroke()}}
function ball(X,Y,r,fill,line=INK,lw=8){if(r<=0)return;x.beginPath();x.arc(X,Y,r,0,T);if(fill){x.fillStyle=fill;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=lw;x.stroke()}}
// 比べる棒（u=0〜1）。割合は必ず裏付けのある数字から計算する
function bar(X,Y,w,h,u,col,back='rgba(0,0,0,.18)'){box(X,Y,w,h,h/2,back,null);x.save();x.beginPath();x.roundRect(X,Y,w,h,h/2);x.clip();x.fillStyle=col;x.fillRect(X,Y,w*cl(u),h);x.restore()}
// 引き出し線つきラベル
function label(s,X,Y,tox,toy,z,col,k,out=WHITE){if(k<=0)return;x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(tox,toy);x.lineTo(L(tox,X,Math.min(1,k)),L(toy,Y,Math.min(1,k)));x.stroke();tx(s,X,Y,z,col,'center',k,0,out)}
// ---- 日本地図。PREF[i]={id:都道府県コード,c:[中心],r:形}、MUN=主な市町村の中心
for(const q of PREF){q.p=new Path2D();for(const r of q.r){r.forEach((a,i)=>i?q.p.lineTo(a[0],a[1]):q.p.moveTo(a[0],a[1]));q.p.closePath()}}
const JP=[427,216,540,1130,2.3]; // 全国が入るカメラ [地図x,地図y,画面x,画面y,倍率]
const cam=(a,b,u)=>a.map((v,i)=>i==4?Math.exp(L(Math.log(v),Math.log(b[4]),u)):L(v,b[i],u));
// fill(q)→[色,濃さ0〜1] か null。戻り値は地図座標→画面座標の関数。沖縄(47)は okinawa() で別枠に描く
function jmap(K,fill,land='#FFF3D6'){x.save();x.translate(K[2],K[3]);x.scale(K[4],K[4]);x.translate(-K[0],-K[1]);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=9.8/K[4];
 for(const q of PREF)if(q.id!=47)x.stroke(q.p);
 for(const q of PREF){if(q.id==47)continue;x.fillStyle=land;x.fill(q.p);const f=fill&&fill(q);if(f&&f[1]>0){x.globalAlpha=f[1];x.fillStyle=f[0];x.fill(q.p);x.globalAlpha=1}x.strokeStyle=INK;x.lineWidth=.55;x.stroke(q.p)}
 x.restore();return P=>[K[2]+(P[0]-K[0])*K[4],K[3]+(P[1]-K[1])*K[4]]}
function okinawa(a,col='#FFF3D6'){x.save();x.globalAlpha=a;const q=PREF.find(z=>z.id==47),r=q.r[0];x.translate(120,1240);x.scale(3.2,3.2);x.translate(-q.c[0],-q.c[1]);x.beginPath();r.forEach((v,i)=>i?x.lineTo(v[0],v[1]):x.moveTo(v[0],v[1]));x.closePath();x.lineJoin='round';x.lineWidth=2.4;x.strokeStyle=INK;x.stroke();x.fillStyle=col;x.fill();x.restore();x.save();x.globalAlpha=a;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(40,1340);x.lineTo(190,1340);x.lineTo(235,1290);x.lineTo(235,1140);x.stroke();x.restore()}
const mapCredit=(col='#7a5510')=>tx('地図：国土地理院「地球地図日本」を加工して作成',W/2,1880,24,col); // 地図を使う場面では必ず出す
const channel=(col=INK)=>tx('雑学太郎',W/2,105,44,col);
