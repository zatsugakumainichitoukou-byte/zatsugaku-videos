#!/usr/bin/env python3
"""実写風の動画（3DCG）を作る道具。使い方は PHOTO.md
photo.py setup                     道具を入れる（Blender・フォント・音の道具・声の道具）
photo.py assets D                  D/assets.txt の無料素材（Poly Haven・CC0）を取る
photo.py run D sc/xx.py [引数…]    場面を描く（引数は mz.shoot の説明。-t .3 で試し描き、-v で縦）
photo.py vol D 名前,.. [-t] [-v]   雲・星雲・太陽の円盤（D/vols.py）
photo.py queue D [番号]            D/queue.txt を上から順に描く（1行1つ。止まっても続きから）
photo.py time D [cut]              時刻表
photo.py still D cut [素材や番号]  静止画の一覧 t/sheet_<cut>.jpg
photo.py comp D cut                映像を合成（seg_<cut>/。できた分は飛ばす）
photo.py mix D cut                 音
photo.py finish D cut              1本にまとめて out/ へ（98MB未満。長さも確認）
photo.py save D / load D           途中経過を wip ブランチへ保存／戻す
"""
import sys,os,subprocess as sp,glob,re,json,math
LIB=os.path.dirname(os.path.abspath(__file__));REPO=os.path.dirname(os.path.dirname(LIB));A=sys.argv[1:]
def sh(*a,**k):return sp.run([str(x) for x in a],check=k.pop('check',True),**k)
def env(D,cut=None):
    e=dict(os.environ,PHOTO_LIB=LIB,PHOTO_PROJ=D)
    if cut:e['PHOTO_CUT']=cut
    return e
if not A:print(__doc__);sys.exit()
c=A[0]
if c=='setup':
    sh(sys.executable,'-m','pip','install','--break-system-packages','-q','bpy','OpenEXR','opencv-python-headless','scipy','pillow','numpy')
    sh('gcc','-O3','-march=native','-ffast-math','-fopenmp','-shared','-fPIC',LIB+'/fx.c','-o',LIB+'/fx.so','-lm')
    if not os.path.exists('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'):print('注意: Notoの明朝フォントが無い。fonts-noto-cjk を入れる')
    if not os.path.exists(os.path.expanduser('~/.film_venv/bin/qwen-tts')) and not os.path.isdir(os.path.expanduser('~/.film_venv')):
        v=os.path.expanduser('~/.film_venv');sh(sys.executable,'-m','venv',v);sh(v+'/bin/pip','install','-q','torch','torchaudio','--index-url','https://download.pytorch.org/whl/cpu');sh(v+'/bin/pip','install','-q','qwen-tts','faster-whisper')
    print('準備できた');sys.exit()
D=os.path.abspath(A[1]).rstrip('/');os.makedirs(D+'/t',exist_ok=True);R=A[2:]
if c=='assets':
    a=os.path.expanduser(os.environ.get('PHOTO_ASSETS','~/photo_as'));os.makedirs(a,exist_ok=True);sh(sys.executable,LIB+'/get.py',D+'/assets.txt',env=dict(os.environ,PHOTO_ASSETS=a))
elif c=='run':
    p=sp.Popen([sys.executable]+R,cwd=D,env=env(D),stdout=sp.PIPE,stderr=sp.STDOUT,text=True)
    for l in p.stdout:
        if not re.search(r'CUEW|^Fra|^Saved|^\s*$|^\d\d:\d\d',l):print(l,end='',flush=True)
    sys.exit(p.wait())
elif c=='vol':sh(sys.executable,LIB+'/vol.py',*R,cwd=D,env=env(D))
elif c=='queue':
    import time
    for l in open(D+'/queue.txt'):
        l=l.split('#')[0].split()
        if l:print('==',*l,time.strftime('%T'),flush=True);sh(sys.executable,__file__,l[0],D,*l[1:],check=False)
    print('ALLDONE',time.strftime('%T'),flush=True)
elif c=='time':
    for k in R or ['long']:print('---',k);sh(sys.executable,LIB+'/comp.py','-time',env=env(D,k))
elif c=='still':
    cut=R[0]
    for f in glob.glob(f'{D}/t/{cut}_*.jpg'):os.remove(f)
    sh(sys.executable,LIB+'/comp.py',*( [R[1]] if len(R)>1 else []),'-s','-2',env=env(D,cut))
    F=sorted(glob.glob(f'{D}/t/{cut}_*.jpg'))
    for n in range(0,len(F),32):sh('montage',*F[n:n+32],'-tile','8x' if cut!='long' else '6x','-resize','240x' if cut!='long' else '320x','-geometry','+3+3',f'{D}/t/sheet_{cut}{n//32 or ""}.jpg')
    print(len(F),'枚 → t/sheet_'+cut+'*.jpg')
elif c=='comp':
    cut=R[0];t=sp.run([sys.executable,LIB+'/comp.py','-time'],env=env(D,cut),capture_output=True,text=True).stdout.strip().split('\n');n=len(t)-1
    P=[sp.Popen([sys.executable,LIB+'/comp.py',','.join(str(i) for i in range(j,n,2))],env=dict(env(D,cut),OMP_NUM_THREADS='1')) for j in(0,1) if j<n]
    if any(p.wait() for p in P):sys.exit('合成で失敗')
elif c=='mix':sh(sys.executable,LIB+'/mix.py',env=env(D,R[0]))
elif c=='finish':
    cut=R[0];ymd=os.path.basename(D);S=sorted(glob.glob(f'{D}/seg_{cut}/??.mp4'));os.makedirs(D+'/out',exist_ok=True);L=f'{D}/seg_{cut}/list.txt';open(L,'w').write(''.join(f"file '{s}'\n" for s in S))
    full=f'{D}/out/full_{cut}.mp4';sh('ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',L,'-i',f'{D}/audio_{cut}.m4a','-c','copy','-map','0:v','-map','1:a','-movflags','+faststart',full)
    d=float(sp.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',full],capture_output=True,text=True).stdout);out=f'{D}/out/{ymd}_{cut}.mp4';mb=os.path.getsize(full)/1e6
    if mb<90:os.replace(full,out)
    else:
        br=int(88e6*8/d/1000-165);X=['-c:v','libx264','-preset','fast','-b:v',f'{br}k','-maxrate',f'{br*3.5:.0f}k','-bufsize',f'{br*7}k','-pix_fmt','yuv420p','-vf','hqdn3d=1.2:1:3:3','-passlogfile',D+'/out/pass']
        sh('ffmpeg','-y','-loglevel','error','-i',full,*X,'-pass','1','-an','-f','mp4','/dev/null');sh('ffmpeg','-y','-loglevel','error','-i',full,*X,'-pass','2','-c:a','aac','-b:a','160k','-movflags','+faststart',out)
    mb=os.path.getsize(out)/1e6;ng=[]
    if mb>=98:ng.append('98MB以上')
    if cut=='long' and d<480:ng.append('8分未満')
    if cut=='tiktok' and d<61:ng.append('61秒未満')
    if cut.startswith('short') and d>=60:ng.append('60秒以上')
    print(out,f'{d:.1f}秒 {mb:.1f}MB',' / '.join(ng) or 'OK')
elif c in('save','load'):
    ymd=os.path.basename(D);br='wip-photo-'+ymd;W=os.path.expanduser('~/wip_'+ymd);url=sp.run(['git','-C',REPO,'remote','get-url','origin'],capture_output=True,text=True).stdout.strip()
    if c=='save':
        import cv2,numpy as np
        if not os.path.isdir(W+'/.git'):
            os.makedirs(W,exist_ok=True);sh('git','init','-q',W);sh('git','-C',W,'remote','add','origin',url);sh('git','-C',W,'checkout','-q','--orphan',br)
        for r in ('key','voice'):
            for f in glob.glob(f'{D}/{r}/**/*',recursive=True):
                if os.path.isdir(f) or '.t.' in f or os.path.exists(os.path.dirname(f)+'/.nosave'):continue
                o=f'{W}/{os.path.relpath(f,D)}';e=os.path.splitext(f)[1];o2={'.png':o[:-4]+'.jpg','.npy':o[:-4]+'.npz','.wav':o[:-4]+'.flac'}.get(e,o)
                if os.path.exists(o2) and os.path.getmtime(o2)>=os.path.getmtime(f):continue
                os.makedirs(os.path.dirname(o2),exist_ok=True)
                if e=='.png':
                    I=cv2.imread(f,-1);cv2.imwrite(o2,(I>>8).astype('uint8') if I.dtype!='uint8' else I,[1,95])
                elif e=='.npy':z=np.load(f);np.savez_compressed(o2,z=np.minimum(z[::2,::2],6e4).astype('float16'))
                elif e=='.wav':sh('ffmpeg','-y','-loglevel','error','-i',f,o2)
                else:sh('cp',f,o2)
        sh('git','-C',W,'add','-A');sp.run(['git','-C',W,'-c','user.name=Claude','-c','user.email=noreply@anthropic.com','commit','-qm','wip']);sh('git','-C',W,'push','-q','-f','origin',br);print('保存した',br,sp.run(['du','-sh',W],capture_output=True,text=True).stdout.split()[0])
    else:
        r=sp.run(['git','clone','-q','--depth','1','-b',br,url,W])
        if r.returncode:sys.exit('途中経過はまだ無い: '+br)
        for f in glob.glob(W+'/**/*',recursive=True):
            if os.path.isdir(f):continue
            o=f'{D}/{os.path.relpath(f,W)}';os.makedirs(os.path.dirname(o),exist_ok=True)
            if f.endswith('.flac'):
                if not os.path.exists(o[:-5]+'.wav'):sh('ffmpeg','-y','-loglevel','error','-i',f,o[:-5]+'.wav')
            elif not os.path.exists(o):sh('cp',f,o)
        print('戻した',br)
else:print(__doc__)
