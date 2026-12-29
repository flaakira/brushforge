// Arquivo escolhido fora do app ("Abrir com" no Windows, ou solto em cima do ícone). A página não pode ler o disco: o
// BrushForge.exe deixa uma cópia em open/<senha>.html, que é carregada num quadro escondido e entrega o conteúdo por mensagem.
const token = new URLSearchParams(location.search).get('file'), ok = t => /^[0-9a-f]{32}$/.test(t || '');
const channel = () => { try { return location.protocol === 'file:' ? new BroadcastChannel('brushforge-open') : null; } catch { return null; } };
function read(t) {
  return new Promise((done, fail) => {
    const f = document.createElement('iframe'); f.hidden = true;
    const end = fn => { clearTimeout(timer); removeEventListener('message', got); f.remove(); fn(); }, timer = setTimeout(() => end(() => fail(new Error('sem resposta'))), 30000);
    const got = e => { if (e.source !== f.contentWindow || !Array.isArray(e.data)) return; const l = e.data.filter(x => typeof x?.name === 'string' && x.blob instanceof Blob).map(x => new File([x.blob], x.name)); end(() => (l.length ? done(l) : fail(new Error('vazio')))); };
    addEventListener('message', got); f.src = `open/${t}.html`; document.body.append(f);
  });
}
// Devolve os arquivos escolhidos, null se o app foi aberto pelo ícone, ou 'gone' se outra janela já aberta ficou com eles
export async function handed() {
  if (location.protocol !== 'file:' || !ok(token)) return null;
  try { if (sessionStorage.paint3dFile === token) return null; sessionStorage.paint3dFile = token; } catch {} // recarregar a página não abre de novo
  const c = channel();
  if (c) {
    const other = await new Promise(r => { c.onmessage = e => { if (e.data?.here === token) r(e.data.id); }; c.postMessage({ ask: token }); setTimeout(r, 700); });
    if (other) { const took = await new Promise(r => { c.onmessage = e => { if (e.data?.took === token) r(true); }; c.postMessage({ go: token, id: other }); setTimeout(r, 1500); }); if (took) return 'gone'; }
    c.close();
  }
  return read(token);
}
// Janela já aberta: recebe os arquivos escolhidos depois
export function listen(open, failed) {
  const c = channel(), id = Math.random().toString(36).slice(2); if (!c) return;
  c.onmessage = e => { const d = e.data || {}; if (ok(d.ask)) c.postMessage({ here: d.ask, id }); else if (ok(d.go) && d.id === id) { c.postMessage({ took: d.go }); read(d.go).then(open, failed); } };
}
