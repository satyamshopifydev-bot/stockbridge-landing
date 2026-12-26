import threading,http.server,functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/tmp/shotapp')); threading.Thread(target=s.serve_forever,daemon=True).start()
want={'start':('Step 1 of 5',None),'startjoined':('Step 2 of 5',None),'setupmatch':('Step 3 of 5',None),'setupflow':('Step 4 of 5',None),'setuppreview':('Step 5 of 5',None),'importjob':(None,None),'rules':(None,None),'review':(None,None),'safety':(None,None),'backuplist':(None,None),'linked':(None,None)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); g=b.new_page(viewport={'width':1120,'height':900},device_scale_factor=1.5)
    for k,(t,_) in want.items():
        g.goto(f'http://127.0.0.1:{s.server_port}/shot.html?page={k}'); g.wait_for_timeout(900)
        g.evaluate("""()=>{const p=document.querySelector('s-page');if(p&&!document.body.textContent.includes('Step ')){document.querySelectorAll('s-page>[slot]').forEach(e=>e.remove());p.removeAttribute('heading')}
        const R=[[/stockbridge-test1/g,'harbor-retail'],[/stockbridge-test2/g,'harbor-wholesale'],[/Warehouse Indore/g,'Warehouse'],[/Samsung BN94-08149A Main PCB Board Assembly|BN94-08149A Main PCB Board Assembly/g,'Stoneware Mug, sage'],[/Samsung DA97-12609C Ice Maker/g,'Linen Apron'],[/Samsung DC97-16782A Door Boot/g,'Oak Tray'],[/Samsung DC66-00402A Dryer Idler Pulley/g,'Glass Carafe'],[/Samsung AD39-00184A CBF Cable-Composite/g,'Wool Blanket'],[/bn94-08149a/g,'MUG-SAGE'],[/BN94-08149A/g,'MUG-SAGE'],[/samsung/g,'harbor'],[/owner@example.com/g,'you@harborgoods.com']];
        const o=[...document.querySelectorAll('*')].filter(e=>e.textContent.trim().startsWith('Let StockBridge read orders')||(e.getAttribute('heading')||'').startsWith('Let StockBridge read orders')||(e.tagName==='S-BOX'&&e.textContent.includes('Let StockBridge read orders')&&!e.textContent.includes('In both stores')));if(o[0])o[0].remove();
        const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){for(const [a,b] of R)n.nodeValue=n.nodeValue.replace(a,b)}
        document.querySelectorAll('*').forEach(e=>{for(const a of ['heading','label','value','details'])if(e.hasAttribute(a)){let v=e.getAttribute(a);for(const [x,y] of R)v=v.replace(x,y);e.setAttribute(a,v)}});
        document.querySelectorAll('td,s-table-cell').forEach(e=>{if(/^harbor-retail\\s*⇄/.test(e.textContent))e.style.minWidth='150px'})}"""); g.wait_for_timeout(200)
        r=g.evaluate('''(t)=>{const f=[...document.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim());const start=t?f.find(e=>e.textContent.includes(t)):null;const foot=f.find(e=>/Need help\\?/.test(e.textContent));const stuck=f.find(e=>/Stuck on this step/.test(e.textContent));const hs=[...document.querySelectorAll('h1,h2')];const y0=start?start.getBoundingClientRect().top:hs[0]?hs[0].getBoundingClientRect().top:60;const y1=((stuck||foot)?(stuck||foot).getBoundingClientRect().top:document.documentElement.scrollHeight);const xs=[...document.querySelectorAll('s-section,s-banner,s-grid,s-heading,h1,h2')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>60&&r.height>10);return [y0+scrollY,y1+scrollY,Math.min(...xs.map(r=>r.left)),Math.max(...xs.map(r=>r.right))]}''',t)
        y=max(0,r[0]-(8 if t else 26)); h=r[1]-y-12; x=max(0,r[2]-16); w=min(1120-x,r[3]-r[2]+32)
        g.screenshot(path=f'/tmp/appshots/{k}.png',full_page=True,clip={'x':x,'y':y,'width':w,'height':h}); print(k,round(w),round(h))
    b.close()
