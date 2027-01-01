# 共通の部品: 砂粒・ばらまき・砂丘・空
import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
import numpy as np
nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
def rotm(rg,n,flat=0):   # ランダムな回転 (n,3,3)
    q=rg.normal(size=(n,4));
    if flat:q[:,1:3]*=(1-flat)
    q/=np.linalg.norm(q,axis=1,keepdims=True);w,x,y,z=q.T
    return np.stack([1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w),2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w),2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)],1).reshape(-1,3,3)
def scatter(objs,P,S,rg,flat=0,wt=None,R=None):
    """点 P(n,3) に objs を大きさ S でばらまく（面インスタンス。何万個でも軽い）"""
    n=len(P);k=rg.choice(len(objs),n,p=None if wt is None else np.array(wt)/sum(wt));R=rotm(rg,n,flat) if R is None else R
    Q=np.array([[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]])
    for i,o in enumerate(objs):
        m=np.where(k==i)[0]
        if not len(m):continue
        V=(np.einsum('nij,qj->nqi',R[m],Q)*S[m][:,None,None]+P[m][:,None]).reshape(-1,3);me=D.meshes.new('pt');me.from_pydata(V.tolist(),[],np.arange(len(V)).reshape(-1,4).tolist());pa=D.objects.new('pt',me);C.scene.collection.objects.link(pa)
        c=D.objects.new(o.name+'_s',o.data);C.scene.collection.objects.link(c);c.parent=pa;pa.instance_type='FACES';pa.use_instance_faces_scale=True;pa.instance_faces_scale=1;pa.show_instancer_for_render=False;pa.show_instancer_for_viewport=False
def gmat(name,cols,trans=0,rough=.35,bump=.25,ior=1.5,speck=None,sss=0,mk=.5):   # 粒の材質: cols=(位置,色)… を粒ごとの乱数で
    m,t,o=nt(name);p=prin(t,Roughness=rough,IOR=ior);p.inputs['Transmission Weight'].default_value=trans;oi=N(t,'ObjectInfo');r=ramp(t,*cols);t.links.new(oi.outputs['Random'],r.inputs[0]);g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=3.2,Detail=6,Roughness=.65);t.links.new(g.outputs['Object'],n.inputs['Vector'])
    r2=ramp(t,(.3,(.62,.60,.57)),(.62,(1.12,1.1,1.08)));t.links.new(n.outputs[0],r2.inputs[0]);mx=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=1;t.links.new(r.outputs[0],mx.inputs[6]);t.links.new(r2.outputs[0],mx.inputs[7]);t.links.new(mx.outputs[2],p.inputs['Base Color'])
    n2=N(t,'TexNoise',Scale=9,Detail=7,Roughness=.7);t.links.new(g.outputs['Object'],n2.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.12;t.links.new(n2.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
    r3=ramp(t,(.3,(rough*.5,)*3),(.7,(min(1,rough*1.5),)*3));t.links.new(n.outputs[0],r3.inputs[0]);t.links.new(r3.outputs[0],p.inputs['Roughness'])
    if sss:p.inputs['Subsurface Weight'].default_value=sss;p.inputs['Subsurface Radius'].default_value=(.3,.25,.2)
    if trans:   # 透きとおった粒: 中で光が散って明るく見える
        tl=N(t,'BsdfTranslucent');df=N(t,'BsdfDiffuse');a1=N(t,'MixShader');a1.inputs[0].default_value=.45;a2=N(t,'MixShader');a2.inputs[0].default_value=mk
        for q in(tl,df):t.links.new(mx.outputs[2],q.inputs['Color']);t.links.new(b.outputs[0],q.inputs['Normal'])
        t.links.new(tl.outputs[0],a1.inputs[1]);t.links.new(df.outputs[0],a1.inputs[2]);t.links.new(p.outputs[0],a2.inputs[1]);t.links.new(a1.outputs[0],a2.inputs[2]);lp_=N(t,'LightPath');c=_m(t,'GREATER_THAN',lp_.outputs['Transmission Depth'],3.5);a3=N(t,'MixShader');t.links.new(c,a3.inputs[0]);t.links.new(a2.outputs[0],a3.inputs[1]);t.links.new(a1.outputs[0],a3.inputs[2]);t.links.new(a3.outputs[0],o.inputs[0]);return m
    t.links.new(p.outputs[0],o.inputs[0]);return m
def grain(seed,mat,round_=.5,sub=4,el=(1.15,.95,.85)):   # 角のとれた粒。round_ 0=角ばる 1=まるい
    rg=random.Random(seed);PL=[(Vector((rg.gauss(0,1),rg.gauss(0,1),rg.gauss(0,1))).normalized(),rg.uniform(.74,1.0)) for _ in range(13)];sd=seed*3.7
    def f(v):
        d=v.normalized();k=8+22*(1-round_);s=sum(math.exp(k*(max(.02,d.dot(a))/h-1)) for a,h in PL if d.dot(a)>.02);r=1/(1+math.log(max(1e-6,s+math.exp(-k*.12)))/k);r=min(1.12,r);r*=1+.05*nf(d.x*2+sd,d.y*2,d.z*2,3)+.014*nf(d.x*8+sd,d.y*8,d.z*8,3);return Vector((d.x*r*el[0],d.y*r*el[1],d.z*r*el[2]))*.5
    o=ico('g%d'%seed,1,sub,mat,f);o.hide_render=True;return o
def packed(rg,x0,x1,y0,y1,d,h,layers=3,jz=.25):   # 粒をつめて置く点: d=間隔, h(x,y)=面の高さ（配列可）
    A=[]
    for l in range(layers):
        nx,ny=int((x1-x0)/d),int((y1-y0)/(d*.87));i,j=np.meshgrid(np.arange(nx),np.arange(ny));x=x0+(i+.5*(j%2)+rg.uniform(-.38,.38,i.shape)+.33*l)*d;y=y0+(j+rg.uniform(-.38,.38,i.shape)+.33*l)*d*.87;x,y=x.ravel(),y.ravel();A.append(np.stack([x,y,h(x,y)-l*d*.62+rg.uniform(-jz,jz,len(x))*d],1))
    return np.concatenate(A)
def dark(col=(.006,.006,.007)):
    w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=w.nodes.new('ShaderNodeBackground');b.inputs[0].default_value=(*col,1);w.links.new(b.outputs[0],o.inputs[0])
# ---- 砂丘 ----
T34=math.tan(math.radians(33))
def vnoise(X,Y,f,seed,o=4):   # numpy の なめらかなノイズ（-1..1）
    import cv2;sh=np.shape(X);X=np.atleast_2d(X);Y=np.broadcast_to(np.atleast_2d(Y),X.shape)
    if X.shape[0]==1 and X.shape[1]>1024:n_=X.shape[1];q=-n_%1024;return vnoise(np.pad(X[0],(0,q)).reshape(-1,1024),np.pad(Y[0],(0,q)).reshape(-1,1024),f,seed,o).ravel()[:n_].reshape(sh)
    r=np.random.default_rng(seed);z=np.zeros(X.shape,np.float32);a=1;A=0
    for k in range(o):
        g=r.normal(size=(64,64)).astype(np.float32);g=np.tile(g,(3,3))[:72,:72];u=((X*f)%64).astype(np.float32);v=((Y*f)%64).astype(np.float32)
        z+=a*cv2.remap(g,u+2,v+2,cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP)/1.6;A+=a;f*=2.03;a*=.5
    return (z/A**.8).reshape(sh)
def dunes(L):
    """L=[(峰の中心 x0,y0, 峰の向き度, 長さ, 高さ, 風上の長さ倍, うねり, 種)…] → h(X,Y)。風下は34度の斜面、峰はくっきり"""
    def h(X,Y):
        X=np.asarray(X,np.float32);Y=np.asarray(Y,np.float32);sh=X.shape;X=np.atleast_2d(X);Y=np.atleast_2d(Y);Z=np.full(X.shape,-9.,np.float32)
        for x0,y0,a,ln,H,st,wv,sd in L:
            c,s=math.cos(math.radians(a)),math.sin(math.radians(a));u=(X-x0)*c+(Y-y0)*s;v=-(X-x0)*s+(Y-y0)*c   # u=峰に沿う v=横（+が風下）
            U=u/ln;r=random.Random(sd);ph=[r.uniform(0,6.28) for _ in range(5)];cr=wv*(math.sin(0)+np.sin(U*3.1+ph[0])+.45*np.sin(U*7.3+ph[1])+.16*np.sin(U*17+ph[2]))+.25*ln*U*U*(1 if sd%2 else -1)*.8
            hh=H*np.exp(-np.abs(U)**2.4*1.1)*(1+.13*np.sin(U*5.2+ph[3])+.05*np.sin(U*13+ph[4]));d=v-cr;w=H*st;q=np.clip(-d/w,0,2);up=hh*(1-.16*q-.84*q**1.7)*1.;up=np.where(q>1,up-0*q,up);lee=hh-np.maximum(d,0)*T34
            Z=np.maximum(Z,np.where(d<0,up,lee))
        return Z.reshape(sh)
    return h
def field(h,x0,x1,y0,y1,nx,ny,mat,yp=1.,base=None,smooth=0,k=0):   # 高さの面。yp>1 で手前ほど細かい
    import cv2
    x=np.linspace(x0,x1,nx+1,dtype=np.float32);y=(y0+(y1-y0)*np.linspace(0,1,ny+1)**yp).astype(np.float32);
    if k:x=((x0+x1)/2+(x1-x0)/2*np.sinh(k*np.linspace(-1,1,nx+1))/math.sinh(k)).astype(np.float32);y=(y0+(y1-y0)*np.sinh(k*np.linspace(0,1,ny+1))/math.sinh(k)).astype(np.float32)   # まん中・手前ほど細かい1枚の面（継ぎ目なし）
    X,Y=np.meshgrid(x,y);Z=h(X,Y)
    if smooth:Z=cv2.GaussianBlur(Z,(0,0),smooth)
    me=D.meshes.new('fld');n=(nx+1)*(ny+1);co=np.stack([X,Y,Z],2).reshape(-1,3);i,j=np.meshgrid(np.arange(nx),np.arange(ny));a=(j*(nx+1)+i).ravel();F=np.stack([a,a+1,a+nx+2,a+nx+1],1).astype(np.int32)
    me.vertices.add(n);me.vertices.foreach_set('co',co.ravel());me.loops.add(len(F)*4);me.loops.foreach_set('vertex_index',F.ravel());me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,len(F)*4,4,dtype=np.int32));me.polygons.foreach_set('loop_total',np.full(len(F),4,np.int32));me.update();me.validate();me.shade_smooth()
    o=D.objects.new('fld',me);C.scene.collection.objects.link(o);me.materials.append(mat);return o
def sandmat(col=(.62,.38,.19),col2=(.50,.28,.13),rip=.16,ramt=.35,rdir=0,tex='sand_03',ts=2.5,gloss_=.0,fine=.35,slip=True,big=0,wet=None):
    """砂の面: 風紋（rip=間隔m、急な斜面では消える）・粒のざらつき・色むら"""
    m,t,o=nt('sand');p=prin(t,Roughness=.85);p.inputs['Specular IOR Level'].default_value=.25;g=N(t,'NewGeometry')
    a=N(t,'TexNoise',Scale=.07,Detail=8,Roughness=.6);t.links.new(g.outputs['Position'],a.inputs['Vector']);r=ramp(t,(.35,col2),(.65,col));t.links.new(a.outputs[0],r.inputs[0])
    i=N(t,'TexImage');i.image=D.images.load(f'{AS}{tex}/diff.jpg',check_existing=True);mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(1/ts,)*3;t.links.new(g.outputs['Position'],mp.inputs[0]);t.links.new(mp.outputs[0],i.inputs[0]);bw=N(t,'RGBToBW');t.links.new(i.outputs[0],bw.inputs[0]);cr=ramp(t,(.02,(.6,.6,.6)),(.30,(1.25,1.25,1.25)));t.links.new(bw.outputs[0],cr.inputs[0]);mx=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=.55;t.links.new(r.outputs[0],mx.inputs[6]);t.links.new(cr.outputs[0],mx.inputs[7]);C_=mx.outputs[2]
    # 風紋
    wr=N(t,'TexNoise',Scale=.9/max(rip,.05)*.10,Detail=4,Roughness=.5);t.links.new(g.outputs['Position'],wr.inputs['Vector']);w2=N(t,'TexNoise',Scale=.45/max(rip,.05),Detail=2);t.links.new(g.outputs['Position'],w2.inputs['Vector']);sx=N(t,'SeparateXYZ');t.links.new(g.outputs['Position'],sx.inputs[0])
    M=lambda op,a,b,c=None:_m(t,op,a,b,c)
    u=M('ADD',M('MULTIPLY',sx.outputs[0],math.cos(rdir)),M('MULTIPLY',sx.outputs[1],math.sin(rdir)));u=M('ADD',u,M('MULTIPLY',wr.outputs[0],rip*7));u=M('ADD',u,M('MULTIPLY',w2.outputs[0],rip*.42));ph=M('FRACT',M('DIVIDE',u,rip),0)
    tr=ramp(t,(0,(0,0,0)),(.62,(1,1,1)),(1,(0,0,0)));tr.color_ramp.interpolation='EASE';t.links.new(ph,tr.inputs[0]);nx=N(t,'SeparateXYZ');t.links.new(g.outputs['True Normal'],nx.inputs[0]);sl=N(t,'MapRange');sl.inputs[1].default_value=.86;sl.inputs[2].default_value=.93;t.links.new(nx.outputs[2],sl.inputs[0])
    am=N(t,'TexNoise',Scale=.35,Detail=3);t.links.new(g.outputs['Position'],am.inputs['Vector']);ar=ramp(t,(.35,(.15,)*3),(.6,(1,)*3));t.links.new(am.outputs[0],ar.inputs[0]);hgt=M('MULTIPLY',tr.outputs[0],ar.outputs[0]);hgt=M('MULTIPLY',hgt,sl.outputs[0]) if slip else hgt
    b1=N(t,'Bump');b1.inputs['Strength'].default_value=ramt;b1.inputs['Distance'].default_value=rip*.16;t.links.new(hgt,b1.inputs['Height'])
    fn=N(t,'TexNoise',Scale=420,Detail=3,Roughness=.8);t.links.new(g.outputs['Position'],fn.inputs['Vector']);b2=N(t,'Bump');b2.inputs['Strength'].default_value=fine;b2.inputs['Distance'].default_value=.002;t.links.new(fn.outputs[0],b2.inputs['Height']);t.links.new(b1.outputs[0],b2.inputs['Normal']);t.links.new(b2.outputs[0],p.inputs['Normal'])
    dk=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');q=ramp(t,(0,(.90,.88,.86)),(.6,(1.04,1.04,1.04)));t.links.new(hgt,q.inputs[0]);dk.inputs[0].default_value=.6;t.links.new(C_,dk.inputs[6]);t.links.new(q.outputs[0],dk.inputs[7]);C_=dk.outputs[2]
    if wet:   # wet=(z0,z1): z0 より下はぬれて黒くつやつや、z1 より上は乾く
        mr=N(t,'MapRange');mr.inputs[1].default_value=wet[1];mr.inputs[2].default_value=wet[0];wn=N(t,'TexNoise',Scale=1.3,Detail=5);t.links.new(g.outputs['Position'],wn.inputs['Vector']);z=M('ADD',sx.outputs[2],M('MULTIPLY',M('SUBTRACT',wn.outputs[0],.5),(wet[1]-wet[0])*.9));t.links.new(z,mr.inputs[0]);k=N(t,'Mix',data_type='RGBA');t.links.new(mr.outputs[0],k.inputs[0]);t.links.new(C_,k.inputs[6]);z2=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');z2.inputs[0].default_value=1;t.links.new(C_,z2.inputs[6]);z2.inputs[7].default_value=(.50,.46,.42,1);t.links.new(z2.outputs[2],k.inputs[7]);C_=k.outputs[2];rr=ramp(t,(0,(.85,)*3),(.7,(.22,)*3),(1,(.10,)*3));t.links.new(mr.outputs[0],rr.inputs[0]);t.links.new(rr.outputs[0],p.inputs['Roughness'])
    t.links.new(C_,p.inputs['Base Color']);t.links.new(p.outputs[0],o.inputs[0]);return m
def _m(t,op,a,b,c=None):
    n=t.nodes.new('ShaderNodeMath');n.operation=op
    for i,x in enumerate((a,b,c)):
        if x is None:continue
        if isinstance(x,(int,float)):n.inputs[i].default_value=x
        else:t.links.new(x,n.inputs[i])
    return n.outputs[0]
_hd0=hdri
def hdri(n,res='2k',st=1,rot=0,sun=None,clip=25.):   # sun=光の向き(x,y,..): 空の太陽をその方角に合わせ、円盤の強さは消す（影は light('SUN') が作る）
    if sun is None:return _hd0(n,res,st,rot)
    import cv2,bpy
    f=f'{AS}hdri/{n}_{res}.hdr';g=f'{AS}hdri/{n}_ns_{res}.hdr';I=cv2.imread(f,-1);y,x=np.unravel_index(cv2.GaussianBlur(I.mean(2),(0,0),3).argmax(),I.shape[:2])
    if not os.path.exists(g):cv2.imwrite(g,np.minimum(I,clip))
    az=-((x/I.shape[1])-.5)*360;return _hd0(n+'_ns',res,st,az-math.degrees(math.atan2(sun[1],sun[0])))
