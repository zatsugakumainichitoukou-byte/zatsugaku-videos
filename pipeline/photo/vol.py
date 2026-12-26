import ctypes as ct,numpy as np,cv2,sys,os,math,time
L=ct.CDLL(os.path.dirname(os.path.abspath(__file__))+'/fx.so');F=ct.POINTER(ct.c_float);p=lambda a:a.ctypes.data_as(F)
def holes(g): # 円盤のふちに出る黒い点を、まわりの色でうめる
    y=g.mean(2);c=cv2.morphologyEx(y,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8));m=((c-y)>.018*c+.004).astype(np.float32);m=cv2.dilate(m,np.ones((3,3),np.uint8));w=1-m;k=(0,0);G=cv2.GaussianBlur(cv2.morphologyEx(cv2.medianBlur(g.astype(np.float32),5),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)),k,2.5);b=(cv2.GaussianBlur(g*w[...,None],k,2.2)+.06*G)/(cv2.GaussianBlur(w,k,2.2)+.06)[...,None];m=cv2.GaussianBlur(m,k,.6)[...,None];return g*(1-m)+b*m
def look(loc,to,roll=0):
    f=np.array(to,float)-loc;f/=np.linalg.norm(f);r=np.cross(f,(0,0,1));r/=np.linalg.norm(r);u=np.cross(r,f);c,s=math.cos(roll),math.sin(roll);r,u=r*c+u*s,u*c-r*s;return np.stack([r,u,-f],1).astype(np.float32)
def aces(x):x=x*.62;return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
E=lambda a,b,u:tuple(x+(y-x)*u for x,y in zip(a,b))
PROJ=os.environ.get('PHOTO_PROJ',os.getcwd()).rstrip('/')+'/'  # 場面は作品の vols.py の SH（mode 0=雲 1=星雲 2=生まれたての太陽と円盤）
sys.path.insert(0,PROJ)
if os.path.exists(PROJ+'vols.py'):from vols import SH
if __name__=='__main__':
    L.vinit();T='-t' in sys.argv;VT='-v' in sys.argv;VS='v' if VT else '';W,H=(576,324) if T else (1152,648)
    for n in sys.argv[1].split(','):
        if SH[n][0]==2 and not T:W,H=768,432
        elif not T:W,H=1152,648
        else:W,H=576,324
        if VT:W,H=H,W
        m,cov,sun,cam,tf,N,ex=SH[n];d=f'{PROJ}key/{n}{VS}';os.makedirs(d,exist_ok=True)
        for k in ([N//4,N*3//4] if T else range(N)):
            f=f'{d}/{k:04d}.png'
            if not T and (os.path.exists(f) or os.path.exists(f[:-4]+'.jpg')):continue
            u=k/(N-1);loc,to,lens=cam(u);o=np.zeros((H,W,3),np.float32);a=np.array(loc,np.float32);R=look(loc,to);S=np.array(sun,np.float32);t0=time.time();c=cov
            if m==2:c=.10+.95*min(1,max(0,(u-.22)/.4))**1.6
            sp=4 if m==0 else 2
            L.vol(m,ct.c_float(tf(u)),ct.c_float(c),p(a),p(R),ct.c_float(lens/36*max(W,H)),p(S),W,H,k+1,p(o))
            o=o.copy();
            if m==2 or m==1: # 星のにじみ
                b=cv2.GaussianBlur(np.minimum(o,12),(0,0),W/160);o+=b*(.10 if m==1 else .22)
            g=aces(o*ex).astype(np.float32);g=(g*65535).astype(np.uint16)
            q=cv2.bilateralFilter((g/65535).astype(np.float32),5,.05,1.4) if m==0 else (g/65535).astype(np.float32)
            if m==2:q=holes(q)
            im=(np.clip(q,0,1)*255+.5).astype(np.uint8)[:,:,::-1]
            if T:cv2.imwrite(f'{PROJ}t/{n}_{k}.jpg',im);print(n,k,round(time.time()-t0,1),flush=True)
            else:
                cv2.imwrite(f+'.t.png',im,[1,1]);os.rename(f+'.t.png',f)
                if k%30==0:print(n,k,N,round(time.time()-t0,1),flush=True)
