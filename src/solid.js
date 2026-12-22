// Operações sólidas (unir, furar, cortar) e texto 3D, com a biblioteca Manifold.
import Module from 'manifold-3d';
import wasmBytes from '../node_modules/manifold-3d/manifold.wasm';
import opentype from 'opentype.js';
import fredoka from '../node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff';
import pacifico from '../node_modules/@fontsource/pacifico/files/pacifico-latin-400-normal.woff';
import bebas from '../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff';
import nunito from '../node_modules/@fontsource/nunito/files/nunito-latin-700-normal.woff';
import cyrillic from '../node_modules/@fontsource/nunito/files/nunito-cyrillic-700-normal.woff';
import { MeshData, BASE } from './mesh.js';

let wasm;
const ready = Module({ wasmBinary: wasmBytes, locateFile: f => f }).then(w => { w.setup(); wasm = w; });

export const fonts = { 'Fredoka (arredondada)': fredoka, 'Pacifico (manuscrita)': pacifico, 'Bebas Neue (cartaz)': bebas, 'Nunito (limpa)': nunito };
const parsed = new Map();
export function addFont(name, bytes) { parsed.set(name, opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))); fonts[name] = bytes; }

// A cor vai junto como 4ª propriedade do vértice (0 = sem tinta), então sobrevive aos cortes.
function toSolid(obj, keepColor = true) {
  const d = obj.data, ids = new Map(), props = [], tri = new Uint32Array(d.nt * 3), first = new Int32Array(d.nv).fill(-1), from = [], to = [];
  for (let t = 0; t < d.nt; t++) {
    const c = keepColor ? (d.col[t] === BASE ? obj.tag ?? 0 : d.col[t] + 1) : 0;
    for (let k = 0; k < 3; k++) {
      const v = d.tri[t * 3 + k], key = v * 512 + c;
      let id = ids.get(key);
      if (id === undefined) {
        id = props.length / 4; ids.set(key, id);
        props.push(d.pos[v * 3] + obj.pos[0], d.pos[v * 3 + 1] + obj.pos[1], d.pos[v * 3 + 2] + obj.pos[2], c);
        if (first[v] < 0) first[v] = id; else { from.push(id); to.push(first[v]); }
      }
      tri[t * 3 + k] = id;
    }
  }
  const mesh = new wasm.Mesh({ numProp: 4, vertProperties: new Float32Array(props), triVerts: tri, mergeFromVert: new Uint32Array(from), mergeToVert: new Uint32Array(to) });
  let s;
  try { s = new wasm.Manifold(mesh); } catch (e) { s = null; }
  if (!s || s.status() !== 'NoError' || s.isEmpty()) throw new Error(`"${obj.name}" tem a malha aberta ou com defeito. Repare no Bambu Studio (botão direito → Reparar) e abra de novo.`);
  return s;
}

function fromSolid(s) {
  const m = s.getMesh(), np = m.numProp, n = m.vertProperties.length / np, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = m.vertProperties[i * np + k];
  const tri = Uint32Array.from(m.triVerts), col = new Uint8Array(tri.length / 3);
  for (let t = 0; t < col.length; t++) { const c = np > 3 ? Math.round(m.vertProperties[tri[t * 3] * np + 3]) : 0; col[t] = c ? c - 1 : BASE; }
  const remap = Uint32Array.from({ length: n }, (_, i) => i);
  if (m.mergeFromVert) for (let i = 0; i < m.mergeFromVert.length; i++) remap[m.mergeFromVert[i]] = m.mergeToVert[i];
  for (let i = 0; i < tri.length; i++) tri[i] = remap[tri[i]];
  return MeshData.fromIndexed(pos, tri, col);
}

export async function combine(solids, holes) {
  await ready;
  const base = solids[0].base, trash = [];
  const keep = s => (trash.push(s), s);
  try {
    let r = keep(wasm.Manifold.union(solids.map(o => keep(toSolid({ ...o, tag: o.base === base ? 0 : o.base + 1 })))));
    if (holes.length) r = keep(r.subtract(keep(wasm.Manifold.union(holes.map(o => keep(toSolid(o, false)))))));
    if (r.isEmpty()) throw new Error('O furo apagou a peça inteira.');
    return fromSolid(r);
  } finally { trash.forEach(s => s.delete()); }
}

// Subtrai os itens negativos de uma peça. Devolve null se não sobrar nada.
export async function carveHoles(o, holes) {
  await ready; const trash = [], keep = s => (trash.push(s), s);
  try { const r = keep(keep(toSolid(o)).subtract(keep(wasm.Manifold.union(holes.map(h => keep(toSolid(h, false))))))); return r.isEmpty() || r.volume() < 1e-3 ? null : fromSolid(r); }
  finally { trash.forEach(s => s.delete()); }
}

export async function cut(obj, axis, offset) {
  await ready;
  const s = toSolid(obj), n = [0, 0, 0]; n[axis] = 1;
  const parts = s.splitByPlane(n, offset), out = parts.map(p => (p.isEmpty() ? null : fromSolid(p)));
  parts.forEach(p => p.delete()); s.delete();
  return out;
}

// Tesoura: "poly" é a região (em mm, no plano da tela) de um lado da linha; atravessa a peça na direção do olhar
export async function scissor(list, poly, matrix, depth) {
  await ready;
  const trash = [], keep = s => (trash.push(s), s);
  try {
    const blade = keep(keep(keep(wasm.CrossSection.nonZero([poly])).extrude(depth, 0, 0, [1, 1], true)).transform(matrix));
    return list.map(o => keep(toSolid(o)).split(blade).map(p => (keep(p).isEmpty() || p.volume() < 1e-3 ? null : fromSolid(p))));
  } finally { trash.forEach(s => s.delete()); }
}

// Junta malhas separadas numa só, sem alterar a geometria
function join(list) {
  if (list.length === 1) return list[0];
  let nv = 0, nt = 0; for (const d of list) { nv += d.nv; nt += d.nt; }
  const pos = new Float32Array(nv * 3), tri = new Uint32Array(nt * 3), col = new Uint8Array(nt); nv = nt = 0;
  for (const d of list) { pos.set(d.pos.subarray(0, d.nv * 3), nv * 3); for (let i = 0; i < d.nt * 3; i++) tri[nt * 3 + i] = d.tri[i] + nv; col.set(d.col.subarray(0, d.nt), nt); nv += d.nv; nt += d.nt; }
  return MeshData.fromIndexed(pos, tri, col);
}

// Recorta várias áreas de uma peça. Devolve o pedaço de cada área, o que sobrou e as partes que se soltaram.
export async function carve(o, blades) {
  await ready;
  const trash = [], keep = s => (trash.push(s), s), split = m => m.decompose().map(p => { keep(p); return { p, v: p.volume() }; }).sort((a, b) => b.v - a.v);
  try {
    const whole = keep(toSolid(o)), inside = [], tools = blades.map(b => keep(keep(keep(wasm.CrossSection.nonZero(b.polys)).extrude(b.depth, 0, 0, [1, 1], true)).transform(b.matrix)));
    let rest = whole;
    for (const t of tools) { const [a, b] = rest.split(t); keep(a); rest = keep(b); if (!a.isEmpty() && a.volume() > 1e-3) inside.push(fromSolid(a)); }
    if (!inside.length) return null;
    if (rest.isEmpty() || rest.volume() < 1e-3) return { inside, main: null, loose: [] };
    const before = split(whole); let main = [], loose = [];
    const sort = (parts, n) => { let k = 0; for (const x of parts) (x.v < .01 || k++ < n ? main : loose).push(x.p); }; // farelos e vazios internos ficam com a peça
    if (before.length === 1 || before.length > 200 || before.some(b => b.v < 0)) sort(split(rest), before.filter(b => b.v >= .01).length || 1);
    else { const all = keep(wasm.Manifold.union(tools)); for (const b of before) { const r = keep(b.p.subtract(all)); if (!r.isEmpty()) sort(split(r), 1); } }
    if (!main.length) main = [loose.shift()];
    return { inside, main: loose.length ? join(main.map(fromSolid)) : fromSolid(rest), loose: loose.map(fromSolid) };
  } finally { trash.forEach(s => s.delete()); }
}

// Acrescenta um traço (polígonos com altura "depth") a uma peça. "color": número da cor, ou null para a cor da peça.
export async function extend(o, b, color) {
  await ready;
  const trash = [], keep = s => (trash.push(s), s);
  try {
    const whole = keep(toSolid(o)), c = color === null ? 0 : color + 1;
    const line = keep(keep(keep(keep(wasm.CrossSection.nonZero(b.polys)).extrude(b.depth, 0, 0, [1, 1], true)).transform(b.matrix)).setProperties(1, p => { p[0] = c; }));
    const extra = keep(line.subtract(whole)); if (extra.isEmpty() || extra.volume() < 1e-3) return null;
    return fromSolid(keep(whole.add(line)));
  } finally { trash.forEach(s => s.delete()); }
}

// Separa a linha em trechos: a fonte escolhida ou, para as letras russas que ela não tiver, a Nunito em cirílico
let russian;
const has = (font, c) => font.charToGlyphIndex(c) > 0;
function runs(line, font) {
  const out = [], none = new Set();
  for (const c of line) {
    let f = font; if (!/\s/.test(c) && !has(font, c)) { russian ||= opentype.parse(cyrillic.buffer.slice(cyrillic.byteOffset, cyrillic.byteOffset + cyrillic.byteLength)); if (has(russian, c)) f = russian; else none.add(c); }
    if (out.at(-1)?.f === f) out.at(-1).s += c; else out.push({ f, s: c });
  }
  if (none.size) throw new Error(`A fonte escolhida não tem estas letras: ${[...none].slice(0, 12).join(' ')}. Em “Abrir outra fonte…”, escolha uma que tenha.`);
  return out;
}
export async function textMesh(text, fontName, size, height) {
  await ready;
  if (!parsed.has(fontName)) addFont(fontName, fonts[fontName]);
  const font = parsed.get(fontName), polys = [];
  if (/[\u0600-\u0dff\ufb50-\ufdff\ufe70-\ufeff]/.test(text)) throw new Error('A ferramenta Palavras ainda não escreve em árabe, hindi, bengali e alfabetos parecidos.'); // essas letras se juntam de um jeito que a biblioteca não faz
  text.split('\n').forEach((line, row) => {
    let left = 0; for (const { f, s } of runs(line, font)) {
    let cur = [], x = 0, y = 0;
    const end = () => { if (cur.length > 2) polys.push(cur); cur = []; };
    for (const c of f.getPath(s, left, row * size * 1.25, size).commands) {
      if (c.type === 'M') { end(); cur.push([c.x, -c.y]); }
      else if (c.type === 'L') cur.push([c.x, -c.y]);
      else if (c.type === 'Z') end();
      else for (let i = 1; i <= 8; i++) {
        const t = i / 8, u = 1 - t;
        cur.push(c.type === 'Q'
          ? [u * u * x + 2 * u * t * c.x1 + t * t * c.x, -(u * u * y + 2 * u * t * c.y1 + t * t * c.y)]
          : [u ** 3 * x + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t ** 3 * c.x, -(u ** 3 * y + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t ** 3 * c.y)]);
      }
      if (c.type !== 'Z') { x = c.x; y = c.y; }
    }
    end(); left += f.getAdvanceWidth(s, size); }
  });
  if (!polys.length) throw new Error('Digite algum texto.');
  const cs = wasm.CrossSection.nonZero(polys), s = cs.extrude(height), d = fromSolid(s);
  cs.delete(); s.delete();
  return d;
}

// Área 2D de uma forma da galeria. mode: 'full' (inteira) ou 'line' (só o contorno, com espessura t). Devolve { body, groove } em mm.
function area(o, mode, size, t, keep) {
  const C = wasm.CrossSection, all = Object.values(o).flat(3), lo = [0, 1].map(k => Math.min(...all.map(q => q[k]))), hi = [0, 1].map(k => Math.max(...all.map(q => q[k])));
  const f = size / Math.max(hi[0] - lo[0], hi[1] - lo[1]), mm = q => [(q[0] - lo[0]) * f, (hi[1] - q[1]) * f];
  const fill = list => list.map(polys => keep(C.evenOdd(polys.map(c => c.map(mm)))));
  const pen = (list, w) => list.flat().flatMap(c => { const p = c.map(mm); if (c.closed) p.push(p[0]); return p.slice(1).map((b, i) => { const a = p[i], g = Math.atan2(b[1] - a[1], b[0] - a[0]), out = []; for (const [e, z] of [[b, -Math.PI / 2], [a, Math.PI / 2]]) for (let k = 0; k <= 12; k++) out.push([e[0] + w / 2 * Math.cos(g + z + k * Math.PI / 12), e[1] + w / 2 * Math.sin(g + z + k * Math.PI / 12)]); return out; }); });
  const parts = [], lines = o.l.length ? keep(C.nonZero(pen(o.l, mode === 'full' ? Math.max(.6, t / 2) : t))) : null;
  if (o.p.length) {
    const whole = keep(C.union(fill(o.p)));
    if (mode === 'full') parts.push(whole);
    else { parts.push(keep(whole.subtract(keep(whole.offset(-t, 'Miter', 4))))); if (lines) parts.push(keep(whole.intersect(lines))); }
  }
  parts.push(...fill(o.k)); if (o.s.length) parts.push(keep(C.nonZero(pen(o.s, t))));
  return { body: keep(C.union(parts)), groove: mode === 'full' ? lines : null };
}
// Forma da galeria em 3D: "loose" é o número de partes separadas
export async function shapeMesh(o, mode, size, height, t) {
  await ready; const trash = [], keep = s => (trash.push(s), s);
  try {
    const { body, groove } = area(o, mode, size, t, keep); let s = keep(body.extrude(height));
    if (groove) s = keep(s.subtract(keep(keep(groove.extrude(height)).translate(0, 0, height / 2)))); // detalhes: sulco até metade da altura
    const loose = s.decompose().map(keep).length;
    return { data: fromSolid(s), loose };
  } finally { trash.forEach(s => s.delete()); }
}
// Desenho em miniatura para o botão, com o mesmo cálculo da peça: caminhos SVG num quadro de 24 x 24
export async function shapeIcon(o, mode) {
  await ready; const trash = [], keep = s => (trash.push(s), s);
  try {
    const { body, groove } = area(o, mode, 20, mode === 'full' ? 1.6 : 1.6, keep), b = body.bounds(), ox = 12 - (b.min[0] + b.max[0]) / 2, oy = 12 + (b.min[1] + b.max[1]) / 2;
    return (groove ? keep(body.subtract(groove)) : body).toPolygons().map(p => 'M' + p.map(q => `${(q[0] + ox).toFixed(1)} ${(oy - q[1]).toFixed(1)}`).join('L') + 'Z').join('');
  } finally { trash.forEach(s => s.delete()); }
}
