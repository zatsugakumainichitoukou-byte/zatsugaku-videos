import shots,cv2,numpy as np
from land import sea,aim
p=(0,0,3.0);I=sea((p,aim(p,116.75,.36),380),el=.09,exp=.13,sat=1.3,warm=1.1,U=5,amp=.8,flat=.85,dk=70,W=1920,H=1080,spp=10,t=6,seed=5)
import sys;I=np.clip(I,0,1).astype(np.float32);q=np.maximum(cv2.GaussianBlur(I,(0,0),4)-.8,0);I=I+cv2.GaussianBlur(q,(0,0),28)*1.2+cv2.GaussianBlur(q,(0,0),90)*1.2
cv2.imwrite('t/thumb_src.png',(np.clip(I,0,1)*255).astype('uint8')[...,::-1])
