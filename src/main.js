import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { MeshBVH } from 'three-mesh-bvh';
import { MeshData, BASE, Notice, NAME_MAX, cleanName } from './mesh.js';
import { GALLERY, outline as shapeOutline } from './shapes.js';
import { hidden } from './hidden.js';
import { changes, latest, seen } from './news.js';
import { LANGS, tr, getLang, setLang, langPicked, locale, missing, startTranslation } from './i18n.js';
import { pack, unpack, mend } from './project.js';
import { LIMIT, room, idleCopies, readCopy, adopt, dropCopies, dropOwn, writeOwn } from './keep.js';
import { handed, listen, announce } from './handoff.js';
import { helping, setHelp, startHelp } from './help.js';
import { readFile, writeSTL, write3MF, usedColors } from './io.js';
import { startLab } from './lab.js';
import { pickColor } from './pick.js';
import { holdArrows } from './hold.js'; holdArrows();
import { combine, cut, scissor, carve, extend, carveHoles, shapeMesh, shapeIcon, textMesh, fonts, addFont } from './solid.js';

const $ = s => document.querySelector(s), el = (tag, props = {}, ...ch) => { const e = Object.assign(document.createElement(tag), props); e.append(...ch); return e; };
const DENSITY = 1.24e-3; // g/mm³ (PLA)

// ───────── Estado ─────────
const DEFAULT_PALETTE = ['#f4f4f2', '#1c1c1e', '#8a9199', '#d62828', '#f3722c', '#f9c22e', '#3aa655', '#1f4fa8', '#7a3fa0', '#7b4a2d'];
const MIN_COLORS = 2, MAX_COLORS = 16; // limites de quem usa; um arquivo aberto pode trazer mais, para não perder cores
// A última paleta usada: on = cores à vista, off = as que foram tiradas (↺ traz de volta), now = a escolhida
function lastColors() {
  const hex = (l, n) => (Array.isArray(l) ? l.filter(c => /^#[0-9a-f]{6}$/i.test(c)).slice(0, n) : []); let k = null; try { k = JSON.parse(localStorage.paint3dColors); } catch {}
  const on = hex(k?.on, MAX_COLORS); return on.length < MIN_COLORS ? { on: [...DEFAULT_PALETTE], off: [], now: '#d62828' } : { on, off: hex(k.off, 32), now: k.now };
}
const colors0 = lastColors(), nowIn = k => Math.max(0, k.on.indexOf(k.now)); try { localStorage.removeItem('paint3dGone'); } catch {}
let lab = null; // abas Imagem em 3D e Conferir impressão
let objs = [], palette = [...colors0.on, ...colors0.off], sel = new Set(), color = nowIn(colors0), nextId = 1, saved = true; // saved: true = nada ficou de fora; 'stl' = só a forma; 'part' = o arquivo de impressão não guarda tudo; 'skip' = escolheu fechar sem salvar; false = há mudanças
let bed = (() => { try { return JSON.parse(localStorage.paint3dBed) } catch { return null } })() || [256, 256];
const opt = { angle: 20, axis: 2, cutAt: 50, cutMode: 'brush', cutWidth: 3, drawWidth: 3, drawLine: 'free', drawColor: false, cutBehind: false, line: 'free', lasso: 'free', pieceDepth: 3, pieceThrough: false, areaThrough: true, gizmo: 'translate', snap: true, text: 'Name', font: Object.keys(fonts)[0], tsize: 10, theight: 1, tneg: false };
const selected = () => { const v = partView(); return v ? [v] : objs.filter(o => sel.has(o.id)); };
// Partes soltas de uma peça: "part" guarda quais estão marcadas. Vale só enquanto a malha for a mesma.
let part = null; // { id, data, set, cut }
const partName = (o, l) => o.name + tr(l.length > 1 ? ' partes ' : ' parte ') + l.map(i => i + 1).join(', ');
// As partes marcadas, vistas como se fossem uma peça. Null se a seleção é de peças inteiras.
function partView() {
  if (!part || tool !== 'select' || sel.size !== 1 || !sel.has(part.id)) return null;
  const o = objs.find(x => x.id === part.id); if (!o || o.data !== part.data) return null;
  const p = o.data.parts(), l = [...part.set].sort((a, b) => a - b); if (!l.length || l.length >= p.n) return null;
  if (part.key !== l.join()) { part.key = l.join(); part.cut = o.data.subset(t => part.set.has(p.of[t])); }
  return { ...o, name: partName(o, l), data: part.cut.data, pos: o.pos.map((v, k) => v + part.cut.center[k]), part: l };
}
// Pontos de cada parte no espaço original da peça, para reencontrá-la ao refazer o histórico
function anchors(o, l) {
  const p = o.data.parts(), d = o.data, inv = o.frame.clone().invert(), at = l.map(() => []);
  for (let t = 0; t < d.nt; t++) { const k = l.indexOf(p.of[t]); if (k >= 0) at[k].push(d.tri[t * 3]); }
  return at.map(v => Array.from({ length: Math.min(8, v.length) }, (_, i, n = Math.min(8, v.length)) => v[Math.floor(i * v.length / n)] * 3).map(i => new THREE.Vector3(d.pos[i] + o.pos[0], d.pos[i + 1] + o.pos[1], d.pos[i + 2] + o.pos[2]).applyMatrix4(inv)));
}
function findParts(o, marks) {
  const d = o.data, p = d.parts(), found = new Set(), owner = new Int32Array(d.nv).fill(-1); for (let i = 0; i < d.nt * 3; i++) owner[d.tri[i]] = p.of[Math.floor(i / 3)];
  for (const pts of marks) {
    const votes = new Map();
    for (const q of pts) { const w = q.clone().applyMatrix4(o.frame), x = w.x - o.pos[0], y = w.y - o.pos[1], z = w.z - o.pos[2]; for (let i = 0; i < d.nv; i++) if (owner[i] >= 0 && Math.abs(d.pos[i * 3] - x) < .02 && Math.abs(d.pos[i * 3 + 1] - y) < .02 && Math.abs(d.pos[i * 3 + 2] - z) < .02) { votes.set(owner[i], (votes.get(owner[i]) || 0) + 1); break; } }
    const best = [...votes].sort((a, b) => b[1] - a[1])[0]; if (best) found.add(best[0]);
  }
  return found;
}
// Tira as partes marcadas da peça e devolve a peça nova feita com elas
function takeParts(o, marks, name) {
  const set = findParts(o, marks), p = o.data.parts(); if (!set.size) return null; if (set.size >= p.n) return o;
  const shift = c => o.pos.map((v, k) => v + c[k]), out = o.data.subset(t => set.has(p.of[t])), rest = o.data.subset(t => !set.has(p.of[t])), at = shift(out.center);
  o.pos = shift(rest.center); o.data = rest.data; o.word = null;
  return add(name, out.data, at, { base: o.base, hole: o.hole, visible: o.visible, frame: o.frame, born: o.born });
}
// Mostrar só o selecionado: vale para o que a pessoa escolheu, não para o que uma ação deixou selecionado.
// Não mexe em "visible": as peças escondidas assim continuam sendo salvas.
let solo = new Set(), soloOn = true; try { soloOn = localStorage.paint3dSolo !== '0'; } catch {}
const picked = () => { solo = new Set(sel); };
let adding = false; // Shift ou Ctrl apertado: mostra todas, para dar para clicar na próxima
const setAdding = v => { if (v === adding || (v && (moving || gizmo.dragging || !sel.size))) return; adding = v; showPieces(); draw(); };
addEventListener('keydown', e => { if (e.key === 'Shift' || e.key === 'Control') setAdding(true); }); addEventListener('keyup', e => { if (!e.shiftKey && !e.ctrlKey) setAdding(false); }); addEventListener('blur', () => setAdding(false));
const isolating = () => soloOn && !adding && !finalOn && !objs.some(o => sel.has(o.id) && (o.hole || o.word)) && sel.size > 0 && sel.size === solo.size && [...sel].every(id => solo.has(id)) && !moving?.M && !gizmo.dragging; // ao arrastar, tudo aparece para dar para alinhar
function showPieces() {
  const iso = isolating(), pv = partView(), shown = finalOn && !moving?.M && !gizmo.dragging; for (const c of finals.values()) if (c.mesh) c.mesh.visible = shown;
  for (const o of objs) { const m = meshes.get(o.id); if (!m) continue; const done = shown && finals.get(o.id)?.mesh; m.visible = o.visible && !done && !(shown && o.hole) && (!iso || (sel.has(o.id) && !pv)); m.material.emissive.set(sel.has(o.id) && tool === 'select' && !pv && !iso ? '#0a3c70' : '#000000'); }
  partSolid.visible = iso && !!pv; partMesh.material.visible = !iso; // sozinha na tela, aparece na cor real, sem o realce azul
}
// ───────── Negativos ─────────
// Um item negativo fica solto e editável; o corte é calculado ao salvar e em "Ver resultado final".
let finalOn = false, finalRun = 0; const finals = new Map(); // id -> { key, mesh, data }
const dataIds = new WeakMap(); let dataNext = 1; const dataId = d => { if (!dataIds.has(d)) dataIds.set(d, dataNext++); return dataIds.get(d); };
const negatives = () => objs.filter(o => o.hole && o.visible);
const biting = o => { const b = bounds([o]); return negatives().filter(h => bounds([h]).intersectsBox(b)); };
async function cutPiece(o, hs = biting(o)) { // devolve a peça já cortada, ou null se não sobrou nada
  if (!hs.length) return o; const d = await carveHoles(o, hs); if (!d) return null;
  const t = d.transformed(new THREE.Matrix4()); return { ...o, data: t.data, pos: t.center };
}
const dropCut = id => { const c = finals.get(id); if (c?.mesh) { scene.remove(c.mesh); c.mesh.geometry.dispose(); c.mesh.material.dispose(); } finals.delete(id); };
async function updateFinal() {
  const run = ++finalRun, list = finalOn ? objs.filter(o => o.visible && !o.hole && biting(o).length) : [];
  for (const id of [...finals.keys()]) if (!list.some(o => o.id === id)) dropCut(id);
  for (const o of list) {
    const hs = biting(o), key = [o, ...hs].map(x => dataId(x.data) + '@' + x.pos).join() + o.base + palette.join(); if (finals.get(o.id)?.key === key) continue;
    let c = null, bad = null; try { c = await cutPiece({ ...o }, hs); } catch (e) { bad = e; }
    if (run !== finalRun) return; dropCut(o.id); if (bad) { finals.set(o.id, { key }); toast(said(bad), true); continue; }
    const m = new THREE.Mesh(c ? buildGeometry(c) : new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .75, side: THREE.DoubleSide })); m.frustumCulled = false; if (c) m.position.set(...c.pos);
    scene.add(m); finals.set(o.id, { key, mesh: m, data: c?.data });
  }
  showPieces(); draw(); if (list.length) drawInfo();
}
// ───────── Palavras ─────────
// word: { text, font, size, depth, face }. face = foi posta numa superfície: normal cresce para fora, negativa entra na peça.
const WORD = { size: [2, 300, 'O tamanho das letras vai de 2 a 300 mm.'], depth: [.2, 100, 'A profundidade vai de 0,2 a 100 mm.'] }, TEXT_MAX = 500;
const wordNum = (k, v) => { const [lo, hi, text] = WORD[k], r = Math.min(hi, Math.max(lo, v)); if (r !== v) toast(text, true); return r; };
const wordArea = (e, props) => Object.assign(e, { maxLength: TEXT_MAX }, props), wordFull = e => { if (e.target.value.length >= TEXT_MAX) toast(`O limite é de ${TEXT_MAX} letras por palavra.`, true); };
const longest = d => { const b = d.bounds(); return Math.max(...b.max.map((v, k) => v - b.min[k])); };
const wordFits = (d, before = 0) => { const n = longest(d); if (n > MAX_SIDE && n > before + 1e-6) throw new Notice(`A palavra ficaria com ${Math.round(n)} mm. O limite é de ${MAX_SIDE} mm: diminua o texto ou o tamanho.`); }; // uma palavra antiga, já maior, ainda pode ser diminuída
async function makeWord(w, hole) {
  const into = w.face && hole, d = await textMesh(w.text, w.font, w.size, w.depth + (into ? .05 : 0)), b = d.bounds();
  return [d, move(-(b.min[0] + b.max[0]) / 2, -(b.min[1] + b.max[1]) / 2, into ? -w.depth : 0)];
}
async function setWord(x, w, hole) { const [d, S] = await makeWord(w, hole), t = d.transformed(x.frame.clone().multiply(S)); wordFits(t.data, longest(x.data)); x.data = t.data; x.pos = t.center; x.word = w; x.hole = hole; }
// Eixos de quem fica deitado numa face: z sai da face, y é o "para cima" de quem olha para ela
function faceBasis(z) {
  const up = Math.abs(z.z) > .99 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1); up.addScaledVector(z, -up.dot(z)).normalize();
  return new THREE.Matrix4().makeBasis(up.clone().cross(z), up, z);
}
const wordName = w => cleanName(tr('Texto: ' + w.text.split('\n')[0]));
function addWord(point, n) {
  const z = n.clone().normalize(), M = faceBasis(z).setPosition(point), c = color, hole = opt.tneg, w = { text: opt.text, font: opt.font, size: opt.tsize, depth: opt.theight, face: point.z > 1e-3 || Math.abs(z.z) < .99 }, name = wordName(w);
  return run(async () => {
    await step(`Adicionar ${name}`, async () => { const [d, S] = await makeWord(w, hole), t = d.transformed(M.clone().multiply(S)); wordFits(t.data); sel = new Set([add(name, t.data, t.center, { base: c, hole, frame: M.clone(), word: w }).id]); }, c);
    setTool('select'); toast(hole ? 'Palavra negativa criada: ela retira material de onde encosta. Ligue “Ver resultado final” para conferir.' : 'Palavra criada. Mude o texto, o tamanho e a profundidade no painel à direita.');
  });
}
function editWord(change) {
  const o = selected()[0]; if (!o?.word || busy) return; const w = { ...o.word, ...change }; if (JSON.stringify(w) === JSON.stringify(o.word)) return;
  if (!w.text.trim()) { drawProps(); return toast('Digite algum texto.', true); }
  const was = wordName(o.word), now = wordName(w);
  return run(() => op('Editar palavra', async ([x]) => { if (!x.word) return false; await setWord(x, { ...x.word, ...change }, x.hole); x.name = cleanName(x.name.replace(was, () => now)); }, [o])).then(drawProps);
}
function markPart(o, i, more) {
  const on = part?.id === o.id && part.data === o.data && sel.size === 1 && sel.has(o.id) ? part.set : new Set();
  if (more) on.has(i) ? on.delete(i) : on.add(i); part = { id: o.id, data: o.data, set: more ? on : new Set([i]) }; sel = new Set([o.id]); picked();
}

// ───────── Cena ─────────
// Aviso sem saída: o app não funciona enquanto o motivo continuar
function stuck(id) { const box = $(id), open = () => { if (!box.open) box.showModal(); }; box.oncancel = e => e.preventDefault(); box.onclose = open; box.querySelector('.again').onclick = () => location.reload(); window.splashDone.then(open); }
const view = $('#view'); let renderer; try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (e) { startTranslation(); stuck('#nogl'); throw e; }
view.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#dfe6ed');
const camera = new THREE.PerspectiveCamera(40, 1, 1, 5000); camera.up.set(0, 0, 1);
scene.add(new THREE.HemisphereLight('#ffffff', '#8d97a3', 1.9));
const lamp = new THREE.DirectionalLight('#ffffff', 1.9); camera.add(lamp); lamp.position.set(-0.6, 0.8, 1); scene.add(camera, lamp.target);
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.ROTATE };
let dirtyFrame = true; const draw = () => { dirtyFrame = true; };
orbit.addEventListener('change', () => { aimGizmo(); drawTip(); draw(); });
renderer.setAnimationLoop(() => { if (dirtyFrame) { dirtyFrame = false; lamp.target.position.copy(orbit.target); clip(); renderer.render(scene, camera); } });
const resize = () => {
  const w = view.clientWidth, h = view.clientHeight; if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); draw();
};
resize(); new ResizeObserver(resize).observe(view);

// O alcance da câmera acompanha o tamanho e a distância das peças, para as muito grandes não aparecerem cortadas
const spans = new WeakMap(), spanOf = d => { let s = spans.get(d); if (s === undefined) { let m = 0; for (let i = 0; i < d.nv * 3; i += 3) m = Math.max(m, d.pos[i] ** 2 + d.pos[i + 1] ** 2 + d.pos[i + 2] ** 2); spans.set(d, s = Math.sqrt(m)); } return s; };
function clip() {
  let far = camera.position.length() + Math.hypot(...bed); for (const o of objs) far = Math.max(far, Math.hypot(...camera.position.toArray().map((v, k) => v - o.pos[k])) + spanOf(o.data));
  camera.far = Math.max(5000, far * 1.25); camera.near = Math.max(1, camera.far / 2e4); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
}

const bedGroup = new THREE.Group(); scene.add(bedGroup);
const dark = () => document.documentElement.dataset.theme === 'dark';
function buildBed() {
  const tone = dark() ? ['#4c5763', '#5b6774', '#8494a4'] : ['#f7f9fb', '#dbe2e9', '#aab6c3']; scene.background.set(dark() ? '#3a434e' : '#dfe6ed');
  bedGroup.traverse(o => o.geometry?.dispose()); bedGroup.clear();
  const [w, h] = bed, minor = [], major = [];
  for (let x = 0; x <= w / 2; x += 10) for (const s of [x, -x]) (x % 50 ? minor : major).push(s, -h / 2, 0, s, h / 2, 0);
  for (let y = 0; y <= h / 2; y += 10) for (const s of [y, -y]) (y % 50 ? minor : major).push(-w / 2, s, 0, w / 2, s, 0);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: tone[0], side: THREE.DoubleSide, transparent: true, opacity: .75, depthWrite: false })); plate.position.z = -.1; bedGroup.add(plate);
  for (const [p, c] of [[minor, tone[1]], [major, tone[2]]]) bedGroup.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), new THREE.LineBasicMaterial({ color: c })));
  draw();
}

const meshes = new Map(); // id -> THREE.Mesh
let rgb = [];
const refreshRgb = () => { rgb = palette.map(h => { const c = new THREE.Color(h); return [c.r, c.g, c.b].map(v => Math.round(v * 65535)); }); };
function writeTri(o, g, t) {
  const d = o.data, P = g.attributes.position.array, C = g.attributes.color.array, c = rgb[d.col[t] === BASE ? o.base : d.col[t]] || rgb[0];
  for (let k = 0; k < 3; k++) { const v = d.tri[t * 3 + k] * 3, i = t * 9 + k * 3; for (let j = 0; j < 3; j++) { P[i + j] = d.pos[v + j]; C[i + j] = c[j]; } }
}
function buildGeometry(o) {
  const cap = Math.ceil(o.data.nt * 1.3) + 2000, g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cap * 9), 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Uint16Array(cap * 9), 3, true));
  for (let t = 0; t < o.data.nt; t++) writeTri(o, g, t);
  g.setDrawRange(0, o.data.nt * 3); return g;
}
// Realce azul sobre as partes marcadas
const partMesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#1f8fff', transparent: true, opacity: .45, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
partMesh.matrixAutoUpdate = false; partMesh.frustumCulled = false; partMesh.visible = false; partMesh.renderOrder = 2; scene.add(partMesh);
// A própria parte, com as cores dela, para quando o resto está escondido
const partSolid = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .75, side: THREE.DoubleSide })); partSolid.frustumCulled = false; partMesh.add(partSolid);
const meshOf = o => (o.part ? partMesh : meshes.get(o.id));
function showPart(v) {
  partMesh.visible = !!v?.visible; if (!v) return;
  if (partMesh.userData.data !== v.data) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(v.data.pos, 3)); g.setIndex(new THREE.BufferAttribute(v.data.tri, 1)); partMesh.geometry.dispose(); partMesh.geometry = g; partMesh.userData.data = v.data; }
  const look = palette.join() + v.base; if (partSolid.userData.data !== v.data || partSolid.userData.look !== look) { partSolid.geometry.dispose(); partSolid.geometry = buildGeometry(v); partSolid.userData = { data: v.data, look }; }
  partMesh.matrix.makeTranslation(...v.pos); partMesh.matrixWorldNeedsUpdate = true;
}
// Deixa a cena igual ao estado "objs"
function sync() {
  const live = new Set(objs.map(o => o.id)), pv = partView(); showPart(pv);
  for (const [id, m] of meshes) if (!live.has(id)) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); meshes.delete(id); }
  for (const o of objs) {
    let m = meshes.get(o.id);
    if (!m) { m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .75, side: THREE.DoubleSide })); m.matrixAutoUpdate = false; m.frustumCulled = false; meshes.set(o.id, m); scene.add(m); }
    const look = palette.join() + o.base;
    if (m.userData.data !== o.data || m.userData.look !== look) { m.geometry.dispose(); m.geometry = buildGeometry(o); m.userData = { data: o.data, look }; }
    m.matrix.makeTranslation(...o.pos); m.matrixWorldNeedsUpdate = true; m.visible = o.visible;
    m.material.transparent = o.hole; m.material.opacity = o.hole ? .6 : 1; m.material.vertexColors = !o.hole; m.material.color.set(o.hole ? 0x3d5a80 : 0xffffff); m.material.depthWrite = !o.hole; m.material.depthTest = !o.hole; m.renderOrder = o.hole ? 3 : 0; m.material.side = o.hole ? THREE.FrontSide : THREE.DoubleSide; m.material.needsUpdate = true;
    m.material.emissiveIntensity = .55;
  }
  if (finalOn && !negatives().length) finalOn = $('#final').checked = false; // sem negativos a opção some da tela, então não pode continuar ligada
  showPieces(); placeGizmo(); placeCut(); draw(); updateFinal();
}

// ───────── Histórico ─────────
// Cada etapa guarda uma função que a refaz e uma foto do resultado. Apagar uma etapa no meio
// invalida as fotos seguintes, que são recalculadas a partir da última foto válida.
let steps = [], at = -1, parked = false, made = [], feed = null; // parked: o usuário clicou numa etapa anterior
let allPalette = [...palette]; // cores criadas nunca somem, para os números das cores continuarem valendo
const snap = () => ({ objs: objs.map(o => ({ ...o })), palette: [...palette], sel: new Set(sel) });
function load(h) { objs = h.objs.map(o => ({ ...o })); palette = [...h.palette, ...allPalette.slice(h.palette.length)]; sel = new Set(h.sel); color = Math.min(color, palette.length - 1); }
function commit(label, fn, dot, ids = []) {
  const s = { label, fn, dot, ids, bad: false, sel: new Set(sel), snap: snap() };
  if (parked) { steps.splice(at + 1, 0, s); for (let i = at + 2; i < steps.length; i++) steps[i].snap = null; } else { steps.length = at + 1; steps.push(s); }
  at++; if (at === steps.length - 1) parked = false; saved = false; undelete = null; trim(); refresh();
}
// Executa uma ação e a registra. "fn" não pode depender da tela, só do que recebeu e do estado das peças.
function step(label, fn, dot) {
  made = []; const done = ok => { if (ok !== false) commit(label, fn, dot, made); return ok !== false; }, r = fn();
  return r instanceof Promise ? r.then(done) : done(r);
}
function trim() {
  const bytes = () => { const u = new Set(); let b = 0; for (const s of steps) if (s.snap) for (const o of s.snap.objs) if (!u.has(o.data)) { u.add(o.data); b += o.data.bytes; } return b; };
  for (let i = 1; i < steps.length && bytes() > 6e8; i++) if (i !== at) steps[i].snap = null;
}
async function ensure(i) {
  let k = i; while (!steps[k].snap) k--;
  for (k++; k <= i; k++) {
    const s = steps[k]; load(steps[k - 1].snap); feed = [...s.ids]; made = [];
    try { s.bad = (await s.fn()) === false; } catch (e) { console.warn(s.label, e.message); s.bad = true; }
    if (s.bad) load(steps[k - 1].snap); else s.ids = made;
    feed = null; sel = new Set([...s.sel].filter(id => objs.some(o => o.id === id))); s.snap = snap();
  }
}
const idle = () => !(busy || moving || snip || gizmo.dragging);
async function show(i) { await ensure(i); at = i; load(steps[i].snap); trim(); refresh(); }
function goTo(i, click) {
  if (!idle() || !steps[i]) return;
  if (click) parked = i < steps.length - 1; else if (i === steps.length - 1) parked = false;
  saved = false; steps[i].snap ? show(i) : run(() => show(i));
}
let undelete = null;
function removeStep(i, n = 1) {
  if (!idle() || i < 1) return;
  const before = { steps: steps.map(s => ({ ...s })), at, parked }, gone = n > 1 ? `${n} etapas repetidas apagadas.` : `Etapa “${steps[i].label}” apagada.`;
  steps.splice(i, n); for (let k = i; k < steps.length; k++) steps[k].snap = null;
  const next = at >= i + n ? at - n : at >= i ? i - 1 : at; if (next === steps.length - 1) parked = false; saved = false;
  run(async () => {
    const old = new Set(before.steps.filter(s => s.bad).map(s => s.fn)); at = next; await show(next); undelete = before;
    const lost = steps.filter(s => s.bad && !old.has(s.fn)).length;
    toast(gone + (lost ? (lost === 1 ? ' Uma etapa seguinte dependia disso e ficou sem efeito.' : ` ${lost} etapas seguintes dependiam disso e ficaram sem efeito.`) : ''), false, ['Restaurar', () => { if (!undelete || !idle()) return; const u = undelete; undelete = null; steps = u.steps; parked = u.parked; goTo(u.at); $('#toast').className = ''; }]);
  });
}
const live = ids => objs.filter(o => ids.includes(o.id));
const who = list => (list.length === 1 ? list[0].name : `${list.length} peças`);
// Ação sobre as peças selecionadas; sem efeito se nenhuma delas existir mais
function op(label, fn, list = selected(), dot) { const ids = list.map(o => o.id); if (!ids.length) return; const v = list[0].part ? list[0] : null, marks = v && anchors(objs.find(o => o.id === v.id), v.part);
  const run1 = () => {
    const l = live(ids); if (!l.length) return false; if (!v) return fn(l);
    // partes marcadas saem da peça e a ação vale só para elas
    const back = snap(), x = takeParts(l[0], marks, v.name); if (!x) return false; sel = new Set([x.id]);
    const r = fn([x]); if (r === false) load(back); return r;
  };
  run1.kind = label.replace(/-?[\d.]+/g, '#') + '|' + ids + (v ? '|' + v.name : ''); return step(`${label} ${who(list)}`, run1, dot); }
function refresh() { refreshRgb(); sync(); drawPalette(); drawPanel(); drawHist(); drawName(); remember(); lab?.changed(); }

function add(name, data, center, extra = {}) {
  const id = extra.id ?? feed?.shift() ?? nextId++; if (extra.id === undefined) made.push(id);
  // frame: leva do espaço original da peça ao mundo; é o que mantém pintura e cortes no lugar ao refazer etapas
  const o = { name: cleanName(name), data, pos: center, base: 0, hole: false, visible: true, frame: new THREE.Matrix4(), ...extra, id }; if (!(o.base in palette)) o.base = shownColors()[0]; objs.push(o); return o;
}
function bounds(list) {
  const b = new THREE.Box3();
  for (const o of list) { const c = (o.data.box ||= o.data.bounds()); b.expandByPoint(new THREE.Vector3(...c.min).add(new THREE.Vector3(...o.pos))); b.expandByPoint(new THREE.Vector3(...c.max).add(new THREE.Vector3(...o.pos))); }
  return b;
}
// Aplica uma transformação do mundo às peças (posição fica à parte, o resto é gravado na malha)
function apply(list, M) {
  const e = M.elements, shift = [0, 1, 2, 4, 5, 6, 8, 9, 10].every((i, k) => Math.abs(e[i] - (k % 4 ? 0 : 1)) < 1e-9);
  // calcula tudo antes de mudar: uma conta inválida não pode estragar a peça
  const next = list.map(o => (shift ? { data: o.data, center: o.pos.map((v, k) => v + e[12 + k]) } : o.data.transformed(M.clone().multiply(new THREE.Matrix4().makeTranslation(...o.pos)))));
  if (!e.every(Number.isFinite) || next.some(n => !n.center.every(v => Math.abs(v) < 1e7) || (!shift && !n.data.pos.every(v => Math.abs(v) < 1e7)))) { toast('Essa mudança deixaria a peça com medidas inválidas. Nada foi alterado.', true); return false; }
  list.forEach((o, i) => { o.frame = M.clone().multiply(o.frame); o.data = next[i].data; o.pos = next[i].center; });
}
const about = (p, M) => new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(M).multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
const move = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
const middle = l => bounds(l).getCenter(new THREE.Vector3());
const toFrame = (o, p, n) => { const F = o.frame; return [p.clone().applyMatrix4(F.clone().invert()), new THREE.Vector3(...[0, 4, 8].map(k => F.elements[k] * n.x + F.elements[k + 1] * n.y + F.elements[k + 2] * n.z))]; };
const fromFrame = (o, [p, n]) => { const w = p.clone().applyMatrix4(o.frame); return [[w.x - o.pos[0], w.y - o.pos[1], w.z - o.pos[2]], n.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(o.frame)).toArray()]; };
// Troca uma peça por duas; a maior herda a identidade, para as etapas seguintes continuarem valendo
function split(o, [a, b], keep, names = ['A', 'B'].map(k => `${o.name} ${k}`)) {
  const big = keep ?? (Math.abs(a.volume()) > Math.abs(b.volume()) ? 0 : 1); objs = objs.filter(x => x !== o);
  const two = [a, b].map((d, k) => { const t = d.transformed(new THREE.Matrix4()), x = { base: o.base, frame: o.frame, born: o.born }; if (k === big) x.id = o.id; return add(names[k], t.data, t.center, x); });
  return { two, small: two[1 - big] };
}
// Peça apoiada na mesa continua apoiada ao mover, girar e escalar; só descola pela seta azul, pelo campo Z ou por “Empilhar”
const rests = l => { const s = l.filter(o => !o.hole); return s.length > 0 && Math.abs(bounds(s).min.z) < 1e-3; };
const keepDown = (l, fn) => { const on = rests(l), r = fn(); if (on && r !== false) { const z = bounds(l.filter(o => !o.hole)).min.z; if (Math.abs(z) > 1e-6) apply(l, move(0, 0, -z)); } return r; };
const toBed = list => list.forEach(o => apply([o], move(0, 0, -bounds([o]).min.z)));

// ───────── Limites de tamanho ─────────
// Cada lado de cada peça fica entre 0,2 e 1000 mm (a maior mesa que o app aceita). Quem já abriu fora disso só pode ir na direção certa.
const MIN_SIDE = .2, MAX_SIDE = 1000, SIDE_LIMIT = 'Cada lado da peça pode ter de 0,2 a 1000 mm.';
function limitScale(l, q) {
  const lim = [0, 1, 2].map(k => { let lo = 0, hi = Infinity; for (const o of l) { const b = bounds([o]), s = b.max.getComponent(k) - b.min.getComponent(k); if (s < 1e-6) continue; lo = Math.max(lo, Math.min(1, MIN_SIDE / s)); hi = Math.min(hi, Math.max(1, MAX_SIDE / s)); } return [lo, hi]; });
  if (q.every(v => Math.abs(v - q[0]) < 1e-9)) { const f = Math.min(...lim.map(x => x[1]), Math.max(...lim.map(x => x[0]), q[0])); return [f, f, f]; } // proporcional continua proporcional
  return q.map((v, k) => Math.min(lim[k][1], Math.max(lim[k][0], v)));
}
let scaleHeld = false;
function holdScale() { // ao puxar com o mouse, para no limite. Devolve true se a última puxada passou dele
  if (opt.gizmo !== 'scale') return false; const q = pivot.scale.toArray().map(Math.abs), r = limitScale(selected(), q), out = r.some((v, k) => Math.abs(v - q[k]) > 1e-6);
  if (gizmo.dragging) scaleHeld = out; if (out) pivot.scale.set(...r); return scaleHeld;
}

// ───────── Gizmo ─────────
const pivot = new THREE.Object3D(); scene.add(pivot);
const gizmo = new TransformControls(camera, renderer.domElement); scene.add(gizmo.getHelper()); gizmo.setSize(.8);
let pivotInv = new THREE.Matrix4(), floorZ = null; // floorZ: altura travada enquanto arrasta uma peça apoiada na mesa
gizmo.addEventListener('change', draw);
gizmo.addEventListener('dragging-changed', e => {
  orbit.enabled = !e.value;
  if (e.value) { floorZ = opt.gizmo === 'translate' && gizmo.axis !== 'Z' && rests(selected()) ? pivot.position.z : null; showPieces(); pivot.updateMatrix(); pivotInv.copy(pivot.matrix).invert(); return; }
  if (floorZ !== null) pivot.position.z = floorZ; floorZ = null; if (holdScale()) toast(SIDE_LIMIT, true); pivot.updateMatrix(); const M = pivot.matrix.clone().multiply(pivotInv);
  if (!M.equals(new THREE.Matrix4()) && Math.abs(M.determinant()) > 1e-9) {
    const free = opt.gizmo === 'translate', list = selected(), c = middle(list), rel = move(-c.x, -c.y, -c.z).multiply(M).multiply(move(c.x, c.y, c.z));
    op({ translate: 'Mover', rotate: 'Girar', scale: 'Escalar' }[opt.gizmo], l => { const k = middle(l), go = () => apply(l, move(k.x, k.y, k.z).multiply(rel).multiply(move(-k.x, -k.y, -k.z))); return free ? go() : keepDown(l, go); });
  } else sync();
});
gizmo.addEventListener('objectChange', () => {
  if (floorZ !== null) pivot.position.z = floorZ;
  holdScale(); pivot.updateMatrix(); const M = pivot.matrix.clone().multiply(pivotInv);
  for (const o of selected()) { const m = meshOf(o); m.matrix.copy(M).multiply(move(...o.pos)); m.matrixWorldNeedsUpdate = true; } draw();
});
// Ao mover, esconde a seta que aponta para a câmera: puxá-la sem querer mudaria a altura sem dar para ver
function aimGizmo() {
  const v = camera.position.clone().sub(orbit.target).normalize();
  for (const k of 'xyz') gizmo['show' + k.toUpperCase()] = gizmo.mode !== 'translate' || Math.abs(v[k]) < .95;
}
function placeGizmo() {
  const s = selected().filter(o => o.visible);
  if (tool !== 'select' || !s.length) return gizmo.detach();
  bounds(s).getCenter(pivot.position); pivot.rotation.set(0, 0, 0); pivot.scale.set(1, 1, 1); pivot.updateMatrixWorld();
  gizmo.setMode(opt.gizmo); aimGizmo(); gizmo.setTranslationSnap(opt.snap ? 1 : null); gizmo.setRotationSnap(opt.snap ? Math.PI / 12 : null); gizmo.attach(pivot);
}

// ───────── Auxiliares visuais ─────────
const cutPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#d62828', transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false })); cutPlane.visible = false; scene.add(cutPlane);
const ruler = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#d62828', depthTest: false, transparent: true })); ruler.renderOrder = 6; ruler.visible = false; ruler.frustumCulled = false; scene.add(ruler);
let rulerPts = [];
const cutTargets = () => (selected().length ? selected() : objs).filter(o => o.visible && !o.hole);
const cutOffset = () => { const b = bounds(cutTargets()), a = 'xyz'[opt.axis]; return b.min[a] + (b.max[a] - b.min[a]) * opt.cutAt / 100; };
// Retângulo e Contorno livre marcam como em Cortar > Área, mas para copiar
const areaing = () => tool === 'rect' || tool === 'outline', boxy = () => (areaing() ? tool : opt.lasso) === 'rect', through = () => (areaing() ? 'areaThrough' : 'pieceThrough');
const scissors = () => areaing() || (tool === 'cut' && opt.cutMode !== 'plane'), piecing = () => areaing() || (scissors() && opt.cutMode === 'piece'), brushing = () => !areaing() && scissors() && opt.cutMode === 'brush';
const drawing = () => tool === 'draw', wide = () => brushing() || drawing(), widthKey = () => (drawing() ? 'drawWidth' : 'cutWidth');
function placeCut() {
  followPieces(); // as áreas marcadas continuam guardadas quando se troca de ferramenta
  renderer.domElement.style.cursor = scissors() && !brushing() && !areaing() ? SCISSOR_CURSOR : tool === 'select' ? 'default' : 'crosshair';
  cutPlane.visible = tool === 'cut' && !scissors() && cutTargets().length > 0; if (!cutPlane.visible) return;
  const b = bounds(cutTargets()), s = b.getSize(new THREE.Vector3()).addScalar(10), c = b.getCenter(new THREE.Vector3());
  c['xyz'[opt.axis]] = cutOffset(); cutPlane.position.copy(c); cutPlane.rotation.set(opt.axis === 1 ? Math.PI / 2 : 0, opt.axis === 0 ? Math.PI / 2 : 0, 0);
  cutPlane.scale.set(opt.axis === 0 ? s.z : s.x, opt.axis === 1 ? s.z : s.y, 1);
}

// ───────── Tesoura ─────────
const SCISSOR_CURSOR = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke-linecap="round"><g stroke="#fff" stroke-width="4.500"><path d="M2 2l13 13M2 2l6 13"/><circle cx="17.500" cy="17" r="3"/><circle cx="9" cy="18.500" r="3"/></g><g stroke="#1d2733" stroke-width="2"><path d="M2 2l13 13M2 2l6 13"/><circle cx="17.500" cy="17" r="3"/><circle cx="9" cy="18.500" r="3"/></g></svg>')}") 3 3, crosshair`;
const SVG = 'http://www.w3.org/2000/svg', overlay = document.createElementNS(SVG, 'svg'); overlay.id = 'snip'; overlay.setAttribute('aria-hidden', 'true');
const [snipExt, snipLine] = ['ext', 'line'].map(c => { const p = document.createElementNS(SVG, 'path'); p.setAttribute('class', c); overlay.append(p); return p; }); view.append(overlay);
// Sistema de medidas do corte: origem no alvo da câmera, x e y no plano da tela e z na direção do olho.
// O corte entra reto (paralelo ao eixo da câmera) e fica embaixo do traço na superfície que foi tocada.
function cutSpace() {
  clip(); const M = new THREE.Matrix4().extractRotation(camera.matrixWorld).setPosition(orbit.target), inv = M.clone().invert(), D = camera.position.distanceTo(orbit.target), k = 2 * Math.tan(camera.fov * Math.PI / 360) / view.clientHeight, box = view.getBoundingClientRect();
  return { M, back: new THREE.Vector3().setFromMatrixColumn(M, 2), scale: z => 1 / (k * (D - z)), // pixels por mm nessa profundidade
    toMm: (q, z) => [(q[0] - box.width / 2) * k * (D - z), (box.height / 2 - q[1]) * k * (D - z)],
    hit: (x, y) => { const h = pick(box.left + x, box.top + y); return h && !h.o.hole ? { o: h.o, point: h.point, z: h.point.clone().applyMatrix4(inv).z } : null; } };
}
// Completa as profundidades que faltam com a do ponto conhecido mais próximo
function fillGaps(z) {
  const known = z.map((v, i) => (v === null ? -1 : i)).filter(i => i >= 0); let k = 0;
  return z.map((v, i) => { while (k < known.length - 1 && Math.abs(known[k + 1] - i) <= Math.abs(known[k] - i)) k++; return v ?? z[known[k]]; });
}
let snip = null; // pontos em pixels, relativos à área 3D
const at2 = e => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const snipLen = p => p.reduce((s, q, i) => (i ? s + gap(q, p[i - 1]) : 0), 0);
const isLoop = p => piecing() ? p.length > 2 : !brushing() && opt.line === 'free' && p.length > 5 && gap(p[0], p.at(-1)) < 16 && snipLen(p) > 90;
function smooth(p, loop) {
  if (p.length < 4) return p;
  for (let k = 0; k < 3; k++) p = p.map((q, i) => { if (!loop && (i === 0 || i === p.length - 1)) return q; const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return [(a[0] + 2 * q[0] + b[0]) / 4, (a[1] + 2 * q[1] + b[1]) / 4]; });
  return p;
}
// Prolonga a ponta da linha em linha reta, na direção em que ela vinha
function tail(p, len) {
  const e = p.at(-1); let i = p.length - 2; while (i > 0 && gap(p[i], e) < 24) i--;
  const l = gap(p[i], e) || 1; return [e[0] + (e[0] - p[i][0]) / l * len, e[1] + (e[1] - p[i][1]) / l * len];
}
// Tesoura com diâmetro: o círculo acompanha o mouse e o traço mostra exatamente o que será cortado
const tip = document.createElementNS(SVG, 'circle'); tip.setAttribute('class', 'tip'); overlay.append(tip);
let tipAt = null;
let tipZ = 0; // profundidade da superfície embaixo do mouse
const pxPerMm = () => view.clientHeight / (2 * Math.max(1, camera.position.distanceTo(orbit.target) - tipZ) * Math.tan(camera.fov * Math.PI / 360));
function drawTip() {
  const on = wide() && tipAt; tip.style.display = on ? '' : 'none'; if (!on) return;
  tip.setAttribute('cx', tipAt[0]); tip.setAttribute('cy', tipAt[1]); tip.setAttribute('r', Math.max(1.5, opt[widthKey()] / 2 * pxPerMm()));
  tip.style.fill = tip.style.stroke = drawing() ? inkColor() : '';
}
addEventListener('pointermove', e => { if (!wide()) return; tipAt = e.target === renderer.domElement || snip ? at2(e) : null; if (tipAt && (snip ? !drawing() : !e.buttons)) { const h = cutSpace().hit(...tipAt); if (h) tipZ = h.z; } drawTip(); }, true);
function drawSnip() {
  const broad = wide(); snipLine.setAttribute('class', broad ? 'wide' : 'line'); snipLine.style.strokeWidth = broad ? Math.max(3, opt[widthKey()] * pxPerMm()) : ''; snipLine.style.stroke = drawing() ? inkColor() : '';
  if (broad) { snipExt.setAttribute('d', ''); snipLine.setAttribute('d', snip ? smooth(snip, false).concat([snip.at(-1)]).map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('') : ''); return; }
  const path = p => p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
  if (!snip || snip.length < 2) { snipLine.setAttribute('d', ''); snipExt.setAttribute('d', ''); return; }
  const loop = isLoop(snip), p = piecing() && boxy() ? snip : smooth(snip, loop); snipLine.setAttribute('d', path(p) + (loop ? 'Z' : ''));
  snipExt.setAttribute('d', loop ? '' : path([p.at(-1), tail(p, 4000)]) + path([p[0], tail([...p].reverse(), 4000)]));
}
const doSnip = raw => run(async () => {
  if (drawing()) return drawOn(raw);
  if (brushing()) return sweep(raw);
  if (snipLen(raw) < 8) { // um clique simples escolhe a área marcada que está embaixo
    if (piecing() && cuts.length) { const b = view.getBoundingClientRect(), q = raw[0]; clip(); mouse.set(q[0] / b.width * 2 - 1, 1 - q[1] / b.height * 2); ray.setFromCamera(mouse, camera); scene.updateMatrixWorld(); const h = ray.intersectObjects(preview.children.filter(c => c.isMesh))[0]; if (h) { piece = h.object.userData.p; drawPiece(true); } }
    return;
  }
  if (piecing()) return startPiece(raw);
  clip(); // garante a câmera atualizada
  const loop = isLoop(raw), px = smooth(raw, loop), box = view.getBoundingClientRect();
  // só corta as peças que estão visíveis debaixo da linha
  const hit = new Set(), probe = loop ? [...px, px[0]] : px;
  for (let i = 1; i < probe.length; i++) { const n = Math.ceil(gap(probe[i], probe[i - 1]) / 4) || 1; for (let k = 0; k <= n; k++) { const h = pick(box.left + probe[i - 1][0] + (probe[i][0] - probe[i - 1][0]) * k / n, box.top + probe[i - 1][1] + (probe[i][1] - probe[i - 1][1]) * k / n); if (h && !h.o.hole) hit.add(h.o); } }
  if (!hit.size) throw new Notice('A linha não passou por cima de nenhuma peça.');
  // leva a linha para mm, na profundidade da superfície que ela tocou
  const cs = cutSpace(), { M } = cs, zs = fillGaps(px.map(q => cs.hit(...q)?.z ?? null)), z0 = zs[0] ?? 0;
  let poly = px.map((q, i) => cs.toMm(q, zs[i] ?? z0));
  const ball = bounds([...hit]).getBoundingSphere(new THREE.Sphere()), R = 2 * (ball.center.distanceTo(orbit.target) + ball.radius + 10 + Math.max(...poly.map(q => Math.hypot(...q))));
  if (!loop) {
    const mm = 24 * poly.reduce((a, q, i) => (i ? a + gap(q, poly[i - 1]) : 0), 0) / snipLen(px), dir = p => { const e = p.at(-1); let i = p.length - 2; while (i > 0 && gap(p[i], e) < mm) i--; const l = gap(p[i], e) || 1; return [(e[0] - p[i][0]) / l, (e[1] - p[i][1]) / l]; };
    const out = p => { const e = p.at(-1), d = dir(p), b = e[0] * d[0] + e[1] * d[1], t = -b + Math.sqrt(b * b - (e[0] ** 2 + e[1] ** 2) + R * R); return [e[0] + d[0] * t, e[1] + d[1] * t]; };
    const end = out(poly), start = out([...poly].reverse()), a0 = Math.atan2(end[1], end[0]); let a1 = Math.atan2(start[1], start[0]); if (a1 <= a0) a1 += 2 * Math.PI;
    const arc = []; for (let k = 1; k < 32; k++) { const a = a0 + (a1 - a0) * k / 32; arc.push([Math.cos(a) * R * 1.02, Math.sin(a) * R * 1.02]); }
    poly = [start, ...poly, end, ...arc];
  }
  const jobs = [...hit].map(o => ({ id: o.id, B: o.frame.clone().invert().multiply(M) }));
  const ok = await step(`Cortar ${who([...hit])} (tesoura)`, async () => {
    const small = [], todo = [];
    for (const j of jobs) { const o = live([j.id])[0]; if (!o) continue; const [ab] = await scissor([o], poly, o.frame.clone().multiply(j.B).elements.slice(), 2 * R); if (ab[0] && ab[1]) todo.push([o, ab]); }
    if (!todo.length) return false;
    for (const [o, ab] of todo) small.push(split(o, ab).small.id); sel = new Set(small);
  });
  if (!ok) throw new Notice('A linha não chegou a dividir a peça. Passe por cima dela de um lado ao outro.');
  setTool('select'); toast('Cortado! A parte menor está selecionada: arraste para separar ou tecle Delete para excluir.');
});

// ───────── Cortar um pedaço ─────────
// O contorno fica pendente, com prévia e medidas ajustáveis, até o usuário confirmar.
// Podem existir várias áreas marcadas; "piece" é a que está sendo ajustada.
let piece = null, cuts = []; // cada área: { M: plano da tela em mm, base: contorno original, w, h, depth, through, top, thick, targets, anchor }
const preview = new THREE.Group(); scene.add(preview);
const glass = [.14, .3].map(opacity => new THREE.MeshBasicMaterial({ color: '#e0301e', transparent: true, opacity, depthTest: false, depthWrite: false, side: THREE.DoubleSide }));
const glassEdge = ['#c0564b', '#7a0f05'].map(color => new THREE.LineBasicMaterial({ color, depthTest: false, transparent: true }));
const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
function startPiece(raw) {
  const px = boxy() ? raw : smooth(raw, true), cs = cutSpace(), { M } = cs, mx = [0, 1].map(k => [Math.min(...px.map(q => q[k])), Math.max(...px.map(q => q[k]))]);
  let z = -Infinity; for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) { const x = mx[0][0] + (i + .5) / 24 * (mx[0][1] - mx[0][0]), y = mx[1][0] + (j + .5) / 24 * (mx[1][1] - mx[1][0]); if (inside(px, x, y)) z = Math.max(z, cs.hit(x, y)?.z ?? -Infinity); }
  if (z === -Infinity) throw new Notice('O contorno não está em cima de nenhuma peça.');
  const base = px.map(q => cs.toMm(q, z));
  const lo = [0, 1].map(k => Math.min(...base.map(q => q[k]))), hi = [0, 1].map(k => Math.max(...base.map(q => q[k]))), w = hi[0] - lo[0], h = hi[1] - lo[1];
  if (w < .05 || h < .05) return;
  const p = { M, base, c: [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2], w0: w, h0: h, w, h, depth: opt.pieceDepth, through: opt[through()] };
  measurePiece(p); if (!p.targets.length) throw new Notice('O contorno não está em cima de nenhuma peça.');
  const o = p.targets[0]; p.anchor = { id: o.id, frame: o.frame, shape: o.data.shape }; p.depth = Math.min(p.depth, p.thick); cuts.push(p); piece = p; drawPiece(true); $('#toast').className = '';
}
const outline = p => p.base.map(q => [p.c[0] + (q[0] - p.c[0]) * p.w / p.w0, p.c[1] + (q[1] - p.c[1]) * p.h / p.h0]);
// Se a peça foi movida ou girada, as áreas marcadas vão junto; se mudou de tamanho ou sumiu, são descartadas
function followPieces() {
  if (piecing()) cuts = cuts.filter(p => {
    const a = p.anchor, o = live([a.id])[0]; if (!o || !o.visible) return false; if (o.frame === a.frame && o.data.shape === a.shape) return true;
    const D = o.frame.clone().multiply(a.frame.clone().invert()), e = D.elements; if (Math.abs(D.determinant() - 1) > 1e-4 || Math.abs(Math.hypot(e[0], e[1], e[2]) - 1) > 1e-4 || Math.abs(Math.hypot(e[4], e[5], e[6]) - 1) > 1e-4) return false;
    p.M = D.multiply(p.M); p.anchor = { id: o.id, frame: o.frame, shape: o.data.shape }; measurePiece(p); return true;
  });
  if (!cuts.includes(piece)) piece = cuts.at(-1) || null; drawPiece(true);
}
// Descobre onde a superfície começa e qual é a espessura da peça dentro do contorno
function measurePiece(P) {
  const list = objs.filter(o => o.visible && !o.hole), poly = outline(P); P.targets = []; if (!list.length) return;
  const ball = bounds(list).getBoundingSphere(new THREE.Sphere()), o0 = new THREE.Vector3().setFromMatrixPosition(P.M), R = P.R = ball.center.distanceTo(o0) + ball.radius + 10;
  const back = new THREE.Vector3().setFromMatrixColumn(P.M, 2), front = back.clone().negate(), pts = [...poly], N = 26;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = P.c[0] + ((i + .5) / N - .5) * P.w, y = P.c[1] + ((j + .5) / N - .5) * P.h; if (inside(poly, x, y)) pts.push([x, y]); }
  const at = z => (q => new THREE.Vector3(q[0], q[1], z).applyMatrix4(P.M)), hits = new Set(); let top = -Infinity, low = Infinity;
  for (const q of pts) { ray.ray.set(at(R)(q), front); const h = cast(list); if (h) { hits.add(h.o); top = Math.max(top, R - h.distance); } }
  const l2 = [...hits]; for (const q of pts) { ray.ray.set(at(-R)(q), back); const h = cast(l2); if (h) low = Math.min(low, h.distance - R); }
  P.targets = l2; P.top = top; P.thick = Math.max(.1, top - low);
}
const pieceDeep = p => p.through || p.depth >= p.thick - 1e-3;
function drawPiece(rebuild) {
  const on = piecing() && !!piece; $('#cutbox').hidden = !on; $('#side').classList.toggle('cutting', on); drawSide();
  for (const c of preview.children) c.geometry.dispose(); preview.clear(); draw(); if (!on) return;
  const area = areaing(); glass.forEach(m => m.color.set(area ? '#1e6fe0' : '#e0301e')); glassEdge.forEach((m, i) => m.color.set((area ? ['#4b86c0', '#053a7a'] : ['#c0564b', '#7a0f05'])[i]));
  $('#cuttitle').textContent = area ? 'Tamanho da área' : 'Tamanho do corte'; $('#cutcopy').className = area ? 'primary' : ''; $('#cutkeep').className = area ? '' : 'primary'; $('#cutcopy').title = area ? 'Ctrl+C, Enter' : 'Ctrl+C'; $('#cutkeep').title = area ? '' : 'Enter';
  for (const p of cuts) if (p.targets.length) {
    const d = pieceDeep(p) ? p.thick : p.depth, g = new THREE.ExtrudeGeometry(new THREE.Shape(outline(p).map(q => new THREE.Vector2(...q))), { depth: d, bevelEnabled: false }), k = +(p === piece);
    for (const c of [new THREE.Mesh(g, glass[k]), new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), glassEdge[k])]) { c.matrixAutoUpdate = false; c.matrix.copy(p.M).multiply(move(0, 0, p.top - d)); c.renderOrder = 7 + k; c.frustumCulled = false; c.userData.p = p; preview.add(c); }
  }
  $('#cutlist').hidden = cuts.length < 2;
  $('#cutlist').replaceChildren(...cuts.map((p, i) => { const b = el('button', { textContent: `Área ${i + 1}`, onclick: () => { piece = p; drawPiece(true); } }); b.setAttribute('aria-pressed', p === piece); return b; }));
  $('#cutdel').hidden = cuts.length < 2; $('#cutdel').textContent = `Tirar a área ${cuts.indexOf(piece) + 1}`; $('#cutcancel').textContent = cuts.length > 1 ? 'Cancelar todas' : 'Cancelar';
  $('#cutcopy').textContent = cuts.length > 1 ? `Copiar os ${cuts.length} pedaços` : 'Copiar pedaço'; $('#cutkeep').textContent = cuts.length > 1 ? `Separar os ${cuts.length} pedaços` : 'Separar pedaço'; $('#cutdrop').textContent = cuts.length > 1 ? `Remover os ${cuts.length} pedaços` : 'Remover pedaço';
  const vals = { w: piece.w, h: piece.h, depth: Math.min(piece.depth, piece.thick) }, max = { w: Math.max(10, piece.w0 * 3), h: Math.max(10, piece.h0 * 3), depth: piece.thick };
  for (const k in cutFields) { const { num, bar } = cutFields[k]; bar.max = max[k]; if (rebuild || document.activeElement !== num) num.value = +vals[k].toFixed(2); bar.value = vals[k]; }
  cutFields.depth.num.disabled = cutFields.depth.bar.disabled = piece.through; $('#cutall').checked = piece.through;
  $('#cutnote').textContent = piece.targets.length ? `Espessura da peça neste ponto: ${piece.thick.toFixed(1)} mm` : 'A área está fora da peça. Aumente o tamanho ou desenhe de novo.';
  $('#cutcopy').disabled = $('#cutkeep').disabled = $('#cutdrop').disabled = !cuts.some(p => p.targets.length);
}
function cancelPiece(all) { cuts = all ? [] : cuts.filter(p => p !== piece); piece = cuts.at(-1) || null; drawPiece(true); }
const cutFields = {};
for (const [k, name] of [['w', 'Largura'], ['h', 'Altura'], ['depth', 'Profundidade']]) {
  const set = v => { if (!piece || !(v > 0)) return; if (k === 'depth') { piece.depth = Math.min(v, piece.thick); opt.pieceDepth = v; } else { piece[k] = Math.min(v, 1000); measurePiece(piece); } drawPiece(); };
  const num = el('input', { type: 'number', min: .1, step: .1, ariaLabel: `${name} em mm`, oninput: () => set(+num.value), onblur: () => piece && drawPiece(true) }), bar = el('input', { type: 'range', min: .1, step: .1, ariaLabel: name, oninput: () => set(+bar.value) });
  cutFields[k] = { num, bar }; $('#cutsize').append(el('div', { className: 'field' }, el('span', { textContent: name }), el('div', { className: 'row' }, bar, num, 'mm')));
}
$('#cutall').onchange = e => { if (piece) { opt[through()] = e.target.checked; cuts.forEach(p => { p.through = e.target.checked; }); drawPiece(); } };
$('#cutcancel').onclick = () => cancelPiece(true); $('#cutdel').onclick = () => cancelPiece(); $('#cutcopy').onclick = () => copyPiece(true); $('#cutkeep').onclick = () => doPiece(false); $('#cutdrop').onclick = () => doPiece(true);
// As áreas marcadas, no formato que o recorte entende, separadas por peça
const bladesOf = list => [...new Set(list.flatMap(p => p.targets))].map(o => ({ id: o.id, blades: list.filter(p => p.targets.includes(o)).map(p => {
    const low = pieceDeep(p) ? -p.R : p.top - p.depth; return { polys: [outline(p)], depth: p.R - low, B: o.frame.clone().invert().multiply(p.M).multiply(move(0, 0, (p.R + low) / 2)) };
  }) }));
// Copia o que está nas áreas marcadas, sem mexer na peça. Com paste, a cópia já entra na mesa; sem, fica para o Ctrl+V.
// Cada área copia tudo o que está dentro dela, mesmo o que outra área também pega, e já com os furos dos itens negativos.
const copyPiece = paste => run(async () => {
  const list = cuts.filter(p => p.targets.length), areas = [], ready = new Map(), count = new Map(), name = tr(' pedaço'); if (!list.length) return;
  for (const p of list) {
    const got = []; areas.push(got);
    for (const j of bladesOf([p])) {
      const o = live([j.id])[0]; if (!o) continue; if (!ready.has(o)) ready.set(o, o.hole ? o : await cutPiece(o));
      const s = ready.get(o), c = s && await carve(s, j.blades.map(b => ({ ...b, matrix: o.frame.clone().multiply(b.B).elements.slice() })));
      c?.inside.forEach(d => { const t = d.transformed(new THREE.Matrix4()); count.set(o, (count.get(o) || 0) + 1); got.push({ o, n: count.get(o), data: t.data, pos: t.center, frame: o.frame.clone() }); });
    }
  }
  const full = areas.filter(g => g.length); if (!full.length) throw new Notice('Não há nada para copiar nesta área.');
  spread(full); const out = full.flat().map(({ o, n, ...c }) => ({ ...c, name: o.name + name + (count.get(o) > 1 ? ' ' + n : ''), hex: palette[o.base], hole: false, born: o.born })), short = full.length < areas.length && 'Copiado, mas uma das áreas não tinha material e ficou de fora.';
  lab.hold(out); if (!paste) return toast(short || (out.length === 1 ? 'Pedaço copiado. Ctrl+V cola.' : `${out.length} pedaços copiados. Ctrl+V cola.`));
  lab.paste(); clip(); camera.updateMatrixWorld(); const q = bounds(selected()).getCenter(new THREE.Vector3()).project(camera); if (Math.max(Math.abs(q.x), Math.abs(q.y)) > .9) fit(); // a cópia não pode ficar fora da tela
  toast(short || 'Cópia pronta e selecionada, ao lado. A peça original não mudou.');
});
// Cópias de áreas que se cruzam cairiam uma dentro da outra: nesse caso vão em fila, apoiadas na mesa. As outras mantêm a posição entre si.
function spread(areas) {
  const box = areas.map(g => bounds(g)), hit = (a, b) => ['x', 'y', 'z'].every(k => Math.min(a.max[k], b.max[k]) - Math.max(a.min[k], b.min[k]) > .01); if (!box.some((a, i) => box.some((b, j) => j > i && hit(a, b)))) return;
  let x = 0, y = -Math.max(...box.map(b => b.max.y - b.min.y)) / 2, deep = 0;
  areas.forEach((g, i) => {
    const b = box[i], w = b.max.x - b.min.x, h = b.max.y - b.min.y; if (x && x + w > bed[0] - 10) { x = 0; y += deep + 5; deep = 0; }
    const d = [x - b.min.x, y - b.min.y, -b.min.z]; for (const c of g) { c.pos = c.pos.map((v, k) => v + d[k]); c.frame.premultiply(move(...d)); } x += w + 5; deep = Math.max(deep, h);
  });
}
// Lugar livre na mesa para uma cópia: ao lado de tudo, já apoiada. Sem espaço, fica à direita mesmo assim.
function beside(list) {
  const g = bounds(list), all = bounds(objs.filter(o => o.visible).length ? objs.filter(o => o.visible) : list), gap = 5, c = g.getCenter(new THREE.Vector3()), s = g.getSize(new THREE.Vector3()), z = -g.min.z;
  const spots = [[all.max.x + gap - g.min.x, 0], [all.min.x - gap - g.max.x, 0], [0, all.min.y - gap - g.max.y], [0, all.max.y + gap - g.min.y]];
  const [x, y] = spots.find(([x, y]) => Math.abs(c.x + x) + s.x / 2 <= bed[0] / 2 && Math.abs(c.y + y) + s.y / 2 <= bed[1] / 2) || spots[0]; return [x, y, z];
}
const doPiece = drop => run(async () => {
  const list = cuts.filter(p => p.targets.length); if (!list.length) return;
  const targets = [...new Set(list.flatMap(p => p.targets))], jobs = bladesOf(list);
  const kept = [cuts, piece]; let res = null; cuts = []; piece = null;
  try { res = await applyCarve(`${drop ? 'Remover' : 'Cortar'} ${list.length > 1 ? list.length + ' pedaços' : 'pedaço'} de ${who(targets)}`, jobs, drop); }
  finally { if (!res) { [cuts, piece] = kept; drawPiece(true); } }
  if (!res) throw new Notice('O corte não separou nada: a área cobre a peça inteira ou não encosta nela.');
  const extra = loosened(res.freed);
  if (drop && !res.freed) return toast('Removido. Você pode continuar cortando.');
  setTool('select');
  toast(drop ? `Removido, e ${extra} da peça. O que se soltou está selecionado: tecle Delete para excluir ou arraste para mover.` : `Separado e selecionado: arraste para mover ou tecle Delete para excluir.${res.freed ? ` Além disso, ${extra} da peça; veja na lista de peças.` : ''}`);
});
const loosened = n => (n === 1 ? 'uma parte se soltou' : `${n} partes se soltaram`);
// Recorta as peças e registra a etapa. Devolve null se nada mudou, ou quantas partes se soltaram.
async function applyCarve(label, jobs, drop) {
  const names = [tr(' pedaço'), tr(' parte solta')];
  let freed = 0;
  const ok = await step(label, async () => {
    const todo = []; freed = 0;
    for (const j of jobs) { const o = live([j.id])[0], c = o && await carve(o, j.blades.map(b => ({ ...b, matrix: o.frame.clone().multiply(b.B).elements.slice() }))); if (c && (drop || (c.main && c.inside.length))) todo.push([o, c]); }
    if (!todo.length) return false;
    const cutOut = [], loose = [], whole = [];
    for (const [o, c] of todo) {
      const make = (d, name) => { const t = d.transformed(new THREE.Matrix4()); return add(name, t.data, t.center, { base: o.base, frame: o.frame, born: o.born }).id; }, num = (l, i) => (l.length > 1 ? ' ' + (i + 1) : '');
      if (c.main) { const t = c.main.transformed(new THREE.Matrix4()); o.data = t.data; o.pos = t.center; o.word = null; whole.push(o.id); } else objs = objs.filter(x => x !== o);
      if (!drop) c.inside.forEach((d, i) => cutOut.push(make(d, o.name + names[0] + num(c.inside, i))));
      c.loose.forEach((d, i) => loose.push(make(d, o.name + names[1] + num(c.loose, i))));
    }
    freed = loose.length; sel = new Set(drop ? (loose.length ? loose : whole) : cutOut);
  });
  return ok ? { freed } : null;
}
// Trecho de linha com pontas redondas
const capsuleOf = r => ([a, b]) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]), out = []; for (const [c, s0] of [[b, -Math.PI / 2], [a, Math.PI / 2]]) for (let k = 0; k <= 16; k++) { const g = t + s0 + k * Math.PI / 16; out.push([c[0] + r * Math.cos(g), c[1] + r * Math.sin(g)]); } return out; };
// ───────── Desenhar ─────────
// O traço nasce num ponto da peça e tem a altura dela ali: do topo até a base do material naquele ponto.
let ink = null; // peça, topo, base e cor do ponto onde o traço começou
const inkColor = () => palette[opt.drawColor || !ink ? color : ink.color ?? ink.o.base];
function inkAt(q) {
  const cs = cutSpace(), box = view.getBoundingClientRect(); let at = q, h = null;
  // aceita começar encostado na peça, a até 14 pixels dela
  for (let d = 0; d <= 14 && !h; d += 3.5) for (let k = 0; k < (d ? 16 : 1) && !h; k++) { at = [q[0] + d * Math.cos(k * Math.PI / 8), q[1] + d * Math.sin(k * Math.PI / 8)]; h = cs.hit(...at) && pick(box.left + at[0], box.top + at[1]); }
  if (!h || h.o.hole) return null;
  const o = h.o, off = new THREE.Vector3(...o.pos), down = new THREE.Vector3(0, 0, -1), b = bounds([o]), bvh = o.data.shape.bvh, p = h.point.clone();
  const cast1 = (z, ok) => bvh.raycast(new THREE.Ray(new THREE.Vector3(p.x, p.y, z).sub(off), down), THREE.DoubleSide).filter(ok).sort((x, y) => x.distance - y.distance)[0];
  if (h.n.z < .5) { p.addScaledVector(new THREE.Vector3(h.n.x, h.n.y, 0).normalize(), -.02); const t = cast1(b.max.z + 1, x => x.face.normal.z > 1e-3); if (t) p.z = b.max.z + 1 - t.distance; } // clicou na lateral: usa o topo logo acima
  const exit = cast1(p.z + 1e-3, x => x.distance > 3e-3 && x.face.normal.z < -1e-3), snapZ = z => { for (const e of [b.min.z, b.max.z]) if (Math.abs(z - e) < 1e-3) return e; return z; };
  const top = snapZ(p.z), low = snapZ(exit ? p.z + 1e-3 - exit.distance : b.min.z), t = o.data.findTri(h.local, h.n.toArray()), c = t < 0 ? BASE : o.data.col[t];
  tipZ = new THREE.Vector3(p.x, p.y, top).sub(orbit.target).dot(cs.back);
  return top - low > .01 ? { o, top, low, color: c === BASE ? null : c, at } : null;
}
async function drawOn(raw) {
  const { o, top, low, color: c0 } = ink, box = view.getBoundingClientRect(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -top), rad = opt.drawWidth / 2;
  if (snipLen(raw) < 4) return toast('Arraste para desenhar a linha.');
  clip(); const pts = smooth(raw, false).map(q => { mouse.set(q[0] / box.width * 2 - 1, 1 - q[1] / box.height * 2); ray.setFromCamera(mouse, camera); const v = ray.ray.intersectPlane(plane, new THREE.Vector3()); return [v.x, v.y]; });
  const [x0, y0] = pts[0], path = thin(pts.map(p => [p[0] - x0, p[1] - y0]), Math.max(rad * .03, .01)), polys = path.slice(1).map((b, i) => capsuleOf(rad)([path[i], b]));
  const c = opt.drawColor ? color : c0, B = o.frame.clone().invert().multiply(move(x0, y0, (top + low) / 2)), depth = top - low;
  const ok = await op(`Desenhar ${+opt.drawWidth.toFixed(1)} mm em`, async ([x]) => {
    const d = await extend(x, { polys, depth, matrix: x.frame.clone().multiply(B).elements.slice() }, c === x.base ? null : c); if (!d) return false;
    const t = d.transformed(new THREE.Matrix4()); x.data = t.data; x.pos = t.center; x.word = null; sel = new Set([x.id]);
  }, [o], c ?? o.base);
  if (!ok) throw new Notice('O traço ficou todo dentro da peça. Puxe a linha para fora dela.');
  toast(`Desenhado com ${+depth.toFixed(2)} mm de altura, igual à peça.`);
}
// Tesoura: retira o material sob o traço, com a largura do diâmetro escolhido
async function sweep(raw) {
  const cs = cutSpace(), { M, back } = cs, r = opt.cutWidth / 2, front = back.clone().negate(), list = objs.filter(o => o.visible && !o.hole); if (!list.length) throw new Notice('Não há nada para cortar.');
  // pontos igualmente espaçados ao longo do traço
  const line = thin(smooth(raw, false), .4), step = Math.max(2, r * pxPerMm() * .3, snipLen(line) / 400), px = [line[0]];
  for (let i = 1; i < line.length; i++) { const n = Math.ceil(gap(line[i], line[i - 1]) / step); for (let k = 1; k <= n; k++) px.push([0, 1].map(j => line[i - 1][j] + (line[i][j] - line[i - 1][j]) * k / n)); }
  // o que se vê embaixo do traço: por peça e por ponto, a superfície (z), o topo e até onde vai a primeira camada
  const seen = new Map();
  px.forEach((q, i) => {
    const c = cs.hit(...q), rp = r * cs.scale(c ? c.z : tipZ);
    for (let k = 0; k < 17; k++) {
      const d = k ? rp * (k > 8 ? .97 : .5) : 0, g = k * Math.PI / 4, h = k ? cs.hit(q[0] + d * Math.cos(g), q[1] + d * Math.sin(g)) : c; if (!h) continue;
      const o = h.o, local = new THREE.Ray(h.point.clone().sub(new THREE.Vector3(...o.pos)).addScaledVector(back, 1e-3), front);
      const exit = o.data.shape.bvh.raycast(local, THREE.DoubleSide).filter(x => x.distance > 3e-3 && x.face.normal.dot(front) > 1e-3).sort((x, y) => x.distance - y.distance)[0];
      if (!seen.has(o)) seen.set(o, new Map()); const m = seen.get(o), e = m.get(i) || { z: null, top: -Infinity, low: Infinity };
      if (!k) e.z = h.z; e.top = Math.max(e.top, h.z); e.low = Math.min(e.low, h.z + 1e-3 - (exit ? exit.distance : 0)); m.set(i, e);
    }
  });
  if (!seen.size) throw new Notice('O traço não passou por cima de nenhuma peça.');
  const ball = bounds(list).getBoundingSphere(new THREE.Sphere()), R = ball.center.distanceTo(orbit.target) + ball.radius + 10;
  const capsule = capsuleOf(r);
  const targets = [...seen.keys()], jobs = targets.map(o => {
    const m = seen.get(o), runs = []; for (const i of m.keys()) { const l = runs.at(-1); if (l && i - l.at(-1) <= 2) l.push(i); else runs.push([i]); }
    return { id: o.id, blades: runs.map(ids => {
      const from = Math.max(0, ids[0] - 1), to = Math.min(px.length - 1, ids.at(-1) + 1), idx = Array.from({ length: to - from + 1 }, (_, k) => from + k), on = ids.map(i => m.get(i));
      const zs = fillGaps(idx.map(i => (m.get(i) ? m.get(i).z ?? m.get(i).top : null))), path = thin(idx.map((i, k) => cs.toMm(px[i], zs[k])), Math.max(r * .03, .01));
      const top = Math.max(...on.map(e => e.top)) + r * .5 + .3, low = opt.cutBehind ? -R : Math.min(...on.map(e => e.low)) - .05;
      return { polys: path.length > 1 ? path.slice(1).map((b, i) => capsule([path[i], b])) : [capsule([path[0], path[0]])], depth: top - low, B: o.frame.clone().invert().multiply(M).multiply(move(0, 0, (top + low) / 2)) };
    }) };
  });
  const res = await applyCarve(`Cortar ${who(targets)} (${+opt.cutWidth.toFixed(1)} mm)`, jobs, true);
  if (!res) throw new Notice('O corte não atingiu a peça. Tente um diâmetro maior.');
  if (!res.freed) return $('#toast').classList.remove('on');
  setTool('select'); toast(`Cortado, e ${loosened(res.freed)} da peça. O que se soltou está selecionado: tecle Delete para excluir ou arraste para mover.`);
}
// Remove pontos redundantes de uma linha (Douglas–Peucker)
function thin(p, tol) {
  if (p.length < 3) return p;
  const a = p[0], b = p.at(-1), l = gap(a, b); let far = 0, at = 0;
  for (let i = 1; i < p.length - 1; i++) { const d = l < 1e-9 ? gap(p[i], a) : Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / l; if (d > far) { far = d; at = i; } }
  return far <= tol ? [a, b] : [...thin(p.slice(0, at + 1), tol).slice(0, -1), ...thin(p.slice(at), tol)];
}

// ───────── Mouse ─────────
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
function pick(x, y) {
  const r = renderer.domElement.getBoundingClientRect(); mouse.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); ray.setFromCamera(mouse, camera);
  if (tool === 'select') { const h = cast(negatives().filter(o => !finalOn || sel.has(o.id))); if (h) return h; } // negativos aparecem por cima de tudo
  return cast(tool === 'text' ? objs.filter(o => !o.hole) : objs);
}
function cast(list) {
  let best = null; const iso = isolating(), pv = iso && partView();
  for (const o of list) {
    if (!o.visible || (iso && !sel.has(o.id))) continue;
    const src = pv && pv.id === o.id ? pv : o, s = src.data.shape;
    if (!s.bvh) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(src.data.pos.slice(0, src.data.nv * 3), 3)); g.setIndex(new THREE.BufferAttribute(src.data.tri.slice(0, src.data.nt * 3), 1)); s.bvh = new MeshBVH(g); }
    const local = ray.ray.clone(); local.origin.sub(new THREE.Vector3(...src.pos));
    const h = s.bvh.raycastFirst(local, THREE.DoubleSide);
    if (h && (!best || h.distance < best.distance)) best = { o, distance: h.distance, local: h.point.toArray().map((v, k) => v + src.pos[k] - o.pos[k]), point: h.point.clone().add(new THREE.Vector3(...src.pos)), n: h.face.normal.clone() };
  }
  return best;
}
let moving = null, press = null, busy = false;
const partAt = h => { const t = h.o.data.findTri(h.local, h.n.toArray()); return h.o.data.parts().of[Math.max(0, t)]; };
view.addEventListener('dblclick', e => {
  if (helping() || e.target !== renderer.domElement || tool !== 'select' || !idle() || gizmo.axis || e.shiftKey || e.ctrlKey) return;
  const h = pick(e.clientX, e.clientY); if (h && h.o.data.parts().n > 1) { markPart(h.o, partAt(h)); refresh(); }
});
const groundPoint = z => ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), -z), new THREE.Vector3());

view.addEventListener('pointerdown', e => {
  if (helping() || e.target !== renderer.domElement || e.button !== 0 || busy) return;
  document.activeElement?.blur();
  if (tool === 'select' && gizmo.object && gizmo.enabled) gizmo.pointerHover(gizmo._getPointer(e)); // o toque, ou um clique rápido, não passa por cima da seta antes: sem isto a peça e a seta andariam juntas
  if (tool === 'select' && gizmo.axis) { // o meio das setas cobre as peças pequenas: na mesa, ele arrasta rente a ela
    if (gizmo.axis !== 'XYZ' || opt.gizmo !== 'translate' || !rests(selected())) return; gizmo.enabled = false; pick(e.clientX, e.clientY); const z = pivot.position.z, from = groundPoint(z); if (!from) { gizmo.enabled = true; return; }
    press = { x: e.clientX, y: e.clientY, h: null, moved: false }; orbit.enabled = false; moving = { z, from, M: null }; return;
  }
  if (scissors()) { orbit.enabled = false; snip = [at2(e)]; press = { x: e.clientX, y: e.clientY }; return; }
  if (drawing()) { const q = at2(e); ink = inkAt(q); if (!ink) return toast('Comece a linha em cima de uma peça.', true); snip = [ink.at]; press = { x: e.clientX, y: e.clientY }; drawTip(); return; }
  const h = pick(e.clientX, e.clientY); press = { x: e.clientX, y: e.clientY, h, moved: false };
  if (!h) return;
  orbit.enabled = false;
  if (tool === 'select') {
    const more = e.shiftKey || e.ctrlKey, pv = partView();
    if (pv?.id === h.o.id) { const i = partAt(h); if (more || !part.set.has(i)) markPart(h.o, i, more); } // já está escolhendo partes desta peça
    else { part = null; if (more) sel.has(h.o.id) ? sel.delete(h.o.id) : sel.add(h.o.id); else if (!sel.has(h.o.id)) sel = new Set([h.o.id]); picked(); }
    refresh(); moving = { z: h.point.z, from: groundPoint(h.point.z), M: null };
  }
}, true);
addEventListener('pointermove', e => {
  if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 4) press.moved = true;
  if (snip) { const q = at2(e), a = snip[0]; if (piecing() && boxy()) snip = [a, [q[0], a[1]], q, [a[0], q[1]]]; else if (drawing() ? e.shiftKey || opt.drawLine === 'straight' : brushing() ? e.shiftKey : !piecing() && opt.line === 'straight') snip = [snip[0], q]; else if (gap(q, snip.at(-1)) > 4) snip.push(q); drawSnip(); return; }
  if (moving && press.moved) {
    pick(e.clientX, e.clientY); const p = groundPoint(moving.z); if (!p || !moving.from) return;
    let d = p.sub(moving.from); if (opt.snap) d.set(Math.round(d.x), Math.round(d.y), 0); const first = !moving.M; moving.M = move(d.x, d.y, 0); if (first) showPieces();
    for (const o of selected()) { const m = meshOf(o); m.matrix.makeTranslation(o.pos[0] + d.x, o.pos[1] + d.y, o.pos[2]); m.matrixWorldNeedsUpdate = true; } gizmo.detach(); draw(); return;
  }
});
function release() {
  const p = press; press = null; gizmo.enabled = !helping(); if (!p) return; if (!gizmo.dragging) orbit.enabled = true;
  if (snip) { const s = snip; snip = null; drawSnip(); doSnip(s); return; }
  if (moving) { const m = moving; moving = null; if (m.M) op('Mover', l => apply(l, m.M)); else sync(); return; }
  if (p.moved) return;
  if (tool === 'text') {
    if (p.h) { const n = p.h.n.clone(); if (n.dot(ray.ray.direction) > 0) n.negate(); addWord(p.h.point, n); }
    else { pick(p.x, p.y); const g = groundPoint(0); if (g) addWord(g, new THREE.Vector3(0, 0, 1)); }
    return;
  }
  if (!p.h) { part = null; if (tool === 'select' && sel.size) { sel.clear(); refresh(); } return; }
  const { o, local, n, point } = p.h;
  if (tool === 'fill') {
    const t = o.data.findTri(local, n.toArray()); if (t < 0) return;
    const q = toFrame(o, point, n), c = color, ang = opt.angle;
    op('Preencher', ([x]) => { const [lp, ln] = fromFrame(x, q), k = x.data.findTri(lp, ln), d = x.data.clone(); if (k < 0 || !d.fill(k, ang, c)) return false; x.data = d; }, [o], c);
  }
  if (tool === 'measure') {
    if (rulerPts.length === 2) rulerPts = []; rulerPts.push(point); ruler.visible = rulerPts.length === 2;
    if (ruler.visible) ruler.geometry.setFromPoints(rulerPts); drawOpts(); draw();
  }
}
addEventListener('pointerup', release); addEventListener('pointercancel', () => { snip = null; drawSnip(); release(); });
renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());
// Clique direito sem arrastar: alterna entre Selecionar e a última ferramenta. Arrastando, gira a vista.
let rightAt = null, lastTool = null;
view.addEventListener('pointerdown', e => { rightAt = !helping() && e.button === 2 && e.target === renderer.domElement && idle() ? { x: e.clientX, y: e.clientY } : null; }, true);
addEventListener('pointermove', e => { if (rightAt && Math.hypot(e.clientX - rightAt.x, e.clientY - rightAt.y) > 5) rightAt = null; }, true);
addEventListener('pointerup', e => { if (e.button !== 2 || !rightAt) return; rightAt = null; if (tool !== 'select') setTool('select'); else if (lastTool) setTool(lastTool); }, true);

// ───────── Ferramentas ─────────
const TOOLS = {
  select: ['Selecionar', 'V', 'M5 3l14 9-6 1.5L10 20z', 'Clique numa peça e arraste. Shift+clique seleciona várias. Duplo clique seleciona só uma parte.'],
  rect: ['Retângulo', 'R', 'M4 8V4h4M11 4h3M17 4h3v4M20 11v3M20 17v3h-4M13 20h-3M7 20H4v-3M4 14v-3', 'Desenhe em volta do que quer copiar. Depois ajuste no painel da direita e clique em Copiar pedaço.'],
  outline: ['Contorno livre', 'L', 'M9 5c2-1 4-1 5 0M17 5c2 1 3 3 3 4M20 13c0 2-1 3-2 4M15 19c-2 1-4 1-5 0M7 18c-2-1-3-3-3-4M4 10c0-2 1-3 2-4', 'Desenhe em volta do que quer copiar. Depois ajuste no painel da direita e clique em Copiar pedaço.'],
  fill: ['Balde', 'G', 'M11 3l8 8-7 7a2 2 0 01-3 0l-5-5a2 2 0 010-3zM4 12h14M21 15c1 2 1 4 0 4s-1-2 0-4z', 'Clique numa face para preenchê-la com a cor atual.'],
  cut: ['Cortar', 'C', 'M4 3l11 13M20 3L9 16M9 18.500a2.500 2.500 0 11-5 0 2.500 2.500 0 015 0zM20 18.500a2.500 2.500 0 11-5 0 2.500 2.500 0 015 0z', 'Escolha o diâmetro e passe por cima do que quer cortar. Shift faz linha reta; [ e ] mudam o diâmetro.'],
  draw: ['Desenhar', 'D', 'M3 21l4-1L20 7l-3-3L4 17zM14 7l3 3M12 21h9', 'Comece em cima da peça e arraste para fora. A linha sai com a mesma altura da peça nesse ponto. Shift faz linha reta.'],
  text: ['Palavras', 'T', 'M5 6V4h14v2M12 4v16M9 20h6', 'Escreva, escolha o tamanho e clique no lugar do modelo onde quer a palavra.'],
  measure: ['Régua', 'M', 'M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2', 'Clique em dois pontos para medir a distância.'],
};
const icon = d => { const s = el('span'); s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; return s.firstChild; };
let tool = 'select';
for (const [k, [name, key, d]] of Object.entries(TOOLS)) { const b = el('button', { title: `${name} (${key})`, onclick: () => { setTool(k); openSide(); } }, icon(d), name); b.dataset.tool = k; $('#tools').append(b); }
function setTool(t) {
  if (moving || snip || gizmo.dragging) return;
  tool = t; if (t !== 'select') lastTool = t; document.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === t));
  $('#hint').title = $('#hint').textContent = TOOLS[t][3]; $('#righthint').textContent = t !== 'select' ? 'Clique direito: Selecionar' : lastTool ? `Clique direito: voltar para ${TOOLS[lastTool][0]}` : ''; rulerPts = []; ruler.visible = false;
  orbit.enableRotate = t !== 'draw'; ink = null; // desenhar é sempre visto de cima
  if (t === 'draw' && camera.position.clone().sub(orbit.target).normalize().z < .99999) look('top');
  snip = null; drawSnip(); drawTip(); drawOpts(); sync(); drawPanel();
}
const aid = (name, e) => { e.dataset.help = name; return e; }; // nome usado pela ajuda
// Barra com o número ao lado: dá para arrastar, digitar ou clicar nas setinhas
const range = (label, key, min, max, step, unit) => {
  const bar = el('input', { type: 'range', min, max, step, value: opt[key], ariaLabel: label }), num = el('input', { type: 'number', min, max, step, value: opt[key], ariaLabel: label });
  const set = (v, from) => { if (!Number.isFinite(v) || v < min || v > max) return; opt[key] = v; if (from !== num) num.value = v; if (from !== bar) bar.value = v; placeCut(); draw(); };
  bar.oninput = () => set(+bar.value, bar); num.oninput = () => num.value !== '' && set(+num.value, num); num.onchange = () => { if (num.value !== '') set(Math.min(max, Math.max(min, +num.value)), num); num.value = opt[key]; };
  return aid(key, el('label', { className: 'bar' }, label, bar, num, unit));
};
const check = (label, key) => aid(key, el('label', {}, el('input', { type: 'checkbox', checked: opt[key], onchange: e => { opt[key] = e.target.checked; placeGizmo(); } }), label));
const seg = (items, key) => { const s = el('div', { className: 'seg' }); items.forEach(([v, n]) => { const b = el('button', { textContent: n, onclick: () => { opt[key] = v; drawOpts(); sync(); if (key === 'gizmo') openSide(); } }); b.setAttribute('aria-pressed', opt[key] === v); s.append(aid(key + ':' + v, b)); }); return s; };
const CUT_MODES = [['brush', 'Tesoura'], ['free', 'Dividir'], ['piece', 'Área'], ['plane', 'Plano']];
// ───────── Empilhar: encosta a segunda peça num lado da primeira ─────────
const V3 = (...a) => new THREE.Vector3(...a);
const SIDES = [['Topo', 'Z+', [0, 0, 1]], ['Embaixo', 'Z−', [0, 0, -1]], ['Frente', 'Y−', [0, -1, 0]], ['Atrás', 'Y+', [0, 1, 0]], ['Esquerda', 'X−', [-1, 0, 0]], ['Direita', 'X+', [1, 0, 0]]];
const triInfo = d => { // normal unitária e área de cada triângulo
  const out = new Float32Array(d.nt * 4), P = d.pos, T = d.tri;
  for (let t = 0; t < d.nt; t++) {
    const a = T[t * 3] * 3, b = T[t * 3 + 1] * 3, c = T[t * 3 + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; out.set([x / l, y / l, z / l, l / 2], t * 4);
  }
  return out;
};
// Onde a peça é tocada por algo que chega na direção n. null = ali só há uma quina ou uma ponta
function contact(d, n, N = triInfo(d)) {
  const P = d.pos, T = d.tri, at1 = v => n.x * P[v * 3] + n.y * P[v * 3 + 1] + n.z * P[v * 3 + 2]; let top = -Infinity, low = Infinity;
  for (let i = 0; i < d.nt * 3; i++) { const h = at1(T[i]); if (h > top) top = h; if (h < low) low = h; }
  const collect = (dot, tol) => {
    const tris = [], c = V3(); let area = 0;
    for (let t = 0; t < d.nt; t++) {
      if (N[t * 4] * n.x + N[t * 4 + 1] * n.y + N[t * 4 + 2] * n.z < dot) continue; const v = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]]; if (v.some(q => at1(q) < top - tol)) continue;
      const A = N[t * 4 + 3]; area += A; tris.push(t); for (const q of v) c.add(V3(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]).multiplyScalar(A / 3));
    }
    if (!(area > .2)) return null; c.multiplyScalar(1 / area); c.addScaledVector(n, top - c.dot(n)); return { point: c, tris, area };
  };
  const flat = collect(.999, .02); return flat ? { ...flat, flat: true } : collect(.95, Math.max(.05, (top - low) * .05));
}
const sideCache = new WeakMap();
function sidesOf(d) { // lados que servem de apoio: os 6 eixos que existirem e as faces inclinadas grandes
  if (sideCache.has(d)) return sideCache.get(d);
  const N = triInfo(d), b = d.bounds(), s = b.max.map((v, k) => v - b.min[k]), big = Math.max(3, Math.max(s[0] * s[1], s[1] * s[2], s[0] * s[2]) * .01), sums = new Map();
  let list = SIDES.map(([name, axis, n]) => ({ name, axis, n: V3(...n) })).filter(x => contact(d, x.n, N));
  for (let t = 0; t < d.nt; t++) { const k = [0, 1, 2].map(i => Math.round(N[t * 4 + i] * 50)).join(), g = sums.get(k); if (g) { g[0] += N[t * 4 + 3]; if (N[t * 4 + 3] > g[1]) { g[1] = N[t * 4 + 3]; g[2] = t; } } else sums.set(k, [N[t * 4 + 3], N[t * 4 + 3], t]); }
  const lean = [], faces = [...sums.values()].sort((x, y) => y[0] - x[0]).map(([A, , t]) => ({ A, n: V3(N[t * 4], N[t * 4 + 1], N[t * 4 + 2]).normalize() }));
  for (const { A, n } of faces.slice(0, 40)) {
    if (lean.length === 8 || A < big) break;
    if (faces.some(q => { const k = q.A > A * .2 && q.n.dot(n); return k > .96 && k < .9995; })) continue; // vizinha quase no mesmo ângulo: é pedaço de uma curva
    if (SIDES.some(q => V3(...q[2]).dot(n) > .99) || lean.some(q => q.n.dot(n) > .99)) continue; const c = contact(d, n, N); if (c?.flat && c.area >= big) lean.push({ n });
  }
  lean.sort((x, y) => Math.atan2(x.n.y, x.n.x) - Math.atan2(y.n.y, y.n.x)).forEach((x, i) => list.push({ ...x, name: `Face inclinada ${i + 1}`, axis: '' }));
  if (!list.length) list = SIDES.map(([name, axis, n]) => ({ name, axis, n: V3(...n) })); // peça só com pontas: vale o ponto mais distante
  sideCache.set(d, list); return list;
}
// Só a rotação de uma matriz, sem escala nem espelho
const turnOf = M => { const [x, y, z] = [V3(), V3(), V3()]; M.extractBasis(x, y, z); x.normalize(); y.normalize(); z.normalize(); if (x.clone().cross(y).dot(z) < 0) x.negate(); return new THREE.Matrix4().makeBasis(x, y, z); };
const spin = M => M.clone().transpose();
function placeOn(x, a, dir, turn) {
  const all = sidesOf(a.data), n = all.reduce((p, q) => (q.n.dot(dir) > p.n.dot(dir) ? q : p)).n.clone(), c = contact(a.data, n), far = V3(...a.pos), T = faceBasis(n);
  if (c) far.add(c.point); else { const b = bounds([a]); b.getCenter(far); far.addScaledVector(n, b.getSize(V3()).dot(V3(Math.abs(n.x), Math.abs(n.y), Math.abs(n.z))) / 2); }
  let B = x.word ? turnOf(x.frame) : x.lay ? turnOf(x.frame).multiply(x.lay) : new THREE.Matrix4(); const zOf = M => V3().setFromMatrixColumn(M, 2);
  if (turn && zOf(B).dot(n) < .999) { const R = T.clone().multiply(spin(B)); apply([x], about(middle([x]), R)); B = R.multiply(B); }
  if (!x.word) x.lay = spin(turnOf(x.frame)).multiply(B);
  const flat = x.word && zOf(B).dot(n) > .999, ax = [0, 1, 2].map(k => V3().setFromMatrixColumn(T, k)), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], P = x.data.pos;
  for (let v = 0; v < x.data.nv; v++) for (let k = 0; k < 3; k++) { const h = ax[k].x * P[v * 3] + ax[k].y * P[v * 3 + 1] + ax[k].z * P[v * 3 + 2]; if (h < lo[k]) lo[k] = h; if (h > hi[k]) hi[k] = h; }
  const at0 = V3(...x.pos), go = V3(); for (let k = 0; k < 2; k++) go.addScaledVector(ax[k], far.dot(ax[k]) - at0.dot(ax[k]) - (lo[k] + hi[k]) / 2);
  go.addScaledVector(n, far.dot(n) - (flat ? V3().setFromMatrixPosition(x.frame).dot(n) : at0.dot(n) + lo[2])); apply([x], move(go.x, go.y, go.z));
  const lift = () => { // nada fica abaixo da mesa; embaixo de uma peça apoiada, o conjunto todo sobe
    const z = bounds([x]).min.z; if (z > -1e-3) return; if (ax[1].z > .3) return apply([x], move(...ax[1].clone().multiplyScalar(-z / ax[1].z).toArray())); // num lado: a segunda desliza pela face até apoiar na mesa
    const set = new Set([a, x]), touch = (p, q) => bounds([p]).expandByScalar(.05).intersectsBox(bounds([q]));
    for (let grew = true; grew;) { grew = false; for (const o of objs) if (!set.has(o) && [...set].some(q => q !== x && touch(q, o))) { set.add(o); grew = true; } }
    apply([...set], move(0, 0, -z));
  };
  if (!flat) return lift();
  const w = { ...x.word, face: true }; if (!x.hole) { x.word = w; return lift(); } return setWord(x, w, true).then(lift); // palavra negativa já entra na peça
}
let pair = null; const sideMesh = new THREE.Mesh(new THREE.BufferGeometry(), partMesh.material.clone()); sideMesh.visible = false; sideMesh.frustumCulled = false; scene.add(sideMesh);
function showSide(n) {
  const a = n && pair && objs.find(o => o.id === pair[0]), c = a && contact(a.data, n); sideMesh.visible = !!c; if (c) {
    const out = new Float32Array(c.tris.length * 9); c.tris.forEach((t, i) => { for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) out[i * 9 + k * 3 + j] = a.data.pos[a.data.tri[t * 3 + k] * 3 + j]; });
    sideMesh.geometry.dispose(); sideMesh.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(out, 3)); sideMesh.position.set(...a.pos); sideMesh.updateMatrixWorld(); sideMesh.material.visible = true;
  }
  draw();
}
const stackKey = () => pair.join() + '|pilha';
function stackMenu(on) {
  const m = $('#stackmenu'), b = $('#stackbtn'); if (on && (sel.size !== 2 || partView())) return;
  m.hidden = !on; b.setAttribute('aria-expanded', !!on); if (!on) { showSide(null); return; }
  pair = [...sel]; const [low, up] = pair.map(id => objs.find(o => o.id === id)), last = steps[at].stacked === stackKey() ? steps[at].side : null;
  $('#stackwho').textContent = `Em que lado de ${low.name}?`; $('#stackup').textContent = `Vai ser movida: ${up.name}`;
  $('#stacksides').replaceChildren(...sidesOf(low.data).map(x => { const q = el('button', { onclick: () => stackOn(x.n), onpointerenter: () => showSide(x.n), onpointerleave: () => showSide(null), onfocus: () => showSide(x.n), onblur: () => showSide(null) }, el('span', { textContent: x.name }), el('small', { textContent: x.axis })); q.setAttribute('aria-pressed', !!last && last.dot(x.n) > .999); return q; }));
  const r = b.getBoundingClientRect(); m.style.top = r.bottom + 4 + 'px'; m.style.left = Math.max(4, Math.min(r.left, innerWidth - m.offsetWidth - 8)) + 'px';
}
function stackOn(n) {
  const [low, up] = pair, key = stackKey(), turn = $('#stackturn').checked;
  return run(async () => {
    if (steps[at].stacked === key && at === steps.length - 1) await show(at - 1); // trocar de lado substitui a escolha anterior
    sel = new Set(pair); const x = objs.find(o => o.id === up); if (!x || !objs.some(o => o.id === low)) return;
    const ok = await op('Empilhar', ([x]) => { const a = objs.find(o => o.id === low); return a ? placeOn(x, a, n, turn) : false; }, [x]);
    if (ok !== false) { steps[at].stacked = key; steps[at].side = n; }
    const y = objs.find(o => o.id === up); if (y?.hole && !y.word?.face) toast('O item negativo só encostou. Mova-o para dentro da peça para ele cavar.');
  }).then(() => stackMenu(true));
}
document.addEventListener('pointerdown', e => { if (!$('#stackmenu').hidden && !e.target.closest('#stackmenu,#stackbtn')) stackMenu(false); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#stackmenu').hidden) { stackMenu(false); $('#stackbtn').focus(); e.preventDefault(); e.stopPropagation(); } }, true);
$('#stackturn').onchange = () => { const s = steps[at]; if (pair && s.stacked === stackKey()) stackOn(s.side); };
function drawOpts() {
  const box = $('#opts'); box.replaceChildren(); $('#optname').textContent = `Opções: ${TOOLS[tool][0]}`;
  if (areaing()) box.append(el('span', { className: 'none', textContent: TOOLS[tool][3] }));
  else if (tool === 'select') box.append(seg([['translate', 'Mover'], ['rotate', 'Girar'], ['scale', 'Escalar']], 'gizmo'), check('Encaixe (1 mm / 15°)', 'snap'));
  else if (tool === 'fill') box.append(range('Para em quinas de', 'angle', 1, 180, 1, '°'), el('span', { className: 'none', textContent: '180° preenche a peça inteira' }));
  else if (wide()) {
    const key = widthKey(), name = drawing() ? 'Largura' : 'Diâmetro';
    const num = el('input', { type: 'number', min: .1, max: 200, step: .1, value: opt[key], ariaLabel: name + ' em mm' }), bar = el('input', { type: 'range', min: .2, max: 20, step: .1, value: opt[key], ariaLabel: name });
    const set = (v, from) => { if (!(v > 0)) return; opt[key] = Math.min(200, v); if (from !== num) num.value = opt[key]; if (from !== bar) bar.value = opt[key]; drawTip(); };
    num.oninput = () => set(+num.value, num); num.onblur = () => { num.value = opt[key]; }; bar.oninput = () => set(+bar.value, bar);
    if (drawing()) box.append(seg([['free', 'À mão livre'], ['straight', 'Linha reta']], 'drawLine'), aid('drawWidth', el('label', {}, name, bar, num, 'mm')), check('Usar a cor escolhida ao lado', 'drawColor'));
    else box.append(seg(CUT_MODES, 'cutMode'), aid('cutWidth', el('label', {}, 'Diâmetro', bar, num, 'mm')), check('Cortar também o que está atrás', 'cutBehind'));
  } else if (piecing()) box.append(seg(CUT_MODES, 'cutMode'), seg([['free', 'Contorno livre'], ['rect', 'Retângulo']], 'lasso'));
  else if (scissors()) box.append(seg(CUT_MODES, 'cutMode'), seg([['free', 'À mão livre'], ['straight', 'Linha reta']], 'line'));
  else if (tool === 'cut') box.append(seg(CUT_MODES, 'cutMode'), seg([[0, 'X'], [1, 'Y'], [2, 'Z']], 'axis'), range('Posição', 'cutAt', 1, 99, 1, '%'), el('button', { className: 'primary', textContent: 'Cortar', onclick: doCut }));
  else if (tool === 'measure') box.append(rulerPts.length === 2 ? el('b', { textContent: rulerPts[0].distanceTo(rulerPts[1]).toFixed(2) + ' mm' }) : rulerPts.length ? 'Agora clique no segundo ponto' : 'Clique no primeiro ponto');
  else if (tool === 'text') {
    const f = el('select', { onchange: e => { if (e.target.value === '+') { e.target.value = opt.font; $('#fontfile').click(); } else opt.font = e.target.value; } }, ...Object.keys(fonts).map(n => el('option', { value: n, textContent: n })), el('option', { value: '+', textContent: 'Abrir outra fonte…' })); f.value = opt.font; f.ariaLabel = 'Fonte';
    const num = (l, k, title, kind) => el('label', { title }, l, el('input', { type: 'number', min: WORD[kind][0], max: WORD[kind][1], step: .1, value: opt[k], onchange: e => { opt[k] = wordNum(kind, +e.target.value || opt[k]); e.target.value = opt[k]; } }));
    box.append(wordArea(el('textarea'), { value: opt.text, ariaLabel: 'Texto', oninput: e => { opt.text = e.target.value; wordFull(e); } }), el('div', { className: 'txt' }, f, el('div', { className: 'row' }, num('Tam.', 'tsize', 'Tamanho das letras em mm', 'size'), num('Prof.', 'theight', 'Profundidade em mm', 'depth'))), check('Negativo', 'tneg'));
  } else box.append(el('span', { className: 'none', textContent: TOOLS[tool][3] }));
}
$('#fontfile').onchange = e => run(async () => { const f = e.target.files[0]; if (!f) return; try { addFont(f.name, new Uint8Array(await f.arrayBuffer())); } catch { throw new Notice('Não consegui ler essa fonte. Use um arquivo TTF, OTF ou WOFF.'); } opt.font = f.name; drawOpts(); e.target.value = ''; });

// ───────── Formas ─────────
const standing = g => g.rotateX(Math.PI / 2);
const SHAPES = {
  Cubo: [() => new THREE.BoxGeometry(20, 20, 20), 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8'],
  Cilindro: [() => standing(new THREE.CylinderGeometry(10, 10, 20, 96)), 'M5 6c0-3 14-3 14 0v12c0 3-14 3-14 0zM5 6c0 3 14 3 14 0'],
  Esfera: [() => standing(new THREE.SphereGeometry(10, 72, 48)), 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12c0 4 18 4 18 0'],
  Cone: [() => standing(new THREE.ConeGeometry(10, 20, 96)), 'M12 3l7 15c0 3-14 3-14 0z'],
  Anel: [() => new THREE.TorusGeometry(15, 2, 32, 120), 'M12 5C1 5 1 19 12 19S23 5 12 5zM12 9c-6 0-6 6 0 6s6-6 0-6z'],
  Argola: [() => { const g = new THREE.TorusGeometry(3.5, 1.2, 24, 64), P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getZ(i) < -.9) P.setZ(i, -.9); return g; }, // deitada, com o lado de baixo plano para grudar na mesa
    'M12 3a4 4 0 100 8 4 4 0 000-8zM5 21c0-13 14-13 14 0z'],
};
for (const [name, [make, d]] of Object.entries(SHAPES)) if (name !== 'Argola' || !hidden('loop')) $('#shapes').append(aid(name === 'Argola' ? 'loop' : 'shape', el('button', { title: name === 'Argola' ? 'Argola para chaveiro ou enfeite' : name, onclick: () => { const g = make(), n = g.index ? g.toNonIndexed() : g; place(name, MeshData.fromSoup(n.attributes.position.array)); } }, icon(d), name)));
// Galeria de formas, como a do Word
const shapeOpt = { mode: 'full', size: 30, height: 3, edge: 2 };
{ const b = el('button', { id: 'morebtn', title: 'Todas as formas, como no Word', ariaExpanded: false, onclick: () => shapeMenu($('#gallery').hidden) }, icon('M4 4h7v7H4zM17 4l4 7h-8zM7.500 13.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM17 13l1.200 2.800 3 .300-2.300 2 .700 3-2.600-1.600-2.600 1.600.700-3-2.300-2 3-.300z'), 'Mais formas'); b.hidden = hidden('more'); $('#shapes').append(b); }
async function shapeIcons() { const mode = shapeOpt.mode; for (const b of document.querySelectorAll('#gallerylist button')) { const d = await shapeIcon(shapeOutline(b.def), mode); if (mode !== shapeOpt.mode) return; b.querySelector('path').setAttribute('d', d); } }
function shapeForm() {
  const num = (label, key, max) => { const i = el('input', { type: 'number', min: 0, max, step: .1, value: shapeOpt[key], onchange: () => { shapeOpt[key] = Math.min(max, Math.max(.2, +i.value || shapeOpt[key])); i.value = shapeOpt[key]; } }); return el('label', {}, label, i, 'mm'); };
  const modes = el('div', { className: 'seg' }, ...[['full', 'Forma inteira'], ['line', 'Só o contorno']].map(([m, name]) => { const b = el('button', { textContent: name, onclick: () => { shapeOpt.mode = m; shapeForm(); shapeIcons(); } }); b.setAttribute('aria-pressed', shapeOpt.mode === m); return b; }));
  $('#galleryform').replaceChildren(modes, el('div', { className: 'nums' }, num('Tamanho', 'size', 1000), num('Altura', 'height', 500), num('Traço', 'edge', 100)));
}
function shapeMenu(on) {
  const m = $('#gallery'), b = $('#morebtn'); m.hidden = !on; b.setAttribute('aria-expanded', on); if (!on) return;
  if (!$('#gallerylist').childElementCount) {
    for (const [group, list] of GALLERY) $('#gallerylist').append(el('h3', { textContent: group }), el('div', { className: 'grid' }, ...Object.entries(list).map(([name, def]) => { const x = el('button', { title: name, ariaLabel: name, onclick: () => addShape(name, def) }, icon('')); x.def = def; return x; })));
    shapeForm(); shapeIcons();
  }
  const r = b.getBoundingClientRect(); m.style.top = r.bottom + 4 + 'px'; m.style.left = Math.max(8, Math.min(r.right - m.offsetWidth, innerWidth - m.offsetWidth - 8)) + 'px'; m.style.maxHeight = innerHeight - r.bottom - 16 + 'px';
}
const addShape = (name, def) => run(async () => {
  const { data, loose } = await shapeMesh(shapeOutline(def), def.mm ? 'full' : shapeOpt.mode, def.mm?.[0] ?? shapeOpt.size, def.mm?.[1] ?? shapeOpt.height, shapeOpt.edge); shapeMenu(false); place(name, data);
  if (loose > 1) toast(`Esta forma tem ${loose} partes que não se encostam.`);
});
document.addEventListener('pointerdown', e => { if (!$('#gallery').hidden && !e.target.closest('#gallery,#morebtn')) shapeMenu(false); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#gallery').hidden) { shapeMenu(false); $('#morebtn').focus(); e.preventDefault(); e.stopPropagation(); } }, true);
function place(name, data) {
  name = tr(name);
  const r = data.transformed(new THREE.Matrix4()), others = [...objs], c0 = color, o = { data: r.data, pos: r.center, frame: new THREE.Matrix4() };
  const b = bounds([o]), c = b.getCenter(new THREE.Vector3()); // ao lado do que já existe, para não nascer dentro de outra peça
  const x = others.length ? bounds(others).max.x + 5 + (b.max.x - b.min.x) / 2 : 0;
  apply([o], move(x - c.x, -c.y, -b.min.z)); step(`Adicionar ${name}`, () => { sel = new Set([add(name, o.data, [...o.pos], { base: c0 }).id]); }, c0); setTool('select'); fit();
}

// ───────── Operações ─────────
const said = e => (e instanceof Notice ? e.message : 'Algo deu errado e a ação não foi concluída. Tente de novo.');
async function run(fn) {
  if (busy) return; busy = true; document.body.style.cursor = 'progress'; const lock = v => document.querySelectorAll('header,nav,aside').forEach(e => { e.inert = v; }); lock(true); await new Promise(r => setTimeout(r, 20));
  try { await fn(); } catch (e) { console.error(e); toast(said(e), true); } finally { busy = false; lock(false); document.body.style.cursor = ''; }
}
const doCut = () => run(async () => {
  const list = cutTargets(); if (!list.length) throw new Notice('Não há nada para cortar.');
  const ids = list.map(o => o.id), axis = opt.axis, pct = opt.cutAt / 100;
  const ok = await step(`Cortar ${who(list)} (plano ${'XYZ'[axis]})`, async () => {
    const l = live(ids); if (!l.length) return false;
    const b = bounds(l), a = 'xyz'[axis], off = b.min[a] + (b.max[a] - b.min[a]) * pct, todo = [], up = [];
    for (const o of l) { const ab = await cut(o, axis, off); if (ab[0] && ab[1]) todo.push([o, ab]); }
    if (!todo.length) return false;
    for (const [o, ab] of todo) up.push(split(o, ab).two[0].id); sel = new Set(up);
  });
  if (!ok) throw new Notice('O corte não passa por nenhuma peça.');
  setTool('select'); toast('Cortado em duas partes. A parte A está selecionada: arraste para separar.');
});
const ACT = {
  new() { if (objs.length && saved !== true && !confirm(tr('Descartar o projeto atual?'))) return; objs = []; sel.clear(); const k = lastColors(); palette = [...k.on, ...k.off]; allPalette = [...palette]; pruning = false; color = nowIn(k); setGone(k.off.map((_, i) => k.on.length + i)); steps = []; at = -1; parked = false; commit('Início', () => {}); saved = true; file = null; lossOk = ''; named(); },
  async open() {
    if (busy) return; if (!window.showOpenFilePicker) return $('#file').click();
    let hs; try { hs = await showOpenFilePicker({ multiple: true, types: [{ description: 'BrushForge-3D, 3MF, STL, OBJ', accept: { 'application/x-brushforge': ['.brushforge'], 'model/3mf': ['.3mf'], 'model/stl': ['.stl'], 'model/obj': ['.obj'] } }] }); } catch (e) { if (e.name !== 'AbortError') $('#file').click(); return; }
    openFiles(await Promise.all(hs.map(h => h.getFile())), hs);
  },
  side() { const shut = $('#side').hidden || $('#side').classList.contains('mini'); sideOff = !shut; if (shut) setSide(false, false); else drawSide(); }, // o × da aba também passa por aqui
  hist() { const h = $('#hist'), open = h.hidden || h.classList.contains('mini'); h.hidden = !open; if (open) setHist(false, false); $('#histbtn').setAttribute('aria-expanded', open); }, // recolhido também abre por aqui
  save() { saveMenu(false); saveNow(); }, saveas() { saveMenu($('#savemenu').hidden); }, saveproject() { saveMenu(false); saveAs('brushforge'); }, save3mf() { saveMenu(false); save3mf(false); }, savestl() { saveMenu(false); saveAs('stl'); },
  dup() { const copy = tr(' cópia'); op('Duplicar', l => { sel = new Set(l.map(o => add(o.name + copy, o.data, [o.pos[0] + 10, o.pos[1] + 10, o.pos[2]], { base: o.base, hole: o.hole, frame: move(10, 10, 0).multiply(o.frame), born: o.born, word: o.word }).id)); }); },
  del() { const rest = selected().filter(o => o.part).map(o => o.id); op('Excluir', l => { objs = objs.filter(o => !l.includes(o)); sel = new Set(rest); }); },
  bed() { if (selected().every(o => Math.abs(bounds([o]).min.z) < 1e-3)) return toast('Já está encostado na mesa.'); op('Pôr na mesa', toBed); },
  center() {
    const off = l => { const c = middle(l); return Math.hypot(c.x, c.y) < 1e-3; }; if (!sel.size) return; if (off(selected())) return toast('Já está no centro da mesa.');
    op('Centralizar', l => { if (off(l)) return false; const c = middle(l); apply(l, move(-c.x, -c.y, 0)); });
  },
  stack() { stackMenu($('#stackmenu').hidden); },
  mirror() { op('Espelhar', l => apply(l, about(middle(l), new THREE.Matrix4().makeScale(-1, 1, 1)))); },
  // Pinta por inteiro as peças ou partes selecionadas, inclusive o que já tinha outra cor
  base() {
    const c = color, v = partView();
    if (!v) return op('Mudar a cor de', l => { let any = false; for (const o of l) { const inked = o.data.col.subarray(0, o.data.nt).some(k => k !== BASE); if (o.base === c && !inked) continue; o.base = c; if (inked) { o.data = o.data.clone(); o.data.col.fill(BASE); } any = true; } return any; }, selected(), c);
    // a parte continua na peça, só muda de cor
    const id = v.id, marks = anchors(objs.find(o => o.id === id), v.part); let hit = null;
    const ok = step(`Mudar a cor de ${v.name}`, () => {
      const o = live([id])[0]; hit = o && findParts(o, marks); if (!hit?.size) return false;
      const d = o.data.clone(), of = o.data.parts().of; let any = false;
      for (let t = 0; t < d.nt; t++) if (hit.has(of[t]) && (d.col[t] === BASE ? o.base : d.col[t]) !== c) { d.col[t] = c; any = true; }
      if (any) o.data = d; return any;
    }, c);
    if (ok) { part = { id, data: objs.find(o => o.id === id).data, set: hit }; refresh(); }
  },
  neg() {
    const l0 = selected(); if (!l0.length) return; const v = !l0.every(o => o.hole);
    return run(() => op(v ? 'Transformar em negativo:' : 'Transformar em normal:', async l => { for (const o of l) { if (o.hole === v) continue; if (o.word?.face) await setWord(o, o.word, v); else o.hole = v; } }));
  },
  combine: () => run(async () => {
    const s = selected(), solids = s.filter(o => !o.hole), holes = s.filter(o => o.hole);
    if (s.length < 2 || !solids.length) throw new Notice('Selecione pelo menos duas peças com Shift+clique, sendo uma delas sólida.');
    await op('Combinar', async l => {
      const so = l.filter(o => !o.hole), ho = l.filter(o => o.hole); if (!so.length || l.length < 2) return false;
      const r = (await combine(so, ho)).transformed(new THREE.Matrix4()), { id, name, base, frame } = so[0];
      objs = objs.filter(o => !l.includes(o)); add(name, r.data, r.center, { id, base, frame, born: frame.clone().invert() }); sel = new Set([id]);
    }, s);
  }),
};
// ───────── Salvar ─────────
// file: arquivo em que o projeto está ligado (o que foi aberto ou o último "salvar como"); ok = já confirmado que pode ser substituído
let file = null;
// Nome no topo: o que foi aberto nesta mesa. fn = etapa que abriu; se ela for desfeita ou apagada, o nome sai
let openedFiles = [];
const openNames = () => openedFiles.filter(o => { const i = o.fn ? steps.findIndex(s => s.fn === o.fn) : 0; return i >= 0 && i <= at; }).map(o => o.name);
const named = (...names) => { openedFiles = names.map(name => ({ name })); drawName(); };
function drawName() {
  const l = objs.length ? openNames() : [], box = $('#fname'), dot = l[0]?.lastIndexOf('.') ?? -1, cut = dot > 0 ? dot : l[0]?.length; box.hidden = !l.length; box.title = l.join('\n'); if (!l.length) return;
  box.firstChild.textContent = l[0].slice(0, cut); box.lastChild.textContent = l[0].slice(cut) + (l.length > 1 ? ` +${l.length - 1}` : ''); // se faltar espaço, corta o meio e mantém o final
}
const kindOfFile = n => (/\.(3mf|stl|brushforge)$/i.exec(n)?.[1] || '').toLowerCase();
const FILE_TYPES = { '3mf': [{ description: '3MF', accept: { 'model/3mf': ['.3mf'] } }], stl: [{ description: 'STL', accept: { 'model/stl': ['.stl'] } }], brushforge: [{ description: 'BrushForge-3D', accept: { 'application/x-brushforge': ['.brushforge'] } }] };
const linkFile = h => { file = h && kindOfFile(h.name) ? { handle: h, name: h.name, kind: kindOfFile(h.name), ok: false } : null; };
const toSave = kind => { if (kind === 'brushforge') { if (!objs.length) toast('Não há nada para salvar.', true); return objs; } const l = objs.filter(o => o.visible && !o.hole); if (!l.length) toast('Não há peças visíveis para salvar.', true); return l; };
// O que só o arquivo de projeto guarda: 3MF e STL são para imprimir
const lost = () => [['Peças ocultas: ', objs.filter(o => !o.visible).length], ['Negativos: ', negatives().length], ['Palavras editáveis: ', objs.filter(o => o.word).length]].filter(x => x[1]).map(([t, n]) => tr(t + n));
const savedAs = kind => { saved = kind !== 'stl' || (lost().length ? 'part' : 'stl'); remember(); }; // no 3MF a pessoa já viu o que se perde e escolheu
const notes = (kind, l) => { if (kind === 'brushforge') return ''; const n = kind === '3mf' ? usedColors(l).length : 0; return (kind === 'stl' ? leftOut() + (lost().length ? tr(' Para editar no futuro, salve em .brushforge.') : '') : loose()) + (n > 32 ? tr(' O Bambu Studio aceita até 32 cores: as outras podem não aparecer.') : n > 16 ? tr(' São mais de 16 cores: versões antigas do Bambu Studio podem não reconhecer todas.') : ''); };
const loose = () => (negatives().some(h => !objs.some(o => o.visible && !o.hole && bounds([h]).intersectsBox(bounds([o])))) ? tr(' Atenção: há um item negativo que não encosta em nenhuma peça.') : ''), leftOut = () => loose() + (objs.some(o => !o.visible) ? tr(' Atenção: peças ocultas ficaram de fora.') : '');
// Os negativos são aplicados aqui, numa cópia: o projeto na tela continua editável
async function bytesOf(kind, l) {
  if (kind === 'brushforge') { // só grava o que comprovadamente abre de novo
    const bytes = pack(record()); let ok = false; try { ok = !unpack(bytes).mended; } catch (e) { console.error(e); }
    if (!ok) throw new Notice('Não salvei o projeto: ele não passou na conferência. Tente de novo ou salve em 3MF.'); return bytes;
  }
  const out = []; for (const o of l) { const c = await cutPiece(o); if (c) out.push(c); }
  if (!out.length) throw new Notice('Os itens negativos apagaram tudo. Não há nada para salvar.');
  return kind === 'stl' ? writeSTL(out) : write3MF(out, palette, bed);
}
const writeTo = (target, l) => run(async () => {
  const bytes = await bytesOf(target.kind, l), out = await target.handle.createWritable();
  try { await out.write(bytes); await out.close(); } catch (e) { out.abort?.().catch(() => {}); throw new Notice('Não consegui salvar. Veja se o arquivo está aberto em outro programa e tente de novo.', { cause: e }); }
  target.ok = true; file = target; named(target.name); savedAs(target.kind); // o STL perde as cores: não pergunta ao fechar, mas pergunta antes de descartar
  toast(tr(`Salvo em “${target.name}”.`) + notes(target.kind, l));
});
async function saveAs(kind) {
  if (busy) return; const l = toSave(kind); if (!l.length) return;
  const name = `${((file?.name || openNames()[0])?.replace(/\.\w+$/, '') || l[0].name).replace(/[\\/:*?"<>|]/g, '').trim() || 'peca'}.${kind}`;
  if (window.showSaveFilePicker) {
    let h; try { h = await showSaveFilePicker({ suggestedName: name, types: FILE_TYPES[kind] }); } catch (e) { if (e.name === 'AbortError') return; }
    if (h) return writeTo({ handle: h, name: h.name, kind, ok: true }, l);
  }
  // navegador sem acesso a arquivos: baixa uma cópia
  return run(async () => {
    const a = el('a', { href: URL.createObjectURL(new Blob([await bytesOf(kind, l)])), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
    named(name); savedAs(kind);
    toast(tr(kind === 'brushforge' ? 'Projeto salvo.' : kind === 'stl' ? 'STL salvo (só a forma, sem cores).' : `3MF salvo com ${usedColors(l).length} cor(es).`) + notes(kind, l));
  });
}
// ── Regras do Salvar ──
// Sempre 3MF, que é o que vai para a impressora. Se ele não guarda alguma coisa deste projeto, pergunta antes, mostrando o quê.
// A pergunta só volta se a lista mudar. Projeto que já é .brushforge continua nele. STL aberto vira 3MF, para não perder as cores.
let lossOk = '';
const losses = () => [[negatives().length, n => `Negativos: ${n}. O corte fica pronto na peça e não dá mais para mudar.`], [objs.filter(o => !o.visible).length, n => `Peças ocultas: ${n}. Ficam fora do arquivo.`], [objs.filter(o => o.word).length, n => `Palavras: ${n}. Viram forma e não dá mais para trocar o texto.`]].filter(x => x[0]).map(([n, f]) => f(n));
function askLoss(l) {
  const box = $('#loss'); box.querySelector('ul').replaceChildren(...l.map(t => el('li', { textContent: t })));
  return new Promise(ok => { for (const [q, v] of [['#loss3mf', '3mf'], ['#lossown', 'brushforge'], ['#lossno', '']]) $(q).onclick = () => { ok(v); box.close(); }; box.onclose = () => ok(''); box.showModal(); $('#loss3mf').focus(); });
}
async function save3mf(over) {
  if (busy || $('#loss').open) return; const l = losses(), sig = l.join('|');
  if (l.length && sig !== lossOk) { if (!objs.some(o => o.visible && !o.hole)) return toSave('3mf'); const r = await askLoss(l); if (!r) return; if (r === 'brushforge') return saveAs('brushforge'); lossOk = sig; }
  return over ? saveOver() : saveAs('3mf');
}
async function saveOver() {
  if (busy || !file) return; const f = file, l = toSave(f.kind); if (!l.length) return; const extra = f.kind === 'brushforge' ? '' : loose();
  if ((!f.ok || extra) && !confirm(tr(`Salvar por cima de “${f.name}”? A versão antiga será substituída.`) + (f.ok || f.kind === 'brushforge' ? '' : tr(' Configurações de impressão feitas no Bambu Studio não são mantidas.')) + extra)) return;
  if (await f.handle.requestPermission?.({ mode: 'readwrite' }).catch(() => 'denied') === 'denied') return toast('Sem permissão para alterar esse arquivo. Use “Salvar como”.', true);
  return writeTo(f, l);
}
const saveNow = () => (file?.kind === 'brushforge' ? saveOver() : !file && kindOfFile(openNames()[0]) === 'brushforge' ? saveAs('brushforge') : save3mf(file?.kind === '3mf')); // aberto pelo Windows ou baixado, o app não alcança o arquivo original: salva outro, no mesmo formato
function saveMenu(on) {
  const m = $('#savemenu'), b = $('#saveasbtn'); m.hidden = !on; b.setAttribute('aria-expanded', on); if (!on) return;
  const r = b.getBoundingClientRect(); m.style.left = r.left + 'px'; m.style.top = r.bottom + 4 + 'px'; m.querySelector('button:not([hidden])').focus();
}
document.addEventListener('pointerdown', e => { if (!$('#savemenu').hidden && !e.target.closest('#savemenu,#saveasbtn')) saveMenu(false); }, true);
document.addEventListener('keydown', e => {
  const m = $('#savemenu'); if (m.hidden) return; const l = [...m.querySelectorAll('button:not([hidden])')], i = l.indexOf(document.activeElement);
  if (e.key === 'Escape') { saveMenu(false); $('#saveasbtn').focus(); } else if (e.key === 'ArrowDown') l[(i + 1) % l.length].focus(); else if (e.key === 'ArrowUp') l[(i - 1 + l.length) % l.length].focus(); else return;
  e.preventDefault(); e.stopPropagation();
}, true);
function colorIndex(hex) {
  hex = hex.toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(hex)) hex = '#8a9199'; const v = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), a = v(hex); let best = 0, bd = Infinity;
  palette.forEach((p, i) => { const b = v(p), d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (d < bd) { bd = d; best = i; } });
  if (bd >= 12 && shownColors().length < 32 && palette.length < 250) return allPalette.push(hex), palette.push(hex) - 1;
  gone.delete(best); return best;
}
const MENDED = 'Projeto recuperado: a cor que faltava virou cinza. Confira e salve de novo.';
// Pergunta com dois botões. Fechar com Esc vale como "não".
function choose(box, yes, no) {
  return new Promise(ok => { const end = r => { document.body.style.cursor = 'progress'; ok(r); }; $(yes).onclick = () => { end(true); $(box).close(); }; $(no).onclick = () => { end(false); $(box).close(); }; $(box).onclose = () => ok(false); document.body.style.cursor = ''; $(box).showModal(); $($(yes).hidden ? no : yes).focus(); });
}
const fileRow = (name, text) => el('li', {}, el('b', { translate: false, textContent: name }), el('small', { textContent: text }));
function askMix(good, bad) {
  for (const [q, l] of [['#mixgood', good.map(n => el('li', {}, el('b', { translate: false, textContent: n })))], ['#mixbad', bad.map(([n, why]) => fileRow(n, why))]]) { $(q).hidden = !l.length; $(q + ' ul').replaceChildren(...l); }
  $('#mixtitle').textContent = good.length ? 'Alguns arquivos não podem ser abertos' : 'Nenhum destes arquivos pode ser aberto'; $('#mixgo').hidden = !good.length; $('#mixno b').textContent = good.length ? 'Não abrir nenhum' : 'Entendi'; return choose('#mix', '#mixgo', '#mixno');
}
// STL e OBJ não dizem a unidade: um modelo inteiro com menos de 2 mm deve estar em metros. O 3MF diz, e já vem convertido.
const TINY = 2, sizeOf = l => bounds(l.map(p => ({ data: p.data, pos: p.center }))).getSize(new THREE.Vector3()).toArray();
function askMeters(list, sure) {
  const show = l => l.map(v => +v.toPrecision(3)).join(' × ');
  $('#meterstitle').textContent = sure ? 'Modelo em metros' : 'Modelo em metros?'; $('#meterstext').textContent = sure ? 'A impressão 3D usa milímetros. O arquivo está em metros e foi convertido:' : 'A impressão 3D usa milímetros. Estas medidas são pequenas demais para imprimir e parecem estar em metros:';
  $('#meters ul').replaceChildren(...list.map(g => { const s = sizeOf(g.r).map(v => (sure ? v / 1000 : v)); return el('li', { translate: false }, el('b', { textContent: g.f.name }), el('small', { dir: 'ltr', textContent: `${show(s)} m → ${show(s.map(v => v * 1000))} mm` })); }));
  $('#metersgo').hidden = sure; $('#metersno b').textContent = sure ? 'Entendi' : 'Manter o tamanho atual'; return choose('#meters', '#metersgo', '#metersno');
}
const openFiles = (files, handles = []) => run(async () => {
  $('#again').close(); const one = files.length === 1, isProject = f => /\.brushforge$/i.test(f.name);
  if (one && isProject(files[0])) {
    const f = files[0], k = unpack(await f.arrayBuffer()); if (objs.length && saved !== true && !confirm(tr('Descartar o projeto atual?'))) return;
    const fixed = bringBack({ ...k, saved: !k.mended }, `Abrir ${f.name}`); file = null; if (handles[0]) linkFile(handles[0]); named(f.name); return toast(fixed ? MENDED : `Aberto: ${objs.length} peça(s).`);
  }
  const empty = !objs.length, count = palette.length, off = new Set(gone), got = [], bad = []; let converted = false;
  const undo = (n, g) => { palette.length = n; allPalette.length = n; gone = new Set(g); }; // as cores de um arquivo que não entrou saem da paleta
  for (const [i, f] of files.entries()) {
    const n = palette.length, g0 = [...gone];
    try { if (isProject(f)) throw new Notice('Abra o arquivo de projeto sozinho, sem outros arquivos junto.'); const buf = await f.arrayBuffer(), r = readFile(f.name, buf, colorIndex), tiny = !/\.3mf$/i.test(f.name) && Math.max(...sizeOf(r)) < TINY; got.push({ f, h: handles[i], r, buf: tiny && buf }); }
    catch (e) { console.warn(f.name, e); undo(n, g0); if (one) throw e; bad.push([f.name, e.why || said(e)]); }
  }
  if (bad.length && !await askMix(got.map(g => g.f.name), bad)) { undo(count, off); return toast('Nenhum arquivo foi aberto.'); }
  const tiny = got.filter(g => g.buf); if (tiny.length && await askMeters(tiny, false)) { converted = true; for (const g of tiny) g.r = readFile(g.f.name, g.buf, colorIndex, 1000); }
  const list = got.flatMap(g => g.r.map(p => ({ name: p.name, data: p.data, pos: p.center, base: Math.min(p.color ?? shownColors()[2] ?? shownColors().at(-1), palette.length - 1), hole: !!p.hole, frame: new THREE.Matrix4() }))), simplified = got.some(g => g.r.simplified);
  const b = bounds(list), c = b.getCenter(new THREE.Vector3()); apply(list, move(-c.x, -c.y, -b.min.z)); const fn = () => { sel = new Set(list.map(o => add(o.name, o.data, [...o.pos], { base: o.base, hole: o.hole }).id)); }; if (empty) openedFiles = []; openedFiles.push(...got.map(g => ({ name: g.f.name, fn }))); step(`Abrir ${got.length === 1 ? got[0].f.name : got.length + ' arquivos'}`, fn); setTool('select'); if (empty) { fit(); saved = !converted; linkFile(got.length === 1 ? got[0].h : null); }
  const open = list.filter(o => o.data.openEdges()).length;
  toast(open ? 'Aberto. A malha tem falhas: dá para colorir, mas Combinar e Cortar podem não funcionar.' : simplified ? 'Aberto. As bordas da pintura feita no Bambu Studio foram simplificadas.' : `Aberto: ${list.length} peça(s).`);
  const metric = got.filter(g => g.r.meters); if (metric.length) await askMeters(metric, true);
});
$('#file').onchange = e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) openFiles(f); };
addEventListener('dragover', e => { e.preventDefault(); view.classList.add('drop'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) view.classList.remove('drop'); });
addEventListener('drop', e => { e.preventDefault(); view.classList.remove('drop'); const files = [...e.dataTransfer.files]; if (!files.length) return; const hs = [...e.dataTransfer.items].filter(i => i.kind === 'file').map(i => i.getAsFileSystemHandle?.().catch(() => null)); Promise.all(hs).then(l => openFiles(files, l)); });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || busy) return;
  if (b.dataset.act) ACT[b.dataset.act](); if (b.dataset.view) { if (drawing() && b.dataset.view !== 'top') setTool('select'); look(b.dataset.view); }
  if (b.dataset.rot && sel.size) { const ax = [0, 0, 0], g = +$('#deg').value || 0; ax[b.dataset.rot] = 1; if (g) op(`Girar ${g}° em ${'XYZ'[b.dataset.rot]}:`, l => keepDown(l, () => apply(l, about(middle(l), new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...ax), g * Math.PI / 180))))); }
});
addEventListener('keydown', e => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !['range', 'checkbox'].includes(e.target.type)) return;
  const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey; let hit = true;
  if (busy) return;
  if (c && k === 'z' && !e.shiftKey && piece && piecing()) cancelPiece(); else if (c && k === 'z') goTo(at + (e.shiftKey ? 1 : -1)); else if (c && k === 'y') goTo(at + 1); else if (c && k === 's') saveNow(); else if (c && k === 'o') ACT.open();
  else if (c && k === 'd') sel.size && ACT.dup(); else if (c && k === 'a') { part = null; sel = new Set(objs.filter(o => o.visible).map(o => o.id)); refresh(); } else if (c) hit = false;
  else if (k === 'delete' || k === 'backspace') { if (areaing()) { if (piece) cancelPiece(); } else if (piece && piecing()) doPiece(true); else if (sel.size) ACT.del(); } else if (k === 'escape' && snip) { snip = null; press = null; orbit.enabled = true; drawSnip(); } else if (k === 'escape' && piece && piecing()) cancelPiece(); else if (k === 'enter' && piece && piecing() && e.target.tagName !== 'BUTTON') areaing() ? copyPiece(true) : doPiece(false); else if (k === 'escape') { if (!partView()) sel.clear(); part = null; refresh(); } else if (k === 'h') fit();
  else if ((k === '[' || k === ']') && wide()) { opt[widthKey()] = +Math.min(200, Math.max(.2, opt[widthKey()] + (k === ']' ? .5 : -.5))).toFixed(1); drawOpts(); drawTip(); }
  else { const t = Object.keys(TOOLS).find(t => TOOLS[t][1].toLowerCase() === k); t ? setTool(t) : (hit = false); }
  if (hit) e.preventDefault();
});
// ───────── Último projeto ─────────
// Uma cópia do que está na tela é guardada sozinha pouco depois de cada mudança, para continuar na próxima vez.
const OWN_FONTS = new Set(Object.keys(fonts)), dataNo = new WeakMap(); let dataCount = 0, keepTimer, keepSig = '', keepBusy = null, keepOk = true, used = false;
const plainObj = o => Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'data').map(([k, v]) => [k, v?.isMatrix4 ? { m4: v.toArray() } : v]));
const noOf = d => { if (!dataNo.has(d)) dataNo.set(d, ++dataCount); return dataNo.get(d); };
function record() { // tudo o que é preciso para refazer o projeto
  const words = new Set(objs.map(o => o.word?.font).filter(f => f && !OWN_FONTS.has(f)));
  return { v: 1, palette: [...palette], gone: [...gone], fonts: [...words].map(n => [n, fonts[n]]), objs: objs.map(o => ({ ...plainObj(o), mesh: [o.data.pos.slice(0, o.data.nv * 3), o.data.tri.slice(0, o.data.nt * 3), o.data.col.slice(0, o.data.nt)] })) };
}
function remember() { if (objs.length) used = true; clearTimeout(keepTimer); keepTimer = setTimeout(keepNow, 1500); }
async function keepNow() {
  clearTimeout(keepTimer); if (objs.length) used = true; if (!used) return; // mesa ainda vazia: o projeto anterior continua guardado
  if (keepBusy) { await keepBusy; return keepNow(); }
  const ok = saved === 'skip' ? false : saved, sig = JSON.stringify([objs.map(o => [plainObj(o), noOf(o.data), o.data.nt]), palette, [...gone], ok, file?.name, openNames()]); if (sig === keepSig) return;
  const job = !objs.length ? dropOwn() : writeOwn({ ...record(), when: Date.now(), name: file?.name || openNames()[0] || objs[0].name, opened: openNames(), saved: ok, file: file && { handle: file.handle, name: file.name, kind: file.kind } });
  keepBusy = job.then(() => { keepSig = sig; keepOk = true; }, e => { console.warn(e); if (keepOk) toast('Não consegui guardar a cópia automática. Salve o projeto num arquivo.', true); keepOk = false; }).finally(() => { keepBusy = null; });
  return keepBusy;
}
function bringBack(k, label = 'Projeto recuperado') {
  if (mend(k)) k = { ...k, mended: true, saved: false };
  for (const [n, b] of k.fonts) addFont(n, b);
  objs = k.objs.map(({ mesh, ...o }, i) => ({ ...Object.fromEntries(Object.entries(o).map(([key, v]) => [key, key === 'name' ? cleanName(v) : v?.m4 ? new THREE.Matrix4().fromArray(v.m4) : v])), id: i + 1, data: new MeshData(...mesh) })); // números novos: os do arquivo podem estar repetidos ou ser enormes
  const was = palette[color]; nextId = Math.max(nextId, ...objs.map(o => o.id + 1)); palette = [...k.palette]; allPalette = [...palette]; color = Math.max(0, palette.indexOf(was)); // a mesma cor, se o projeto a tiver
  sel = new Set(); part = null; steps = []; at = -1; parked = false; setGone(k.gone);
  commit(label, () => {}); lossOk = ''; saved = k.saved; file = k.file && { ...k.file, ok: false }; named(...(k.opened || (k.file ? [k.file.name] : []))); setTool('select'); fit(); drawOpts(); return !!k.mended;
}
// Na versão online, muitas vezes em computador dividido, a cópia some depois de 7 dias sem abrir o app. Uma página fechada
// não roda nada: quem apaga é a próxima abertura, antes de oferecer o projeto.
const online = !['installed', 'portable', 'store'].includes(new URLSearchParams(location.search).get('app')), KEEP_DAYS = 7;
const stamp = () => { try { localStorage.paint3dUsed = Date.now(); } catch {} };
const cleaned = (async () => {
  if (!online) return; let last = NaN; try { last = Number(localStorage.paint3dUsed); } catch {}
  if (last > 0 && Date.now() - last > KEEP_DAYS * 864e5) await dropCopies((await idleCopies()).map(i => i.id)); // sem data guardada (primeira vez), a contagem começa agora
  stamp(); setInterval(stamp, 36e5); // aberto também é em uso
})().catch(e => console.warn(e));
const agoText = when => {
  const d = new Date(when), days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5), day = days > -2 ? new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' }).format(days, 'day') : d.toLocaleDateString(locale());
  return `${day}, ${d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })}`;
};
let offered = []; // as cópias que estão na lista
async function resume(id) {
  $('#again').close(); if (objs.length || busy) return;
  try {
    if (!await adopt(id)) return toast('Este projeto foi aberto em outra janela.', true);
    const k = await readCopy(id); if (k?.v !== 1 || !k.objs.length) throw new Error('cópia vazia');
    const fixed = bringBack(k); toast(fixed ? MENDED : 'Projeto recuperado. Pode continuar de onde parou.');
  } catch (e) { console.error(e); saved = true; ACT.new(); used = false; toast('Não consegui recuperar o último projeto.', true); }
}
async function offerLast() {
  let l; try { await cleaned; l = await idleCopies(); } catch (e) { return console.warn(e); }
  if (!l.length || objs.length || busy) return; offered = l.slice(0, 5);
  const info = i => `${i.count === 1 ? tr('1 peça') : tr(`${i.count} peças`)} · ${agoText(i.when)}`, box = $('#again'), [first, ...rest] = offered;
  $('#againname').textContent = first.name; $('#againinfo').textContent = info(first); $('#againgo').onclick = () => resume(first.id);
  $('#againmore').hidden = !rest.length; $('#againlist').replaceChildren(...rest.map(i => el('button', { translate: false, onclick: () => resume(i.id) }, el('b', { textContent: i.name }), el('small', { textContent: info(i) }))));
  $('#againnew').onclick = () => box.close(); againAsk(rest.length > 0); box.showModal(); $('#againgo').focus();
}
// Apagar a cópia pede dois cliques no mesmo botão, porque não dá para desfazer. Devolve a função que o deixa no estado inicial.
function twoClicks(btn, words, fn) {
  let armed = 0, title, text; const [b, small] = btn.children, reset = () => { armed = 0; [title, text] = words(); btn.classList.remove('sure'); b.textContent = title; small.textContent = text; };
  btn.onclick = () => { if (!armed) { armed = Date.now(); btn.classList.add('sure'); b.textContent = 'Apagar mesmo?'; small.textContent = 'Não dá para desfazer. Clique de novo para confirmar.'; } else if (Date.now() - armed > 400) { reset(); fn(); } };
  btn.onblur = reset; return reset;
}
async function wipeLast() { clearTimeout(keepTimer); if (keepBusy) await keepBusy; clearTimeout(keepTimer); try { await dropOwn(); keepSig = ''; return true; } catch (e) { console.warn(e); toast('Não consegui apagar a cópia. Tente de novo.', true); return false; } }
let several = false; const againReset = twoClicks($('#againwipe'), () => (several ? ['Apagar as cópias', 'Os projetos desta lista saem deste computador agora. Arquivos que você salvou não mudam.'] : ['Apagar a cópia', 'O último projeto sai deste computador agora. Arquivos que você salvou não mudam.']), async () => {
  try { await dropCopies(offered.map(i => i.id)); } catch (e) { console.warn(e); return toast('Não consegui apagar a cópia. Tente de novo.', true); } $('#again').close(); toast(several ? 'Cópias apagadas.' : 'Cópia apagada.');
}), againAsk = more => { several = more; againReset(); };
// ───────── Fechar ─────────
// O aviso do navegador não aceita texto nem botões nossos. Quem clica em Cancelar nele recebe o nosso, com a opção de salvar.
const unsafe = () => objs.length > 0 && (!saved || saved === 'part'); // há algo que não está em nenhum arquivo
addEventListener('beforeunload', e => { keepNow(); if (!unsafe()) return; e.preventDefault(); setTimeout(askClose, 250); });
document.addEventListener('visibilitychange', () => { if (online) stamp(); if (document.hidden) keepNow(); });
function askClose() {
  if (!unsafe() || $('#bye').open) return; setHelp(false); const l = lost(), part = saved === 'part';
  $('#byetext').textContent = part ? 'O arquivo foi salvo, mas ele não guarda estes itens como editáveis:' : 'Este projeto tem mudanças que ainda não foram salvas num arquivo.'; $('#byelist').hidden = !part; $('#byelist').textContent = l.join(' · ');
  $('#byetitle').textContent = part ? 'Deseja fechar sem salvar o projeto?' : 'Deseja fechar sem salvar?'; $('#byecopy').hidden = !keepOk; byeAsk(); $('#bye').showModal(); $('#byesave').focus();
}
// Uma versão mais nova abriu: esta janela guarda a cópia do projeto, que a nova oferece para continuar, e se fecha.
// Se não deu para guardar, continua aberta, para nada se perder.
let retiring = false;
async function retire() {
  if (retiring) return; retiring = true; while (busy || moving || snip) await new Promise(r => setTimeout(r, 100));
  await keepNow(); if (objs.length && !keepOk) { retiring = false; return toast('O BrushForge-3D foi atualizado. Salve este projeto e feche esta janela.', true); }
  if (unsafe()) saved = 'skip'; window.close();
}
async function closeNow(text) { await keepNow(); window.close(); setTimeout(() => toast(text), 600); } // só chega ao aviso se o navegador não deixar a página se fechar
$('#byesave').onclick = async () => { $('#bye').close(); await saveNow(); if (!unsafe()) closeNow('Salvo. Agora pode fechar esta janela.'); };
$('#byeskip').onclick = () => { $('#bye').close(); saved = 'skip'; closeNow('Pode fechar esta janela. Não vou perguntar de novo.'); };
const byeAsk = twoClicks($('#byewipe'), () => ['Fechar e apagar a cópia', 'O que não foi salvo num arquivo se perde. Use em computador compartilhado.'], async () => {
  if (!await wipeLast()) return; $('#bye').close(); saved = true; ACT.new(); used = false; closeNow('Cópia apagada. Agora pode fechar esta janela.');
});
$('#byeback').onclick = () => $('#bye').close();
// ───────── Arquivo escolhido fora do app ─────────
// Abre no lugar do projeto atual. Só pergunta se houver algo que não está em nenhum arquivo.
let coming = null;
async function openChosen(files) {
  while (busy) await new Promise(r => setTimeout(r, 100));
  setHelp(false); for (const id of ['#again', '#bye']) $(id).close(); if (!unsafe()) return swapTo(files);
  coming = files; const l = lost(), part = saved === 'part';
  $('#cometitle').textContent = `Salvar antes de abrir “${files[0].name}${files.length > 1 ? ` +${files.length - 1}` : ''}”?`; $('#cometext').textContent = part ? 'O arquivo foi salvo, mas ele não guarda estes itens como editáveis:' : 'Este projeto tem mudanças que ainda não foram salvas num arquivo.';
  $('#comelist').hidden = !part; $('#comelist').textContent = l.join(' · ');
  if (!$('#come').open) $('#come').showModal(); $('#comesave').focus();
}
async function swapTo(files) {
  const back = objs.length ? { ...record(), saved, file, opened: openNames() } : null; saved = true; ACT.new(); await openFiles(files);
  if (!objs.length && back) { const said = $('#toast').textContent; bringBack(back); toast(said, true); } // o arquivo não abriu: o projeto volta para a mesa
}
$('#comesave').onclick = async () => { const f = coming; $('#come').close(); await saveNow(); openChosen(f); }; // se não salvou, pergunta de novo
$('#comeskip').onclick = () => { const f = coming; $('#come').close(); swapTo(f); };
$('#comeback').onclick = () => $('#come').close();
const lostFile = e => { console.warn(e); toast('Não consegui abrir o arquivo escolhido. Use “Abrir” ou arraste-o para cá.', true); };
// Ao abrir o app por um arquivo, o último projeto só volta para a mesa se não estava salvo, para poder perguntar
async function openFirst(files) {
  let k = null; try { const last = (await idleCopies())[0]; if (last && last.saved !== true && await adopt(last.id)) k = await readCopy(last.id); } catch (e) { console.warn(e); }
  if (k?.v === 1 && k.objs.length && !objs.length && (!k.saved || k.saved === 'part')) try { bringBack(k); } catch (e) { console.error(e); saved = true; ACT.new(); }
  return openChosen(files);
}
for (const id of ['#again', '#bye', '#come', '#loss', '#mix', '#meters', '#full', '#news']) $(id).addEventListener('keydown', e => e.stopPropagation()); // os atalhos do editor não valem aqui

// ───────── Câmera ─────────
function look(v) {
  const b = objs.length ? bounds(objs.filter(o => o.visible).length ? objs.filter(o => o.visible) : objs) : new THREE.Box3(new THREE.Vector3(-bed[0] / 2, -bed[1] / 2, 0), new THREE.Vector3(bed[0] / 2, bed[1] / 2, 1));
  const s = b.getBoundingSphere(new THREE.Sphere()), dir = { iso: [-.6, -1, .75], top: [0, -.001, 1], front: [0, -1, .001], right: [1, 0, .001] }[v] || camera.position.clone().sub(orbit.target).toArray();
  orbit.target.copy(s.center); camera.position.copy(s.center).addScaledVector(new THREE.Vector3(...dir).normalize(), Math.max(s.radius, 5) * 3.3 / Math.min(1, camera.aspect)); orbit.update(); clip(); draw();
}
const fit = () => look('fit');

// ───────── Painéis ─────────
let toastTimer; function toast(m, err, act) { const t = $('#toast'); t.replaceChildren(m, ...(act ? [el('button', { textContent: act[0], onclick: act[1] })] : [])); t.className = 'on' + (err ? ' err' : ''); clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = ''; }, act ? 12000 : err ? 7000 : 4500); }
const pickPalette = async i => { const v = await pickColor(palette[i < 0 ? color : i]); if (!v || (i >= 0 && v === palette[i])) return; if (i < 0) { allPalette.push(v); palette.push(v); color = palette.length - 1; refresh(); keepColors(); paintSelected(); } else { step('Mudar cor da paleta', () => { palette[i] = v; }, i); keepColors(); } };
const paintSelected = () => { if (tool === 'select' && sel.size && idle()) ACT.base(); };
// Cores tiradas da paleta só deixam de aparecer: o número delas continua valendo para as peças e o histórico
let gone = new Set(), pruning = false; const shownColors = () => palette.map((_, i) => i).filter(i => !gone.has(i));
gone = new Set(colors0.off.map((_, i) => colors0.on.length + i));
// Cores que a Imagem em 3D criou e nenhuma peça usa mais: somem da paleta, para as trocas de cor não a encherem
const tries = new Map(), removed = () => [...gone].filter(i => tries.get(i) !== palette[i]);
function tidyTries(from) { // from: tamanho da paleta antes de criar a peça
  for (let i = from; i < palette.length; i++) tries.set(i, palette[i]); const used = new Set([color]); for (const o of objs) { used.add(o.base); for (let t = 0; t < o.data.nt; t++) used.add(o.data.col[t]); }
  const l = [...tries].filter(([i, h]) => palette[i] === h && !used.has(i) && !gone.has(i)).map(q => q[0]); if (l.length) setGone([...gone, ...l]);
}
function setGone(l) {
  gone = new Set(l); for (const i of gone) { if (shownColors().length >= Math.min(MIN_COLORS, palette.length)) break; gone.delete(i); }
  if (gone.has(color)) color = shownColors()[0]; drawPalette();
}
function keepColors(all = true) { // guarda a paleta para a próxima vez; all = false: só a cor escolhida
  const k = lastColors(); if (all) { k.on = [...new Set(shownColors().map(i => palette[i]))].slice(0, MAX_COLORS); k.off = [...new Set(removed().map(i => palette[i]))].filter(c => !k.on.includes(c)); }
  if (k.on.includes(palette[color])) k.now = palette[color]; try { localStorage.paint3dColors = JSON.stringify(k); } catch {}
}
const fullToast = () => toast(`O limite é de ${MAX_COLORS} cores.`, true);
function bringColors(list) { // traz de volta até o limite
  const back = list.slice(0, Math.max(0, MAX_COLORS - shownColors().length)); setGone([...gone].filter(i => !back.includes(i))); keepColors(); if (back.length < list.length) fullToast(); return back.length === list.length;
}
function dropColor(i) {
  if (shownColors().length <= MIN_COLORS) return toast(`A paleta precisa ter pelo menos ${MIN_COLORS} cores.`, true);
  const used = objs.some(o => o.base === i || o.data.col.subarray(0, o.data.nt).includes(i)); setGone([...gone, i]); keepColors();
  toast(used ? 'Cor removida da paleta. As peças que já usam essa cor continuam com ela.' : 'Cor removida da paleta.', false, ['Restaurar', () => { if (bringColors([i])) $('#toast').className = ''; }]);
}
const prune = on => { pruning = on; drawPalette(); };
function drawPalette() {
  if (!(color in palette)) color = shownColors()[0];
  $('#current').style.background = palette[color]; const box = $('#palette');
  if (box.childElementCount !== palette.length + 3) {
    box.replaceChildren(...palette.map((_, i) => el('button', { onclick: () => { if (pruning) return dropColor(i); color = i; drawPalette(); keepColors(false); paintSelected(); }, ondblclick: () => { if (pruning) return; pickPalette(i); } })),
      el('button', { className: 'add', textContent: '+', title: 'Nova cor', onclick: () => { if (shownColors().length >= MAX_COLORS || palette.length >= 250) return fullToast(); prune(false); pickPalette(-1); } }),
      el('button', { className: 'add', id: 'lesscolor', textContent: '−', onclick: () => prune(!pruning) }),
      el('button', { className: 'add', id: 'allcolors', textContent: '↺', title: 'Trazer de volta as cores removidas', ariaLabel: 'Trazer de volta as cores removidas', onclick: () => bringColors(removed()) }));
  }
  box.classList.toggle('prune', pruning); const less = $('#lesscolor'); less.title = less.ariaLabel = pruning ? 'Terminar de remover cores' : 'Remover cores'; less.setAttribute('aria-pressed', pruning); $('#allcolors').hidden = !pruning || !removed().length;
  $('#colorhint').textContent = pruning ? 'Clique nas cores para remover' : 'Cores (duplo clique muda a cor)';
  palette.forEach((c, i) => { const b = box.children[i]; b.hidden = gone.has(i); b.style.background = c; b.title = b.ariaLabel = pruning ? `Remover a cor ${c}` : c; b.setAttribute('aria-pressed', i === color && !pruning); });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pruning) { prune(false); e.preventDefault(); e.stopPropagation(); } }, true);
// ───────── Painel lateral recolhido ─────────
// Recolhido, mostra só o nome do que está selecionado, em pé. Ao marcar uma área para cortar ele abre, porque os botões do corte ficam nele.
let sideOff = false, sideTight = false, sideMini = false; try { sideMini = localStorage.paint3dSide === '0'; } catch {}
function drawSide() {
  const s = selected(), box = $('#side'), cutting = box.classList.contains('cutting'); box.hidden = sideOff && !cutting; box.classList.toggle('mini', (sideMini || sideTight) && !cutting); $('#sidebtn').setAttribute('aria-expanded', !box.hidden && !box.classList.contains('mini'));
  $('#sidename').textContent = s.length === 1 ? s[0].name : tr(s.length ? `${s.length} peças` : 'Peças'); $('#sidemini i').style.background = s.length === 1 ? palette[s[0].base] : 'transparent';
}
const crowded = () => innerWidth < 700; // no celular só cabe um painel aberto de cada vez
function setHist(mini, focus = true) {
  $('#hist').classList.toggle('mini', mini); try { localStorage.paint3dHist = mini ? '0' : '1'; } catch {}
  $('#histbtn').setAttribute('aria-expanded', !mini && !$('#hist').hidden); if (focus) $(mini ? '#histmini' : '#histhide').focus({ preventScroll: true });
  if (!mini) { $('#steps .on')?.scrollIntoView({ block: 'nearest' }); if (crowded() && !sideMini) { sideMini = true; drawSide(); } }
}
$('#histhide').onclick = () => setHist(true); $('#histmini').onclick = () => setHist(false);
$('#histclose').onclick = () => { $('#hist').hidden = true; $('#histbtn').setAttribute('aria-expanded', false); $('#histbtn').focus({ preventScroll: true }); };
$('#sideclose').onclick = () => { sideOff = true; drawSide(); $('#sidebtn').focus({ preventScroll: true }); };
function setSide(mini, focus = true) { if (!mini && crowded()) lab?.yield(); if (!mini && crowded() && !$('#hist').hidden) setHist(true, false); sideMini = mini; try { localStorage.paint3dSide = mini ? '0' : '1'; } catch {} drawSide(); if (focus) $(mini ? '#sidemini' : '#sidehide').focus({ preventScroll: true }); }
// Clicar numa ferramenta traz a aba Peças de volta, se estiver fechada ou recolhida. No celular volta só recolhida, para não cobrir a mesa.
function openSide() { if (busy) return; if (crowded()) { if (sideOff) { sideOff = false; setSide(true, false); } } else if (sideOff || sideMini) { sideOff = false; setSide(false, false); } }
$('#sidehide').onclick = () => setSide(true); $('#sidemini').onclick = () => setSide(false);
const inputs = {};
const field = (box, k, step) => { const i = el('input', { type: 'number', step, min: { pct: 1, size: .1 }[box] ?? '', ariaLabel: `${{ pct: 'Escala', size: 'Tamanho', pos: 'Posição' }[box]} ${'XYZ'[k]}`, onchange: () => edit(box, k, parseFloat(i.value)) }); return i; };
for (const [box, name, unit, step] of [['pct', 'Escala', '%', 1], ['size', 'Tamanho', 'mm', .1]]) { inputs[box] = [0, 1, 2].map(k => field(box, k, step)); $('#dims').append(el('span', { textContent: name }), ...inputs[box], el('span', { textContent: unit })); }
inputs.pos = ['X', 'Y', 'Z'].map((n, k) => { const i = field('pos', k, .1); $('#pos').append(el('label', {}, n, i)); return i; });
// Escala atual em cada eixo da mesa (1 = tamanho original). born: ponto de partida de uma peça criada por Combinar.
const scaleOf = o => { const e = (o.born ? o.frame.clone().multiply(o.born) : o.frame).elements; return [0, 1, 2].map(k => Math.hypot(e[k], e[k + 4], e[k + 8])); };
const near = (a, b) => a.every((v, k) => Math.abs(v - b[k]) < 1e-4);
// Aumenta a partir do centro, com a base parada
let limited = false; // a última mudança parou no limite de tamanho
const grow = (l, q, any) => { if (!any) { const r = limitScale(l, q); if (!near(r, q)) limited = true; q = r; if (near(q, [1, 1, 1])) return false; } const c = middle(l); c.z = bounds(l).min.z; return apply(l, about(c, new THREE.Matrix4().makeScale(...q))); };
// Peças na mesma escala crescem juntas, como um conjunto; em escalas diferentes, cada uma no seu lugar
function rescale(l, factor, any0 = false) { // any0: sem limite, para voltar ao tamanho original
  const all = l.map(scaleOf), sets = all.every(a => near(a, all[0])) ? [l] : l.map(o => [o]); let any = false;
  for (const g of sets) { const q = factor(scaleOf(g[0])); if (near(q, [1, 1, 1])) continue; if (grow(g, q, any0) !== false) any = true; }
  return any;
}
function edit(box, k, v) {
  const s = selected(); if (!s.length || !isFinite(v) || (box !== 'pos' && v <= 0)) return drawPanel();
  const a = 'xyz'[k], lock = $('#lock').checked, how = f => { const q = lock ? [f, f, f] : [1, 1, 1]; q[k] = f; return q; }, n = `${lock && box !== 'pos' ? 'proporcional, ' : ''}${'XYZ'[k]} = ${v}${box === 'pct' ? '%' : ' mm'}:`;
  limited = false; const last = at; if (box === 'pos') op(`Posição ${n}`, l => { const b = bounds(l), d = [0, 0, 0]; d[k] = v - (k === 2 ? b.min.z : middle(l)[a]); apply(l, move(...d)); });
  else if (box === 'pct') op(`Escala ${n}`, l => rescale(l, now => how(v / 100 / now[k])));
  else {
    const flat = l => { const b = bounds(l); return b.max[a] - b.min[a] < 1e-3; }; // sem espessura não há o que multiplicar
    if (flat(s)) { drawPanel(); return toast(`Esta peça não tem espessura em ${'XYZ'[k]}, por isso não dá para mudar essa medida.`, true); }
    op(`Tamanho ${n}`, l => { if (flat(l)) return false; const b = bounds(l); return grow(l, how(v / (b.max[a] - b.min[a]))); });
  }
  if (limited) { // a etapa mostra a medida que ficou, não a digitada
    if (at !== last) { const x = selected(), b = bounds(x), r = box === 'pct' ? scaleOf(x[0])[k] * 100 : b.max[a] - b.min[a]; steps[at].label = steps[at].label.replace(`= ${v}`, `= ${+r.toFixed(2)}`); drawHist(); }
    toast(SIDE_LIMIT, true);
  }
  drawPanel(); // se a mudança foi recusada, o campo volta a mostrar a medida real
}
$('#solo').checked = soloOn; $('#solo').onchange = e => { soloOn = e.target.checked; try { localStorage.paint3dSolo = soloOn ? '1' : '0'; } catch {} picked(); sync(); };
$('#final').onchange = e => { finalOn = e.target.checked; sync(); drawInfo(); };
$('#neg').onchange = () => ACT.neg();
wordArea($('#wtext'), { oninput: wordFull }).onchange = e => editWord({ text: e.target.value }); $('#wtext').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.blur(); } };
$('#wfont').onchange = e => editWord({ font: e.target.value });
for (const [q, k] of [['#wsize', 'size'], ['#wdepth', 'depth']]) $(q).onchange = e => { const v = +e.target.value; if (!(v > 0)) return drawProps(); const r = wordNum(k, v); e.target.value = r; editWord({ [k]: r }); };
for (const [q, k] of [['#wsize', 'size'], ['#wdepth', 'depth']]) [$(q).min, $(q).max] = WORD[k];
$('#unscale').onclick = () => op('Voltar ao tamanho original:', l => rescale(l, now => now.map(f => 1 / f), true));
// Lista das partes soltas, aberta embaixo da peça selecionada
const MAX_PARTS = 100;
function partList(o) {
  const p = o.data.parts(), li = el('li', { className: 'subs' }), ul = el('ul'); li.append(ul);
  p.list.slice(0, MAX_PARTS).forEach((c, i) => {
    const dot = el('i'), k = o.data.col[c.first]; dot.style.background = palette[k === BASE ? o.base : k];
    ul.append(el('li', {}, el('button', { className: 'name', title: 'Clique seleciona a parte. Shift+clique seleciona várias.', onclick: e => { markPart(o, i, e.shiftKey || e.ctrlKey); sync(); markList(); drawProps(); } }, dot, el('span', { textContent: `Parte ${i + 1}` })),
      el('button', { className: 'x', textContent: '×', title: `Excluir a parte ${i + 1}`, ariaLabel: `Excluir a parte ${i + 1}`, onclick: () => { if (!idle()) return; markPart(o, i); ACT.del(); } })));
  });
  if (p.n > MAX_PARTS) ul.append(el('li', { className: 'none', textContent: `Mostrando ${MAX_PARTS} de ${p.n} partes. Dê duplo clique no desenho para escolher as outras.` }));
  else ul.append(el('li', {}, el('button', { className: 'apart', textContent: 'Separar tudo em peças', title: 'Cada parte vira uma peça independente', onclick: () => { part = null; separate(o); } })));
  return li;
}
const separate = o => op('Separar as partes de', ([x]) => {
  const p = x.data.parts(), n = p.n, d = x.data, pos = x.pos; if (n < 2) return false;
  const big = p.list.reduce((b, c, i) => (Math.abs(c.vol) > Math.abs(p.list[b].vol) ? i : b), 0), at = objs.indexOf(x); objs.splice(at, 1);
  // a maior parte herda a identidade, para as etapas seguintes continuarem valendo
  const l = p.list.map((_, i) => { const c = d.subset(t => p.of[t] === i); return add(partName(x, [i]), c.data, pos.map((v, k) => v + c.center[k]), { base: x.base, hole: x.hole, visible: x.visible, frame: x.frame, born: x.born, ...(i === big ? { id: x.id } : {}) }).id; });
  sel = new Set([l[0]]);
}, [o]);
function markList() {
  const v = partView(), rows = document.querySelectorAll('#list>.piece');
  objs.forEach((o, i) => {
    const li = rows[i]; if (!li) return; li.classList.toggle('on', sel.has(o.id)); const mine = v?.id === o.id || (part?.id === o.id && part.data === o.data && sel.size === 1 && sel.has(o.id) && tool === 'select'); li.classList.toggle('some', v?.id === o.id);
    if (li.nextSibling?.className === 'subs') li.nextSibling.querySelectorAll('.name').forEach((b, k) => { const on = mine && part.set.has(k); b.parentNode.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  });
}
function drawPanel() {
  $('#empty').hidden = objs.length > 0; $('#empty').style.display = objs.length ? 'none' : '';
  $('#list').replaceChildren(...(objs.length ? objs.flatMap(o => {
    const dot = el('i'), n = o.data.parts().n; dot.style.background = palette[o.base];
    const li = el('li', { className: 'piece ' + (o.visible ? '' : 'off') },
      el('button', { className: 'name', title: o.name + ' (duplo clique renomeia)', onclick: e => { if (e.shiftKey || e.ctrlKey) sel.has(o.id) ? sel.delete(o.id) : sel.add(o.id); else sel = new Set([o.id]); part = null; picked(); sync(); markList(); drawProps(); }, ondblclick: () => { const n = prompt(tr('Nome da peça:'), o.name); const name = cleanName(n || ''); if (!name) return; op('Renomear', ([x]) => { x.name = name; }, [o]); if ([...n.trim()].length > NAME_MAX) toast(`Nome encurtado: o limite é de ${NAME_MAX} letras.`, true); } }, dot, el('span', { translate: false, textContent: o.name + (o.hole ? tr(' (negativo)') : '') }), ...(n > 1 ? [el('small', { textContent: `${n} partes` })] : [])),
      el('button', { className: 'eye', textContent: o.visible ? 'Ocultar' : 'Mostrar', onclick: () => { const v = !o.visible; op(v ? 'Mostrar' : 'Ocultar', ([x]) => { x.visible = v; }, [o]); } }));
    return n > 1 ? [li, partList(o)] : [li];
  }) : [el('li', { className: 'none', textContent: 'Nenhuma peça ainda' })])); markList();
  $('#finalrow').hidden = !negatives().length; $('#solorow').hidden = objs.length < 2 && !objs.some(o => o.data.parts().n > 1);
  drawProps();
}
// Etapas iguais em sequência (mesma ação nas mesmas peças) viram um menu: uma linha que abre e fecha
const opened = new WeakSet(), kindOf = s => (s.fn?.kind ?? s.label) + '|' + (s.dot ?? '');
function groups() {
  const g = []; steps.forEach((s, i) => { const l = g.at(-1); if (i > 1 && kindOf(s) === kindOf(steps[i - 1])) l.push(i); else g.push([i]); }); return g;
}
function drawHist() {
  $('#histbtn').textContent = `Histórico (${steps.length - 1})`; $('#histname').textContent = tr(`Histórico (${steps.length - 1})`);
  const mark = s => { const dot = el('i'); if (s.dot !== undefined) dot.style.background = palette[s.dot]; else dot.className = 'plain'; return dot; };
  const cross = (title, fn) => el('button', { className: 'x', textContent: '×', title, ariaLabel: title, onclick: fn });
  const row = (i, sub) => {
    const s = steps[i], li = el('li', { className: (sub ? 'sub ' : '') + (i === at ? 'on ' : '') + (i > at ? 'after ' : '') + (s.bad ? 'bad' : '') },
      el('button', { className: 'name', title: s.label + (s.bad ? ' (sem efeito: a peça que ela alterava não existe mais ou não foi atingida)' : ''), onclick: () => goTo(i, true) }, mark(s), el('span', { textContent: s.label }), ...(s.bad ? [el('em', { textContent: 'sem efeito' })] : [])));
    if (i === at) li.firstChild.setAttribute('aria-current', 'step');
    if (i) li.append(cross(`Apagar a etapa ${s.label}`, () => removeStep(i)));
    return li;
  };
  $('#steps').replaceChildren(...groups().flatMap(g => {
    if (g.length < 2) return [row(g[0])];
    const fns = g.map(i => steps[i].fn), open = fns.some(f => opened.has(f)), n = g.length, here = g.indexOf(at), bad = g.filter(i => steps[i].bad).length, name = steps[g[0]].label.replace(/ = -?[\d.]+( mm|%)?/, '');
    if (open) fns.forEach(f => opened.add(f));
    const head = el('li', { className: 'group ' + (here >= 0 && !open ? 'on ' : '') + (g[0] > at ? 'after ' : '') + (bad === n ? 'bad' : '') },
      el('button', { className: 'name', title: `${name}: ${n} etapas repetidas. Clique para ${open ? 'fechar' : 'abrir'}.`, ariaExpanded: open, onclick: () => { fns.forEach(f => (open ? opened.delete(f) : opened.add(f))); drawHist(); } },
        el('b', { className: 'arrow' }), mark(steps[g[0]]), el('span', { textContent: name }), ...(bad ? [el('em', { textContent: bad === n ? 'sem efeito' : `${bad} sem efeito` })] : []), el('small', { textContent: here >= 0 && here < n - 1 ? `${here + 1} de ${n}` : n + '×' })),
      cross(`Apagar as ${n} etapas: ${name}`, () => removeStep(g[0], n)));
    return open ? [head, ...g.map(i => row(i, true))] : [head];
  }));
  const later = steps.length - 1 - at, note = $('#histnote'); note.hidden = !later;
  if (later) note.replaceChildren(parked ? 'Você voltou a uma etapa anterior. O que fizer agora entra neste ponto, e as etapas seguintes continuam valendo.' : later === 1 ? 'Você desfez uma etapa. Se fizer algo novo agora, ela será descartada.' : `Você desfez ${later} etapas. Se fizer algo novo agora, elas serão descartadas.`, el('button', { textContent: 'Ir para a última etapa', onclick: () => goTo(steps.length - 1, true) }));
  $('#steps .on')?.scrollIntoView({ block: 'nearest' });
}
function drawProps() {
  const s = selected(); $('#props').inert = !s.length; $('#pick').hidden = !!s.length; $('#quick').hidden = !s.length; $('#stackbtn').disabled = sel.size !== 2 || !!partView(); if (!busy && !$('#stackmenu').hidden && (sel.size !== 2 || pair.some(id => !sel.has(id)))) stackMenu(false);
  const neg = $('#neg'), holes = s.filter(o => o.hole).length, w = s.length === 1 && !s[0].part && s[0].word; $('#negrow').hidden = !s.length; neg.checked = !!holes && holes === s.length; neg.indeterminate = holes > 0 && holes < s.length;
  $('#wordbox').hidden = !w; if (w) { $('#wtext').value = w.text; $('#wfont').replaceChildren(...Object.keys(fonts).map(n => el('option', { value: n, textContent: n }))); $('#wfont').value = w.font; $('#wsize').value = w.size; $('#wdepth').value = w.depth; }
  const all = s.map(scaleOf); inputs.pct.forEach((i, k) => { const same = all.length && all.every(a => Math.abs(a[k] - all[0][k]) < 1e-4); i.value = same ? +(all[0][k] * 100).toFixed(2) : ''; i.placeholder = all.length && !same ? 'várias' : ''; });
  $('#unscale').hidden = all.every(a => near(a, [1, 1, 1]));
  if (s.length) { const b = bounds(s), z = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()); inputs.size.forEach((i, k) => { i.value = +z.getComponent(k).toFixed(2); }); [c.x, c.y, b.min.z].forEach((v, k) => { inputs.pos[k].value = +v.toFixed(2) || 0; }); }
  else [...inputs.size, ...inputs.pos].forEach(i => { i.value = ''; });
  drawInfo(); drawSide();
}
const volumeOf = d => (d.vol ??= Math.abs(d.volume())); // malha invertida dá volume negativo
function drawInfo() {
  const solid = objs.filter(o => o.visible && !o.hole), info = $('#info'); info.replaceChildren(); if (!solid.length) return;
  let vol = 0, raw = false; const b = bounds(solid); // raw: algum negativo encosta numa peça e não foi descontado
  for (const o of solid) { const c = finalOn && finals.get(o.id); if (c?.mesh) vol += c.data ? volumeOf(c.data) : 0; else { vol += volumeOf(o.data); raw ||= biting(o).length > 0; } }
  info.append(el('div', { textContent: `Peso maciço em PLA: ${(vol * DENSITY).toFixed(1)} g` }), el('div', { textContent: `Cores usadas: ${usedColors(solid).length}` }), el('div', { textContent: `Triângulos: ${solid.reduce((a, o) => a + o.data.nt, 0).toLocaleString(locale())}` }));
  if (raw) info.append(el('div', { className: 'warn', textContent: finalOn ? 'O peso não desconta os itens negativos.' : 'O peso não desconta os itens negativos. Marque “Ver resultado final” para descontar.' }));
  if (b.min.x < -bed[0] / 2 || b.max.x > bed[0] / 2 || b.min.y < -bed[1] / 2 || b.max.y > bed[1] / 2) info.append(el('div', { className: 'warn', textContent: 'Há peças fora da mesa de impressão.' }));
  if (b.min.z < -.01) info.append(el('div', { className: 'warn', textContent: 'Há peças abaixo da mesa. Use “Pôr na mesa”.' }));
}
[['#bedx', 0], ['#bedy', 1]].forEach(([q, k]) => { $(q).value = bed[k]; $(q).onchange = e => { bed[k] = Math.min(1000, Math.max(50, +e.target.value || 256)); e.target.value = bed[k]; try { localStorage.paint3dBed = JSON.stringify(bed); } catch {} buildBed(); drawProps(); }; });

// Modo claro e escuro: o botão mostra para qual modo ele leva
const SUN = 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', MOON = 'M20 14A8 8 0 0110 4a8 8 0 1010 10z';
// ───────── Atualizações: só no app do Windows, e só consulta a internet quando a pessoa clica ─────────
const REPO = 'flaakira/brushforge', VERSION = $('#updmenu').dataset.version, appKind = new URLSearchParams(location.search).get('app'); // 'installed', 'portable' ou nada (online)
const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
let updRun = 0;
const updSay = (title, text = '', go = null) => { $('#updtitle').textContent = title; $('#updtext').textContent = text; $('#updgo').hidden = !go; $('#updgo').onclick = go; };
function updMenu(on) {
  const m = $('#updmenu'), b = $('#updbtn'); m.hidden = !on; b.setAttribute('aria-expanded', !!on); updRun++; if (!on) return;
  const r = b.getBoundingClientRect(); m.style.top = r.bottom + 4 + 'px'; m.style.left = Math.max(4, Math.min(r.left, innerWidth - m.offsetWidth - 8)) + 'px'; checkUpdate();
}
async function checkUpdate() {
  const run = updRun; updSay('Verificando…', `Sua versão: ${VERSION}`); let v;
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { signal: AbortSignal.timeout(15000), cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw new Error(r.status);
    v = String((await r.json()).tag_name).replace(/^v/, ''); if (!/^\d+(\.\d+){0,3}$/.test(v)) throw new Error('versão');
  } catch { if (run === updRun) updSay('Não consegui verificar.', 'Veja se o computador está com internet e tente de novo.'); return; }
  if (run !== updRun) return;
  if (!newer(v, VERSION)) return updSay('Você já tem a versão mais atual.', `Sua versão: ${VERSION}`);
  updSay(`Versão ${v} disponível`, `Sua versão: ${VERSION}. Salve seu trabalho antes de atualizar.`, () => {
    if (appKind === 'installed') { const f = el('iframe', { hidden: true, src: 'brushforge:update/' + getLang() }); document.body.append(f); setTimeout(() => f.remove(), 5000); updSay('Atualização iniciada', 'Se o navegador perguntar, permita abrir o BrushForge-3D. No fim, a versão nova abre sozinha e esta janela se fecha. O projeto aberto fica guardado para continuar.'); }
    else { open(`https://github.com/${REPO}/releases/latest/download/BrushForge-Setup.exe`, '_blank', 'noopener'); updSay('Baixando o instalador', 'Quando terminar, abra o BrushForge-Setup.exe. Depois use o BrushForge-3D pelo menu Iniciar.'); }
  });
}
const begin = () => arrived.then(f => (f === 'gone' ? null : f ? openFirst(f) : offerLast()), e => { lostFile(e); offerLast(); });
function showNews(list, updated) { // depois de atualizar; pelo menu Atualizações, a qualquer momento
  const box = $('#news'); $('#newsdone').textContent = updated ? `Atualização concluída. Agora você tem a versão ${VERSION}.` : ''; $('#newsdone').hidden = !updated;
  $('#newslist').replaceChildren(...list.flatMap(([v, items]) => [el('h3', { textContent: `Versão ${v}` }), el('ul', {}, ...items.map(t => el('li', { textContent: t })))]));
  box.onclose = updated ? () => { seen(VERSION); begin(); } : null; $('#newsok').onclick = () => box.close(); box.showModal(); $('#newsok').focus();
}
$('#updnews').hidden = !latest(VERSION).length; $('#updnews').onclick = () => { updMenu(false); showNews(latest(VERSION), false); };
$('#updbtn').hidden = !['installed', 'portable'].includes(appKind); $('#updbtn').onclick = () => updMenu($('#updmenu').hidden);
document.addEventListener('pointerdown', e => { if (!$('#updmenu').hidden && !e.target.closest('#updmenu,#updbtn')) updMenu(false); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#updmenu').hidden) { updMenu(false); $('#updbtn').focus(); e.preventDefault(); e.stopPropagation(); } }, true);
// Até a primeira escolha o botão tem o nome escrito; depois, só o sol ou a lua, como o balão de idiomas
let themePicked = false; try { themePicked = !!localStorage.paint3dTheme; } catch {}
const drawTheme = () => { const b = $('#theme'); b.classList.toggle('picked', themePicked); b.replaceChildren(icon(dark() ? SUN : MOON), ...(themePicked ? [] : [dark() ? 'Claro' : 'Escuro'])); b.ariaLabel = b.title = dark() ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'; };
$('#theme').onclick = () => { const on = !dark(); themePicked = true; if (on) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme; try { localStorage.paint3dTheme = on ? 'dark' : 'light'; } catch {} buildBed(); drawTheme(); };
drawTheme();
const pickLang = $('#lang'); pickLang.append(...Object.entries(LANGS).map(([k, [name]]) => el('option', { value: k, textContent: name, translate: false }))); 
// Até a primeira escolha aparece a lista escrita “Idioma”; depois, o ícone do balão (a lista fica por cima dele, invisível)
const drawLang = () => { $('#langbox').classList.toggle('picked', langPicked()); if (langPicked()) { pickLang.querySelector('[value=""]')?.remove(); pickLang.value = getLang(); } };
if (!langPicked()) pickLang.prepend(el('option', { value: '', textContent: 'Idioma', hidden: true, selected: true })); drawLang();
pickLang.onchange = () => { setLang(pickLang.value); drawLang(); drawPanel(); drawHist(); };
if (online) { $('#againnew small').textContent = 'Ficam os 5 mais recentes. Todos são apagados depois de 7 dias sem usar o app.'; $('#byecopy').textContent = 'Uma cópia fica neste navegador e é apagada depois de 7 dias sem usar o app.'; }
startTranslation();
// Imagem do projeto para “Enviar erro ou ideia”: só a mesa e as peças, no ângulo em que estão, sem os botões nem o resto da tela
function photo() {
  if (!objs.length) return null; const extras = [gizmo.getHelper(), cutPlane, ruler, preview, partMesh, sideMesh], was = extras.map(o => o.visible), from = renderer.domElement, k = Math.min(1, 1200 / Math.max(from.width, from.height));
  const c = el('canvas', { width: Math.round(from.width * k), height: Math.round(from.height * k) }), g = c.getContext('2d'); g.fillStyle = getComputedStyle(view).backgroundColor; g.fillRect(0, 0, c.width, c.height);
  const glow = v => { for (const m of meshes.values()) m.material.emissiveIntensity = v; }; // sem o azul da seleção, que muda as cores
  try { glow(0); extras.forEach(o => { o.visible = false; }); clip(); renderer.render(scene, camera); g.drawImage(from, 0, 0, c.width, c.height); } finally { glow(.55); extras.forEach((o, i) => { o.visible = was[i]; }); draw(); }
  return c;
}
startHelp(v => { gizmo.enabled = !v; }, () => steps.slice(1, at + 1).map(s => s.label), photo); // com a ajuda aberta, a área 3D só gira e aproxima
try { if (localStorage.paint3dHist === '0') setHist(true, false); } catch {}
// No celular as abas começam recolhidas à direita, em toda visita, para sobrar espaço para o 3D
const phone = innerWidth < 700 || (innerHeight < 500 && matchMedia('(pointer: coarse)').matches);
if (phone) { sideMini = true; $('#hist').classList.add('mini'); $('#histbtn').setAttribute('aria-expanded', false); } else if (innerWidth < 1100) { $('#hist').hidden = true; $('#histbtn').setAttribute('aria-expanded', false); }
buildBed(); ACT.new(); setTool('select'); look('iso');
announce(VERSION); const arrived = handed(); arrived.catch(() => null).then(async f => { if (f === 'gone') window.close(); else if (await room) listen(openChosen, lostFile, VERSION, retire); });
const fresh = changes(VERSION); window.splashDone.then(() => arrived.catch(() => null)).then(async f => { if (f === 'gone') return; if (!await room) { $('#fulltext').textContent = `Este computador aceita até ${LIMIT} projetos abertos ao mesmo tempo. Feche uma das outras janelas e tente de novo.`; return stuck('#full'); } if (fresh.length) showNews(fresh, true); else { seen(VERSION); begin(); } }); // só depois da animação de abertura
lab = startLab({ tight(v) { if (v !== sideTight) { sideTight = v; drawSide(); } }, dataId, icon, $, el, run, step, op, add, bounds, apply, move, selected, live, toast, setTool, fit, colorIndex, cutPiece, scene, draw, opt, split, triInfo, drawOpts, placeCut, shown: shownColors, tidyTries, aim(box, dir) { const s = box.getBoundingSphere(new THREE.Sphere()); orbit.target.copy(s.center); camera.position.copy(s.center).addScaledVector(new THREE.Vector3(...dir).normalize(), Math.max(s.radius * 1.6, 12) * 3.3 / Math.min(1, camera.aspect)); orbit.update(); clip(); draw(); }, pick(ids) { part = null; setTool('select'); sel = new Set(ids.filter(i => objs.some(o => o.id === i))); sync(); drawPanel(); },
  get objs() { return objs; }, set objs(v) { objs = v; }, get sel() { return sel; }, set sel(v) { sel = v; }, get palette() { return palette; }, get color() { return color; }, get bed() { return bed; }, get busy() { return busy; }, get tool() { return tool; }, get marked() { return piecing() && !!piece; }, copyPiece, beside, unmark() { cuts = []; piece = null; drawPiece(true); } });
window.paint3d = { lab, get busy() { return busy; }, pack, unpack, record, lost, keepNow, askClose, get saved() { return saved; }, helping, setHelp, sidesOf, stackOn, addWord, editWord, cutPiece, finals, bytesOf, get gone() { return [...gone]; }, get shown() { return objs.map(o => meshes.get(o.id).visible); }, partSolid, partView, markPart, separate, GALLERY, shapeOpt, shapeOutline, shapeMesh, shapeMenu, addShape, get file() { return file; }, saveAs, saveOver, saveNow, missing, tr,  get objs() { return objs; }, get sel() { return sel; }, set sel(v) { sel = new Set(v); refresh(); }, get palette() { return palette; }, get steps() { return steps; }, get at() { return at; }, get piece() { return piece; }, get cuts() { return cuts; }, get tool() { return tool; }, goTo, removeStep, set color(c) { color = c; drawPalette(); }, opt, camera, ACT, openFiles, setTool, readFile, writeSTL, write3MF, colorIndex, bed, MeshData }; // para testes no console
