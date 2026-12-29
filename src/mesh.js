// Malha editável: vértices compartilhados + uma cor por triângulo.
// A pintura subdivide só a região perto do pincel, sem nunca abrir buracos na peça.
// Erro com um texto feito para a pessoa ler. Qualquer outro erro é técnico e não vai para a tela.
export class Notice extends Error {}
// Limite para o que sai de um zip: um arquivo de poucos KB pode inchar até travar o computador
export const sized = want => { let all = 0; return f => { if (!want(f)) return false; if ((all += f.originalSize) > 1 << 30) throw new Notice('Este arquivo é grande demais para o BrushForge-3D.'); return true; }; };
// Nome sem letras invisíveis (elas estragam o 3MF) e com no máximo 200 letras
export const NAME_MAX = 200, unseen = s => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\ufffe\uffff]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, '');
export const cleanName = s => [...unseen(String(s)).replace(/\s+/g, ' ').trim()].slice(0, NAME_MAX).join('');
export const BASE = 255; // triângulo "sem tinta": usa a cor base do objeto

const grow = (arr, need) => {
  if (need <= arr.length) return arr;
  const out = new arr.constructor(Math.max(need, Math.ceil(arr.length * 1.5) + 96));
  out.set(arr);
  return out;
};
const KEY = 67108864; // 2^26: junta dois índices de vértice num número exato
const edgeKey = (a, b) => (a < b ? a * KEY + b : b * KEY + a);

export class MeshData {
  constructor(pos, tri, col) {
    this.pos = pos; this.nv = pos.length / 3;
    this.tri = tri; this.nt = tri.length / 3;
    this.col = col || new Uint8Array(this.nt).fill(BASE);
    this.shape = {}; // identidade da superfície: pintar não muda, transformar muda
  }

  static fromIndexed(pos, tri, col) {
    // Solda vértices iguais (0,0001 mm) e descarta triângulos degenerados
    const n = pos.length / 3;
    let cap = 16; while (cap < n * 2) cap *= 2;
    const table = new Int32Array(cap).fill(-1), remap = new Uint32Array(n);
    const q = new Float64Array(n * 3), out = new Float32Array(n * 3);
    let nv = 0;
    for (let i = 0; i < n; i++) {
      const x = Math.round(pos[i * 3] * 1e4), y = Math.round(pos[i * 3 + 1] * 1e4), z = Math.round(pos[i * 3 + 2] * 1e4);
      let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791);
      h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = (h ^ (h >>> 13)) & (cap - 1);
      let id;
      while ((id = table[h]) !== -1 && !(q[id * 3] === x && q[id * 3 + 1] === y && q[id * 3 + 2] === z)) h = (h + 1) & (cap - 1);
      if (id === -1) {
        id = table[h] = nv++;
        q[id * 3] = x; q[id * 3 + 1] = y; q[id * 3 + 2] = z;
        out[id * 3] = pos[i * 3]; out[id * 3 + 1] = pos[i * 3 + 1]; out[id * 3 + 2] = pos[i * 3 + 2];
      }
      remap[i] = id;
    }
    const nt = tri.length / 3, t2 = new Uint32Array(nt * 3), c2 = new Uint8Array(nt);
    let m = 0;
    for (let t = 0; t < nt; t++) {
      const a = remap[tri[t * 3]], b = remap[tri[t * 3 + 1]], c = remap[tri[t * 3 + 2]];
      if (a === b || b === c || a === c) continue;
      t2[m * 3] = a; t2[m * 3 + 1] = b; t2[m * 3 + 2] = c;
      c2[m++] = col ? col[t] : BASE;
    }
    return new MeshData(out.slice(0, nv * 3), t2.slice(0, m * 3), c2.slice(0, m));
  }

  static fromSoup(pos, col) {
    const tri = new Uint32Array(pos.length / 3);
    for (let i = 0; i < tri.length; i++) tri[i] = i;
    return MeshData.fromIndexed(pos, tri, col);
  }

  get bytes() { return this.pos.byteLength + this.tri.byteLength + this.col.byteLength; }

  clone() {
    const d = new MeshData(this.pos.slice(0, this.nv * 3), this.tri.slice(0, this.nt * 3), this.col.slice(0, this.nt));
    d.shape = this.shape;
    return d;
  }

  bounds() {
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < this.nv * 3; i++) {
      const k = i % 3, v = this.pos[i];
      if (v < min[k]) min[k] = v; if (v > max[k]) max[k] = v;
    }
    return { min, max };
  }

  // Partes que não se encostam. "of" diz a parte de cada triângulo; a ordem é de cima para baixo e da esquerda para a direita.
  parts() {
    if (this.split?.nt === this.nt) return this.split;
    const { tri: T, pos: P, nt, nv } = this, up = new Int32Array(nv).map((_, i) => i), root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
    for (let t = 0; t < nt * 3; t += 3) { const a = root(T[t]); up[root(T[t + 1])] = a; up[root(T[t + 2])] = a; }
    const ids = new Map(), of = new Uint32Array(nt), list = [];
    for (let t = 0; t < nt; t++) {
      const r = root(T[t * 3]); let k = ids.get(r); if (k === undefined) { ids.set(r, k = list.length); list.push({ first: t, lo: [Infinity, Infinity, Infinity], hi: [-Infinity, -Infinity, -Infinity], vol: 0 }); }
      const c = list[k], [a, b, d] = [T[t * 3] * 3, T[t * 3 + 1] * 3, T[t * 3 + 2] * 3]; of[t] = k;
      for (const v of [a, b, d]) for (let j = 0; j < 3; j++) { if (P[v + j] < c.lo[j]) c.lo[j] = P[v + j]; if (P[v + j] > c.hi[j]) c.hi[j] = P[v + j]; }
      c.vol += (P[a] * (P[b + 1] * P[d + 2] - P[b + 2] * P[d + 1]) - P[a + 1] * (P[b] * P[d + 2] - P[b + 2] * P[d]) + P[a + 2] * (P[b] * P[d + 1] - P[b + 1] * P[d])) / 6;
    }
    // Superfície virada para dentro é um oco: pertence à parte que a contém, não é uma parte
    const sign = Math.sign(list.reduce((a, c) => a + c.vol, 0)) || 1, size = c => c.hi.reduce((a, v, j) => a * (v - c.lo[j]), 1), to = list.map((_, i) => i);
    const hollow = list.map((c, i) => i).filter(i => list[i].vol * sign < 0);
    if (hollow.length && hollow.length <= 200) for (const i of hollow) {
      const c = list[i], p = T[c.first * 3] * 3, q = [P[p], P[p + 1], P[p + 2]];
      const home = list.map((_, k) => k).filter(k => list[k].vol * sign > 0 && list[k].lo.every((v, j) => v <= c.lo[j]) && list[k].hi.every((v, j) => v >= c.hi[j])).sort((a, b) => size(list[a]) - size(list[b])).find(k => {
        let odd = false; for (let t = 0; t < nt; t++) if (of[t] === k && rayHits(P, T[t * 3] * 3, T[t * 3 + 1] * 3, T[t * 3 + 2] * 3, q)) odd = !odd; return odd;
      });
      if (home !== undefined) to[i] = home;
    }
    let lo = Infinity, hi = -Infinity; for (const c of list) { lo = Math.min(lo, c.lo[1]); hi = Math.max(hi, c.hi[1]); }
    const row = c => -Math.round(c.hi[1] / ((hi - lo) * .02 || 1));
    const order = list.map((_, i) => i).filter(i => to[i] === i).sort((a, b) => row(list[a]) - row(list[b]) || list[a].lo[0] - list[b].lo[0] || list[b].hi[2] - list[a].hi[2]), rank = []; order.forEach((i, k) => { rank[i] = k; });
    for (let t = 0; t < nt; t++) of[t] = rank[to[of[t]]];
    return (this.split = { nt, n: order.length, of, list: order.map(i => list[i]) });
  }
  // Malha só com os triângulos escolhidos, já recentrada: { data, center }
  subset(ok) {
    const map = new Int32Array(this.nv).fill(-1), pos = [], tri = [], col = [];
    for (let t = 0; t < this.nt; t++) if (ok(t)) { col.push(this.col[t]); for (let k = 0; k < 3; k++) { const v = this.tri[t * 3 + k]; if (map[v] < 0) { map[v] = pos.length / 3; pos.push(this.pos[v * 3], this.pos[v * 3 + 1], this.pos[v * 3 + 2]); } tri.push(map[v]); } }
    const d = new MeshData(new Float32Array(pos), new Uint32Array(tri), new Uint8Array(col)), b = d.bounds(), center = [0, 1, 2].map(k => (b.min[k] + b.max[k]) / 2);
    for (let i = 0; i < pos.length; i++) d.pos[i] = pos[i] - center[i % 3];
    return { data: d, center };
  }

  // Aplica matriz (THREE.Matrix4) e recentra. Devolve a malha nova e o centro.
  transformed(m) {
    const e = m.elements, p = this.pos, w = new Float64Array(this.nv * 3);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < w.length; i += 3) {
      const x = p[i], y = p[i + 1], z = p[i + 2];
      for (let k = 0; k < 3; k++) {
        const v = e[k] * x + e[4 + k] * y + e[8 + k] * z + e[12 + k];
        w[i + k] = v; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v;
      }
    }
    const c = [0, 1, 2].map(k => (lo[k] + hi[k]) / 2), out = new Float32Array(w.length);
    for (let i = 0; i < w.length; i++) out[i] = w[i] - c[i % 3];
    const tri = this.tri.slice(0, this.nt * 3);
    if (m.determinant() < 0) for (let i = 0; i < tri.length; i += 3) { const t = tri[i]; tri[i] = tri[i + 1]; tri[i + 1] = t; }
    return { data: new MeshData(out, tri, this.col.slice(0, this.nt)), center: c };
  }

  volume() {
    const p = this.pos, t = this.tri; let v = 0;
    for (let i = 0; i < this.nt * 3; i += 3) {
      const a = t[i] * 3, b = t[i + 1] * 3, c = t[i + 2] * 3;
      v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1])
         - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c])
         + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
    }
    return v / 6;
  }

  normal(t, out) {
    const p = this.pos, a = this.tri[t * 3] * 3, b = this.tri[t * 3 + 1] * 3, c = this.tri[t * 3 + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1;
    out[0] = x / l; out[1] = y / l; out[2] = z / l;
    return out;
  }

  // Índice espacial simples: caixa de cada bloco de 128 triângulos, para pular o que está longe do pincel
  growBlock(t) {
    const b = (t >> 7) * 6;
    if (b >= this.blk.length) { const n = this.blk.length, old = this.blk; this.blk = new Float32Array((b + 6) * 2); this.blk.set(old); for (let i = n; i < this.blk.length; i++) this.blk[i] = i % 6 < 3 ? Infinity : -Infinity; }
    for (let i = t * 3; i < t * 3 + 3; i++) for (let k = 0; k < 3; k++) {
      const v = this.pos[this.tri[i] * 3 + k];
      if (v < this.blk[b + k]) this.blk[b + k] = v; if (v > this.blk[b + 3 + k]) this.blk[b + 3 + k] = v;
    }
  }
  near(lo, hi, end, fn) {
    if (!this.blk) { this.blk = new Float32Array(0); for (let t = 0; t < this.nt; t++) this.growBlock(t); }
    for (let b = 0; b * 128 < end; b++) {
      const B = this.blk, i = b * 6;
      if (B[i] > hi[0] || B[i + 1] > hi[1] || B[i + 2] > hi[2] || B[i + 3] < lo[0] || B[i + 4] < lo[1] || B[i + 5] < lo[2]) continue;
      for (let t = b * 128, e = Math.min(end, t + 128); t < e; t++) fn(t);
    }
  }

  // Pinta uma "bolinha" de raio r em c. minDot limita a inclinação das faces atingidas.
  // Devolve a lista de triângulos alterados.
  dab(c, n, r, color, detail, minDot, maxTris) {
    const r2 = r * r, dirty = new Set(), nm = [0, 0, 0], L2 = detail * detail;
    const touches = t => {
      const p = this.pos, a = this.tri[t * 3] * 3, b = this.tri[t * 3 + 1] * 3, d = this.tri[t * 3 + 2] * 3;
      for (let k = 0; k < 3; k++) {
        const x = p[a + k], y = p[b + k], z = p[d + k], q = c[k];
        if ((x < q - r && y < q - r && z < q - r) || (x > q + r && y > q + r && z > q + r)) return false;
      }
      this.normal(t, nm);
      if (nm[0] * n[0] + nm[1] * n[1] + nm[2] * n[2] < minDot) return false;
      return triDist2(p, a, b, d, c) <= r2;
    };
    let cand = [];
    this.near(c.map(v => v - r), c.map(v => v + r), this.nt, t => { if (this.col[t] !== color && touches(t)) cand.push(t); });

    for (let iter = 0; iter < 40 && this.nt < maxTris; iter++) {
      const marked = new Map(), flag = new Uint8Array(this.nv);
      const p = this.pos;
      const d2 = i => (p[i] - c[0]) ** 2 + (p[i + 1] - c[1]) ** 2 + (p[i + 2] - c[2]) ** 2;
      for (const t of cand) {
        const v = [this.tri[t * 3], this.tri[t * 3 + 1], this.tri[t * 3 + 2]];
        if (d2(v[0] * 3) <= r2 && d2(v[1] * 3) <= r2 && d2(v[2] * 3) <= r2) continue;
        let best = L2, ea = -1, eb = -1;
        for (let k = 0; k < 3; k++) {
          const a = v[k], b = v[(k + 1) % 3];
          const l = (p[a * 3] - p[b * 3]) ** 2 + (p[a * 3 + 1] - p[b * 3 + 1]) ** 2 + (p[a * 3 + 2] - p[b * 3 + 2]) ** 2;
          if (l > best) { best = l; ea = a; eb = b; }
        }
        if (ea >= 0) { marked.set(edgeKey(ea, eb), -1); flag[ea] = flag[eb] = 1; }
      }
      if (!marked.size) break;
      this.pos = grow(this.pos, (this.nv + marked.size) * 3);
      for (const key of marked.keys()) {
        const a = Math.floor(key / KEY) * 3, b = (key % KEY) * 3, i = this.nv * 3;
        for (let k = 0; k < 3; k++) this.pos[i + k] = (this.pos[a + k] + this.pos[b + k]) / 2;
        marked.set(key, this.nv++);
      }
      const next = new Set(cand), end = this.nt;
      const mid = (a, b) => (flag[a] && flag[b] ? marked.get(edgeKey(a, b)) ?? -1 : -1);
      const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      for (const key of marked.keys()) for (const v of [Math.floor(key / KEY), key % KEY]) for (let k = 0; k < 3; k++) { const x = this.pos[v * 3 + k]; if (x < lo[k]) lo[k] = x; if (x > hi[k]) hi[k] = x; }
      this.near(lo, hi, end, t => {
        const i = t * 3, T = this.tri;
        if (flag[T[i]] + flag[T[i + 1]] + flag[T[i + 2]] < 2) return;
        let v = [T[i], T[i + 1], T[i + 2]], m = [mid(v[0], v[1]), mid(v[1], v[2]), mid(v[2], v[0])];
        const k = (m[0] >= 0) + (m[1] >= 0) + (m[2] >= 0);
        if (!k) return;
        // gira para deixar o caso na posição padrão
        while ((k === 1 && m[0] < 0) || (k === 2 && m[2] >= 0)) { v = [v[1], v[2], v[0]]; m = [m[1], m[2], m[0]]; }
        const [a, b, d] = v, [x, y, z] = m;
        const parts = k === 1 ? [[a, x, d], [x, b, d]]
          : k === 2 ? [[x, b, y], [a, x, y], [a, y, d]]
          : [[a, x, z], [x, b, y], [z, y, d], [x, y, z]];
        const wasCand = next.has(t);
        parts.forEach((q, j) => {
          const s = j ? this.pushTri(q, this.col[t]) : (this.tri.set(q, i), t);
          dirty.add(s); if (wasCand) next.add(s);
        });
      });
      cand = [...next].filter(touches);
    }
    const p = this.pos;
    for (const t of cand) {
      const a = this.tri[t * 3] * 3, b = this.tri[t * 3 + 1] * 3, d = this.tri[t * 3 + 2] * 3;
      let s = 0; for (let k = 0; k < 3; k++) s += ((p[a + k] + p[b + k] + p[d + k]) / 3 - c[k]) ** 2;
      if (s <= r2) { this.col[t] = color; dirty.add(t); }
    }
    return dirty;
  }

  pushTri(v, color) {
    this.tri = grow(this.tri, (this.nt + 1) * 3); this.col = grow(this.col, this.nt + 1);
    this.tri.set(v, this.nt * 3); this.col[this.nt] = color;
    if (this.blk) this.growBlock(this.nt);
    return this.nt++;
  }

  // Triângulo mais próximo de um ponto da superfície, com a mesma orientação
  findTri(pt, n) {
    let best = Infinity, id = -1; const nm = [0, 0, 0];
    for (let t = 0; t < this.nt; t++) {
      const d = triDist2(this.pos, this.tri[t * 3] * 3, this.tri[t * 3 + 1] * 3, this.tri[t * 3 + 2] * 3, pt);
      if (d < best) { this.normal(t, nm); if (nm[0] * n[0] + nm[1] * n[1] + nm[2] * n[2] > 0.5) { best = d; id = t; } }
    }
    return id;
  }

  // Balde: espalha pelas faces vizinhas da mesma cor até encontrar uma quina maior que "angle"
  fill(seed, angle, color) {
    const old = this.col[seed]; if (old === color) return 0;
    const nt = this.nt, T = this.tri, first = new Map(), next = new Int32Array(nt * 3).fill(-1);
    for (let i = 0; i < nt * 3; i++) {
      const k = i % 3, key = edgeKey(T[i], T[k === 2 ? i - 2 : i + 1]);
      const f = first.get(key); if (f !== undefined) next[i] = f; first.set(key, i);
    }
    const lim = Math.cos(angle * Math.PI / 180) - 1e-6, all = angle >= 180, stack = [seed], a = [0, 0, 0], b = [0, 0, 0];
    this.col[seed] = color; let count = 1;
    while (stack.length) {
      const t = stack.pop(); this.normal(t, a);
      for (let k = 0; k < 3; k++) {
        const i = t * 3 + k;
        for (let j = first.get(edgeKey(T[i], T[t * 3 + (k + 1) % 3])); j !== -1; j = next[j]) {
          const u = (j / 3) | 0; if (this.col[u] !== old) continue;
          if (!all) { this.normal(u, b); if (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] < lim) continue; }
          this.col[u] = color; count++; stack.push(u);
        }
      }
    }
    return count;
  }

  // Arestas sem par = peça "aberta" (problema para fatiar e para combinar/cortar)
  openEdges() {
    const m = new Map(), T = this.tri;
    for (let i = 0; i < this.nt * 3; i++) {
      const a = T[i], b = T[i % 3 === 2 ? i - 2 : i + 1], k = edgeKey(a, b), v = (m.get(k) || 0) + (a < b ? 1 : -1);
      if (v) m.set(k, v); else m.delete(k);
    }
    return m.size;
  }
}

// Uma reta quase vertical saindo de q atravessa o triângulo?
function rayHits(P, a, b, c, q) {
  const d = [.0123, .0317, 1], s = (i, j) => P[i] - P[j], e1 = [s(b, a), s(b + 1, a + 1), s(b + 2, a + 2)], e2 = [s(c, a), s(c + 1, a + 1), s(c + 2, a + 2)];
  const x = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const h = x(d, e2), det = dot(e1, h); if (Math.abs(det) < 1e-12) return false;
  const w = [q[0] - P[a], q[1] - P[a + 1], q[2] - P[a + 2]], u = dot(w, h) / det; if (u < 0 || u > 1) return false;
  const g = x(w, e1), v = dot(d, g) / det; return v >= 0 && u + v <= 1 && dot(e2, g) / det > 0;
}
// Distância² ponto–triângulo (Ericson, Real-Time Collision Detection)
function triDist2(P, a, b, c, q) {
  const abx = P[b] - P[a], aby = P[b + 1] - P[a + 1], abz = P[b + 2] - P[a + 2];
  const acx = P[c] - P[a], acy = P[c + 1] - P[a + 1], acz = P[c + 2] - P[a + 2];
  const apx = q[0] - P[a], apy = q[1] - P[a + 1], apz = q[2] - P[a + 2];
  const d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  const at = (v, w) => (apx - v * abx - w * acx) ** 2 + (apy - v * aby - w * acy) ** 2 + (apz - v * abz - w * acz) ** 2;
  if (d1 <= 0 && d2 <= 0) return at(0, 0);
  const bpx = apx - abx, bpy = apy - aby, bpz = apz - abz;
  const d3 = abx * bpx + aby * bpy + abz * bpz, d4 = acx * bpx + acy * bpy + acz * bpz;
  if (d3 >= 0 && d4 <= d3) return at(1, 0);
  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) return at(d1 / (d1 - d3), 0);
  const cpx = apx - acx, cpy = apy - acy, cpz = apz - acz;
  const d5 = abx * cpx + aby * cpy + abz * cpz, d6 = acx * cpx + acy * cpy + acz * cpz;
  if (d6 >= 0 && d5 <= d6) return at(0, 1);
  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) return at(0, d2 / (d2 - d6));
  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / (d4 - d3 + (d5 - d6)); return at(1 - w, w); }
  const s = 1 / (va + vb + vc);
  return at(vb * s, vc * s);
}
