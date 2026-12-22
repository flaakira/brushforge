// Cópia automática do último projeto, dentro do navegador (IndexedDB). Só existe uma; nada sai do computador.
let opening;
const db = () => (opening ||= new Promise((ok, no) => {
  const r = indexedDB.open('brushforge', 1); r.onupgradeneeded = () => r.result.createObjectStore('last');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('blocked'));
}).catch(e => { opening = null; throw e; }));
const work = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('last', mode), r = fn(t.objectStore('last')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
export const readLast = () => work('readonly', s => s.get('project'));
export const writeLast = v => work('readwrite', s => s.put(v, 'project'));
export const dropLast = () => work('readwrite', s => s.delete('project'));
