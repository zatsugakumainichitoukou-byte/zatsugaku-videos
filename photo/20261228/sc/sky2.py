import sys,os;sys.path.insert(0,os.environ['PHOTO_LIB'])
from mz import *
s=reset();hdri('kloofendal_overcast_puresky','4k',.62,rot=0)
shoot('b',dict(b7=dict(exp=-.5,cam=move(dict(loc=(0,0,0),to=(.2,1,.55),lens=26),dict(loc=(0,0,0),to=(.35,1,.35),lens=26)),keys=3)),spp=8)
