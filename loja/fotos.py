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
const prim=async(i,c,sx,sy,sz,x,y,z,turn)=>{P.color=hex(c);document.querySelectorAll('#shapes button:not([hidden])')[i].click();await done();const o=last();if($('#lock').checked)$('#lock').click();const f=()=>[...$('#dims').querySelectorAll('input')].slice(3);for(const[k,v]of[sx,sy,sz].entries()){const e=f()[k];e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));await done()}at(last(),x,y,z);P.sel=[last().id];await done();return last()};
const word=async(t,c,size,h,x,y,z,font=0,neg=false)=>{P.color=hex(c);const f=[...$('#wfont').options].map(q=>q.value);Object.assign(P.opt,{text:t,tsize:size,theight:h,tneg:neg,font:f[font]||P.opt.font});const V=P.camera.position.constructor;P.addWord(new V(x,y,z),new V(0,0,1));await done();return last()};
const see=async v=>{$(`[data-view=${v}]`).click();await w(500)},zoom=async k=>{for(let i=0;i<Math.abs(k);i++){$('#view canvas').dispatchEvent(new WheelEvent('wheel',{deltaY:k>0?-100:100,bubbles:true,cancelable:true,clientX:innerWidth*.42,clientY:innerHeight*.58}));await w(40)}await w(400)};
"""
W, R, B, G, Y, O, K = "#f4f4f2", "#d62828", "#1f4fa8", "#3aa655", "#f9c22e", "#f3722c", "#1c1c1e"
# formas: 0 cubo, 1 cilindro, 2 esfera, 3 cone, 4 anel
KEY = f"""await prim(0,'{B}',62,26,3,-36,18,0);await word('EMMA','{Y}',14,1.6,-36,18,3,1);await prim(4,'{B}',15,15,3,-73,18,0);
await prim(0,'{O}',62,26,3,48,18,0);await word('Lucas','{W}',14,1.6,48,18,3,2);await prim(4,'{O}',15,15,3,11,18,0);
const pick=await prim(1,'{R}',30,30,5,-34,-26,0);await word('7','{W}',18,1.6,-34,-26,5,1);await prim(3,'{Y}',26,26,26,4,-26,0);await prim(2,'{G}',26,26,26,42,-26,0);await w(300);"""
ROCKET = f"""for(const[x,y]of[[-15,0],[15,0],[0,-15],[0,15]])await prim(3,'{O}',14,14,26,x,y,0);await prim(1,'{W}',28,28,50,0,0,4);await prim(4,'{B}',34,34,5,0,0,16);await prim(4,'{B}',34,34,5,0,0,44);await prim(3,'{R}',28,28,28,0,0,54);await prim(0,'{G}',110,70,3,0,0,-3);for(const o of P.objs)o.pos[2]+=3;P.sel=[];await w(300);"""
# cada cena: código que monta a mesa
SCENES = {
 "1-chaveiros": KEY + "P.sel=[];await see('iso');await see('fit');await zoom(2);P.sel=[pick.id];await w(300);",
 "2-montar": ROCKET + "await see('iso');await see('fit');await zoom(1);",
 "3-conferir": """await prim(0,'%s',60,36,4,0,0,34);await prim(1,'%s',9,9,34,-20,0,0);await prim(1,'%s',9,9,34,20,0,0);await prim(2,'%s',24,24,24,62,0,7);
P.sel=[];await w(2500);$('#checkbtn').click();await done();await w(1800);await see('iso');await see('fit');""" % (B, Y, Y, R),
 "4-negativo": """await prim(1,'%s',80,80,10,0,0,0);await word('MAX','%s',26,8,0,0,10,1,true);P.sel=[];$('#final').click();await done();await w(1200);await prim(0,'%s',40,40,10,70,0,0);await word('OK','%s',16,2,70,0,10,0);P.sel=[];await done();await see('iso');await see('fit');$('[data-view=top]').click();await w(300);const V=P.camera.position;V.y-=150;V.z*=.8;await see('fit');await zoom(3);""" % (Y, W, B, W),
 "5-formas-escuro": KEY + "P.sel=[];if(!document.documentElement.dataset.theme)$('#theme').click();await see('iso');await see('fit');await zoom(2);",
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
