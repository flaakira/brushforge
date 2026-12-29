// Abrir STL / OBJ / 3MF e salvar STL / 3MF colorido (compatível com Bambu Studio).
import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { unzipSync, zipSync, strToU8, strFromU8 } from 'fflate';
import { MeshData, BASE, Notice, sized, unseen } from './mesh.js';

// Todas as funções de leitura devolvem [{ name, data, center, color?, hole? }]. why: o motivo curto, para a lista de arquivos ruins.
// scale: aumenta STL e OBJ, que não dizem em que unidade estão. É aplicada antes de soldar os vértices, para não perder detalhes.
const refuse = (text, why, more) => Object.assign(new Notice(text, more), { why });
export function readFile(name, buf, colorIndex, scale = 1) {
  const bad = cause => refuse(`Não consegui abrir “${name}”. O arquivo está incompleto ou danificado. Baixe ou exporte de novo.`, 'Arquivo incompleto ou danificado.', { cause }); let l;
  try { l = read(name, buf, colorIndex, scale); } catch (e) { throw e instanceof Notice ? e : bad(e); }
  if (!l.length || l.some(o => !o.center.every(Number.isFinite) || !o.data.pos.subarray(0, o.data.nv * 3).every(Number.isFinite))) throw bad();
  return l;
}
function read(name, buf, colorIndex, scale) {
  const big = p => (scale === 1 ? p : p.map(v => v * scale));
  const ext = name.split('.').pop().toLowerCase(), base = name.replace(/\.[^.]+$/, '');
  if (ext === 'stl') return [place(base, MeshData.fromSoup(big(new STLLoader().parse(buf).attributes.position.array)))];
  if (ext === 'obj') {
    const out = [];
    new OBJLoader().parse(new TextDecoder().decode(buf)).traverse(o => {
      if (!o.isMesh) return;
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, p = g.attributes.position.array, c = g.attributes.color;
      let col = null;
      if (c) { col = new Uint8Array(p.length / 9); const k = new THREE.Color(); for (let t = 0; t < col.length; t++) col[t] = colorIndex('#' + k.fromBufferAttribute(c, t * 3).getHexString()); }
      out.push(place(o.name || base, MeshData.fromSoup(big(p), col)));
    });
    return out;
  }
  if (ext === '3mf') return read3MF(buf, base, colorIndex);
  throw refuse(`Formato .${ext} não suportado. Use STL, OBJ ou 3MF.`, 'Formato não suportado.');
}

function place(name, data, m = new THREE.Matrix4()) {
  if (!data.nt) throw refuse(`"${name}" não tem triângulos.`, 'Arquivo vazio, sem nenhuma forma 3D.');
  const r = data.transformed(m);
  return { name, data: r.data, center: r.center };
}

const kids = el => (el ? [...el.children] : []);
const all = (el, tag) => el.getElementsByTagNameNS('*', tag);
const matrix = s => {
  const m = new THREE.Matrix4(); if (!s) return m;
  const v = s.trim().split(/\s+/).map(Number);
  return m.set(v[0], v[3], v[6], v[9], v[1], v[4], v[7], v[10], v[2], v[5], v[8], v[11], 0, 0, 0, 1);
};

// Código de pintura do Bambu/Orca: devolve o filamento que ocupa a maior parte do triângulo
function paintCode(str) {
  let i = str.length - 1; const area = new Map(); let split = false;
  const nib = () => parseInt(str[i--] || '0', 16);
  const walk = a => {
    const c = nib(), sides = c & 3;
    if (sides) { split = true; for (let k = 0; k <= sides; k++) walk(a / (sides + 1)); return; }
    let s = c >> 2; if (s === 3) { let n; while ((n = nib()) === 15 && i >= 0) s += 15; s += n; }
    area.set(s, (area.get(s) || 0) + a);
  };
  walk(1);
  return { state: [...area].sort((a, b) => b[1] - a[1])[0][0], split };
}

// Cores para um 3MF que usa filamentos mas não diz a cor deles
const SPARE = ['#f4f4f2', '#1c1c1e', '#8a9199', '#c9ced3', '#d62828', '#f3722c', '#f9c22e', '#d4a531', '#3aa655', '#17633a', '#4cb8e8', '#1f4fa8', '#7a3fa0', '#f08cb4', '#7b4a2d', '#e9c9a4'];
function read3MF(buf, base, colorIndex) {
  const zip = unzipSync(new Uint8Array(buf), { filter: sized(f => /\.model$/i.test(f.name) || /^Metadata\/(project|model)_settings\.config$/.test(f.name)) });
  // Uma letra invisível num nome invalida o arquivo inteiro: tira e lê de novo. Um modelo sem o final está cortado.
  const parse = s => new DOMParser().parseFromString(s, 'application/xml'), broken = d => d.getElementsByTagName('parsererror').length > 0;
  const docs = {}, xml = (s, whole) => { let d = parse(s); if (broken(d)) d = parse(s = unseen(s)); if (whole && broken(d) && !/<\/(\w+:)?model>\s*$/.test(s)) throw new Error('3MF cortado'); return d; };
  for (const f in zip) if (/\.model$/i.test(f)) docs[f.toLowerCase()] = xml(strFromU8(zip[f]), true);
  const root = docs['3d/3dmodel.model'] || Object.values(docs)[0];
  if (!root) throw new Notice('Este 3MF não tem modelo 3D dentro.');
  const unit = { micron: .001, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1000 }[root.documentElement.getAttribute('unit')] || 1, toMm = new THREE.Matrix4().makeScale(unit, unit, unit), fromMm = toMm.clone().invert();

  // Filamentos e peças do Bambu Studio
  let filaments = []; const parts = {}, extruder = {}, names = {};
  try { filaments = JSON.parse(strFromU8(zip['Metadata/project_settings.config'])).filament_colour || []; } catch {}
  if (zip['Metadata/model_settings.config']) for (const o of all(xml(strFromU8(zip['Metadata/model_settings.config'])), 'object')) {
    const meta = el => Object.fromEntries(kids(el).filter(k => k.localName === 'metadata').map(k => [k.getAttribute('key'), k.getAttribute('value')]));
    const id = o.getAttribute('id'), mo = meta(o); extruder[id] = +mo.extruder || 1; names[id] = mo.name;
    for (const p of kids(o)) if (p.localName === 'part') { const mp = meta(p); parts[id + '/' + p.getAttribute('id')] = { type: p.getAttribute('subtype'), ext: +mp.extruder || 0, name: mp.name }; }
  }
  const filColor = n => colorIndex(String(filaments[n - 1] || SPARE[(n - 1) % SPARE.length]).slice(0, 7));

  const index = {}; // arquivo -> { objetos, cores }
  const load = f => {
    if (index[f]) return index[f];
    const doc = docs[f], r = { obj: {}, colors: {} };
    if (!doc) return (index[f] = r);
    for (const g of [...all(doc, 'colorgroup'), ...all(doc, 'basematerials')])
      r.colors[g.getAttribute('id')] = kids(g).map(k => colorIndex((k.getAttribute('color') || k.getAttribute('displaycolor') || '#CCCCCC').slice(0, 7)));
    for (const o of all(doc, 'object')) r.obj[o.getAttribute('id')] = o;
    return (index[f] = r);
  };

  const out = []; let simplified = false, visits = 0, tris = 0; // um arquivo pequeno pode repetir a mesma peça milhões de vezes
  const many = () => { throw new Notice('Este arquivo tem peças ou triângulos demais para o BrushForge-3D.'); };
  const visit = (file, id, m, top) => {
    if (++visits > 20000 || out.length >= 5000) many();
    const f = load(file), el = f.obj[id]; if (!el) return;
    const comps = kids(el).find(k => k.localName === 'components'), mesh = kids(el).find(k => k.localName === 'mesh');
    for (const c of kids(comps)) {
      const path = c.getAttributeNS('http://schemas.microsoft.com/3dmanufacturing/production/2015/06', 'path') || c.getAttribute('p:path');
      visit(path ? path.replace(/^\//, '').toLowerCase() : file, c.getAttribute('objectid'), m.clone().multiply(matrix(c.getAttribute('transform'))), top);
    }
    if (!mesh) return;
    const part = parts[top + '/' + id] || {};
    if (/modifier|support/.test(part.type || '')) return;
    const pos = [], tri = [], col = [], pid = el.getAttribute('pid'), own = f.colors[pid]?.[+el.getAttribute('pindex') || 0];
    const ext = part.ext || extruder[top], color = own ?? (ext ? filColor(ext) : undefined);
    for (let v = all(mesh, 'vertices')[0].firstElementChild; v; v = v.nextElementSibling) pos.push(v.getAttribute('x') * unit, v.getAttribute('y') * unit, v.getAttribute('z') * unit);
    for (let t = all(mesh, 'triangles')[0].firstElementChild; t; t = t.nextElementSibling) {
      tri.push(+t.getAttribute('v1'), +t.getAttribute('v2'), +t.getAttribute('v3'));
      const p1 = t.getAttribute('p1'), code = t.getAttribute('paint_color') || t.getAttribute('slic3rpe:mmu_segmentation');
      let c = BASE;
      if (p1 !== null) c = f.colors[t.getAttribute('pid') || pid]?.[+p1] ?? BASE;
      else if (code) { const k = paintCode(code); if (k.split) simplified = true; if (k.state) c = filColor(k.state); }
      col.push(c === color ? BASE : c);
    }
    if ((tris += col.length) > 2e7) many();
    const o = place(part.name || el.getAttribute('name') || names[top] || base, MeshData.fromIndexed(pos, tri, col), toMm.clone().multiply(m).multiply(fromMm)); // os pontos já estão em mm
    out.push({ ...o, color, hole: part.type === 'negative_part' });
  };
  const rootName = Object.keys(docs).find(k => docs[k] === root);
  for (const it of all(root, 'item')) {
    const id = it.getAttribute('objectid'), path = it.getAttribute('p:path');
    visit(path ? path.replace(/^\//, '').toLowerCase() : rootName, id, matrix(it.getAttribute('transform')), id);
  }
  if (!out.length) throw new Notice('Não encontrei nenhuma peça neste 3MF.');
  out.simplified = simplified; out.meters = unit === 1000;
  return out;
}

export function writeSTL(objs) {
  const n = objs.reduce((s, o) => s + o.data.nt, 0), buf = new ArrayBuffer(84 + n * 50), v = new DataView(buf), nm = [0, 0, 0];
  v.setUint32(80, n, true); let at = 84;
  for (const { data: d, pos } of objs) for (let t = 0; t < d.nt; t++, at += 50) {
    d.normal(t, nm); nm.forEach((x, k) => v.setFloat32(at + k * 4, x, true));
    for (let j = 0; j < 9; j++) v.setFloat32(at + 12 + j * 4, d.pos[d.tri[t * 3 + ((j / 3) | 0)] * 3 + j % 3] + pos[j % 3], true);
  }
  return new Uint8Array(buf);
}

const esc = s => unseen(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function usedColors(objs) {
  const s = new Set();
  for (const o of objs) { s.add(o.base); for (let t = 0; t < o.data.nt; t++) if (o.data.col[t] !== BASE) s.add(o.data.col[t]); }
  return [...s].sort((a, b) => a - b);
}

const code = i => (i === 0 ? '4' : i === 1 ? '8' : ((i - 2) % 15).toString(16).toUpperCase() + 'F'.repeat(Math.floor((i - 2) / 15)) + 'C'); // filamento i+1, no código de pintura do Bambu Studio (…EC, 0FC, 1FC…)
export function write3MF(objs, palette, bed) {
  const used = usedColors(objs), slot = new Map(used.map((c, i) => [c, i]));
  const x = [`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02">
<metadata name="Application">BrushForge-3D</metadata>
<resources>
<m:colorgroup id="1">${used.map(c => `<m:color color="${palette[c].toUpperCase()}FF"/>`).join('')}</m:colorgroup>
`];
  let cfg = '<?xml version="1.0" encoding="UTF-8"?>\n<config>\n';
  // Um item que não toca a mesa (uma palavra em relevo, por exemplo) vai como parte da peça em que encosta; solto, o Bambu Studio o desceria para a mesa
  const boxes = objs.map(o => { const b = o.data.bounds(); return { lo: b.min.map((v, k) => v + o.pos[k]), hi: b.max.map((v, k) => v + o.pos[k]) }; }), up = objs.map((_, i) => i), root = i => { while (up[i] !== i) i = up[i]; return i; };
  const size = b => b.hi.reduce((a, v, k) => a * (v - b.lo[k]), 1), touch = (a, b) => [0, 1, 2].every(k => a.lo[k] <= b.hi[k] + .05 && b.lo[k] <= a.hi[k] + .05);
  boxes.forEach((b, i) => { if (b.lo[2] < .01) return; const h = boxes.map((_, k) => k).filter(k => k !== i && root(k) !== root(i) && touch(b, boxes[k])).sort((x, y) => boxes[x].lo[2] - boxes[y].lo[2] || size(boxes[y]) - size(boxes[x]))[0]; if (h !== undefined) up[root(i)] = root(h); });
  const groups = objs.map((_, i) => i).filter(i => root(i) === i).map(i => objs.map((_, k) => k).filter(k => root(k) === i)), grouped = new Set(groups.filter(g => g.length > 1).flat());
  objs.forEach((o, i) => {
    const d = o.data, id = i + 2, base = slot.get(o.base);
    x.push(`<object id="${id}" type="model" name="${esc(o.name)}" pid="1" pindex="${base}"><mesh><vertices>\n`);
    for (let v = 0; v < d.nv * 3; v += 3) x.push(`<vertex x="${+d.pos[v].toFixed(5)}" y="${+d.pos[v + 1].toFixed(5)}" z="${+d.pos[v + 2].toFixed(5)}"/>\n`);
    x.push('</vertices><triangles>\n');
    for (let t = 0; t < d.nt; t++) {
      const c = d.col[t] === BASE ? base : slot.get(d.col[t]);
      x.push(`<triangle v1="${d.tri[t * 3]}" v2="${d.tri[t * 3 + 1]}" v3="${d.tri[t * 3 + 2]}"${c === base ? '' : ` pid="1" p1="${c}" paint_color="${code(c)}"`}/>\n`);
    }
    x.push('</triangles></mesh></object>\n');
    if (!grouped.has(i)) cfg += `<object id="${id}"><metadata key="name" value="${esc(o.name)}"/><metadata key="extruder" value="${base + 1}"/></object>\n`;
  });
  const at = p => `1 0 0 0 1 0 0 0 1 ${p.map(v => +v.toFixed(5)).join(' ')}`, items = [];
  groups.forEach((g, n) => {
    const h = objs[root(g[0])]; let id = g[0] + 2;
    if (g.length > 1) {
      id = objs.length + 2 + n; x.push(`<object id="${id}" type="model" name="${esc(h.name)}"><components>${g.map(k => `<component objectid="${k + 2}" transform="${at(objs[k].pos.map((v, j) => v - h.pos[j]))}"/>`).join('')}</components></object>\n`);
      cfg += `<object id="${id}"><metadata key="name" value="${esc(h.name)}"/><metadata key="extruder" value="${slot.get(h.base) + 1}"/>${g.map(k => `<part id="${k + 2}" subtype="normal_part"><metadata key="name" value="${esc(objs[k].name)}"/><metadata key="extruder" value="${slot.get(objs[k].base) + 1}"/></part>`).join('')}</object>\n`;
    }
    items.push(`<item objectid="${id}" transform="${at([h.pos[0] + bed[0] / 2, h.pos[1] + bed[1] / 2, h.pos[2]])}"/>\n`);
  });
  x.push('</resources>\n<build>\n', ...items);
  x.push('</build>\n</model>');
  return zipSync({
    '[Content_Types].xml': strToU8('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="text/xml"/></Types>'),
    '_rels/.rels': strToU8('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'),
    '3D/3dmodel.model': strToU8(x.join('')),
    'Metadata/model_settings.config': strToU8(cfg + '</config>'),
  }, { level: 4 });
}

// Enfeite giratório: projeto do Bambu Studio já com a A1, as configurações de impressão e a foto. É uma peça só; as cores pintadas nela viram filamentos.
export function writeA1(name, d, base, palette, settings, big, small) {
  const used = [...new Set([base, ...d.col].filter(c => c !== BASE))], hex = used.map(c => palette[c]), slot = new Map(used.map((c, i) => [c, i])), N = used.length;
  if (N > 1) { // no a1.json, tudo o que vem antes de "pre_start_fan_time" é do filamento: um valor para cada
    settings = { ...settings }; for (const k of Object.keys(settings)) { if (Array.isArray(settings[k]) && settings[k].length === 1) settings[k] = used.map(() => settings[k][0]); if (k === 'pre_start_fan_time') break; }
    const light = h => [.3, .59, .11].reduce((s, f, k) => s + f * parseInt(h.slice(k * 2 + 1, k * 2 + 3), 16) / 255, 0), [first, , last] = settings.different_settings_to_system;
    Object.assign(settings, { filament_ids: used.map(() => settings.filament_ids[0]), filament_self_index: used.map((_, i) => String(i + 1)), different_settings_to_system: [first, ...used.map(() => ''), last], inherits_group: ['', ...used.map(() => ''), ''], wipe_tower_x: ['15'], wipe_tower_y: ['200'],
      flush_volumes_matrix: hex.flatMap((a, i) => hex.map((b, k) => (i === k ? '0' : String(Math.round(150 + 420 * Math.max(0, light(b) - light(a))))))), flush_volumes_vector: used.flatMap(() => ['140', '140']) }); // clarear gasta mais filamento na limpeza que escurecer
  }
  const x = [`<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021">\n<metadata name="Application">BambuStudio-${settings.version}</metadata>\n<metadata name="BambuStudio:3mfVersion">1</metadata>\n<metadata name="Title">${esc(name)}</metadata>\n<metadata name="Description">BrushForge-3D</metadata>\n<resources>\n<object id="1" type="model"><mesh><vertices>\n`];
  for (let v = 0; v < d.nv * 3; v += 3) x.push(`<vertex x="${+d.pos[v].toFixed(5)}" y="${+d.pos[v + 1].toFixed(5)}" z="${+d.pos[v + 2].toFixed(5)}"/>\n`);
  x.push('</vertices><triangles>\n'); for (let t = 0; t < d.nt; t++) x.push(`<triangle v1="${d.tri[t * 3]}" v2="${d.tri[t * 3 + 1]}" v3="${d.tri[t * 3 + 2]}"${d.col[t] === BASE || d.col[t] === base ? '' : ` paint_color="${code(slot.get(d.col[t]))}"`}/>\n`);
  const b = d.bounds(), at = [128 - (b.min[0] + b.max[0]) / 2, 128 - (b.min[1] + b.max[1]) / 2, -b.min[2]].map(v => +v.toFixed(5)).join(' '); // centro da mesa de 256 mm
  x.push(`</triangles></mesh></object>\n</resources>\n<build>\n<item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${at}" printable="1"/>\n</build>\n</model>`);
  const meta = (k, v) => `<metadata key="${k}" value="${v}"/>`, rel = (id, to, type) => `<Relationship Target="/${to}" Id="${id}" Type="${type}"/>`, xml = '<?xml version="1.0" encoding="UTF-8"?>\n', thumb = 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail';
  return zipSync({
    '[Content_Types].xml': strToU8(xml + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="config" ContentType="text/xml"/></Types>'),
    '_rels/.rels': strToU8(xml + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rel('rel-1', '3D/3dmodel.model', 'http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel')}${rel('rel-2', 'Metadata/plate_1.png', thumb)}${rel('rel-4', 'Metadata/plate_1.png', 'http://schemas.bambulab.com/package/2021/cover-thumbnail-middle')}${rel('rel-5', 'Metadata/plate_1_small.png', 'http://schemas.bambulab.com/package/2021/cover-thumbnail-small')}</Relationships>`),
    '3D/3dmodel.model': strToU8(x.join('')),
    'Metadata/project_settings.config': strToU8(JSON.stringify({ ...settings, filament_colour: hex.map(v => v.toUpperCase()) }, null, 1)),
    'Metadata/model_settings.config': strToU8(`${xml}<config>\n<object id="1">${meta('name', esc(name))}${meta('extruder', 1)}</object>\n<plate>${meta('plater_id', 1)}${meta('plater_name', '')}${meta('locked', 'false')}${meta('thumbnail_file', 'Metadata/plate_1.png')}<model_instance>${meta('object_id', 1)}${meta('instance_id', 0)}</model_instance></plate>\n</config>`),
    'Metadata/plate_1.png': [big, { level: 0 }], 'Metadata/plate_1_small.png': [small, { level: 0 }],
  }, { level: 6 });
}
