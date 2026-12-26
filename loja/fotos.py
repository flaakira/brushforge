"""Tira as fotos do app para a página da Microsoft Store (1920x1080). Uso: python loja/fotos.py [pt|en] [cenas]. Usa um Chrome escondido, com perfil temporário."""
import base64, json, os, pathlib, socket, struct, subprocess, sys, tempfile, time, urllib.request
here = pathlib.Path(__file__).resolve().parent; out = here / "imagens"; lang = sys.argv[1]; only = sys.argv[2:]
class Tab:
    def __init__(s, url):
        host, path = url[5:].split("/", 1); h, p = host.split(":"); s.k = socket.create_connection((h, int(p)), timeout=60); s.n = 0; s.b = b""
        s.k.sendall(f"GET /{path} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {base64.b64encode(os.urandom(16)).decode()}\r\nSec-WebSocket-Version: 13\r\n\r\n".encode())
        while b"\r\n\r\n" not in s.b: s.b += s.k.recv(4096)
        s.b = s.b.split(b"\r\n\r\n", 1)[1]
    def read(s, n):
        while len(s.b) < n: s.b += s.k.recv(1 << 20)
        r, s.b = s.b[:n], s.b[n:]; return r
    def call(s, m, **p):
        s.n += 1; d = json.dumps({"id": s.n, "method": m, "params": p}).encode(); k = os.urandom(4); L = len(d)
        s.k.sendall(b"\x81" + (bytes([128 | L]) if L < 126 else b"\xfe" + struct.pack(">H", L) if L < 65536 else b"\xff" + struct.pack(">Q", L)) + k + bytes(c ^ k[i % 4] for i, c in enumerate(d)))
        while True:
            L = s.read(2)[1] & 127; L = struct.unpack(">H", s.read(2))[0] if L == 126 else struct.unpack(">Q", s.read(8))[0] if L == 127 else L; r = json.loads(s.read(L))
            if r.get("id") == s.n: return r.get("result", r)
    def js(s, c):
        r = s.call("Runtime.evaluate", expression=PRE + c + "})()", awaitPromise=True, returnByValue=True, userGesture=True)
        if "exceptionDetails" in r: print("ERRO", r["exceptionDetails"]["exception"].get("description"))
        return r.get("result", {}).get("value")
PRE = """(async()=>{const P=paint3d,$=q=>document.querySelector(q),w=ms=>new Promise(r=>setTimeout(r,ms)),done=async()=>{await w(60);while(P.busy)await w(40)};
const last=()=>P.objs[P.objs.length-1],hex=c=>{let i=P.palette.indexOf(c);return i};
const at=(o,x,y,z)=>{const d=o.data.bounds(),h=(d.max[2]-d.min[2])/2,mz=(d.max[2]+d.min[2])/2,mx=(d.max[0]+d.min[0])/2,my=(d.max[1]+d.min[1])/2;o.pos=[x-mx,y-my,(z??0)+h-mz];return o};
const shape=async(n,c,size,h,x,y,z,mode='full',edge=2)=>{P.color=hex(c);Object.assign(P.shapeOpt,{mode,size,height:h,edge});for(const[,l]of P.GALLERY)if(l[n])P.addShape(n,l[n]);await done();const o=at(last(),x,y,z);P.sel=[o.id];return o};
const word=async(t,c,size,h,x,y,z,font=0,neg=false)=>{P.color=hex(c);const f=[...$('#wfont').options].map(q=>q.value);Object.assign(P.opt,{text:t,tsize:size,theight:h,tneg:neg,font:f[font]||P.opt.font});const V=P.camera.position.constructor;P.addWord(new V(x,y,z),new V(0,0,1));await done();return last()};
const basic=async(i)=>{document.querySelectorAll('#shapes button')[i].click();await done();return last()};
const see=async v=>{$(`[data-view=${v}]`).click();await w(500)},zoom=async k=>{for(let i=0;i<Math.abs(k);i++){$('#view canvas').dispatchEvent(new WheelEvent('wheel',{deltaY:k>0?-100:100,bubbles:true,cancelable:true,clientX:innerWidth*.42,clientY:innerHeight*.58}));await w(40)}await w(400)};
"""
W, R, B, G, Y, O, K = "#f4f4f2", "#d62828", "#1f4fa8", "#3aa655", "#f9c22e", "#f3722c", "#1c1c1e"
KEY = f"""const a=await shape('Retângulo arredondado','{B}',62,3,-36,18,0);const n=await word('EMMA','{Y}',14,1.6,-36,18,3,1);const r=await shape('Círculo','{B}',14,3,-72,18,0,'line',3);
await shape('Retângulo arredondado','{O}',62,3,48,18,0);await word('Lucas','{W}',14,1.6,48,18,3,2);await shape('Círculo','{O}',14,3,12,18,0,'line',3);
const heart=await shape('Coração','{R}',30,5,-34,-26,0);await shape('Estrela de 5 pontas','{Y}',34,5,4,-26,0);await shape('Hexágono','{G}',30,5,42,-26,0);await w(300);"""
# cada cena: código que monta a mesa
SCENES = {
 "1-chaveiros": KEY + "P.sel=[];await see('iso');await see('fit');await zoom(2);P.sel=[heart.id];await w(300);",
 "2-imagem-em-3d": """$('[data-lab=img]').click();await w(400);const c=document.createElement('canvas');c.width=c.height=600;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,600,600);
g.fillStyle='#f3722c';g.beginPath();g.moveTo(110,60);g.lineTo(250,170);g.lineTo(350,170);g.lineTo(490,60);g.lineTo(520,330);g.lineTo(300,550);g.lineTo(80,330);g.fill();
g.fillStyle='#f9c22e';g.beginPath();g.moveTo(80,330);g.lineTo(235,345);g.lineTo(300,470);g.lineTo(365,345);g.lineTo(520,330);g.lineTo(300,550);g.fill();
g.fillStyle='#1c1c1e';for(const x of [205,395]){g.beginPath();g.arc(x,290,24,0,7);g.fill()}g.beginPath();g.arc(300,480,30,0,7);g.fill();
const blob=await new Promise(r=>c.toBlob(r));await P.lab.readImage(new File([blob],'fox.png',{type:'image/png'}));await w(800);
const go=[...$('#labbox').querySelectorAll('button')].filter(b=>b.className.includes('primary'))[0];go.click();await done();await w(300);P.sel=[];await see('top');P.camera.position.y-=90;await see('fit');await zoom(2);""",
 "3-conferir": """const t=await shape('Retângulo arredondado','%s',60,4,0,0,34);const l1=await shape('Círculo','%s',9,34,-20,0,0);const l2=await shape('Círculo','%s',9,34,20,0,0);await shape('Estrela de 5 pontas','%s',26,4,62,0,7);
P.sel=[];await w(2500);$('#checkbtn').click();await done();await w(1800);await see('iso');await see('fit');""" % (B, Y, Y, R),
 "4-negativo": """const a=await shape('Hexágono','%s',80,10,0,0,0);const n=await word('MAX','%s',26,8,0,0,10,1,true);P.sel=[];$('#final').click();await done();await w(1200);const b=await shape('Círculo','%s',40,10,70,0,0);const s=await word('OK','%s',16,2,70,0,10,0);P.sel=[];await done();await see('iso');await see('fit');$('[data-view=top]').click();await w(300);const V=P.camera.position;V.y-=150;V.z*=.8;await see('fit');await zoom(3);""" % (Y, W, B, W),
 "5-formas-escuro": KEY + "P.sel=[];if(!document.documentElement.dataset.theme)$('#theme').click();await see('iso');await see('fit');await zoom(2);$('#morebtn').click();await w(900);",
 "6-ajuda": KEY + "P.sel=[];await see('iso');await see('fit');await zoom(1);P.setHelp(true);await w(300);$('#helpq').value=" + json.dumps("como fazer um chaveiro" if lang == "pt" else "how to make a keychain") + ";$('#helpform').requestSubmit();await w(600);",
}
def shoot(i, name, code):
    port = (9340 if lang == "pt" else 9350) + i; page = (here.parent / "BrushForge.html").as_uri() + "?app=store&lang=" + lang
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as prof:
        chrome = subprocess.Popen([r"C:\Program Files\Google\Chrome\Application\chrome.exe", "--headless=new", f"--user-data-dir={prof}", "--no-first-run", f"--remote-debugging-port={port}", "--window-size=1600,900", "about:blank"], stderr=subprocess.DEVNULL)
        try:
            tabs = []
            for _ in range(60):
                time.sleep(.3)
                try: tabs = [t for t in json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/json")) if t["type"] == "page"]
                except OSError: pass
                if tabs: break
            t = Tab(tabs[0]["webSocketDebuggerUrl"]); t.call("Page.enable"); t.call("Emulation.setDeviceMetricsOverride", width=1600, height=900, deviceScaleFactor=1.2, mobile=False)
            t.call("Page.addScriptToEvaluateOnNewDocument", source="try{localStorage.paint3dVersion='99';localStorage.paint3dCheckTip='1';localStorage.paint3dTheme='light'}catch{}")
            t.call("Page.navigate", url=page); time.sleep(5); t.js("document.querySelectorAll('dialog[open]').forEach(d=>d.close());"); t.js(code); time.sleep(.5)
            t.js("const x=$('#toast');if(x)x.style.visibility='hidden';")
            (out / f"{lang}-{name}.png").write_bytes(base64.b64decode(t.call("Page.captureScreenshot", format="png")["data"])); print("foto", lang, name)
        finally: chrome.kill(); chrome.wait(); time.sleep(.5)
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(3) as pool: # três de cada vez
    for r in [pool.submit(shoot, i, n, c) for i, (n, c) in enumerate(SCENES.items()) if not only or n[0] in only]: r.result()
