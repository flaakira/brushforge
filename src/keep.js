// Cópias automáticas dos projetos, dentro do navegador (IndexedDB). Nada sai do computador.
// Cada janela guarda a sua. Um cadeado do navegador (Web Locks) mostra quais projetos estão abertos agora; os outros podem ser continuados.
// Chaves: 'p:<id>' = projeto inteiro, 'i:<id>' = só o resumo para a lista. 'project' é a cópia única das versões até a 1.8.
const OLD = 'project', LOCK = 'brushforge-projeto:', KEEP = 5, locks = navigator.locks;
export const LIMIT = navigator.deviceMemory > 4 ? 5 : 3; // o navegador só diz a memória de forma aproximada, e alguns não dizem
const WAITS = new URLSearchParams(location.search).get('from') ? 20 : 3; // logo depois de atualizar, as janelas antigas ainda estão se fechando
let opening, own = OLD, free = null, many = false, tidy = false;
const db = () => (opening ||= new Promise((ok, no) => {
  const r = indexedDB.open('brushforge', 1); r.onupgradeneeded = () => r.result.createObjectStore('last');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('blocked'));
}).catch(e => { opening = null; throw e; }));
const work = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('last', mode), r = fn(t.objectStore('last')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); };
const at = id => (id === OLD ? OLD : 'p:' + id), brief = (id, v) => ({ id, when: v.when, name: v.name, count: v.objs.length, saved: v.saved });
// Devolve a função que solta o cadeado, null se outra janela está com ele, ou undefined se o navegador não tem cadeados
const hold = id => new Promise(ok => { if (!locks) return ok(undefined); locks.request(LOCK + id, { ifAvailable: true }, l => (l ? new Promise(done => ok(done)) : ok(null))).catch(() => ok(undefined)); });
const live = async () => (many ? new Set((await locks.query()).held.filter(l => l.name.startsWith(LOCK)).map(l => l.name.slice(LOCK.length))) : new Set());
// Reserva um lugar para esta janela. false = já há janelas demais. Sem cadeados, vale a cópia única de antes.
export const room = (async () => {
  const id = Math.random().toString(36).slice(2) + Date.now().toString(36), mine = await hold(id); if (!mine) return true;
  many = true; for (let n = 0; (await live()).size > LIMIT; n++) { if (n === WAITS) { mine(); own = null; return false; } await new Promise(r => setTimeout(r, 300)); } // ao recarregar, a página antiga demora um pouco para soltar
  own = id; free = mine; return true;
})();
// Projetos guardados que nenhuma janela está usando, do mais recente para o mais antigo
export async function idleCopies() {
  await room; const keys = await work('readonly', s => s.getAllKeys()), out = [];
  if (keys.includes(OLD) && !keys.includes('i:' + OLD)) { const v = await work('readonly', s => s.get(OLD)); if (v?.objs?.length) out.push(brief(OLD, v)); }
  for (const k of keys) if (String(k).startsWith('i:')) out.push(await work('readonly', s => s.get(k)));
  const busy = await live(); return out.filter(i => i?.count && !busy.has(i.id)).sort((a, b) => b.when - a.when);
}
export const readCopy = id => work('readonly', s => s.get(at(id)));
// Esta janela passa a cuidar da cópia escolhida. false = outra janela a pegou antes.
export async function adopt(id) { await room; if (!many || id === own) return true; const f = await hold(id); if (!f) return false; free?.(); free = f; own = id; return true; }
export const dropCopies = ids => work('readwrite', s => { for (const id of ids) { s.delete(at(id)); s.delete('i:' + id); } });
export const dropOwn = async () => { await room; if (own) await dropCopies([own]); };
export async function writeOwn(v) {
  await room; if (!own) return; const id = own, put = () => work('readwrite', s => { s.put(v, at(id)); s.put(brief(id, v), 'i:' + id); });
  for (;;) {
    try { await put(); break; } catch (e) { const old = (await idleCopies()).filter(i => i.saved === true).pop(); if (!old) throw e; await dropCopies([old.id]); } // sem espaço: sai primeiro a cópia mais antiga do que já está num arquivo
  }
  if (!tidy) { tidy = true; const extra = (await idleCopies()).slice(KEEP); if (extra.length) await dropCopies(extra.map(i => i.id)); }
}
