from common import *
# 暗い部屋の古いテレビ。砂嵐は合成で毎コマ描く
s=reset();random.seed(3);hdri('brown_photostudio_02','1k',.012);tv=imp('Television_01')
bb=[v for o in tv for v in [o.matrix_world@Vector(c) for c in o.bound_box]];lo=[min(v[i] for v in bb) for i in range(3)];hi=[max(v[i] for v in bb) for i in range(3)];print('TV',[round(x,3) for x in lo+hi],[(o.name,[m.name for m in o.data.materials]) for o in tv])
if '-info' in sys.argv:sys.exit()
import json
o=tv[0];me=o.data;UV=me.uv_layers.active.data;sc=emis('scr',(.80,.88,1),1.15);me.materials.append(sc);S=[];M_=o.matrix_world
for f in me.polygons:
    u=[UV[i].uv for i in f.loop_indices];cu=sum(x[0] for x in u)/len(u);cv=1-sum(x[1] for x in u)/len(u)
    if .037<cu<.348 and .715<cv<.950:f.material_index=1;S+=[(UV[i].uv[0],1-UV[i].uv[1],M_@me.vertices[me.loops[i].vertex_index].co) for i in f.loop_indices]
u0,u1,v0,v1=min(s[0] for s in S),max(s[0] for s in S),min(s[1] for s in S),max(s[1] for s in S);print('screen',len(S),u0,u1,v0,v1)
near=lambda u,v:min(S,key=lambda s:(s[0]-u)**2+(s[1]-v)**2)[2]
for i in D.images:
    if 'diff' in i.name and 'Television' in i.name:i.filepath=AS+'Television_01/textures/diff_nologo.png';i.reload()
cb=imp('vintage_cabinet_01');b2=[v for q in cb for v in [q.matrix_world@Vector(c) for c in q.bound_box]];top=max(v.z for v in b2);print('cab',[round(max(v[i] for v in b2)-min(v[i] for v in b2),2) for i in range(3)])
b3=imp('small_wooden_table_01');bb3=[v for q in b3 for v in [q.matrix_world@Vector(c) for c in q.bound_box]];sz=[max(v[i] for v in bb3)-min(v[i] for v in bb3) for i in range(3)];print('table',sz)
k=max(1.0,.78/max(sz[0],sz[1]));T0=sz[2]*k;put(b3,(0,0,0),0 if sz[0]>=sz[1] else math.pi/2,k);put(tv,(0,0,T0+.002))
Q=[near(u0,v0),near(u1,v0),near(u1,v1),near(u0,v1)];Q=[(v.x,v.y,v.z+T0+.002) for v in Q];json.dump(Q,open(PROJ+'tvq.json','w'));print('Q',Q)
wl=pbr('decrepit_wallpaper' if os.path.exists(AS+'decrepit_wallpaper') else 'rough_linen',sc=1.6,tint=(.75,.68,.58));w=grid('wall',7,3,2,2,wl);w.matrix_world=Matrix.Translation((0,.62,1.5))@Matrix.Rotation(math.pi/2,4,'X')
fl=pbr('brown_planks_03',sc=1.3,rough=-.12,tint=(.8,.62,.5));grid('fl',7,6,2,2,fl,None,(0,-1.6,0));box('sk',(7,.03,.12),(0,.60,.06),flat('sk',(.20,.12,.07),.45))
put(cb,(1.35,.33,0),math.pi if 0 else 0,1.0);put(imp('potted_plant_01'),(-1.05,.20,0),.6,1.);put(imp('vintage_oil_lamp'),(1.15,.25,top),0,1);bk=imp('book_encyclopedia_set_01');put(bk,(1.5,.3,top),0,1)
light('AREA',(0,-.24,T0+.24),(0,-3,T0-.1),5.5,.40,(.72,.84,1));light('AREA',(-2.4,-1.2,1.9),(0,.4,.6),2.2,.9,(.45,.58,1))
zc=T0+.235;xs=(Q[0][0]+Q[1][0])/2
shoot('t',dict(
 t1=dict(exp=.2,cam=move(dict(loc=(-.34,-1.15,zc+.10),to=(xs+.05,-.10,zc-.005),lens=44,fstop=4,focus=1.0),dict(loc=(-.12,-.82,zc+.04),to=(xs+.02,-.10,zc),lens=44,fstop=4,focus=.68)),vcam=move(dict(loc=(-.16,-1.55,zc+.14),to=(xs+.05,-.10,zc-.02),lens=48,fstop=4,focus=1.4),dict(loc=(-.06,-1.25,zc+.07),to=(xs+.03,-.10,zc-.01),lens=48,fstop=4,focus=1.1)),keys=4),
 t2=dict(exp=.75,cam=move(dict(loc=(-1.25,-2.5,1.15),to=(.10,.1,.62),lens=32,fstop=5.6,focus=2.7),dict(loc=(-.75,-2.7,1.10),to=(.12,.1,.64),lens=32,fstop=5.6,focus=2.7)),vcam=move(dict(loc=(-.75,-2.9,1.15),to=(.05,.1,.66),lens=36,fstop=5.6,focus=3.),dict(loc=(-.35,-2.7,1.10),to=(.05,.1,.68),lens=36,fstop=5.6,focus=2.8)),keys=4)),spp=60)
