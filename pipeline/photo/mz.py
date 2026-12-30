import bpy,math,os,json,sys,time,random
from mathutils import Vector,Matrix,Euler,noise
PROJ=os.environ.get('PHOTO_PROJ',os.getcwd()).rstrip('/')+'/';AS=os.environ.get('PHOTO_ASSETS',os.path.expanduser('~/photo_as')).rstrip('/')+'/';OUT=PROJ+'key/'
VERT='-v' in sys.argv  # 縦（1080x1920）。素材名の後ろに v が付く
C=bpy.context;D=bpy.data
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';c=s.cycles;c.device='CPU'
    c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.use_adaptive_sampling=True;c.adaptive_threshold=.1;c.max_bounces=8;c.transparent_max_bounces=10;c.transmission_bounces=8;c.glossy_bounces=4;c.diffuse_bounces=2;c.caustics_reflective=False;c.caustics_refractive=False;c.blur_glossy=.5;c.sample_clamp_indirect=6
    s.render.use_persistent_data=True;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.render.film_transparent=False
    s.view_layers[0].use_pass_z=True;w=D.worlds.new('w');s.world=w;w.use_nodes=True;s.render.threads_mode='AUTO';return s
def hdri(n,res='2k',st=1,rot=0,cam=None):
    w=C.scene.world;t=w.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputWorld');b=t.nodes.new('ShaderNodeBackground');e=t.nodes.new('ShaderNodeTexEnvironment');m=t.nodes.new('ShaderNodeMapping');c=t.nodes.new('ShaderNodeTexCoord')
    e.image=D.images.load(f'{AS}hdri/{n}_{res}.hdr',check_existing=True);m.inputs['Rotation'].default_value=(0,0,math.radians(rot));b.inputs['Strength'].default_value=st
    t.links.new(c.outputs['Generated'],m.inputs[0]);t.links.new(m.outputs[0],e.inputs[0]);t.links.new(e.outputs[0],b.inputs[0]);t.links.new(b.outputs[0],o.inputs[0]);return e
_t={}
def imp(n):
    if n in _t:return _t[n]
    a=set(D.objects);bpy.ops.import_scene.gltf(filepath=f'{AS}{n}/{n}.gltf');o=[x for x in D.objects if x not in a];r=[]
    for x in o:
        if x.type=='MESH':
            M=x.matrix_world.copy();x.parent=None;x.matrix_world=M;r.append(x);x.hide_render=True
    for x in o:
        if x.type!='MESH':D.objects.remove(x)
    _t[n]=r;return r
def put(src,loc,rot=0,sc=1,tilt=(0,0),center=False):
    # src: object か list。リンク複製
    L=src if isinstance(src,list) else [src];o=[]
    M=Matrix.Translation(loc)@Euler((tilt[0],tilt[1],rot)).to_matrix().to_4x4()@Matrix.Scale(sc,4)
    for x in L:
        d=D.objects.new(x.name+'_i',x.data);C.scene.collection.objects.link(d);B=x.matrix_world.copy()
        if center:B.translation=(0,0,0)
        d.matrix_world=M@B;o.append(d)
    return o
def nt(name):
    m=D.materials.new(name);m.use_nodes=True;t=m.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputMaterial');return m,t,o
def N(t,k,**v):
    n=t.nodes.new('ShaderNode'+k)
    for a,b in v.items():
        if a in n.inputs:n.inputs[a].default_value=b
        else:setattr(n,a,b)
    return n
def prin(t,**v):
    p=t.nodes.new('ShaderNodeBsdfPrincipled')
    for a,b in v.items():p.inputs[a.replace('_',' ')].default_value=b
    return p
def ramp(t,*st):
    r=t.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st):e.new(.5)
    for i,(p,c) in enumerate(st):e[i].position=p;e[i].color=(*c,1) if len(c)==3 else c
    return r
def pbr(n,sc=1,disp=0,rough=0,tint=None,wet=0,box=False,nor=1,spec=.5,coord='Object',mid=.5):
    # ワールド寸法でタイル。wet=0..1 でぬれた感じ
    m,t,o=nt(n);b=f'{AS}{n}/';p=prin(t);p.inputs['Specular IOR Level'].default_value=spec
    c=N(t,'TexCoord');mp=N(t,'Mapping');mp.inputs['Scale'].default_value=(1/sc,)*3;t.links.new(c.outputs[coord],mp.inputs[0])
    def im(k,col=False):
        f=next((b+k+e for e in('.jpg','.png') if os.path.exists(b+k+e)),None)
        if not f:return None
        i=N(t,'TexImage');i.image=D.images.load(f,check_existing=True);i.image.colorspace_settings.name='sRGB' if col else 'Non-Color'
        if box:i.projection='BOX';i.projection_blend=.3
        t.links.new(mp.outputs[0],i.inputs[0]);return i
    d=im('diff',True);col=d.outputs[0]
    if tint or wet:
        h=N(t,'HueSaturation');h.inputs['Value'].default_value=1-.45*wet;h.inputs['Saturation'].default_value=1+.25*wet;t.links.new(col,h.inputs['Color']);col=h.outputs[0]
        if tint:
            x=N(t,'Mix',data_type='RGBA',blend_type='MULTIPLY');x.inputs[0].default_value=1;x.inputs[7].default_value=(*tint,1);t.links.new(col,x.inputs[6]);col=x.outputs[2]
    t.links.new(col,p.inputs['Base Color']);r=im('rough')
    if r:
        q=N(t,'Math',operation='MULTIPLY_ADD');q.inputs[1].default_value=1-.75*wet;q.inputs[2].default_value=rough;t.links.new(r.outputs[0],q.inputs[0]);t.links.new(q.outputs[0],p.inputs['Roughness'])
    k=im('nor')
    if k and nor:
        if box:   # 箱投影では法線マップが使えないので高さで代用
            t.nodes.remove(k)
        else:
            z=N(t,'NormalMap');z.inputs[0].default_value=nor;t.links.new(k.outputs[0],z.inputs['Color']);t.links.new(z.outputs[0],p.inputs['Normal'])
    h=im('disp')
    if h and box:
        z=N(t,'Bump');z.inputs['Strength'].default_value=.6*nor;z.inputs['Distance'].default_value=.03*sc;t.links.new(h.outputs[0],z.inputs['Height']);t.links.new(z.outputs[0],p.inputs['Normal'])
    if h and disp:
        q=N(t,'Displacement');q.inputs['Scale'].default_value=disp;q.inputs['Midlevel'].default_value=mid;t.links.new(h.outputs[0],q.inputs['Height']);t.links.new(q.outputs[0],o.inputs['Displacement']);m.displacement_method='BOTH'
    t.links.new(p.outputs[0],o.inputs[0]);m['p']=p.name;return m
def glass(name='glass',ior=1.45,col=(1,1,1),rough=0,shadow=True,abs_=None,dens=0):
    m,t,o=nt(name);g=N(t,'BsdfGlass',IOR=ior,Roughness=rough);g.inputs[0].default_value=(*col,1);s=g.outputs[0]
    if shadow: # 影を通す（コースティクスの代わり）
        l=N(t,'LightPath');x=N(t,'MixShader');tr=N(t,'BsdfTransparent');tr.inputs[0].default_value=(*[.93*c for c in col],1);a=N(t,'Math',operation='MAXIMUM');t.links.new(l.outputs['Is Shadow Ray'],a.inputs[0]);t.links.new(l.outputs['Is Diffuse Ray'],a.inputs[1]);t.links.new(a.outputs[0],x.inputs[0]);t.links.new(s,x.inputs[1]);t.links.new(tr.outputs[0],x.inputs[2]);s=x.outputs[0]
    t.links.new(s,o.inputs[0])
    if abs_:
        v=N(t,'VolumeAbsorption',Density=dens);v.inputs[0].default_value=(*abs_,1);t.links.new(v.outputs[0],o.inputs['Volume'])
    return m
def mesh(name,V,F,mat=None,smooth=True):
    m=D.meshes.new(name);m.from_pydata(V,[],F);m.update();o=D.objects.new(name,m);C.scene.collection.objects.link(o)
    if smooth:m.shade_smooth()
    if mat:m.materials.append(mat)
    return o
def lathe(name,prof,mat=None,seg=128):
    V=[];F=[];n=len(prof)
    for i in range(seg):
        a=2*math.pi*i/seg;V+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for i in range(seg):
        j=(i+1)%seg
        for k in range(n-1):F.append((i*n+k,j*n+k,j*n+k+1,i*n+k+1))
    o=mesh(name,V,F,mat);import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-6);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(o.data);b.free();o.data.shade_smooth();return o
def grid(name,sx,sy,nx,ny,mat=None,f=None,loc=(0,0,0)):
    V=[];F=[]
    for j in range(ny+1):
        for i in range(nx+1):
            x=(i/nx-.5)*sx;y=(j/ny-.5)*sy;V.append((x+loc[0],y+loc[1],loc[2]+(f(x+loc[0],y+loc[1]) if f else 0)))
    for j in range(ny):
        for i in range(nx):a=j*(nx+1)+i;F.append((a,a+1,a+nx+2,a+nx+1))
    o=mesh(name,V,F,mat);return o
def ico(name,r,sub=4,mat=None,f=None,loc=(0,0,0)):
    import bmesh;b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=sub,radius=r)
    if f:
        for v in b.verts:v.co=f(v.co)
    m=D.meshes.new(name);b.to_mesh(m);b.free();m.shade_smooth();o=D.objects.new(name,m);C.scene.collection.objects.link(o);o.location=loc
    if mat:m.materials.append(mat)
    return o
def subd(o,l,dice=False):
    s=o.modifiers.new('s','SUBSURF');s.subdivision_type='SIMPLE';s.levels=0;s.render_levels=l;return o
GLOSS=True
def gloss(v):
    global GLOSS;GLOSS=v
def light(kind,loc,to,e,size=1,col=(1,1,1),spread=None):
    l=D.lights.new('l',kind);l.energy=e;l.color=col
    if kind=='AREA':
        l.size=size
        if spread:l.spread=math.radians(spread)
    elif kind=='SUN':l.angle=math.radians(size)
    elif kind=='SPOT':l.spot_size=math.radians(size);l.shadow_soft_size=.05
    else:l.shadow_soft_size=size
    o=D.objects.new('l',l);C.scene.collection.objects.link(o);o.visible_glossy=kind!='AREA' or GLOSS;o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def cam():
    c=D.cameras.new('c');o=D.objects.new('c',c);C.scene.collection.objects.link(o);C.scene.camera=o;c.clip_start=.001;c.clip_end=20000;c.sensor_width=36;return o
def lp(a,b,u):return tuple(x+(y-x)*u for x,y in zip(a,b))
def setcam(o,q):
    # q: loc,to,lens,fstop,focus(None=to までの距離),roll
    loc,to=Vector(q['loc']),Vector(q['to']);o.location=loc;R=(to-loc).to_track_quat('-Z','Y').to_matrix().to_4x4()@Matrix.Rotation(q.get('roll',0),4,'Z');o.matrix_world=Matrix.Translation(loc)@R
    o.data.lens=q.get('lens',50);f=q.get('fstop');o.data.dof.use_dof=bool(f)
    if f:o.data.dof.aperture_fstop=f;o.data.dof.focus_distance=q.get('focus') or (to-loc).length
def move(a,b):
    ks=set(a)|set(b);return lambda u:{k:(lp(a.get(k,b.get(k)),b.get(k,a.get(k)),u) if isinstance(a.get(k,b.get(k)),(tuple,list)) else (a.get(k,b.get(k))+(b.get(k,a.get(k))-a.get(k,b.get(k)))*u if a.get(k,b.get(k)) is not None else None)) for k in ks}
def shoot(scene,cuts,spp=64,exposure=0):
    """cuts: {名前: dict(cam=u->q, keys=止まった場面の鍵コマ数(既定4), anim=True と nk=コマ数(動く場面), spp, exp, pre=関数(u,k), um=コマ番号→u, vcam=縦用のcam)}
    引数: なし=本番  -t 縮尺 [-u .2,.8]=試し描き t/名前_NN.jpg  -c 名前,..=その素材だけ  -v=縦（素材名+v。-c か vcam のある物だけ）  -one=1枚だけ高画質 key/名前_one.jpg"""
    a=sys.argv;T=float(a[a.index('-t')+1]) if '-t' in a else 0;only=a[a.index('-c')+1].split(',') if '-c' in a else None;us=[float(x) for x in a[a.index('-u')+1].split(',')] if '-u' in a else [.5]
    s=C.scene;o=cam();s.render.resolution_x,s.render.resolution_y=(1080,1920) if VERT else (1920,1080);ONE='-one' in a
    if ONE:T=1.0;os.environ.setdefault('SPP','64')
    os.makedirs(PROJ+'t',exist_ok=True);os.makedirs(OUT,exist_ok=True);s.view_settings.exposure=exposure
    for x in cuts:
        c=dict(cuts[x])
        if only and x not in only:continue
        if VERT:
            if not only and 'vcam' not in c:continue
            c['cam']=c.get('vcam',c['cam']);x=x+'v'
        an=bool(c.get('anim'));nk=c.get('nk',48) if an else c.get('keys',4);w=float(os.environ.get('PHOTO_AW','.5')) if an else float(os.environ.get('PHOTO_W','.667'));s.cycles.samples=min(c.get('spp',spp),12 if an else int(os.environ.get('PHOTO_SPP','18')));s.render.resolution_percentage=int(100*(T or w));s.view_settings.exposure=c.get('exp',exposure)
        if T:
            s.cycles.samples=int(os.environ.get('SPP',s.cycles.samples));s.render.image_settings.quality=98
            for u in us:
                setcam(o,c['cam'](u));c.get('pre',lambda u,k:0)(u,0);t=time.time();s.render.image_settings.media_type='IMAGE';s.render.image_settings.file_format='JPEG';s.render.filepath=f'{OUT}{x}_one.jpg' if ONE else f'{PROJ}t/{x}_{int(u*100):02d}.jpg';sys.stdout.flush();bpy.ops.render.render(write_still=True);print('T',x,u,round(time.time()-t,1),flush=True)
            continue
        d=OUT+x;os.makedirs(d,exist_ok=True);meta=dict(nk=nk,k=[],anim=bool(c.get('anim')))
        for k in range(nk):
            u=k/max(1,nk-1);q=c['cam'](u);setcam(o,q);C.view_layer.update();meta['k'].append(dict(m=[list(r) for r in o.matrix_world],lens=o.data.lens))
        n=241;meta['p']=[]
        for k in range(n):q=c['cam'](k/(n-1));setcam(o,q);C.view_layer.update();meta['p'].append(dict(m=[list(r) for r in o.matrix_world],lens=o.data.lens))
        json.dump(meta,open(d+'/cam.json','w'))
        for k in range(nk):
            f=f'{d}/{k:04d}'
            if any(os.path.exists(f+e) for e in('.png','.jpg')) and (c.get('anim') or any(os.path.exists(f+e) for e in('.npy','.npz'))):continue
            u=c['um'](k) if 'um' in c else k/max(1,nk-1);setcam(o,c['cam'](u));c.get('pre',lambda u,k:0)(u,k);t=time.time();I=s.render.image_settings;ex=not c.get('anim')
            if ex:I.media_type='MULTI_LAYER_IMAGE';I.file_format='OPEN_EXR_MULTILAYER';I.color_depth='32';I.exr_codec='ZIP';s.render.filepath=f+'.t.exr'
            bpy.ops.render.render(write_still=ex);R=D.images['Render Result']
            if ex:
                import OpenEXR,numpy as np
                v=next(ch.pixels for p in OpenEXR.File(f+'.t.exr').parts for q,ch in p.channels.items() if 'Depth' in q);np.save(f+'.t.npy',np.asarray(v,np.float32).reshape(v.shape[0],v.shape[1],-1)[:,:,0]);os.remove(f+'.t.exr');os.rename(f+'.t.npy',f+'.npy')
            I.media_type='IMAGE';I.file_format='PNG';I.color_mode='RGB';I.color_depth='16' if ex else '8';I.compression=10;R.save_render(f+'.t.png');os.rename(f+'.t.png',f+'.png')
            if k<3 or k%20==0:print(x,k,nk,round(time.time()-t,1),flush=True)
