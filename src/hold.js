// Setinhas das caixas de número: segurando o mouse, o valor corre e faz uma pausa curta nas medidas redondas, para parar fácil onde quiser.
// Medidas (passo menor que 1): até 5, a cada 0,5; acima de 5, a cada 1. Números inteiros (graus, %): a cada 5. Vale para o aplicativo inteiro.
const WAIT = 400, RUN = 50, REST = 450, ARROWS = 18, mark = (v, step) => (step >= 1 ? 5 : Math.abs(v) <= 5 + 1e-6 ? .5 : 1);
// Chegou a uma medida redonda (ou passou por ela) ao ir de a para b?
export function rests(a, b, step) { const m = mark(b, step), at = v => (b > a ? Math.floor(v / m + 1e-6) : Math.ceil(v / m - 1e-6)); return at(a) !== at(b); }
// Próximo múltiplo do passo: 1,2 vai para 1,5 e 79,97 vai para 80. (O do navegador conta a partir do mínimo e nunca caía em número redondo.)
export function next(v, step, up, min, max) { const k = v / step, n = up ? Math.floor(k + 1e-6) + 1 : Math.ceil(k - 1e-6) - 1; return Math.min(max, Math.max(min, +(n * step).toFixed(4))); }
export function holdArrows() {
  document.addEventListener('mousedown', e => {
    const i = e.target; if (e.button || i.tagName !== 'INPUT' || i.type !== 'number' || i.disabled || i.readOnly || i.step === 'any') return;
    const r = i.getBoundingClientRect(), s = getComputedStyle(i), rtl = s.direction === 'rtl', side = rtl ? 'Left' : 'Right', far = parseFloat(s[`border${side}Width`]) + parseFloat(s[`padding${side}`]) + ARROWS; if ((rtl ? e.clientX - r.left : r.right - e.clientX) > far) return;
    const up = e.clientY < r.top + r.height / 2; e.preventDefault(); i.focus({ preventScroll: true }); if (!i.isConnected) return; const step = +i.step || 1; let late = 0, moved = false;
    const go = first => { const a = +i.value, b = next(a, step, up, i.min === '' ? -Infinity : +i.min, i.max === '' ? Infinity : +i.max); if (b === a || (b > a) !== up) return; i.value = b; moved = true; i.dispatchEvent(new Event('input', { bubbles: true })); late = setTimeout(go, first === true ? WAIT : rests(a, b, step) ? REST : RUN); };
    const end = () => { clearTimeout(late); for (const [t, k] of ends) t.removeEventListener(k, end, true); if (moved) i.dispatchEvent(new Event('change', { bubbles: true })); }, ends = [[window, 'mouseup'], [window, 'blur'], [document, 'dragstart'], [document, 'contextmenu']]; for (const [t, k] of ends) t.addEventListener(k, end, true);
    go(true);
  }, true);
}
