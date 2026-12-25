import numpy as np,subprocess,os,urllib.request
SR=48000;NM=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B']
B='https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/'
_c={}
def raw(ins,m):
    k=(ins,m)
    if k in _c:return _c[k]
    n=NM[m%12]+str(m//12-1);f=f'sf/{ins}_{n}.mp3'
    if not os.path.exists(f):
        for i in range(4):
            try:
                d=urllib.request.urlopen(f'{B}{ins}-mp3/{n}.mp3',timeout=30).read();open(f,'wb').write(d);break
            except Exception as e:err=e
        else:raise err
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
    i=np.argmax(np.abs(a).max(1)>.004);_c[k]=a[i:];return _c[k]
