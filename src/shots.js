// Mini imagens da conferência, com o ponto do problema em vermelho
import * as THREE from 'three';
import { tr } from './i18n.js';
const soupOf = (d, at = [0, 0, 0]) => { const out = new Float32Array(d.nt * 9); for (let i = 0; i < d.nt * 3; i++) { const v = d.tri[i] * 3; for (let k = 0; k < 3; k++) out[i * 3 + k] = d.pos[v + k] + at[k]; } return out; };
// Parte dos triângulos que fica do lado de fora do plano: eixo k, onde s * x > s * v
function beyond(soup, k, v, s) {
  const out = []; for (let i = 0; i < soup.length; i += 9) {
    const p = [0, 3, 6].map(j => [soup[i + j], soup[i + j + 1], soup[i + j + 2]]), e = p.map(q => (q[k] - v) * s); if (e.every(x => x <= 0)) continue; const poly = [];
    for (let a = 0; a < 3; a++) { const b = (a + 1) % 3; if (e[a] > 0) poly.push(p[a]); if (e[a] > 0 !== e[b] > 0) { const t = e[a] / (e[a] - e[b]); poly.push(p[a].map((x, m) => x + (p[b][m] - x) * t)); } }
    for (let a = 1; a + 1 < poly.length; a++) for (const q of [poly[0], poly[a], poly[a + 1]]) out.push(q[0], q[1], q[2]);
  }
  return out;
}
// Bordas soltas de uma malha aberta, desenhadas como fitas
function rims(d, at, wide) {
  const has = new Set(), T = d.tri, n = d.nv; for (let t = 0; t < d.nt; t++) for (let k = 0; k < 3; k++) has.add(T[t * 3 + k] * n + T[t * 3 + (k + 1) % 3]);
  const out = []; let count = 0; for (const key of has) { const a = Math.floor(key / n), b = key % n; if (has.has(b * n + a)) continue; if (++count > 4000) break;
    const A = new THREE.Vector3().fromArray(d.pos, a * 3), B = new THREE.Vector3().fromArray(d.pos, b * 3), u = B.clone().sub(A).normalize(), x = new THREE.Vector3(Math.abs(u.x) < .8 ? 1 : 0, Math.abs(u.x) < .8 ? 0 : 1, 0).cross(u).normalize().multiplyScalar(wide), y = x.clone().cross(u); A.x += at[0]; A.y += at[1]; A.z += at[2]; B.x += at[0]; B.y += at[1]; B.z += at[2];
    for (const w of [x, y]) { const q = [A.clone().add(w), A.clone().sub(w), B.clone().sub(w), B.clone().add(w)]; for (const i of [0, 1, 2, 0, 2, 3]) out.push(q[i].x, q[i].y, q[i].z); } }
  return out;
}
const boxOf = soup => { const b = new THREE.Box3(), v = new THREE.Vector3(); for (let i = 0; i < soup.length; i += 3) b.expandByPoint(v.set(soup[i], soup[i + 1], soup[i + 2])); return b; };
const above = [[-1, -1.2, .8], [1, -1.2, .8], [1, 1.2, .8], [-1, 1.2, .8], [-.15, -.3, 1]], under = [[-1, -1.2, -.8], [1, -1.2, -.8], [1, 1.2, -.8], [-1, 1.2, -.8], [-.15, -.3, -1]], level = [[-.35, -1, .16], [1, -.35, .16], [.35, 1, .16], [-1, .35, .16]];
export const views = { any: [...above, ...level, ...under], under: [...under, ...level], level, top: [[-.25, -.75, 1.1]] };

let R = null;
const W = 440, H = 300;
// pieces: [{ id, soup }]; issues ganham .shots (telas prontas) e .dir (melhor ângulo)
export function photograph(pieces, issues, bed) {
  try { R ||= new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); } catch { return; } // sem segunda tela 3D: a conferência continua, só que sem fotos
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, W / H, .1, 1e4), lamp = new THREE.DirectionalLight('#fff', 1.7), trash = []; cam.up.set(0, 0, 1); S.background = new THREE.Color('#ffffff'); lamp.position.set(-.6, .8, 1); cam.add(lamp); S.add(cam, lamp.target, new THREE.HemisphereLight('#ffffff', '#8d97a3', 1.7)); cam.add(lamp.target);
  const mesh = (soup, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(soup instanceof Float32Array ? soup : new Float32Array(soup), 3)); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; trash.push(g); return m; };
  const mats = { focus: new THREE.MeshStandardMaterial({ color: '#9fb2c6', flatShading: true, roughness: .8, side: THREE.DoubleSide }), rest: new THREE.MeshStandardMaterial({ color: '#dde3ea', flatShading: true, roughness: .9, side: THREE.DoubleSide, transparent: true, opacity: .45, depthWrite: false }), red: new THREE.MeshStandardMaterial({ color: '#d00000', emissive: '#a80000', flatShading: true, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }), floor: new THREE.MeshBasicMaterial({ color: '#8fa6bd', transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false }), rim: new THREE.LineBasicMaterial({ color: '#6b8299' }) };
  const x = bed[0] / 2, y = bed[1] / 2, floor = mesh([-x, -y, 0, x, -y, 0, x, y, 0, -x, -y, 0, x, y, 0, -x, y, 0], mats.floor), edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-x, -y], [x, -y], [x, y], [-x, y]].map(p => new THREE.Vector3(p[0], p[1], 0))), mats.rim); floor.position.z = edge.position.z = -.02; trash.push(edge.geometry); S.add(floor, edge);
  const body = pieces.map(p => { const m = mesh(p.soup, mats.focus); m.userData = { id: p.id, box: boxOf(p.soup) }; S.add(m); return m; });
  const aim = (box, dir, w, h) => { const c = box.getCenter(new THREE.Vector3()), v = new THREE.Vector3(...dir).normalize(); R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.position.copy(c).add(v); cam.lookAt(c); cam.updateMatrixWorld(); const inv = cam.matrixWorld.clone().setPosition(0, 0, 0).invert(), ty = Math.tan(Math.PI / 12), tx = ty * cam.aspect; let far = 1;
    for (let i = 0; i < 8; i++) { const q = new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(c).applyMatrix4(inv); far = Math.max(far, q.z + Math.abs(q.x) / tx, q.z + Math.abs(q.y) / ty); } far *= 1.08; const deep = box.getSize(new THREE.Vector3()).length() + Math.hypot(...bed); cam.position.copy(c).addScaledVector(v, far); cam.near = Math.max(far / 200, .05); cam.far = far + deep * 2; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.render(S, cam); };
  const reds = (w, h) => { const g = R.getContext(), px = new Uint8Array(w * h * 4); g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, px); let n = 0, x0 = w, x1 = -1, y0 = h, y1 = -1; for (let i = 0; i < w * h; i++) if (px[i * 4] > 150 && px[i * 4 + 1] < 70 && px[i * 4 + 2] < 70) { n++; const X = i % w, Y = h - 1 - Math.floor(i / w); if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; } return { n, x0, x1, y0, y1 }; };
  const snap = (label, dir) => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(R.domElement, 0, 0); if (dir[2] < 0) { const g = c.getContext('2d'); g.font = '600 22px system-ui, sans-serif'; const t = tr('Vista por baixo'); g.fillStyle = '#ffffffd0'; g.fillRect(0, H - 34, g.measureText(t).width + 20, 34); g.fillStyle = '#27313b'; g.fillText(t, 10, H - 11); } c.setAttribute('role', 'img'); c.setAttribute('aria-label', label); return c; };
  try {
    for (const q of issues.slice(0, 40)) {
      if (!q.pts?.length) continue; const red = mesh(q.pts, mats.red); red.renderOrder = 5; S.add(red); mats.red.depthTest = true;
      const spot = boxOf(q.pts), full = new THREE.Box3(); for (const m of body) { const on = q.ids.includes(m.userData.id); m.material = on ? mats.focus : mats.rest; if (on) full.union(m.userData.box); } if (full.isEmpty()) full.copy(spot);
      if (q.frame === 'bed') full.union(new THREE.Box3(new THREE.Vector3(-x, -y, 0), new THREE.Vector3(x, y, 0))); if (q.frame === 'floor') full.expandByPoint(new THREE.Vector3(full.min.x, full.min.y, 0));
      const best = (box, list) => { let top = -1, dir = list[0]; if (list.length > 1) list.forEach((d, i) => { aim(box, d, 110, 75); const n = reds(110, 75).n * (1 - i * .02) * (Math.abs(d[2]) === 1 ? .7 : 1); if (n > top) { top = n; dir = d; } }); return dir; };
      const size = b => b.getSize(new THREE.Vector3()).length(), dir = best(full, views[q.view || 'any']); aim(full, dir, W, H); let r = reds(W, H); if (!r.n) { mats.red.depthTest = false; aim(full, dir, W, H); r = reds(W, H); } // escondido dentro da peça: mostra através dela
      const c = snap(`${q.text}: ponto do problema em vermelho`, dir), g = c.getContext('2d'); q.dir = dir; q.spot = spot; q.shots = [c];
      if (r.n && r.x1 - r.x0 < W * .3 && r.y1 - r.y0 < H * .3) { const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2; g.strokeStyle = '#e00000'; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, (r.x1 - r.x0) / 2 + 16, (r.y1 - r.y0) / 2 + 16, 0, 0, 7); g.stroke(); }
      if (size(spot) < size(full) * .35) { mats.red.depthTest = true; const near = spot.clone().expandByScalar(Math.max(1.5, size(spot) * .35)), d2 = best(near, views[q.view || 'any']); aim(near, d2, W, H); if (reds(W, H).n) q.shots.push(snap(`${q.text}: de perto`, d2)); }
      S.remove(red);
    }
  } finally { trash.forEach(g => g.dispose()); Object.values(mats).forEach(m => m.dispose()); }
}
export { soupOf, beyond, rims };
