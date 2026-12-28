from common import *
# 熱した鉄の棒と、おき火
s=reset();s.view_settings.view_transform='Standard';s.view_settings.look='None';random.seed(9);hdri('brown_photostudio_02','1k',.05)
def coalmat():
    m,t,o=nt('coal');p=prin(t,Roughness=.8);p.inputs['Base Color'].default_value=(.018,.016,.015,1);g=N(t,'NewGeometry');n=N(t,'TexNoise',Scale=22,Detail=8,Roughness=.7);t.links.new(g.outputs['Position'],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.8;b.inputs['Distance'].default_value=.02;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);ash=ramp(t,(.52,(.018,.016,.015)),(.72,(.22,.20,.19)));t.links.new(n.outputs[0],ash.inputs[0]);t.links.new(ash.outputs[0],p.inputs['Base Color'])
    v=N(t,'TexNoise',Scale=6.5,Detail=9,Roughness=.68);t.links.new(g.outputs['Position'],v.inputs['Vector']);l=N(t,'VectorMath',operation='DISTANCE');t.links.new(g.outputs['Position'],l.inputs[0]);l.inputs[1].default_value=(-.42,.05,-.03);q=N(t,'MapRange');q.inputs[1].default_value=.62;q.inputs[2].default_value=.02;t.links.new(l.outputs['Value'],q.inputs[0]);z=N(t,'SeparateXYZ');t.links.new(g.outputs['Position'],z.inputs[0]);zz=N(t,'MapRange');zz.inputs[1].default_value=.10;zz.inputs[2].default_value=-.02;t.links.new(z.outputs[2],zz.inputs[0]);a=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(q.outputs[0],a.inputs[0]);a.inputs[1].default_value=.50;t.links.new(v.outputs[0],a.inputs[2]);a2=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(zz.outputs[0],a2.inputs[0]);a2.inputs[1].default_value=.14;t.links.new(a.outputs[0],a2.inputs[2]);r=ramp(t,(.80,(0,0,0)),(.93,(.55,.02,.0)),(1.,(1,.16,.012)));t.links.new(a2.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=1.15;t.links.new(p.outputs[0],o.inputs[0]);return m
cm=coalmat();K=[]
for i in range(9):
    PL=[(Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized(),random.uniform(.6,1.)) for _ in range(12)]
    def f(v,PL=PL,i=i):
        d=v.normalized();r=1.15
        for a,h in PL:
            if d.dot(a)>.05:r=min(r,h/d.dot(a))
        return d*(r*(1+.10*nf(d.x*3+i,d.y*3,d.z*3,5)))
    o=ico('k',1,5,cm,f);o.hide_render=True;K.append(o)
for i in range(520):
    x=random.uniform(-1.1,.9);y=random.uniform(-.55,.9);h=.12*math.exp(-((x+.42)/.4)**2)-.10-.02*y;put(random.choice(K),(x,y,h+random.uniform(-.05,.03)),random.random()*6,random.uniform(.028,.062),(random.random()*6,random.random()*6))
grid('b',4,3,2,2,flat('base',(.012,.011,.010),.95),None,(0,.2,-.17))
m,t,o=nt('iron');p=prin(t,Metallic=.7,Roughness=.55);p.inputs['Base Color'].default_value=(.10,.095,.09,1);g=N(t,'TexCoord');sx=N(t,'SeparateXYZ');t.links.new(g.outputs['Object'],sx.inputs[0]);n=N(t,'TexNoise',Scale=30,Detail=8,Roughness=.7);t.links.new(g.outputs['Object'],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.5;b.inputs['Distance'].default_value=.004;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);a=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(n.outputs[0],a.inputs[0]);a.inputs[1].default_value=.09;t.links.new(sx.outputs[2],a.inputs[2]);mr=N(t,'MapRange');mr.inputs[1].default_value=.0;mr.inputs[2].default_value=1.35;t.links.new(a.outputs[0],mr.inputs[0])
c=ramp(t,(0,(1,.80,.46)),(.22,(1,.62,.20)),(.42,(1,.27,.03)),(.60,(.75,.05,.003)),(.76,(.12,.002,0)),(.86,(0,0,0)));t.links.new(mr.outputs[0],c.inputs[0]);e=ramp(t,(0,(1,)*3),(.22,(.55,)*3),(.45,(.22,)*3),(.7,(.08,)*3),(.86,(0,0,0)));t.links.new(mr.outputs[0],e.inputs[0]);st=N(t,'Math',operation='MULTIPLY');st.inputs[1].default_value=2.0;t.links.new(e.outputs[0],st.inputs[0]);t.links.new(c.outputs[0],p.inputs['Emission Color']);t.links.new(st.outputs[0],p.inputs['Emission Strength']);t.links.new(p.outputs[0],o.inputs[0])
V=[];F=[];n_=140;w_=.026
for i in range(n_+1):
    z=i/n_*1.5
    for k in range(16):
        q=2*math.pi*(k+.5)/16;r=w_/max(abs(math.cos(q)),abs(math.sin(q)))**.86*(1+.03*nf(z*9,k*.5,3,3));r*=min(1,.75+z*8);V.append((r*math.cos(q),r*math.sin(q),z))
for i in range(n_):
    for k in range(16):F.append((i*16+k,i*16+(k+1)%16,(i+1)*16+(k+1)%16,(i+1)*16+k))
F.append(tuple(range(15,-1,-1)));bar=mesh('bar',V,F,m);A=Vector((-.50,.02,.055));B=Vector((.95,-.30,.30));bar.matrix_world=Matrix.Translation(A)@(B-A).to_track_quat('Z','Y').to_matrix().to_4x4()
light('AREA',(1.2,-.6,1.4),(.3,0,.1),9,.5,(.6,.75,1));light('POINT',(-.42,.0,.22),(0,0,0),3.5,.12,(1,.35,.08))
shoot('g',dict(g5=dict(exp=-.1,cam=move(dict(loc=(.55,-1.25,.62),to=(-.05,-.04,.10),lens=42,fstop=2.8,focus=1.38),dict(loc=(.05,-1.15,.50),to=(-.20,-.02,.10),lens=42,fstop=2.8,focus=1.22)),keys=4)),spp=60)
