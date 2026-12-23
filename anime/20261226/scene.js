// 12/26「丸餅と角餅の境目は関ケ原あたり」。書き方の手本を兼ねる
const BG='#FFC93C',BG2='#FFD66B',RED='#E5432D',BLU='#1F4FB0',BD='#173c88',LAND='#FFF3D6',WOOD='#C98645',WD='#9c5f2a';
const MIX=[21,17,18,24,30],SK=MUN['21362'],SH=MUN['06204'],TK=MUN['13101'];
for(const q of PREF){q.k=MIX.includes(q.id)?'m':q.id==47?'n':(q.id<=16||[19,20,22,23].includes(q.id))?'e':'w';q.d=Math.hypot(q.c[0]-SK[0],q.c[1]-SK[1]);q.dt=Math.hypot(q.c[0]-TK[0],q.c[1]-TK[1])}
const st=document.createElement('canvas');st.width=st.height=24;{const g=st.getContext('2d');g.fillStyle=RED;g.fillRect(0,0,24,24);g.strokeStyle=BLU;g.lineWidth=8.5;for(const k of[-24,0,24]){g.beginPath();g.moveTo(k-4,28);g.lineTo(k+28,-4);g.stroke()}}
const SP=x.createPattern(st,'repeat');
function mochi(X,Y,r,sq,t,o2={}){ // sq 0=丸 1=四角
 const k=o2.k??1;if(k<=0)return;x.save();x.translate(X,Y);x.rotate(o2.rot||0);const j=o2.sq||0;x.scale(k*(1+j),k*(1-j));
 const a=r*(sq?.93:1.04),b=r*(sq?.93:.94),rr=sq?r*.2:Math.min(a,b);
 x.beginPath();if(sq)x.roundRect(-a,-b,2*a,2*b,rr);else x.ellipse(0,0,a,b,0,0,T);x.fillStyle=WHITE;x.fill();
 x.save();x.clip();x.fillStyle='#eadfd2';x.beginPath();x.rect(-a*1.2,b*.68,a*2.4,b);x.fill();
 if(sq&&r>30){x.fillStyle='#E9B067';x.beginPath();x.ellipse(-a*.45,-b*.86,a*.36,b*.17,0,0,T);x.fill();x.beginPath();x.ellipse(a*.42,-b*.93,a*.42,b*.2,0,0,T);x.fill()}x.restore();
 x.lineWidth=Math.max(3,r*.055);x.strokeStyle=INK;x.beginPath();if(sq)x.roundRect(-a,-b,2*a,2*b,rr);else x.ellipse(0,0,a,b,0,0,T);x.stroke();
 if(r>24)face(0,0,r,t,{look:o2.look,mood:o2.o?'o':'smile',seed:sq?.9:0});
 x.restore()}
const EI=[1,2,5,15,4,20,7,13,22],WI=[34,32,31,38,40,45,46,27];
SP.setTransform(new DOMMatrix().scale(1/2.3));
function map(t,K,col,icons){const S=jmap(K,q=>[q.k=='e'?RED:q.k=='w'?BLU:SP,col(q)],LAND);
 if(icons)for(const q of PREF){const e=EI.includes(q.id),w=WI.includes(q.id);if(e||w){const[a,b]=S(q.c);mochi(a,b,30,e?1:0,t+q.id*.3,{k:icons(q)})}}
 return S}
function sea(t,c1=BG,c2=BG2){x.fillStyle=c1;x.fillRect(0,0,1080,1920);x.fillStyle=c2;for(let i=-1;i<8;i++){for(let j=0;j<6;j++){const X=j*230+(i%2?115:0)-60+Math.sin(t*.8+i)*12,Y=i*260+140;x.beginPath();x.arc(X,Y,70,Math.PI,T);x.arc(X,Y,48,T,Math.PI,true);x.fill()}}}
function ship(X,Y,k,t){x.save();x.translate(X,Y);x.rotate(Math.sin(t*3)*.05);x.scale(k,k);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=7;
 x.fillStyle=WD;x.fillRect(-6,-170,12,130);x.fillStyle=WHITE;x.beginPath();x.moveTo(-72,-160);x.lineTo(72,-160);x.quadraticCurveTo(92,-105,66,-48);x.lineTo(-66,-48);x.quadraticCurveTo(-46,-105,-72,-160);x.fill();x.stroke();for(const q of[-25,22]){x.beginPath();x.moveTo(q,-160);x.quadraticCurveTo(q+16,-105,q-2,-48);x.lineWidth=4;x.stroke()}
 x.lineWidth=7;x.fillStyle=WOOD;x.beginPath();x.moveTo(-120,-52);x.quadraticCurveTo(-80,-18,60,-22);x.lineTo(128,-62);x.quadraticCurveTo(105,30,50,36);x.lineTo(-70,36);x.quadraticCurveTo(-115,20,-120,-52);x.fill();x.stroke();x.restore()}
function render(t){
 sea(t);
 // ---- map scenes A
 if(t<10.6){
  const w=t<5?0:1;const fl=q=>q.k=='n'?0:q.k=='e'?p(t,5.0+q.d*.004,5.25+q.d*.004):q.k=='w'?p(t,7.75+q.d*.004,8+q.d*.004):p(t,8.9,9.2);
  const S=map(t,JP,fl,q=>bk(fl(q)));okinawa(1);mapCredit();
  const u=io(p(t,2.15,2.9)),h=Math.sin(u*Math.PI)*-120,sl=p(t,1.95,2.25);
  if(sl>0){const A=S([410,222]),M=S(SK),B=S([392,402]);x.lineCap='round';x.lineJoin='round';for(const[lw,co]of[[30,INK],[16,WHITE]]){x.lineWidth=lw;x.strokeStyle=co;x.setLineDash([700]);x.lineDashOffset=700*(1-o(sl));x.beginPath();x.moveTo(...A);x.lineTo(...M);x.lineTo(...B);x.stroke();x.setLineDash([])}
   const pk=bk(p(t,2.1,2.45));if(t<9.9){x.beginPath();x.arc(M[0],M[1],20*pk*(1+.12*Math.sin(t*6)),0,T);x.fillStyle=BG;x.fill();x.lineWidth=8;x.strokeStyle=INK;x.stroke();tx('関ケ原',M[0]-40,M[1]+300,62,INK,'right',pk*(1-p(t,7.6,7.8)),0,WHITE);
    if(pk>0&&t<7.65){x.lineWidth=6;x.beginPath();x.moveTo(M[0],M[1]+24);x.lineTo(M[0]-120,M[1]+258);x.stroke()}}}
  const bob=q=>Math.sin(t*5+q)*8,sq1=.05*Math.sin(t*5);
  mochi(L(365,215,u),L(1130,800,u)+h+bob(0),L(185,125,u)*(1+.12*hop(t,8.45,8.95)),0,t,{look:L(1,.4,u),sq:sq1,o:sl>0&&u<.9});
  mochi(L(720,850,u),L(1130,1410,u)+h+bob(2),L(185,125,u)*(1+.12*hop(t,6.2,6.7)),1,t,{look:L(-1,-.4,u),sq:-sq1,o:sl>0&&u<.9});
  tx('丸餅',215,985,84,BLU,'center',bk(p(t,8.5,8.85)),0,WHITE);tx('角餅',850,1590,84,RED,'center',bk(p(t,6.25,6.6)),0,WHITE);
  title(t,-1,4.8,'お雑煮のお餅は','関ケ原で分かれる',96,124);
  title(t,4.95,7.7,'関ケ原より','東は 四角',100,150,RED);title(t,7.72,12,'関ケ原より','西は 丸',100,150,BLU);
  tx('しま模様は両方ある県',540,545,44,INK,'center',bk(p(t,9,9.35)),0,WHITE);
 }
 // ---- workshop
 const w1=p(t,10.1,10.55);
 if(w1>0&&t<16.4){x.save();x.beginPath();x.arc(215,800,1700*w1*w1+(w1>=1?999:0),0,T);x.clip();
  sea(t,BLU,'#2a5cc2');
  const ty=L(1555,650,io(p(t,12.45,13)));x.fillStyle=WD;x.fillRect(0,1590,1080,330);x.fillStyle=WOOD;x.fillRect(0,ty,1080,1625-ty);x.strokeStyle='#b87637';x.lineWidth=6;for(let i=1;i<5;i++){const y=ty+i*195;if(y<1600){x.beginPath();x.moveTo(0,y);x.lineTo(1080,y);x.stroke()}}x.fillStyle=INK;x.fillRect(0,ty-8,1080,9);x.fillRect(0,1622,1080,7);
  const TT=(A,B,a,b,z)=>{const e=1-p(t,b-.15,b);tx(A,540,250,96,WHITE,'center',bk(p(t,a,a+.3))*e);tx(B,540,410,z,BG,'center',bk(p(t,a+.12,a+.45))*e)};
  TT('もともとは','ぜんぶ 丸',10.35,12.55,160);TT('江戸時代','のばして 切る！',12.6,20,140);
  const g=io(p(t,12.45,12.95)); // gather
  if(t<12.95)[[200,1390,120],[540,1360,150],[880,1390,120],[370,1110,120],[710,1110,120]].forEach(([a,b,r],i)=>{const d=Math.abs(Math.sin((t-10.3)*4.2+i*.9))*50*(1-g);mochi(L(a,540,g),L(b,1100,g)-d+(1-bk(p(t,10.3+i*.07,10.75+i*.07)))*600,L(r,170,g),0,t+i*.4,{sq:.06*Math.cos((t-10.3)*8.4+i*1.8)})});
  else{
   const s=o(p(t,13.0,13.35))*.45+o(p(t,13.4,13.8))*.55,w=L(340,860,s),hh=L(320,640,s),cy=1100;
   const cut=[14.05,14.22,14.39,14.6,14.77],sp=bk(p(t,14.95,15.3));
   if(t<14.95){x.fillStyle=WHITE;x.strokeStyle=INK;x.lineWidth=9;x.beginPath();x.roundRect(540-w/2,cy-hh/2,w,hh,L(160,46,s));x.fill();x.stroke();
    cut.forEach((q,i)=>{const u=o(p(t,q,q+.12));if(u>0){x.lineWidth=9;x.beginPath();if(i<3){const X=540-w/2+w*(i+1)/4;x.moveTo(X,cy-hh/2);x.lineTo(X,cy-hh/2+hh*u)}else{const Y=cy-hh/2+hh*(i-2)/3;x.moveTo(540-w/2,Y);x.lineTo(540-w/2+w*u,Y)}x.stroke();
     if(p(t,q,q+.16)<1){x.save();if(i<3)x.translate(540-w/2+w*(i+1)/4,cy-hh/2+hh*u);else{x.translate(540-w/2+w*u,cy-hh/2+hh*(i-2)/3);x.rotate(-Math.PI/2)}x.fillStyle='#dfe6ee';x.lineWidth=8;x.beginPath();x.roundRect(-22,-250,44,250,[4,20,20,4]);x.fill();x.stroke();x.fillStyle=WD;x.beginPath();x.roundRect(-20,-390,40,140,14);x.fill();x.stroke();x.restore()}}});
    if(t<13.9){const ry=t<13.38?L(820,1400,io(p(t,13,13.36))):L(1400,780,io(p(t,13.4,13.8)));x.lineWidth=8;x.strokeStyle=INK;x.fillStyle=WD;x.beginPath();x.roundRect(20,ry-18,1040,36,18);x.fill();x.stroke();x.fillStyle='#E0A868';x.beginPath();x.roundRect(110,ry-52,860,104,30);x.fill();x.stroke();x.lineWidth=5;x.strokeStyle='#f3cc98';x.beginPath();x.moveTo(150,ry-24);x.lineTo(930,ry-24);x.stroke()}
   }else for(let i=0;i<12;i++){const a=i%4,b=i/4|0,X=540+(a-1.5)*L(215,238,sp),Y=1100+(b-1)*L(213,238,sp);mochi(X,Y-22*Math.abs(Math.sin(t*6+i)),104,1,t+i*.2,{sq:.04*Math.sin(t*12+i),k:1-.0*i})}
  }
  x.restore()}
 // ---- map scenes B
 const w2=p(t,15.65,16.05);
 if(w2>0){x.save();if(w2<1){x.beginPath();x.arc(540,1100,1500*w2*w2,0,T);x.clip()}
  sea(t);
  const C1=[SH[0],SH[1]+6,540,1060,6.2],C2=[408,258,540,1080,4.6];
  let K=JP;if(t>19)K=cam(JP,C1,io(p(t,19,19.9)));if(t>22.9)K=cam(C1,C2,io(p(t,22.85,23.6)));if(t>26.3)K=cam(C2,JP,io(p(t,26.3,27.1)));
  const F=q=>q.k=='e'?p(t,16.3+q.dt*.006,16.55+q.dt*.006):q.k=='n'?0:p(t,18.7,19.1);
  const ic=t<27.2?q=>EI.includes(q.id)?(K[4]>3?1-p(t,19.1,19.5):bk(p(t,16.4+q.dt*.006,16.8+q.dt*.006))):0:()=>0;
  const S=map(t,K,F,null);okinawa(1-p(t,19,19.3)+p(t,26.8,27.1));mapCredit();
  // 江戸から飛ぶ角餅
  if(t<19.6)for(const q of PREF)if(EI.includes(q.id)){const a=S(TK),b=S(q.c),u=io(p(t,16.25+q.dt*.002,16.75+q.dt*.005));if(u>0)mochi(L(a[0],b[0],u),L(a[1],b[1],u)-Math.sin(u*Math.PI)*170,36,1,t+q.id,{rot:q.id==13?0:u*T,k:Math.min(1,u*4)*(1-p(t,19.05,19.35))})}
  {const[a,b]=S(TK),k=bk(p(t,16.05,16.4))*(1-p(t,18.95,19.15));if(k>0){x.lineWidth=6;x.strokeStyle=INK;x.beginPath();x.moveTo(a,b);x.lineTo(a+110,b+130);x.stroke();x.beginPath();x.arc(a,b,18,0,T);x.fillStyle=BG;x.fill();x.stroke();tx('江戸',a+140,b+175,90,INK,'center',k,0,WHITE)}}
  title(t,16,19.05,'運びやすくて','江戸から広まった',96,124,RED);tx('※由来は諸説あります',540,500,40,INK,'center',p(t,16.4,16.7)*(1-p(t,18.9,19.05)),0,WHITE);
  // 庄内
  if(t>19.5&&t<26.9){const M=S(SH),k=bk(p(t,21.85,22.3))*(1-p(t,26.4,26.8)),pu=1+.08*Math.sin(t*6);
   const r=Math.max(0,bk(p(t,19.8,20.15)))*(1-p(t,26.4,26.7));x.beginPath();x.arc(M[0],M[1]+6,(K[4]*7.5)*r*pu,0,T);x.fillStyle=t>21.85?BLU:BG;x.fill();x.lineWidth=8;x.strokeStyle=INK;x.stroke();
   mochi(M[0]+(6.2-K[4])*75,M[1]-150*k*(K[4]/6.2)+Math.sin(t*5)*6,105,0,t,{k,sq:.05*Math.sin(t*5)});
   tx('庄内',M[0]+K[4]*10,M[1]+K[4]*16,88,INK,'left',r,0,WHITE)}
  title(t,19.2,20.75,'でも…','山形の庄内は',100,130);title(t,20.8,23.2,'東なのに','',110);title(t,21.75,23.2,'','丸餅！',100,160,BLU);
  title(t,23.25,26.6,'北前船が運んだ','京都の文化の影響',100,122,BLU);
  if(t>23.2&&t<26.6){const P=[[322,296],[345,292],[372,276],[392,240],[420,228],[441,221]],u=io(p(t,23.5,25.7))*(P.length-1),i=Math.min(P.length-2,u|0),f=u-i,g=(a,b,c,d)=>.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f),q=n=>P[cl(n,0,P.length-1)];
   const X=g(q(i-1)[0],q(i)[0],q(i+1)[0],q(i+2)[0]),Y=g(q(i-1)[1],q(i)[1],q(i+1)[1],q(i+2)[1]),s=S([X,Y]);
   ship(s[0]-60,s[1]-10,.95*bk(p(t,23.25,23.6))*(1-p(t,26.3,26.55)),t)}
  // 締め：冒頭と同じ並びに戻す
  if(t>26.6){const a=bk(p(t,26.75,27.2)),b=bk(p(t,26.9,27.35)),j=Math.sin(t*5)*8;
   mochi(365,1130+j-60*hop(t,28.05,28.55),185*(1+.12*hop(t,28.05,28.55)),0,t,{k:a,look:1,sq:.05*Math.sin(t*5)});mochi(720,1130+Math.sin(t*5+2)*8-60*hop(t,29.25,29.75),185*(1+.12*hop(t,29.25,29.75)),1,t,{k:b,look:-1,sq:-.05*Math.sin(t*5)});
   title(t,26.75,40,'あなたの家は','丸？ 四角？',100,160)}
  x.restore()}
 channel(t>10.4&&t<15.9?WHITE:INK);
}
