import sys,base64,cv2,numpy as np,http.server,threading,time,json,subprocess,os,socket
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='/home/claude/deep',**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
tl={l['id']:l for l in json.load(open('tl.json'))['lines']}
def tt(a):
    if a[0].isdigit():return float(a)
    k,_,o=a.partition('+');e=k.endswith('$');k=k.rstrip('$');return tl[k]['t']+(tl[k]['dur'] if e else 0)+float(o or 0)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.on('console',lambda m:print(m.text[:1200]) if 'GL Driver' not in m.text and '404' not in m.text else None);g.on('pageerror',lambda m:print('ERR',str(m)[:900]));g.goto(f'http://127.0.0.1:{sv.server_address[1]}/film.html'+('?v=1' if sys.argv[1][0]=='v' else ''));g.wait_for_function('window.ready',timeout=120000)
    if sys.argv[1]=='vstill':
        im=[];n=sys.argv[3];V=json.load(open('vt.json'))[n];T=[l['t']+l['dur']*f for l in V['lines'] for f in((.02,.75) if len(l['cap'])>14 else (.5,))]
        for t in T:im.append(cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate(f"drawV({t},'{n}')").split(',')[1]),np.uint8),1),(270,480),interpolation=cv2.INTER_AREA))
        while len(im)%7:im.append(im[0]*0)
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(im[i:i+7]) for i in range(0,len(im),7)]),[1,88])
    elif sys.argv[1]=='vseg':
        n,o,a,z=sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]);tmp=f'seg/{o}.tmp.mp4'
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-g','60',tmp],stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(base64.b64decode(g.evaluate(f"drawV({i/30},'{n}')").split(',')[1]))
        f.stdin.close();assert f.wait()==0;os.rename(tmp,f'seg/{o}.mp4')
    elif sys.argv[1]=='still':
        im=[];c=int(sys.argv[3])
        for a in sys.argv[4:]:
            t=tt(a);s=time.time();i=cv2.imdecode(np.frombuffer(base64.b64decode(g.evaluate(f'draw({t})').split(',')[1]),np.uint8),1);dt=time.time()-s;i=cv2.resize(i,(1920//c,1080//c),interpolation=cv2.INTER_AREA);cv2.putText(i,f'{a} {t:.1f} {dt*1000:.0f}ms',(8,16),0,.45,(255,255,255),1);im.append(i)
        while len(im)%c:im.append(im[0]*0)
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(im[i:i+c]) for i in range(0,len(im),c)]),[1,88])
    else:
        n,a,z=sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);tmp=f'seg/{n}.tmp.mp4'
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-g','60',tmp],stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(base64.b64decode(g.evaluate(f'draw({i/30})').split(',')[1]))
        f.stdin.close();assert f.wait()==0;os.rename(tmp,f'seg/{n}.mp4')
