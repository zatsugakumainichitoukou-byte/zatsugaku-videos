#!/usr/bin/env python3
"""公開後の確認：YouTubeに実際に出た動画を、投稿元の動画と照らし合わせる（FFmpegとnumpyだけ。YouTubeの再生やダウンロードはしない）。
使い方: python3 pipeline/check_live.py [YYYYMMDD] [--out フォルダ] [--redo]
  日付を省くと、直近26時間に公開時刻が来た枠を全部見る。stats/live_check.json で「OK」になっている枠は飛ばす（--redo で見直す）。
調べること：公開されたか／投稿元の動画の検査（check_video）／YouTubeが公開動画から切り出した静止画3枚が投稿元の動画にあるか・絵が空っぽや真っ黒でないか。
終了コード: 0=異常なし / 1=異常か要確認あり / 2=調べられなかった枠あり"""
import sys,os,re,json,subprocess,urllib.request,urllib.error,datetime as dt
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE);import check_video as cv
JST=dt.timezone(dt.timedelta(hours=9));RAW='https://raw.githubusercontent.com/zatsugakumainichitoukou-byte/zatsugaku-videos/'
CH={'雑学太郎':('UC5btyvlkpQWNlyMhDj2I6Rg','2026-12-31','upload-{d}/{d}_{n}.mp4',[('17:30','short3'),('19:00','long'),('19:05','short'),('21:00','short2')]),
    'Taro Explains Japan':('UC1uY3Ut5EqQEuFN_VnTG24g','2027-01-01','en-upload-{d}/{n}.mp4',[('22:00','long'),('23:00','short')])}
WAIT=12     # 公開時刻からこの分数がたつまでは見ない
LATE=70     # この分数までの遅れは同じ枠とみなす
LOG=os.path.join(HERE,'..','stats','live_check.json')
def get(u,f=None):
    for k in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=120) as r:b=r.read()
            break
        except urllib.error.HTTPError as e:
            if e.code==404 or k==2:raise
        except OSError:
            if k==2:raise
    if f:open(f,'wb').write(b)
    return b
def feed(c):
    x=get('https://www.youtube.com/feeds/videos.xml?channel_id='+c).decode();o=[]
    for e in re.findall(r'<entry>.*?</entry>',x,re.S):
        g=lambda p:re.search(p,e,re.S)[1]
        o.append(dict(id=g(r'<yt:videoId>(.*?)<'),title=g(r'<title>(.*?)<'),t=dt.datetime.fromisoformat(g(r'<published>(.*?)<')).astimezone(JST),short='/shorts/' in e))
    return o
def raw(a,w,h):
    r=subprocess.run(['ffmpeg','-loglevel','error']+a+['-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True)
    if r.returncode:raise RuntimeError(r.stderr.decode()[-300:])
    return np.frombuffer(r.stdout,np.uint8).reshape(-1,h,w,3).astype(np.int16)
def frames(v,src,short,out):
    """YouTubeの静止画3枚を、投稿元の動画の4コマ/秒の中から探す（同じ動画なら差2〜4、別の動画なら18以上。2026-12-31に実測）。"""
    w,h=(18,32) if short else (32,18);crop='crop=202:360:139:0' if short else 'crop=480:270:0:45';bad=[];pics=[]
    S=raw(['-i',src,'-vf',f'fps=4,scale={w}:{h}:flags=area'],w,h)
    for k in(1,2,3):
        f=f'{out}_yt{k}.jpg'
        try:get(f'https://i.ytimg.com/vi/{v}/hq{k}.jpg',f)
        except urllib.error.HTTPError:bad.append(f'YouTubeの静止画{k}がまだ無い（処理中か、公開されていない）');continue
        q=raw(['-i',f,'-vf',f'{crop},scale={w}:{h}:flags=area'],w,h)[0];d=np.abs(S-q).mean((1,2,3));i=int(d.argmin());m=float(d[i])
        W,H=(202,360) if short else (480,270);g=raw(['-i',f,'-vf',crop],W,H)[0].mean(2);z=g[int(H*.24):int(H*.6)] if short else g[int(H*.18):int(H*.76)]
        edge=float(((np.abs(np.diff(z,axis=1))[:-1]+np.abs(np.diff(z,axis=0))[:,:-1])>14).mean())
        if m>8:bad.append(f'静止画{k}が投稿元の動画に見つからない（差{m:.0f}）')
        if edge<.0006:bad.append(f'静止画{k}に絵がない（背景だけか真っ黒）')
        print(f'    静止画{k}: 投稿元の{i//240}:{i/4%60:04.1f}と一致度 差{m:.1f} 輪かく{edge*100:.2f}%')
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ss',str(i/4),'-i',src,'-filter_complex',f'[0:v]{crop},scale=-2:270[a];[1:v]scale=-2:270[b];[a][b]hstack',"-frames:v",'1',f'{out}_cmp{k}.jpg']);pics.append(f'{out}_cmp{k}.jpg')
    if pics:
        a=sum((['-i',p] for p in pics),[]);sh=f'{out}_cmp.jpg'
        subprocess.run(['ffmpeg','-y','-loglevel','error']+a+(['-filter_complex',f'hstack={len(pics)}' if short else f'vstack={len(pics)}'] if len(pics)>1 else [])+[sh])
        for p in pics:os.remove(p)
        print('    見くらべる画像（左=YouTube 右=投稿元）→',sh)
    return bad
def main(A):
    redo='--redo' in A;out=A[A.index('--out')+1] if '--out' in A else '/tmp/live';os.makedirs(out,exist_ok=True)
    day=next((a for a in A if re.fullmatch(r'\d{8}',a)),None);now=dt.datetime.now(JST);log=json.load(open(LOG)) if os.path.exists(LOG) else {};code=0;n=0
    for name,(c,start,path,slots) in CH.items():
        todo=[]
        for d in ([dt.datetime.strptime(day,'%Y%m%d').date()] if day else [now.date()-dt.timedelta(1),now.date()]):
            for hm,k in slots:
                t=dt.datetime.combine(d,dt.time.fromisoformat(hm),JST);key=f'{name}/{d:%Y%m%d}/{k}'
                if d.isoformat()<start and not day or t+dt.timedelta(minutes=WAIT)>now or not day and now-t>dt.timedelta(hours=26):continue
                if log.get(key,{}).get('result')=='OK' and not redo:continue
                todo.append((t,k,key,d))
        if not todo:continue
        try:F=feed(c)
        except Exception as e:print('一覧を取れない',name,e);code=2;continue
        used=set()
        for t,k,key,d in todo:
            n+=1;sh=k!='long';print(f'■ {name} {t:%m/%d %H:%M} {k}');bad=[]
            m=sorted((x for x in F if x['short']==sh and x['id'] not in used and -300<=(x['t']-t).total_seconds()<=LATE*60),key=lambda x:abs(x['t']-t))
            if not m:
                print('  異常: 公開時刻を過ぎても、チャンネルの一覧に出ていない');log[key]=dict(result='NG',checked=now.isoformat(timespec='minutes'),problems=['公開されていない']);code=max(code,1);continue
            x=m[0];used.add(x['id']);url=('https://www.youtube.com/shorts/' if sh else 'https://www.youtube.com/watch?v=')+x['id'];print(f"  {x['title']}\n  {url}（公開 {x['t']:%H:%M}）")
            r=dict(id=x['id'],title=x['title'],published=x['t'].isoformat(timespec='minutes'),checked=now.isoformat(timespec='minutes'));src=f"{out}/{d:%Y%m%d}_{'en' if 'en-' in path else 'ja'}_{k}.mp4"
            try:
                if not os.path.exists(src):get(RAW+path.format(d=f'{d:%Y%m%d}',n=k),src)
                D,B=cv.check(src);r['source_sec']=round(D,1);print(f'  投稿元の長さ {D:.1f}秒')
                bad+=[f'{a} {int(s//60)}:{s%60:04.1f}〜{int(e//60)}:{e%60:04.1f}' for a,s,e in B]+frames(x['id'],src,sh,src[:-4])
                r['result']='要確認' if bad else 'OK'
            except Exception as e:print('  調べられなかった:',str(e)[:300]);r['result']='未確認';code=2;bad=[str(e)[:200]]
            if bad:r['problems']=bad;code=max(code,1);[print('  要確認:',b) for b in bad]
            else:print('  OK')
            log[key]=r
    os.makedirs(os.path.dirname(LOG),exist_ok=True);log=dict(sorted(log.items(),key=lambda k:k[0].split('/')[1])[-240:]);json.dump(log,open(LOG,'w'),ensure_ascii=False,indent=1)
    print(f'{n}本を調べた' if n else '新しく調べる動画はない');return code
if __name__=='__main__':sys.exit(main(sys.argv[1:]))
