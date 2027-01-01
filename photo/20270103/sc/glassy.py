# ガラスまわり: hg=砂時計 g1,g2,g3 / cup=窓ぎわのコップとびん l2 / melt=とけたガラス l1
from common import *;from common import _m
which=sys.argv[1];s=reset();random.seed(3);rg=np.random.default_rng(3)
if which=='hg':   # 単位 1=10cm
    s.cycles.max_bounces=14;s.cycles.transmission_bounces=14;s.cycles.transparent_max_bounces=14
    hdri('lythwood_room','2k',.55,rot=200)
    tb=pbr('wood_table_001',sc=7,nor=.6);grid('t',40,40,1,1,tb,None,(0,0,0))
    wd,t,o=nt('wd');p=prin(t,Roughness=.28);p.inputs['Coat Weight'].default_value=.5;i=N(t,'TexImage');i.image=D.images.load(AS+'wood_table_001/diff.jpg',check_existing=True);i.projection='BOX';c=N(t,'TexCoord');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(.5,.5,.5);t.links.new(c.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],i.inputs[0]);hs=N(t,'HueSaturation');hs.inputs['Value'].default_value=.5;hs.inputs['Saturation'].default_value=1.15;t.links.new(i.outputs[0],hs.inputs['Color']);t.links.new(hs.outputs[0],p.inputs['Base Color']);t.links.new(p.outputs[0],o.inputs[0])
    br,t,o=nt('br');p=prin(t,Metallic=1,Roughness=.22);p.inputs['Base Color'].default_value=(.78,.55,.26,1);t.links.new(p.outputs[0],o.inputs[0])
    R=.78;Hh=1.55;z0=.20;zc=z0+Hh   # ふくらみの半径・片側の高さ・くびれの高さ
    def rad_(q):   # q=くびれからの割合 0..1
        q=abs(q);return .035+(R-.035)*(math.sin(min(1,q*1.28)*math.pi/2)**1.55 if q<.78 else (1-((q-.78)/.22)**2.6*.62))
    def prof(off):return [(max(.0,rad_(k/90)-off),zc+k/90*Hh) for k in range(-90,91)]
    G=glass('hg',1.45,(.985,.995,.99));a=prof(0);b=prof(.032);lathe('gl',a+[(a[-1][0]-.016,a[-1][1]+.012)]+b[::-1]+[(a[0][0]-.016,a[0][1]-.012)]+[a[0]],G,160)
    for z in(.0,zc+Hh):
        o_=lathe('cap',[(0,0),(1.02,0),(1.06,.03),(1.06,.13),(1.0,.17),(.9,.20),(0,.20)],wd,128);o_.location=(0,0,z if z==0 else z)
    for k in range(3):
        a_=k*2.094+1.5708+.16;o_=lathe('pil',[(0,0),(.07,0),(.07,.08),(.042,.14),(.055,.5),(.036,1.2),(.055,Hh*2*.5),(.036,Hh*2-1.2),(.055,Hh*2-.5),(.042,Hh*2-.14),(.07,Hh*2-.08),(.07,Hh*2),(0,Hh*2)],br,48);o_.location=(.93*math.cos(a_),.93*math.sin(a_),z0)
    SM,t,o=nt('hs');p=prin(t,Roughness=.9);p.inputs['Specular IOR Level'].default_value=.2;g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=75,Detail=3,Roughness=.9);t.links.new(g.outputs['Position'],n.inputs['Vector']);r=ramp(t,(.30,(.40,.20,.075)),(.5,(.76,.47,.22)),(.70,(.95,.74,.48)));t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);bu=N(t,'Bump');bu.inputs['Strength'].default_value=.8;bu.inputs['Distance'].default_value=.012;t.links.new(n.outputs[0],bu.inputs['Height']);t.links.new(bu.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
    ri=lambda z:max(.004,rad_((z-zc)/Hh)-.0335)
    def sandtop(zt,cone=.22):   # 上の砂: くびれから zt まで。表面はすりばち
        q=[(ri(zc-.02+k/60*(zt-zc+.02)),zc-.02+k/60*(zt-zc+.02)) for k in range(61)];r=q[-1][0];return [(0,zc-.02)]+q+[(r*(1-k/24),zt-cone*(k/24)**1.25) for k in range(1,25)]
    def sandbot(ze,top):   # 下の砂: 底から山
        q=[(ri(z0+.035+k/40*(ze-z0-.035)),z0+.035+k/40*(ze-z0-.035)) for k in range(41)];r=q[-1][0];return [(0,z0+.035)]+q+[(r*(1-k/30),ze+(top-ze)*(1-(1-k/30)**1.0)*(1 if k<29 else .99)) for k in range(1,31)]
    top=zc+.86;lathe('s1',sandtop(top),SM,128);ze=z0+.42;tp=ze+ri(ze)*.60;lathe('s2',sandbot(ze,tp),SM,128);st=lathe('st',[(0,tp-.02),(.030,tp),(.016,tp+.06),(.013,tp+.5),(.014,zc-.1),(.022,zc-.02),(.0,zc)],SM,24)
    light('AREA',(-4,3.4,4.5),(0,0,1.8),520,1.6,(1,.86,.66));light('AREA',(4.5,1.0,2.5),(0,0,1.6),120,2,(.7,.84,1));gloss(False);light('AREA',(0,-5,5),(0,0,1.5),60,2.5,(1,.95,.9))
    for q in D.objects:
        if q.type=='LIGHT':q.visible_transmission=False
    shoot('g',dict(
     g1=dict(cam=move(dict(loc=(-1.9,-8.9,2.5),to=(.0,0,1.74),lens=48,fstop=.5,focus=9.0),dict(loc=(0,-8.4,2.3),to=(0,0,1.74),lens=48,fstop=.5,focus=8.4)),vcam=move(dict(loc=(-1.2,-8.4,2.4),to=(0,0,1.75),lens=52,fstop=.5,focus=8.4),dict(loc=(0,-8.,2.3),to=(0,0,1.75),lens=52,fstop=.5,focus=8)),keys=4),
     g2=dict(cam=move(dict(loc=(.7,-3.2,2.9),to=(0,0,2.15),lens=58,fstop=.7,focus=3.2),dict(loc=(.2,-3.1,2.8),to=(0,0,2.1),lens=58,fstop=.7,focus=3.1)),keys=4),
     g3=dict(cam=move(dict(loc=(-.9,-3.3,1.5),to=(0,0,.98),lens=56,fstop=.7,focus=3.3),dict(loc=(-.5,-3.2,1.45),to=(0,0,.98),lens=56,fstop=.7,focus=3.2)),keys=4)),spp=60)
if which=='cup':
    s.cycles.max_bounces=16;s.cycles.transmission_bounces=16;s.cycles.transparent_max_bounces=16;hdri('lythwood_room','2k',.9,rot=150)
    grid('t',6,6,1,1,pbr('wood_table_001',sc=.9,nor=.6));G=glass('g',1.5,(.99,.998,.995));G2=glass('g2',1.5,(.72,.93,.84))
    def vessel(P,w,m,loc):   # P=外側の (r,z)。内側は w だけ内へ
        I=[(max(0,r-w),max(z,P[0][1]+w*2.4)) for r,z in P if z>P[0][1]+w*1.2];o_=lathe('v',[(0,P[0][1])]+P+[(P[-1][0]-w/2,P[-1][1]+w*.5)]+I[::-1]+[(0,P[0][1]+w*2.4)],m,128);o_.location=loc;return o_
    T_=[(.030,.0),(.0315,.002)]+[(.0315+.006*k/30,.002+.098*k/30) for k in range(31)];vessel(T_,.0019,G,(0,0,0))
    W_=[(.033,0),(.034,.002),(.020,.004),(.006,.008),(.0042,.02),(.004,.06),(.006,.072)]+[(.006+.034*math.sin(k/20*math.pi*.62),.072+.085*(k/20)**1.1) for k in range(1,21)];vessel(W_,.0011,G,(.105,.07,0))
    B_=[(.036,0),(.038,.004),(.038,.15)]+[(.038-.024*(k/12)**1.6,.15+.045*k/12) for k in range(1,13)]+[(.0135,.245),(.0165,.248),(.0165,.258),(.014,.262)];vessel(B_,.0024,G2,(-.105,.085,0))
    for x,y,r,m in((.045,-.055,.0105,G),(.071,-.048,.0085,G2),(-.045,-.062,.0095,G2)):o_=ico('mb',r,6,m);o_.location=(x,y,r)
    light('AREA',(-.5,.9,.7),(0,0,.05),26,.5,(1,.93,.82));light('AREA',(.8,.5,.5),(0,0,.08),7,.4,(.75,.87,1))
    shoot('l',dict(l2=dict(cam=move(dict(loc=(.10,-.56,.20),to=(.0,.02,.088),lens=48,fstop=5,focus=.58),dict(loc=(-.02,-.55,.18),to=(0,.02,.088),lens=48,fstop=5,focus=.57)),keys=4)),spp=60)
if which=='melt':   # 型から出たばかりの、赤く光るびん。ガラスの厚い所ほど明るい
    s.view_settings.view_transform='Standard';s.view_settings.look='None';dark((.004,.0028,.002));s.cycles.max_bounces=14;s.cycles.transmission_bounces=14;s.cycles.transparent_max_bounces=14
    def vessel(P,w,m,loc):
        I=[(max(0,r-w*(1+1.3*max(0,1-z/.05))),max(z,P[0][1]+w*3.4)) for r,z in P if z>P[0][1]+w*1.2];o_=lathe('v',[(0,P[0][1])]+P+[(P[-1][0]-w/2,P[-1][1]+w*.5)]+I[::-1]+[(0,P[0][1]+w*3.4)],m,128);o_.location=loc;return o_
    B_=[(.034,0),(.0375,.005),(.038,.15)]+[(.038-.024*(k/12)**1.5,.15+.05*k/12) for k in range(1,13)]+[(.0135,.245),(.0168,.248),(.0168,.258),(.014,.262)]
    def hot(k,nm):
        m,t,o=nt(nm);g=N(t,'BsdfGlass',IOR=1.5,Roughness=.0);g.inputs[0].default_value=(1,.97,.93,1);t.links.new(g.outputs[0],o.inputs[0]);e=N(t,'Emission');p_=N(t,'TexCoord');sx=N(t,'SeparateXYZ');t.links.new(p_.outputs['Object'],sx.inputs[0]);mr=N(t,'MapRange');mr.inputs[1].default_value=0;mr.inputs[2].default_value=.25;t.links.new(sx.outputs[2],mr.inputs[0]);r=ramp(t,(0,(1,.36,.05)),(.5,(1,.20,.018)),(1,(1,.11,.006)));t.links.new(mr.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],e.inputs[0]);st=N(t,'MapRange');st.inputs[1].default_value=0;st.inputs[2].default_value=.26;st.inputs[3].default_value=50*k;st.inputs[4].default_value=26*k;t.links.new(sx.outputs[2],st.inputs[0]);t.links.new(st.outputs[0],e.inputs[1]);t.links.new(e.outputs[0],o.inputs['Volume']);return m
    for i in range(9):
        x=(i-2)*.118;vessel(B_,.0036,hot((1.15,1.1,1,.92,.82,.7,.6,.5,.4)[i],'h%d'%i),(x,0,0));light('POINT',(x,0,.09),(0,0,0),.20*(1.15,1.1,1,.92,.82,.7,.6,.5,.4)[i],.03,(1,.36,.08))
    for i in range(9):x=(i-2)*.118+.03;vessel(B_,.0036,hot(.5,'k%d'%i),(x,.26,0))
    st,t,o=nt('belt');p=prin(t,Metallic=1,Roughness=.42);p.inputs['Base Color'].default_value=(.20,.19,.18,1);g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=40,Detail=7);t.links.new(g.outputs['Object'],n.inputs['Vector']);r=ramp(t,(.3,(.25,)*3),(.7,(.60,)*3));t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Roughness']);t.links.new(p.outputs[0],o.inputs[0])
    for j in range(70):
        b=mesh('sl',[(sx_*.0115,sy*.09,z) for z in(-.006,0) for sx_,sy in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],st,False);z=b.modifiers.new('b','BEVEL');z.width=.0015;z.segments=2;b.location=((j-20)*.025,0,-.0005)
        c_=D.objects.new('s2',b.data);C.scene.collection.objects.link(c_);c_.location=((j-20)*.025,.26,-.0005)
    wl=pbr('dark_rock',sc=1.5,box=True);grid('fl',6,6,1,1,wl,None,(0,0,-.12));
    for x,y,z,r,e in((1.15,1.9,.30,.07,1.3),(-.1,2.5,.22,.05,1.)):   # 奥の炉の明かり（ぼける）
        em,t,o=nt('em');q=N(t,'Emission',Strength=e);q.inputs[0].default_value=(1,.33,.05,1);t.links.new(q.outputs[0],o.inputs[0]);o_=ico('e',r,4,em);o_.location=(x,y,z)
    light('AREA',(-.8,-.9,.9),(0,0,.1),1.5,.5,(.55,.72,1))
    for q in D.objects:
        if q.type=='LIGHT':q.visible_transmission=False;q.visible_glossy=False;q.visible_camera=False
    shoot('l',dict(l1=dict(cam=move(dict(loc=(-.42,-.60,.20),to=(.06,.02,.125),lens=46,fstop=3.2,focus=.66),dict(loc=(-.22,-.58,.18),to=(.12,.02,.125),lens=46,fstop=3.2,focus=.63)),keys=4)),spp=60)
