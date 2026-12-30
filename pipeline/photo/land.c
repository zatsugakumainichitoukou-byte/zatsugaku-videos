// 実物の地形・雲海・海を1コマずつ描く（光の計算つき）。land.py から呼ぶ。 gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC land.c -o land.so -lm
// 単位は km（海の場面 sea() だけ m）。x=東 y=北 z=上
#include "fx.c"
#define RE 7430.f
typedef struct{const float*h,*gx,*gy,*c1,*c2,*w;int n;float r;}Gr;
static Gr G[2];static const float*ENV;static int EW,EH;static float SHC[9][3];static float *SH_[2];static int SN=1041;static float LC[2];
static inline float bl(const float*a,int n,float u,float v){int i=(int)u,j=(int)v;if(i<0)i=0;if(j<0)j=0;if(i>n-2)i=n-2;if(j>n-2)j=n-2;float x=cl(u-i,0,1),y=cl(v-j,0,1);const float*p=a+j*n+i;float e=p[0]+(p[1]-p[0])*x,f=p[n]+(p[n+1]-p[n])*x;return e+(f-e)*y;}
static inline float gs(int k,const float*a,float x,float y){Gr*g=G+k;float s=(g->n-1)/(2*g->r);return bl(a,g->n,(x+g->r)*s,(y+g->r)*s);}
static inline float iw(float x,float y){float m=MAX(fabsf(x),fabsf(y));return ss(17.8f,16.6f,m)*0+cl((17.8f-m)/1.2f,0,1);}
static inline float hg_(float x,float y){float m=MAX(fabsf(x),fabsf(y));if(m>=G[1].r)return 0;if(m>17.8f)return gs(1,G[1].h,x,y);float a=gs(0,G[0].h,x,y);if(m>16.6f){float w=(17.8f-m)/1.2f;a=a*w+gs(1,G[1].h,x,y)*(1-w);}return a;}
#define MIX(f) (w>=1?gs(0,G[0].f,x,y):w<=0?gs(1,G[1].f,x,y):gs(0,G[0].f,x,y)*w+gs(1,G[1].f,x,y)*(1-w))
void linit(const float**a,int n,float r0,float r1){vinit();for(int k=0;k<2;k++){Gr g={a[k*6],a[k*6+1],a[k*6+2],a[k*6+3],a[k*6+4],a[k*6+5],n,k?r1:r0};G[k]=g;SH_[k]=malloc(SN*SN*8);}}
void lenv(const float*e,int w,int h,const float*sh){ENV=e;EW=w;EH=h;memcpy(SHC,sh,108);}
static void env(const float*d,float*c){float az=atan2f(d[0],d[1])/6.2831853f;az-=floorf(az);float el=asinf(cl(d[2],-1,1));float u=az*EW-.5f,v=(.5f-el/3.14159265f)*EH-.5f;v=cl(v,0,EH-1.001f);int i=(int)floorf(u),j=(int)v;float x=u-i,y=v-j;int i1=(i+1+EW)%EW;i=(i+EW)%EW;const float*a=ENV+(j*EW+i)*3,*b=ENV+(j*EW+i1)*3,*p=ENV+((j+1)*EW+i)*3,*q=ENV+((j+1)*EW+i1)*3;for(int n=0;n<3;n++){float e=a[n]+(b[n]-a[n])*x,f=p[n]+(q[n]-p[n])*x;c[n]=e+(f-e)*y;}}
static void irr(const float*n,float*c){float x=n[0],y=n[1],z=n[2];float b[9]={1,y,z,x,x*y,y*z,3*z*z-1,x*z,x*x-y*y};for(int k=0;k<3;k++){float s=0;for(int i=0;i<9;i++)s+=SHC[i][k]*b[i];c[k]=MAX(0,s);}}
// 影の高さの地図: その場所で、この高さより上なら日が当たる。[0]=高さ [1]=さえぎる物までの距離
void lshadow(float az,float el){float sx=sinf(az),sy=cosf(az),te=tanf(el);
  for(int k=0;k<2;k++){float r=G[k].r;
  #pragma omp parallel for schedule(dynamic,8)
  for(int j=0;j<SN;j++)for(int i=0;i<SN;i++){float x=-r+2*r*i/(SN-1),y=-r+2*r*j/(SN-1);float m=-9,md=1;float s=k?.18f:.03f,q=s;while(q<260){float h=(fabsf(x+sx*q)<G[1].r&&fabsf(y+sy*q)<G[1].r?hg_(x+sx*q,y+sy*q):0)-q*q/(2*RE)-q*te;if(h>m){m=h;md=q;}if(3.8f-q*q/(2*RE)*0-q*te<m&&te>0)break;q+=s*(1+q*(k?.12f:.35f));}
    SH_[k][(j*SN+i)*2]=m;SH_[k][(j*SN+i)*2+1]=md;}}}
static inline float lit(float x,float y,float z){int k=(fabsf(x)<17.8f&&fabsf(y)<17.8f)?0:1;float r=G[k].r;if(k&&(fabsf(x)>r||fabsf(y)>r))return 1;float s=(SN-1)/(2*r),u=(x+r)*s,v=(y+r)*s;int i=(int)u,j=(int)v;if(i>SN-2)i=SN-2;if(j>SN-2)j=SN-2;float a=u-i,b=v-j;const float*p=SH_[k]+(j*SN+i)*2,*q=p+SN*2;float m=(p[0]*(1-a)+p[2]*a)*(1-b)+(q[0]*(1-a)+q[2]*a)*b,d=(p[1]*(1-a)+p[3]*a)*(1-b)+(q[1]*(1-a)+q[3]*a)*b;float w=.0046f*d+.004f;return ss(m-w,m+w,z);}
typedef struct{ // land() の設定（floatを並べたもの。land.py の PK と同じ順）
 float sun[3],sc[3],snl,sea,zt,zb,amp,cap,capx,capy,capz,capr,caph,haze,hh,t,smax,fogz,fogd,wind,capd,gr,rock,cs;}Pr;
static Pr K;static float CP[3];
static inline float alt(const float*p){float a=p[0]-CP[0],b=p[1]-CP[1];return p[2]+(a*a+b*b)/(2*RE);}
static inline float cdens(const float*p,float z,int fine){float o=0;
  if(K.sea>0&&z<K.zt+K.amp*1.2f&&z>K.zb){float x=p[0]+K.t*K.wind,y=p[1]+K.t*K.wind*.35f,c=K.cs;
    float a=smp(N3,x*.021f*c+.3f,y*.021f*c,.21f+K.t*.0006f),b=smp(N4,x*.052f*c,y*.052f*c+.4f,.6f+K.t*.0012f);float top=K.zt+K.amp*((a-.45f)*2.2f+(b-.5f)*1.5f);float d=(top-z)/(.10f+.25f*K.amp);
    if(d>-.9f){float w=smp(N4,x*.16f*c,y*.16f*c,z*.20f*c+.2f+K.t*.003f);d+=(w-.55f)*1.5f;if(fine&&d>-.35f){float e=smp(N4,x*.47f*c,y*.47f*c+.3f,z*.55f*c-K.t*.006f),f=smp(N4,x*1.45f*c+.2f,y*1.45f*c,z*1.5f*c-K.t*.012f);float g=smp(N4,x*4.1f*c,y*4.1f*c+.6f,z*4.2f*c-K.t*.02f);d-=(1-(e*.52f+f*.30f+g*.18f))*1.25f*(1-cl(d*.45f,0,.75f));d+=.28f;}
      d*=K.sea;if(d>0)o=MIN(1,d*1.6f)*ss(K.zb,K.zb+.08f,z);}}
  if(K.cap>0){float dx=p[0]-K.capx,dy=p[1]-K.capy;float r=sqrtf(dx*dx+dy*dy)/K.capr;if(r<1.25f){float zz=(z-(K.capz-r*r*K.caph*.9f))/K.caph; // 上に丸いレンズ
      float lay=.82f+.18f*sinf(zz*17+r*3);float e=1-r*r-zz*zz*(zz>0?1.0f:4.5f);if(e>-.4f){float a=atan2f(dy,dx);float x=dx-K.t*.030f,n=smp(N3,x*.10f,dy*.33f,z*1.1f)-.45f,f=fine?smp(N4,x*.35f,dy*1.1f,z*2.2f)-.5f:0;e+=n*.42f+f*.22f;(void)a;if(e>0)o=MAX(o,MIN(1,e*2.6f)*lay*K.cap);}}}
  if(K.fogd>0&&z<K.fogz*2.2f){float n=smp(N3,p[0]*.07f+K.t*.0010f,p[1]*.07f,z*.6f+.1f)*.7f+smp(N4,p[0]*.23f+K.t*.0025f,p[1]*.23f,z*1.4f)*.45f;float d=(n-.36f-.55f*z/K.fogz)*2.4f;if(d>0)o=MAX(o,MIN(1,d)*K.fogd);}
  return o;}
static float march(const float*o,const float*d,float t0,float tm,float*q){float t=t0,pt=t0;for(int i=0;i<900&&t<tm;i++){float p[3]={o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t};float a=alt(p);if(a>3.80f&&d[2]>0)return -1;float h=a>3.79f?3.78f:hg_(p[0],p[1]);if(a<=h){float l=pt,r=t;for(int k=0;k<9;k++){float m=.5f*(l+r);float s[3]={o[0]+d[0]*m,o[1]+d[1]*m,o[2]+d[2]*m};if(alt(s)<=hg_(s[0],s[1]))r=m;else l=m;}t=r;for(int n=0;n<3;n++)q[n]=o[n]+d[n]*t;return t;}pt=t;t+=MAX(.002f+t*.0007f,(a-h)*.62f);}return -1;}
static void ground(const float*p,float t,float px,float*c,float*L,const float*dir){float x=p[0],y=p[1],z=alt(p);float w=cl((17.8f-MAX(fabsf(x),fabsf(y)))/1.2f,0,1);float gx=MIX(gx),gy=MIX(gy),c1=MIX(c1),c2=MIX(c2);
  float ft=t*px; // 1画素の大きさ km
  float n1=smp(N3,x*.31f,y*.31f,.3f),n2=smp(N3,x*1.7f,y*1.7f,.6f);float wx=x+(n1-.3f)*2.1f+(n2-.3f)*.45f,wy=y+(n2-.3f)*.5f-(n1-.3f)*1.4f,rx=wx*.83f-wy*.56f,ry=wx*.56f+wy*.83f;float n3=smp(N3,wx*8.3f,wy*8.3f,z*.7f)*.6f+smp(N3,rx*5.1f,ry*5.1f,z*.5f+.3f)*.4f,n4=smp(N4,wx*31,wy*31,z*9)*.55f+smp(N4,rx*19,ry*19,z*7)*.45f;float f3=ss(.03f,.004f,ft),f4=ss(.009f,.001f,ft);
  float sl=sqrtf(gx*gx+gy*gy);float az=atan2f(y,x);float rad=smp(N3,az*3.1f,sqrtf(x*x+y*y)*.05f,.5f)-.45f; // 放射状のすじ
  float s=(z-K.snl)*1.25f+c1*22+c2*4.5f+(n1-.45f)*.9f+(n2-.45f)*.7f+rad*1.4f+(n3-.45f)*.5f*f3+(n4-.5f)*.3f*f4;s-=MAX(0,sl-.70f)*2.2f*K.rock+MAX(0,-c1)*16*K.rock;s=ss(-.12f,.30f,s);
  float fo=ss(2.55f,2.15f,z+(n2-.5f)*.7f+(n1-.5f)*.4f);float tr=.55f+.9f*(n3-.45f)*2*f3+.7f*(n4-.5f)*f4+(n2-.45f)*.6f;tr=cl(tr*1.15f-.1f,.12f,1.9f);
  float g[3]={.085f,.058f,.047f},F[3]={.050f,.060f,.046f},P[3]={.14f,.125f,.088f};float pl=ss(.10f,.03f,sl)*ss(1.4f,.9f,z)*ss(.40f,.55f,n1*.6f+n2*.4f);
  float A[3];for(int n=0;n<3;n++){float a=g[n]*(.6f+.8f*n2);a+=(F[n]*tr-a)*fo;a+=(P[n]*(.6f+.8f*n3)-a)*pl*.7f;A[n]=a;}
  s*=1-.93f*fo*ss(.0f,1.f,1.3f-n3*.5f);
  float W[3]={.86f,.88f,.92f};for(int n=0;n<3;n++)A[n]+=(W[n]-A[n])*s;
  float b=(.35f+.65f*(1-s));float n30=smp(N3,x*8.3f,y*8.3f,z*.7f);float e=.004f;float q1=(smp(N3,(x+e)*8.3f,y*8.3f,z*.7f)-n30)/e*.008f*f3,q2=(smp(N3,x*8.3f,(y+e)*8.3f,z*.7f)-n30)/e*.008f*f3;gx+=q1*b;gy+=q2*b;
  float N[3]={-gx,-gy,1};float l=1/sqrtf(gx*gx+gy*gy+1);for(int n=0;n<3;n++)N[n]*=l;
  float nl=N[0]*K.sun[0]+N[1]*K.sun[1]+N[2]*K.sun[2];float li=lit(x,y,z+.004f);*L=li;
  float D_=MAX(0,nl)*(1-s)+s*(MAX(0,nl+.06f)/1.06f);float ao=cl(1-MAX(0,c2)*3.2f-MAX(0,c1)*14,.35f,1);float I[3];irr(N,I);
  for(int n=0;n<3;n++)c[n]=A[n]*(K.sc[n]*D_*li*(.55f+.45f*ao)+I[n]*ao);}
static void air(const float*o,const float*d,float t,float*T,float*C,uint32_t*s,const float*AL,int ns){ // 空気のかすみ（影の中は光らない）
  float b=K.haze,H=K.hh;float od=0;float a0=o[2];float dz=d[2];float mu=d[0]*K.sun[0]+d[1]*K.sun[1]+d[2]*K.sun[2];float ph=hg(mu,.55f)*.6f+hg(mu,.86f)*.25f+.0795775f*.35f;float lt=0,wt=0;
  for(int i=0;i<ns;i++){float u=(i+rnd(s))/ns;float q=t*u*u;float dt=t*2*u/ns;float p[3]={o[0]+d[0]*q,o[1]+d[1]*q,o[2]+dz*q};float z=MAX(0,alt(p));float r=b*expf(-z/H)*dt;od+=r;float w=r*expf(-od);wt+=w;lt+=w*lit(p[0],p[1],z);}
  float e=expf(-od);*T=e;float m=1-e;lt=wt>1e-6f?lt/wt:1;(void)a0;for(int n=0;n<3;n++)C[n]=m*(AL[n]*(.30f+.70f*lt)+K.sc[n]*ph*.30f*lt);}
static float cshadow(const float*p,int f){float od=0,q=.05f,pp=0;for(int k=0;k<6;k++){float m=pp+q*.5f;float z[3]={p[0]+K.sun[0]*m,p[1]+K.sun[1]*m,p[2]+K.sun[2]*m};od+=cdens(z,alt(z),k<f)*q;pp+=q;q*=1.8f;}return od;}
static float clouds(const float*o,const float*d,float tm,float*C,uint32_t*s,const float*AL){float zt=0,zb=99;if(K.sea>0){zt=K.zt+K.amp*1.2f;zb=K.zb;}if(K.cap>0){zt=MAX(zt,K.capz+K.caph*1.3f);zb=MIN(zb,K.capz-K.caph*1.6f);}if(K.fogd>0){zt=MAX(zt,K.fogz*2.2f);zb=0;}if(zt==0)return 1;
  float Tr=1,t=.02f+rnd(s)*.03f;float mu=d[0]*K.sun[0]+d[1]*K.sun[1]+d[2]*K.sun[2];float ph=(.60f*hg(mu,.60f)+.40f*hg(mu,-.15f)+.12f*hg(mu,.92f))*12.566f;if(tm<0)tm=K.smax;int it=0,in=0;float U[3]={0,0,1},I[3];irr(U,I);float th=0,wh=0;
  while(t<tm&&Tr>.012f&&it++<700){float p[3]={o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t};float z=alt(p);float st=.030f+t*.0085f;
    if(z>zt){if(d[2]>=0&&z>zt+.0f&&t>0&&(d[2]>.0f))break;t+=MAX(st,(z-zt)*.8f/MAX(.02f,-d[2]+.03f)*.6f);in=0;continue;}if(z<zb){if(d[2]<=0)break;t+=MAX(st,(zb-z)*.8f);continue;}
    float r=cdens(p,z,0);if(r<=0){t+=st*(1.1f+.5f*rnd(s));in=0;continue;}if(!in){in=1;t-=st*.6f;continue;}st*=.6f;r=cdens(p,z,t<45);
    if(r>0){float od=cshadow(p,2);float li=lit(p[0],p[1],z);float sg=K.capd;float E_=expf(-od*sg*.50f)*.72f+.24f*expf(-od*sg*.11f)+.07f*expf(-od*sg*.03f);float pw=1-.55f*expf(-r*6.f);float h=K.sea>0?cl((z-K.zb)/(K.zt+K.amp-K.zb),0,1):.8f;float am=.25f+.75f*h*h;float dt=expf(-r*sg*st);float w=Tr*(1-dt);for(int n=0;n<3;n++)C[n]+=w*(K.sc[n]*E_*ph*pw*li*.42f+I[n]*am*.95f);th+=w*t;wh+=w;Tr*=dt;}
    t+=st;}
  if(wh>0){th/=wh;float T,c[3];air(o,d,th,&T,c,s,AL,8);for(int n=0;n<3;n++)C[n]=C[n]*T+c[n]*wh;}
  return Tr;}
void land(const float*prm,const float*cp,const float*R,float fl,int W,int H,int spp,uint32_t seed,const float*disc,float*out){memcpy(&K,prm,sizeof K);memcpy(CP,cp,12);float px=1/fl;
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){uint32_t s=(seed*2654435761u)^(y*73856093u)^(x*19349663u);if(!s)s=1;rnd(&s);rnd(&s);float S[3]={0};
   for(int q=0;q<spp;q++){float a=(x+(q+rnd(&s))/spp-W*.5f)/fl,b=-(y+(spp>1?((q*2+1)%spp+rnd(&s))/spp:rnd(&s))-H*.5f)/fl;float d[3];for(int n=0;n<3;n++)d[n]=R[n*3]*a+R[n*3+1]*b-R[n*3+2];float l=1/sqrtf(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);for(int n=0;n<3;n++)d[n]*=l;
    float hz[3]={d[0],d[1],cl(d[2],-.012f,.02f)*.5f-MIN(.035f,sqrtf(2*MAX(.001f,cp[2])/RE))+.012f},AL[3];env(hz,AL);
    float c[3]={0},C[3]={0},p[3];float t=march(cp,d,.004f,K.smax,p);
    if(t>0){float L;float w=cl((17.8f-MAX(fabsf(p[0]),fabsf(p[1])))/1.2f,0,1);float wt=w>.5f?gs(0,G[0].w,p[0],p[1]):gs(1,G[1].w,p[0],p[1]);
      ground(p,t,px,c,&L,d);
      if(wt>.5f){ // 水面: さざ波の法線で空と山を映す
        float X=p[0]*1000,Y=p[1]*1000,T=K.t;float sg=K.gr/(1+t*.25f);float f1=MIN(1,.012f/(t*px+1e-6f)*.12f);float n1=0,n2=0;for(int k=0;k<4;k++){float fq=.012f*powf(2.7f,k),am=sg*.55f/(k*.5f+1);float u=smp(N3,X*fq+T*.03f*(k+1),Y*fq,T*.02f+k*.23f),v=smp(N3,X*fq+.5f,Y*fq+T*.03f*(k+1),T*.02f+k*.31f);n1+=(u-.45f)*am;n2+=(v-.45f)*am;}(void)f1;n1+=(rnd(&s)-.5f)*sg*.35f;n2+=(rnd(&s)-.5f)*sg*.35f;
        float N[3]={-n1,-n2,1};float l=1/sqrtf(n1*n1+n2*n2+1);for(int n=0;n<3;n++)N[n]*=l;float dn=d[0]*N[0]+d[1]*N[1]+d[2]*N[2];float r[3];for(int n=0;n<3;n++)r[n]=d[n]-2*dn*N[n];if(r[2]<.002f)r[2]=.002f;float F=.02f+.98f*powf(1-cl(-dn,0,1),5);float o[3]={p[0],p[1],p[2]+.002f},g[3],e[3],L2;float t2=march(o,r,.05f,60,g);if(t2>0){ground(g,t+t2,px,e,&L2,r);float T_,ca[3];air(o,r,t2,&T_,ca,&s,AL,6);for(int n=0;n<3;n++)e[n]=e[n]*T_+ca[n];}else env(r,e);
        float ce[3]={0};if(K.cap>0||K.fogd>0){float Q=clouds(o,r,t2,ce,&s,AL);for(int n=0;n<3;n++)e[n]=e[n]*Q+ce[n];}
        float U[3]={0,0,1},I[3];irr(U,I);float bd[3]={.004f,.014f,.018f};for(int n=0;n<3;n++)c[n]=e[n]*F+(1-F)*bd[n]*I[n];}
      float T_,ca[3];air(cp,d,t,&T_,ca,&s,AL,10);for(int n=0;n<3;n++)c[n]=c[n]*T_+ca[n];}
    else{env(d,c);if(disc){float e=asinf(d[2])-disc[0],a_=atan2f(d[0],d[1])-disc[1];float r2=sqrtf(e*e/(disc[3]*disc[3])+a_*a_/(disc[2]*disc[2]));if(r2<1)for(int n=0;n<3;n++)c[n]+=disc[4+n]*(.45f+.55f*sqrtf(1-r2*r2));}}
    float Tr=clouds(cp,d,t,C,&s,AL);for(int n=0;n<3;n++)S[n]+=c[n]*Tr+C[n];}
   for(int n=0;n<3;n++)out[(y*W+x)*3+n]=S[n]/spp;}}
// ---- 海（m）。3つの大きさの波のタイル。m[k]=高さ・傾きx・傾きy・2乗の平均（縮小版つき） ----
#define NM 8
typedef struct{const float*m[NM];int n;float L;}Ca;static Ca CA[4];static int NC;
void seaset(int nc,const float**m,const int*n,const float*L){NC=nc;for(int k=0;k<nc;k++){for(int i=0;i<NM;i++)CA[k].m[i]=m[k*NM+i];CA[k].n=n[k];CA[k].L=L[k];}}
static inline void tx(const Ca*c,int l,float x,float y,float*o){int n=c->n>>l;const float*a=c->m[l];float u=x/c->L*n-.5f,v=y/c->L*n-.5f;float fu=floorf(u),fv=floorf(v);int i=(int)fu&(n-1),j=(int)fv&(n-1),i1=(i+1)&(n-1),j1=(j+1)&(n-1);float x_=u-fu,y_=v-fv;for(int q=0;q<4;q++)o[q]=(a[(j*n+i)*4+q]*(1-x_)+a[(j*n+i1)*4+q]*x_)*(1-y_)+(a[(j1*n+i)*4+q]*(1-x_)+a[(j1*n+i1)*4+q]*x_)*y_;}
static float gau(uint32_t*s){float u=rnd(s)+1e-6f,v=rnd(s);return sqrtf(-2*logf(u))*cosf(6.2831853f*v);}
static inline float shg(float x,float y,int c){float h=0,o[4];for(int k=0;k<c;k++){tx(CA+k,0,x,y,o);h+=o[0];}return h;}
// prm: sun[3], sc[3], body[3], rough2, smoke, smokeh, t, dkm(水平線までの丸み), smc[3], fr[3](泡)
void sea(const float*Q,const float*cp,const float*R,float fl,int W,int H,int spp,uint32_t seed,const float*disc,float*out){const float*sun=Q,*sc=Q+3,*bd=Q+6;float r0=Q[9],sm=Q[10],smh=Q[11],T=Q[12];const float RM=RE*1000;
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){uint32_t s=(seed*2654435761u)^(y*73856093u)^(x*19349663u);if(!s)s=1;rnd(&s);rnd(&s);float S[3]={0};
   for(int q=0;q<spp;q++){float a=(x+(q+rnd(&s))/spp-W*.5f)/fl,b=-(y+(spp>1?((q*2+1)%spp+rnd(&s))/spp:rnd(&s))-H*.5f)/fl;float d[3];for(int n=0;n<3;n++)d[n]=R[n*3]*a+R[n*3+1]*b-R[n*3+2];float l=1/sqrtf(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);for(int n=0;n<3;n++)d[n]*=l;
    float c[3]={0};float ch=sqrtf(d[0]*d[0]+d[1]*d[1]);float B=d[2],h=cp[2];float D_=B*B-2*h/RM*ch*ch;float t=-1;
    if(B<0&&D_>0)t=(-B-sqrtf(D_))/(ch*ch)*RM; // 丸い地球の海面
    if(t>0&&t<1100){float tt=MAX(.05f,(h-1.4f)/-B),pt=tt;for(int i=0;i<160;i++){float af=ss(1000,450,tt);float z=h+B*tt+tt*tt/(2*RM)-af*shg(cp[0]+d[0]*tt,cp[1]+d[1]*tt,tt<40?3:tt<300?2:1);if(z<0){float lo=pt,hi=tt;for(int k=0;k<7;k++){float m=.5f*(lo+hi);if(h+B*m+m*m/(2*RM)-af*shg(cp[0]+d[0]*m,cp[1]+d[1]*m,m<300?3:1)<0)hi=m;else lo=m;}tt=hi;break;}pt=tt;tt+=MAX(.01f+tt*.004f,z*.8f);if(tt>1100){tt=t;break;}}t=tt;}
    if(t>0){float X=cp[0]+d[0]*t,Y=cp[1]+d[1]*t;float lat=t/fl,lon=lat/MAX(.004f,-B);float g1=0,g2=0,v2=r0;float X0=X,Y0=Y;float jf=ss(120,900,t);int NT=t>30?(t>300?10:7):1,NK=t>30?1:5;float Cs[3]={0},ws=0,Gl=0,gw=0;float hv[3]={sun[0]-d[0],sun[1]-d[1],sun[2]-d[2]};float hl=1/sqrtf(hv[0]*hv[0]+hv[1]*hv[1]+hv[2]*hv[2]);for(int n=0;n<3;n++)hv[n]*=hl;int hs=hv[2]>.02f&&sun[2]>-.004f;
      for(int m=0;m<NT;m++){g1=g2=0;v2=r0;float jt=((m+rnd(&s))/NT-.5f)*(MIN(lon,600.f)*jf+MIN(lon,4.f)*(1-jf));X=X0+d[0]/ch*jt;Y=Y0+d[1]/ch*jt;
      for(int k=0;k<NC;k++){float cell=CA[k].L/CA[k].n;float lv=log2f(MAX(1,lat*1.2f/cell));int i=(int)(lv+rnd(&s));if(i>=NM-1||(CA[k].n>>i)<4)i=NM-1;float o[4];tx(CA+k,i,X,Y,o);g1+=o[1];g2+=o[2];v2+=MAX(0,o[3]-o[1]*o[1]-o[2]*o[2]);}
      float sg=sqrtf(v2*.5f);
      for(int k=0;k<NK;k++){float n1=g1+sg*gau(&s),n2=g2+sg*gau(&s);float dn=-(d[0]*-n1+d[1]*-n2+d[2]);if(dn<=0)continue;float l=1/sqrtf(1+n1*n1+n2*n2);float N[3]={-n1*l,-n2*l,l};float co=dn*l;float r[3];for(int n=0;n<3;n++)r[n]=d[n]+2*co*N[n];if(r[2]<0)r[2]=-r[2]*.6f;r[2]=MAX(r[2],.003f);float F=.02f+.98f*powf(1-cl(co,0,1),5);float e[3];env(r,e);for(int n=0;n<3;n++)Cs[n]+=dn*(e[n]*F+(1-F)*bd[n]);ws+=dn;}
      if(hs){float s1=-hv[0]/hv[2]-g1,s2=-hv[1]/hv[2]-g2;float vv=v2+.00009f;float P=expf(-(s1*s1+s2*s2)/vv)/(3.14159f*vv);float co=-(d[0]*hv[0]+d[1]*hv[1]+d[2]*hv[2]);float F=.02f+.98f*powf(1-cl(co,0,1),5);float cv=sqrtf(B*B+.35f*v2+.0004f);Gl+=MIN(P*F/(4*cv*hv[2]*hv[2]*hv[2]*hv[2]),60.f);}gw++;}
      if(ws>0)for(int n=0;n<3;n++)c[n]=Cs[n]/ws;else{float e[3],r[3]={d[0],d[1],.02f};env(r,e);for(int n=0;n<3;n++)c[n]=e[n]*.6f;}
      for(int n=0;n<3;n++)c[n]+=sc[n]*Gl/gw;
      float hz=1-expf(-t*Q[13]);float dd[3]={d[0],d[1],.004f},e[3];env(dd,e);for(int n=0;n<3;n++)c[n]+=(e[n]-c[n])*hz;}
    else{env(d,c);if(disc){for(int n=0;n<3;n++){float e=asinf(d[2])-disc[0]-disc[7+n],a_=atan2f(d[0],d[1])-disc[1];float r2=e*e/(disc[3]*disc[3])+a_*a_/(disc[2]*disc[2]);float r=sqrtf(r2);if(r<1)c[n]+=disc[4+n]*(.40f+.60f*sqrtf(1-r2));}}}
    if(sm>0){float Tr=1,C[3]={0};float mu=d[0]*sun[0]+d[1]*sun[1]+d[2]*sun[2];float ph=(hg(mu,.72f)*.55f+hg(mu,.2f)*.45f)*12.566f;float U[3]={0,0,1},I[3];irr(U,I);float tm=t>0?t:4000;float tq=1.5f+rnd(&s)*1.2f;for(int i=0;i<90&&tq<tm&&Tr>.02f;i++){float st=.45f+tq*.075f;float z=h+B*tq+tq*tq/(2*RM);if(z>smh*3.2f){if(B>=0)break;tq+=MAX(st,(z-smh*3.2f)*.7f/(-B+.02f)*.5f);continue;}
        float X=cp[0]+d[0]*tq,Y=cp[1]+d[1]*tq;float g=smp(N3,X*.0105f+T*.006f,Y*.0105f,z*.022f-T*.010f),e=smp(N4,X*.036f+T*.018f,Y*.036f,z*.06f-T*.035f),f=tq<160?smp(N4,X*.13f+T*.04f,Y*.13f,z*.20f-T*.10f):.5f;float de=(g*1.6f+e*.9f+f*.45f-1.06f-z/smh*.34f)*2.2f;if(de>0){float dt=expf(-MIN(1,de)*sm*st);float w=Tr*(1-dt);float sh=expf(-MAX(0,smh*1.2f-z)*sm*3.5f);for(int n=0;n<3;n++)C[n]+=w*(sc[n]*ph*.30f*(.40f+.60f*sh)+I[n]*1.0f);Tr*=dt;}tq+=st*(.8f+.4f*rnd(&s));}
      for(int n=0;n<3;n++)c[n]=c[n]*Tr+C[n];}
    for(int n=0;n<3;n++)S[n]+=c[n];}
   for(int n=0;n<3;n++)out[(y*W+x)*3+n]=S[n]/spp;}}
void nstat(float*o){int n=128*128*128;float s[2]={0},q[2]={0};for(int i=0;i<n;i++){s[0]+=N3[i]/n;s[1]+=N4[i]/n;q[0]+=N3[i]*N3[i]/n;q[1]+=N4[i]*N4[i]/n;}o[0]=s[0];o[1]=sqrtf(q[0]-s[0]*s[0]);o[2]=s[1];o[3]=sqrtf(q[1]-s[1]*s[1]);}
