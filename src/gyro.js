// Enfeite giratório: acha as linhas do desenho, encaixa no anel e confere. Tudo em pixels de uma área quadrada com o centro dos anéis no meio.
import { Matrix4, Quaternion, Vector3 } from 'three';
import { near, not, fat, islands, bones, stroke, plug, model } from './print.js';
import { contour } from './image.js';
import { BASE } from './mesh.js';
import { GYRO } from './solid.js';

export const PM = 10, SIDE = 640; // pixels por mm e lado da área
const MID = SIDE / 2, IN = GYRO.inner, DEEP = 1.6; // DEEP: quanto a figura pode entrar no anel de dentro
const RAD = new Float32Array(SIDE * SIDE); for (let i = 0; i < RAD.length; i++) RAD[i] = Math.hypot(i % SIDE + .5 - MID, Math.floor(i / SIDE) + .5 - MID) / PM;

// Linhas da imagem: o que é escuro, ou mais escuro que a vizinhança. level: 1 (só o mais escuro) a 9 (quase tudo). kind 'edge': divisas entre as cores
// least: tamanho, em relação ao desenho, abaixo do qual um traço solto é sujeira
export function ink({ width: w, height: h, data: D }, level, kind, least = .025) {
  const n = w * h, g = new Float32Array(n), C = [0, 1, 2].map(() => new Float32Array(n));
  for (let i = 0; i < n; i++) { const a = D[i * 4 + 3] / 255; for (let k = 0; k < 3; k++) C[k][i] = D[i * 4 + k] * a + 255 * (1 - a); g[i] = C[0][i] * .3 + C[1][i] * .59 + C[2][i] * .11; }
  const rim = []; for (let i = 0; i < n; i++) if (i < w || i >= n - w || i % w === 0 || i % w === w - 1) rim.push(g[i]); rim.sort((a, b) => a - b); if (rim[rim.length >> 1] < 90) for (let i = 0; i < n; i++) g[i] = 255 - g[i]; // desenho claro sobre fundo escuro
  const soft = (src, r) => { const S = new Float64Array((w + 1) * (h + 1)), o = new Float32Array(n); for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) { s += src[y * w + x]; S[(y + 1) * (w + 1) + x + 1] = S[y * (w + 1) + x + 1] + s; } } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = Math.max(0, x - r), b = Math.min(w, x + r + 1), c = Math.max(0, y - r), d = Math.min(h, y + r + 1); o[y * w + x] = (S[d * (w + 1) + b] - S[c * (w + 1) + b] - S[d * (w + 1) + a] + S[c * (w + 1) + a]) / ((b - a) * (d - c)); } return o; };
  let M = new Uint8Array(n);
  if (kind === 'edge') { const B = C.map(c => soft(c, 1)), lim = 95 - level * 9; for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { const i = y * w + x; let a = 0, b = 0; for (const c of B) { a += Math.abs(c[i + 2] - c[i - 2]); b += Math.abs(c[i + 2 * w] - c[i - 2 * w]); } M[i] = Math.max(a, b) > lim * 1.5 ? 1 : 0; } }
  else { const mean = soft(g, Math.round(w / 40)), hard = 20 + level * 16, diff = 74 - level * 7; for (let i = 0; i < n; i++) M[i] = g[i] < hard || g[i] < 200 && mean[i] - g[i] > diff ? 1 : 0; }
  // Moldura da imagem: linhas compridas encostadas nas bordas
  for (const [len, dep, at] of [[w, h, (a, b) => b * w + a], [w, h, (a, b) => (h - 1 - b) * w + a], [h, w, (a, b) => a * w + b], [h, w, (a, b) => a * w + w - 1 - b]]) { let last = -1; for (let b = 0; b < dep * .06; b++) { let c = 0; for (let a = 0; a < len; a++) c += M[at(a, b)]; if (c > len * .7) last = b; } for (let b = 0; b <= last + 2 && last >= 0; b++) for (let a = 0; a < len; a++) M[at(a, b)] = 0; }
  const { list } = islands(M, w, h), big = Math.max(0, ...list.map(c => Math.max(c.w, c.h))); for (const c of list) if (Math.max(c.w, c.h) < big * least || c.px.length < 12) for (const i of c.px) M[i] = 0; // marcas soltas
  return { w, h, M };
}

// Menor círculo que contém os pontos: assim a figura encosta no anel em lados opostos
export function circle(P) {
  const two = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2], has = (c, p) => Math.hypot(p[0] - c[0], p[1] - c[1]) <= c[2] + 1e-6;
  const three = (a, b, c) => { const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); if (Math.abs(d) < 1e-9) return two(a, b); const s = p => p[0] ** 2 + p[1] ** 2, x = (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, y = (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d; return [x, y, Math.hypot(a[0] - x, a[1] - y)]; };
  let c = [...P[0], 0]; for (let i = 1; i < P.length; i++) { if (has(c, P[i])) continue; c = [...P[i], 0]; for (let j = 0; j < i; j++) { if (has(c, P[j])) continue; c = two(P[i], P[j]); for (let k = 0; k < j; k++) if (!has(c, P[k])) c = three(P[i], P[j], P[k]); } } return c;
}
const rimOf = (M, w) => { const l = []; for (let i = 0; i < M.length; i++) if (M[i] && !(M[i - 1] && M[i + 1] && M[i - w] && M[i + w])) l.push([i % w, Math.floor(i / w)]); for (let i = l.length - 1, s = 7; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// Posição: { x, y } = ponto da imagem que fica no centro; k = pixels da área por pixel da imagem
export function fit(src, line) {
  const l = rimOf(src.M, src.w); if (!l.length) return null; let [x, y, r] = circle(l), at = { x, y, k: (IN + 1.1 - line / 2) * PM / Math.max(r, 1) };
  for (let t = 0; t < 3; t++) { const f = trace(src, at, line, false); if (!f) break; const q = rimOf(f, SIDE); if (!q.length) break; const c = circle(q), z = (IN + 1.1) * PM / c[2]; at = { x: at.x + (c[0] - MID) / at.k, y: at.y + (c[1] - MID) / at.k, k: at.k * z }; if (Math.abs(z - 1) < .004) break; }
  return at;
}

function trace(src, at, line, cut = true, lim = IN + DEEP) { // desenho no lugar, com linhas iguais e tudo ligado
  const label = new Int8Array(SIDE * SIDE).fill(-1), { w, h, M } = src, v = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? M[y * w + x] : 0); let any = 0;
  for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) { if (RAD[y * SIDE + x] > IN + 4.5) continue; const X = (x - MID) / at.k + at.x, Y = (y - MID) / at.k + at.y, a = Math.floor(X), b = Math.floor(Y), p = X - a, q = Y - b; if ((v(a, b) * (1 - p) + v(a + 1, b) * p) * (1 - q) + (v(a, b + 1) * (1 - p) + v(a + 1, b + 1) * p) * q >= .5) { label[y * SIDE + x] = 0; any++; } }
  if (!any) return null; const m = model({ w: SIDE, h: SIDE, label, colors: [[0, 0, 0]] }, PM, { name: 'G', width: line, move: 0, turn: 0 }, true); if (!m) return null;
  const pad = (m.w - SIDE) / 2, F = new Uint8Array(SIDE * SIDE), G = new Uint8Array(SIDE * SIDE); for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) if (m.label[(y + pad) * m.w + x + pad] >= 0) { F[y * SIDE + x] = 1; if (label[y * SIDE + x] >= 0) G[y * SIDE + x] = 1; }
  // Linhas muito juntas (xadrez, hachura) viram uma mancha: fica só o contorno dela
  const r = line * PM / 2, full = fat(Uint8Array.from(near(not(G), SIDE, SIDE).D, d => (d > (r * 1.5) ** 2 ? 1 : 0)), SIDE, SIDE, r * 1.8), D = near(not(F), SIDE, SIDE).D;
  for (const c of islands(Uint8Array.from(D, d => (d > (r * 2) ** 2 ? 1 : 0)), SIDE, SIDE).list) { let own = 0, deep = 0; for (const i of c.px) { own += full[i]; deep = Math.max(deep, D[i]); } if (own < c.px.length * .5 && deep > (r * 3) ** 2 && c.px.length > 2 * PM * PM) for (const i of c.px) F[i] = 0; }
  if (!cut) return F; for (let i = 0; i < F.length; i++) if (RAD[i] > lim) F[i] = 0; // o que passaria do anel de dentro some
  return bind(F, r);
}
function bind(F, r) { // uma peça só, com pontes curtas; sobras minúsculas somem
  for (let t = 0; t < 12; t++) { const { list, of } = islands(F, SIDE, SIDE, false); if (list.length < 2) break; const main = list.reduce((a, c) => (c.px.length > a.px.length ? c : a)), A = Uint8Array.from(of, k => (k === main.id ? 1 : 0)), { D, F: N } = near(A, SIDE, SIDE); for (const c of list) { if (c === main) continue; if (c.px.length < PM * PM * 1.2) { for (const i of c.px) F[i] = 0; continue; } const i = c.px.reduce((a, b) => (D[b] < D[a] ? b : a)); stroke(F, SIDE, SIDE, i, N[i], r); } }
  return plug(F, SIDE, SIDE, PM * PM);
}

// Desenho pronto e a conferência
export function build(src, at, line, how, W) {
  const one = single(how), F = trace(src, at, line, true, one ? IN - FREE : undefined); if (!F || !F.some(v => v)) return null; const bars = tie([F], how, W, .4), B = bars.length ? mark(bars) : null; if (B) { for (let i = 0; i < F.length; i++) if (B[i]) F[i] = 1; plug(F, SIDE, SIDE, PM * PM); }
  const D = near(not(F), SIDE, SIDE).D, S = bones(F, SIDE, SIDE), wide = []; for (let i = 0; i < S.length; i++) if (S[i] && !(RAD[i] > IN + .4)) wide.push(2 * Math.sqrt(D[i]) / PM); wide.sort((a, b) => a - b);
  const holes = islands(not(F), SIDE, SIDE, false).list.filter(c => c.px.length < PM * PM).length, hit = islands(Uint8Array.from(F, (v, i) => (v && RAD[i] > IN + .5 ? 1 : 0)), SIDE, SIDE).list, side = hit.map(c => { const i = c.px[c.px.length >> 1]; return Math.atan2(MID - Math.floor(i / SIDE), i % SIDE - MID); });
  const touch = Uint8Array.from(F, (v, i) => (v && (RAD[i] > IN || B?.[i]) ? 1 : 0)), up = side.some(a => a > .15), down = side.some(a => a < -.15), hold = gap(F);
  return { F, touch, median: wide[wide.length >> 1] || 0, thin: wide.length ? wide.filter(v => v < .8).length / wide.length : 1, holes, hits: hit.length, up, down, firm: one ? hit.length === 1 : !poor(hold), weak: how === 'auto' && poor(hold), extra: bars.length, bodies: islands(F, SIDE, SIDE, false).list.length };
}
export const outline = F => contour({ w: SIDE, h: SIDE, label: Int8Array.from(F, v => (v ? 0 : -1)) }, 0, 1 / PM);
// Um risco à mão (lápis ou borracha), em pixels da imagem
export const scribble = (src, a, b, r, on) => { const T = new Uint8Array(src.w * src.h), p = q => Math.max(1, Math.min(src.h - 2, Math.round(q[1]))) * src.w + Math.max(1, Math.min(src.w - 2, Math.round(q[0]))); stroke(T, src.w, src.h, p(a), p(b), r); for (let i = 0; i < T.length; i++) if (T[i]) src.M[i] = on ? 1 : 0; };

// ───────── Figura a partir de um modelo da mesa ─────────
const mark = polys => { const c = new OffscreenCanvas(SIDE, SIDE), g = c.getContext('2d', { willReadFrequently: true }); g.beginPath(); for (const p of polys) { p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](MID + x * PM, MID - y * PM)); g.closePath(); } g.fill('evenodd'); const D = g.getImageData(0, 0, SIDE, SIDE).data; return Uint8Array.from({ length: SIDE * SIDE }, (_, i) => (D[i * 4 + 3] > 127 ? 1 : 0)); };
const spot = i => [(i % SIDE + .5 - MID) / PM, (MID - Math.floor(i / SIDE) - .5) / PM], cell = (x, y) => Math.max(0, Math.min(SIDE - 1, Math.floor(MID - y * PM))) * SIDE + Math.max(0, Math.min(SIDE - 1, Math.floor(MID + x * PM)));
const bar = (a, b, more, W) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], w = W / 2, A = [a[0] - u[0] * more[0], a[1] - u[1] * more[0]], B = [b[0] + u[0] * more[1], b[1] + u[1] * more[1]]; return [[A[0] + u[1] * w, A[1] - u[0] * w], [B[0] + u[1] * w, B[1] - u[0] * w], [B[0] - u[1] * w, B[1] + u[0] * w], [A[0] - u[1] * w, A[1] + u[0] * w]]; };
// Maior trecho do anel sem apoio: [tamanho, ângulo do meio, graus do anel com apoio]
function gap(F) { const on = new Uint8Array(360); for (let i = 0; i < F.length; i++) if (F[i] && RAD[i] > IN + .5) { const [x, y] = spot(i); on[(Math.round(Math.atan2(y, x) * 180 / Math.PI) + 360) % 360] = 1; } if (!on.some(v => v)) return [360, 90, 0]; let best = [0, 0]; for (let a = 0; a < 360; a++) if (on[a]) { let n = 1; while (!on[(a + n) % 360]) n++; if (n > best[0]) best = [n, (a + n / 2) % 360]; } return [...best, on.reduce((s, v) => s + v, 0)]; }
const poor = ([n, , w]) => n > 212 || w < 4; // apoio insuficiente: só de um lado, ou menos de uns 2 mm no total
// Pontes: ligam as partes separadas e prendem a figura ao anel. how 'auto': só quando nada encosta no anel; 'more': também quando o apoio é pouco. list: cada parte (contornos na altura do meio do anel, ou pixels); how: onde prender; W: largura; deep: quanto a ponte entra na figura
const SPOTS = { v: [90, 270], h: [0, 180], x: [90, 270, 0, 180], t: [90], b: [270], l: [180], r: [0] };
// Um ponto só: a figura fica um pouco menor e afastada do anel (FREE, em mm), presa apenas pela ponte
export const single = how => SPOTS[how]?.length === 1, FREE = .7, SNUG = (IN - .9) / (IN + 1.1);
export function tie(list, how = 'auto', W = 3, deep = .8) {
  deep = Math.min(deep, W / 2); // conector estreito também entra menos, para não atravessar partes finas
  const out = [], all = new Uint8Array(SIDE * SIDE), put = m => { for (let i = 0; i < all.length; i++) if (m[i]) all[i] = 1; }, lay = p => { out.push(p); put(mark([p])); };
  let rest = list.map(m => (m instanceof Uint8Array ? m : mark(m))).filter(m => m.some(v => v)); if (!rest.length) return out; const size = m => m.reduce((a, v) => a + v, 0), held = rest.filter(m => m.some((v, i) => v && RAD[i] > IN + .5)), main = held.length ? held : [rest.reduce((a, m) => (size(m) > size(a) ? m : a))];
  main.forEach(put); rest = rest.filter(m => !main.includes(m));
  while (rest.length) { const base = held.length ? Uint8Array.from(all, (v, i) => (v || RAD[i] > IN + .6 && RAD[i] < IN + 3 ? 1 : 0)) : all, { D, F } = near(base, SIDE, SIDE); let best = null; for (const m of rest) for (let i = 0; i < m.length; i++) if (m[i] && (!best || D[i] < D[best.i])) best = { m, i }; if (D[best.i] > 0) lay(bar(spot(best.i), spot(F[best.i]), [deep, deep], W)); put(best.m); rest = rest.filter(m => m !== best.m); }
  const pin = a => { // do anel em direção ao centro; se a figura não estiver no caminho, ou ficar longe, vai ao ponto mais próximo
    const q = a * Math.PI / 180, u = [Math.cos(q), Math.sin(q)], e = u.map(v => v * (IN + 1.3)), { F } = near(all, SIDE, SIDE), n = spot(F[cell(...e)]); let to = n; for (let r = IN + 1.3; r > 0; r -= .05) if (all[cell(u[0] * r, u[1] * r)]) { if (IN + 1.3 - r <= Math.hypot(n[0] - e[0], n[1] - e[1]) * 1.6 + 1) to = [u[0] * r, u[1] * r]; break; } lay(bar(e, to, [0, deep], W));
  };
  const taken = a => { for (let d = -6; d <= 6; d++) { const q = (a + d) * Math.PI / 180, r = IN + .8; if (all[cell(Math.cos(q) * r, Math.sin(q) * r)]) return true; } return false; };
  for (const a of SPOTS[how] || []) if (!taken(a)) pin(a);
  if (!single(how) && !(how === 'auto' && gap(all)[0] < 360)) for (let t = 0; t < 3; t++) { const s = gap(all); if (!poor(s)) break; pin(s[1]); }
  return out;
}
// Peça chata um pouco inclinada (até 15°): devolve { data, angle } já reta, ou null se não for o caso. Inclinada, ela seria cortada de um lado ao apoiar atrás
export function upright(d) {
  const P = d.pos, T = d.tri, U = new Float32Array(d.nt * 4); for (let t = 0; t < d.nt; t++) { const [a, b, c] = [0, 1, 2].map(j => T[t * 3 + j] * 3), u = [0, 1, 2].map(k => P[b + k] - P[a + k]), v = [0, 1, 2].map(k => P[c + k] - P[a + k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n); if (l > 1e-9) U.set([n[0] / l, n[1] / l, n[2] / l, l / 2], t * 4); }
  let best = null; for (let k = 0; k < 3; k++) {
    const i = (k + 1) % 3, j = (k + 2) % 3, bins = new Map(); let all = 0, right = 0; for (let t = 0; t < d.nt; t++) { const q = t * 4, s = Math.sign(U[q + k]), A = U[q + 3], a = U[q + i] * s, b = U[q + j] * s; all += Math.abs(U[q + k]) * A / 2; if (Math.abs(U[q + k]) < .966) continue; if (Math.hypot(a, b) < .0009) right += A; const key = Math.round(a * 200) + ' ' + Math.round(b * 200); bins.set(key, (bins.get(key) || 0) + A); }
    if (!bins.size || right > all * .25) continue; const [x, y] = [...bins].reduce((p, q) => (q[1] > p[1] ? q : p))[0].split(' ').map(v => v / 200), sum = [0, 0, 0]; let area = 0; // já tem face reta grande: fica como está
    for (let t = 0; t < d.nt; t++) { const q = t * 4, s = Math.sign(U[q + k]), A = U[q + 3]; if (Math.abs(U[q + k]) < .96 || Math.hypot(U[q + i] * s - x, U[q + j] * s - y) > .009) continue; area += A; for (let w = 0; w < 3; w++) sum[w] += U[q + w] * s * A; } if (area > all * .5 && area > (best?.area || 0)) best = { area, k, n: new Vector3(...sum).normalize() };
  }
  if (!best) return null; const to = new Vector3().setComponent(best.k, 1), angle = best.n.angleTo(to) * 180 / Math.PI; return { angle, data: d.transformed(new Matrix4().makeRotationFromQuaternion(new Quaternion().setFromUnitVectors(best.n, to))).data };
}
// Quanto aparar atrás para a figura apoiar bem na mesa: o menor corte em que quase toda a silhueta encosta
export function restCut(d, front) {
  const N = 96, P = d.pos, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], at = v => (front ? [P[v * 3], P[v * 3 + 2], -P[v * 3 + 1]] : [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]]); for (let v = 0; v < d.nv; v++) at(v).forEach((q, k) => { lo[k] = Math.min(lo[k], q); hi[k] = Math.max(hi[k], q); });
  const k = N / Math.max(hi[0] - lo[0], hi[1] - lo[1]), low = new Float32Array(N * N).fill(1e9), top = new Float32Array(N * N).fill(-1e9), H = hi[2] - lo[2]; scan(d.nt, N, (t, j) => { const p = at(d.tri[t * 3 + j]); return [(p[0] - lo[0]) * k, (p[1] - lo[1]) * k, (p[2] - lo[2]) / H]; }, (i, z) => { if (z < low[i]) low[i] = z; if (z > top[i]) top[i] = z; });
  const area = c => { let n = 0; for (let i = 0; i < low.length; i++) if (low[i] <= c + .004 && top[i] > c + .02) n++; return n; }, all = area(1e8) || low.reduce((n, v) => n + (v < 1e8 ? 1 : 0), 0), list = Array.from({ length: 11 }, (_, i) => area(i * .05)), most = Math.max(...list); return list.findIndex(n => n >= Math.min(all * .9, most * .97)) * 5;
}
// Pixels cobertos por cada triângulo, com a altura
function scan(nt, N, at, fn) { for (let t = 0; t < nt; t++) { const [a, b, c] = [at(t, 0), at(t, 1), at(t, 2)], s = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(s) < 1e-9) continue; const x1 = Math.min(N - 1, Math.floor(Math.max(a[0], b[0], c[0]))), y1 = Math.min(N - 1, Math.floor(Math.max(a[1], b[1], c[1]))); for (let y = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))); y <= y1; y++) for (let x = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))); x <= x1; x++) { const X = x + .5, Y = y + .5, u = ((b[0] - X) * (c[1] - Y) - (c[0] - X) * (b[1] - Y)) / s, v = ((c[0] - X) * (a[1] - Y) - (a[0] - X) * (c[1] - Y)) / s, w = 1 - u - v; if (u > -1e-6 && v > -1e-6 && w > -1e-6) fn(y * N + x, a[2] * u + b[2] * v + c[2] * w, t); } } }
// Vista de cima com sombra e a conferência da figura pronta
export function look({ data: d, bars, n, slice, top }, how) {
  const Z = new Float32Array(SIDE * SIDE).fill(-1), F = new Uint8Array(SIDE * SIDE), shade = new Float32Array(SIDE * SIDE), tint = new Uint8Array(SIDE * SIDE).fill(BASE), P = d.pos, T = d.tri, light = new Float32Array(d.nt); let over = 0;
  for (let t = 0; t < d.nt; t++) { const [a, b, c] = [T[t * 3] * 3, T[t * 3 + 1] * 3, T[t * 3 + 2] * 3], u = [0, 1, 2].map(k => P[b + k] - P[a + k]), v = [0, 1, 2].map(k => P[c + k] - P[a + k]), x = u[1] * v[2] - u[2] * v[1], y = u[2] * v[0] - u[0] * v[2], z = u[0] * v[1] - u[1] * v[0], l = Math.hypot(x, y, z) || 1; light[t] = .45 + .55 * Math.max(0, (-.35 * x + .45 * y + .82 * z) / l); if (z / l < -.72 && Math.max(P[a + 2], P[b + 2], P[c + 2]) > .05) over += l / 2; }
  scan(d.nt, SIDE, (t, j) => { const v = T[t * 3 + j] * 3; return [MID + P[v] * PM, MID - P[v + 1] * PM, P[v + 2]]; }, (i, z, t) => { if (z > Z[i]) { Z[i] = z; F[i] = 1; shade[i] = light[t]; tint[i] = d.col[t]; } });
  const S = mark(slice), B = bars.length ? mark(bars) : null, touch = Uint8Array.from(F, (v, i) => (v && Z[i] < GYRO.h + .3 && (B?.[i] || S[i] && RAD[i] > IN) ? 1 : 0)), D = near(not(S), SIDE, SIDE).D, L = bones(S.slice(), SIDE, SIDE); let all = 0, thin = 0; for (let i = 0; i < L.length; i++) if (L[i] && RAD[i] < IN) { all++; if (2 * Math.sqrt(D[i]) / PM < .8) thin++; }
  const hold = gap(S), firm = single(how) ? islands(Uint8Array.from(S, (v, i) => (v && RAD[i] > IN + .5 ? 1 : 0)), SIDE, SIDE).list.length === 1 : !poor(hold); return { F, touch, shade, tint, painted: d.col.some(v => v !== BASE), bodies: n, firm, weak: how === 'auto' && poor(hold) && hold[0] < 360, extra: bars.length, hits: hold[0] < 360 ? 1 : 0, thin: all ? thin / all : 0, over, top };
}
