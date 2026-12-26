// gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC fx.c -o fx.so -lm
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#define MIN(a,b) ((a)<(b)?(a):(b))
#define MAX(a,b) ((a)>(b)?(a):(b))
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
// ---- 2枚の鍵コマから間のコマを作る ----
// m: 目標カメラ→元カメラ の 3x4、f: 焦点(px)
static void splat(const float*Z,int W,int H,const float*T,float fs,float ft,float*out){ // T: 元→目標
  float cx=W*.5f,cy=H*.5f;
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){float z=Z[y*W+x];float X=(x+.5f-cx)/fs*z,Y=-(y+.5f-cy)/fs*z,Q=-z;
    float a=T[0]*X+T[1]*Y+T[2]*Q+T[3],b=T[4]*X+T[5]*Y+T[6]*Q+T[7],c=-(T[8]*X+T[9]*Y+T[10]*Q+T[11]);if(c<=1e-5f)continue;
    float u=a/c*ft+cx-.5f,v=-b/c*ft+cy-.5f;int iu=(int)floorf(u),iv=(int)floorf(v);
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){int p=iu+i,q=iv+j;if(p<0||q<0||p>=W||q>=H)continue;float*o=out+q*W+p;if(c<*o)*o=c;}}
}
static inline void cub(float t,float*w){w[0]=t*(-.5f+t*(1-.5f*t));w[1]=1+t*t*(-2.5f+1.5f*t);w[2]=t*(.5f+t*(2-1.5f*t));w[3]=t*t*(-.5f+.5f*t);}
void warp(const uint16_t*A,const float*ZA,const float*Ta,const float*TaI,float fa,const uint16_t*B,const float*ZB,const float*Tb,const float*TbI,float fb,float ft,float k,int W,int H,float*tmp,float*out,float*zo){
  // Ta: A→目標, TaI: 目標→A
  float*za=tmp,*zb=tmp+W*H;
  #pragma omp parallel sections
  {
  #pragma omp section
  {for(int i=0;i<W*H;i++)za[i]=1e9f;splat(ZA,W,H,Ta,fa,ft,za);}
  #pragma omp section
  {for(int i=0;i<W*H;i++)zb[i]=1e9f;splat(ZB,W,H,Tb,fb,ft,zb);}
  }
  #pragma omp parallel for schedule(dynamic,16)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;float a=za[i],b=zb[i];float z;
    if(a<1e8f&&b<1e8f){ // 近いほうの鍵を優先。ただし片方だけ手前なら手前
      if(fabsf(a-b)<.03f*MIN(a,b))z=a*(1-k)+b*k;else z=MIN(a,b);}
    else z=MIN(a,b);
    if(z>1e8f){float s=0,w=0;for(int r=1;r<7&&w==0;r++)for(int j=-r;j<=r;j++)for(int q=-r;q<=r;q++){int X=x+q,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;float c=MAX(za[Y*W+X]<1e8f?za[Y*W+X]:0,zb[Y*W+X]<1e8f?zb[Y*W+X]:0);if(c>0){if(c>s)s=c;w=1;}}z=w?s:(k<.5f?ZA[i]:ZB[i]);}
    zo[i]=z;}
  float cx=W*.5f,cy=H*.5f;
  #pragma omp parallel for schedule(dynamic,16)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;float z=zo[i],X=(x+.5f-cx)/ft*z,Y=-(y+.5f-cy)/ft*z,Q=-z,acc[3]={0},ws=0;
    for(int s=0;s<2;s++){const uint16_t*I=s?B:A;const float*ZS=s?ZB:ZA,*T=s?TbI:TaI;float f=s?fb:fa;float base=s?k:1-k;if(base<=0.0005f)continue;
      float a=T[0]*X+T[1]*Y+T[2]*Q+T[3],b=T[4]*X+T[5]*Y+T[6]*Q+T[7],c=-(T[8]*X+T[9]*Y+T[10]*Q+T[11]);if(c<1e-5f)continue;
      float u=a/c*f+cx-.5f,v=-b/c*f+cy-.5f;float w=base;{float q=MIN(MIN(u,W-1-u),MIN(v,H-1-v))/90.f;q=cl(q,0,1);w*=1e-4f+q*q*(3-2*q);}u=cl(u,0,W-1.001f);v=cl(v,0,H-1.001f);int iu=(int)u,iv=(int)v;
      float zs=ZS[MIN(H-1,(int)(v+.5f))*W+MIN(W-1,(int)(u+.5f))];float e=(c-zs)/(.03f*zs+1e-4f);if(e>0)w*=.002f+exp(-e*e);
      float wx[4],wy[4];cub(u-iu,wx);cub(v-iv,wy);float col[3]={0};
      for(int j=0;j<4;j++){int q=iv+j-1;q=q<0?0:q>=H?H-1:q;for(int p=0;p<4;p++){int r=iu+p-1;r=r<0?0:r>=W?W-1:r;float g=wx[p]*wy[j];const uint16_t*t=I+(q*W+r)*3;col[0]+=g*t[0];col[1]+=g*t[1];col[2]+=g*t[2];}}
      for(int n=0;n<3;n++)acc[n]+=w*col[n];ws+=w;}
    for(int n=0;n<3;n++)out[i*3+n]=ws>0?cl(acc[n]/ws,0,65535)/65535.f:0;}
}
// ---- 奥行きの霧・光のもや ----
void fog(float*I,const float*Z,int W,int H,float dens,float start,const float*c,float maxa){
  #pragma omp parallel for
  for(int i=0;i<W*H;i++){float d=Z[i]-start;if(d<=0)continue;float a=(1-expf(-d*dens))*maxa;for(int n=0;n<3;n++)I[i*3+n]+=(c[n]-I[i*3+n])*a;}
}
// 仕上げ: 周辺減光・粒子・8bit
void finish(const float*I,int W,int H,float vig,float grain,uint32_t seed,const float*lift,const float*gain,float sat,uint8_t*o){
  #pragma omp parallel for
  for(int y=0;y<H;y++){uint32_t s=seed*7919u+y*104729u+1;for(int x=0;x<W;x++){float dx=(x-W*.5f)/((W>H?W:H)*.5f),dy=(y-H*.5f)/((W>H?W:H)*.5f);float v=1-vig*(dx*dx+dy*dy)*(dx*dx+dy*dy)*.9f;const float*p=I+(y*W+x)*3;float r[3];
    float l=.2126f*p[0]+.7152f*p[1]+.0722f*p[2];s^=s<<13;s^=s>>17;s^=s<<5;float g=((s&0xffff)+((s>>16)&0xffff))/65535.f-1;g*=grain*(1.1f-.7f*l);
    for(int n=0;n<3;n++){r[n]=l+(p[n]-l)*sat;r[n]=(r[n]*gain[n]+lift[n]*(1-r[n]))*v+g;r[n]=cl(r[n],0,1);o[(y*W+x)*3+n]=(uint8_t)(r[n]*255+.5f);}}}
}
// ---- 雲・星雲（光の計算つき） ----
static float*N3=0,*N4=0;static int NS=128;
static float gr[512][3];static int pm[512];
static float perl(float x,float y,float z,int per){int X=floorf(x),Y=floorf(y),Z=floorf(z);float fx=x-X,fy=y-Y,fz=z-Z;float r=0;for(int k=0;k<8;k++){int i=k&1,j=(k>>1)&1,l=k>>2;int h=pm[(pm[(pm[((X+i)%per+per)%per]+((Y+j)%per+per)%per)&255]+((Z+l)%per+per)%per)&255];float a=fx-i,b=fy-j,c=fz-l;float w=(1-a*a*(3-2*fabsf(a)))*(1-b*b*(3-2*fabsf(b)))*(1-c*c*(3-2*fabsf(c)));r+=w*(gr[h][0]*a+gr[h][1]*b+gr[h][2]*c);}return r;}
static float worl(float x,float y,float z,int per){int X=floorf(x),Y=floorf(y),Z=floorf(z);float m=9;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int h=pm[(pm[(pm[((X+i)%per+per)%per]+((Y+j)%per+per)%per)&255]+((Z+k)%per+per)%per)&255];float a=X+i+gr[h][0]*.5f+.5f-x,b=Y+j+gr[h][1]*.5f+.5f-y,c=Z+k+gr[h][2]*.5f+.5f-z;float d=a*a+b*b+c*c;if(d<m)m=d;}return 1-cl(sqrtf(m),0,1);}
void vinit(void){srand(5);for(int i=0;i<256;i++){pm[i]=i;for(int n=0;n<3;n++)gr[i][n]=2.f*rand()/RAND_MAX-1;}for(int i=255;i>0;i--){int j=rand()%(i+1),t=pm[i];pm[i]=pm[j];pm[j]=t;}for(int i=0;i<256;i++)pm[i+256]=pm[i];
  int S=NS;N3=malloc(S*S*S*4);N4=malloc(S*S*S*4);
  #pragma omp parallel for
  for(int z=0;z<S;z++)for(int y=0;y<S;y++)for(int x=0;x<S;x++){float u=(float)x/S,v=(float)y/S,w=(float)z/S;float p=0,a=.55f;for(int o=0,f=4;o<5;o++,f*=2){p+=a*perl(u*f,v*f,w*f,f);a*=.5f;}p=p*.5f+.5f;float q=.625f*worl(u*4,v*4,w*4,4)+.25f*worl(u*8,v*8,w*8,8)+.125f*worl(u*16,v*16,w*16,16);
    N3[(z*S+y)*S+x]=cl((p-(1-q)*.55f)/(1-(1-q)*.55f),0,1); N4[(z*S+y)*S+x]=.6f*worl(u*8,v*8,w*8,8)+.27f*worl(u*16,v*16,w*16,16)+.13f*worl(u*32,v*32,w*32,32);}
}
static inline float smp(const float*T,float x,float y,float z){int S=NS,M=S-1;x=(x-floorf(x))*S;y=(y-floorf(y))*S;z=(z-floorf(z))*S;int X=x,Y=y,Z=z;float a=x-X,b=y-Y,c=z-Z;X&=M;Y&=M;Z&=M;int X1=(X+1)&M,Y1=(Y+1)&M,Z1=(Z+1)&M;
#define G(i,j,k) T[((k)*S+(j))*S+(i)]
 float e=G(X,Y,Z)*(1-a)+G(X1,Y,Z)*a,f=G(X,Y1,Z)*(1-a)+G(X1,Y1,Z)*a,g=G(X,Y,Z1)*(1-a)+G(X1,Y,Z1)*a,h=G(X,Y1,Z1)*(1-a)+G(X1,Y1,Z1)*a;e+=(f-e)*b;g+=(h-g)*b;return e+(g-e)*c;}
static float COV,TT;static int MD;
static inline float dens(const float*p,int fine){ // km
  if(MD==0){float h=(p[2]-1.0f)/2.6f;if(h<0||h>1)return 0;
    float cv=smp(N3,p[0]*.040f+.13f,p[1]*.040f,.37f)*.6f+smp(N3,p[0]*.013f,p[1]*.013f+.5f,.71f)*.6f; // 広がり
    float c=ss(COV,COV+.22f,cv);if(c<=0)return 0;float top=.20f+1.0f*c*(.55f+.9f*smp(N3,p[0]*.021f+.7f,p[1]*.021f,.11f));
    float pr=ss(0,.06f,h)*(1-ss(top*.45f,top,h));if(pr<=0)return 0;
    float b=smp(N3,p[0]*.115f+TT*.0012f,p[1]*.115f,p[2]*.13f),w=smp(N4,p[0]*.21f,p[1]*.21f,p[2]*.21f+.3f);
    float d=pr*c*1.25f-(1-(b*.55f+w*.62f))*.72f;if(d<=0)return 0;
    if(fine){float e=smp(N4,p[0]*.55f,p[1]*.55f,p[2]*.55f-TT*.005f),e2=smp(N4,p[0]*1.7f+.3f,p[1]*1.7f,p[2]*1.7f-TT*.010f);float e3=smp(N4,p[0]*4.3f,p[1]*4.3f+.4f,p[2]*4.3f-TT*.016f);d-=(1-(e*.50f+e2*.32f+e3*.18f))*.40f*(1-cl(d*1.05f,0,.78f));}
    return d>0?MIN(1,d*3.f):0;}
  if(MD==1){float q[3]={p[0]*.075f,p[1]*.075f,p[2]*.075f};float w1=smp(N3,q[0]*.7f+.2f,q[1]*.7f,q[2]*.7f)-.35f,w2=smp(N3,q[0]*.7f,q[1]*.7f+.4f,q[2]*.7f+.7f)-.35f;float a=smp(N3,q[0]+w1*.7f,q[1]+w2*.7f,q[2]+w1*.4f+TT*.0005f),b=smp(N3,q[0]*2.3f+w2*.6f,q[1]*2.3f+w1*.6f,q[2]*2.3f+w2*.5f),c=fine?smp(N3,q[0]*6.1f+w1,q[1]*6.1f+w2,q[2]*6.1f):.35f;float d=a*1.0f+b*.40f+c*.20f-.53f;return d>0?MIN(1.6f,d*2.4f):0;}
  // 円盤
  float r=sqrtf(p[0]*p[0]+p[1]*p[1]);float R=sqrtf(r*r+p[2]*p[2]);float om=.55f/powf(MAX(r,.35f),1.5f)*(TT*.05f+14);float ca=cosf(om),sa=sinf(om);float x=p[0]*ca+p[1]*sa,y=-p[0]*sa+p[1]*ca;float hh=.035f*powf(MAX(r,.2f),1.22f)+.012f;float zz=p[2]/hh;float g=expf(-.5f*zz*zz);float n=smp(N3,x*.13f,y*.13f,r*.22f+p[2]*.1f)*.7f+smp(N4,x*.33f+.2f,y*.33f,r*.5f+p[2]*.6f)*.5f;float gap=1-.75f*expf(-powf((r-3.1f)/.16f,2))-.6f*expf(-powf((r-5.0f)/.22f,2));float d=g*(.25f+1.5f*MAX(0,n-.28f))*ss(.30f,.75f,r)*(1-ss(6.5f,9.f,r))*gap*1.5f;
  float e=smp(N3,p[0]*.05f+.5f,p[1]*.05f,p[2]*.05f+TT*.0004f)+.45f*(fine?smp(N4,p[0]*.17f,p[1]*.17f,p[2]*.17f):.5f);float env=MAX(0,e-.62f)*ss(3.5f,9.f,R)*.22f;return d+env;}
static float rnd(uint32_t*s){*s^=*s<<13;*s^=*s>>17;*s^=*s<<5;return(*s>>8)/16777216.f;}
static float hg(float c,float g){return .0795775f*(1-g*g)/powf(1+g*g-2*g*c,1.5f);}
static float star(const float*d,float*c){ // 星空
  float s=0;c[0]=c[1]=c[2]=0;for(int l=0;l<3;l++){float k=70*(1+l*1.1f);float q[3]={d[0]*k,d[1]*k,d[2]*k};int X=floorf(q[0]),Y=floorf(q[1]),Z=floorf(q[2]);for(int n=0;n<27;n++){int a=X+n%3-1,b=Y+(n/3)%3-1,e=Z+n/9-1;int h=pm[(pm[(pm[a&255]+b)&255]+e)&255],h2=pm[h+((a*7+b*3)&255)&255];if(h2>40)continue;float px=a+.5f+gr[h][0]*.45f-q[0],py=b+.5f+gr[h][1]*.45f-q[1],pz=e+.5f+gr[h][2]*.45f-q[2];float dd=px*px+py*py+pz*pz;float m=powf((h2+1)/41.f,6)*3.2f+.06f;float v=m*expf(-dd*(l?230:330));float t=gr[h2][1];c[0]+=v*(1+.25f*t);c[1]+=v;c[2]+=v*(1-.3f*t);s+=v;}}return s;}
void vol(int mode,float t,float cov,const float*cp,const float*R,float fl,const float*sun,int W,int H,uint32_t seed,float*out){
  MD=mode;TT=t;COV=cov;float sl=sqrtf(sun[0]*sun[0]+sun[1]*sun[1]+sun[2]*sun[2]);float S[3]={sun[0]/sl,sun[1]/sl,sun[2]/sl};
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){uint32_t s=(seed*2654435761u)^(y*73856093u)^(x*19349663u);if(!s)s=1;rnd(&s);rnd(&s);
    float a=(x+.5f-W*.5f)/fl,b=-(y+.5f-H*.5f)/fl;float d[3];for(int n=0;n<3;n++)d[n]=R[n*3]*a+R[n*3+1]*b-R[n*3+2];float l=1/sqrtf(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);for(int n=0;n<3;n++)d[n]*=l;
    float mu=d[0]*S[0]+d[1]*S[1]+d[2]*S[2];float C[3]={0},Tr=1;float bg[3];
    if(mode==0){float u=MAX(0,d[2]);float g=powf(1-u,5);bg[0]=.085f+.50f*g;bg[1]=.20f+.47f*g;bg[2]=.48f+.36f*g;float gl=powf(MAX(0,mu),8)*.35f+powf(MAX(0,mu),350)*3.2f+powf(MAX(0,mu),5000)*60;bg[0]+=gl*1.0f;bg[1]+=gl*.80f;bg[2]+=gl*.52f;
      if(d[2]<0){float k=1-expf(d[2]*7.f);bg[0]+=(.10f-bg[0])*k;bg[1]+=(.185f-bg[1])*k;bg[2]+=(.29f-bg[2])*k;}
      float z0=1.0f,z1=3.6f,t0,t1;if(fabsf(d[2])<1e-4f)d[2]=1e-4f;float ta=(z0-cp[2])/d[2],tb=(z1-cp[2])/d[2];t0=MAX(0,MIN(ta,tb));t1=MIN(75,MAX(ta,tb));
      if(t1>t0){float ph=.62f*hg(mu,.62f)+.38f*hg(mu,-.18f)+.10f*hg(mu,.93f);ph*=12.566f;float t_=t0+rnd(&s)*.08f;int it=0;while(t_<t1&&Tr>.012f&&it++<230){float st=.045f+t_*.0105f;float p[3]={cp[0]+d[0]*t_,cp[1]+d[1]*t_,cp[2]+d[2]*t_};float r=dens(p,0);if(r<=0){t_+=st*1.6f;continue;}r=dens(p,1);if(r>0){float od=0,q=.05f,pp=0;for(int k=0;k<6;k++){float m=pp+q*.5f;float z[3]={p[0]+S[0]*m,p[1]+S[1]*m,p[2]+S[2]*m};od+=dens(z,k<3)*q;pp+=q;q*=1.75f;}
            float sg=26;float E=expf(-od*sg*.55f)*.78f+.22f*expf(-od*sg*.12f);float pw=1-.72f*expf(-r*7.f);float h=cl((p[2]-1)/2.4f,0,1);float am=.30f+.70f*h;float Lr=2.55f*1.0f*E*ph*pw+.17f*am,Lg=2.55f*.87f*E*ph*pw+.25f*am,Lb=2.55f*.70f*E*ph*pw+.38f*am;float dt=expf(-r*sg*st);float hz=1-expf(-t_*.020f);float w=Tr*(1-dt);C[0]+=w*(Lr*(1-hz)+hz*.70f);C[1]+=w*(Lg*(1-hz)+hz*.72f);C[2]+=w*(Lb*(1-hz)+hz*.78f);Tr*=dt;}
          t_+=st;}}
      for(int n=0;n<3;n++)C[n]+=Tr*bg[n];}
    else if(mode==1){star(d,bg);float t_=rnd(&s)*.16f;for(int i=0;i<110&&Tr>.02f;i++){float st=.10f+t_*.012f;float p[3]={cp[0]+d[0]*t_,cp[1]+d[1]*t_,cp[2]+d[2]*t_};float r=dens(p,1);if(r>0){float od=0,q=.35f,pp=0;for(int k=0;k<4;k++){float m=pp+q*.5f;float z[3]={p[0]+S[0]*m,p[1]+S[1]*m,p[2]+S[2]*m};od+=dens(z,0)*q;pp+=q;q*=1.9f;}float E=expf(-od*1.7f);float ed=expf(-r*3.0f);float ph=.6f+1.8f*powf(MAX(0,mu),3);float E3=E*E*E;float Lr=E3*ph*.40f+E*.030f+.004f,Lg=E3*ph*.22f+E*.060f+.008f,Lb=E3*ph*.12f+E*.105f+.017f;float dt=expf(-r*st*3.2f);float w=Tr*(1-dt);C[0]+=w*Lr;C[1]+=w*Lg;C[2]+=w*Lb;Tr*=dt;}t_+=st;}
      float gl=powf(MAX(0,mu),40)*.55f+powf(MAX(0,mu),6)*.05f;C[0]+=Tr*(bg[0]+gl*1.0f+.006f);C[1]+=Tr*(bg[1]+gl*.62f+.011f);C[2]+=Tr*(bg[2]+gl*.34f+.024f);}
    else {star(d,bg);float br=cov;float cd=-(cp[0]*d[0]+cp[1]*d[1]+cp[2]*d[2]);float b2=cp[0]*cp[0]+cp[1]*cp[1]+cp[2]*cp[2]-cd*cd;float t_=rnd(&s)*.10f;float glow=0;
      for(int i=0;i<230&&Tr>.02f&&t_<34;i++){float p[3]={cp[0]+d[0]*t_,cp[1]+d[1]*t_,cp[2]+d[2]*t_};float rr=sqrtf(p[0]*p[0]+p[1]*p[1]);float R_=sqrtf(rr*rr+p[2]*p[2]);float hh=.035f*powf(MAX(rr,.2f),1.22f)+.012f;float st=cl((fabsf(p[2])-hh*3)*.45f,.035f+.004f*t_,.32f);if(rr>9.5f)st=.30f;float r=dens(p,1);if(r>1e-4f){float od=0;for(int k=1;k<=5;k++){float f=1-k*.17f;float z[3]={p[0]*f,p[1]*f,p[2]*f};od+=dens(z,0)*.17f*R_;}float E=expf(-od*1.5f)*(3.6f/(R_*R_+.25f))*br;float warm=cl(1.35f-R_*.10f,0,1);float Lr=E*1.0f+.010f,Lg=E*(.50f+.16f*warm)+.007f,Lb=E*(.26f+.10f*warm)+.010f;float dt=expf(-r*st*2.6f);float w=Tr*(1-dt);C[0]+=w*Lr;C[1]+=w*Lg;C[2]+=w*Lb;Tr*=dt;}
        if(cd>t_-st&&cd<=t_){float q=.010f/(b2+.0012f)+.05f/(b2+.12f);float c0=b2<.012f?30:0;glow=(q+c0)*br*Tr;}t_+=st;}
      C[0]+=Tr*bg[0]+glow;C[1]+=Tr*bg[1]+glow*.80f;C[2]+=Tr*bg[2]+glow*.55f;}
    for(int n=0;n<3;n++)out[(y*W+x)*3+n]=C[n];}
}
