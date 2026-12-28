from common import *
which=sys.argv[1];s=reset();random.seed(4)
def spec(t,fac):   # 赤→紫
    r=ramp(t,(0,(0,0,0)),(.06,(.45,.0,.0)),(.18,(1,.03,.0)),(.32,(1,.42,.0)),(.42,(.85,.9,.02)),(.55,(.03,.85,.06)),(.68,(.0,.55,.75)),(.80,(.02,.08,1)),(.92,(.22,.0,.55)),(1,(0,0,0)));t.links.new(fac,r.inputs[0]);return r.outputs[0]
if which=='prism':
    hdri('brown_photostudio_02','1k',.10);tb=pbr('wood_table_worn',sc=.8,rough=-.05,tint=(.75,.6,.5));t=tb.node_tree;p=t.nodes[tb['p']]
    # 机に落ちる虹（扇形）と、入ってくる白い光の筋
    g=N(t,'NewGeometry');x=N(t,'SeparateXYZ');t.links.new(g.outputs['Position'],x.inputs[0]);ox,oy=.030,.004
    def M(op,a,b):
        n=N(t,'Math',operation=op)
        for i,v in enumerate((a,b)):
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            else:t.links.new(v,n.inputs[i])
        return n.outputs[0]
    dx=M('SUBTRACT',x.outputs[0],ox-.10);dy=M('SUBTRACT',x.outputs[1],oy);an=M('DIVIDE',dy,dx);f=N(t,'MapRange');f.inputs[1].default_value=-.03;f.inputs[2].default_value=-.40;t.links.new(an,f.inputs[0]);c=spec(t,f.outputs[0]);d=M('SUBTRACT',x.outputs[0],ox+.012);on=N(t,'MapRange');on.inputs[1].default_value=0;on.inputs[2].default_value=.03;t.links.new(d,on.inputs[0]);fall=M('DIVIDE',on.outputs[0],M('ADD',1,M('MULTIPLY',M('MAXIMUM',d,0),2.6)))
    bm=M('ABSOLUTE',M('SUBTRACT',x.outputs[1],M('MULTIPLY',M('SUBTRACT',x.outputs[0],-.02),.16)),0);wb=N(t,'MapRange');wb.inputs[1].default_value=.0052;wb.inputs[2].default_value=.0030;t.links.new(bm,wb.inputs[0]);lf=N(t,'MapRange');lf.inputs[1].default_value=-.012;lf.inputs[2].default_value=-.020;t.links.new(x.outputs[0],lf.inputs[0]);wbm=M('MULTIPLY',wb.outputs[0],lf.outputs[0])
    dif=p.inputs['Base Color'].links[0].from_socket;e1=N(t,'Emission');mx=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=.55;t.links.new(c,mx.inputs[6]);t.links.new(dif,mx.inputs[7]);t.links.new(mx.outputs[2],e1.inputs[0]);t.links.new(M('MULTIPLY',fall,5.0),e1.inputs[1]);e2=N(t,'Emission');e2.inputs[0].default_value=(.10,.095,.085,1);t.links.new(M('MULTIPLY',wbm,22.),e2.inputs[1]);a1=N(t,'AddShader');a2=N(t,'AddShader');t.links.new(p.outputs[0],a1.inputs[0]);t.links.new(e1.outputs[0],a1.inputs[1]);t.links.new(a1.outputs[0],a2.inputs[0]);t.links.new(e2.outputs[0],a2.inputs[1]);out=next(n for n in t.nodes if n.type=='OUTPUT_MATERIAL');t.links.new(a2.outputs[0],out.inputs[0])
    grid('t',2.4,2.4,2,2,tb);G=glass('pg',1.52,(.985,1,.995));r=.034;h=.052;V=[];A=[math.radians(a) for a in(90,210,330)]
    for z in(0.0006,h):V+=[(r*math.cos(a+.05),r*math.sin(a+.05),z) for a in A]
    o=mesh('pr',V,[(0,1,4,3),(1,2,5,4),(2,0,3,5),(3,4,5),(2,1,0)],G,False);q=o.modifiers.new('b','BEVEL');q.width=.0009;q.segments=3
    B=imp('book_encyclopedia_set_01');put(B,(-.42,.62,0),.4,1);put(imp('vintage_microscope') if os.path.exists(AS+'vintage_microscope') else B,(.34,.62,0),-.7,1)
    light('AREA',(-.5,.8,.7),(0,0,0),3.0,.5,(1,.86,.66));light('AREA',(.7,-.2,.8),(0,0,0),.7,.5,(.6,.75,1))
    shoot('h',dict(h1=dict(exp=.4,cam=move(dict(loc=(-.10,-.36,.20),to=(.045,.005,.018),lens=48,fstop=5.6,focus=.40),dict(loc=(.05,-.36,.17),to=(.055,.0,.018),lens=48,fstop=5.6,focus=.39)),keys=4)),spp=64)
elif which=='spec':   # 分けた光に出る明るい線（すりガラスの面）
    hdri('brown_photostudio_02','1k',.05);m,t,o=nt('scr');p=prin(t,Roughness=.45);p.inputs['Base Color'].default_value=(.05,.05,.055,1);g=N(t,'TexCoord');x=N(t,'SeparateXYZ');t.links.new(g.outputs['Object'],x.inputs[0]);n=N(t,'TexNoise',Scale=900,Detail=2);t.links.new(g.outputs['Object'],n.inputs['Vector']);f=N(t,'MapRange');f.inputs[1].default_value=-.115;f.inputs[2].default_value=.115;t.links.new(x.outputs[0],f.inputs[0]);c=spec(t,f.outputs[0])
    def M(op,a,b):
        k=N(t,'Math',operation=op)
        for i,v in enumerate((a,b)):
            if isinstance(v,(int,float)):k.inputs[i].default_value=v
            else:t.links.new(v,k.inputs[i])
        return k.outputs[0]
    k=M('MULTIPLY',f.outputs[0],1);tot=None
    for q,wd,am in((.165,.0045,1.),(.372,.0040,1.25),(.665,.0035,.55),(.835,.0035,.35)):   # Hα, D3(ヘリウム), Hβ, Hγ
        d=M('DIVIDE',M('SUBTRACT',k,q),wd);v=M('MULTIPLY',M('EXPONENT',M('MULTIPLY',M('MULTIPLY',d,d),-1),0),am);tot=v if tot is None else M('ADD',tot,v)
    y=M('ABSOLUTE',x.outputs[1],0);ym=N(t,'MapRange');ym.inputs[1].default_value=.034;ym.inputs[2].default_value=.0325;t.links.new(y,ym.inputs[0]);gr=M('ADD',.7,M('MULTIPLY',n.outputs[0],.6));st=M('MULTIPLY',M('MULTIPLY',M('ADD',M('MULTIPLY',tot,9.),.055),ym.outputs[0]),gr);t.links.new(c,p.inputs['Emission Color']);t.links.new(st,p.inputs['Emission Strength']);b=N(t,'Bump');b.inputs['Strength'].default_value=.12;b.inputs['Distance'].default_value=.0002;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);p.inputs['Coat Weight'].default_value=.5;p.inputs['Coat Roughness'].default_value=.1
    pl=grid('sc',.27,.09,2,2,m);br=flat('br',(.55,.36,.14),.32,1);t2=br.node_tree;q=t2.nodes[br['p']];nn=N(t2,'TexNoise',Scale=60,Detail=8);r=ramp(t2,(.3,(.22,)*3),(.7,(.48,)*3));t2.links.new(nn.outputs[0],r.inputs[0]);t2.links.new(r.outputs[0],q.inputs['Roughness'])
    for sy in(-1,1):box('f',(.32,.022,.022),(0,sy*.055,.004),br,bev=.002)
    for sx in(-1,1):box('f',(.022,.132,.022),(sx*.146,0,.004),br,bev=.002);[cyl('s',(sx*.146,sy*.055,.014),(sx*.146,sy*.055,.018),.0055,br) for sy in(-1,1)]
    grid('bk',2,2,2,2,flat('bk',(.012,.010,.009),.7),None,(0,0,-.02));light('AREA',(-.3,.5,.5),(0,0,0),2.2,.3,(1,.85,.65));light('AREA',(.4,-.3,.3),(0,0,0),.35,.3,(.6,.75,1))
    shoot('h',dict(h2=dict(exp=.3,cam=move(dict(loc=(.09,-.20,.21),to=(.0,.0,0),lens=42,fstop=8,focus=.30),dict(loc=(-.055,-.13,.19),to=(-.025,.0,0),lens=42,fstop=8,focus=.24)),keys=4)),spp=48)
else:   # 天井にうかぶ風船
    hdri('lythwood_room','2k',1.0,rot=60);ce=pbr('brown_planks_03',sc=2.0,tint=(1.1,1.,.9));o=grid('ce',9,9,2,2,ce,None,(0,1,2.6))
    COL=((.80,.05,.04),(.95,.55,.05),(.05,.28,.70),(.92,.90,.86),(.10,.52,.30),(.93,.35,.45),(.95,.78,.12))
    def bal(col):
        m,t,o=nt('bl');p=prin(t,Roughness=.16,Transmission_Weight=.0);p.inputs['Base Color'].default_value=(*col,1);p.inputs['Coat Weight'].default_value=.6;p.inputs['Coat Roughness'].default_value=.05;tr=N(t,'BsdfTranslucent');tr.inputs[0].default_value=(*col,1);x=N(t,'MixShader');x.inputs[0].default_value=.38;t.links.new(p.outputs[0],x.inputs[1]);t.links.new(tr.outputs[0],x.inputs[2]);t.links.new(x.outputs[0],o.inputs[0]);pr=[(0,.150)];
        for i in range(1,60):
            a=math.pi*i/60;z=math.cos(a);r=math.sin(a)*(1+.10*z)*(1 if z>-.4 else 1-.20*((-z-.4)/.6)**2);pr.append((.135*r,.150*z-(.030*max(0,-z-.55)**1.0/.45 if z<-.55 else 0)))
        pr+=[(.006,-.184),(.007,-.190),(.013,-.198),(.011,-.199),(0,-.192)];b=lathe('bl',pr,m,96);b.hide_render=True;return b
    BL=[bal(c) for c in COL];st=flat('st',(.8,.78,.72),.7);P=[]
    for i in range(400):
        x=random.uniform(-1.35,1.35);y=random.uniform(.2,2.9)
        if any((x-a)**2+(y-b)**2<.076 for a,b in P):continue
        P.append((x,y));z=2.6-.152-random.uniform(0,.004);tx,ty=random.uniform(-.12,.12),random.uniform(-.12,.12);put(BL[len(P)%7],(x,y,z),random.random()*6,random.uniform(.92,1.05),(tx,ty));L=random.uniform(.7,1.1);q=[Vector((x+ty*-.19+.02*nf(k*.22,i,1,2)*k/6,y+tx*.19+.02*nf(k*.22,i,9,2)*k/6,z-.19-L*k/14)) for k in range(15)]
        for a,b in zip(q,q[1:]):cyl('st',a,b,.0011,st,5)
        if len(P)>=30:break
    light('AREA',(-2.6,.2,1.6),(0,1.5,2.4),70,1.6,(1,.95,.88))
    shoot('h',dict(h3=dict(exp=.1,cam=move(dict(loc=(-.55,-1.25,1.22),to=(.05,1.1,2.22),lens=32,fstop=3.5,focus=2.2),dict(loc=(.30,-1.05,1.30),to=(.0,1.1,2.24),lens=32,fstop=3.5,focus=2.1)),keys=4)),spp=60)
