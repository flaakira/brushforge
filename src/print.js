// Prepara um desenho para sair numa peça só. Tudo em pixels; "pm" = pixels por mm.
// Distância (ao quadrado) de cada pixel ao ponto marcado mais próximo, e qual ponto é esse
export function near(mask, w, h) {
  const n = w * h, INF = 1e12, D = new Float64Array(n), F = new Int32Array(n).fill(-1), m = Math.max(w, h), f = new Float64Array(m), g = new Int32Array(m), v = new Int32Array(m), z = new Float64Array(m + 1);
  for (let i = 0; i < n; i++) { D[i] = mask[i] ? 0 : INF; if (mask[i]) F[i] = i; }
  const line = (at, step, len) => {
    let k = -1; for (let q = 0; q < len; q++) { f[q] = D[at + q * step]; g[q] = F[at + q * step]; }
    for (let q = 0; q < len; q++) { if (f[q] >= INF) continue; let s = -Infinity; while (k >= 0) { const p = v[k]; s = (f[q] + q * q - f[p] - p * p) / (2 * (q - p)); if (s > z[k]) break; k--; } if (k < 0) s = -Infinity; v[++k] = q; z[k] = s; z[k + 1] = Infinity; }
    if (k < 0) return; for (let q = 0, j = 0; q < len; q++) { while (z[j + 1] < q) j++; const p = v[j]; D[at + q * step] = (q - p) ** 2 + f[p]; F[at + q * step] = g[p]; }
  };
  for (let x = 0; x < w; x++) line(x, w, h); for (let y = 0; y < h; y++) line(y * w, 1, w); return { D, F };
}
export const not = m => m.map(v => (v ? 0 : 1)), fat = (m, w, h, r) => { const { D } = near(m, w, h); return Uint8Array.from(D, d => (d <= r * r ? 1 : 0)); };
// Ilhas: grupos de pixels que se encostam
export function islands(m, w, h, diag = true) {
  const of = new Int32Array(w * h).fill(-1), list = [];
  for (let s = 0; s < m.length; s++) { if (!m[s] || of[s] >= 0) continue; const id = list.length, px = [s]; of[s] = id; let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let q = 0; q < px.length; q++) { const i = px[q], x = i % w, y = (i - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy || !diag && dx && dy) continue; const X = x + dx, Y = y + dy, j = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && m[j] && of[j] < 0) { of[j] = id; px.push(j); } } } list.push({ id, px, x0, y0, x1, y1, w: x1 - x0 + 1, h: y1 - y0 + 1 }); }
  return { of, list };
}
export const plug = (m, w, h, max) => { for (const c of islands(not(m), w, h, false).list) if (c.px.length < max) for (const i of c.px) m[i] = 1; return m; }; // preenche buraquinhos
// Esqueleto de 1 pixel (Zhang-Suen), olhando só a borda a cada volta
function thin(src, w) {
  const m = Uint8Array.from(src), N = [-w, -w + 1, 1, w + 1, w, w - 1, -1, -w - 1]; let edge = []; for (let i = 0; i < m.length; i++) if (m[i] && N.some(d => !m[i + d])) edge.push(i);
  for (let idle = 0, pass = 0; idle < 2; pass ^= 1) {
    const out = []; for (const i of edge) { if (!m[i]) continue; const p = N.map(d => m[i + d]), b = p.reduce((a, v) => a + v, 0); if (b < 2 || b > 6) continue; let a = 0; for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) a++; if (a !== 1) continue; if (pass ? p[0] * p[2] * p[6] || p[0] * p[4] * p[6] : p[0] * p[2] * p[4] || p[2] * p[4] * p[6]) continue; out.push(i); }
    for (const i of out) m[i] = 0; idle = out.length ? 0 : idle + 1; if (out.length) { const s = new Set(edge.filter(i => m[i])); for (const i of out) for (const d of N) if (m[i + d]) s.add(i + d); edge = [...s]; }
  }
  return m;
}
// O mesmo, um pixel por vez, da borda para o meio e sem nunca apagar uma ponta
function peel(src, w, depth) {
  const m = Uint8Array.from(src), N = [-w, -w + 1, 1, w + 1, w, w - 1, -1, -w - 1], l = []; for (let i = 0; i < m.length; i++) if (m[i]) l.push(i); l.sort((a, b) => depth[a] - depth[b] || a - b);
  for (let on = true; on;) { on = false; for (const i of l) { if (!m[i]) continue; let b = 0, x = 0; for (let k = 0; k < 8; k++) b += m[i + N[k]]; if (b < 3) continue; for (let k = 0; k < 8; k += 2) if (!m[i + N[k]] && (m[i + N[k + 1]] || m[i + N[(k + 2) % 8]])) x++; if (x === 1) { m[i] = 0; on = true; } } }
  return m;
}
// O primeiro sai mais limpo, mas pode sumir com uma linha inclinada; as linhas que ele perdeu vêm do segundo
export function bones(src, w, h) {
  const A = thin(src, w), depth = near(not(src), w, h).D, B = peel(src, w, depth), { D, F } = near(A, w, h), lost = Uint8Array.from(B, (v, i) => (v && D[i] > 9 ? 1 : 0));
  for (const c of islands(lost, w, h).list) { let deep = 0; for (const i of c.px) deep = Math.max(deep, depth[i]); if (c.px.length < Math.max(6, 2.3 * Math.sqrt(deep))) continue; for (const i of c.px) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const j = i + y * w + x; if (B[j]) A[j] = 1; } const i = c.px.reduce((a, b) => (D[b] < D[a] ? b : a)); if (F[i] >= 0 && D[i] < (Math.sqrt(deep) + 4) ** 2) stroke(A, w, h, i, F[i], .8); }
  return A;
}
const around = (m, i, w) => [-w, 1, w, -1, -w + 1, w + 1, w - 1, -w - 1].map(d => i + d).filter(j => m[j]);
const ends = (m, w) => { const l = []; for (let i = 0; i < m.length; i++) if (m[i] && around(m, i, w).length === 1) l.push(i); return l; };
function trim(m, w, min) { // tira as pontinhas curtas que saem de uma linha
  const bg = islands(not(m), w, m.length / w, false).of, ring = i => { let a = -1; for (const d of [-w - 1, -w, -w + 1, -1, 1, w - 1, w, w + 1]) { const b = bg[i + d]; if (b >= 0) { if (a >= 0 && a !== b) return true; a = b; } } return false; }; // faz parte de um laço fechado (dentro e fora são regiões diferentes): nunca cortar
  for (const e of ends(m, w)) { if (ring(e)) continue; const path = [e], seen = new Set(path); let i = e, fork = false; while (path.length <= min) { let l = around(m, i, w).filter(j => !seen.has(j)); if (!l.length) break; if (l.length > 1) { const x = l[0], beside = l.every(j => j === x || Math.abs(j % w - x % w) <= 1 && Math.abs(Math.floor(j / w) - Math.floor(x / w)) <= 1); if (!beside || l.length > 2) { fork = true; break; } for (const j of l) seen.add(j); } if (l.some(ring)) { fork = true; break; } i = l[0]; seen.add(i); path.push(i); } if (fork && path.length < min) { for (const j of path) m[j] = 0; if (path.some(j => around(m, j, w).some(q => around(m, q, w).length < 2))) for (const j of path) m[j] = 1; } }
}
export function stroke(m, w, h, a, b, r, put) { // risco de ponta redonda entre dois pixels
  const ax = a % w, ay = Math.floor(a / w), dx = b % w - ax, dy = Math.floor(b / w) - ay, L = dx * dx + dy * dy || 1, R = Math.ceil(r);
  for (let y = Math.max(1, Math.min(ay, ay + dy) - R); y <= Math.min(h - 2, Math.max(ay, ay + dy) + R); y++) for (let x = Math.max(1, Math.min(ax, ax + dx) - R); x <= Math.min(w - 2, Math.max(ax, ax + dx) + R); x++) { const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)); if ((x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2 <= r * r) { m[y * w + x] = 1; put?.(y * w + x); } }
}

// 1 a 3: linhas iguais, limpeza e falhas fechadas. Devolve a máscara e a cor de cada pixel
function clean(flat, pm, width, even) {
  const pad = Math.ceil(width * pm * 2) + 6, w = flat.w + pad * 2, h = flat.h + pad * 2, L = new Int8Array(w * h).fill(-1); for (let y = 0; y < flat.h; y++) L.set(flat.label.subarray(y * flat.w, (y + 1) * flat.w), (y + pad) * w + pad);
  const raw = Uint8Array.from(L, k => (k >= 0 ? 1 : 0)), M = new Uint8Array(w * h), mm2 = pm * pm, r = width * pm / 2;
  for (const c of islands(raw, w, h).list) if (c.px.length >= 1.2 * mm2 || Math.max(c.w, c.h) >= 3 * pm) for (const i of c.px) M[i] = 1;
  const depth = near(not(M), w, h).D, S = bones(M, w, h), big = new Uint8Array(w * h);
  // Áreas cheias: procura com larguras cada vez maiores. O que é comprido (mais de 4 vezes a largura) é um traço grosso; o que resta dele nos cruzamentos também não conta, e um grupo de larguras muito diferentes espera a próxima volta
  for (let t = r * 3, top = depth.reduce((q, v) => Math.max(q, v), 0), first = true; t * t < top; t *= 1.5, first = false) for (const c of islands(fat(Uint8Array.from(depth, v => (v > t * t ? 1 : 0)), w, h, t).map((v, i) => v && M[i]), w, h).list) { let deep = 1; for (const i of c.px) deep = Math.max(deep, depth[i]); if (c.px.length / (4 * deep) <= 4 && deep <= (t * 2.5) ** 2 && (first || deep >= (t * 1.5) ** 2)) for (const i of c.px) big[i] = 1; }
  const solid = Uint8Array.from(M, (v, i) => (v && (big[i] || !even) ? 1 : 0)), { list } = islands(M, w, h);
  for (const c of list) { let bone = 0, deep = 0; for (const i of c.px) { bone += S[i]; deep = Math.max(deep, depth[i]); } if (bone < 4 * Math.sqrt(deep)) for (const i of c.px) solid[i] = 1; } // bolinhas (olhos, botões) ficam como são
  for (let i = 0; i < S.length; i++) if (S[i] && solid[i] && even) S[i] = 0;
  trim(S, w, Math.max(3, r * 2.2)); const touch = fat(solid, w, h, 2); if (even) for (const c of islands(S, w, h).list) if (c.px.length < r * 3 && c.px.some(i => touch[i]) && c.px.filter(i => touch[i] && around(S, i, w).length < 2).length < 2) for (const i of c.px) S[i] = 0; // quinas de áreas cheias não são linhas
  const tips = ends(S, w), gap = 1.8 * pm, dist = (a, b) => Math.hypot(a % w - b % w, Math.floor(a / w) - Math.floor(b / w)), mate = tips.map(a => tips.reduce((q, b) => (a !== b && dist(a, b) <= gap && (q < 0 || dist(a, b) < dist(a, q)) ? b : q), -1)); tips.forEach((a, k) => { const b = mate[k]; if (b > a && mate[tips.indexOf(b)] === a) stroke(S, w, h, a, b, .8); });
  const thick = fat(S, w, h, even ? r : Math.min(r, .5 * pm)); let out = Uint8Array.from(solid, (v, i) => (v || thick[i] ? 1 : 0)); plug(out, w, h, 1.5 * mm2);
  for (const c of islands(out, w, h).list) if (c.px.length < 1.2 * mm2) for (const i of c.px) out[i] = 0;
  const { F } = near(raw, w, h); return { w, h, M: out, L: Int8Array.from(out, (v, i) => (v ? L[F[i]] : -1)) };
}
// Ligações possíveis entre ilhas vizinhas: { a, b, all: [[distância, ponto em a, ponto em b], …] do menor para o maior }
function links(M, w, h) {
  const { of, list } = islands(M, w, h); if (list.length < 2) return { of, list, pairs: [] }; const { F } = near(M, w, h), map = new Map();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; for (const j of [x < w - 1 ? i + 1 : -1, y < h - 1 ? i + w : -1]) { if (j < 0) continue; let p = F[i], q = F[j], a = of[p], b = of[q]; if (a === b) continue; if (a > b) [a, b, p, q] = [b, a, q, p]; const key = a * 65536 + b; if (!map.has(key)) map.set(key, { a, b, all: [] }); map.get(key).all.push([Math.hypot(p % w - q % w, Math.floor(p / w) - Math.floor(q / w)), p, q]); } }
  const pairs = [...map.values()]; for (const p of pairs) p.all.sort((s, t) => s[0] - t[0]); return { of, list, pairs: pairs.sort((s, t) => s.all[0][0] - t.all[0][0]) };
}
const dice = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// 4: liga o que ficou solto. how: { width, move (0 = só perninha, 1 = encosta no contorno o que está perto), lim (quanto pode andar, em fração do desenho), turn (sorteio de outra posição), twin (duas perninhas nas partes maiores) }
export function model(flat, pm, how, even) {
  const { w, h, M, L } = clean(flat, pm, how.width, even), { list, pairs } = links(M, w, h); if (!list.length) return null; const r = how.width * pm / 2, rnd = dice(how.turn * 7919 + 13), main = list.reduce((a, c) => (c.px.length > a.px.length ? c : a)), up = list.map((_, i) => i), root = i => { while (up[i] !== i) i = up[i]; return i; };
  const tree = new Map(list.map(c => [c.id, []])), cost = p => p.all[0][0] * (how.move === 1 && (p.a === main.id || p.b === main.id) ? .25 : 1); pairs.sort((a, b) => cost(a) - cost(b)); for (const p of pairs) { const a = root(p.a), b = root(p.b); if (a === b) continue; up[a] = b; const max = p.all[0][0] * 1.6 + pm, pool = how.turn ? p.all.filter(q => q[0] <= max) : p.all, s = pool[how.turn ? Math.floor(rnd() * pool.length) : 0]; tree.get(p.a).push([p.b, s[2], s[1], p]); tree.get(p.b).push([p.a, s[1], s[2], p]); }
  const shift = new Map([[main.id, [0, 0]]]), legs = [], todo = [main.id]; let moved = 0; const xy = i => [i % w, Math.floor(i / w)], span = Math.max(...['x', 'y'].map(k => Math.max(...list.map(c => c[k + 1])) - Math.min(...list.map(c => c[k + 0])) + 1));
  while (todo.length) { const at = todo.pop(), d0 = shift.get(at); for (const [id, p, q, pair] of tree.get(at)) { // p: ponto da parte solta; q: ponto de quem a segura
    if (shift.has(id)) continue; const c = list[id], [px, py] = xy(p), [qx, qy] = xy(q), len = Math.hypot(qx - px, qy - py) || 1, host = list[at], within = c.x0 >= host.x0 && c.x1 <= host.x1 && c.y0 >= host.y0 && c.y1 <= host.y1, base = within ? d0 : [0, 0]; // o que está dentro de uma parte anda junto com ela
    const touch = how.move === 1, can = how.move && Math.max(c.w, c.h) < span * .45 && (touch ? at === main.id && len <= span * how.lim : true), go = can ? (touch ? 1 + r * .9 / len : Math.min(how.move, span * how.lim / len)) : 0, d = [base[0] + Math.round((qx - px) * go), base[1] + Math.round((qy - py) * go)]; if (d[0] || d[1]) moved++;
    shift.set(id, d); todo.push(id); if (!touch) { legs.push([p, d, q, d0]); if (how.twin && Math.max(c.w, c.h) > r * 8) { const far = pair.all.find(s => { const e = pair.a === id ? s[1] : s[2]; return s[0] < len * 2 + pm && Math.hypot(e % w - px, Math.floor(e / w) - py) > r * 6; }); if (far) legs.push(pair.a === id ? [far[1], d, far[2], d0] : [far[2], d, far[1], d0]); } }
  } }
  const out = new Uint8Array(w * h), C = new Int8Array(w * h).fill(-1), leg = new Uint8Array(w * h), to = (i, d) => { const x = i % w + d[0], y = Math.floor(i / w) + d[1]; return x > 0 && y > 0 && x < w - 1 && y < h - 1 ? y * w + x : -1; };
  for (const c of list) { const d = shift.get(c.id) || [0, 0]; for (const i of c.px) { const j = to(i, d); if (j >= 0) { out[j] = 1; C[j] = L[i]; } } }
  const own = Uint8Array.from(out), add = (a, b) => stroke(out, w, h, a, b, r, i => { if (!own[i]) leg[i] = 1; }); let n = 0;
  for (const [p, d, q, e] of legs) { const a = to(p, d), b = to(q, e); if (a >= 0 && b >= 0) { add(a, b); n++; } }
  for (let k = 0; k < 6; k++) { const l = links(out, w, h); if (l.list.length < 2) break; const g = l.list.map((_, i) => i), top = i => { while (g[i] !== i) i = g[i]; return i; }; for (const p of l.pairs) { const a = top(p.a), b = top(p.b); if (a !== b) { g[a] = b; add(p.all[0][1], p.all[0][2]); n++; } } } // garantia: sempre uma peça só
  plug(out, w, h, 1.5 * pm * pm); const { F } = near(own, w, h); for (let i = 0; i < out.length; i++) if (out[i] && C[i] < 0) C[i] = C[F[i]];
  return { w, h, label: C, colors: flat.colors, leg, legs: n, moved, parts: list.length, width: how.width };
}
// Os três jeitos. A cada rodada mudam a posição das perninhas, a espessura e o quanto as partes andam
export const plans = (round, width) => { const k = round % 4, rnd = dice(round * 977 + 5), W = f => Math.max(1.2, +(width * f).toFixed(2)), lim = l => (round < 4 ? l[k] : .04 + rnd() * .06); return [
  { name: 'A. Perninhas', width: W([1, 1.15, .9, 1.25][k]), move: 0, turn: round, twin: round % 2 === 1 },
  { name: 'B. Aproximar', width: W([1, .9, 1.2, 1.1][k]), move: 1, lim: lim([.1, .065, .085, .045]), turn: round },
  { name: 'C. Mistura', width: W([1.25, 1.4, 1.1, 1.5][k]), move: [.5, .3, .7, .4][k], lim: lim([.05, .03, .07, .04]), turn: round, twin: round % 2 === 0 && round > 0 }]; };

// ───────── Traços finos demais para a impressora ─────────
// Em cada cor, menos a que ocupa mais espaço, o que tem menos de "width" mm engrossa até essa largura, por cima da cor vizinha. Não sai do desenho nem passa por cima de outro traço
export const THIN = .45;
export function bold(map, pm, width = THIN) {
  const { w, h, label } = map, r = width * pm / 2; if (!(r > .5) || map.colors.length < 2) return map;
  const p = Math.ceil(r) + 3, W = w + p * 2, H = h + p * 2, A = pad(label, w, h, p, -1), n = map.colors.map(() => 0); for (const k of label) if (k >= 0) n[k]++; const base = n.indexOf(Math.max(...n)), out = A.slice(), kept = new Uint8Array(W * H), order = n.map((_, k) => k).filter(k => n[k] && k !== base).sort((a, b) => n[b] - n[a]);
  for (const k of order) {
    const M = Uint8Array.from(A, v => (v === k ? 1 : 0)), D = near(not(M), W, H).D, core = fat(Uint8Array.from(D, v => (v > r * r ? 1 : 0)), W, H, r + 1.5), S = bones(M, W, H), slim = S.map((v, i) => (v && !core[i] ? 1 : 0));
    for (const c of islands(slim, W, H).list) if (c.px.length < r * 1.5 && c.px.some(i => core[i - 1] || core[i + 1] || core[i - W] || core[i + W])) for (const i of c.px) slim[i] = 0; // quina de área cheia não é traço
    const F = fat(slim, W, H, r); for (let i = 0; i < F.length; i++) if (F[i] && A[i] >= 0 && (A[i] === base || A[i] === k) && !kept[i]) { out[i] = k; kept[i] = 1; }
  }
  const o = new label.constructor(w * h); for (let y = 0; y < h; y++) o.set(out.subarray((y + p) * W + p, (y + p) * W + p + w), y * w); return { ...map, label: o };
}

// Mapa grande demais para os 3 modelos: junta os pixels em blocos; no empate fica a cor que ocupa menos espaço, para os traços não sumirem
export function halve(map, max = 700) {
  const f = Math.ceil(Math.max(map.w, map.h) / max); if (f < 2) return map; const w = Math.ceil(map.w / f), h = Math.ceil(map.h / f), label = new map.label.constructor(w * h).fill(-1), all = map.colors.map(() => 0); for (const k of map.label) if (k >= 0) all[k]++;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = new Map(); for (let b = y * f; b < Math.min(map.h, y * f + f); b++) for (let a = x * f; a < Math.min(map.w, x * f + f); a++) { const k = map.label[b * map.w + a]; n.set(k, (n.get(k) || 0) + 1); } let best = -1, top = 0; for (const [k, v] of n) if (v > top || v === top && k >= 0 && (best < 0 || all[k] < all[best])) { best = k; top = v; } label[y * w + x] = best; }
  return { ...map, w, h, label };
}

// ───────── Fundo inteiro com as linhas por cima ─────────
// O desenho como ele é (M: linhas; pm: pixels por mm). Devolve L = linhas, com pelo menos 0,8 mm, e B = a silhueta inteira, com os vãos preenchidos e numa peça só. edge: borda do fundo em volta, em mm
export function sheet({ w: w0, h: h0, M }, pm, edge) {
  const wide = Math.max(w0, h0) * .04, pad = Math.ceil(Math.max(4 * pm, wide * 1.2) + edge * pm) + 3, w = w0 + pad * 2, h = h0 + pad * 2, L = new Uint8Array(w * h), grow = (m, r) => (r > 0 ? fat(m, w, h, r) : m), fill = m => { const { of, list } = islands(not(m), w, h, false), out = of[0]; return list.length < 2 ? m.slice() : Uint8Array.from(of, v => (v === out ? 0 : 1)); };
  for (let y = 0; y < h0; y++) L.set(M.subarray(y * w0, (y + 1) * w0), (y + pad) * w + pad); for (const c of islands(L, w, h).list) if (c.px.length < .15 * pm * pm) for (const i of c.px) L[i] = 0; if (!L.some(v => v)) return null;
  const S = bones(L, w, h), f4 = fat(S, w, h, .4 * pm), K = L.map((v, i) => v | f4[i]), B = fill(K); // o fundo acaba no traço: só as linhas e o que elas cercam
  let area = 0; for (const v of B) area += v;
  for (const f of [.25, .5, .75, 1]) { // contorno aberto: fecha o vão (até uns 8% do desenho) e enche o miolo, se ele for grande ou comprido; reentrância pequena do contorno é lado de fora
    const r = wide * f, full = fill(grow(K, r)), G = not(grow(not(full), r)), gap = 4 * r * r;
    for (const { px } of islands(G.map((v, i) => (v && !B[i] ? 1 : 0)), w, h, false).list) {
      if (px.length < 5 * gap) continue; let a = w, b = 0, d = h, e = 0; for (const i of px) { const x = i % w, y = (i - x) / w; a = Math.min(a, x); b = Math.max(b, x); d = Math.min(d, y); e = Math.max(e, y); }
      if (px.length > .04 * area || ((b - a) ** 2 + (e - d) ** 2) / px.length > 8) for (const i of px) B[i] = 1;
    }
  }
  B.set(fill(B));
  for (let t = 0; t < 40; t++) { const { list, of } = islands(B, w, h, false); if (list.length < 2) break; const main = list.reduce((a, c) => (c.px.length > a.px.length ? c : a)), { D, F } = near(Uint8Array.from(of, k => (k === main.id ? 1 : 0)), w, h), c = list.filter(c => c !== main).map(c => c.px.reduce((a, b) => (D[b] < D[a] ? b : a))).reduce((a, b) => (D[b] < D[a] ? b : a)); stroke(B, w, h, c, F[c], pm); } // partes soltas: uma ponte de 2 mm
  return { w, h, pad, L: K, B: grow(B, edge * pm) };
}

// ───────── Argola para chaveiro ─────────
// S: silhueta; hole: furo em mm; ang: lado em que ela fica, visto do centro de massa (radianos, y para baixo). A argola sai por esse lado até o furo ficar livre, e um pescoço a prende na borda.
// spot: em vez do lado, o ponto escolhido, em mm a partir do centro de massa; a argola vai para a borda mais perto dele
// Devolve tudo numa grade com "p" pixels a mais de cada lado: ring (só o que passa da silhueta), hole e touch (o pixel da silhueta, na grade antiga, onde ela encosta)
export const LOOP = 2.5; // largura da argola em volta do furo, em mm
export const pad = (m, w, h, p, fill = 0) => { const W = w + p * 2, o = new m.constructor(W * (h + p * 2)).fill(fill); for (let y = 0; y < h; y++) o.set(m.subarray(y * w, (y + 1) * w), (y + p) * W + p); return o; };
export function hang(S0, w0, h0, pm, hole, ang, spot) {
  const r = hole / 2 * pm, R = r + LOOP * pm, p = Math.ceil(R * 2 + 2 * pm) + 2, w = w0 + p * 2, h = h0 + p * 2, S = pad(S0, w0, h0, p); let n = 0, mx = 0, my = 0; S.forEach((v, i) => { if (v) { n++; mx += i % w; my += Math.floor(i / w); } }); if (!n) return null; mx /= n; my /= n;
  if (spot) ang = Math.atan2(spot[1], spot[0]); const { D, F } = near(S, w, h), ux = Math.cos(ang), uy = Math.sin(ang), on = (x, y) => x >= 0 && y >= 0 && x < w && y < h, at = (x, y) => Math.round(y) * w + Math.round(x), free = r + .4 * pm; let x = mx, y = my, hit = false;
  if (spot) { hit = true; x = Math.max(0, Math.min(w - 1, mx + spot[0] * pm)); y = Math.max(0, Math.min(h - 1, my + spot[1] * pm)); const i = at(x, y), d = Math.sqrt(D[i]); if (d > free) { const k = (d - free) / d; x += (F[i] % w - x) * k; y += (Math.floor(F[i] / w) - y) * k; } }
  for (let t = Math.hypot(w, h); t >= 0 && !spot; t--) { const X = Math.round(mx + ux * t), Y = Math.round(my + uy * t); if (on(X, Y) && S[Y * w + X]) { x = X; y = Y; hit = true; break; } }
  if (!hit) { let best = -Infinity; S.forEach((v, i) => { if (!v) return; const X = i % w, Y = Math.floor(i / w), d = X * ux + Y * uy; if (d > best) { best = d; x = X; y = Y; } }); }
  while (on(x + ux, y + uy) && D[at(x, y)] < free * free) { x += ux * .5; y += uy * .5; }
  const f = F[at(x, y)], fx = f % w, fy = Math.floor(f / w), d = Math.hypot(fx - x, fy - y) || 1, vx = (fx - x) / d, vy = (fy - y) / d, ring = new Uint8Array(w * h), gap = new Uint8Array(w * h), half = Math.min(R, Math.max(2.2 * pm, r * .8));
  for (let Y = Math.max(0, Math.floor(y - R * 2 - 5 * pm)); Y < Math.min(h, y + R * 2 + 5 * pm); Y++) for (let X = Math.max(0, Math.floor(x - R * 2 - 5 * pm)); X < Math.min(w, x + R * 2 + 5 * pm); X++) {
    const a = X - x, b = Y - y, q = Math.hypot(a, b), i = Y * w + X; if (q < r) { gap[i] = 1; continue; } if (S[i]) continue; const t = a * vx + b * vy, s = Math.abs(a * vy - b * vx); if (q <= R || t > 0 && t < d + 3 * pm && s <= half) ring[i] = 1;
  }
  for (const c of islands(ring, w, h, false).list.sort((a, b) => b.px.length - a.px.length).slice(1)) for (const i of c.px) ring[i] = 0; // sobras do pescoço do outro lado de um traço
  return { w, h, p, ring, hole: gap, touch: (fy - p) * w0 + fx - p, x, y, R, mx, my };
}
