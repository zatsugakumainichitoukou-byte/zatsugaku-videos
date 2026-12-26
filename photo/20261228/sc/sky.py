import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('kloofendal_48d_partly_cloudy_puresky','8k',1.0,rot=0)
shoot('b',dict(b3=dict(cam=move(dict(loc=(0,0,0),to=(.35,1,.42),lens=30),dict(loc=(0,0,0),to=(.62,1,.36),lens=30)),keys=3),b5=dict(cam=move(dict(loc=(0,0,0),to=(-1,.2,.45),lens=30),dict(loc=(0,0,0),to=(-1,-.1,.34),lens=30)),keys=3)),spp=8)
