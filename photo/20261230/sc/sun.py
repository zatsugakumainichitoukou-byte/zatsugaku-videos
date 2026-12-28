from common import *
which=sys.argv[1];s=reset();s.view_settings.view_transform='Standard';s.view_settings.look='None';random.seed(2)
w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=N(w,'Background');b.inputs[0].default_value=(0,0,0,1);w.links.new(b.outputs[0],o.inputs[0])
def math_(t,op,a,b=None):
    n=N(t,'Math',operation=op)
    for i,v in enumerate((a,b)):
        if v is None:continue
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:t.links.new(v,n.inputs[i])
    return n.outputs[0]
def star(name,cell,big,cols,st,limb=.55,warp=.12,spots=0):
    """粒状斑（対流の細胞）と周辺減光"""
    m,t,o=nt(name);g=N(t,'TexCoord');P=g.outputs['Object']
    n0=N(t,'TexNoise',Scale=cell*.55,Detail=6,Roughness=.6);t.links.new(P,n0.inputs['Vector']);mx=N(t,'Mix',data_type='VECTOR');mx.inputs[0].default_value=warp;t.links.new(P,mx.inputs[4]);t.links.new(n0.outputs['Color'],mx.inputs[5]);V=mx.outputs[1]
    v=N(t,'TexVoronoi',Scale=cell);v.feature='SMOOTH_F1';v.inputs['Smoothness'].default_value=.35;t.links.new(V,v.inputs['Vector']);gr=N(t,'MapRange');gr.inputs[1].default_value=.75;gr.inputs[2].default_value=.05;t.links.new(v.outputs['Distance'],gr.inputs[0])
    n1=N(t,'TexNoise',Scale=big,Detail=9,Roughness=.62);t.links.new(V,n1.inputs['Vector']);n2=N(t,'TexNoise',Scale=cell*2.3,Detail=8,Roughness=.7);t.links.new(V,n2.inputs['Vector'])
    a=math_(t,'ADD',math_(t,'MULTIPLY',gr.outputs[0],.42),math_(t,'MULTIPLY',n1.outputs[0],.62));a=math_(t,'ADD',a,math_(t,'MULTIPLY',n2.outputs[0],.30));a=math_(t,'SUBTRACT',a,.16)
    if spots:
        n3=N(t,'TexNoise',Scale=spots,Detail=4,Roughness=.5);t.links.new(P,n3.inputs['Vector']);r=ramp(t,(.27,(0,0,0)),(.33,(.45,)*3),(.37,(1,)*3));t.links.new(n3.outputs[0],r.inputs[0]);a=math_(t,'MULTIPLY',a,r.outputs[0]);r2=ramp(t,(.60,(0,0,0)),(.74,(.32,)*3));t.links.new(n3.outputs[0],r2.inputs[0]);a=math_(t,'ADD',a,r2.outputs[0])
    r=ramp(t,*cols);t.links.new(a,r.inputs[0]);ge=N(t,'NewGeometry');d=N(t,'VectorMath',operation='DOT_PRODUCT');t.links.new(ge.outputs['Incoming'],d.inputs[0]);t.links.new(ge.outputs['True Normal'],d.inputs[1]);mu=math_(t,'ABSOLUTE',d.outputs['Value']);L=math_(t,'ADD',1-limb,math_(t,'MULTIPLY',mu,limb));e=N(t,'Emission');t.links.new(r.outputs[0],e.inputs[0]);t.links.new(math_(t,'MULTIPLY',L,st),e.inputs[1]);t.links.new(e.outputs[0],o.inputs[0]);return m
def halo(r,R,col,st,p=3.2):
    """ふちの外ににじむ光（カメラ向きの板）"""
    m,t,o=nt('halo');g=N(t,'TexCoord');l=N(t,'VectorMath',operation='LENGTH');t.links.new(g.outputs['Object'],l.inputs[0]);q=N(t,'MapRange');q.inputs[1].default_value=R;q.inputs[2].default_value=r;t.links.new(l.outputs['Value'],q.inputs[0]);n=N(t,'TexNoise',Scale=3.2/r,Detail=8);t.links.new(g.outputs['Object'],n.inputs['Vector']);k=math_(t,'MULTIPLY',math_(t,'POWER',q.outputs[0],p),math_(t,'ADD',.55,math_(t,'MULTIPLY',n.outputs[0],.9)));e=N(t,'Emission');e.inputs[0].default_value=(*col,1);t.links.new(math_(t,'MULTIPLY',k,st),e.inputs[1]);tr=N(t,'BsdfTransparent');a=N(t,'AddShader');t.links.new(e.outputs[0],a.inputs[0]);t.links.new(tr.outputs[0],a.inputs[1]);t.links.new(a.outputs[0],o.inputs[0]);x=mesh('h',[(-R,-R,0),(R,-R,0),(R,R,0),(-R,R,0)],[(0,1,2,3)],m,False);return x
def face(o,cam):o.rotation_euler=(Vector(cam)-o.location).to_track_quat('Z','Y').to_euler()
def arc(c,h,wd,tw,th,col,st):   # 紅炎（プロミネンス）
    m,t,o=nt('pr');g=N(t,'TexCoord');n=N(t,'TexNoise',Scale=26,Detail=10,Roughness=.7);t.links.new(g.outputs['Object'],n.inputs['Vector']);r=ramp(t,(.42,(0,0,0)),(.62,(1,1,1)));t.links.new(n.outputs[0],r.inputs[0]);lw=N(t,'LayerWeight');lw.inputs[0].default_value=.5;f=math_(t,'SUBTRACT',1.,lw.outputs['Facing']);e=N(t,'Emission');e.inputs[0].default_value=(*col,1);t.links.new(math_(t,'MULTIPLY',math_(t,'MULTIPLY',r.outputs[0],math_(t,'POWER',f,1.6)),st),e.inputs[1]);tr=N(t,'BsdfTransparent');a=N(t,'AddShader');t.links.new(e.outputs[0],a.inputs[0]);t.links.new(tr.outputs[0],a.inputs[1]);t.links.new(a.outputs[0],o.inputs[0])
    c=Vector(c).normalized();u=c.cross(Vector((0,0,1))).normalized();v=c.cross(u);u=u*math.cos(tw)+v*math.sin(tw)
    for k in range(26):
        V=[];F=[];S=72;dk=random.gauss(0,.030);hk=h*random.uniform(.45,1.2);wk=wd*random.uniform(.8,1.2);q=random.uniform(.15,.5)*th
        for i in range(S+1):
            a_=math.pi*i/S;P=c*(.995+hk*math.sin(a_)**.8)+u*(wk*math.cos(a_))+c.cross(u)*(dk+.012*math.sin(a_*5+k));rr=q*(.6+.6*abs(nf(i*.2,k,1,3)))
            for j in range(10):b_=2*math.pi*j/10;V.append(tuple(P+(c*math.sin(b_)+c.cross(u)*math.cos(b_))*rr))
        for i in range(S):
            for j in range(10):F.append((i*10+j,i*10+(j+1)%10,(i+1)*10+(j+1)%10,(i+1)*10+j))
        mesh('pr',V,F,m)
SC=((.12,(.06,.003,.0)),(.40,(.46,.050,.002)),(.62,(.95,.20,.010)),(.84,(1.,.46,.06)),(1.,(1,.80,.32)))
if which=='sun':
    o=ico('sun',1,7,star('sun',46,3.4,SC,1.15,.62,.05,spots=2.1));c0=(1.02,-1.62,.42);h=halo(.985,1.5,(1,.20,.02),.42,5.5);face(h,(.9,-1.7,.45))
    for a in(((.05,-.16,1.),.085,.085,.4,.012),((-.52,-.28,.82),.05,.06,1.1,.010),((.62,.10,.78),.11,.06,.2,.012),((-.93,-.1,.38),.07,.09,.9,.012)):arc(*a,(1,.20,.025),.50)
    shoot('u',dict(u1=dict(cam=move(dict(loc=(.35,-1.62,.95),to=(-.05,-.25,.72),lens=35),dict(loc=(.02,-1.55,1.05),to=(-.12,-.25,.76),lens=35)),vcam=move(dict(loc=(.35,-1.9,.95),to=(0,-.2,.62),lens=35),dict(loc=(.1,-1.8,1.0),to=(0,-.2,.66),lens=35)),keys=4),
      u2=dict(cam=move(dict(loc=(.25,-1.19,.12),to=(-.12,-.9,.28),lens=30,fstop=0),dict(loc=(.05,-1.12,.17),to=(-.25,-.85,.36),lens=30,fstop=0)),keys=5)),spp=24)
else:   # ベテルギウスと、その横の太陽
    BC=((.12,(.10,.004,.001)),(.38,(.52,.030,.004)),(.60,(.95,.13,.014)),(.82,(1.,.36,.06)),(1.,(1,.66,.26)))
    def lump(v):d=v.normalized();return d*(1+.035*nf(d.x*1.6,d.y*1.6,d.z*1.6,4))
    ico('bet',1,7,star('bet',3.4,1.5,BC,1.0,.72,.42),lump);h=halo(.97,1.45,(1,.10,.012),.30,4.5);face(h,(.5,-3.4,.3))
    k=ico('sn',.0016,4,star('sn',9,2,((0,(1,.75,.4)),(1,(1,.92,.75))),5,.4),None,(1.42,-.02,.18));h2=halo(.0016,.020,(1,.75,.42),.55,6);h2.location=(1.42,-.02,.18);face(h2,(.4,-3.4,.3))
    shoot('u',dict(u4=dict(cam=move(dict(loc=(.15,-3.2,.25),to=(.42,0,.05),lens=40),dict(loc=(.65,-2.85,.30),to=(.50,0,.08),lens=40)),keys=5)),spp=24)
