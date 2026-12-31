#!/usr/bin/env python3
"""投稿前の検査：黒い画面・絵が空っぽの画面・固まった画面・無音・音と映像の長さのずれを探す（FFmpegだけで動く）。
使い方: python3 pipeline/check_video.py 動画.mp4 [動画2.mp4 …]
終了コード: 0=問題なし / 1=要確認あり / 2=検査できなかった
要確認の所は、その時刻の静止画を <動画名>_check_<番号>.jpg に書き出す。"""
import sys,os,re,json,subprocess
BLACK=0.7   # 黒い画面がこの秒数以上（ふつうの暗転は通す）
EMPTY=3.0   # 真ん中に物の輪かくが何も無い（背景だけの）秒数
FREEZE=2.5  # 画面が1ドットも動かない秒数
SILENT=4.0  # BGMも声も無い秒数
EDGE=0.6    # 最初と最後のこの秒数は、声と音の余白として無音を見のがす
def probe(f):
    r=subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_type,duration:format=duration','-of','json',f],capture_output=True,text=True)
    if r.returncode:raise RuntimeError(r.stderr.strip()[-300:])
    j=json.loads(r.stdout);d=float(j['format']['duration']);s={}
    for x in j['streams']:s.setdefault(x['codec_type'],float(x.get('duration') or d))
    return d,s
def spans(log,a,b,end):
    """始まりと終わりの行を組にする。最後まで続いた区間は終わりの行が出ないことがある。"""
    out=[];st=None
    for m in re.finditer(rf'({a}|{b}): *(-?[\d.]+)',log):
        if m[1]==a:st=max(0,float(m[2]))
        elif st is not None:out.append((st,float(m[2])));st=None
    if st is not None:out.append((st,end))
    return out
def ff(f,g,out):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-xerror','-i',f,'-filter_complex',g]+[y for o in out for y in('-map',f'[{o}]')]+['-f','null','-'],capture_output=True,text=True)
    if r.returncode:raise RuntimeError(r.stderr.strip()[-300:])
    return r.stderr
def check(f):
    d,s=probe(f);bad=[]
    if 'video' not in s:bad.append(('映像が入っていない',0,d))
    if 'audio' not in s:bad.append(('音が入っていない',0,d))
    if len(bad):return d,bad
    if abs(s['video']-s['audio'])>1:bad.append((f"映像{s['video']:.1f}秒と音{s['audio']:.1f}秒の長さがずれている",min(s.values()),max(s.values())))
    L=ff(f,f'[0:v:0]scale=480:-2,split[a][b];[a]blackdetect=d={BLACK}:pix_th=0.01:pic_th=0.94[x];[b]freezedetect=n=-60dB:d={FREEZE}[y];[0:a:0]silencedetect=n=-50dB:d={SILENT}[z]','xyz')
    # 題名と字幕の間だけを見て、物の輪かくがあるかを調べる
    M=ff(f,"[0:v:0]scale=480:-2,crop=iw:'trunc(ih*if(gt(iw,ih),0.58,0.36)/2)*2':0:'ih*if(gt(iw,ih),0.18,0.24)',"
        f"edgedetect=low=0.04:high=0.08,blackdetect=d={EMPTY}:pix_th=0.2:pic_th=0.9995[x]",'x')
    for k,l in(('黒い画面',L),('絵が空っぽ（背景だけ）',M)):
        for m in re.finditer(r'black_start:([\d.]+) black_end:([\d.]+)',l):bad.append((k,float(m[1]),float(m[2])))
    for a,b in spans(L,'freeze_start','freeze_end',s['video']):bad.append(('固まった画面',a,b))
    for a,b in spans(L,'silence_start','silence_end',s['audio']):
        if min(b,d-EDGE)-max(a,EDGE)>=SILENT-EDGE:bad.append(('無音',a,b))
    return d,sorted(bad,key=lambda x:x[1])
def main(F):
    if not F:raise SystemExit(__doc__)
    code=0
    for f in F:
        try:d,bad=check(f)
        except Exception as e:print(f'検査できない {f}\n  {e}');code=2;continue
        print(f"{'要確認' if bad else 'OK'} {os.path.basename(f)}（{d:.1f}秒）")
        for i,(k,a,b) in enumerate(bad,1):
            t=min((a+b)/2,d-.2);o=f'{os.path.splitext(f)[0]}_check_{i}.jpg'
            subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{max(0,t):.2f}','-i',f,'-frames:v','1','-vf','scale=640:-2',o])
            print(f'  {k}: {int(a//60)}:{a%60:04.1f}〜{int(b//60)}:{b%60:04.1f}（{b-a:.1f}秒）'+(f' → {o}' if os.path.exists(o) else ''))
        if bad:code=max(code,1)
    return code
if __name__=='__main__':sys.exit(main(sys.argv[1:]))
