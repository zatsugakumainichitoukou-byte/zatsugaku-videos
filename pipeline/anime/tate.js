// 縦動画（1080×1920）の進行役。区間は1つ（kata:"tate"）、各行の b が場面。絵は y=470〜1230、字幕は自動で y=1290〜1560
function vt(A,B,t,a,b=1e9,o2={}){const k=a<0?1-p(t,b-.18,b):0,k1=a<0?k:pop(t,a,b),k2=a<0?k:pop(t,a+.12,b);tx(A,W/2,o2.y||225,o2.s1||92,o2.c1||WHITE,'center',k1,0,o2.o1||INK,1000);tx(B,W/2,(o2.y||225)+145,o2.s2||124,o2.c2||YEL,'center',k2,0,o2.o2||INK,1000)}
const vtL=(A,B,t,a,b,c=REDC)=>vt(A,B,t,a,b,{c1:INK,o1:WHITE,c2:c,o2:WHITE}); // 明るい背景用
function vcap(s,k){if(!s||k<=0)return;s=s.replace(/\|/g,'');const ls=[];let q=s;while(q.length>(q.length<=21?21:18)){let c=18;for(let i=18;i>9;i--)if('、。？！」'.includes(q[i-1])){c=i;break}while('、。？！」ーっゃゅょ'.includes(q[c]))c++;ls.push(q.slice(0,c));q=q.slice(c)}if(q)ls.push(q);
 x.save();x.globalAlpha=k;const h=ls.length*70+36,y=1425-h/2;box(50,y,980,h,30,WHITE,INK,7);ls.forEach((l,i)=>tx(l,W/2,y+54+i*70,51,INK,'center',1,0,null,930));x.restore()}
trans=function(u,k,draw){if(u<=0)return;if(u>=1)return draw();x.save();x.beginPath();if(k%3==0)x.arc(W/2,850,1250*u,0,T);else if(k%3==1)x.rect(W*(1-u),0,W,H);else for(let i=0;i<6;i++)x.rect(i*W/6,0,W/6*u+1,H);x.clip();draw();x.restore()};
KATA.tate={draw(t,g){bgp(g,t);const v=g.V[0];if(t<v.t+.3)BEAT[v.b](t,g,v,0);else expl(t,g,0)},sfx:g=>xs(g,0)};
render=function(t){const g=SEGS[0];x.save();KATA.tate.draw(t,g);x.restore();tx('雑学太郎',W/2,95,42,WHITE,'center',1,0,INK);const v=[...g.V].reverse().find(v=>t>=v.t-.05)||g.V[0];vcap(v.cap,v==g.V[0]?1:p(t,v.t-.05,v.t+.12))};
SFX=()=>KATA.tate.sfx(SEGS[0]).filter(q=>isFinite(q[0])&&q[0]>=0).sort((a,b)=>a[0]-b[0]);
const vfloor=(y,c)=>{x.fillStyle=c;x.fillRect(0,y,W,H);x.fillStyle=INK;x.fillRect(0,y-8,W,9)};
