# 岩: crystal=水晶 d3 / peak=くずれる岩 d2 / cliff=砂岩の壁 i1,i2,i3 / ful=雷の管 j3,j4
from common import *;from common import _m
which=sys.argv[1];s=reset();random.seed(4);rg=np.random.default_rng(4)
if which=='crystal':   # 単位 1=10cm
    s.cycles.max_bounces=18;s.cycles.transmission_bounces=18;s.cycles.transparent_max_bounces=18;hdri('studio_small_09','2k',.5,rot=70)
    G,t,o=nt('qz');g=N(t,'BsdfGlass',IOR=1.544,Roughness=.0);g.inputs[0].default_value=(.985,.99,1,1);c=N(t,'TexCoord');n=N(t,'TexNoise',Scale=5,Detail=7,Roughness=.7);t.links.new(c.outputs['Object'],n.inputs['Vector']);w=N(t,'TexWave',Scale=9,Distortion=1.2,Detail=3);w.bands_direction='Z';t.links.new(c.outputs['Object'],w.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.045;b.inputs['Distance'].default_value=.02;t.links.new(w.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],g.inputs['Normal'])
    sx=N(t,'SeparateXYZ');t.links.new(c.outputs['Object'],sx.inputs[0]);df=N(t,'BsdfTranslucent');df.inputs[0].default_value=(.95,.94,.92,1);d2=N(t,'BsdfDiffuse');d2.inputs[0].default_value=(.92,.90,.87,1);a1=N(t,'MixShader');t.links.new(df.outputs[0],a1.inputs[1]);t.links.new(d2.outputs[0],a1.inputs[2])
    f=_m(t,'ADD',_m(t,'SUBTRACT',.62,_m(t,'MULTIPLY',sx.outputs[2],1.15)),_m(t,'MULTIPLY',_m(t,'SUBTRACT',n.outputs[0],.52),2.6));cl=N(t,'Clamp');t.links.new(f,cl.inputs[0]);f=_m(t,'MULTIPLY',cl.outputs[0],.85);mx=N(t,'MixShader');t.links.new(f,mx.inputs[0]);t.links.new(g.outputs[0],mx.inputs[1]);t.links.new(a1.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],o.inputs[0])
    def xtal(loc,d,L,r,seed):
        q=random.Random(seed);V=[];A=[k*math.pi/3+q.uniform(-.06,.06) for k in range(6)];rr=[r*q.uniform(.86,1.1) for _ in A];ap=(q.uniform(-.25,.25)*r,q.uniform(-.25,.25)*r,L+r*1.25)
        for z,k in((-.3,1.05),(0,1.03),(L,.97)):V+=[(k*b*math.cos(a),k*b*math.sin(a),z+(q.uniform(-.28,.28)*r if z==L else 0)) for a,b in zip(A,rr)]
        V.append(ap);F=[(i+j*6,(i+1)%6+j*6,(i+1)%6+j*6+6,i+j*6+6) for j in range(2) for i in range(6)]+[(12+i,12+(i+1)%6,18) for i in range(6)]+[tuple(range(5,-1,-1))]
        o_=mesh('x',V,F,G,False);z=o_.modifiers.new('b','BEVEL');z.width=.006;z.segments=2;o_.matrix_world=Matrix.Translation(loc)@Vector(d).normalized().to_track_quat('Z','Y').to_matrix().to_4x4();return o_
    f0=lambda x,y:.10*nf(x*1.1,y*1.1,2)-.10*(x*x+y*y)*.35
    M=pbr('dark_rock',sc=1.6,box=True,nor=1.5);ico('mat',1,7,M,lambda v:Vector((v.x*1.9,v.y*1.5,v.z*.62))*(1+.16*nf(v.x*1.6,v.y*1.6,v.z*1.6,6)),(0,0,-.55))
    xtal((.02,.05,-.02),(.06,-.03,1),1.30,.27,1);xtal((-.36,.10,-.05),(-.36,.05,1),.98,.20,2);xtal((.42,.05,-.05),(.42,-.06,1),.86,.19,3);xtal((.20,-.30,-.08),(.22,-.50,1),.62,.15,4);xtal((-.22,-.30,-.06),(-.30,-.46,1),.58,.14,5)
    for i in range(70):
        a=random.random()*6.283;e=.35+random.random()**.7*.95;x,y=e*math.cos(a)*1.15,e*math.sin(a)*.85;xtal((x,y,-.06-.16*e*e),(x*.7+random.gauss(0,.2),y*.7+random.gauss(0,.2),.9),random.uniform(.06,.42)*(1.3-e*.6),random.uniform(.035,.10),i+10)
    bk,t,o=nt('bk');p=prin(t,Roughness=.5);p.inputs['Base Color'].default_value=(.012,.013,.016,1);t.links.new(p.outputs[0],o.inputs[0]);grid('f',30,30,1,1,bk,None,(0,0,-1.1))
    light('AREA',(-2.6,2.2,3.0),(0,0,.5),240,1.0,(1,.95,.88));light('AREA',(3.0,1.0,1.6),(0,0,.5),90,.9,(.70,.84,1));light('AREA',(.5,-3,3),(0,0,.4),30,1.6)
    shoot('d',dict(d3=dict(cam=move(dict(loc=(-1.4,-4.9,1.9),to=(.02,0,.58),lens=52,fstop=.9,focus=5.1),dict(loc=(.5,-4.6,1.7),to=(.02,0,.60),lens=52,fstop=.9,focus=4.7)),keys=4)),spp=70)
if which=='peak':
    sv=Vector((-.8,-.25,.55));hdri('kloofendal_48d_partly_cloudy_puresky','4k',.8,sun=sv);light('SUN',sv*100,(0,0,0),4.2,.5,(1,.93,.82))
    f=lambda x,y:.28*(y-3)*.9+.5*nf(x*.16,y*.16,1)+.10*nf(x*.9,y*.9,3)
    M=pbr('rocks_ground_05' if os.path.exists(AS+'rocks_ground_05') else 'worn_rock_natural_01',sc=2.2,disp=.05,tint=(.9,.9,.92));grid('g',40,40,420,420,M,f,(0,16,0))
    K=[o for o in imp('namaqualand_boulder_02')+imp('namaqualand_boulder_05')];S_=imp('namaqualand_stones_01')+imp('sand_rocks_small_01')+imp('stone_01');CL=imp('namaqualand_cliff_02')+imp('rock_face_01')+imp('rock_face_02');md=lambda o:max(o.dimensions)
    for q in K+S_:   # 中心を底に合わせる（浮かないように）
        c=sum((Vector(b) for b in q.bound_box),Vector())/8;lo=min(b[2] for b in q.bound_box);q.data.transform(Matrix.Translation((-c.x,-c.y,-lo)))
    for i,(x,y,q,r) in enumerate(((-5,13,9,.3),(4,15,11,2.4),(-1,19,13,4.),(9,18,12,1.2),(-11,18,12,5.))):o_=CL[i%len(CL)];put(o_,(x,y,f(x,y)-.5),r,q/md(o_),center=True)
    for i in range(160):x,y=random.uniform(-9,9),random.uniform(.5,14)**1;q=random.lognormvariate(-1.2,.6);o_=random.choice(K);put(o_,(x,y,f(x,y)-.12*q),random.random()*6,q/md(o_),(random.gauss(0,.2),random.gauss(0,.2)),center=True)
    for i in range(1500):x,y=random.uniform(-6,6),random.uniform(-.5,9);o_=random.choice(S_);q=random.lognormvariate(-2.9,.5);put(o_,(x,y,f(x,y)-.1*q),random.random()*6,q/max(.02,md(o_)),(random.gauss(0,.15),random.gauss(0,.15)),center=True)
    shoot('d',dict(d2=dict(cam=move(dict(loc=(-1.6,-1.2,f(-1.6,-1.2)+.75),to=(.6,11,f(.6,11)+1.0),lens=28,fstop=8,focus=4),dict(loc=(.2,-.3,f(.2,-.3)+.85),to=(.8,12,f(.8,12)+1.2),lens=28,fstop=8,focus=4)),keys=4)),spp=36)
if which=='cliff':
    import cv2
    # ななめのしま（砂丘の層）: 高さ H m の壁の 色と凹凸 を画像で作る
    def strata(W_,H_,px,seed,T_=(4,9),amp=1.):   # px=1画素のm
        r=np.random.default_rng(seed);y,x=np.mgrid[0:H_,0:W_].astype(np.float32);X=x*px;Z=(H_-1-y)*px;Z1=Z+1.0*vnoise(X,Z,.03,seed+1,3)*amp;b=[-20.]
        while b[-1]<H_*px+30:b.append(b[-1]+r.uniform(*T_))
        C=np.zeros((H_,W_),np.float32);hh=np.zeros_like(C);se=np.zeros_like(C)
        for k in range(len(b)-1):
            lo=b[k]+.9*np.sin(X*.02*r.uniform(.6,1.5)+k*2.1)*amp;hi=b[k+1]+.9*np.sin(X*.02*r.uniform(.6,1.5)+k*2.1+2.1)*amp;m=(Z1>=lo)&(Z1<hi+2);u=np.clip((Z1-lo)/(b[k+1]-b[k]),0,1.2);an=r.uniform(.28,.52)*(1 if r.random()<.72 else -1);off=r.uniform(0,90);s_=(Z1-lo)-an*(X+off)*(.35+.65*np.sqrt(np.clip(u,0,1)))   # 下で寝る、ゆるいカーブ
            l=vnoise(s_*1.0,X*.012+k*7,1.3,seed+k,3)+.6*vnoise(s_,X*.01,5.,seed+40+k,2);C[m]=l[m];se[m]=r.uniform(-.5,.5);hh[m]=(np.sin(s_*2*math.pi/.55)*.5+.5)[m]*.5+l[m]*.5
            e=np.exp(-((Z1-lo)/.10)**2);hh-=e*1.6;C-=e*.5
        return C,hh,se
    far=(6144,3072,.11);C_,h_,se=strata(*far,seed=5,T_=(9,26),amp=3.)
    lay=vnoise(np.zeros_like(C_),(np.arange(3072)[::-1,None]*.11*np.ones((1,6144))).astype(np.float32),.022,8,4)
    def col(C,se,lay,des,var):
        a=np.array((.46,.185,.080));b_=np.array((.68,.40,.22));d=np.array((.33,.115,.050));k=np.clip(.5+.42*C+.35*se,0,1)[...,None];I=a*(1-k)+b_*k;q=np.clip(.25+.6*lay,0,1)[...,None]*.5;I=I*(1-q)+d*q;I=I*(1-des[...,None]*.72)+np.array((.10,.055,.04))*des[...,None]*.6;return np.clip(I*(1+.12*var[...,None]),0,1)
    X,Y=np.meshgrid(np.arange(6144)*.11,np.arange(3072)*.11);X=X.astype(np.float32);Y=Y.astype(np.float32);des=np.clip(vnoise(X,Y*.05,.11,21,4)*1.5-.55,0,1)*np.clip(vnoise(X,Y,.02,22,3)+.6,0,1)   # 黒いすじ（砂漠の漆）
    I=col(C_,se,lay,des,vnoise(X,Y,.4,23,4));I=(np.clip(I,0,1)**(1/2.2)*255).astype(np.uint8);P0=PROJ+'t/';cv2.imwrite(P0+'cliff_c.png',I[...,::-1]);cv2.imwrite(P0+'cliff_h.png',(np.clip(.55+.16*h_,0,1)*65535).astype(np.uint16))
    def smat(px,hgt,dist,nm,fine=1.):
        m,t,o=nt(nm);p=prin(t,Roughness=.92);p.inputs['Specular IOR Level'].default_value=.2;u=N(t,'UVMap');i=N(t,'TexImage');i.image=D.images.load(P0+nm+'_c.png');i.extension='EXTEND';j=N(t,'TexImage');j.image=D.images.load(P0+nm+'_h.png');j.image.colorspace_settings.name='Non-Color';j.extension='EXTEND'
        for q in(i,j):t.links.new(u.outputs[0],q.inputs[0])
        t.links.new(i.outputs[0],p.inputs['Base Color']);b=N(t,'Bump');b.inputs['Strength'].default_value=hgt;b.inputs['Distance'].default_value=dist;t.links.new(j.outputs[0],b.inputs['Height']);g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=fine,Detail=9,Roughness=.7);t.links.new(g.outputs['Position'],n.inputs['Vector']);b2=N(t,'Bump');b2.inputs['Strength'].default_value=.5;b2.inputs['Distance'].default_value=.25/fine;t.links.new(n.outputs[0],b2.inputs['Height']);t.links.new(b.outputs[0],b2.inputs['Normal']);t.links.new(b2.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);return m
    sv=Vector((-.75,-.62,.55));hdri('kloofendal_43d_clear_puresky','4k',.8,sun=sv);light('SUN',sv*1000,(0,0,0),4.8,.5,(1,.88,.72))
    def wall(W_,Hw,nx,nz,prof,mat,uvw,loc):   # 壁の面。prof(x,z)=手前への出っぱり
        x=np.linspace(-W_/2,W_/2,nx+1,dtype=np.float32);z=np.linspace(0,Hw,nz+1,dtype=np.float32);X,Z=np.meshgrid(x,z);Y=-prof(X,Z);o=field(lambda a,b:np.zeros_like(a),-1,1,0,1,nx,nz,mat);co=np.stack([X+loc[0],Y+loc[1],Z+loc[2]],2).astype(np.float32);o.data.vertices.foreach_set('co',co.ravel());uv=o.data.uv_layers.new();vi=np.empty(len(o.data.loops),np.int32);o.data.loops.foreach_get('vertex_index',vi);U=np.stack([(X+W_/2)/uvw[0],Z/uvw[1]],2).reshape(-1,2)[vi];uv.data.foreach_set('uv',U.astype(np.float32).ravel());o.data.update();return o
    bl=cv2.GaussianBlur(h_,(0,0),3)
    def pf(X,Z):
        b=70*vnoise(X,0*X+1,.0042,31,3)+24*vnoise(X,Z*.12,.017,32,4)+6*vnoise(X,Z*.5,.06,33,4);ta=-Z*.16-np.clip(Z-300,0,99)**1.3*.5;st=cv2.remap(bl,((X+337)/.11).astype(np.float32),(3071-Z/.11).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);cr=-22*np.clip(vnoise(X,Z*.04,.022,35,3)*1.5-.75,0,1);return b+ta+st*1.3+cr+(4*np.floor(vnoise(X,0*X,.009,36,2)*3))*0
    wall(674,337,1700,850,pf,smat(.11,.8,1.4,'cliff',.35),(674,337),(0,420,0))
    gr=sandmat((.55,.30,.17),(.42,.22,.12),rip=3,ramt=0,ts=18,slip=False,fine=.3);field(lambda X,Y:8*vnoise(X,Y,.012,41,4)+np.clip((Y-210)*.34,0,99)+2*vnoise(X,Y,.06,42,4),-500,500,-20,430,600,400,gr,1.3)
    sh=imp('shrub_04') if os.path.exists(AS+'shrub_04') else []
    bu=ico('bush',1,5,None,lambda v:v*(1+.45*nf(v.x*2.2,v.y*2.2,v.z*2.2,6)));m_,t,o=nt('bu');p=prin(t,Roughness=.9);p.inputs['Base Color'].default_value=(.045,.065,.022,1);t.links.new(p.outputs[0],o.inputs[0]);bu.data.materials.append(m_);bu.hide_render=True
    n=1500;x,y=rg.uniform(-330,330,n),rg.uniform(70,330,n);zz=8*vnoise(x,y,.012,41,4)+np.clip((y-210)*.34,0,99)+2*vnoise(x,y,.06,42,4);scatter([bu],np.c_[x,y,zz+.6],rg.lognormal(.15,.5,n),rg,flat=.8)
    # 近い壁（手前のもう一つの場所 x=3000）: ななめの層がうねる岩肌
    W2,H2,px2=4096,2304,.0034;C2,h2,s2=strata(W2,H2,px2*6,seed=9,T_=(9,17),amp=1.4);X,Y=np.meshgrid(np.arange(W2)*px2,np.arange(H2)*px2);X=X.astype(np.float32);Y=Y.astype(np.float32);I=col(C2*1.15,s2*.8,.2+0*C2,0*C2,vnoise(X,Y,6,24,4));cv2.imwrite(P0+'near_c.png',(np.clip(I,0,1)**(1/2.2)*255).astype(np.uint8)[...,::-1]);cv2.imwrite(P0+'near_h.png',(np.clip(.55+.16*h2,0,1)*65535).astype(np.uint16));b2=cv2.GaussianBlur(h2,(0,0),4)
    def pn(X,Z):st=cv2.remap(b2,((X+6.96)/px2).astype(np.float32),(H2-1-Z/px2).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return 1.5*vnoise(X,Z*.5,.16,51,3)+.35*vnoise(X,Z*1.5,.55,52,3)-.10*(Z-2)**1+.055*st
    wall(13.92,7.83,1500,850,pn,smat(px2,.9,.045,'near',28),(13.92,7.83),(3000,6,0));field(lambda X,Y:.12*vnoise(X,Y,.4,61,4)+.30*np.clip(Y-3.6,0,9),2985,3015,-3,9,300,200,sandmat((.66,.36,.20),(.52,.27,.14),rip=.10,ramt=.3))
    shoot('i',dict(i1=dict(cam=move(dict(loc=(-70,0,22),to=(10,420,165),lens=27),dict(loc=(10,10,30),to=(-6,420,172),lens=27)),vcam=move(dict(loc=(-40,0,22),to=(0,420,180),lens=27),dict(loc=(10,10,30),to=(0,420,185),lens=27)),keys=7),
     i2=dict(cam=move(dict(loc=(2995.8,-1.2,1.7),to=(2999.4,6,3.0),lens=30,fstop=8,focus=6),dict(loc=(2998.2,-.6,1.7),to=(3000.2,6,3.1),lens=30,fstop=8,focus=6)),keys=7),
     i3=dict(cam=move(dict(loc=(2997,2.4,2.0),to=(3001.0,5.6,2.7),lens=35,fstop=5.6,focus=3.6),dict(loc=(2998.6,2.3,2.2),to=(3002.2,5.6,2.8),lens=35,fstop=5.6,focus=3.5)),keys=4)),spp=36)
if which=='ful':   # 単位 1=10cm
    sv=Vector((-.7,.55,.42));hdri('brown_photostudio_02','1k',.35)
    gm,t,o=nt('fu');p=prin(t,Roughness=.55);g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=9,Detail=9,Roughness=.72);t.links.new(g.outputs['Object'],n.inputs['Vector']);r=ramp(t,(.30,(.14,.115,.09)),(.48,(.40,.33,.25)),(.66,(.66,.57,.45)));t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);v=N(t,'TexNoise',Scale=70,Detail=4,Roughness=.8);t.links.new(g.outputs['Object'],v.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.9;b.inputs['Distance'].default_value=.018;t.links.new(v.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);rr=ramp(t,(.40,(.15,)*3),(.55,(.85,)*3));t.links.new(n.outputs[0],rr.inputs[0]);t.links.new(rr.outputs[0],p.inputs['Roughness']);t.links.new(p.outputs[0],o.inputs[0])
    gi,t,o=nt('fi');p=prin(t,Roughness=.06);p.inputs['Base Color'].default_value=(.10,.095,.085,1);p.inputs['Coat Weight'].default_value=1;g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=14,Detail=3);t.links.new(g.outputs['Object'],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.5;b.inputs['Distance'].default_value=.02;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
    def tube(P,R,seed,wall=.30):   # P=通り道の点, R=太さ。しわの寄った管（先は開いて中はつるつるのガラス）
        P=np.array(P,float);n=len(P)*14;tt=np.linspace(0,len(P)-1,n);Q=np.stack([np.interp(tt,np.arange(len(P)),P[:,k]) for k in range(3)],1)
        for _ in range(40):Q[1:-1]=(Q[:-2]+Q[2:]+2*Q[1:-1])/4
        Q+=np.stack([[.10*R[0]*nf(i*.06,seed+k*3,1,4) for k in range(3)] for i in range(n)]);T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);rad=np.interp(tt,np.linspace(0,len(P)-1,len(R)),R);na=96
        for inner in(0,1):
            V=[];F=[]
            for i in range(n):
                a_=Vector(T[i]);u=a_.cross(Vector((0,0,1))).normalized();w=a_.cross(u)
                for j in range(na):
                    a=2*math.pi*j/na;c,s_=math.cos(a),math.sin(a);rr_=rad[i]*(1+.36*nf(c*1.1+seed,s_*1.1,i*.055,3)+.30*nf(c*2.6,s_*2.6+seed,i*.17,5))*(1 if not inner else 1-wall)
                    V.append(tuple(Vector(Q[i])+u*(rr_*c)+w*(rr_*s_)))
            for i in range(n-1):
                for j in range(na):k=(j+1)%na;q=(i*na+j,i*na+k,(i+1)*na+k,(i+1)*na+j);F.append(q if not inner else q[::-1])
            mesh('tu',V,F,gi if inner else gm)
            if not inner:E0=V[:na]
            else:mesh('rim',E0+V[:na],[(j,(j+1)%na,na+(j+1)%na,na+j) for j in range(na)],gm)
    hs=lambda X,Y:.22*vnoise(X,Y,.35,71,4)+.05*vnoise(X,Y,2.2,72,4)+.30*np.exp(-((Y-.5*np.sin(X*.5))/2.6)**2)*0-.20*np.exp(-((Y-.15*X)/1.1)**2)
    M=sandmat((.70,.50,.30),(.58,.40,.23),rip=.6,ramt=0,ts=6,slip=False,fine=.5);field(hs,-16,16,-7,16,1300,900,M,1.2)
    cg=gmat('fg',((0,(.90,.74,.52)),(.6,(.72,.52,.32)),(1,(.50,.36,.24))),rough=.5,sss=.1);GG=[grain(i+300,cg,.6,3) for i in range(6)];n=26000;x,y=rg.uniform(-4.5,4.5,n),rg.uniform(-4,4,n);scatter(GG,np.c_[x,y,hs(x.astype(np.float32),y.astype(np.float32))+.004],rg.lognormal(-3.5,.45,n),rg)
    tube([(-2.5,-.75,.34),(-1.5,-.35,.26),(-.5,-.02,.24),(.6,.10,.22),(1.6,.42,.18),(2.8,.50,.10),(4.,.9,-.05)],(.40,.34,.33,.27,.22,.15),3);tube([(.45,.12,.20),(1.0,-.28,.16),(1.7,-.5,.08),(2.5,-.95,.02),(3.1,-1.2,-.12)],(.20,.17,.13,.08),8);tube([(1.5,.45,.18),(1.9,.95,.12),(2.5,1.35,.05),(2.9,1.9,-.1)],(.15,.11,.07),12)
    light('SUN',sv*50,(0,0,0),3.6,.8,(1,.84,.64));light('AREA',(-5,-4,3),(-2,-.5,0),60,2,(.75,.87,1))
    shoot('j',dict(j3=dict(cam=move(dict(loc=(-4.6,-3.6,2.0),to=(-.9,-.05,.15),lens=46,fstop=.9,focus=4.5),dict(loc=(-3.6,-4.2,2.0),to=(-.5,-.02,.15),lens=46,fstop=.9,focus=4.9)),vcam=move(dict(loc=(-4.1,-4.2,4.3),to=(-.95,-.55,-.1),lens=38,fstop=.9,focus=6.3),dict(loc=(-3.3,-4.6,4.3),to=(-.7,-.5,-.1),lens=38,fstop=.9,focus=6.4)),keys=4),
     j4=dict(cam=move(dict(loc=(1.5,-5.6,4.4),to=(.3,0,0),lens=35,fstop=1.6,focus=6.8),dict(loc=(-1.0,-5.9,4.6),to=(.5,0,0),lens=35,fstop=1.6,focus=7.)),vcam=move(dict(loc=(1.5,-7.6,6.4),to=(.4,.1,0),lens=34,fstop=1.6,focus=9.5),dict(loc=(-.5,-7.8,6.6),to=(.5,.1,0),lens=34,fstop=1.6,focus=9.8)),keys=4)),spp=44)
