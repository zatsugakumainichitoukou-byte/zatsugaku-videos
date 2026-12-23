// 横動画（1920×1080）の「型」。SEGS[i]={kata,a,len,V:[{t,dur,marks,cap}],...台本の値}。時刻tはその区間の頭からの秒
const YB=870; // 絵を描いてよい下端（下は字幕）
const RV=v=>v.t+(v.marks[0]?v.marks[0]-v.t:.6)-.55; // 正解の言葉が出る少し前
const E=(g,i)=>g.V[i].t+g.V[i].dur;
function bgw(g,t,c1,c2){c1=c1||g.pal[0];c2=c2||g.pal[1];x.fillStyle=c1;x.fillRect(0,0,W,H);x.fillStyle=c2;for(let i=0;i*220<H+60;i++)for(let j=-1;j<10;j++){const X=j*240+(i%2?120:0)+(t*14)%240,Y=i*220+90;x.beginPath();x.arc(X,Y,66,Math.PI,T);x.arc(X,Y,45,T,Math.PI,true);x.fill()}}
function pillw(s,X,Y,k,bg=INK,col=WHITE,z=58){if(k<=0)return;x.save();x.translate(X,Y);x.scale(k,k);x.font=`900 ${z}px ${FONT}`;const w=x.measureText(s).width+z*1.3;box(0,-z*.8,w,z*1.6,z*.8,bg,null);tx(s,w/2,2,z,col);x.restore()}
function caption(s,k){if(!s||k<=0)return;let ls=[s];if(s.includes('|'))ls=s.split('|');else if(s.length>31){let b=-1,m=s.length/2;for(let i=1;i<s.length-1;i++)if('、。？！'.includes(s[i])&&(b<0||Math.abs(i+1-m)<Math.abs(b-m)))b=i+1;if(b<0)b=Math.ceil(m);ls=[s.slice(0,b),s.slice(b)]}
 x.save();x.globalAlpha=k;const h=ls.length*66+34;box(110,1046-h,1700,h,28,WHITE,INK,6);ls.forEach((l,i)=>tx(l,W/2,1046-h+50+i*66,50,INK,'center',1,0,null,1620));x.restore()}
function countdown(X,Y,r,t,a){for(let i=0;i<3;i++){const u=p(t,a+i,a+i+1);if(u>0&&u<1){ball(X,Y,r,WHITE,INK,9);x.beginPath();x.moveTo(X,Y);x.arc(X,Y,r-9,-T/4,-T/4+T*(1-u));x.fillStyle='#FFD98A';x.fill();tx(''+(3-i),X,Y+4,r*1.25,INK,'center',bk(p(u,0,.25)))}}}
function confetti(t,a,X=W/2,Y=420){const d=t-a;if(d<0||d>2.2)return;const C=['#FFC93C','#E5432D','#1F4FB0','#fff','#2F9E6E'];for(let i=0;i<70;i++){const an=i*2.4,v=500+(i*137%600),q=X+Math.cos(an)*v*o(cl(d/1.1)),w=Y+Math.sin(an)*v*.7*o(cl(d/1.1))+260*d*d;x.save();x.translate(q,w);x.rotate(d*6+i);x.fillStyle=C[i%5];x.globalAlpha=1-p(d,1.5,2.2);x.fillRect(-13,-8,26,16*Math.abs(Math.cos(d*7+i)));x.restore()}}
// ---- 絵
function fish(X,Y,s,rot,t,o2={}){x.save();x.translate(X,Y);x.rotate(rot);x.scale(s*(o2.flip?-1:1),s);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=8;const w=Math.sin(t*9)*10;
 x.fillStyle='#5F7F9E';x.beginPath();x.moveTo(150,0);x.lineTo(235,-62+w);x.lineTo(212,w*.6);x.lineTo(235,62+w);x.closePath();x.fill();x.stroke();
 const b=new Path2D('M-190 0C-150 -85 40 -95 165 -12C172 -4 172 4 165 12C40 95 -150 85 -190 0Z');x.fillStyle='#DCE8F0';x.fill(b);x.save();x.clip(b);x.fillStyle='#5F7F9E';x.beginPath();x.ellipse(0,-78,230,62,0,0,T);x.fill();x.fillStyle='#46637F';for(let i=0;i<6;i++){x.beginPath();x.arc(-20+i*30,-2,6,0,T);x.fill()}x.restore();x.stroke(b);
 x.fillStyle='#8FA9BF';x.beginPath();x.moveTo(20,30);x.quadraticCurveTo(70,70,95,40+w*.5);x.lineTo(50,18);x.closePath();x.fill();x.stroke();
 if(o2.flip){x.scale(-1,1);face(100,6,72,t,o2)}else face(-100,6,72,t,o2);x.restore()}
function plate(X,Y,k,t){if(k<=0)return;x.save();x.translate(X,Y);x.scale(k,k);x.lineJoin='round';for(let i=0;i<3;i++)fish(-60+i*60,-70-i*34,.72,-.08+i*.09,t+i,{seed:i});x.fillStyle=WHITE;x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(-250,-30);x.quadraticCurveTo(-190,70,-90,70);x.lineTo(90,70);x.quadraticCurveTo(190,70,250,-30);x.closePath();x.fill();x.stroke();x.strokeStyle='#1F4FB0';x.lineWidth=7;x.beginPath();x.moveTo(-205,8);x.lineTo(205,8);x.stroke();x.restore()}
function rice(X,Y,h,gold,t,i){if(h<=0)return;const sw=Math.sin(t*2+i)*10,q=60*h*gold;x.save();x.translate(X,Y);x.lineCap='round';const g=gold>.5?'#C9A227':'#3E8E3A';
 for(const s of[-1,1]){x.strokeStyle=INK;x.lineWidth=17;const f=()=>{x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(s*20,-150*h,s*(62)+sw,-210*h);x.stroke()};f();x.strokeStyle=gold>.5?'#D8B53A':'#57B04B';x.lineWidth=9;f()}
 const f=()=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(0,-180*h,sw,-290*h,sw+20+q,-300*h+q*.9);x.stroke()};x.strokeStyle=INK;x.lineWidth=18;f();x.strokeStyle=g;x.lineWidth=10;f();
 if(gold>0)for(let k=0;k<7;k++){const u=k/6;x.save();x.translate(sw+L(0,20+q,u)+(k%2?12:-8),-300*h+q*.9*u*u-6);x.rotate(.5+u);x.scale(gold,gold);x.beginPath();x.ellipse(0,0,11,19,0,0,T);x.fillStyle='#F6C945';x.fill();x.lineWidth=5;x.strokeStyle=INK;x.stroke();x.restore()}x.restore()}
function jubako(X,Y,k,t,o2={}){if(k<=0)return;x.save();x.translate(X,Y);x.scale(k,k);const op=o2.open||0;
 if(op>0){box(-190,-215,380,120,12,'#8C1C1C');const it=[['#2a1a2e',-140],['#FFD54A',-70],['#FF8FA0',5],['#F2703A',80],['#F7F0DC',148]];it.forEach(([q,X2],i)=>{ball(X2,-205-6*Math.sin(t*4+i),44,q,INK,7);if(i==1){x.strokeStyle='#C98645';x.lineWidth=7;x.beginPath();x.arc(X2,-205-6*Math.sin(t*4+i),22,0,T*.8);x.stroke()}if(i==2){x.fillStyle=WHITE;x.beginPath();x.arc(X2,-205-6*Math.sin(t*4+i),29,0,T);x.fill()}if(i==3){x.strokeStyle=WHITE;x.lineWidth=6;for(const a of[-1,0,1]){x.beginPath();x.arc(X2+a*18,-205-6*Math.sin(t*4+i),26,-1,1);x.stroke()}}})}
 for(let i=0;i<3;i++){box(-200,-150+i*105,400,102,12,'#B3261E');x.fillStyle='#FFC93C';x.fillRect(-196,-150+i*105+12,392,8)}
 x.save();x.translate(0,-172-op*95-4*Math.sin(t*4)*op);x.rotate(op*.09);box(-212,-30,424,52,14,'#7E1712');x.restore();
 face(0,-10,120,t,{mood:o2.mood||'smile',ink:'#fff',cheek:'#FF9F8F'});x.restore()}
function dish(i,X,Y,k,t){if(k<=0)return;x.save();x.translate(X,Y);x.scale(k,k);x.lineJoin='round';const bowl=(c1,c2)=>{x.fillStyle=c1;x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.arc(0,-6,78,0,Math.PI);x.closePath();x.fill();x.stroke();x.beginPath();x.ellipse(0,-6,78,24,0,0,T);x.fillStyle=c2;x.fill();x.stroke()};
 if(i==0){bowl('#1F4FB0','#FFFDF2');x.fillStyle='#4DA64A';for(const[a,b]of[[-34,-8],[-6,-14],[24,-4],[42,-12],[4,2]]){x.beginPath();x.ellipse(a,b,13,6,.5*a,0,T);x.fill()}}
 if(i==1)[['#7CC67A',34],['#fff',4],['#FF9DB0',-26]].forEach(([q,y])=>{x.beginPath();x.moveTo(-86,y);x.lineTo(0,y-34);x.lineTo(86,y);x.lineTo(86,y+16);x.lineTo(0,y+50);x.lineTo(-86,y+16);x.closePath();x.fillStyle=q;x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke()});
 if(i==2){ball(0,-4,56,'#fff',INK,7);x.beginPath();x.moveTo(-88,-10);x.quadraticCurveTo(-60,74,0,70);x.quadraticCurveTo(60,74,88,-10);x.quadraticCurveTo(0,42,-88,-10);x.fillStyle='#4DA64A';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(0,20);x.lineTo(0,66);x.stroke()}
 if(i==3){bowl('#7FD0E8','#EAF8FF');x.strokeStyle=WHITE;x.lineWidth=7;x.save();x.beginPath();x.ellipse(0,-6,72,20,0,0,T);x.clip();for(let a=0;a<5;a++){x.strokeStyle=a%2?'#d7dfe8':WHITE;x.beginPath();x.arc(-40+a*20,8,30,Math.PI,T);x.stroke()}x.restore();ball(38,-10,9,'#E5432D',null)}
 if(i==4){for(let a=0;a<14;a++){x.save();x.rotate(a*T/14);x.beginPath();x.ellipse(0,-50,14,32,0,0,T);x.fillStyle='#FFD21F';x.fill();x.strokeStyle=INK;x.lineWidth=5;x.stroke();x.restore()}ball(0,0,26,'#F29A1F',INK,6)}x.restore()}
// 解説の絵（g.V[i0]から始まる）
const EXPL={
 field(t,g,i0){const a=g.V[i0].t,b=g.V[i0+1].t,m=g.V[i0+1].marks;x.fillStyle='#8FD3F0';x.fillRect(0,0,W,H);ball(1620,190,95,'#FFD21F',null);x.fillStyle='#6CBF6A';x.beginPath();x.moveTo(0,470);x.quadraticCurveTo(480,330,980,450);x.quadraticCurveTo(1450,350,1920,470);x.lineTo(1920,900);x.lineTo(0,900);x.fill();
  const dive=i=>p(t,a+.9+i*.28,a+1.75+i*.28),gr=i=>bk(p(t,b-.5+i*.05,b+.6+i*.05)),go=io(p(t,b+1.2,b+2.2));
  for(let i=0;i<13;i++)rice(110+i*142,690,gr(i)*(.95+.12*Math.sin(i*3)),go,t,i);
  x.fillStyle='#7A5230';x.fillRect(0,680,W,400);x.fillStyle=INK;x.fillRect(0,676,W,9);x.fillStyle='#5F3E22';for(let i=0;i<16;i++){x.beginPath();x.ellipse(60+i*122,760+(i*53%90),26,9,0,0,T);x.fill()}
  for(let i=0;i<6;i++){const u=dive(i);if(t<a+.15)break;const X=230+i*290,inn=bk(p(t,a+.1+i*.07,a+.5+i*.07));if(u<1){x.save();x.beginPath();x.rect(0,0,W,680);x.clip();fish(X,L(300+Math.sin(t*4+i)*14,860,u*u)-(1-inn)*600,.62,-u*1.35,t+i,{seed:i,mood:u>0?'o':'smile'});x.restore()}
   const s=p(t,a+1.55+i*.28,a+2+i*.28);if(s>0&&s<1){x.fillStyle='#7A5230';for(let q=-2;q<3;q++){x.beginPath();x.arc(X+q*50*s,676-Math.sin(s*Math.PI)*(90-Math.abs(q)*20),13,0,T);x.fill()}}
   const gl=p(t,a+1.8+i*.28,a+2.3+i*.28)*(1-p(t,b+.4,b+.9));if(gl>0){x.globalAlpha=gl*(.6+.3*Math.sin(t*8+i));ball(X,770,52,'#FFC93C',null);x.globalAlpha=1}}
  tx('田んぼの 肥料に！',W/2,170,128,INK,'center',pop(t,a+1.9,b-.1),0,WHITE);tx('豊作！',W/2,170,170,'#E5432D','center',pop(t,b+1.3,b+3.1),0,WHITE);
  const k=pop(t,b+3.2);tx('豊作を願う 料理に',W/2,150,118,INK,'center',k,0,WHITE);plate(W/2,560,1.15*k,t);if(k>0)confetti(t,b+3.25,W/2,420)},
 gosekku(t,g,i0){const a=g.V[i0].t,b=g.V[i0+1].t;bgp(g,t);const D=['1月7日','3月3日','5月5日','7月7日','9月9日'],N=['人日','上巳','端午','七夕','重陽'],C=['#4DA64A','#FF8FA0','#1F4FB0','#22A3C3','#F29A1F'];
  const fall=t-b-.15;
  for(let i=0;i<5;i++){const k=bk(p(t,a+.35+i*.28,a+.75+i*.28));let X=210+i*375,Y=500+Math.sin(t*3+i)*6,r=0,s=1,al=1;if(i>0&&fall>0){const d=Math.max(0,fall-.12*(i-1));Y+=1700*d*d;r=d*(i%2?1.2:-1)}
   if(i==0&&fall>0){const u=io(p(fall,.5,1.2));X=L(X,W/2,u);s=1-u;}
   if(k*s<=0||Y>1400)continue;x.save();x.translate(X,Y);x.rotate(r);x.scale(k*s,k*s);box(-158,-215,316,430,26,WHITE);x.save();x.beginPath();x.roundRect(-158,-215,316,430,26);x.clip();x.fillStyle=C[i];x.fillRect(-158,-215,316,112);x.restore();box(-158,-215,316,430,26,null);tx(D[i],0,-156,64,WHITE);dish(i,0,10,1.22,t);tx(N[i],0,155,66,INK);x.restore()}
  tx('五節句の料理 ぜんぶが「おせち」',W/2,150,96,WHITE,'center',pop(t,a+1.8,b),0,INK);
  const k=bk(p(fall,.95,1.4));if(k>0){x.save();x.translate(W/2,560);x.rotate(t*.15);x.fillStyle=g.pal[2];x.globalAlpha=.35*k;for(let i=0;i<14;i++){x.rotate(T/14);x.beginPath();x.moveTo(0,0);x.lineTo(-150,-1400);x.lineTo(150,-1400);x.fill()}x.restore();jubako(W/2,660,1.2*k,t,{open:bk(p(fall,2,2.5)),mood:'happy'});}
  tx('お正月だけが「おせち」に',W/2,140,112,WHITE,'center',pop(t,b+2.4),0,INK)}};
const ART={fish:(X,Y,k,t)=>plate(X,Y,k,t)};
const KATA={
 intro:{draw(t,g){bgw(g,t);const j=Math.sin(t*5)*10,v=g.V[0],m=v.marks;
   mochi(265,560+j-70*hop(t,.3,.8),190,0,t,{look:1,sq:.05*Math.sin(t*5)});mochi(1655,560-j-70*hop(t,m[0]||1.3,(m[0]||1.3)+.5),190,1,t,{look:-1,sq:-.05*Math.sin(t*5)});
   const q=(m[1]||2.8);tx(g.title[0],W/2,330,118,INK,'center',L(.9,1,bk(p(t,0,.4)))*(1-p(t,q-.2,q)),0,WHITE,1000);tx(g.title[1],W/2,500,130,g.pal[2],'center',L(.9,1,bk(p(t,.1,.5)))*(1-p(t,q-.2,q)),0,WHITE,1000);
   tx('どこで',W/2,330,150,INK,'center',pop(t,q),0,WHITE);tx('分かれる？',W/2,520,170,g.pal[2],'center',pop(t,q+.15),0,WHITE);
   pillw('答えは 最後の問題',W/2-325,725,pop(t,m[m.length-2]||5))},
  sfx:g=>[[.3,'pop'],[g.V[0].marks[0],'poplow'],[g.V[0].marks[1],'pop']]},
 choice:{draw(t,g){const V=g.V,c=V[1].t,r=RV(V[2]),ex=V[3].t-.35;bgw(g,t);
   if(ex-t>-.6){const u=io(p(t,c-.45,c+.15));pillw(g.tag,80,105,L(.8,1,bk(p(t,.1,.45))));
    const kq=bk(p(t,.5,.9));tx(g.q[0],L(100,90,u),L(290,250,u),L(100,76,u),WHITE,'left',kq,0,INK,900);tx(g.q[1],L(100,90,u),L(440,360,u),L(120,92,u),g.pal[2],'left',bk(p(t,.7,1.1)),0,INK,900);
    ART[g.art](L(1400,430,u),L(560,690,u),L(1.5,1.02,u)*bk(p(t,.4,.9)),t);
    const ms=[c].concat(V[1].marks),at=(g.ci||[0,2,4]).map(i=>ms[Math.min(i,ms.length-1)]);
    g.choices.forEach((s,i)=>{const k=bk(p(t,at[i],at[i]+.35)),ok=i==g.answer,rv=p(t,r+.45,r+.8);if(k<=0)return;let Y=200+i*200,X=1390,sc=k,ro=0;if(rv>0&&!ok){Y+=900*rv*rv;ro=(i-1||1)*.3*rv}if(ok){Y=L(Y,400,io(rv));sc=k*L(1,1.08,bk(rv))}
     x.save();x.translate(X,Y);x.rotate(ro);x.scale(sc,sc);box(-440,-82,880,164,30,ok&&rv>0?g.pal[2]:WHITE);ball(-352,0,54,INK,null);tx(''+(i+1),-352,3,74,WHITE);tx(s,-270,3,66,INK,'left',1,0,null,680);x.restore()});
    countdown(1390,780,76,t,E(g,1)+.15);
    tx('正解！',1390,200,150,WHITE,'center',pop(t,r+.6),-.05,INK);confetti(t,r+.6,1390,400)}
   wipe(io(p(t,ex,ex+.6)),430,690,()=>EXPL[g.expl](t,g,3))},
  sfx:g=>{const V=g.V,ms=[V[1].t].concat(V[1].marks),e=E(g,1)+.15;return[[.5,'pop'],...(g.ci||[0,2,4]).map(i=>[ms[Math.min(i,ms.length-1)],'pop']),[e,'tick'],[e+1,'tick'],[e+2,'tick'],[RV(V[2])+.55,'chime'],[V[3].t-.35,'whoosh',.6],...[0,1,2,3,4,5].map(i=>[V[3].t+1.65+i*.28,'poplow']),[V[4].t+1.3,'chime'],[V[4].t+3.2,'pop']]}},
 tf:{draw(t,g){const V=g.V,c=V[1].t,r=RV(V[2]),ex=V[3].t-.35,ms=V[1].marks[V[1].marks.length-1]||c+.7;bgp(g,t);
   if(ex-t>-.6){const u=io(p(t,c-.45,c+.1));tx(g.q[0],W/2,L(370,150,u),L(120,80,u),WHITE,'center',bk(p(t,.5,.9))*(1-p(t,r+.4,r+.6)),0,INK);tx('正解は…',W/2,130,100,WHITE,'center',pop(t,r+.55),0,INK);tx(g.q[1],W/2,L(550,270,u),L(140,104,u),g.pal[2],'center',bk(p(t,.75,1.15))*(1-p(t,r+.4,r+.6)),0,INK);pillw(g.tag,80,105,L(.8,1,bk(p(t,.1,.45))));
    const rv=io(p(t,r+.5,r+.95));[[true,480,'#1F4FB0','本当',c],[false,1440,'#E5432D','ウソ',ms]].forEach(([v,X,col,s,a])=>{const k=bk(p(t,a,a+.4)),ok=v==g.answer;if(k<=0)return;x.save();x.translate(ok?L(X,W/2,rv):X,ok?L(600,480,rv):600+1200*rv);x.scale(k*(ok?L(1,1.25,rv):1),k*(ok?L(1,1.25,rv):1));box(-400,-215,800,430,50,col);x.lineWidth=38;x.lineCap='round';x.strokeStyle=WHITE;x.beginPath();if(v)x.arc(-190,0,105,0,T);else{x.moveTo(-275,-88);x.lineTo(-105,88);x.moveTo(-105,-88);x.lineTo(-275,88)}x.stroke();tx(s,155,6,165,WHITE);x.restore()});
    countdown(W/2,600,92,t,E(g,1)+.15);confetti(t,r+.65)}
   wipe(io(p(t,ex,ex+.6)),W/2,480,()=>EXPL[g.expl](t,g,3))},
  sfx:g=>{const V=g.V,e=E(g,1)+.15;return[[.5,'pop'],[V[1].t,'pop'],[V[1].marks[V[1].marks.length-1]||V[1].t+.7,'poplow'],[e,'tick'],[e+1,'tick'],[e+2,'tick'],[RV(V[2])+.55,'chime'],[V[3].t-.35,'whoosh',.6],...[0,1,2,3,4].map(i=>[V[3].t+.35+i*.28,'pop']),[V[4].t+.15,'down'],[V[4].t+1.1,'chime'],[V[4].t+2.2,'pop']]}},
 mochi:{draw(t,g){const V=g.V,r=RV(V[1]),s=V[2].t,w=V[3].t-.35,n=V[4].t,y=V[5].t,sm=V[2].marks,ym=V[5].marks;bgw(g,t);
   const J=[427,216,560,470,1.85],K1=[SH[0]-18,SH[1]+20,560,470,5],K2=[405,265,600,480,3.5];
   let K=J;if(t>y)K=cam(J,K1,io(p(t,y,y+.8)));const y3=ym[2]||y+4.2;if(t>y3-.5)K=cam(K1,K2,io(p(t,y3-.5,y3+.3)));
   const eA=sm[0]||s+1.2,wA=sm[1]||s+2.6,all=t>w+1;
   const col=q=>q.k=='n'?0:all?1:q.k=='e'?p(t,eA+q.d*.003,eA+.25+q.d*.003):q.k=='w'?p(t,wA+q.d*.003,wA+.25+q.d*.003):p(t,wA+.8,wA+1.1);
   const S=map(t,K,col,null);if(t<y){x.save();x.translate(20,-830);okinawa(1);x.restore()}
   const credit=()=>tx('地図：国土地理院「地球地図日本」を加工して作成',1890,1066,19,INK,'right');
   if(t<w+.7){const sl=p(t,r+.55,r+.85),M=S(SK);
    if(t<r+.5){const q=Math.sin(t*3);tx('？',L(620,480,(q+1)/2),520,260,g.pal[2],'center',bk(p(t,V[0].marks[V[0].marks.length-1]||3,(V[0].marks[V[0].marks.length-1]||3)+.4)),q*.15,WHITE);countdown(1410,800,70,t,E(g,0)+.15)}
    if(sl>0){const A=S([410,215]),B=S([392,410]);x.lineCap='round';x.lineJoin='round';for(const[lw,co]of[[26,INK],[13,WHITE]]){x.lineWidth=lw;x.strokeStyle=co;x.setLineDash([600]);x.lineDashOffset=600*(1-o(sl));x.beginPath();x.moveTo(...A);x.lineTo(...M);x.lineTo(...B);x.stroke();x.setLineDash([])}ball(M[0],M[1],17,WHITE,INK,7);label('関ケ原',M[0]-60,M[1]+175,M[0],M[1]+16,74,INK,bk(p(t,r+.7,r+1.05)))}
    const h=p(t,.5,.9),v=t<r+.5?0:1;
    tx('お雑煮の お餅',1400,190,92,INK,'center',bk(h)*(1-p(t,r,r+.2)),0,WHITE);tx('境目は どこ？',1400,320,120,g.pal[2],'center',bk(p(t,.7,1.1))*(1-p(t,r,r+.2)),0,WHITE);
    tx('関ケ原',1400,190,160,g.pal[2],'center',pop(t,r+.55,s),0,WHITE);tx('あたり！',1400,340,110,INK,'center',pop(t,r+.75,s),0,WHITE);
    tx('東は 角餅',1430,190,120,'#E5432D','center',pop(t,eA),0,WHITE);tx('西は 丸餅',1430,340,120,'#1F4FB0','center',pop(t,wA),0,WHITE);tx('しま模様は両方ある県',1430,440,46,INK,'center',pop(t,wA+.9),0,WHITE);
    const jj=Math.sin(t*5)*8;mochi(1230,600+jj-60*hop(t,wA,wA+.5),125,0,t,{look:1,k:bk(p(t,.3,.7))});mochi(1590,600-jj-60*hop(t,eA,eA+.5),125,1,t,{look:-1,k:bk(p(t,.45,.85))});confetti(t,r+.6,1400,400)}
   wipe(io(p(t,w,w+.55)),1230,600,()=>{if(t>y-.5&&p(t,y-.55,y-.05)>=1)return;
    bgw(g,t,'#1F4FB0','#2a5cc2');const nm=V[4].marks,cutA=n+2.05,f=io(p(t,n-.35,n+.15)),ty=L(740,120,f);x.fillStyle='#C98645';x.fillRect(0,ty,W,1100);x.fillStyle=INK;x.fillRect(0,ty-8,W,9);x.strokeStyle='#b87637';x.lineWidth=6;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,ty+i*165);x.lineTo(W,ty+i*165);x.stroke()}
    tx('もともとは ぜんぶ 丸',W/2+90,160,120,WHITE,'center',pop(t,w+.4,n-.3),0,INK);
    if(f<1)for(let i=0;i<7;i++){const d=Math.abs(Math.sin((t-w)*4.2+i*.9))*60*(1-f);mochi(L(210+i*250,1240,f),L(620,500,f)-d,L(112,150,f),0,t+i,{k:bk(p(t,w+.25+i*.06,w+.65+i*.06))})}
    else{const st=o(p(t,n+.15,n+.5))*.5+o(p(t,n+.55,n+.95))*.5,ww=L(300,1000,st),hh=L(280,560,st),cx=1240,cy=510,cut=[0,.13,.26,.39,.55].map(a=>cutA-.35+a),sp=bk(p(t,cutA+.55,cutA+.9));
     tx('江戸時代',360,340,110,WHITE,'center',pop(t,n+.1,nm[1]-.1),0,INK);tx('のばして',360,500,120,'#FFC93C','center',pop(t,n+.35,nm[1]-.1),0,INK);tx('切る！',360,650,140,'#FFC93C','center',pop(t,cutA-.3,nm[1]-.1),0,INK);tx('江戸から',360,400,130,WHITE,'center',pop(t,nm[1]),0,INK);tx('広まった',360,560,130,'#FFC93C','center',pop(t,nm[1]+.15),0,INK);tx('※由来は諸説あります',360,680,42,WHITE,'center',pop(t,nm[1]+.3));
     if(t<cutA+.55){box(cx-ww/2,cy-hh/2,ww,hh,L(140,40,st),WHITE,INK,9);cut.forEach((q,i)=>{const u=o(p(t,q,q+.12));if(u<=0)return;x.strokeStyle=INK;x.lineWidth=9;x.beginPath();if(i<4){const X=cx-ww/2+ww*(i+1)/5;x.moveTo(X,cy-hh/2);x.lineTo(X,cy-hh/2+hh*u)}else{x.moveTo(cx-ww/2,cy);x.lineTo(cx-ww/2+ww*u,cy)}x.stroke()});
      if(t<n+1.05){const X=t<n+.52?L(cx-420,cx+420,io(p(t,n+.12,n+.5))):L(cx+420,cx-620,io(p(t,n+.55,n+1)));box(X-17,cy-440,34,880,17,'#9c5f2a');box(X-50,cy-350,100,700,30,'#E0A868')}}
     else for(let i=0;i<10;i++){const X=cx+(i%5-2)*L(200,222,sp),Y=cy+((i/5|0)-.5)*L(280,270,sp);mochi(X,Y-18*Math.abs(Math.sin(t*6+i)),98,1,t+i*.2)}
     }});
   if(t>y-.55){wipe(io(p(t,y-.55,y-.05)),1240,510,()=>{bgw(g,t);const S=map(t,K,q=>q.k=='n'?0:1,null),M=S(SH),a1=ym[0]||y+1.7,a2=ym[1]||y+2.7,pu=1+.08*Math.sin(t*6);
     ball(M[0],M[1],38*bk(p(t,y+.8,y+1.15))*pu*Math.min(1,K[4]/4),t>a2?'#1F4FB0':'#FFC93C');tx('庄内',M[0]-50,M[1]+75,80,INK,'right',pop(t,y+.85,y3+.8),0,WHITE);
     mochi(M[0]+(5-K[4])*60,M[1]-150,100,0,t,{k:bk(p(t,a2,a2+.4)),sq:.05*Math.sin(t*5)});
     x.save();x.globalAlpha=p(t,y+.2,y+.6);x.fillStyle=g.pal[0];x.fillRect(1030,0,900,H);x.strokeStyle=INK;x.lineWidth=9;x.beginPath();x.moveTo(1030,-10);x.lineTo(1030,H);x.stroke();x.restore();
     tx('山形の庄内は',1475,300,110,INK,'center',pop(t,y+.4,y3-.2),0,WHITE);tx('東なのに',1475,440,100,INK,'center',pop(t,a1,y3-.2),0,WHITE);tx('丸餅！',1475,610,170,'#1F4FB0','center',pop(t,a2,y3-.2),0,WHITE);
     tx('北前船が',1475,330,120,INK,'center',pop(t,y3),0,WHITE);tx('運んだ',1475,470,120,INK,'center',pop(t,y3+.15),0,WHITE);tx('京都の文化',1475,640,130,'#1F4FB0','center',pop(t,ym[3]||y3+1.5),0,WHITE);
     if(t>y3){const P=[[318,300],[345,290],[372,274],[392,240],[418,226],[436,222]],u=io(p(t,y3+.2,y3+2.6))*5,i=Math.min(4,u|0),f=u-i,q=n=>P[cl(n,0,5)],gg=(k)=>{const a=q(i-1)[k],b=q(i)[k],c=q(i+1)[k],d=q(i+2)[k];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f)},s=S([gg(0),gg(1)]);ship(s[0]-60,s[1]-8,.85*bk(p(t,y3,y3+.35)),t)}});credit()}
   else if(t<w+.5)credit();
   pillw(g.tag,80,105,L(.8,1,bk(p(t,.1,.45))))},
  sfx:g=>{const V=g.V,e=E(g,0)+.15,r=RV(V[1]),n=V[4].t,cA=n+2.05,y=V[5].t,ym=V[5].marks,sm=V[2].marks;return[[.5,'pop'],[e,'tick'],[e+1,'tick'],[e+2,'tick'],[r+.5,'chop'],[r+.65,'chime'],[sm[0],'pop'],[sm[1],'poplow'],[V[3].t-.35,'whoosh',.6],[n+.12,'whoosh',.4],[n+.55,'whoosh',.4],...[0,.13,.26,.39,.55].map(a=>[cA-.3+a,'chop']),[cA+.6,'pop'],[y-.5,'whoosh',.8],[ym[1],'chime'],[ym[2]-.4,'whoosh',.7],[ym[3],'pop']]}},
 outro:{draw(t,g){bgw(g,t);const j=i=>-60*Math.abs(Math.sin(t*4+i*1.1)),k=i=>bk(p(t,.15+i*.12,.6+i*.12));
   tx('何問 わかった？',W/2,200,170,WHITE,'center',L(.85,1,bk(p(t,0,.4))),0,INK);
   fish(400,620+j(0),1.05*k(0),-.08,t,{mood:'happy'});jubako(960,690+j(1),.95*k(1),t,{mood:'happy'});if(k(2)>0){mochi(1430,660+j(2),130,0,t,{k:k(2),look:1});mochi(1690,660+j(3),130,1,t,{k:k(3),look:-1})}},
  sfx:g=>[[.15,'pop'],[.3,'pop'],[.42,'pop'],[.1,'chime']]}
};
function render(t){let i=SEGS.length-1;while(i>0&&t<SEGS[i].a)i--;const g=SEGS[i];const one=(g,tt)=>{x.save();KATA[g.kata].draw(tt,g);x.restore();tx('雑学太郎',W-60,70,40,'#fff','right',1,0,INK);
  const v=[...g.V].reverse().find(v=>tt>=v.t-.05);if(v)caption(v.cap,p(tt,v.t-.05,v.t+.15))};one(g,t-g.a);
 // 区間の切り替え：斜めの帯
 const n=SEGS[i+1],T0=.36;const band=(u,c)=>{x.fillStyle=c;x.beginPath();const X=L(-700,W+300,u);x.moveTo(X-W-500,0);x.lineTo(X+300,0);x.lineTo(X,H);x.lineTo(X-W-800,H);x.fill()};
 if(n&&t>n.a-T0){const u=p(t,n.a-T0,n.a);band(io(u),n.pal[2]);band(io(cl(u*1.25-.25)),n.pal[0])}
 if(i>0&&t<g.a+.3){const u=io(p(t,g.a,g.a+.3));x.save();x.fillStyle=g.pal[0];x.globalAlpha=1-u;x.fillRect(0,0,W,H);x.restore()}}
let SFX=()=>SEGS.flatMap((g,i)=>[...(i?[[g.a-.36,'whoosh',.6]]:[]),...KATA[g.kata].sfx(g).filter(q=>isFinite(q[0])).map(q=>[g.a+q[0],...q.slice(1)])]).sort((a,b)=>a[0]-b[0]);
