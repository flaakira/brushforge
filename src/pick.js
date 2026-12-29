// Caixa de escolher cor, com OK e Cancelar: a do navegador não tem botão para confirmar. Enter confirma e Esc cancela.
const el = (tag, props = {}, ...ch) => { const e = Object.assign(document.createElement(tag), props); e.append(...ch); return e; }, hold = (v, a = 0, z = 1) => Math.max(a, Math.min(z, v));
export function toHsv(hex) { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), v = Math.max(r, g, b), d = v - Math.min(r, g, b), h = !d ? 0 : v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, v ? d / v : 0, v]; }
export function fromHsv([h, s, v]) { return '#' + [5, 3, 1].map(n => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, '0'); }).join(''); }
// "#abc", "abc" ou "aabbcc" → "#aabbcc"; o que não for cor → null
export function clean(t) { t = t.trim().replace(/^#/, '').toLowerCase(); if (/^[0-9a-f]{3}$/.test(t)) t = [...t].map(c => c + c).join(''); return /^[0-9a-f]{6}$/.test(t) ? '#' + t : null; }
// live(cor): chamado a cada mudança, para quem quiser mostrar antes do OK. Devolve a cor, ou null se cancelar
export function pickColor(hex, live) {
  return new Promise(done => { // end() responde na hora do clique: o aviso de fechamento do navegador pode atrasar
    let at = toHsv(hex), now = hex; const end = v => { box.onclose = null; if (box.open) box.close(); box.remove(); done(v); }; const dot = el('i'), area = el('div', { className: 'pickarea', tabIndex: 0, role: 'group', ariaLabel: 'Intensidade e brilho' }, dot), hue = el('input', { type: 'range', min: 0, max: 359, step: 1, ariaLabel: 'Tom', oninput: () => { at[0] = +hue.value; set(); } });
    const fresh = el('span'), code = el('input', { type: 'text', maxLength: 7, spellcheck: false, autocomplete: 'off', ariaLabel: 'Código da cor', translate: false, onfocus: () => code.select(), oninput: () => { const c = clean(code.value); code.setAttribute('aria-invalid', !c); ok.disabled = !c; if (c) { at = toHsv(c); show(c, true); } } }), old = el('span'); old.style.background = hex;
    const ok = el('button', { type: 'button', className: 'primary', textContent: 'OK', translate: false, onclick: () => end(now) }), drop = el('button', { type: 'button', textContent: 'Pegar uma cor da tela', hidden: !window.EyeDropper, onclick: async () => { try { const r = await new EyeDropper().open(), c = clean(r.sRGBHex); if (c) { at = toHsv(c); show(c); } } catch { /* desistiu */ } ok.focus(); } });
    const box = el('dialog', { id: 'pickbox' }, el('h2', { id: 'picktitle', textContent: 'Escolher cor' }), area, hue, el('div', { className: 'pickrow' }, el('div', { className: 'pickpair' }, old, fresh), code), drop, el('footer', {}, el('button', { type: 'button', textContent: 'Cancelar', onclick: () => end(null) }), ok)); box.setAttribute('aria-labelledby', 'picktitle');
    old.title = 'Cor de antes'; fresh.title = 'Cor nova';
    function show(c, typing) { const same = c === now; now = c; hue.value = Math.round(at[0]) % 360; area.style.backgroundColor = fromHsv([at[0], 1, 1]); dot.style.left = at[1] * 100 + '%'; dot.style.top = (1 - at[2]) * 100 + '%'; dot.style.background = fresh.style.background = c; if (!typing) { code.value = c; code.removeAttribute('aria-invalid'); ok.disabled = false; } if (!same) live?.(c); }
    const set = () => show(fromHsv(at)), move = e => { const r = area.getBoundingClientRect(); at[1] = hold((e.clientX - r.left) / r.width); at[2] = 1 - hold((e.clientY - r.top) / r.height); set(); };
    area.onpointerdown = e => { if (e.button) return; try { area.setPointerCapture(e.pointerId); } catch { /* sem captura: segue só dentro do quadro */ } move(e); }; area.onpointermove = e => { if (e.buttons & 1) move(e); };
    box.addEventListener('keydown', e => {
      e.stopPropagation(); if (e.key === 'Enter' && !e.isComposing && e.target.tagName !== 'BUTTON') { e.preventDefault(); ok.click(); }
      const go = e.target === area && { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (go) { e.preventDefault(); const k = e.shiftKey ? .1 : .01; at[1] = hold(at[1] + go[0] * k); at[2] = hold(at[2] + go[1] * k); set(); }
    });
    box.oncancel = e => { e.preventDefault(); e.stopPropagation(); end(null); }; box.onclose = () => end(null); document.body.append(box); show(hex); box.showModal(); area.focus({ focusVisible: false });
  });
}
// Níveis com mm diferentes que vão virar um só. list: [{ mm, colors }], do menor ao maior. Devolve os mm escolhidos, ou null se fechar
export function pickHeight(list) {
  return new Promise(done => {
    const end = v => { box.onclose = null; if (box.open) box.close(); box.remove(); done(v); }, opts = list.map(x => { const dots = x.colors.map(c => { const i = el('i'); i.style.background = c; return i; }); return el('button', { type: 'button', onclick: () => end(x.mm) }, el('span', {}, ...dots), el('b', { textContent: `${x.mm} mm` })); });
    const box = el('dialog', { id: 'heightbox' }, el('h2', { id: 'heighttitle', textContent: 'Qual altura manter?' }), el('p', { textContent: 'As cores marcadas têm mm diferentes. O grupo fica com um só.' }), el('div', { className: 'heights' }, ...opts), el('p', { textContent: 'Se você fechar, fica o menor.' }), el('footer', {}, el('button', { type: 'button', textContent: 'Fechar', onclick: () => end(null) }))); box.setAttribute('aria-labelledby', 'heighttitle');
    box.addEventListener('keydown', e => e.stopPropagation()); box.oncancel = e => { e.preventDefault(); e.stopPropagation(); end(null); }; box.onclose = () => end(null); document.body.append(box); box.showModal(); opts[0].focus({ focusVisible: false });
  });
}
