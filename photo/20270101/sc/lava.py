import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
# 冷えかけの溶岩（夜）
s=reset();s.view_settings.view_transform='Filmic';s.view_settings.look='None';w=C.scene.world.node_tree;w.nodes['Background'].inputs[0].default_value=(.010,.014,.030,1) if 'Background' in w.nodes else (0,0,0,1);random.seed(5);nf=lambda x,y,z,o=5:noise.fractal(Vector((x,y,z)),1,2.1,o)
def F(x,y):
    a=nf(x*.35,y*.35,1,3);d=y+.9*nf(x*.5,y*.5,4,3)+.35*x;rp=.030*math.sin(d*15+2.2*nf(x*1.1,y*1.1,2,2))*max(0,min(1,.55+1.2*nf(x*.6,y*.6,8,2)));return .34*a+.10*nf(x*1.4,y*1.4,5,4)+rp+.010*nf(x*9,y*9,3,3)
m,t,o=nt('lava');p=prin(t,Roughness=.38);g=N(t,'NewGeometry');di=N(t,'TexNoise',Scale=1.1,Detail=8,Roughness=.62);t.links.new(g.outputs['Position'],di.inputs['Vector']);va=N(t,'VectorMath',operation='MULTIPLY_ADD');va.inputs[1].default_value=(1.3,1.3,1.3);t.links.new(di.outputs['Color'],va.inputs[0]);t.links.new(g.outputs['Position'],va.inputs[2])
v=N(t,'TexVoronoi',Scale=.62);v.feature='DISTANCE_TO_EDGE';t.links.new(va.outputs[0],v.inputs['Vector']);v2=N(t,'TexVoronoi',Scale=2.3);v2.feature='DISTANCE_TO_EDGE';t.links.new(va.outputs[0],v2.inputs['Vector'])
big=N(t,'TexNoise',Scale=.42,Detail=4);t.links.new(g.outputs['Position'],big.inputs['Vector']);k=ramp(t,(.50,(0,0,0)),(.70,(.9,.9,.9)));t.links.new(big.outputs[0],k.inputs[0])
def edge(vv,w0):
    q=N(t,'MapRange');q.interpolation_type='SMOOTHSTEP';q.inputs[1].default_value=w0;q.inputs[2].default_value=0;t.links.new(vv.outputs['Distance'],q.inputs[0]);z=N(t,'Math',operation='POWER');z.inputs[1].default_value=2.2;t.links.new(q.outputs[0],z.inputs[0]);return z.outputs[0]
a=edge(v,.045);b=edge(v2,.020);mm=N(t,'Math',operation='MULTIPLY');t.links.new(b,mm.inputs[0]);t.links.new(k.outputs[0],mm.inputs[1]);mx=N(t,'Math',operation='MAXIMUM');t.links.new(a,mx.inputs[0]);t.links.new(mm.outputs[0],mx.inputs[1])
hc=ramp(t,(0,(0,0,0)),(.18,(.10,.004,.0)),(.5,(1.0,.10,.006)),(.85,(1.,.34,.03)),(1,(1.,.62,.14)));t.links.new(mx.outputs[0],hc.inputs[0]);p.inputs['Emission Strength'].default_value=2.6;t.links.new(hc.outputs[0],p.inputs['Emission Color'])
n=N(t,'TexNoise',Scale=14,Detail=10,Roughness=.7);t.links.new(g.outputs['Position'],n.inputs['Vector']);r=ramp(t,(.3,(.010,.009,.010)),(.7,(.045,.040,.040)));t.links.new(n.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],p.inputs['Base Color']);bb=N(t,'Bump');bb.inputs['Strength'].default_value=.8;bb.inputs['Distance'].default_value=.02;t.links.new(n.outputs[0],bb.inputs['Height']);b2=N(t,'Bump',invert=True);b2.inputs['Strength'].default_value=1;b2.inputs['Distance'].default_value=.12;t.links.new(mx.outputs[0],b2.inputs['Height']);t.links.new(bb.outputs[0],b2.inputs['Normal']);t.links.new(b2.outputs[0],p.inputs['Normal']);t.links.new(p.outputs[0],o.inputs[0])
grid('g',26,34,900,1180,m,F,(0,14,0));light('AREA',(-6,18,6),(0,5,0),900,6,(.45,.60,1));light('AREA',(4,-3,4),(0,3,0),160,3,(.5,.62,1))
shoot('i',dict(i3b=dict(exp=.35,cam=move(dict(loc=(-.7,-.9,1.7),to=(.1,3.6,-.1),lens=34,fstop=5.6,focus=3.4),dict(loc=(.5,-.2,1.6),to=(.2,4.1,-.1),lens=34,fstop=5.6,focus=3.4)),keys=4)),spp=48)
