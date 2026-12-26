# Poly Haven (CC0) 取得: python3 get.py model|tex|hdri name res
import sys,json,os,subprocess,urllib.request,concurrent.futures as cf
A_=os.path.expanduser(os.environ.get('PHOTO_ASSETS','~/photo_as')).rstrip('/')+'/'
def J(u):
    r=urllib.request.Request(u,headers={'User-Agent':'mizu-film/1.0'});return json.load(urllib.request.urlopen(r,timeout=60))
def dl(u,p):
    if os.path.exists(p):return
    os.makedirs(os.path.dirname(p),exist_ok=True)
    r=urllib.request.Request(u,headers={'User-Agent':'mizu-film/1.0'});d=urllib.request.urlopen(r,timeout=300).read();open(p,'wb').write(d)
def get(kind,n,res):
    try:
        f=J('https://api.polyhaven.com/files/'+n);b=f'{A_}{n}/'
        if kind=='hdri':
            dl(f['hdri'][res]['hdr']['url'],f'{A_}hdri/{n}_{res}.hdr');return n,'ok'
        if kind=='tex':
            for k,o in (('Diffuse','diff'),('Rough','rough'),('nor_gl','nor'),('Displacement','disp')):
                if k in f:
                    q=f[k][res];e='jpg' if 'jpg' in q else 'png';dl(q[e]['url'],b+f'{o}.{e}')
            return n,'ok'
        g=f['gltf'][res]['gltf'];dl(g['url'],b+n+'.gltf')
        for k,v in g['include'].items():dl(v['url'],b+k)
        return n,'ok'
    except Exception as e:return n,repr(e)
if __name__=='__main__':
    J_=[l.split() for l in open(sys.argv[1]) if l.strip()]
    with cf.ThreadPoolExecutor(6) as ex:
        for r in ex.map(lambda a:get(*a),J_):print(*r)
