from common import *
# 雪山と静かな湖
which=sys.argv[1];s=reset();random.seed(3);AZ=135
night(hor=(.034,.050,.088),amb=1.0,stars=starhdr(AZ) if which=='lake' else None,gl=1.4)
def ridge(x,y,o=7):
    a=1;f=1;v=0;w=1
    for i in range(o):
        n=1-abs(noise.noise(Vector((x*f+3.1,y*f+7.7,i*1.7))));n*=n*w;v+=n*a;w=min(1,max(0,n*1.9));a*=.5;f*=2.07
    return v
def mat():
    m,t,o=nt('mt');p=prin(t,Roughness=.75);g=N(t,'NewGeometry');s_=N(t,'SeparateXYZ');t.links.new(g.outputs['Normal'],s_.inputs[0]);n=N(t,'TexNoise',Scale=.02,Detail=12,Roughness=.65);t.links.new(g.outputs['Position'],n.inputs['Vector']);a=N(t,'Math',operation='MULTIPLY_ADD');t.links.new(n.outputs[0],a.inputs[0]);a.inputs[1].default_value=.55;t.links.new(s_.outputs[2],a.inputs[2]);r=ramp(t,(.82,(0,0,0)),(.93,(1,1,1)));t.links.new(a.outputs[0],r.inputs[0]);rk=N(t,'TexNoise',Scale=.06,Detail=12,Roughness=.7);t.links.new(g.outputs['Position'],rk.inputs['Vector']);rc=ramp(t,(.3,(.035,.034,.036)),(.7,(.16,.15,.145)));t.links.new(rk.outputs[0],rc.inputs[0]);x=N(t,'Mix',data_type='RGBA');t.links.new(r.outputs[0],x.inputs[0]);t.links.new(rc.outputs[0],x.inputs[6]);x.inputs[7].default_value=(.80,.84,.90,1);t.links.new(x.outputs[2],p.inputs['Base Color']);b=N(t,'Bump');b.inputs['Strength'].default_value=.7;b.inputs['Distance'].default_value=6;t.links.new(rk.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0]);return m
M=mat()
if which=='peak':
    def f(x,y):
        d=math.hypot(x-120,(y-2600)*.8);return 1050*ridge(x*.00062,y*.00062,8)*max(.18,1-d/2600)**1.15+620*math.exp(-(d/520)**2)-620
    grid('m',5200,4200,900,730,M,f,(0,2700,0));light('SUN',(-3,-1.0,1.35),(0,0,0),.55,.5,(.72,.83,1))
    zc=f(120,2600);print('peak',zc)
    shoot('p',dict(p1=dict(exp=1.2,cam=move(dict(loc=(-160,-250,zc-420),to=(150,2600,zc-20),lens=46),dict(loc=(160,-250,zc-400),to=(120,2600,zc+30),lens=46)),keys=4)),spp=32)
else:
    def f(x,y):
        h=520*ridge(x*.0007+2,y*.0007+5,8)*min(1,max(0,(y-900)/900))**1.2-26;return h-40*min(1,max(0,(1050-y)/200))
    grid('m',6200,3600,900,520,M,f,(0,2650,0));light('SUN',(-3,-1.6,1.5),(0,0,0),.50,.5,(.72,.83,1))
    W_=flat('wt',(.004,.008,.012),.012);t=W_.node_tree;p=t.nodes[W_['p']];p.inputs['IOR'].default_value=1.333;g=N(t,'NewGeometry');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(.35,1.5,1);t.links.new(g.outputs['Position'],mp.inputs[0]);n=N(t,'TexNoise',Scale=.9,Detail=5);t.links.new(mp.outputs[0],n.inputs['Vector']);b=N(t,'Bump');b.inputs['Strength'].default_value=.05;b.inputs['Distance'].default_value=.05;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
    grid('w',9000,9000,2,2,W_,None,(0,4400,0));R=imp('namaqualand_boulder_02')+imp('namaqualand_boulder_05')+imp('rock_moss_set_01');sm=snowmat(1.6,.03)
    def sh(x,y):return -.42+.62*max(0,min(1,(3.2-y+.9*nf(x*.3,1,1,3))/3))+.05*nf(x*.7,y*.7,2,4)
    grid('sh',26,9,420,150,sm,sh,(0,1.5,0));snowtree(R,.95)
    for i in range(34):
        x=random.uniform(-8,8);y=random.uniform(1.6,6.5);q=random.uniform(.1,.42);put(random.choice(R),(x,y,max(sh(x,y),-.12)-.05),random.random()*6.28,q,center=True)
    shoot('l',dict(l1=dict(exp=1.25,cam=move(dict(loc=(-1.0,-1.0,1.25),to=(-.2,20,4.2),lens=22,fstop=11,focus=9),dict(loc=(.9,.2,1.15),to=(.4,20,4.6),lens=22,fstop=11,focus=9)),vcam=move(dict(loc=(-.4,-1.0,1.25),to=(0,20,5.2),lens=26),dict(loc=(.4,.0,1.15),to=(.2,20,5.6),lens=26)),keys=4)),spp=40)
