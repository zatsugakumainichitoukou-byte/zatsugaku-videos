import http.server,threading,base64,sys,os
from playwright.sync_api import sync_playwright
os.chdir('/home/claude/brand')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page();g.on('pageerror',lambda m:print('ERR',m));g.on('console',lambda m:print(m.text[:300]))
    g.goto(f'http://127.0.0.1:{sv.server_address[1]}/index.html');g.wait_for_function('window.ready',timeout=120000)
    for a in sys.argv[1:]:
        v,*r=a.split(':');args=','.join([repr(v)]+r);open(f'{a.replace(":","_")}.png','wb').write(base64.b64decode(g.evaluate(f"shot({args})").split(',')[1]));print(a)
