// Transforma uma imagem em poucas cores chapadas e devolve os contornos de cada uma.
export const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const toHex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');

// max: lado maior em pixels. Acima de 600, só usa os pixels que a imagem tem (SVG não tem limite)
export async function loadImage(file, max = 600) {
  const svg = /\.svg$/i.test(file.name) || file.type === 'image/svg+xml', url = URL.createObjectURL(svg ? new Blob([await file.arrayBuffer()], { type: 'image/svg+xml' }) : file);
  try {
    const img = new Image(); img.src = url; await img.decode(); let w = img.naturalWidth || 400, h = img.naturalHeight || 400; const f = Math.max(600, Math.min(max, svg ? max : Math.max(w, h))) / Math.max(w, h); w = Math.max(2, Math.round(w * f)); h = Math.max(2, Math.round(h * f));
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, w, h); return Object.assign(g.getImageData(0, 0, w, h), { grown: svg ? 1 : f });
  } finally { URL.revokeObjectURL(url); }
}

// Devolve { w, h, label (-1 = nada), colors, share }; a cor 0 é a que ocupa mais espaço
// many: para a janela Editar cores, que separa também os tons parecidos e as linhas finas
export function flatten({ width: w, height: h, data: D, grown = 1 }, want, bgMode, many = false) {
  const n = w * h, px = i => [D[i * 4], D[i * 4 + 1], D[i * 4 + 2]], on = new Uint8Array(n), near = i => { const x = i % w, l = []; if (x) l.push(i - 1); if (x < w - 1) l.push(i + 1); if (i >= w) l.push(i - w); if (i < n - w) l.push(i + w); return l; };
  for (let i = 0; i < n; i++) on[i] = D[i * 4 + 3] >= 128 ? 1 : 0;
  const top = list => { const m = new Map(); for (const i of list) { const c = px(i), k = c.map(v => v >> 4).join(), e = m.get(k) || [0, 0, 0, 0]; e[0]++; c.forEach((v, j) => { e[j + 1] += v; }); m.set(k, e); } return [...m.values()].sort((a, b) => b[0] - a[0]).map(e => ({ n: e[0], c: e.slice(1).map(v => v / e[0]) })); };
  const edge = []; for (let i = 0; i < n; i++) if (i % w === 0 || i % w === w - 1 || i < w || i >= n - w) edge.push(i);
  let paper = null; const solid = edge.filter(i => on[i]);
  if (bgMode !== 'keep' && solid.length > edge.length * .4) {
    const bg = paper = top(solid)[0].c, same = i => on[i] && far(px(i), bg) < 48;
    if (bgMode === 'all') { for (let i = 0; i < n; i++) if (same(i)) on[i] = 0; } else { const todo = solid.filter(same); for (const i of todo) on[i] = 0; while (todo.length) for (const j of near(todo.pop())) if (same(j)) { on[j] = 0; todo.push(j); } }
  }
  // Só os miolos chapados escolhem as cores: a borda suavizada entre duas cores não vira uma cor nova
  // Imagem pequena ampliada (grown vezes) tem borda larga e borrada: o miolo é medido a essa distância, e a mistura com o fundo retirado também não conta
  const R = Math.max(1, Math.ceil(grown)), around = i => { if (R === 1) return near(i); const x = i % w, y = (i - x) / w, l = near(i); for (const [a, b] of [[-R, 0], [R, 0], [0, -R], [0, R]]) if (x + a >= 0 && x + a < w && y + b >= 0 && y + b < h) l.push(i + a + b * w); return l; };
  const all = [], calm = new Uint8Array(n); for (let i = 0; i < n; i++) if (on[i]) { all.push(i); calm[i] = around(i).every(j => on[j] && far(px(i), px(j)) < 24) ? 1 : 0; }
  if (!all.length) return null; let base = all.filter(i => calm[i]); if (base.length < all.length * .1) base = all;
  const bins = top(base), cs = [bins[0].c]; while (cs.length < want && cs.length < bins.length) { let best = null, s = 0; for (const b of bins) { const d = Math.min(...cs.map(c => far(c, b.c))); if (d > (many ? 26 : 36) && b.n > base.length * .002 && Math.sqrt(b.n) * d > s) { s = Math.sqrt(b.n) * d; best = b; } } if (!best) break; cs.push(best.c); }
  // Linhas finas não têm miolo chapado: procura também entre todos os pixels, mas ignora misturas de duas cores já achadas
  const mix = c => { const M = paper && grown > 1.2 ? [...cs, paper] : cs; return M.some((a, i) => M.some((b, j) => { if (j <= i) return false; const v = b.map((q, k) => q - a[k]), t = c.reduce((s, q, k) => s + (q - a[k]) * v[k], 0) / v.reduce((s, q) => s + q * q, 1e-9); return t > 0 && t < 1 && far(c, a.map((q, k) => q + v[k] * t)) < 34; })); };
  if (base !== all) { const more = top(all); while (cs.length < want) { let best = null, s = 0; for (const b of more) { const d = Math.min(...cs.map(c => far(c, b.c))); if (d > (many ? 60 : 90) && b.n > all.length * .003 && !mix(b.c) && Math.sqrt(b.n) * d > s) { s = Math.sqrt(b.n) * d; best = b; } } if (!best) break; cs.push(best.c); } }
  const pick = c => { let k = 0, d = Infinity; cs.forEach((q, j) => { const e = far(c, q); if (e < d) { d = e; k = j; } }); return [k, d]; };
  for (let r = 0; r < 8; r++) { const sum = cs.map(() => [0, 0, 0, 0]); for (const b of bins) { const e = sum[pick(b.c)[0]]; e[0] += b.n; b.c.forEach((v, j) => { e[j + 1] += v * b.n; }); } sum.forEach((e, k) => { if (e[0]) cs[k] = e.slice(1).map(v => v / e[0]); }); }
  const L = new Int8Array(n).fill(-1), wait = []; for (const i of all) { const [k, d] = pick(px(i)); if (calm[i] || d < 30) L[i] = k; else wait.push(i); }
  let left = wait; while (left.length) { const next = [], set = []; for (const i of left) { const l = near(i).map(j => L[j]).filter(k => k >= 0); if (l.length) set.push([i, l.reduce((a, k) => (far(px(i), cs[k]) < far(px(i), cs[a]) ? k : a))]); else next.push(i); } if (!set.length) { for (const i of next) L[i] = pick(px(i))[0]; break; } for (const [i, k] of set) L[i] = k; left = next; }
  // Linha fina não tem miolo da cor dela, e a borda acima a pinta com a cor do fundo. Quem destoa muito da cor que recebeu vai para a cor do seu lado mais próxima; sem nenhuma por perto, para a mais usada na direção em que ele puxa
  const weight = cs.map(() => 0); for (const i of all) weight[L[i]]++; const fixed = L.slice(), deep = i => far(px(i), cs[fixed[i]]), STEPS = [[1, 0], [0, 1], [1, 1], [1, -1]];
  for (const i of wait) {
    const k = fixed[i], d = deep(i), x = i % w, y = (i - x) / w; if (d < 60 || x < 2 || y < 2 || x > w - 3 || y > h - 3) continue;
    const ridge = STEPS.some(([a, b]) => { const s = a + b * w; return [s, -s].every(q => on[i + q] && on[i + 2 * q] && fixed[i + 2 * q] === k && deep(i + q) <= d && deep(i + 2 * q) < d * .6); }), u = px(i).map((v, j) => v - cs[k][j]), close = new Set(); for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) close.add(fixed[i + a + b * w]);
    const fits = cs.map((c, m) => { if (m === k) return -1; const v = c.map((t, j) => t - cs[k][j]), n2 = v.reduce((s, t) => s + t * t, 0), dot = u.reduce((s, t, j) => s + t * v[j], 0); return n2 && dot / (d * Math.sqrt(n2)) > .9 && dot / n2 > (ridge ? .3 : .5) ? 1 : -1; }), ok = cs.map((_, m) => m).filter(m => fits[m] > 0), by = ok.filter(m => close.has(m)), l = by.length ? by : ridge ? ok : []; if (l.length) L[i] = l.reduce((a, m) => (weight[m] > weight[a] ? m : a));
  }
  // Pontinhos soltos somem na cor vizinha; os que contrastam muito com ela só somem se forem mínimos (olhos e outros traços pequenos ficam)
  const stronger = (k, to) => { const u = cs[k].map((v, j) => v - cs[to][j]), d = Math.hypot(...u); let m = -1; cs.forEach((c, q) => { if (q === k || q === to || weight[q] <= weight[k] * 2) return; const v = c.map((t, j) => t - cs[to][j]), e = Math.hypot(...v); if (e > d && u.reduce((s, t, j) => s + t * v[j], 0) / (d * e) > .95 && (m < 0 || weight[q] > weight[m])) m = q; }); return m; }; // traço pequeno e desbotado: é da cor forte na mesma direção
  const small = Math.max(6, n * .00012); for (const fade of [true, false]) { const seen = new Uint8Array(n); for (let i = 0; i < n; i++) if (!seen[i]) { const k = L[i], group = [i], around = new Map(); seen[i] = 1; for (let q = 0; q < group.length; q++) for (const j of near(group[q])) if (L[j] === k) { if (!seen[j]) { seen[j] = 1; group.push(j); } } else around.set(L[j], (around.get(L[j]) || 0) + 1); if (group.length < small && around.size) { const to = [...around].sort((a, b) => b[1] - a[1])[0][0]; if (fade) { const m = k >= 0 && to >= 0 ? stronger(k, to) : -1; if (m >= 0) for (const j of group) L[j] = m; continue; } if (k >= 0 && to >= 0 && group.length >= Math.max(6, small * .2) && far(cs[k], cs[to]) > 150) continue; for (const j of group) L[j] = to; } } }
  const share = cs.map(() => 0); for (const k of L) if (k >= 0) share[k]++; const order = cs.map((_, k) => k).filter(k => share[k]).sort((a, b) => share[b] - share[a]), rank = []; order.forEach((k, i) => { rank[k] = i; }); for (let i = 0; i < n; i++) if (L[i] >= 0) L[i] = rank[L[i]];
  const total = share.reduce((a, b) => a + b, 0); return total ? { w, h, label: L, colors: order.map(k => cs[k]), share: order.map(k => share[k] / total) } : null;
}

// Contorno suave da área com cores 0..k, em mm e com o centro em (0, 0)
// Tira cores (viram vazio) e renumera as que ficam
export function without(flat, off) { const keep = flat.colors.map((_, k) => k).filter(k => !off.has(k)), to = flat.colors.map((_, k) => keep.indexOf(k)); return { ...flat, label: flat.label.map(k => (k < 0 ? -1 : to[k])), colors: keep.map(k => flat.colors[k]) }; }
export function contour({ w, h, label }, k, mm) {
  const W = w + 4, H = h + 4; let F = new Float32Array(W * H); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const l = label[y * w + x]; if (l >= 0 && l <= k) F[(y + 2) * W + x + 2] = 1; }
  for (const d of [1, W, 1, W]) { const G = new Float32Array(F.length); for (let i = W; i < F.length - W; i++) G[i] = F[i] * .5 + (F[i - d] + F[i + d]) * .25; F = G; }
  const link = new Map(), join = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) { const l = link.get(p); if (l) l.push(q); else link.set(p, [q]); } }, T = .5;
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const i = y * W + x, a = F[i] > T, b = F[i + 1] > T, c = F[i + W + 1] > T, d = F[i + W] > T; if (a === b && b === c && c === d) continue;
    const top = i * 2, left = i * 2 + 1, bot = (i + W) * 2, right = (i + 1) * 2 + 1, e = []; if (a !== b) e.push(top); if (b !== c) e.push(right); if (c !== d) e.push(bot); if (d !== a) e.push(left);
    if (e.length === 2) join(...e); else if ((F[i] + F[i + 1] + F[i + W] + F[i + W + 1]) / 4 > T === a) { join(top, right); join(bot, left); } else { join(top, left); join(bot, right); }
  }
  const at = id => { const i = id >> 1, j = id & 1 ? i + W : i + 1, t = (T - F[i]) / (F[j] - F[i]); return [((i % W) + (id & 1 ? 0 : t) - 1.5 - w / 2) * mm, (h / 2 + 1.5 - Math.floor(i / W) - (id & 1 ? t : 0)) * mm]; };
  const done = new Set(), out = []; for (const s of link.keys()) { if (done.has(s)) continue; const p = []; let q = s; while (q !== undefined && !done.has(q)) { done.add(q); p.push(at(q)); q = link.get(q).find(v => !done.has(v)); } if (p.length > 2) out.push(p); }
  return out;
}
