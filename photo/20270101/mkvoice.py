# 声の仕事表を作る: python3 mkvoice.py → jobs.json
import json,os,sys
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D);from lines import L,X
V=json.load(open(D+'/../../pipeline/film/voices/voices.json'));SEED=json.load(open(D+'/seed.json')) if os.path.exists(D+'/seed.json') else {}
json.dump(dict(ref={k:[os.path.abspath(f'{D}/../../pipeline/film/voices/{k}.flac'),V[k]['text']] for k in('w2',)},jobs=[dict(id=l[0],v='w2',out=f'{D}/voice/{l[0]}.wav',text=l[1],seed=SEED.get(l[0],1)) for l in L+X]),open(D+'/jobs.json','w'),ensure_ascii=False)
