// Operações sólidas (unir, furar, cortar) e texto 3D, com a biblioteca Manifold.
import { hidden } from './hidden.js';
import Module from 'manifold-3d';
import wasmBytes from '../node_modules/manifold-3d/manifold.wasm';
import opentype from 'opentype.js';
import fredoka from '../node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff';
import pacifico from '../node_modules/@fontsource/pacifico/files/pacifico-latin-400-normal.woff';
import bebas from '../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff';
import nunito from '../node_modules/@fontsource/nunito/files/nunito-latin-700-normal.woff';
import fredokaX from '../node_modules/@fontsource/fredoka/files/fredoka-latin-ext-700-normal.woff';
import pacificoX from '../node_modules/@fontsource/pacifico/files/pacifico-latin-ext-400-normal.woff';
import bebasX from '../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-ext-400-normal.woff';
import nunitoX from '../node_modules/@fontsource/nunito/files/nunito-latin-ext-700-normal.woff';
import cyrillic from '../node_modules/@fontsource/nunito/files/nunito-cyrillic-700-normal.woff';
import { MeshData, BASE, Notice } from './mesh.js';

let wasm;
const ready = Module({ wasmBinary: wasmBytes, locateFile: f => f }).then(w => { w.setup(); wasm = w; });

export const fonts = { 'Fredoka (arredondada)': fredoka, 'Pacifico (manuscrita)': pacifico, 'Bebas Neue (cartaz)': bebas, 'Nunito (limpa)': nunito };
const extra = { 'Fredoka (arredondada)': fredokaX, 'Pacifico (manuscrita)': pacificoX, 'Bebas Neue (cartaz)': bebasX }; // letras como Ł, č e Ş no mesmo desenho
const parsed = new Map(), parse = b => opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
export function addFont(name, bytes) { parsed.set(name, parse(bytes)); fonts[name] = bytes; }
const more = bytes => { if (!parsed.has(bytes)) parsed.set(bytes, parse(bytes)); return parsed.get(bytes); };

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
  if (!s || s.status() !== 'NoError' || s.isEmpty()) throw new Notice(`"${obj.name}" tem a malha aberta ou com defeito. Repare no Bambu Studio (botão direito → Reparar) e abra de novo.`);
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
    if (r.isEmpty()) throw new Notice('O furo apagou a peça inteira.');
    return fromSolid(r);
  } finally { trash.forEach(s => s.delete()); }
}

// Subtrai os itens negativos de uma peça. Devolve null se não sobrar nada.
export async function carveHoles(o, holes) {
  await ready; const trash = [], keep = s => (trash.push(s), s);
  try { const r = keep(keep(toSolid(o)).subtract(keep(wasm.Manifold.union(holes.map(h => keep(toSolid(h, false))))))); return r.isEmpty() || r.volume() < 1e-3 ? null : fromSolid(r); }
  finally { trash.forEach(s => s.delete()); }
}

// Farelos: pedacinhos pequenos demais para imprimir (mm³) que o corte cria. O que já era pequeno antes do corte fica.
const CRUMB = .1;
const partsOf = (m, keep) => m.decompose().map(p => { keep(p); return { p, v: p.volume() }; }).sort((a, b) => b.v - a.v);
function crumbTest(whole, keep) {
  const max = Math.min(CRUMB, whole.volume() * .05); let old;
  return ({ p, v }) => {
    if (v >= max || v < -1e-4) return false; // volume negativo: vazio interno, faz parte da peça
    old ||= partsOf(whole, keep).filter(x => Math.abs(x.v) < CRUMB).map(x => x.p.boundingBox()); const b = p.boundingBox();
    return !old.some(o => [0, 1, 2].every(k => b.min[k] > o.min[k] - 1e-3 && b.max[k] < o.max[k] + 1e-3));
  };
}
function tidy(m, isCrumb, keep) { // malha sem farelos, ou null se só havia farelos
  if (m.isEmpty() || m.volume() < 1e-3) return null;
  const l = partsOf(m, keep), good = l.filter(x => !isCrumb(x)); return good.length === l.length ? fromSolid(m) : good.some(x => x.v > 0) ? join(good.map(x => fromSolid(x.p))) : null;
}

export async function cut(obj, axis, offset) {
  await ready;
  const trash = [], keep = s => (trash.push(s), s), n = [0, 0, 0]; n[axis] = 1;
  try { const s = keep(toSolid(obj)), isCrumb = crumbTest(s, keep); return s.splitByPlane(n, offset).map(p => tidy(keep(p), isCrumb, keep)); }
  finally { trash.forEach(s => s.delete()); }
}

// Tesoura: "poly" é a região (em mm, no plano da tela) de um lado da linha; atravessa a peça na direção do olhar
export async function scissor(list, poly, matrix, depth) {
  await ready;
  const trash = [], keep = s => (trash.push(s), s);
  try {
    const blade = keep(keep(keep(wasm.CrossSection.nonZero([poly])).extrude(depth, 0, 0, [1, 1], true)).transform(matrix));
    return list.map(o => { const s = keep(toSolid(o)), isCrumb = crumbTest(s, keep); return s.split(blade).map(p => tidy(keep(p), isCrumb, keep)); });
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
  const trash = [], keep = s => (trash.push(s), s), split = m => partsOf(m, keep);
  try {
    const whole = keep(toSolid(o)), isCrumb = crumbTest(whole, keep), inside = [], tools = blades.map(b => keep(keep(keep(wasm.CrossSection.nonZero(b.polys)).extrude(b.depth, 0, 0, [1, 1], true)).transform(b.matrix)));
    let rest = whole, hit = false, swept = false;
    for (const t of tools) { const [a, b] = rest.split(t); keep(a); rest = keep(b); if (!a.isEmpty() && a.volume() > 1e-3) { hit = true; const d = tidy(a, isCrumb, keep); if (d) inside.push(d); } }
    if (!hit) return null;
    if (rest.isEmpty() || rest.volume() < 1e-3) return { inside, main: null, loose: [] };
    const before = split(whole); let main = [], loose = [];
    const sort = (parts, n) => { let k = 0; for (const x of parts) if (isCrumb(x)) swept = true; else (x.v < .01 || k++ < n ? main : loose).push(x.p); }; // vazios internos ficam com a peça
    if (before.length === 1 || before.length > 200 || before.some(b => b.v < 0)) sort(split(rest), before.filter(b => b.v >= .01).length || 1);
    else { const all = keep(wasm.Manifold.union(tools)); for (const b of before) { const r = keep(b.p.subtract(all)); if (!r.isEmpty()) sort(split(r), 1); } }
    if (!main.length && !loose.length) return { inside, main: null, loose: [] };
    if (!main.length) main = [loose.shift()];
    return { inside, main: loose.length || swept ? join(main.map(fromSolid)) : fromSolid(rest), loose: loose.map(fromSolid) };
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

// Fontes para um texto: a escolhida com o complemento dela; se faltar letra, a Nunito no texto todo, para não misturar desenhos; em último caso, as duas
const has = (font, c) => font.charToGlyphIndex(c) > 0;
function fontsFor(text, font, name) {
  const own = [font, extra[name]], wide = [nunito, nunitoX, cyrillic], get = f => (f instanceof Uint8Array ? more(f) : f), letters = [...new Set(text.replace(/\s/g, ''))];
  for (const l of [own, wide, [...own, ...wide]]) { const set = l.filter(Boolean).map(get); if (letters.every(c => set.some(f => has(f, c)))) return set; }
  const none = letters.filter(c => ![...own, ...wide].filter(Boolean).some(f => has(get(f), c)));
  if (none.some(c => /\p{Extended_Pictographic}/u.test(c))) throw new Notice(hidden('more') ? 'A ferramenta Palavras não faz emojis.' : 'A ferramenta Palavras não faz emojis. Em “Mais formas” há coração, estrelas e outros desenhos.');
  throw new Notice(`A fonte escolhida não tem estas letras: ${none.slice(0, 12).join(' ')}. Em “Abrir outra fonte…”, escolha uma que tenha.`);
}
// Separa a linha em trechos da mesma fonte
function runs(line, set) {
  const out = [];
  for (const c of line) { const f = set.find(f => has(f, c)) || set[0]; if (out.at(-1)?.f === f) out.at(-1).s += c; else out.push({ f, s: c }); }
  return out;
}
export async function textMesh(text, fontName, size, height) {
  await ready;
  if (!parsed.has(fontName)) addFont(fontName, fonts[fontName]);
  const font = parsed.get(fontName), polys = [];
  if (/[\u0600-\u0dff\ufb50-\ufdff\ufe70-\ufeff]/.test(text)) throw new Notice('A ferramenta Palavras ainda não escreve em árabe, hindi, bengali e alfabetos parecidos.'); // essas letras se juntam de um jeito que a biblioteca não faz
  text = text.normalize('NFC'); const set = fontsFor(text, font, fontName);
  text.split('\n').forEach((line, row) => {
    let left = 0; for (const { f, s } of runs(line, set)) {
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
  if (!polys.length) throw new Notice('Digite algum texto.');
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

// ───────── Imagem em 3D e Conferir impressão ─────────
const lot = async fn => { await ready; const trash = [], keep = s => (trash.push(s), s); try { return await fn(keep); } finally { trash.forEach(s => s.delete()); } };
const outer = (cs, keep) => keep(wasm.CrossSection.nonZero(cs.toPolygons().filter(p => p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0) > 0))); // sem os buracos

// Imagem: "levels" são contornos acumulados (o de cada cor já inclui os anteriores), então as cores se encostam sem fresta nem sobra
export const colorLayers = (levels, heights, plate, margin, minArea, holes = []) => lot(keep => {
  let before = null; const out = [];
  for (const [k, polys] of levels.entries()) {
    const all = keep(keep(wasm.CrossSection.evenOdd(polys)).simplify(.03)); let only = before ? keep(all.subtract(before)) : all; before = before ? keep(before.add(all)) : all;
    const good = only.decompose().map(keep).filter(c => c.area() > minArea); if (!good.length) { out.push(null); continue; }
    only = keep(wasm.CrossSection.union(good)); out.push(fromSolid(keep(keep(only.extrude(heights[k])).translate(0, 0, plate))));
  }
  let floor = null; if (plate && before && !before.isEmpty()) for (let g = 0; g <= 60; g += 2) { floor = outer(keep(keep(before.offset(margin + g, 'Round')).offset(-g, 'Round')), keep); if (floor.decompose().map(keep).length === 1) break; } // cresce e volta até ligar tudo
  if (floor && holes.length) floor = keep(floor.subtract(keep(wasm.CrossSection.evenOdd(holes)))); // o vazado atravessa a placa também
  return { layers: out, plate: floor && !floor.isEmpty() && fromSolid(keep(floor.extrude(plate))) };
});

// Imagem em duas cores: o fundo, inteiro, com "white" mm, e as linhas em cima dele, com "black" mm. both: linhas também na face de baixo, embutidas no fundo até a metade dele. loop: argola branca, que vai até o alto da peça
export const sheetSolid = (base, lines, white, black, both, loop = []) => lot(keep => {
  const flat = (p, min) => { const l = keep(keep(wasm.CrossSection.evenOdd(p)).simplify(.02)).decompose().map(keep).filter(c => c.area() > min); return l.length ? keep(wasm.CrossSection.union(l)) : null; }, up = (c, z, d) => keep(keep(c.extrude(d)).translate(0, 0, z));
  const B = flat(base, .3), L0 = B && flat(lines, .1), L = L0 && keep(L0.intersect(B)); if (!L || L.isEmpty()) return null;
  const low = Math.min(black, white / 2), ink = up(L, white, black);
  let body = both ? keep(up(B, low, white - low).add(up(keep(B.subtract(L)), 0, low))) : up(B, 0, white); const T0 = loop.length && flat(loop, .3), T = T0 && keep(T0.subtract(L)); if (T && !T.isEmpty()) body = keep(body.add(up(T, white, black)));
  return { base: fromSolid(body), lines: fromSolid(both ? keep(ink.add(up(L, 0, low))) : ink) };
});

// Conferência: junta as peças que se encostam e devolve cada conjunto já unido
export const touching = list => lot(keep => {
  const bad = [], ok = []; for (const [i, o] of list.entries()) { try { ok.push({ i, s: keep(toSolid(o, false)) }); } catch (e) { if (!(e instanceof Notice)) throw e; bad.push(i); } }
  const up = ok.map((_, k) => k), root = k => (up[k] === k ? k : (up[k] = root(up[k]))), count = s => s.decompose().map(keep).length, n = ok.map(x => count(x.s)), box = ok.map(x => x.s.boundingBox());
  for (let a = 0; a < ok.length; a++) for (let b = a + 1; b < ok.length; b++) { if (root(a) === root(b) || [0, 1, 2].some(k => box[a].min[k] > box[b].max[k] + .01 || box[b].min[k] > box[a].max[k] + .01)) continue; if (count(keep(ok[a].s.add(ok[b].s))) < n[a] + n[b]) up[root(b)] = root(a); }
  const sets = new Map(); ok.forEach((x, k) => { const r = root(k); if (!sets.has(r)) sets.set(r, []); sets.get(r).push(x); });
  return { bad, sets: [...sets.values()].map(l => ({ of: l.map(x => x.i), data: fromSolid(l.length === 1 ? l[0].s : keep(wasm.Manifold.union(l.map(x => x.s)))) })) };
});

// ───────── Enfeite giratório ─────────
// Medidas em mm, com o centro dos anéis em (0, 0) e a base em z = 0. Os três anéis giram no mesmo eixo vertical (y).
export const GYRO = { h: 4, inner: 27.2, wide: 4, gap: .4, bevel: .6, hook: [42.96, 4, 1.6] };
// Junta entre os anéis: um cone de 45° dentro de um furo também em cone, com 0,23 mm de folga em toda a volta. Medidas do gyro original (cone de 1,2 mm) com 0,1 mm a mais no cone e no furo: segura um pouco mais e gira igual.
// Uma versão anterior tinha ponta larga com pescoço fino: apertava e quebrava depois de girar algumas vezes.
// Cada ponto: [raio, distância a partir da face de fora do anel de dentro]
const PIN = [[0, -1], [1.3, -1], [1.3, 0], [0, 1.3]], HOLE = [[0, 0], [1.62, 0], [0, 1.62]];
export const gyroRings = () => lot(keep => {
  const { h, inner, wide, gap, bevel: b, hook: [hy, hr, hh] } = GYRO, turn = (p, n) => keep(keep(wasm.CrossSection.evenOdd([p])).revolve(n));
  const ring = r => turn([[r + b, 0], [r + wide - b, 0], [r + wide, b], [r + wide, h - b], [r + wide - b, h], [r + b, h], [r, h - b], [r, b]], 240);
  const both = (p, r) => { const one = keep(keep(turn(p, 48).rotate(-90, 0, 0)).translate(0, r, h / 2)); return keep(one.add(keep(one.rotate(0, 0, 180)))); };
  const at = [0, 1, 2].map(k => inner + k * (wide + gap)), list = at.map((r, k) => {
    let s = ring(r); if (k === 2) { const flat = (q, z, t) => keep(keep(keep(wasm.CrossSection.circle(q, 64)).extrude(t)).translate(0, hy, z)), low = (q, z, t) => keep(keep(wasm.Manifold.cube([q * 2, 4, t])).translate(-q, r + wide - 3, z)); // argola, com as bordas chanfradas
      s = keep(s.add(keep(wasm.Manifold.hull([flat(hr - b, 0, h), flat(hr, b, h - 2 * b), low(hr - b, 0, h), low(hr, b, h - 2 * b)])))); s = keep(s.subtract(flat(hh, -1, h + 2))); }
    if (k) s = keep(s.subtract(both(HOLE, at[k - 1] + wide))); if (k < 2) s = keep(s.add(both(PIN, r + wide))); return s;
  });
  return list.map(fromSolid);
});
// Figura: contornos → peça da altura dos anéis
export const plate = (polys, h, min) => lot(keep => { const l = keep(keep(wasm.CrossSection.evenOdd(polys)).simplify(.02)).decompose().map(keep).filter(c => c.area() > min); return l.length ? { data: fromSolid(keep(keep(wasm.CrossSection.union(l)).extrude(h))), n: l.length } : null; });
// Figura pintada: une ao anel de dentro sem perder as cores. over: onde os dois se cruzam, vale a cor do anel; senão, a da figura
export const weld = (fig, ring, over) => lot(keep => { const at = data => keep(toSolid({ name: '', data, pos: [0, 0, 0] })), a = at(over ? ring : fig), b = at(over ? fig : ring); return fromSolid(keep(a.add(keep(b.subtract(a))))); });
// Na mesa, a figura fica rente ao anel de dentro: são partes diferentes, e cada uma pode ter a sua cor. A folga de 0,02 mm evita que os pontos se fundam ao juntar as malhas; é menor que o vão que o Bambu Studio fecha ao fatiar (raio padrão de 0,049 mm)
export const beside = (fig, ring) => lot(keep => { const at = data => keep(toSolid({ name: '', data, pos: [0, 0, 0] })), s = 1 - .02 / GYRO.inner, mid = GYRO.h / 2, grown = keep(keep(keep(at(ring).translate(0, 0, -mid)).scale([s, s, 1.01])).translate(0, 0, mid)), l = keep(at(fig).subtract(grown)).decompose().map(keep).filter(s => s.volume() > .5); return l.length ? fromSolid(l.length === 1 ? l[0] : keep(wasm.Manifold.union(l))) : fig; });
// Figura a partir de um modelo da mesa: vira de frente (se preciso), apara a parte de trás, encaixa e prende no anel de dentro.
// Tudo cabe numa esfera do tamanho desse anel, então gira sem bater. at: { front, flat, cut (0 a 1), size, dx, dy, free (mm de folga até o anel, quando só a ponte encosta) }; ring: menor círculo dos pontos; tie: escolhe onde vão as pontes
export const gyroFigure = (o, at, ring, tie) => lot(keep => {
  const { h, inner, wide } = GYRO, mid = h / 2, R = at.free ? inner - at.free : inner + 1.6; let s = keep(toSolid(o)); if (at.front) s = keep(s.rotate(-90, 0, 0)); // a frente (-y) fica para cima e o alto vira o lado da argola
  let b = s.boundingBox(); const low = b.min[2] + (b.max[2] - b.min[2]) * at.cut; if (at.cut > 0) s = keep(s.trimByPlane([0, 0, 1], low)); if (s.isEmpty()) return null;
  b = s.boundingBox(); const tall = b.max[2] - low, shell = keep(s.hull()).getMesh(), V = shell.vertProperties, np = shell.numProp, P = []; for (let i = 0; i < V.length; i += np) P.push([V[i], V[i + 1], V[i + 2] - low]);
  const [cx, cy, r] = ring(P), F = R - (at.free ? .2 : .5); let k = F / Math.max(r, 1e-6); if (!at.flat) for (const [x, y, z] of P) { const q = (x - cx) ** 2 + (y - cy) ** 2 + z * z; if (q > 1e-9) k = Math.min(k, (4 * z + Math.sqrt(16 * z * z + 4 * q * (F * F - mid * mid))) / (2 * q)); }
  k *= at.size / 100; const kz = at.flat ? h / tall : Math.max(k, h / tall); // nunca mais baixa que os anéis
  s = keep(keep(keep(s.translate(-cx, -cy, -low)).scale([k, k, kz])).translate(at.dx, at.dy, 0));
  if (P.some(([x, y, z]) => ((x - cx) * k + at.dx) ** 2 + ((y - cy) * k + at.dy) ** 2 + (z * kz - mid) ** 2 > R * R)) s = keep(s.intersect(keep(keep(wasm.Manifold.sphere(R, 160)).translate(0, 0, mid)))); if (s.isEmpty()) return null;
  const whole = m => m.decompose().map(keep).filter(x => x.volume() > 1); let bodies = whole(s); if (!bodies.length) return null; if (bodies.length > 1 || s.numTri() !== bodies[0].numTri()) { s = keep(wasm.Manifold.union(bodies)); bodies = whole(s); } // partes sobrepostas viram uma só; farelos e vazios fechados somem
  const level = x => { const q = x.boundingBox(); return Math.min(mid, (q.min[2] + q.max[2]) / 2); }, cuts = bodies.map(x => keep(x.slice(level(x)))); const bars = tie(cuts.map(x => x.toPolygons())); if (bars.length) s = keep(s.add(keep(wasm.Manifold.union(bars.map(p => keep(keep(wasm.CrossSection.nonZero([p])).extrude(h)))))));
  const hoop = keep(keep(wasm.Manifold.cylinder(h, inner + wide - .5, inner + wide - .5, 120)).subtract(keep(keep(wasm.Manifold.cylinder(h + 2, inner, inner, 120)).translate(0, 0, -1)))), n = keep(s.add(hoop)).decompose().map(keep).filter(x => x.volume() > 0).length;
  const X = P.map(p => p[0]), Y = P.map(p => p[1]), half = l => (l.reduce((a, v) => Math.min(a, v)) + l.reduce((a, v) => Math.max(a, v))) / 2; // mid: meio da figura em relação ao centro do anel, sem contar dx e dy
  return { data: fromSolid(s), bars, n, mid: [(half(X) - cx) * k, (half(Y) - cy) * k], slice: keep(wasm.CrossSection.union([keep(s.slice(mid)), ...cuts])).toPolygons(), top: Math.max(h, s.boundingBox().max[2]) };
});
export { join as gather };
