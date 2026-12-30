# 国土地理院の標高タイル（dem_png）→ 富士山まわりの高さの格子。出典の表記「国土地理院 標高タイル」が必要
# ~/photo_as/dem/in.npy（中心±18km・12.5m）と out.npy（±130km・125m）。x=東 y=北 [km]、行0が南
import os,io,math,numpy as np,urllib.request,concurrent.futures as cf,sys
from PIL import Image
LA,LO=35.3606,138.7274;P=os.path.expanduser('~/photo_as/dem/');os.makedirs(P,exist_ok=True)
def tile(z,x,y):
    f=f'{P}{z}_{x}_{y}.npy'
    if os.path.exists(f):return np.load(f)
    try:
        d=urllib.request.urlopen(f'https://cyberjapandata.gsi.go.jp/xyz/dem_png/{z}/{x}/{y}.png',timeout=60).read();a=np.asarray(Image.open(io.BytesIO(d)).convert('RGB')).astype(np.int64);v=a[...,0]*65536+a[...,1]*256+a[...,2];h=np.where(v==2**23,0,np.where(v>2**23,v-2**24,v)*.01).astype(np.float32)
    except urllib.error.HTTPError as e:
        if e.code!=404:raise
        h=np.zeros((256,256),np.float32)
    np.save(f,h);return h
def grid(R,n,z):
    s=np.linspace(-R,R,n);X,Y=np.meshgrid(s,s);la=LA+Y/110.95;lo=LO+X/(111.32*math.cos(math.radians(LA)));N=2**z*256;px=(lo+180)/360*N;r=np.radians(la);py=(1-np.log(np.tan(r)+1/np.cos(r))/math.pi)/2*N
    x0,x1,y0,y1=int(px.min()//256),int(px.max()//256),int(py.min()//256),int(py.max()//256);T=[(z,x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)];print(len(T),'tiles')
    with cf.ThreadPoolExecutor(8) as e:A=list(e.map(lambda t:tile(*t),T))
    W=x1-x0+1;M=np.zeros(((y1-y0+1)*256,W*256),np.float32)
    for i,a in enumerate(A):M[(i//W)*256:(i//W+1)*256,(i%W)*256:(i%W+1)*256]=a
    import cv2;return cv2.remap(M,(px-x0*256-.5).astype(np.float32),(py-y0*256-.5).astype(np.float32),cv2.INTER_CUBIC)/1000
if __name__=='__main__':
    np.save(P+'in.npy',grid(18,2881,14));np.save(P+'out.npy',grid(130,2881,10))
    for k in('in','out'):a=np.load(P+k+'.npy');print(k,a.shape,a.max(),a.min(),np.unravel_index(a.argmax(),a.shape))
