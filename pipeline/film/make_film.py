#!/usr/bin/env python3
# 映画版の動画づくり。使い方は FILM.md。  python3 pipeline/film/make_film.py <命令> anime/YYYYMMDD [引数]
import sys,os,json,subprocess,re,time,base64,hashlib,shutil
HERE=os.path.dirname(os.path.abspath(__file__));SR=48000
def run(c,**k):
    r=subprocess.run(c,capture_output=True,text=True,**k)
    if r.returncode:raise SystemExit(' '.join(map(str,c[:6]))+'\n'+r.stderr[-1800:])
    return r.stdout
def setup():
    if not os.path.exists(HERE+'/node_modules/three'):run(['npm','i','--no-audit','--no-fund'],cwd=HERE)
    v=os.path.expanduser('~/.film_venv')
    if not os.path.exists(v+'/bin/qwen-tts-demo') and not os.path.isdir('/home/claude/ext/qwen/v'):
        run([sys.executable,'-m','venv',v]);run([v+'/bin/pip','install','-q','qwen-tts']);
    try:import scipy,cv2,playwright
    except ImportError:run([sys.executable,'-m','pip','install','--break-system-packages','-q','scipy','opencv-python-headless','playwright','numpy'])
VENV=lambda:next(p for p in('/home/claude/ext/qwen/v/bin/python',os.path.expanduser('~/.film_venv/bin/python')) if os.path.exists(p))
class P:
    def __init__(s,d):
        s.d=os.path.abspath(d);s.w=s.d+'/work';os.makedirs(s.w+'/voice',exist_ok=True);os.makedirs(s.w+'/seg',exist_ok=True);s.j=json.load(open(s.d+'/film.json'));s.day=os.path.basename(s.d)
def wavname(p,who,say):
    v=p.j['voices'][who];return f"{p.w}/voice/{v}_{hashlib.md5(say.encode()).hexdigest()[:10]}.wav"
def alllines(p):
    for l in p.j['lines']:yield l
    for v in p.j.get('verticals',{}).values():
        for l in v['lines']:yield l
def voice(p):
    V=json.load(open(HERE+'/voices/voices.json'));J={}
    for l in alllines(p):
        f=wavname(p,l['who'],l['say']);J[f]=dict(id=l['id'],v=p.j['voices'][l['who']],out=f,text=l['say'],seed=l.get('seed',1),lang=V[p.j['voices'][l['who']]].get('lang','Japanese'))
    json.dump(dict(ref={k:[f'{HERE}/voices/{k}.flac',V[k]['text']] for k in V},jobs=list(J.values())),open(p.w+'/jobs.json','w'),ensure_ascii=False)
    subprocess.run([VENV(),HERE+'/tts.py',p.w+'/jobs.json'],check=True)
def rd(f):
    import numpy as np
    a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32);i=np.where(np.abs(a)>.012)[0]
    return a[max(0,i[0]-1200):i[-1]+3000]
def env(a,n,t,e):
    import numpy as np
    v=[float(np.sqrt((a[i*1600:(i+1)*1600]**2).mean())) for i in range(len(a)//1600)];m=max(v or [1])
    for i,q in enumerate(v):
        k=int(t*30)+i
        if k<n:e[k]=min(1,q/m*1.15)
def timeline(p):
    import numpy as np
    def lay(L,t,gap0,vert):
        O=[]
        for k,l in enumerate(L):
            f=wavname(p,l['who'],l['say']);ok=os.path.exists(f);a=rd(f) if ok else None;d=len(a)/SR if ok else len(l['say'])*.145+.3
            o=dict(id=l['id'],who=l['who'],t=round(t,3),dur=round(d,3),cap=l.get('cap',l['say']),wav=f)
            if vert:o.update(cut=0 if k==0 else round(t-.1,3),at=l['at'],rate=l.get('rate',1),cam0=l['cam0'],cam1=l.get('cam1',l['cam0']))
            O.append(o);t+=d+l.get('after',gap0)+.1
        return O,t
    L,t=lay(p.j['lines'],p.j.get('start',1.2),.3,0);end=round(t+p.j.get('tail',4),2);E={}
    for l in L:
        e=E.setdefault(l['who'],np.zeros(int(end*30)+60))
        if os.path.exists(l['wav']):env(rd(l['wav']),len(e),l['t'],e)
    json.dump(dict(end=end,lines=L,envs={k:[round(float(x),2) for x in e] for k,e in E.items()}),open(p.w+'/tl.json','w'),ensure_ascii=False)
    print('本編',f'{end/60:.2f}分',' '.join(f"{l['id']}:{l['t']:.1f}" for l in L));VT={}
    for n,v in p.j.get('verticals',{}).items():
        O,t=lay(v['lines'],.12,.25,1);e=np.zeros(int((t+.3)*30)+60)
        for l in O:
            if os.path.exists(l['wav']) and l['who']!='N':env(rd(l['wav']),len(e),l['t'],e)
        VT[n]=dict(title=v['title'],lines=O,end=round(t+.25,2),env=[round(float(x),2) for x in e]);print(n,VT[n]['end'],'秒')
    json.dump(VT,open(p.w+'/vt.json','w'),ensure_ascii=False)
def bundle(p,out='f.b.js'):
    open(p.w+'/entry.js','w').write(f"globalThis.FILM_LANG='{p.j.get('lang','ja')}';import make from '{p.d}/film.js';import tl from '{p.w}/tl.json';import vt from '{p.w}/vt.json';import {{makeFilm}} from '{HERE}/stage.js';makeFilm({{tl,vt,make}});")
    e=dict(os.environ,NODE_PATH=HERE+'/node_modules');r=subprocess.run([HERE+'/node_modules/.bin/esbuild',p.w+'/entry.js','--bundle','--format=esm','--outfile='+p.w+'/'+out,'--log-level=error','--alias:film='+HERE],capture_output=True,text=True,env=e)
    if r.returncode:raise SystemExit(r.stderr[-3000:])
    open(p.w+'/'+out.replace('.js','.html'),'w').write(f'<meta charset="utf-8"><body style="margin:0"><script type="module" src="{out}"></script>')
class Page:
    def __init__(s,p,vert,b='f.b.js'):
        import http.server,threading;from playwright.sync_api import sync_playwright
        class Q(http.server.SimpleHTTPRequestHandler):
            def __init__(q,*a,**k):super().__init__(*a,directory=p.w,**k)
            def log_message(q,*a):pass
        s.sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=s.sv.serve_forever,daemon=True).start();s.pw=sync_playwright().start()
        exe=next((e for e in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(e)),None)
        s.b=s.pw.chromium.launch(executable_path=exe,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);s.g=s.b.new_page();s.err=[]
        s.g.on('console',lambda m:print(m.text[:1500]) if not re.search('GL Driver|404|willRead',m.text) else None);s.g.on('pageerror',lambda m:(print('エラー',str(m)[:1500]),s.err.append(1)))
        s.g.goto(f'http://127.0.0.1:{s.sv.server_address[1]}/{b.replace(".js",".html")}'+('?v=1' if vert else ''))
        try:s.g.wait_for_function('window.ready',timeout=120000)
        except Exception:raise SystemExit('ページが動きませんでした（上のエラーを直す）')
    def jpg(s,t,n=None):return base64.b64decode(s.g.evaluate(f"drawV({t},'{n}')" if n else f'draw({t})').split(',')[1])
def tt(p,a):
    if re.match(r'^[\d.]+$',a):return float(a)
    L={l['id']:l for l in json.load(open(p.w+'/tl.json'))['lines']};m=re.match(r'^([a-z][a-z0-9_]*)(\$?)([+-][\d.]+)?$',a,re.I);return L[m[1]]['t']+(L[m[1]]['dur'] if m[2] else 0)+float(m[3] or 0)
def sheet(im,f,c,lab):
    import cv2,numpy as np
    for i,l in zip(im,lab):cv2.putText(i,l,(8,18),0,.5,(0,0,0),3);cv2.putText(i,l,(8,18),0,.5,(255,255,255),1)
    while len(im)%c:im.append(im[0]*0)
    cv2.imwrite(f,np.vstack([np.hstack(im[i:i+c]) for i in range(0,len(im),c)]),[1,88]);print(f)
def still(p,ts,c=4,out=None):
    import cv2,numpy as np
    bundle(p);g=Page(p,0);tl=json.load(open(p.w+'/tl.json'))
    if not ts:ts=[f"{l['id']}+{l['dur']*.6:.1f}" for l in tl['lines']]
    if ts[0].startswith('every'):s=float(ts[0][5:]);ts=[str(round(x*s+.5,2)) for x in range(int(tl['end']/s))]
    im=[cv2.resize(cv2.imdecode(np.frombuffer(g.jpg(tt(p,a)),np.uint8),1),(1920//c,1080//c),interpolation=cv2.INTER_AREA) for a in ts]
    for k in range(0,len(im),24):sheet(im[k:k+24],(out or p.w+'/check.jpg').replace('.jpg',f'{k//24+1}.jpg'),c,ts[k:k+24])
def vstill(p,names):
    import cv2,numpy as np
    bundle(p);g=Page(p,1);VT=json.load(open(p.w+'/vt.json'))
    for n in names or VT:
        T=[l['t']+l['dur']*f for l in VT[n]['lines'] for f in((.02,.75) if len(l['cap'])>14 else(.5,))];sheet([cv2.resize(cv2.imdecode(np.frombuffer(g.jpg(t,n),np.uint8),1),(270,480),interpolation=cv2.INTER_AREA) for t in T],f'{p.w}/check_{n}.jpg',7,[f'{t:.1f}' for t in T])
def cam(p):
    import numpy as np
    bundle(p);g=Page(p,0);o=np.array(g.g.evaluate('path()'));v=np.linalg.norm(np.diff(o[:,:3],axis=0),axis=1)*30/o[1:,3];i=0;n=0
    while i<len(v):
        if v[i]>.9:
            j=i
            while j<len(v) and v[j]>.9:j+=1
            if j-i>1:print(f'速すぎるカメラ {i/30:.1f}〜{j/30:.1f}秒 {v[i:j].max():.2f}');n+=1
            i=j
        i+=1
    print('カメラの急な動き',n,'か所')
SEG=360
def seg(p,n,a,z,vert):
    out=f"{p.w}/seg/{n or 'long'}_{a:06d}.mp4"
    if os.path.exists(out):return
    g=Page(p,bool(n),'r.b.js');tmp=out[:-4]+'.tmp.mp4';f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-g','60',tmp],stdin=subprocess.PIPE)
    for i in range(a,z):f.stdin.write(g.jpg(i/30,n))
    f.stdin.close();assert f.wait()==0;os.rename(tmp,out)
def render(p,n=None,only=None):# 2つ並べて書き出す。途中で止まっても続きから。only=[秒,秒] でその範囲だけ描き直す
    bundle(p,'r.b.js');end=json.load(open(p.w+('/vt.json' if n else '/tl.json')));end=(end[n] if n else end)['end'];N=int(end*30);J=[(a,min(N,a+SEG)) for a in range(0,N,SEG)]
    for a,z in J:
        o=f"{p.w}/seg/{n or 'long'}_{a:06d}.mp4"
        if only and a/30<only[1] and z/30>only[0] and os.path.exists(o):os.remove(o)
    Q=[j for j in J if not os.path.exists(f"{p.w}/seg/{n or 'long'}_{j[0]:06d}.mp4")];R=[];t0=time.time();done=0;tot=len(Q)
    while Q or R:
        while Q and len(R)<2:
            a,z=Q.pop(0);R.append((subprocess.Popen([sys.executable,__file__,'_seg',p.d,n or '-',str(a),str(z)]),a,z,0))
        time.sleep(.5)
        for r in R[:]:
            c=r[0].poll()
            if c is None:continue
            R.remove(r)
            if c and r[3]<2:R.append((subprocess.Popen([sys.executable,__file__,'_seg',p.d,n or '-',str(r[1]),str(r[2])]),r[1],r[2],r[3]+1))
            elif c:raise SystemExit(f'{r[1]/30:.0f}秒の区間が3回失敗')
            else:done+=1;print(f'{n or "本編"} {done}/{tot} 残り約{(time.time()-t0)/done*(tot-done)/60:.0f}分',flush=True)
    l=p.w+f"/l_{n or 'long'}.txt";open(l,'w').write(''.join(f"file '{p.w}/seg/{n or 'long'}_{a:06d}.mp4'\n" for a,_ in J));run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',l,'-c','copy',f"{p.w}/{n or 'long'}_v.mp4"])
def finish(p,n=None):# 音を作って合わせ、投稿用に仕上げる
    import sound
    a=sound.mix(p,n);o=f"{p.w}/{p.day}_{n or 'long'}.mp4";v=f"{p.w}/{n or 'long'}_v.mp4";crf=22
    while 1:
        run(['ffmpeg','-y','-loglevel','error','-i',v,'-i',a,'-map','0:v','-map','1:a','-vf','hqdn3d=1.2:1:3:3','-c:v','libx264','-preset','veryfast','-crf',str(crf),'-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',o]);s=os.path.getsize(o)/1e6
        if s<98:break
        crf+=max(1,min(4,round((s/98-1)*5)))
    d=run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o]).strip();print(o,f'{float(d):.1f}秒 {s:.0f}MB crf{crf}')
def thumb(p,t):
    bundle(p);g=Page(p,0);open(p.w+'/t.jpg','wb').write(base64.b64decode(g.g.evaluate(f"(window.THUMB=1,draw({tt(p,t)},.95))").split(',')[1]));run(['ffmpeg','-y','-loglevel','error','-i',p.w+'/t.jpg','-vf','scale=1280:720','-frames:v','1',f'{p.w}/{p.day}_thumb.png']);print(f'{p.w}/{p.day}_thumb.png')
if __name__=='__main__':
    sys.path.insert(0,HERE);c=sys.argv[1]
    if c=='setup':setup();print('準備できた');sys.exit()
    p=P(sys.argv[2]);A=sys.argv[3:]
    if c=='voice':voice(p);timeline(p)
    elif c=='time':timeline(p)
    elif c=='still':still(p,A)
    elif c=='vstill':vstill(p,A)
    elif c=='cam':cam(p)
    elif c=='_seg':seg(p,None if A[0]=='-' else A[0],int(A[1]),int(A[2]),A[0]!='-')
    elif c=='render':
        for n in A or ['long']:render(p,None if n=='long' else n)
    elif c=='redo':render(p,None if A[0]=='long' else A[0],[float(A[1]),float(A[2])])
    elif c=='finish':
        for n in A or ['long']+list(p.j.get('verticals',{})):finish(p,None if n=='long' else n)
    elif c=='thumb':thumb(p,A[0])
    else:raise SystemExit('命令: setup voice time still vstill cam render redo finish thumb')
