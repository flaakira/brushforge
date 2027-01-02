// Abas da direita: Imagem em 3D e Conferir impressão, e também copiar e colar. Os cálculos estão em image.js, print.js, shots.js e no fim de solid.js.
import { hidden } from './hidden.js';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { Notice } from './mesh.js';
import { combine, colorLayers, sheetSolid, touching } from './solid.js';
import { ink } from './gyro.js';
import { loadImage, flatten, contour, without, toHex, far } from './image.js';
import { model, plans, sheet, islands, hang, pad, bold, halve } from './print.js';
import { tr } from './i18n.js';
import { gyroPanel } from './gyrolab.js';
import { inkWindow, TONES } from './inks.js';
import { pickColor, pickHeight } from './pick.js';
import { photograph, soupOf, beyond, rims } from './shots.js';

const mem = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* sem espaço ou bloqueado: segue sem lembrar */ } } };

// Medida da parede mais fina, sem contar lascas: precisa somar pelo menos 0,5 mm²
const slim = l => { let a = 0; return l.sort((p, q) => p[0] - q[0]).find(w => (a += w[1]) >= .5)[0]; };
export function startLab(A) {
  const { $, el, run, step, op, add, bounds, apply, move, selected, live, toast, setTool, fit, colorIndex, cutPiece, scene, draw, triInfo } = A;
  const box = el('aside', { id: 'labbox', hidden: true }); $('#checks').before(box); // aba na lateral direita, como as outras
  let open = null, leave = null, api = {};
  const cfg = { img: { n: 4, bg: 'out', size: 80, h: 3, levels: [], up: 'flat', plate: 0, one: true, style: 'colors', level: 5, edge: 0, white: 2.4, black: .6, loop: 'no', hole: 5, spot: null, loopInk: 'black', faces: 'front', line: 1.6, trace: mem.get('paint3dTrace') === 'own' ? 'own' : 'even' } };
  const SHEET = 'paint3dSheet'; try { const k = JSON.parse(mem.get(SHEET)) || {}, ok = v => Number.isFinite(v) && v >= .2 && v <= 100; if (k.style === 'sheet') cfg.img.style = 'sheet'; if (ok(k.white)) cfg.img.white = k.white; if (ok(k.black)) cfg.img.black = k.black; } catch { /* vale o padrão */ } // último estilo e alturas usados
  const keepSheet = () => { const { style, white, black } = cfg.img; mem.set(SHEET, JSON.stringify({ style, white, black })); };
  // ── Peças da tela ──
  const num = (o, k, label, unit, min, max, st, after) => { const i = el('input', { type: 'number', min, max, step: st, value: o[k], onchange: () => { const v = +i.value; o[k] = i.value !== '' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : o[k]; i.value = o[k]; after?.(); } }); return el('label', {}, el('span', { textContent: label }), i, el('i', { textContent: unit })); };
  const list = (o, k, label, items, after) => { const s = el('select', { onchange: () => { o[k] = s.value; after?.(); } }, ...items.map(([v, n]) => el('option', { value: v, textContent: n }))); s.value = o[k]; return el('label', {}, el('span', { textContent: label }), s); };
  const tick = (o, k, label) => el('label', { className: 'chk' }, el('input', { type: 'checkbox', checked: o[k], onchange: e => { o[k] = e.target.checked; } }), ' ' + label);
  const go = (text, fn, cls = 'primary') => el('button', { className: cls, textContent: text, onclick: fn }), note = t => el('p', { textContent: t });
  // Mesa apertada: recolhe Etapas aplicadas (e depois a conferência) enquanto houver aba nova aberta; ao fechar, volta como estava
  const squeezed = new Set();
  function room(by) { // by: a aba que acabou de abrir
    const using = e => !e.hidden && !e.classList.contains('mini'); if (by && innerWidth < 700) { const other = by === box ? $('#checks') : box; if (using(other)) { if (other === box) { box.classList.add('mini'); press(); } else tuck(); } }
    A.tight(innerWidth < 700 && (using(box) || using($('#checks')))); // no celular só cabe um painel aberto
    if (box.hidden && $('#checks').hidden) { squeezed.forEach(e => e.classList.remove('mini')); squeezed.clear(); return; }
    for (const e of [$('#hist'), ...(box.hidden || box.classList.contains('mini') ? [] : [$('#checks')])]) if ($('#view').clientWidth < 440 && !e.hidden && !e.classList.contains('mini')) { e.classList.add('mini'); squeezed.add(e); }
  }
  const press = () => document.querySelectorAll('[data-lab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lab === open && !box.classList.contains('mini')));
  const fold = on => { box.classList.toggle('mini', on); press(); room(on ? null : box); };
  function show(key) {
    if (key && key === open && box.classList.contains('mini')) return fold(false); // recolhida: o botão do topo abre de novo
    leave?.(); leave = null; if (key === open || !key) key = null; open = key; box.hidden = !key; box.classList.remove('mini'); press(); if (!key) return room();
    const [name, , build] = TOOLS[key]; box.replaceChildren(el('button', { className: 'mini-open', title: 'Abrir o painel', onclick: () => fold(false) }, el('b', { textContent: '«' }), el('span', { textContent: name })), el('div', { className: 'checkhead' }, el('h3', { textContent: name }), el('button', { textContent: '»', title: 'Recolher o painel', ariaLabel: 'Recolher o painel', onclick: () => fold(true) }), el('button', { textContent: '×', title: 'Fechar', ariaLabel: 'Fechar', onclick: () => show(null) })), ...build()); box.dataset.open = key; box.setAttribute('aria-label', name); box.scrollTop = 0; room(box);
  }
  // Põe peças novas ao lado do que já existe, encostadas na mesa. items: { name, data, base }
  function placeAll(label, items) {
    const l = items.map(x => { const t = x.data.transformed(new THREE.Matrix4()); return { name: x.name, data: t.data, pos: t.center, base: x.base, frame: new THREE.Matrix4() }; }), b = bounds(l), c = b.getCenter(new THREE.Vector3()), at = A.objs.length ? bounds(A.objs).max.x + 5 + (b.max.x - b.min.x) / 2 : 0;
    apply(l, move(at - c.x, -c.y, -b.min.z)); step(label, () => { A.sel = new Set(l.map(o => add(o.name, o.data, [...o.pos], { base: o.base, frame: o.frame }).id)); }); setTool('select'); fit();
  }
  const join = async (items, name) => { const d = await combine(items.map(x => ({ name, data: x.data, pos: [0, 0, 0], base: x.base })), []); return [{ name, data: d, base: items[0].base }]; };

  // ── 1. Imagem vira peça ──
  // off: cores vazadas; wiped: partes apagadas na prévia (para desfazer); rounds: grupos de 3 modelos já gerados; made: o que esta imagem pôs na mesa
  let pic = null, flat = null, picName = '', off = new Set(), wiped = [], rounds = [], seen = 0, made = null, chosen = -1, dyed = [], lines = null, rubbed = []; /* chosen: a cor clicada; dyed: [cor da imagem, cor escolhida no lugar] */ // lines e rubbed: as linhas do estilo com fundo branco, e o que foi apagado nelas
  const sameSpot = l => l.every(o => o.frame.elements.every((v, i) => Math.abs(v - l[0].frame.elements[i]) < 1e-6));
  const onTable = () => { const l = made ? live(made.ids) : []; return made && l.length === made.ids.length && l.every(o => made.nt.includes(o.data.nt)) && sameSpot(l) ? l : null; }; // continua na mesa e não foi cortada nem combinada
  function put(items, kind, label) { // troca a peça que esta imagem já tinha posto na mesa, no mesmo lugar; se ela mudou, cria outra ao lado
    const old = onTable(); if (!old) placeAll(label, items); else {
      const ids = [...made.ids]; step(label, () => { const l = live(ids); if (l.length !== ids.length) return false; const F = l[0].frame; A.objs = A.objs.filter(o => !ids.includes(o.id)); A.sel = new Set(items.map((x, i) => { const t = x.data.transformed(F); return add(x.name, t.data, t.center, { base: x.base, frame: F.clone(), ...(i ? {} : { id: ids[0] }) }).id; })); }); setTool('select');
    }
    if (!old || made.kind !== kind) A.fit(); const l = A.objs.filter(o => A.sel.has(o.id)); made = { ids: l.map(o => o.id), nt: l.map(o => o.data.nt), kind };
  }
  const SIDES = { t: -Math.PI / 2, l: Math.PI, r: 0, b: Math.PI / 2 }, turn = () => SIDES[cfg.img.loop] ?? SIDES.t, free = () => (cfg.img.loop === 'free' ? cfg.img.spot : null); // lado da argola para chaveiro
  const scaleOf = map => { let x0 = map.w, x1 = 0, y0 = map.h, y1 = 0; map.label.forEach((k, i) => { if (k < 0) return; const x = i % map.w, y = Math.floor(i / map.w); x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); }); return x1 > x0 ? cfg.img.size / Math.max(x1 - x0, y1 - y0) : 0; }; // mm por pixel
  function looped(map, mm, up) { // mapa de cores com a argola, na cor da parte em que ela encosta
    const H = cfg.img.loop !== 'no' && mm ? hang(Uint8Array.from(map.label, k => (k < 0 ? 0 : 1)), map.w, map.h, 1 / mm, cfg.img.hole, turn(), free()) : null; if (!H) return { map, H: null }; const label = pad(map.label, map.w, map.h, H.p, -1), k = up === 'steps' ? map.tall.indexOf(Math.max(...map.tall)) : map.label[H.touch]; H.ring.forEach((v, i) => { if (v) label[i] = k; }); return { map: { ...map, w: H.w, h: H.h, label }, H };
  }
  async function solidOf(map, plate, up, holes) { // mapa de cores → peças 3D
    const c = cfg.img, mm = scaleOf(map); if (!mm) throw new Notice('Não sobrou nada para criar. Traga de volta alguma cor.');
    const L = looped(map, mm, up); if (L.H) { map = L.map; const all = holes ? pad(holes.label, holes.w, holes.h, L.H.p, -1) : new Int8Array(map.w * map.h).fill(-1); if (plate) L.H.hole.forEach((v, i) => { if (v) all[i] = 0; }); holes = holes || plate ? { ...map, label: all } : null; }
    const r = await colorLayers(map.colors.map((_, k) => contour(map, k, mm)), map.colors.map((_, k) => (up === 'steps' ? map.tall[k] : c.h)), plate, 2, .3, holes ? contour(holes, 0, mm) : []), hex = map.colors.map(toHex);
    let items = r.layers.map((data, k) => data && { name: `${picName} ${hex[k]}`, data, hex: hex[k] }).filter(Boolean); if (!items.length) throw new Notice('Os desenhos ficaram pequenos demais. Aumente o tamanho.');
    if (r.plate) items.push({ name: `${picName} ${tr('placa')}`, data: r.plate, hex: items[0].hex }); for (const x of items) x.base = colorIndex(x.hex); if (c.one && items.length > 1) items = await join(items, picName); else if (items.length === 1) items[0].name = picName; return items;
  }
  // Modelos que a pessoa mais usa: um voto por imagem (o último modelo escolhido). m: letra do modelo, r: variação
  const VOTES = 'paint3dModels'; let voted = false;
  const votes = () => { try { const l = JSON.parse(mem.get(VOTES)); return Array.isArray(l) ? l.filter(v => v && ['A', 'B', 'C'].includes(v.m) && Number.isInteger(v.r) && v.r >= 0) : []; } catch { return []; } };
  const vote = (m, r) => { const l = votes(); if (voted) l.pop(); l.push({ m, r }); voted = true; mem.set(VOTES, JSON.stringify(l.slice(-60))); };
  const most = l => { const n = new Map(); l.forEach((v, i) => { const q = n.get(v) || [0, 0]; n.set(v, [q[0] + 1, i]); }); return [...n].sort((a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1]).map(q => q[0]); }; // do mais usado ao menos usado; empate: o mais recente
  function suggest(round, width) { // cada modelo começa pela variação preferida e depois segue as outras, sem repetir
    const l = votes(), order = [...new Set([...most(l.map(v => v.m)), 'A', 'B', 'C'])];
    return order.map((m, i) => { const fav = most(l.filter(v => v.m === m).map(v => v.r))[0] ?? 0, r = !round ? fav : round <= fav ? round - 1 : round; return { ...plans(r, width).find(p => p.name[0] === m), r, uses: i ? 0 : l.filter(v => v.m === m).length }; });
  }
  function imagePanel() {
    const c = cfg.img, cv = el('canvas', { width: 1, height: 1, title: 'Clique numa parte para apagar' }), chips = el('div', { className: 'chips holes' }), dye = el('div', { className: 'dye', hidden: true }), info = note(''), make = go('Criar peça 3D', () => run(build)), sheeted = () => c.style === 'sheet', back = go('Desfazer o que apaguei', () => { if (sheeted()) lines.M = rubbed.pop(); else flat.label = wiped.pop(); changed(); }, ''), file = el('input', { type: 'file', accept: '.png,.jpg,.jpeg,.webp,.svg', hidden: true, onchange: e => { const f = e.target.files[0]; e.target.value = ''; if (f) run(() => read(f)); } });
    const cards = el('div', { className: 'cards' }), nav = el('div', { className: 'trio' }), gen = go('Gerar 3 modelos', () => run(more)); gen.classList.add('gen');
    leave = () => box.classList.remove('wide');
    const paint = (canvas, map, tint) => { canvas.width = map.w; canvas.height = map.h; const g = canvas.getContext('2d'), im = g.createImageData(map.w, map.h); map.label.forEach((k, i) => { if (k >= 0) { im.data.set(tint?.[i] ? [255, 120, 20] : map.colors[k], i * 4); im.data[i * 4 + 3] = 255; } }); g.putImageData(im, 0, 0); };
    // Fundo branco com as linhas por cima: desenho pronto no tamanho pedido. mm: tamanho de um pixel
    const artOf = () => { if (!lines) return null; const long = (m, w) => { let a = w, b = -1, d = 1e9, e = -1; for (let i = 0; i < m.length; i++) if (m[i]) { const x = i % w, y = (i - x) / w; if (x < a) a = x; if (x > b) b = x; if (y < d) d = y; if (y > e) e = y; } return Math.max(b - a, e - d) + 1; }, n = long(lines.M, lines.w), s = n > 0 && sheet(lines, n / Math.max(c.size * .5, c.size - 2 * c.edge - .3), c.edge); if (!s) return s; const mm = c.size / long(s.B, s.w), H = c.loop !== 'no' && hang(s.B, s.w, s.h, 1 / mm, c.hole, turn(), free()); if (!H) return { ...s, mm };
      const B = pad(s.B, s.w, s.h, H.p), L = pad(s.L, s.w, s.h, H.p), dark = c.loopInk === 'black'; H.ring.forEach((v, i) => { if (v) { B[i] = 1; if (dark) L[i] = 1; } }); return { ...s, w: H.w, h: H.h, pad: s.pad + H.p, B, L, mm, H, tall: dark ? null : H.ring }; };
    let kept = null; const shown = () => { const m = without(flat, off), mm = scaleOf(m), key = [c.size, ...off].join(); if (kept?.from !== flat.label || kept.key !== key) kept = { from: flat.label, key, label: mm ? bold(m, 1 / mm).label : m.label }; return { ...m, label: kept.label }; }; // as cores que ficaram, com os traços finos na largura que a impressora consegue
    let grip = null; // argola na prévia, em pixels dela
    const drawSheet = () => {
      const s = artOf(); make.disabled = !s; back.hidden = !rubbed.length; chips.replaceChildren(); drawCards(); if (!s) { cv.width = cv.height = 1; info.textContent = pic ? 'Não encontrei linhas. Aumente “Quanto do desenho entra”.' : ''; return; } const all = { w: s.w, h: s.h, colors: [[255, 255, 255], [27, 27, 27], [165, 172, 182]], label: Int8Array.from(s.B, (v, i) => (!v ? -1 : s.L[i] ? 1 : s.B[i - 2] && s.B[i + 2] && s.B[i - 2 * s.w] && s.B[i + 2 * s.w] ? 0 : 2)) }; let x0 = s.w, x1 = 0, y0 = s.h, y1 = 0; s.B.forEach((v, i) => { if (!v) return; const x = i % s.w, y = Math.floor(i / s.w); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
      x0 = Math.max(0, x0 - 8); y0 = Math.max(0, y0 - 8); const w = Math.min(s.w, x1 + 9) - x0, h = Math.min(s.h, y1 + 9) - y0, label = new Int8Array(w * h); for (let y = 0; y < h; y++) label.set(all.label.subarray((y + y0) * s.w + x0, (y + y0) * s.w + x0 + w), y * w); cv.from = [x0 - s.pad, y0 - s.pad]; grip = s.H && { ...s.H, x: s.H.x - x0, y: s.H.y - y0, mx: s.H.mx - x0, my: s.H.my - y0, mm: s.mm }; // só a parte com desenho
      paint(cv, { ...all, w, h, label }); info.textContent = 'O fundo segura tudo, então nada fica solto. Clique numa linha para apagar.';
    };
    // Cor clicada: troca por outra, vaza ou volta à da imagem
    const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), dyeOf = k => dyed.find(d => d[0] === flat.own[k]);
    function tint(k, hex) { const d = dyeOf(k); dyed = dyed.filter(x => x !== d); if (hex && hex !== toHex(flat.own[k])) dyed.push([flat.own[k], rgb(hex)]); flat.colors[k] = dyeOf(k)?.[1] || flat.own[k]; }
    const mixer = el('button', { type: 'button', className: 'mixer', ariaLabel: 'Trocar por outra cor', onclick: async () => { if (!flat || chosen < 0 || A.busy) return; const k = chosen, was = dyeOf(k) ? toHex(flat.colors[k]) : null, v = await pickColor(toHex(flat.colors[k]), h => { tint(k, h); draw(); }); if (v === null) { tint(k, was); return draw(); } if (v === (was || toHex(flat.own[k]))) return; tint(k, v); changed(); } }), mixing = el('label', {}, el('span', { textContent: 'Trocar por outra cor' }), mixer), ready0 = el('div', { className: 'chips' }), hollow = go('', () => { if (A.busy) return; const k = chosen; if (off.has(k)) off.delete(k); else if (off.size + 1 < flat.colors.length) off.add(k); else return toast('Pelo menos uma cor precisa ficar.', true); changed(); }, ''), undye = go('Voltar à cor original', () => { if (A.busy) return; tint(chosen, null); changed(); }, ''); dye.append(mixing, ready0, hollow, undye);
    function drawDye() {
      const k = chosen, gone = off.has(k); dye.hidden = sheeted() || !flat || k < 0 || k >= flat.colors.length; if (dye.hidden) return; const now = toHex(flat.colors[k]); mixer.style.background = now;
      mixing.hidden = ready0.hidden = gone; undye.hidden = gone || !dyeOf(k); hollow.textContent = gone ? 'Trazer esta cor de volta' : 'Vazar esta cor';
      ready0.replaceChildren(...A.shown().map(i => { const h = A.palette[i], b = el('button', { title: `Usar a cor ${h}`, ariaLabel: `Usar a cor ${h}`, onclick: () => { if (A.busy) return; tint(chosen, h); changed(); } }); b.style.background = h; return b; }));
    }
    // Cada cor num degrau. flat.steps: os níveis, do mais baixo ao mais alto, cada um com as suas cores; c.levels: quantos mm cada nível soma (sem escolha, a altura dividida por igual). Nenhum nível tem menos de LEAST: com 0 mm não haveria nada para imprimir
    const mm2 = v => +v.toFixed(2), stepped = () => c.up === 'steps' && !sheeted() && !!flat;
    function carry(old, now) { // cores refeitas: cada uma fica no lugar da antiga mais parecida
      const left = now.colors.map((_, k) => k); if (!old?.steps) return left.map(k => [k]); const slots = old.steps.flat().map(k => old.colors[k]), out = slots.map(() => -1);
      while (left.length && out.includes(-1)) { let best = null, low = Infinity; slots.forEach((q, i) => { if (out[i] < 0) for (const k of left) { const d = far(q, now.colors[k]); if (d < low) { low = d; best = [i, k]; } } }); out[best[0]] = best[1]; left.splice(left.indexOf(best[1]), 1); } let i = 0; return [...old.steps.map(s => s.map(() => out[i++]).filter(k => k >= 0)).filter(s => s.length), ...left.map(k => [k])];
    }
    const LEAST = .2, ladder = () => { const ls = flat.steps.map((s, at) => ({ from: at, ks: s.filter(k => !off.has(k)) })).filter(x => x.ks.length), each = Math.max(LEAST, mm2(Math.round(c.h / ls.length / .2) * .2)); let at = 0; return ls.map((x, i) => { const mm = Math.max(LEAST, c.levels[i] ?? each); at = mm2(at + mm); return { ...x, mm, at }; }); };
    const rising = map => { if (stepped()) { const l = ladder(); map.tall = l.flatMap(x => x.ks.map(k => [k, x.at])).sort((a, b) => a[0] - b[0]).map(x => x[1]); } return map; }; // altura de cada cor que ficou
    const stairs = el('div', { className: 'stairs', hidden: true }); let late = 0;
    const follow = () => { clearTimeout(late); if (A.busy) { late = setTimeout(follow, 150); return; } if (flat && !sheeted() && made?.kind === 'plain' && onTable()) run(build); }; // a peça da mesa acompanha
    let marked = new Set(), markedIn = null; // cores marcadas para agrupar ou separar
    // Muda os níveis sem mexer nos mm dos outros. change(l): recebe { ks, mm } de baixo para cima, com as cores vazadas junto
    function restep(change) { const l = ladder(), all = flat.steps.map((s, i) => ({ ks: s, mm: l.find(x => x.from === i)?.mm })), next = change(all).filter(x => x.ks.length); flat.steps = next.map(x => x.ks); c.levels = next.filter(x => x.ks.some(k => !off.has(k))).map(x => x.mm ?? LEAST); marked.clear(); drawStairs(); follow(); }
    // Fica no nível mais baixo dos marcados; quem já estava num grupo leva o grupo junto. Com mm diferentes, pergunta qual vale; fechar a janela mantém o menor
    async function group() {
      const hits = ladder().filter(x => x.ks.some(k => marked.has(k))), all = [...new Set(hits.map(x => x.mm))].sort((a, b) => a - b); if (hits.length < 2) return;
      const mm = all.length === 1 ? all[0] : await pickHeight(all.map(v => ({ mm: v, colors: hits.filter(x => x.mm === v).flatMap(x => x.ks.map(k => toHex(flat.colors[k]))) }))) ?? all[0];
      restep(l => { const hit = l.filter(x => x.ks.some(k => marked.has(k))); return l.flatMap(x => (x === hit[0] ? [{ ks: hit.flatMap(q => q.ks), mm }] : hit.includes(x) ? [] : [x])); });
    }
    const ungroup = () => restep(l => l.flatMap(x => { const out = x.ks.filter(k => marked.has(k)), stay = x.ks.filter(k => !marked.has(k)); return x.ks.length < 2 || !out.length ? [x] : [...(stay.length ? [{ ks: stay, mm: x.mm }] : []), ...out.map(k => ({ ks: [k], mm: x.mm }))]; }));
    function drawStairs() {
      stairs.hidden = !stepped(); tall.hidden = sheeted() || stepped(); if (stairs.hidden) return; if (markedIn !== flat) { markedIn = flat; marked = new Set(); } for (const k of off) marked.delete(k);
      const l = ladder(), dot = k => { const i = el('i', { className: 'dot' }); i.style.background = toHex(flat.colors[k]); return i; };
      const swap = (i, j) => { const nth = j > i ? 0 : 1, a = l[i].from, b = l[j].from; [flat.steps[a], flat.steps[b]] = [flat.steps[b], flat.steps[a]]; drawStairs(); const two = [...stairs.querySelectorAll('.rung')][l.length - 1 - j].querySelectorAll('button.go'); (two[nth].disabled ? two[1 - nth] : two[nth]).focus(); follow(); };
      const ends = l.map(() => el('small')), sum = el('p', { className: 'sum' }), all = el('b'), tell = () => { const q = ladder(); q.forEach((x, i) => { ends[i].textContent = `até ${mm2(x.at + c.plate)} mm`; }); all.textContent = `Altura total: ${mm2(q.at(-1).at + c.plate)} mm`; sum.replaceChildren(...(c.plate ? [el('span', {}, el('span', { textContent: 'Placa embaixo' }), ` ${mm2(c.plate)}`)] : []), ...q.map(x => el('span', {}, ...x.ks.map(dot), `${x.mm}`)), el('span', { textContent: `= ${mm2(q.at(-1).at + c.plate)} mm` })); };
      const join = go('Agrupar no mesmo nível', () => { if (!A.busy) group(); }, ''), part = go('Separar', () => { if (!A.busy) ungroup(); }, ''), ready = () => { const hit = l.filter(x => x.ks.some(k => marked.has(k))); join.disabled = hit.length < 2; join.className = join.disabled ? '' : 'primary'; part.disabled = !hit.some(x => x.ks.length > 1); };
      const boxes = [], rows = l.map((x, i) => {
        const v = el('input', { type: 'number', min: LEAST, max: 100, step: .1, value: x.mm, ariaLabel: `Altura do nível ${i + 1}`, onchange: () => { const w = +v.value; if (v.value !== '' && Number.isFinite(w)) for (const j of mates()) c.levels[j] = mm2(Math.min(100, Math.max(LEAST, w))); const q = ladder(); boxes.forEach((b, j) => { b.value = q[j].mm; }); tell(); follow(); } }), mates = () => (x.ks.some(k => marked.has(k)) ? l.flatMap((q, j) => (q.ks.some(k => marked.has(k)) ? [j] : [])) : [i]); // níveis marcados mudam juntos
        v.oninput = () => { for (const j of mates()) if (j !== i) boxes[j].value = v.value; }; boxes[i] = v;
        const marks = el('span', { className: 'marks' }, ...x.ks.map(k => { const b = el('button', { className: 'dot', title: 'Marcar esta cor', ariaLabel: `Marcar a cor ${toHex(flat.colors[k])}`, onclick: () => { if (!marked.delete(k)) marked.add(k); b.ariaPressed = marked.has(k); ready(); } }); b.style.background = toHex(flat.colors[k]); b.ariaPressed = marked.has(k); return b; }));
        const go1 = (t, title, j) => el('button', { className: 'go', textContent: t, title, ariaLabel: title, disabled: !l[j], onclick: () => swap(i, j) }); return el('div', { className: 'rung' }, el('b', { textContent: i + 1 }), marks, v, ends[i], go1('▲', 'Subir este nível', i + 1), go1('▼', 'Descer este nível', i - 1)); }).reverse();
      stairs.replaceChildren(el('b', { textContent: 'Altura de cada cor' }), note('O nível mais alto fica em cima. Cada nível soma os seus mm aos de baixo.'), ...rows, el('div', { className: 'pair' }, join, part), note('Para cores na mesma altura, clique nelas para marcar e use “Agrupar no mesmo nível”. As marcadas mudam de mm juntas.'), all, sum); ready(); tell();
    }
    // Janela "Editar cores": a peça e a prévia só mudam em Confirmar
    const editor = go('Editar cores…', () => { if (!flat || A.busy) return; const fine = flatten(pic, TONES, c.bg, true); if (!fine) return; inkWindow({ el, fine, flat, off, fresh: !flat.edit && !off.size && !wiped.length && flat.colors.every((q, k) => q === flat.own[k]), done: r => { const bg = flat.bg, steps = carry(flat, r.flat); flat = Object.assign(r.flat, { pic, bg, steps }); off = r.off; dyed = []; wiped = []; chosen = -1; c.n = flat.colors.length; many.querySelector('input').value = c.n; changed(); } }); }, ''); editor.classList.add('inkopen');
    function draw() {
      editor.hidden = sheeted() || !flat; drawDye(); drawStairs(); grip = null; if (sheeted()) return drawSheet();
      make.disabled = gen.disabled = !flat;  back.hidden = !wiped.length; chips.replaceChildren(); if (!flat) { cv.width = cv.height = 1; if (pic) info.textContent = 'Não sobrou nada depois de tirar o fundo. Mude a opção do fundo.'; return drawCards(); }
      const seen = shown(), { map, H } = looped(seen, scaleOf(seen)); cv.from = [0, 0]; if (!H) paint(cv, seen); else { // o quadro da imagem mais a argola
        let x0 = H.p, x1 = H.p + flat.w, y0 = H.p, y1 = H.p + flat.h; x0 = Math.max(0, Math.floor(Math.min(x0, H.x - H.R - 3))); x1 = Math.min(H.w, Math.ceil(Math.max(x1, H.x + H.R + 3))); y0 = Math.max(0, Math.floor(Math.min(y0, H.y - H.R - 3))); y1 = Math.min(H.h, Math.ceil(Math.max(y1, H.y + H.R + 3)));
        const w = x1 - x0, h = y1 - y0, label = new Int8Array(w * h); for (let y = 0; y < h; y++) label.set(map.label.subarray((y + y0) * H.w + x0, (y + y0) * H.w + x1), y * w); paint(cv, { ...map, w, h, label }); cv.from = [x0 - H.p, y0 - H.p]; grip = { ...H, x: H.x - x0, y: H.y - y0, mx: H.mx - x0, my: H.my - y0, mm: scaleOf(seen) };
      }
      flat.colors.forEach((q, k) => { const b = el('button', { title: 'Trocar ou vazar esta cor', ariaLabel: `Cor da imagem ${toHex(q)}`, className: k === chosen ? 'chosen' : '', onclick: () => { if (A.busy) return; chosen = k === chosen ? -1 : k; draw(); } }); b.style.background = toHex(q); b.setAttribute('aria-pressed', off.has(k)); chips.append(b); });
      info.textContent = off.size ? 'As cores com risco viraram vazio. Clique numa delas para trazer de volta.' : 'Clique numa cor para trocar ou vazar. Clique no desenho para apagar uma parte.'; drawCards();
    }
    function changed() { rounds = []; draw(); const on = onTable(); if (on && made.kind === 'plain') run(build); else if (on) toast('Prévia atualizada. Gere 3 modelos de novo para trocar a peça da mesa.'); } // a peça da mesa acompanha
    const reset = () => { const old = flat?.pic === pic ? flat : null, was = flat?.edit && { flat, off, wiped, n: flat.colors.length, bg: flat.bg }; off = new Set(); chosen = -1; wiped = []; rubbed = []; rounds = []; lines = pic && ink(pic, c.level, 'dark', .008); flat = pic && flatten(pic, c.n, c.bg); if (flat) { flat.own = flat.colors; flat.colors = flat.own.map((q, k) => { const d = dyed.filter(x => far(x[0], q) < 16).sort((a, b) => far(a[0], q) - far(b[0], q))[0]; if (!d) return q; flat.own[k] = d[0]; return d[1]; }); flat.bg = c.bg; flat.pic = pic; flat.steps = carry(old, flat); } draw(); if (was && was.flat.pic === pic) toast('As cores foram refeitas a partir da imagem.', false, ['Restaurar', () => { if (A.busy || was.flat.pic !== pic) return; ({ flat, off, wiped } = was); dyed = []; chosen = -1; c.n = was.n; many.querySelector('input').value = was.n; c.bg = was.bg; bgs.querySelector('select').value = was.bg; $('#toast').className = ''; changed(); }]); }; // mudar o fundo ou o número de cores mantém as trocas já feitas
    const rub = e => { // apaga a linha clicada, com tudo o que está ligado a ela
      if (!lines || A.busy) return; const b = cv.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * cv.width) + cv.from[0], y = Math.floor((e.clientY - b.top) / b.height * cv.height) + cv.from[1], { list } = islands(lines.M, lines.w, lines.h); let hit = null, far = Math.max(6, cv.width * .025) ** 2; for (const l of list) for (const i of l.px) { const d = (i % lines.w - x) ** 2 + (Math.floor(i / lines.w) - y) ** 2; if (d < far) { far = d; hit = l; } }
      if (!hit) return; const M = lines.M.slice(); for (const i of hit.px) M[i] = 0; if (!M.some(v => v)) return toast('Essa é a última parte. Ela precisa ficar.', true); rubbed.push(lines.M); lines.M = M; changed();
    };
    // Arrastar a argola em volta do desenho
    let pull = null, pulled = false; const spotIn = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * cv.width, (e.clientY - b.top) / b.height * cv.height]; };
    cv.onpointerdown = e => { pulled = false; if (!grip || A.busy || e.button) return; const [x, y] = spotIn(e); if (Math.hypot(x - grip.x, y - grip.y) > grip.R * 1.15) return; cv.setPointerCapture(e.pointerId); pull = { ...grip, img: cv.getContext('2d').getImageData(0, 0, cv.width, cv.height), spot: null }; pulled = true; };
    cv.onpointermove = e => { const [x, y] = spotIn(e); if (!pull) { cv.style.cursor = grip && Math.hypot(x - grip.x, y - grip.y) <= grip.R * 1.15 ? 'grab' : ''; return; } pull.spot = [(x - pull.mx) * pull.mm, (y - pull.my) * pull.mm]; const g = cv.getContext('2d'); g.putImageData(pull.img, 0, 0); g.strokeStyle = '#ff7814'; g.lineWidth = pull.R * .5; g.beginPath(); g.arc(x, y, pull.R * .75, 0, 7); g.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => { if (!pull) return; const { spot } = pull; pull = null; if (!spot) return; c.spot = spot; c.loop = 'free'; where.querySelector('select').value = 'free'; hung(); };
    const hung = () => { loopMood(); draw(); if (!A.busy && onTable()) { if (made.kind === 'plain') run(build); else cards.querySelector('[aria-pressed=true]')?.click(); } }; // a peça da mesa acompanha
    cv.onclick = e => { if (pulled) { pulled = false; return; } if (sheeted()) return rub(e); if (!flat || A.busy) return; const b = cv.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * cv.width) + cv.from[0], y = Math.floor((e.clientY - b.top) / b.height * cv.height) + cv.from[1], s = y * flat.w + x, k = x < 0 || y < 0 || x >= flat.w || y >= flat.h ? -1 : flat.label[s]; if (!(k >= 0) || off.has(k)) return; wiped.push(flat.label); const L = flat.label = flat.label.slice(), q = [s]; L[s] = -1; while (q.length) { const i = q.pop(), X = i % flat.w; for (const j of [X ? i - 1 : -1, X < flat.w - 1 ? i + 1 : -1, i - flat.w, i + flat.w]) if (j >= 0 && j < L.length && L[j] === k) { L[j] = -1; q.push(j); } } if (!without(flat, off).label.some(v => v >= 0)) { flat.label = wiped.pop(); return toast('Essa é a última parte. Ela precisa ficar.', true); } changed(); };
    async function read(f) { let p; try { p = await loadImage(f, 1200); } catch { throw new Notice('Não consegui abrir essa imagem. Use PNG, JPG, WEBP ou SVG.'); } pic = p; made = null; dyed = []; voted = false; c.levels = []; picName = f.name.replace(/\.[^.]+$/, ''); reset(); }
    async function buildSheet() {
      const s = artOf(); if (!s) throw new Notice('Não encontrei linhas. Aumente “Quanto do desenho entra”.'); const side = m => contour({ w: s.w, h: s.h, label: Int8Array.from(m, v => (v ? 0 : -1)) }, 0, s.mm), r = await sheetSolid(side(s.B), side(s.L), c.white, c.black, c.faces === 'both', s.tall ? side(s.tall) : []); if (!r) throw new Notice('Os desenhos ficaram pequenos demais. Aumente o tamanho.');
      put(await join([{ data: r.base, base: colorIndex('#f4f4f2') }, { data: r.lines, base: colorIndex('#1b1b1b') }], picName), 'plain', `Imagem ${picName}`); toast('Pronto, numa peça só. Para trocar uma cor, use o Balde.');
    }
    async function build() {
      if (sheeted()) return buildSheet(); const from = A.palette.length;
      const bare = flat.bare?.some(v => v), holes = off.size || bare ? { ...flat, label: flat.label.map((k, i) => (off.has(k) || flat.bare?.[i] ? 0 : -1)) } : null, items = await solidOf(rising(shown()), c.plate, c.up, holes), parts = items.length === 1 ? items[0].data.parts().n : 0; put(items, 'plain', off.size ? `Imagem ${picName} vazada` : `Imagem ${picName}`); A.tidyTries(from);
      toast(parts > 1 ? `Pronto, mas há ${parts} partes que não se encostam. Use “Gerar 3 modelos” para ligar tudo.` : 'Pronto. Clique numa cor para trocar ou vazar.');
    }
    // Três modelos numa peça só
    async function more() {
      const map = halve(without(flat, off)); let a = map.w, b = 0, d = map.h, e = 0; map.label.forEach((k, i) => { if (k < 0) return; const x = i % map.w, y = Math.floor(i / map.w); a = Math.min(a, x); b = Math.max(b, x + 1); d = Math.min(d, y); e = Math.max(e, y + 1); }); const pm = Math.max(b - a, e - d) / c.size;
      const even = c.trace === 'even' && map.colors.length === 1, l = suggest(rounds.length, c.line).map(p => {
        let m = model(map, pm, p, even); if (p.move === 1) for (let lim = p.lim * 1.5; m && m.parts > 1 && !m.moved && lim < .4; lim *= 1.5) m = model(map, pm, { ...p, lim }, even); // nada perto do contorno: deixa andar mais
        if (m?.parts === 1 && p.name[0] === 'B') { p.width = Math.max(1.2, +(p.width * .8).toFixed(2)); m = model(map, pm, p, even); } return { ...p, even, map: m }; }); if (l.some(x => !x.map)) throw new Notice('O desenho ficou pequeno demais para imprimir. Aumente o tamanho.');
      rounds.push(l); seen = rounds.length - 1; drawCards(); cards.scrollIntoView({ block: 'nearest' }); if (l[0].map.parts === 1) toast(off.size || flat.colors.length === 1 ? even ? 'Neste desenho nada fica solto: os modelos mudam só a espessura.' : 'Nada fica solto e o traço é o do desenho: os 3 modelos saem iguais.' : 'Nada fica solto. Para vazar, clique antes na cor que deve sumir (por exemplo, o branco).');
    }
    function drawCards() {
      box.classList.toggle('wide', !!rounds.length); room(); gen.textContent = rounds.length ? 'Atualizar: mais 3 modelos' : 'Gerar 3 modelos'; cards.replaceChildren(); nav.replaceChildren(); if (!rounds.length) return;
      for (const m of rounds[seen]) { const v = el('canvas'); paint(v, m.map, m.map.leg); const b = el('button', { title: 'Pôr este modelo na mesa', onclick: () => run(async () => { const from = A.palette.length, items = await solidOf(m.map, 0, 'flat'), n = items.length === 1 ? items[0].data.parts().n : 1; put(items, 'model', `Modelo ${m.name.slice(3)}`); A.tidyTries(from); rounds.flat().forEach(x => { x.on = x === m; }); vote(m.name[0], m.r); drawCards(); toast(n > 1 ? `Atenção: este modelo ficou com ${n} partes soltas. Escolha outro ou aumente a espessura.` : 'Modelo na mesa, numa peça só.', n > 1); }) }, v, el('b', {}, m.name.slice(0, 3), m.name.slice(3)), ...(m.uses ? [el('em', { textContent: `Mais usado (${m.uses})` })] : []), el('small', {}, ...[m.map.legs ? `${m.map.legs} ${m.map.legs === 1 ? 'perninha' : 'perninhas'}` : 'sem perninhas', m.map.moved ? `${m.map.moved} ${m.map.moved === 1 ? 'parte movida' : 'partes movidas'}` : '', m.even ? `linha ${m.width} mm` : 'traço do desenho', !m.even && m.map.legs ? `perninha ${m.width} mm` : ''].filter(Boolean).flatMap((x, i) => (i ? [' · ', x] : [x])))); b.setAttribute('aria-pressed', !!m.on); cards.append(b); }
      if (votes().length) { const b = go('Esquecer meus modelos preferidos', () => { mem.set(VOTES, '[]'); voted = false; rounds.flat().forEach(x => { x.uses = 0; }); drawCards(); toast('Pronto. A ordem volta a ser A, B, C.'); }, ''); b.className = 'forget'; nav.append(b); }
      if (rounds.length > 1) { const turn = (t, d) => { const b = go(t, () => { seen += d; drawCards(); }, ''); b.disabled = !rounds[seen + d]; return b; }; nav.append(turn('‹ Anteriores', -1), el('small', { textContent: `Grupo ${seen + 1} de ${rounds.length}` }), turn('Próximos ›', 1)); }
    }
    const fresh = () => { if (rounds.length) { rounds = []; drawCards(); } }; api.readImage = read; api.models = () => rounds; setTimeout(draw);
    const thick = num(c, 'line', '', 'mm', 1.2, 10, .1, fresh), hint = note(''); // o que já foi gerado continua na tela; a escolha vale para os próximos
    const traced = () => { const own = c.trace === 'own'; mem.set('paint3dTrace', c.trace); thick.firstChild.textContent = own ? 'Espessura das perninhas' : 'Espessura do traço'; hint.textContent = own ? 'Cada traço fica com o diâmetro do desenho. Só o que é fino demais para imprimir engrossa até 1 mm.' : 'Todos os traços ficam com esta espessura. Com mais de uma cor, vale o traço do desenho.'; if (rounds.length && ready) toast('Vale para os próximos modelos. Clique em “Atualizar”.'); }; let ready = false; traced(); ready = true;
    let slow = 0; const total = note(''), sum = () => { total.textContent = `Altura total: ${+(c.white + c.black).toFixed(2)} mm`; keepSheet(); }, redraw = () => { clearTimeout(slow); slow = setTimeout(() => { if (pic && open === 'img') draw(); }, 200); }, only = { colors: [num(c, 'h', 'Altura', 'mm', .2, 100, .1), list(c, 'bg', 'Fundo', [['out', 'Tirar em volta'], ['all', 'Tirar em tudo'], ['keep', 'Manter']], reset), num(c, 'n', 'Máximo de cores', '', 1, 8, 1, () => { c.n = Math.round(c.n); reset(); }), list(c, 'up', 'Relevo', [['flat', 'Tudo na mesma altura'], ['steps', 'Cada cor num degrau']], () => { drawStairs(); follow(); }), num(c, 'plate', 'Placa embaixo', 'mm', 0, 20, .1, () => { drawStairs(); if (stepped()) follow(); }), tick(c, 'one', 'Juntar numa peça só, pintada'), el('b', { textContent: 'Preparar para impressão' }), note('Liga as partes soltas para sair uma peça só. As perninhas aparecem em laranja na prévia.'), list(c, 'trace', 'Diâmetro do traço', [['even', 'Todos iguais'], ['own', 'Como no desenho']], traced), thick, hint, gen, cards, nav],
      sheet: [num(c, 'white', 'Altura do branco', 'mm', .2, 100, .1, () => sum()), num(c, 'black', 'Altura do preto', 'mm', .2, 100, .1, () => sum()), total, num(c, 'edge', 'Borda branca em volta', 'mm', 0, 20, .1, redraw), list(c, 'faces', 'Lado das linhas', [['front', 'Só na frente'], ['both', 'Na frente e atrás']]), num(c, 'level', 'Quanto do desenho entra', '1–9', 1, 9, 1, () => { lines = pic && ink(pic, c.level, 'dark', .008); rubbed = []; redraw(); })] }, [tall, bgs, many, relief, plate, one, ...prep] = only.colors, [white, black, , border, faces, level] = only.sheet;
    const where = list(c, 'loop', 'Argola para chaveiro', [['no', 'Sem argola'], ['t', 'Em cima'], ['l', 'À esquerda'], ['r', 'À direita'], ['b', 'Embaixo'], ['free', 'Onde eu arrastar']], () => hung()), bore = num(c, 'hole', 'Furo da argola', 'mm', 2, 30, .1, () => hung()), loopInk = list(c, 'loopInk', 'Cor da argola', [['black', 'Preta'], ['white', 'Branca']], () => hung()), tip = note('Para mudar de lugar, arraste a argola na prévia.');
    const loopMood = () => { bore.hidden = tip.hidden = c.loop === 'no'; loopInk.hidden = c.loop === 'no' || !sheeted(); };
    const mood = () => { loopMood(); for (const k in only) for (const e of only[k]) e.hidden = k !== c.style; cv.classList.toggle('sheet', sheeted()); cv.title = sheeted() ? 'Clique numa linha para apagar' : 'Clique numa parte para apagar'; }, style = list(c, 'style', 'Estilo da peça', [['colors', 'Cores da imagem'], ['sheet', 'Fundo branco, linhas pretas']], () => { rounds = []; keepSheet(); mood(); draw(); }); mood(); sum();
    return [note('Funciona melhor com logos e desenhos de poucas cores. Foto comum não fica boa.'), go('Escolher imagem…', () => file.click(), ''), file, style, cv, back, chips, dye, editor, info,
      bgs, many, num(c, 'size', 'Tamanho', 'mm', 5, 1000, .1, () => { fresh(); redraw(); }), where, tip, bore, loopInk, tall, white, black, total, border, faces, level, relief, stairs, plate, one, make, ...prep];
  }

  // ── 2. Conferir antes de imprimir ──
  let marks = null; const clear = () => { if (marks) { scene.remove(marks); marks.geometry.dispose(); marks.material.dispose(); marks = null; draw(); } };
  const mark = pts => { clear(); marks = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), new THREE.MeshBasicMaterial({ color: '#ff2020', side: THREE.DoubleSide, depthTest: false, transparent: true, opacity: .75 })); marks.frustumCulled = false; marks.renderOrder = 9; scene.add(marks); draw(); };
  // quiet: confere em silêncio, em fatias curtas, e desiste (devolve null) se a pessoa mexer em algo
  async function inspect(quiet) {
    let mark0 = performance.now(); const breathe = async () => { if (!quiet || performance.now() - mark0 < 8) return true; await new Promise(r => setTimeout(r)); mark0 = performance.now(); return quiet(); };
    const out = [], shown = A.objs.filter(o => o.visible && !o.hole); if (!shown.length) throw new Notice('Não há nada na mesa para conferir.');
    const cutted = [], eaten = []; for (const o of shown) { if (!await breathe()) return null; let c = o; try { c = await cutPiece({ ...o }); } catch { /* malha aberta: avisada abaixo */ } if (c) cutted.push({ o, c }); else eaten.push(o); }
    const { bad, sets } = await touching(cutted.map(x => x.c)), who = l => (l.length === 1 ? l[0].name : `${l.length} peças`), ids = l => l.map(o => o.id), bed = A.bed, soups = cutted.map(x => soupOf(x.c.data, x.c.pos)), glue = l => { const n = new Float32Array(l.reduce((q, s) => q + s.length, 0)); let at = 0; for (const s of l) { n.set(s, at); at += s.length; } return n; };
    for (const o of eaten) out.push({ bad: true, text: `${o.name}: apagada pelos negativos`, more: 'Nada dela seria impresso. Mova ou diminua o negativo.', ids: [o.id] });
    if (!cutted.length) { out.shoot = () => {}; return out; }
    for (const i of bad) out.push({ bad: true, text: `“${cutted[i].o.name}” tem a malha aberta`, more: 'Repare no Bambu Studio. As outras verificações não valem para ela.', ids: [cutted[i].o.id], pts: rims(cutted[i].c.data, cutted[i].c.pos, bounds([cutted[i].c]).getSize(new THREE.Vector3()).length() * .006) });
    const all = bounds(cutted.map(x => x.c)); if (all.max.x > bed[0] / 2 + .01 || all.min.x < -bed[0] / 2 - .01 || all.max.y > bed[1] / 2 + .01 || all.min.y < -bed[1] / 2 - .01) out.push({ bad: true, text: 'Há peça fora da mesa', more: `A mesa tem ${bed[0]} × ${bed[1]} mm.`, ids: ids(cutted.filter(x => { const b = bounds([x.c]); return b.max.x > bed[0] / 2 + .01 || b.min.x < -bed[0] / 2 - .01 || b.max.y > bed[1] / 2 + .01 || b.min.y < -bed[1] / 2 - .01; }).map(x => x.o)), view: 'top', frame: 'bed', pts: glue(soups.flatMap(s => [[0, 1], [0, -1], [1, 1], [1, -1]].map(([k, g]) => beyond(s, k, g * bed[k] / 2, g)))) });
    for (const s of sets) {
      if (!await breathe()) return null;
      const of = s.of.map(i => cutted[i].o), d = s.data, P = d.pos, T = d.tri, N = triInfo(d), b = d.bounds(), low = b.min[2], tall = b.max[2] - low, pts = t => [0, 1, 2].flatMap(k => { const v = T[t * 3 + k] * 3; return [P[v], P[v + 1], P[v + 2]]; }), drop = ['Pôr na mesa', () => op('Pôr na mesa', l => apply(l, move(0, 0, -low)), live(ids(of)))];
      if (low > .05) out.push({ bad: true, text: `${who(of)}: flutuando a ${low.toFixed(1)} mm da mesa`, more: 'Não encosta na mesa nem em outra peça.', ids: ids(of), fix: drop, view: 'level', frame: 'floor', pts: soupOf(d) }); else if (low < -.05) out.push({ bad: true, text: `${who(of)}: ${(-low).toFixed(1)} mm abaixo da mesa`, more: 'Essa parte não seria impressa.', ids: ids(of), fix: drop, view: 'under', frame: 'floor', pts: beyond(soupOf(d), 2, 0, -1) });
      const over = [], thin = []; let overA = 0, thinA = 0, foot = 0; const flatAt = t => [0, 1, 2].every(k => P[T[t * 3 + k] * 3 + 2] < low + .05);
      for (let t = 0; t < d.nt; t++) { if (t % 4000 === 3999 && !await breathe()) return null; if (N[t * 4 + 2] < -.72) { if (flatAt(t)) foot += N[t * 4 + 3]; else { overA += N[t * 4 + 3]; over.push(...pts(t)); } } }
      const spins = of.every(o => gyro.mine(o)); // enfeite giratório: as folgas e pontes curtas dos pinos são de propósito
      if (overA > 5 && !spins) out.push({ text: `${who(of)}: ${Math.round(overA)} mm² podem precisar de suporte`, more: 'São áreas viradas para baixo, sem nada por baixo ou com inclinação forte.', ids: ids(of), pts: over, view: 'under' });
      if (foot < 15 && tall > 8 && low < .05) out.push({ text: `${who(of)}: encosta pouco na mesa`, more: `São ${foot.toFixed(1)} mm² de apoio. Pode soltar durante a impressão; use aba (brim) ou mude o lado de apoio.`, ids: ids(of), view: 'under', pts: beyond(soupOf(d), 2, low + Math.max(.2, tall * .015), -1) });
      // Parede fina: de cada triângulo, mede a distância até o outro lado
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P.slice(0, d.nv * 3), 3)); geo.setIndex(new THREE.BufferAttribute(T.slice(0, d.nt * 3), 1)); const bvh = new MeshBVH(geo, { indirect: true }), ray = new THREE.Ray(), jump = Math.max(1, Math.ceil(d.nt / 60000)), walls = [];
      const span = b.max.map((v, k) => v - b.min[k]), cell = Math.max(1, Math.max(...span) / 80); let spare = 60000; // triângulos grandes são medidos em pedacinhos, para marcar só o trecho fino
      for (let t = 0, turn = 0; t < d.nt; t += jump) {
        if (++turn % 500 === 0 && !await breathe()) return null; const n = new THREE.Vector3(N[t * 4], N[t * 4 + 1], N[t * 4 + 2]); if (N[t * 4 + 3] < 1e-4 || Math.abs(n.z) > .7) continue; const todo = [[pts(t), N[t * 4 + 3]]];
        while (todo.length) {
          const [p, area] = todo.pop(), len = [0, 1, 2].map(k => { const i = k * 3, j = (k + 1) % 3 * 3; return Math.hypot(p[i] - p[j], p[i + 1] - p[j + 1], p[i + 2] - p[j + 2]); }), k = len.indexOf(Math.max(...len));
          if (len[k] > cell * 2 && area > cell * cell && spare > 0) { spare--; const q = i => p.slice(i * 3, i * 3 + 3), A1 = q(k), B1 = q((k + 1) % 3), C1 = q((k + 2) % 3), m = A1.map((v, i) => (v + B1[i]) / 2); todo.push([[...A1, ...m, ...C1], area / 2], [[...m, ...B1, ...C1], area / 2]); continue; }
          ray.origin.set((p[0] + p[3] + p[6]) / 3, (p[1] + p[4] + p[7]) / 3, (p[2] + p[5] + p[8]) / 3).addScaledVector(n, -1e-3); ray.direction.copy(n).negate(); const h = bvh.raycastFirst(ray, THREE.DoubleSide); if (!h || h.distance > .79) continue;
          const f = h.faceIndex; if (N[f * 4] * n.x + N[f * 4 + 1] * n.y + N[f * 4 + 2] * n.z > -.8) continue; thinA += area * jump; thin.push(...p); walls.push([h.distance, area * jump]);
        }
      }
      if (thinA > 2 && !spins) out.push({ text: `${who(of)}: parede de até ${slim(walls).toFixed(2)} mm`, more: 'Com bico de 0,4 mm, menos de 0,8 mm pode falhar ou quebrar.', ids: ids(of), pts: thin });
    }
    out.shoot = () => photograph(cutted.map((x, i) => ({ id: x.o.id, soup: soups[i] })), out, bed); return out;
  }
  // Botão no canto superior direito: confere sozinho quando a pessoa para de mexer. Nunca impede nada; só mostra um número.
  const HUGE = 100000, TIP = 'paint3dCheckTip', cb = $('#checkbtn'); let looked = '', timer = 0, down = false, round = 0, tip = null, tipped = false;
  const table = () => A.bed.join() + '|' + A.objs.filter(o => o.visible).map(o => `${A.dataId(o.data)}@${o.pos}${o.hole ? 'h' : ''}`).join(';');
  function badge(l, unsure) { const n = l.length, fine = !n && !unsure, none = !A.objs.some(o => o.visible && !o.hole) ? 'Nenhuma peça na mesa' : 'Nenhum problema encontrado'; cb.classList.toggle('fine', fine); const b = cb.querySelector('b'); b.hidden = !n; b.textContent = n; b.className = l.some(x => x.bad) ? 'bad' : ''; cb.title = n ? `${n} ${n === 1 ? 'ponto' : 'pontos'} para ver antes de imprimir. Clique para abrir.` : fine ? `${none}. Clique para abrir a conferência.` : 'Procura problemas antes de imprimir'; cb.setAttribute('aria-label', n ? `Conferir impressão: ${n} ${n === 1 ? 'ponto' : 'pontos'} para ver` : fine ? `Conferir impressão: ${none.toLowerCase()}` : 'Conferir impressão'); }
  const closeTip = () => { if (tip) { clearTimeout(tip.t); tip.remove(); tip = null; } };
  function firstTime(n) { // só uma vez na vida: pisca três vezes e explica para que serve
    if (tipped || mem.get(TIP)) return; tipped = true; mem.set(TIP, '1'); cb.classList.add('blink'); cb.addEventListener('animationend', () => cb.classList.remove('blink'), { once: true });
    tip = el('div', { id: 'checktip', role: 'status' }, el('b', { textContent: 'O app confere a impressão para você' }), el('p', { textContent: `Encontrei ${n} ${n === 1 ? 'ponto que pode' : 'pontos que podem'} dar problema na impressão. Quando quiser, clique em “Conferir impressão” para ver onde. Você pode continuar trabalhando e salvar normalmente.` }), el('div', {}, go('Ver agora', () => { closeTip(); dock(true); }), go('Entendi', closeTip, '')));
    document.body.append(tip); const r = cb.getBoundingClientRect(); tip.style.top = r.bottom + 9 + 'px'; tip.style.right = Math.max(8, innerWidth - r.right) + 'px'; tip.t = setTimeout(closeTip, 20000);
  }
  function later(ms = 1200) { clearTimeout(timer); timer = setTimeout(silent, ms); }
  async function silent() {
    const now = table(); if (now === looked) return; if (A.busy || down || document.querySelector('dialog[open]') || document.hidden) return later(800);
    const l = A.objs.filter(o => o.visible && !o.hole); if (!l.length) { looked = now; badge([]); if (!pane.hidden) { clear(); res.replaceChildren(note('Ainda não há peça na mesa.')); } return; }
    if (l.reduce((n, o) => n + o.data.nt, 0) > HUGE) { looked = now; badge([], true); cb.title = 'Peça muito detalhada: clique para conferir.'; if (!pane.hidden) { clear(); res.replaceChildren(el('div', { className: 'old', textContent: 'A mesa mudou. Clique em “Conferir de novo”.' })); } return; } // grande demais para conferir sem travar a tela
    const id = ++round; let r; try { r = await inspect(() => id === round && !A.busy && !down && table() === now); } catch (e) { console.warn('conferência em silêncio', e); looked = now; badge([], true); return; }
    if (!r || id !== round || table() !== now) return later(); looked = now; badge(r); if (!pane.hidden) list2(r); else if (r.length) firstTime(r.length);
  }
  addEventListener('pointerdown', () => { down = true; }, true); for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => { down = false; }, true);
  // A conferência aberta é uma aba na lateral, como Peças e Etapas aplicadas; acompanha a mesa sozinha
  const pane = $('#checks'), res = el('div', { className: 'issues' }), see = x => { clear(); A.pick(x.ids); if (x.pts?.length) { mark(x.pts); if (x.dir) A.aim(x.spot, x.dir); } }; 
  function list2(l) { // mostra os problemas, com fotos, sem perder a posição da rolagem
    clear(); l.shoot(); api.issues = l; const y = pane.scrollTop;
    res.replaceChildren(...(l.length ? l.map(x => el('div', { className: x.bad ? 'bad' : '' }, el('b', { textContent: x.text }), el('small', { textContent: x.more }), ...(x.shots ? [el('button', { className: 'shots', title: 'Ver este ponto na mesa', onclick: () => see(x) }, ...x.shots)] : []), el('span', {}, go('Mostrar onde', () => see(x), ''), ...(x.fix ? [go(x.fix[0], () => { x.fix[1](); }, '')] : [])))) : [el('div', { className: 'good' }, el('b', { textContent: 'Tudo certo para imprimir.' }), el('small', { textContent: 'Não encontrei peça flutuando, fora da mesa, parede fina nem área sem apoio.' }))])); pane.scrollTop = y;
  }
  const again = () => run(async () => { ++round; const l = await inspect(); looked = table(); badge(l); list2(l); });
  function dock(on) { // on: aberta; false: fechada
    pane.hidden = !on; pane.classList.remove('mini'); cb.setAttribute('aria-expanded', on); room(on ? pane : null);
    if (!on) { clear(); return; } closeTip(); tipped = true; mem.set(TIP, '1'); res.replaceChildren(); if (A.objs.some(o => o.visible && !o.hole)) again(); else res.replaceChildren(note('Ainda não há peça na mesa.'));
  }
  $('#checkbody').append(note('O ponto com problema aparece em vermelho. Nada aqui impede você de salvar ou imprimir.'), go('Conferir de novo', again), res);
  cb.onclick = () => { if (!A.busy) dock(pane.hidden || pane.classList.contains('mini')); }; $('#checkclose').onclick = () => dock(false); const tuck = () => { clear(); pane.classList.add('mini'); cb.setAttribute('aria-expanded', false); room(); }; $('#checkhide').onclick = tuck; $('#checkmini').onclick = () => dock(true); badge([]);
  $('#lang').addEventListener('change', () => { if (!pane.hidden && !pane.classList.contains('mini') && api.issues?.length && !A.busy) setTimeout(again); }); // a legenda da foto também muda de idioma

  // ── 3. Copiar e colar ──
  let clip = null, times = 0;
  // Um pedaço copiado de uma área entra ao lado de tudo, na mesa: 10 mm ao lado, ele ficaria escondido dentro da peça original
  const paste = () => {
    const near = clip.beside && A.beside(clip), l = clip.map(o => ({ ...o, base: colorIndex(o.hex) })), n = ++times * 10, [x, y, z] = near || [n, n, 0]; if (near) A.unmark();
    step(`Colar ${l.length === 1 ? l[0].name : l.length + ' peças'}`, () => { A.sel = new Set(l.map(o => add(o.name, o.data, [o.pos[0] + x, o.pos[1] + y, o.pos[2] + z], { base: o.base, hole: o.hole, frame: move(x, y, z).multiply(o.frame), born: o.born, word: o.word }).id)); }); setTool('select');
  };
  addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || !['c', 'v'].includes(e.key.toLowerCase()) || A.busy || document.querySelector('dialog[open]')) return; if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !['range', 'checkbox'].includes(e.target.type)) return;
    if (e.key.toLowerCase() === 'c') { if (String(getSelection())) return; if (A.marked) { e.preventDefault(); if (!e.repeat) A.copyPiece(false); return; } const l = selected(); if (!l.length) return; clip = l.map(o => ({ name: o.name, data: o.data, pos: [...o.pos], hex: A.palette[o.base], hole: o.hole, frame: o.frame.clone(), born: o.born, word: o.part ? undefined : o.word })); times = 0; toast(l.length === 1 ? 'Peça copiada. Ctrl+V cola.' : `${l.length} peças copiadas. Ctrl+V cola.`); }
    else { if (!clip) return toast('Nada copiado ainda. Selecione uma peça e use Ctrl+C.'); if (e.repeat) return e.preventDefault(); paste(); }
    e.preventDefault();
  });

  $('#modelbox').hidden = hidden('modeling');
  const gyro = gyroPanel(A, { num, list, go, note, placeAll });
  const TOOLS = { img: ['Imagem em 3D', 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15.500 8.500h.01', imagePanel], gyro: ['Enfeite giratório', 'M12 5a8.500 8.500 0 1 0 .01 0M12 8.500a5 5 0 1 0 .01 0M12 5V2M12 11l.8 1.700 1.800.2-1.300 1.300.3 1.800-1.600-.9-1.600.9.3-1.800-1.300-1.300 1.800-.2z', gyro.open] };
  for (const [k, [name, path]] of Object.entries(TOOLS)) { const b = el('button', { title: name, ariaLabel: name, onclick: () => { if (!A.busy) show(k); } }, A.icon(path)); b.dataset.lab = k; b.setAttribute('aria-pressed', false); $('#modeling').append(b); } // grupo Modelagem, no topo: só o ícone; o nome aparece ao passar o mouse
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { show(null); e.stopPropagation(); } }); box.addEventListener('pointerdown', e => e.stopPropagation());
  api = { hold(l) { clip = l; clip.beside = true; times = 0; }, paste, cfg, gyro, show, inspect, yield: () => { if (!box.hidden) fold(true); if (!pane.hidden) tuck(); }, changed: () => { later(); gyro.changed(); } }; return api;
}
