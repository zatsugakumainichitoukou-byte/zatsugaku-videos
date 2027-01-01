# 朝の空（太陽の高さごと）を全天図に焼く: AS/sky/<名前>.npy（1024x2048x3、上が天頂、左端が北→時計回り）
import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
import numpy as np
AZ=118.
for el in [float(a) for a in sys.argv[1].split(',')]:
    for alt in (0,3700):
        f=AS+f'sky/s{el:+.1f}_{alt}.npy'
        if os.path.exists(f):continue
        s=reset();w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=w.nodes.new('ShaderNodeBackground');k=w.nodes.new('ShaderNodeTexSky')
        k.sky_type='MULTIPLE_SCATTERING';k.sun_disc=False;k.sun_elevation=math.radians(el);k.sun_rotation=math.radians(AZ);k.altitude=alt;k.air_density=1.;k.aerosol_density=.9;k.ozone_density=1.4
        w.links.new(k.outputs[0],b.inputs[0]);w.links.new(b.outputs[0],o.inputs[0])
        c=cam();c.data.type='PANO';c.data.panorama_type='EQUIRECTANGULAR';c.rotation_euler=(math.pi/2,0,-math.pi) # 中央=南
        s.render.resolution_x,s.render.resolution_y=2048,1024;s.cycles.samples=1;s.cycles.use_denoising=False;s.cycles.pixel_filter_type='BOX';s.render.image_settings.media_type='IMAGE';s.render.image_settings.file_format='OPEN_EXR';s.render.image_settings.color_depth='32';s.render.filepath='/tmp/sky.exr';bpy.ops.render.render(write_still=True)
        import OpenEXR;E=OpenEXR.File('/tmp/sky.exr').parts[0].channels;I=next(iter(E.values())).pixels;np.save(f,np.asarray(I,np.float32)[:,:,:3]);print(f,I.shape,I[500,::256].mean(1),I[100].mean(0),flush=True)
