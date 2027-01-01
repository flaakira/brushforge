import { tr, getLang } from './i18n.js';
import { TOPICS, find } from './helpfind.js';
// Ajuda: o "?" liga um modo em que passar o mouse explica em poucas palavras e clicar abre a explicação completa, sem executar nada.
const $ = s => document.querySelector(s), el = (tag, props = {}, ...ch) => { const e = Object.assign(document.createElement(tag), props); e.append(...ch); return e; };
const byId = Object.fromEntries(TOPICS.map(t => [t.topic, t])), say = s => s.replace(/\{([^}]+)\}/g, (_, n) => tr(n));
const titleOf = t => (t.name ? tr(t.name) : t[getLang()].short);
let on = false, notify = () => {}, stash = [], over = null, flashing;
export const helping = () => on;

// ───────── Desenhos: caixas simples em perspectiva ─────────
const BLUE = ['#5b9fe3', '#86bcf0', '#3a7bbd'], ORANGE = ['#f2954a', '#f9b884', '#cc7230'], GHOST = ['#8fc4ff55', '#8fc4ff33', '#8fc4ff77'];
const poly = (p, f, more = '') => `<polygon points="${p.map(q => q.join()).join(' ')}" fill="${f}" ${more}/>`;
const box = (x, y, w, h, d = 16, c = BLUE) => { // x,y: canto de baixo, à esquerda, da frente
  const k = d * .6, l = c === GHOST ? 'stroke="#4b93dd" stroke-dasharray="3 2"' : '';
  return poly([[x, y - h], [x + w, y - h], [x + w, y], [x, y]], c[0], l) + poly([[x, y - h], [x + d, y - h - k], [x + w + d, y - h - k], [x + w, y - h]], c[1], l) + poly([[x + w, y - h], [x + w + d, y - h - k], [x + w + d, y - k], [x + w, y]], c[2], l);
};
const bedArt = x => poly([[x, 98], [x + 28, 74], [x + 112, 74], [x + 92, 98]], 'none', 'stroke="var(--ring)"') + `<path d="M${x + 46} 98l22-24M${x + 14} 86h88" stroke="var(--line)"/>`;
const word = (x, y, s, c = '#fff', size = 20, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${c}" text-anchor="middle" ${more}>${s}</text>`;
const arrow = (x1, y1, x2, y2, c = 'var(--ink)') => { const a = Math.atan2(y2 - y1, x2 - x1), p = s => `${x2 - 7 * Math.cos(a + s)} ${y2 - 7 * Math.sin(a + s)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}" stroke="${c}" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
const dash = (d, c = '#e0342b') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="5 3"/>`;
const cyl = (x, y, rx, h, c = ORANGE, l = '') => `<path d="M${x - rx} ${y - h}v${h}a${rx} ${rx * .35} 0 0 0 ${2 * rx} 0v${-h}z" fill="${c[0]}" ${l}/><ellipse cx="${x}" cy="${y - h}" rx="${rx}" ry="${rx * .35}" fill="${c[1]}" ${l}/>`;
const ART = { // antes, depois
  center: [bedArt(4) + box(18, 94, 20, 20, 12), bedArt(144) + box(184, 92, 20, 20, 12)],
  bed: [bedArt(4) + box(38, 58, 28, 24) + arrow(52, 64, 52, 84, '#e0342b'), bedArt(144) + box(178, 92, 28, 24)],
  stack: [box(10, 92, 40, 30) + box(74, 92, 22, 22, 12, ORANGE), box(174, 92, 40, 30) + box(186, 58, 22, 22, 12, ORANGE)],
  move: [box(24, 88, 32, 28) + arrow(62, 74, 100, 74, '#e0342b') + arrow(40, 56, 40, 20, '#2f63e0'), box(196, 72, 32, 28)],
  rotate: [box(36, 86, 24, 44) + dash('M22 98a34 9 0 0 0 66 0', '#1f9a3c'), box(168, 86, 52, 24)],
  scale: [box(40, 86, 26, 24) + arrow(80, 50, 96, 36), box(170, 94, 48, 46, 24)],
  fill: [box(28, 90, 46, 44, 24), box(168, 90, 46, 44, 24, [ORANGE[0], BLUE[1], BLUE[2]])],
  color: [box(28, 90, 46, 44, 24), box(168, 90, 46, 44, 24, ORANGE)],
  brush: [box(16, 88, 72, 40) + dash('M52 46V92'), box(152, 88, 30, 40) + box(200, 88, 30, 40)],
  split: [box(16, 88, 72, 40) + dash('M40 38L64 96'), poly([[150, 48], [174, 48], [188, 88], [150, 88]], BLUE[0]) + poly([[150, 48], [166, 38], [190, 38], [174, 48]], BLUE[1]) + poly([[188, 48], [230, 48], [230, 88], [202, 88]], ORANGE[0]) + poly([[188, 48], [204, 38], [246, 38], [230, 48]], ORANGE[1]) + poly([[230, 48], [246, 38], [246, 78], [230, 88]], ORANGE[2])],
  area: [box(16, 90, 72, 48) + dash('M36 54h30v24H36z'), box(152, 90, 72, 48) + poly([[172, 54], [202, 54], [202, 78], [172, 78]], '#1f4a78') + poly([[172, 78], [180, 72], [202, 72], [202, 78]], BLUE[1])],
  plane: [box(24, 92, 56, 52) + dash('M12 66h72l22-14', '#2f63e0'), box(164, 96, 56, 26) + box(164, 58, 56, 22, 16, ORANGE)],
  draw: [box(14, 90, 38, 24) + dash('M50 74c20 6 30-24 54-12', '#e0342b'), box(154, 90, 38, 24) + `<path d="M192 80c20 6 26-22 48-12" stroke="${BLUE[2]}" stroke-width="13" fill="none"/><path d="M194 71c18 6 24-22 48-12" stroke="${BLUE[1]}" stroke-width="7" fill="none"/>`],
  words: [box(14, 90, 74, 40) + arrow(52, 26, 52, 64), box(152, 90, 74, 40) + word(189, 78, 'ANA')],
  measure: [box(20, 90, 64, 40) + '<circle cx="20" cy="50" r="4" fill="#e0342b"/><circle cx="84" cy="50" r="4" fill="#e0342b"/>', box(160, 90, 64, 40) + dash('M160 50H224') + '<circle cx="160" cy="50" r="4" fill="#e0342b"/><circle cx="224" cy="50" r="4" fill="#e0342b"/>' + word(192, 74, '64 mm', '#fff', 14)],
  negative: [box(14, 92, 72, 34, 30) + cyl(64, 74, 13, 46, GHOST, 'stroke="#4b93dd" stroke-dasharray="3 2"'), box(154, 92, 72, 34, 30) + '<ellipse cx="205" cy="49" rx="13" ry="5" fill="#1f4a78"/><path d="M193 51a13 5 0 0 0 24 0a13 3 0 0 0-24 0" fill="#3a7bbd"/>'],
  shapes: [box(8, 88, 28, 28, 14) + cyl(78, 86, 16, 32), '<circle cx="172" cy="70" r="20" fill="#5b9fe3"/><circle cx="166" cy="63" r="7" fill="#86bcf0"/><path d="M222 46l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#f2954a"/>'],
  parts: [box(10, 90, 26, 24, 12) + box(54, 90, 26, 40, 12, ORANGE), [0, 1].map(i => `<rect x="150" y="${34 + i * 30}" width="92" height="22" rx="4" fill="${i ? 'var(--tint)' : 'none'}" stroke="var(--ring)"/><circle cx="163" cy="${45 + i * 30}" r="5" fill="${[BLUE, ORANGE][i][0]}"/><path d="M175 ${45 + i * 30}h38" stroke="var(--soft)" stroke-width="3"/><path d="M226 ${41 + i * 30}l8 8m0-8l-8 8" stroke="var(--soft)" stroke-width="1.500"/>`).join('')],
  mirror: [poly([[20, 90], [80, 90], [20, 40]], BLUE[0]), poly([[168, 90], [228, 90], [228, 40]], BLUE[0]) + dash('M154 26V100', '#8794a3')],
  combine: [box(10, 90, 44, 26) + box(66, 90, 22, 48, 14, ORANGE), box(156, 90, 44, 26) + box(200, 90, 22, 48, 14)],
  nav: [box(34, 86, 34, 34) + dash('M18 92a40 12 0 0 0 78-4', '#1f9a3c'), '<rect x="180" y="24" width="38" height="62" rx="19" fill="none" stroke="var(--ink)" stroke-width="2.200"/><path d="M199 24v26M180 50h38" stroke="var(--ink)" stroke-width="1.500"/><rect x="195" y="32" width="8" height="15" rx="4" fill="#f2954a"/>' + arrow(236, 50, 236, 30) + arrow(236, 60, 236, 80)],
};
const drawing = t => { const a = ART[t.art]; if (!a) return ''; const f = el('div', { className: 'helpart' }); f.innerHTML = `<svg viewBox="0 0 260 108" role="img" aria-label="${tr('Desenho de exemplo')}">${a[0]}${['nav', 'shapes', 'parts'].includes(t.art) ? '' : arrow(116, 62, 138, 62, 'var(--soft)')}${a[1]}</svg>`; return f; };

// ───────── O que está embaixo do mouse ─────────
const seen = e => e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
const matches = (e, t) => t.sel && e.matches(t.sel);
function topicOf(e) {
  for (; e && e !== document.body; e = e.parentElement) {
    if (e.id === 'helpbox' || e.id === 'helpbtn') return null;
    const t = TOPICS.find(t => matches(e, t)); if (t) return { t, e };
    if (e.id === 'opts') { const b = $('#tools [aria-pressed=true]'); return b ? { t: TOPICS.find(t => matches(b, t)), e } : null; }
  }
  return null;
}
function under(x, y) { // as propriedades ficam desligadas sem peça selecionada, mas também precisam de explicação
  const p = $('#props'), off = p.inert; if (off) p.inert = false;
  const e = document.elementFromPoint(x, y); if (off) p.inert = true;
  return topicOf(e);
}
function untip() { $('#helptip').hidden = true; over?.classList.remove('helpover'); over = null; for (const [e, t] of stash) if (!e.title) e.title = t; stash = []; }
function tip(hit) {
  if (hit?.e === over) return; untip(); if (!hit) return;
  over = hit.e; over.classList.add('helpover');
  for (const e of [...over.querySelectorAll('[title]')].concat(over)) hush(e); for (let e = over.parentElement; e; e = e.parentElement) hush(e);
  const b = $('#helptip'), r = over.getBoundingClientRect(); b.textContent = hit.t[getLang()].short; b.hidden = false;
  const w = b.offsetWidth, h = b.offsetHeight, below = r.bottom + 8 + h < innerHeight;
  b.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + 'px'; b.style.top = (below ? r.bottom + 8 : Math.max(6, r.top - h - 8)) + 'px';
}
const hush = e => { if (e.title) { stash.push([e, e.title]); e.title = ''; } }; // sem isso apareceriam duas explicações juntas

// ───────── Caixa da direita ─────────
function flash(t) {
  clearTimeout(flashing); document.querySelectorAll('.helpflash').forEach(e => e.classList.remove('helpflash'));
  const own = t.sel ? [...document.querySelectorAll(t.sel)].filter(seen) : [], tool = t.tool && $(`#tools [data-tool=${t.tool.split(':')[0]}]`), list = own.length ? own.slice(0, 24) : tool ? [tool] : [];
  const shut = !own.length && t.sel && $('#side').hidden && [...document.querySelectorAll(t.sel)].some(e => e.closest('#side')); if (shut) list.splice(0, list.length, $('#sidebtn'));
  const mini = !own.length && !shut && t.sel && $('#side').classList.contains('mini') && [...document.querySelectorAll(t.sel)].some(e => e.closest('#side')); if (mini) list.splice(0, list.length, $('#sidemini'));
  if (list[0]) list[0].scrollIntoView({ block: 'nearest' });
  list.forEach(e => e.classList.add('helpflash')); flashing = setTimeout(() => list.forEach(e => e.classList.remove('helpflash')), 4000);
  return own.length ? 'own' : shut ? 'shut' : mini ? 'mini' : tool ? 'tool' : t.sel ? 'none' : '';
}
const chip = t => el('button', { type: 'button', textContent: titleOf(t), onclick: () => show(t) });
const chips = (title, list) => (list.length ? [el('h4', { textContent: tr(title) }), el('div', { className: 'helpchips' }, ...list.map(chip))] : []);
function show(t, others) {
  const b = t[getLang()], where = flash(t), out = $('#helpout');
  const kin = others || TOPICS.filter(o => o !== t && o.tool && t.topic === o.tool.split(':')[0] && o.topic !== t.topic);
  const items = b.steps.map(s => el(b.steps.length > 1 ? 'li' : 'p', { textContent: say(s) }));
  out.replaceChildren(el('h3', { textContent: titleOf(t) }), ...(t.name ? [el('p', { className: 'helpshort', textContent: b.short })] : []), ...[drawing(t)].filter(Boolean), ...(b.steps.length > 1 ? [el('ol', {}, ...items)] : items),
    ...(where === 'shut' ? [el('p', { className: 'helpnote', textContent: tr('Esta opção está na aba Peças, que está fechada. Clique em Peças, no topo, para abrir.') })] : where === 'mini' ? [el('p', { className: 'helpnote', textContent: tr('Esta opção está no painel recolhido. Clique no nome em pé, à direita, para abrir.') })] : where === 'tool' && t.sel ? [el('p', { className: 'helpnote', textContent: tr('Esta opção aparece depois que você escolhe a ferramenta que está piscando.') })] : where === 'none' ? [el('p', { className: 'helpnote', textContent: tr('Esta opção ainda não está na tela. Ela aparece quando puder ser usada, por exemplo com uma peça selecionada.') })] : []),
    ...chips('Veja também', kin));
  out.scrollTop = 0;
}
function welcome() {
  $('#helpout').replaceChildren(el('p', { textContent: tr('Passe o mouse em qualquer opção para ver uma explicação curta. Clique nela para ver a explicação completa aqui.') }),
    el('p', { className: 'helpnote', textContent: tr('Com a ajuda aberta, os botões só explicam: nada é alterado na sua peça.') }), ...chips('Perguntas comuns', ['hole', 'keychain', 'text', 'stack', 'cut', 'nav', 'save'].map(i => byId[i])));
}
function ask(q) {
  if (!q.trim()) return welcome(); const r = find(q, getLang(), tr);
  if (r.length) return show(r[0].t, r.slice(1, 4).filter(x => x.s > r[0].s * .35).map(x => x.t));
  $('#helpout').replaceChildren(el('p', { textContent: tr('Não encontrei esse assunto. Tente com outras palavras, como "furar", "pintar" ou "salvar", ou escolha abaixo.') }), ...chips('Perguntas comuns', ['hole', 'text', 'cut', 'colors', 'dims', 'combine', 'save'].map(i => byId[i])));
}
// ───────── Enviar erro ou ideia: o app não envia nada; só abre a página do formulário já preenchida, e a pessoa confere e envia ─────────
const FORM = 'https://tally.so/r/1WMyKQ?tipo={kind}&texto={text}&etapas={steps}&versao={version}&idioma={lang}'; // endereço do formulário, com {kind}, {text}, {steps}, {version} e {lang}. Vazio: o botão não aparece
const KINDS = [['Erro', 'O que você estava fazendo e o que aconteceu?'], ['Melhoria', 'O que já existe e poderia ficar melhor?'], ['Pedido', 'O que você gostaria que o app fizesse?']];
// Marca do envio de erro sem etapas; em duas línguas, como o formulário, para quem envia e para quem lê
const FLAGS = ['[Nenhuma etapa feita no app / No steps made in the app]', '[Etapas apagadas antes de enviar / Steps deleted before sending]'];
let kind = 0, draft = '', recent = () => [], shoot = () => null;
const LINK = /[a-z][\w+.-]*:\/\/|www\.|[\w-]+\.(com|net|org|info|xyz|top|site|online|ru|br|io|ly|me)\b/i; // cortesia: a conferência de verdade é na leitura dos envios
function report() {
  untip(); flash({});
  const check = () => { const bad = LINK.test(area.value + (kind ? '' : ' ' + trail.value)); go.disabled = !area.value.trim() || bad; warn.hidden = !bad; };
  const area = el('textarea', { value: draft, maxLength: 600, rows: 5, oninput: () => { draft = area.value; check(); } });
  const trail = el('textarea', { value: recent().slice(-8).map((s, i) => `${i + 1}. ${tr(s)}`).join('\n').slice(0, 400), maxLength: 400, rows: 4, oninput: () => check() });
  let shot = null; const has = shoot(), frame = el('div', { className: 'helpshot', hidden: true }), tick = el('input', { type: 'checkbox', onchange: async () => { // nada é salvo sem marcar e continuar
    shot = null; frame.hidden = !tick.checked; frame.replaceChildren(); if (!tick.checked) return; const c = shoot(); if (!c) return;
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', tr('Imagem do projeto')); frame.replaceChildren(c, note('Ao continuar, a imagem “BrushForge-3D.png” é salva nos seus Downloads. Anexe-a no formulário.'));
    go.disabled = true; const b = await new Promise(ok => c.toBlob(ok, 'image/png')); if (tick.checked && c.isConnected) shot = b; check();
  } });
  const pic = el('div', { hidden: !has }, el('label', { className: 'helppic' }, tick, tr('Incluir imagem do projeto')), frame);
  const go = el('button', { type: 'button', className: 'primary', textContent: tr('Continuar'), onclick: () => {
    const v = { kind: KINDS[kind][0], text: draft.trim(), steps: kind ? '' : trail.value.trim() || FLAGS[recent().length ? 1 : 0], version: $('#updmenu').dataset.version, lang: getLang() };
    if (shot) { const url = URL.createObjectURL(shot); el('a', { href: url, download: 'BrushForge-3D.png' }).click(); setTimeout(() => URL.revokeObjectURL(url), 6e4); }
    open(FORM.replace(/\{(\w+)\}/g, (_, k) => encodeURIComponent(v[k])), '_blank', 'noopener');
  } });
  const warn = el('p', { className: 'helpnote', role: 'alert', textContent: tr('Tire os links do texto para continuar.') });
  const note = t => el('p', { className: 'helpnote', textContent: tr(t) });
  const only = el('label', { className: 'helptrail' }, tr('Últimas etapas (apague o que não quiser enviar)'), trail), print = note('No formulário, você pode anexar um print em PNG ou JPG. Não mostre dados pessoais.');
  const none = note('Você ainda não fez nada no app. Conte com detalhes o que aconteceu. O envio irá marcado como “sem etapas”.');
  const row = el('div', { className: 'seg helpkinds' }, ...KINDS.map(([n], i) => el('button', { type: 'button', textContent: tr(n), onclick: () => { kind = i; pick(); area.focus(); } })));
  const pick = () => { [...row.children].forEach((b, i) => b.setAttribute('aria-pressed', i === kind)); area.placeholder = tr(KINDS[kind][1]); area.setAttribute('aria-label', area.placeholder); only.hidden = kind > 0 || !recent().length; none.hidden = kind > 0 || !!recent().length; print.hidden = kind > 0; check(); };
  pick();
  $('#helpout').replaceChildren(el('h3', { textContent: tr('Enviar erro ou ideia') }), row, area, only, none, pic, warn, go,
    note('Abre o formulário no navegador, com seu texto pronto. Confira e envie por lá. Não precisa de conta.'), print,
    note('Vão junto a versão do app e o idioma. Seus projetos e arquivos não são enviados.'));
  area.focus();
}
const IDLE = 20000; let idleTimer, keep = false, mouse = '';
const awake = () => { clearTimeout(idleTimer); if (on) idleTimer = setTimeout(() => setHelp(false, true), IDLE); }; // parada por 20 s, fecha sozinha
export function setHelp(v, alone = false) {
  if (v === on) return; on = v; untip(); flash({}); const b = $('#helpbtn'); b.setAttribute('aria-expanded', on); $('#helpbox').hidden = !on; document.body.classList.toggle('helping', on); notify(on);
  awake();
  if (on) { if (!keep) { $('#helpq').value = ''; welcome(); } $('#helpq').focus(); } else if (alone) document.activeElement?.blur(); else b.focus();
  keep = alone; // se fechou sozinha, reabre na mesma explicação
}
export function startHelp(changed, steps, photo) {
  notify = changed; $('#helpbtn').onclick = () => setHelp(!on); $('#helpclose').onclick = () => setHelp(false);
  $('#helpform').onsubmit = e => { e.preventDefault(); ask($('#helpq').value); };
  recent = steps; shoot = photo; $('#helpsend').hidden = !FORM; $('#helpsend').onclick = report;
  const inside = e => e.target.closest?.('#helpbox,#helpbtn'), canvas = e => e.target.closest?.('#view');
  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  for (const n of ['pointerdown', 'keydown', 'wheel', 'input']) addEventListener(n, awake, { capture: true, passive: true });
  addEventListener('pointermove', e => { const at = e.clientX + ',' + e.clientY; if (at !== mouse) { mouse = at; awake(); } }, true);
  addEventListener('pointermove', e => { if (on) tip(e.buttons || inside(e) || canvas(e) ? null : under(e.clientX, e.clientY)); }, true);
  document.addEventListener('pointerleave', () => on && untip());
  addEventListener('pointerdown', e => { if (!on || inside(e) || canvas(e)) return; stop(e); if (e.button) return; const h = under(e.clientX, e.clientY); if (h) show(h.t); }, true);
  addEventListener('click', e => { if (!on || inside(e) || canvas(e)) return; stop(e); if (!e.detail) { const h = topicOf(e.target); if (h) show(h.t); } }, true); // detail 0: Enter ou espaço num botão
  for (const n of ['mousedown', 'dblclick', 'contextmenu', 'dragover', 'drop']) addEventListener(n, e => { if (on && !(inside(e) && n !== 'drop' && n !== 'dragover') && !(canvas(e) && n === 'mousedown')) stop(e); }, true);
  addEventListener('focusin', e => { if (on && e.target.matches?.(':focus-visible') && !inside(e)) tip(topicOf(e.target)); });
  addEventListener('keydown', e => {
    if (!on) return; if (e.key === 'Escape') { stop(e); return setHelp(false); }
    if (inside(e)) { if (!e.ctrlKey || !/^[acvxz]$/i.test(e.key)) { if (e.ctrlKey && /^[sdyo]$/i.test(e.key)) stop(e); } return; }
    if (/^(Tab|F\d+)$/.test(e.key) || (e.ctrlKey && /^[-+=0r]$/i.test(e.key)) || (/^(Enter| )$/.test(e.key) && e.target.closest?.('button'))) return; stop(e);
  }, true);
  $('#helpbox').addEventListener('keydown', e => e.stopPropagation());
}
