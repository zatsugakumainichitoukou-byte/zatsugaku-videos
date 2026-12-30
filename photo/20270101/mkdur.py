# 声ができたあと: 各素材の長さ（いちばん長く使う所）を dur.json に書く
import os,sys,json,subprocess as sp
D=os.path.dirname(os.path.abspath(__file__));J={}
for c in('long','short','short2','short3','tiktok'):
    r=sp.run([sys.executable,'-c',f'''
import sys,json;sys.path.insert(0,"{D}/../../pipeline/photo");sys.argv=["x"]
import comp as C
o={{}}
for i,c in enumerate(C.cur):
    d=(c["f1"]-c["f0"]+16)/30;s=c["o"].get("span");d=d/abs(s[1]-s[0]) if s else d;o[c["n"]]=max(o.get(c["n"],0),round(d,2))
    if c["n"].startswith("n1"):o["pour_{c}"]=round(C.at("n2")+1.0-c["f0"]/30,2)
    if c["n"]=="c3":o["c3a"]=round(C.at("c3$")-1.9-c["f0"]/30,2);o["c3b"]=round(C.at("c4")+.3-c["f0"]/30,2)
print(json.dumps(o),C.END)
'''],env=dict(os.environ,PHOTO_PROJ=D,PHOTO_CUT=c),capture_output=True,text=True)
    if r.returncode:print(r.stderr[-900:]);sys.exit(1)
    a,e=r.stdout.strip().rsplit(' ',1);print(c,e)
    for k,v in json.loads(a).items():J[k]=max(J.get(k,0),v)
json.dump(J,open(D+'/dur.json','w'),indent=0);print(J)
