// 餅・北前船・関ケ原の地図など（12/26で使用）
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
