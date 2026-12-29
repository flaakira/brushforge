import { Notice, sized } from './mesh.js';
import { zipSync, unzipSync, strToU8, strFromU8 } from 'fflate';
// Arquivo de projeto (.brushforge): um zip com project.json e as malhas e fontes em binário.
// Guarda tudo o que continua editável: peças ocultas, negativos, palavras e cores.
const raw = a => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
export function pack(rec) {
  const files = {}, { objs, fonts, file, ...rest } = rec;
  const list = objs.map(({ mesh, ...o }, i) => { ['pos', 'tri', 'col'].forEach((n, k) => { files[`m${i}.${n}`] = raw(mesh[k]); }); return o; });
  fonts.forEach(([, b], i) => { files[`f${i}`] = raw(b); });
  files['project.json'] = strToU8(JSON.stringify({ app: 'BrushForge', ...rest, fonts: fonts.map(f => f[0]), objs: list }));
  return zipSync(files, { level: 4 });
}
// Troca por cinza as cores inválidas e as que não existem na paleta (erros das versões até a 1.4.3). Devolve true se trocou alguma.
const isHex = c => /^#[0-9a-f]{6}$/i.test(c);
export function mend(rec) {
  const wrong = !rec.palette.every(isHex); if (wrong) rec.palette = rec.palette.map(c => (isHex(c) ? c : '#8a9199'));
  const n = rec.palette.length, off = c => !(c < n); let gray = -1;
  const fix = () => { if (gray < 0) { gray = rec.palette.indexOf('#8a9199'); if (gray < 0) gray = n < 250 ? rec.palette.push('#8a9199') - 1 : 0; } return gray; };
  for (const o of rec.objs) { if (off(o.base)) o.base = fix(); const col = o.mesh[2]; for (let t = 0; t < col.length; t++) if (col[t] !== 255 && off(col[t])) col[t] = fix(); }
  if (gray >= 0) rec.gone = (rec.gone || []).filter(i => i !== gray); return wrong || gray >= 0;
}
const nums = (a, n) => Array.isArray(a) && a.length === n && a.every(Number.isFinite), str = (v, max = 2000) => typeof v === 'string' && v.length <= max;
// O arquivo pode ter vindo de outra pessoa ou estar danificado: só entra o que foi conferido
export function unpack(buf) {
  const bad = m => { throw new Notice(m || 'Este arquivo de projeto está danificado.'); };
  let z, j; try { z = unzipSync(new Uint8Array(buf), { filter: sized(f => /^(project\.json|m\d+\.(pos|tri|col)|f\d+)$/.test(f.name)) }); j = JSON.parse(strFromU8(z['project.json'])); } catch (e) { if (e instanceof Notice) throw e; bad(); }
  if (j?.app !== 'BrushForge') bad(); if (j.v > 1) bad('Este projeto foi feito numa versão mais nova do BrushForge-3D. Atualize o app para abrir.');
  if (j.v !== 1 || !Array.isArray(j.objs) || !j.objs.length || !Array.isArray(j.palette) || !j.palette.length || j.palette.length > 250 || !j.palette.every(c => str(c, 40))) bad();
  const get = (n, Type) => { const b = z[n], s = Type.BYTES_PER_ELEMENT; if (!b || b.length % s) bad(); return new Type(b.slice().buffer); }, color = c => Number.isInteger(c) && c >= 0 && c < j.palette.length, ids = new Set();
  const fonts = (Array.isArray(j.fonts) ? j.fonts : []).map((n, i) => (str(n, 300) && z['f' + i] ? [n, z['f' + i].slice()] : bad()));
  const objs = j.objs.map((o, i) => {
    const pos = get(`m${i}.pos`, Float32Array), tri = get(`m${i}.tri`, Uint32Array), col = get(`m${i}.col`, Uint8Array), nv = pos.length / 3;
    if (!nv || pos.length % 3 || !tri.length || tri.length !== col.length * 3 || !pos.every(Number.isFinite) || !tri.every(t => t < nv)) bad();
    if (!Number.isInteger(o.id) || o.id < 1 || ids.has(o.id) || !str(o.name, 1e6) || !nums(o.pos, 3) || !(Number.isInteger(o.base) && o.base >= 0 && o.base < 255) || !nums(o.frame?.m4, 16)) bad(); ids.add(o.id);
    const r = { id: o.id, name: o.name, pos: o.pos, base: o.base, hole: !!o.hole, visible: o.visible !== false, frame: { m4: o.frame.m4 }, mesh: [pos, tri, col] }, w = o.word;
    for (const k of ['born', 'lay']) if (nums(o[k]?.m4, 16)) r[k] = { m4: o[k].m4 };
    if (w && str(w.text) && str(w.font, 300) && w.size > 0 && w.depth > 0) r.word = { text: w.text, font: w.font, size: +w.size, depth: +w.depth, face: !!w.face };
    return r;
  });
  const k = { v: 1, palette: j.palette, gone: (Array.isArray(j.gone) ? j.gone : []).filter(color), fonts, objs }; k.mended = mend(k); return k;
}
