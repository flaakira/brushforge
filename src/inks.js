// Janela "Editar cores": junta os muitos tons da imagem em poucas cores de impressão e deixa mudar um tom inteiro ou só uma parte do desenho.
import { toHex, far } from './image.js';
import { tr } from './i18n.js';
import { pickColor } from './pick.js';

export const MAX_INKS = 8, TONES = 16;
const OWN = -2; // parte sem mudança própria: segue o tom dela
const lin = v => ((v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
// Cor em Lab, onde a distância acompanha o que o olho vê
export function lab(c) {
  const [r, g, b] = c.map(lin), f = v => (v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116), x = f((.4124 * r + .3576 * g + .1805 * b) / .95047), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
export const nearest = (c, list) => { const a = lab(c); let k = 0, d = Infinity; list.forEach((q, i) => { const e = far(a, lab(q)); if (e < d) { d = e; k = i; } }); return k; };
// Junta os tons parecidos até sobrarem n grupos; cada grupo fica com a cor do seu tom que mais aparece
export function group(colors, share, n) {
  let G = colors.map((c, i) => ({ of: [i], w: Math.sqrt(share[i]), at: lab(c) }));
  while (G.length > n) {
    let best = null, low = Infinity; for (let i = 0; i < G.length; i++) for (let j = i + 1; j < G.length; j++) { const a = G[i], b = G[j], cost = a.w * b.w / (a.w + b.w) * far(a.at, b.at) ** 2; if (cost < low) { low = cost; best = [i, j]; } }
    const [i, j] = best, a = G[i], b = G[j], w = a.w + b.w; G[i] = { of: [...a.of, ...b.of], w, at: a.at.map((v, k) => (v * a.w + b.at[k] * b.w) / w) }; G.splice(j, 1);
  }
  const top = g => g.of.reduce((a, b) => (share[b] > share[a] ? b : a)), map = []; G.sort((a, b) => share[top(b)] - share[top(a)]); G.forEach((g, k) => g.of.forEach(i => { map[i] = k; })); return { inks: G.map(g => colors[top(g)]), map };
}
// Partes do desenho: pedaços ligados de um mesmo tom. of[i]: número da parte do pixel, ou -1
export function pieces({ w, h, label }) {
  const of = new Int32Array(w * h).fill(-1), tone = [], size = [], q = []; for (let s = 0; s < of.length; s++) {
    if (label[s] < 0 || of[s] >= 0) continue; const k = label[s], id = tone.length; let n = 0; tone.push(k); of[s] = id; q.push(s);
    while (q.length) { const i = q.pop(), x = i % w; n++; for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < of.length && of[j] < 0 && label[j] === k) { of[j] = id; q.push(j); } } size.push(n);
  }
  return { of, tone, size };
}
// Estado: inks (cores de impressão: { c, off }), map (tom → cor, -1 = vazio), auto (o map automático), spots (parte → cor, só as mudadas à mão)
export const copy = s => ({ inks: s.inks.map(q => ({ ...q })), map: [...s.map], auto: [...s.auto], spots: new Map(s.spots) });
export const inkOf = (s, P, id) => { const k = s.spots.get(id) ?? OWN; return k === OWN ? s.map[P.tone[id]] : k; };
function start(fine, n) { const g = group(fine.colors, fine.share, n); return { inks: g.inks.map(c => ({ c, off: false })), map: g.map, auto: [...g.map], spots: new Map() }; }
// Abre com o que já está na prévia: cores trocadas, vazadas e partes apagadas
export function opened(fine, P, flat, off) {
  const old = flat.edit, vote = fine.colors.map(() => flat.colors.map(() => 0)), kept = P.tone.map(() => 0); for (let i = 0; i < P.of.length; i++) { const id = P.of[i], k = flat.label[i]; if (id >= 0 && k >= 0) { kept[id]++; vote[P.tone[id]][k]++; } }
  let s; if (old) { s = copy(old.state); old.to.forEach((k, i) => { if (k >= 0) s.inks[i] = { c: flat.colors[k], off: off.has(k) }; }); } else {
    const map = vote.map((v, t) => { const m = Math.max(...v); return m ? v.indexOf(m) : nearest(fine.colors[t], flat.own); }); s = { inks: flat.colors.map((c, k) => ({ c, off: off.has(k) })), map, auto: [...map], spots: new Map() };
  }
  P.size.forEach((n, id) => { if (kept[id] < n / 2 && inkOf(s, P, id) >= 0) s.spots.set(id, -1); }); return s;
}
export function count(s, fine, n) { // refaz as cores; o que foi mudado à mão fica com a cor nova mais parecida
  const none = k => k < 0 || s.inks[k].off, all = fine.colors.map((_, i) => i), some = all.filter(i => !none(s.map[i])), live = some.length ? some : all, g = group(live.map(i => fine.colors[i]), live.map(i => fine.share[i]), n); // o que está vazio continua vazio e não gasta cor
  const auto = all.map(i => (live.includes(i) ? g.map[live.indexOf(i)] : nearest(fine.colors[i], g.inks))), t = { inks: g.inks.map(c => ({ c, off: false })), auto, map: auto.map((k, i) => (none(s.map[i]) ? -1 : k)), spots: new Map() }; for (const [id, k] of s.spots) t.spots.set(id, none(k) ? -1 : nearest(s.inks[k].c, g.inks)); return t;
}
// Resultado no formato de flatten(), só com as cores usadas, da que mais aparece à que menos aparece. bare: o que ficou vazio (fura a placa também). to: cor da janela → cor do resultado
export function result(s, fine, P) {
  const n = s.inks.map(() => 0), ink = P.tone.map((_, id) => inkOf(s, P, id)); ink.forEach((k, id) => { if (k >= 0) n[k] += P.size[id]; }); const order = n.map((_, k) => k).filter(k => n[k]).sort((a, b) => n[b] - n[a]), to = s.inks.map((_, k) => order.indexOf(k)), all = n.reduce((a, b) => a + b, 0), colors = order.map(k => s.inks[k].c);
  return { flat: { w: fine.w, h: fine.h, label: Int8Array.from(P.of, id => (id < 0 || ink[id] < 0 ? -1 : to[ink[id]])), colors, own: [...colors], bare: Uint8Array.from(P.of, id => (id >= 0 && ink[id] < 0 ? 1 : 0)), share: order.map(k => n[k] / all), edit: { state: copy(s), to } }, off: new Set(order.map((k, i) => (s.inks[k].off ? i : -1)).filter(i => i >= 0)) };
}

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), dark = c => lab(c)[0] < 60;
// A janela. fresh: nada foi mudado ainda, então já abre com a melhor separação. done(resultado) só é chamado em Confirmar
export function inkWindow({ el, fine, flat, off, fresh, done }) {
  const P = pieces(fine), first = fresh ? start(fine, Math.min(flat.colors.length, fine.colors.length)) : opened(fine, P, flat, off); let S = first, past = [], next = [], pick = null, zoom = 1; // pick: { tone }, { ids } ou { ink }
  const btn = (text, onclick, more = {}) => el('button', { type: 'button', textContent: text, onclick, ...more }), sign = (text, title, onclick) => btn(text, onclick, { title, ariaLabel: title });
  const cv = el('canvas', { width: fine.w, height: fine.h }), view = el('div', { className: 'inkview' }, el('div', {}, cv)), menu = el('div', { className: 'inkmenu', hidden: true }), used = el('div', { className: 'inkrow' }), tones = el('div', { className: 'inktones' }), say = el('p', { role: 'status' });
  const many = el('input', { type: 'range', min: 1, max: Math.min(MAX_INKS, fine.colors.length), step: 1, ariaLabel: 'Quantidade de cores', oninput: () => { manyNo.textContent = many.value; }, onchange: () => act(count(S, fine, +many.value)) }), manyNo = el('b', { translate: false });
  const undo = sign('↶', 'Desfazer', () => walk(past, next)), redo = sign('↷', 'Refazer', () => walk(next, past)), size = el('span', { translate: false });
  const box = el('dialog', { id: 'inks' }, el('header', {}, el('h2', { id: 'inkstitle', textContent: 'Editar cores' }), sign('×', 'Fechar', () => leave())), el('main', {}, el('div', { className: 'inkleft' }, view, el('div', { className: 'inkbar' }, undo, redo, el('i'), sign('−', 'Diminuir o zoom', () => zoomTo(zoom / 1.4)), size, sign('+', 'Aumentar o zoom', () => zoomTo(zoom * 1.4)))),
    el('div', { className: 'inkside' }, el('h3', {}, el('span', { textContent: 'Quantidade de cores' }), manyNo), many, el('small', { textContent: 'Use o mesmo número de filamentos que você tem.' }), el('h3', { textContent: 'Cores em uso' }), used, el('h3', { textContent: 'Tons da imagem' }), el('small', { textContent: 'Clique num tom para mudar a cor dele no desenho todo.' }), tones)), say, el('footer', {}, btn('Recomeçar', () => act(start(fine, Math.min(flat.colors.length, +many.max)))), el('i'), btn('Cancelar', () => leave()), btn('Confirmar', () => confirmAll(), { className: 'primary' })), menu);
  box.setAttribute('aria-labelledby', 'inkstitle'); const HINT = 'Clique numa parte do desenho para mudar a cor dela. Com Shift, marque várias.';
  const act = s => { past.push(S); next = []; S = s; closeMenu(); show(); }, change = fn => { const s = copy(S); fn(s); act(s); };
  function walk(from, to) { if (!from.length) return; to.push(S); S = from.pop(); closeMenu(); show(); }
  const marked = id => pick && (pick.ids ? pick.ids.has(id) : pick.ink >= 0 ? inkOf(S, P, id) === pick.ink : P.tone[id] === pick.tone);
  function draw() {
    const { w, h } = fine, g = cv.getContext('2d'), im = g.createImageData(w, h), D = im.data, tint = P.tone.map((_, id) => { const k = inkOf(S, P, id); return k < 0 || S.inks[k].off ? null : S.inks[k].c; }), on = pick ? P.tone.map((_, id) => marked(id)) : null, hot = i => i >= 0 && i < P.of.length && P.of[i] >= 0 && on[P.of[i]];
    for (let i = 0; i < P.of.length; i++) {
      const id = P.of[i]; let c = id < 0 ? null : tint[id]; if (on) { const x = i % w, l = [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]; if (hot(i)) { if (!l.every(hot)) c = [255, 214, 0]; } else if (l.some(hot)) c = [20, 20, 20]; } // contorno amarelo e preto: aparece sobre qualquer cor
      if (c) { D[i * 4] = c[0]; D[i * 4 + 1] = c[1]; D[i * 4 + 2] = c[2]; D[i * 4 + 3] = 255; }
    }
    g.putImageData(im, 0, 0);
  }
  const chip = (c, k, props = {}) => { const b = el('button', { type: 'button', translate: false, textContent: k, ...props }); b.style.backgroundColor = toHex(c); b.style.color = dark(c) ? '#fff' : '#000'; b.className = 'ink' + (props.className ? ' ' + props.className : ''); return b; };
  const named = (b, title) => { b.title = title; b.ariaLabel = title; return b; };
  const ask = async (hex, fn) => { const c = await pickColor(hex); if (c) fn(rgb(c)); };
  function show(text) {
    draw(); many.value = Math.min(S.inks.length, +many.max); manyNo.textContent = S.inks.length; undo.disabled = !past.length; redo.disabled = !next.length; say.textContent = text || HINT; say.classList.toggle('err', !!text);
    const uses = new Set(P.tone.map((_, id) => inkOf(S, P, id))); used.replaceChildren(...S.inks.map((q, k) => { const b = named(chip(q.c, k + 1, { onclick: () => { pick = { ink: k }; draw(); openMenu(used.children[k].getBoundingClientRect()); } }), `Trocar a cor ${k + 1}`); b.classList.toggle('idle', !uses.has(k)); b.classList.toggle('void', q.off); return b; }),
      ...(S.inks.length < MAX_INKS ? [sign('+', 'Adicionar cor', () => ask('#888888', c => change(s => { s.inks.push({ c, off: false }); })))] : []));
    tones.replaceChildren(...fine.colors.map((c, t) => { const k = S.map[t], dot = el('i'); dot.style.background = toHex(c); const b = el('button', { type: 'button', onclick: () => { pick = { tone: t }; draw(); openMenu(b.getBoundingClientRect()); } }, dot, '→', el('span', { className: 'ink' + (k < 0 ? ' none' : S.inks[k].off ? ' void' : ''), translate: false, textContent: k < 0 ? '' : k + 1 })); if (k >= 0) { b.lastChild.style.backgroundColor = toHex(S.inks[k].c); b.lastChild.style.color = dark(S.inks[k].c) ? '#fff' : '#000'; } return named(b, `Mudar o tom ${toHex(c)}`); }));
  }
  function closeMenu() { menu.hidden = true; pick = null; }
  function give(k, s = null, p = pick) { // k: cor de impressão, -1 = vazio, OWN = como era
    change(q => { if (s) { q.inks.push({ c: s, off: false }); k = q.inks.length - 1; } if (p.ids) for (const id of p.ids) { if (k === OWN) q.spots.delete(id); else q.spots.set(id, k); } else q.map[p.tone] = k === OWN ? q.auto[p.tone] : k; });
  }
  const vazio = (on, onclick) => { const b = el('button', { type: 'button', className: 'empty', onclick }, el('span', { className: 'ink none' }), el('span', { textContent: 'Vazio' })); b.setAttribute('aria-pressed', on); return b; };
  function openMenu(r) {
    if (pick.ink >= 0) { const k = pick.ink, q = S.inks[k]; menu.replaceChildren(btn('Trocar por outra cor', () => ask(toHex(q.c), c => change(s => { s.inks[k] = { c, off: false }; }))), q.off ? btn('Trazer esta cor de volta', () => change(s => { s.inks[k].off = false; })) : vazio(false, () => change(s => { s.inks[k].off = true; }))); return place(r); }
    const ids = pick.ids && [...pick.ids], now = new Set(ids ? ids.map(id => inkOf(S, P, id)) : [S.map[pick.tone]]), tone = ids ? P.tone[ids.at(-1)] : pick.tone, moved = ids ? ids.some(id => S.spots.has(id)) : S.map[tone] !== S.auto[tone];
    menu.replaceChildren(el('div', { className: 'inkrow' }, ...S.inks.map((q, k) => { const b = named(chip(q.c, k + 1, { onclick: () => give(k) }), `Usar a cor ${k + 1}`); b.classList.toggle('void', q.off); b.setAttribute('aria-pressed', now.size === 1 && now.has(k)); return b; })), vazio(now.size === 1 && now.has(-1), () => give(-1)),
      ...(S.inks.length < MAX_INKS ? [btn('Outra cor…', () => { const p = pick; ask(toHex(fine.colors[tone]), c => give(0, c, p)); })] : []), ...(moved ? [btn('Voltar à cor original', () => give(OWN))] : []));
    place(r);
  }
  function place(r) { // perto do que foi clicado, sem sair da janela
    menu.hidden = false; const b = box.getBoundingClientRect(), m = menu.getBoundingClientRect(), fit = (v, a, z) => Math.max(a, Math.min(z, v)); menu.style.left = fit(r.left - b.left, 8, b.width - m.width - 8) + 'px'; const low = r.bottom - b.top + 10; menu.style.top = (low + m.height < b.height - 8 ? low : Math.max(8, r.top - b.top - m.height - 10)) + 'px';
  }
  // Zoom em volta de um ponto da tela; arrastar anda pelo desenho
  const fitted = () => Math.min((view.clientWidth - 16) / fine.w, (view.clientHeight - 16) / fine.h);
  function zoomTo(z, x, y) { z = Math.max(1, Math.min(8, z)); const r = view.getBoundingClientRect(); x ??= r.left + r.width / 2; y ??= r.top + r.height / 2; const a = cv.getBoundingClientRect(), u = a.width ? (x - a.left) / a.width : .5, v = a.height ? (y - a.top) / a.height : .5, k = fitted() * z; zoom = z; menu.hidden = true; cv.style.width = fine.w * k + 'px'; cv.style.height = fine.h * k + 'px'; size.textContent = Math.round(z * 100) + '%'; const c = cv.getBoundingClientRect(); view.scrollLeft += c.left + u * c.width - x; view.scrollTop += c.top + v * c.height - y; }
  view.addEventListener('wheel', e => { e.preventDefault(); zoomTo(zoom * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
  let pull = null, moved = false; view.onpointerdown = e => { moved = false; if (e.pointerType === 'mouse' && !e.button && e.target === cv) pull = { x: e.clientX, y: e.clientY, l: view.scrollLeft, t: view.scrollTop }; };
  view.onpointermove = e => { if (!pull || !(e.buttons & 1)) { pull = null; return; } const dx = e.clientX - pull.x, dy = e.clientY - pull.y; if (moved || Math.hypot(dx, dy) > 5) { moved = true; menu.hidden = true; view.scrollLeft = pull.l - dx; view.scrollTop = pull.t - dy; } };
  view.onclick = e => {
    pull = null; if (moved) { moved = false; return; } const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * fine.w), y = Math.floor((e.clientY - r.top) / r.height * fine.h), id = x < 0 || y < 0 || x >= fine.w || y >= fine.h ? -1 : P.of[y * fine.w + x];
    if (id < 0) { closeMenu(); return draw(); } if (e.shiftKey && pick?.ids) { pick.ids.has(id) ? pick.ids.delete(id) : pick.ids.add(id); if (!pick.ids.size) { closeMenu(); return draw(); } } else pick = { ids: new Set([id]) };
    draw(); openMenu({ left: e.clientX, top: e.clientY, bottom: e.clientY });
  };
  box.addEventListener('pointerdown', e => { if (!menu.hidden && !menu.contains(e.target) && !view.contains(e.target)) { closeMenu(); draw(); } });
  function leave() { if (past.length && !confirm(tr('Descartar as mudanças nas cores?'))) return; gone(); }
  function confirmAll() { const r = result(S, fine, P); if (r.flat.colors.length <= r.off.size) return show('Pelo menos uma cor precisa ficar.'); gone(); done(r); }
  box.oncancel = e => { e.preventDefault(); if (!menu.hidden) { closeMenu(); draw(); } else leave(); };
  box.addEventListener('keydown', e => { e.stopPropagation(); const k = e.key.toLowerCase(); if (!(e.ctrlKey || e.metaKey)) return; if (k === 'z') walk(...(e.shiftKey ? [next, past] : [past, next])); else if (k === 'y') walk(next, past); else if (!['s', 'o', 'd'].includes(k)) return; e.preventDefault(); });
  let fit0 = 0; const watch = new ResizeObserver(() => requestAnimationFrame(() => { if (!box.open || Math.abs(fitted() - fit0) < .001) return; fit0 = fitted(); const shut = menu.hidden; zoomTo(zoom); menu.hidden = shut; })); box.onclose = () => gone(); const gone = () => { watch.disconnect(); if (box.open) box.close(); box.remove(); };
  document.body.append(box); box.showModal(); show(); fit0 = fitted(); zoomTo(1); watch.observe(view); return box;
}
