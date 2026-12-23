// Abertura: a bigorna cai inclinada, o pincel encosta na ponta mais alta e a tinta escorre até formar o ícone.
// Roda enquanto o app carrega. "film" não usa nada de fora: vai inteira para um Worker, para não engasgar durante o carregamento.
function film(canvas, w, h, dpr, dark, still, done) {
  canvas.width = w * dpr; canvas.height = h * dpr; const main = canvas.getContext('2d'), zoom = Math.min(1.25, w / 330, h / 470), S = zoom * dpr;
  const TILE = new Path2D(); TILE.roundRect(6, 6, 244, 244, 54);
  const ANVIL = new Path2D('M34 92H222V118C222 124 218 128 210 128H190C170 128 160 142 160 158V172H188C196 172 200 178 200 186V206H72V186C72 178 76 172 84 172H108V158C108 140 96 134 80 130C56 124 38 114 34 92Z');
  const PAINT = new Path2D('M66 58C66 46 76 44 86 46C112 52 140 38 176 44C204 48 222 62 222 84V108A10 10 0 0 1 202 108V106A9 9 0 0 0 184 106V138A11 11 0 0 1 162 138V112A9 9 0 0 0 144 112V122A10 10 0 0 1 124 122V108A9 9 0 0 0 106 106C98 108 60 108 34 92C54 92 66 78 66 58Z');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), k = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, p) => a + (b - a) * p;
  const out = p => 1 - (1 - p) ** 3, inn = p => p ** 3, io = p => (p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2), back = p => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
  const layer = () => { const W = Math.ceil(256 * S), H = Math.ceil(300 * S), c = (typeof document === 'undefined' ? new OffscreenCanvas(W, H) : Object.assign(document.createElement('canvas'), { width: W, height: H })).getContext('2d'); c.scale(S, S); return c; };
  const la = layer(), lb = layer();
  const wipe = c => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 9999, 9999); c.restore(); };
  const tileFill = c => { const g = c.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, '#6a4cf0'); g.addColorStop(1, '#2a1a8a'); return g; };
  // pinta "shape" só onde a máscara foi desenhada
  function masked(c, shape, fill, mask) {
    wipe(la); la.fillStyle = la.strokeStyle = '#000'; la.lineCap = la.lineJoin = 'round'; mask(la);
    la.save(); la.globalCompositeOperation = 'source-in'; la.fillStyle = fill; wipe(lb); lb.fillStyle = fill; lb.fill(shape); la.setTransform(1, 0, 0, 1, 0, 0); la.drawImage(lb.canvas, 0, 0); la.restore();
    c.drawImage(la.canvas, 0, 0, 256, 300);
  }
  function brush(c, x, y, angle, wet, bend = 0, size = 1, alpha = 1) { // x, y: ponta das cerdas
    c.save(); c.globalAlpha = alpha; c.translate(x, y); c.rotate(angle); c.scale(size, size);
    const hair = new Path2D(); hair.moveTo(-17, -46); hair.bezierCurveTo(-22, -30, -17 + bend * .5, -12, bend, 0); hair.bezierCurveTo(19 + bend * .5, -8, 23, -28, 17, -46); hair.closePath();
    c.fillStyle = '#3b2b4f'; c.fill(hair); c.save(); c.clip(hair); c.fillStyle = wet; c.beginPath(); c.moveTo(-40, 10); c.lineTo(-40, -22); c.quadraticCurveTo(-12, -34, 0, -25); c.quadraticCurveTo(12, -17, 40, -30); c.lineTo(40, 10); c.fill();
    c.strokeStyle = '#0002'; c.lineWidth = 1.6; for (const h of [-9, 0, 9]) { c.beginPath(); c.moveTo(h, -46); c.quadraticCurveTo(h * 1.1, -20, bend * .9 + h * .2, -3); c.stroke(); } c.restore();
    const m = c.createLinearGradient(-19, 0, 19, 0); m.addColorStop(0, '#8d97a8'); m.addColorStop(.35, '#eef2f8'); m.addColorStop(1, '#7c8698'); c.fillStyle = m; c.beginPath(); c.roundRect(-19, -70, 38, 26, 4); c.fill(); c.fillStyle = '#0002'; c.fillRect(-19, -62, 38, 2.4); c.fillRect(-19, -54, 38, 2.4);
    const w = c.createLinearGradient(-14, 0, 14, 0); w.addColorStop(0, '#c9372c'); w.addColorStop(.4, '#f0604d'); w.addColorStop(1, '#a92a22'); c.fillStyle = w; c.beginPath(); c.moveTo(-14, -70); c.bezierCurveTo(-18, -100, -8, -118, -7, -150); c.quadraticCurveTo(-7, -166, 0, -166); c.quadraticCurveTo(7, -166, 7, -150); c.bezierCurveTo(8, -118, 18, -100, 14, -70); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -155, 2.6, 0, 7); c.fill(); c.restore();
  }
  const DRIPS = [[134, 122, 10], [173, 138, 11], [212, 108, 10]];
  const drip = (c, i, p) => { if (p <= 0) return; const [x, y, r] = DRIPS[i]; c.lineWidth = r * 2 + 3; c.beginPath(); c.moveTo(x, 84); c.lineTo(x, mix(88, y + 1.5, p)); c.stroke(); };
  const shine = (c, p) => { if (p <= 0) return; c.save(); c.strokeStyle = '#ffd15c'; c.lineWidth = 12; c.lineCap = 'round'; c.setLineDash([102 * p, 400]); c.stroke(new Path2D('M88 64C116 70 146 56 186 64')); c.restore(); };
  const word = (c, p) => { if (p <= 0) return; c.save(); c.globalAlpha = p; c.fillStyle = dark ? '#e6ebf1' : '#2f2357'; c.font = '700 30px "Segoe UI", system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('BrushForge', 128, 285 + 8 * (1 - out(p))); c.restore(); };
  const pop = (c, s, x = 128, y = 128) => { c.translate(x, y); c.scale(s, s); c.translate(-x, -y); };
  function draw(c, t) {
    const land = inn(k(t, .06, .32)), hit = .6, down = inn(k(t, 1.12, 1.36)), wob = t > .32 ? Math.exp(-(t - .32) * 9) * Math.sin((t - .32) * 26) * .07 : 0, push = t > hit ? Math.exp(-(t - hit) * 6) * Math.sin((t - hit) * 15) * .06 : 0;
    const tilt = (.3 + wob - push) * (1 - down) + (t > 1.36 ? .035 * Math.exp(-(t - 1.36) * 11) * Math.abs(Math.sin((t - 1.36) * 17)) : 0), sx = -24 * (1 - down), sy = -235 * (1 - land), sq = t > 1.36 ? .05 * Math.exp(-(t - 1.36) * 12) * Math.cos((t - 1.36) * 30) : 0;
    const shake = (t > .32 ? 4 * Math.exp(-(t - .32) * 14) * Math.sin((t - .32) * 60) : 0) + (t > 1.36 ? 5 * Math.exp(-(t - 1.36) * 14) * Math.sin((t - 1.36) * 60) : 0);
    const world = (x, y) => [200 + sx + (x - 200) * Math.cos(tilt) - (y - 206) * Math.sin(tilt), 206 + sy + (x - 200) * Math.sin(tilt) + (y - 206) * Math.cos(tilt)];
    c.save(); c.translate(0, shake); c.save(); pop(c, back(k(t, 0, .2)) || .001); c.fillStyle = tileFill(c); c.fill(TILE); c.restore();
    c.save(); if (t < .36) c.clip(TILE); c.translate(200 + sx, 206 + sy); c.rotate(tilt); c.scale(1 + sq, 1 - sq); c.translate(-200, -206); if (t > .06) { c.fillStyle = '#f4f6fb'; c.fill(ANVIL); }
    if (t > hit) {
      const f = k(t, hit, 1.16), run = mix(56, 292, f < .5 ? 1.5 * f * f + .25 * f : 1 - (1 - f) ** 1.6 * 1.515), up = out(k(t, hit, hit + .22));
      masked(c, PAINT, '#ff8a1f', m => {
        const top = mix(88, 36, up); m.beginPath(); m.moveTo(-10, 104); m.lineTo(run - 10, 104); m.bezierCurveTo(run + 8, 102, run + 6, 84, run - 14, 80); m.bezierCurveTo(run - 40, 74, run - 40, top + 6, run - 78, top); m.lineTo(-10, top); m.fill();
        if (f >= 1) m.fillRect(0, 0, 256, 104); DRIPS.forEach((_, i) => { const a = [.84, .95, 1.03][i]; drip(m, i, .3 * out(k(t, a, a + .2)) + .7 * out(k(t, 1.2 + i * .04, 1.62))); });
      });
    }
    shine(c, io(k(t, 1.42, 1.72))); c.restore();
    c.fillStyle = '#ff8a1f'; // gotas que pingam da ponta mais baixa e respingos do toque
    for (const [a, r] of [[1.04, 6], [1.12, 4.5], [1.2, 5.5]]) { const u = t - a; if (u > 0 && u < .42) { const g = k(u, 0, .08), y = 124 + 6 * g + 620 * Math.max(0, u - .06) ** 2; c.save(); c.globalAlpha = 1 - k(y, 180, 214); c.beginPath(); c.moveTo(214, y - r * 2.1 * g); c.quadraticCurveTo(214 + r * 1.1, y - r * .3, 214 + r * .9 * g, y + r * .3); c.arc(214, y + r * .3, r * .9 * g, 0, Math.PI); c.quadraticCurveTo(214 - r * 1.1, y - r * .3, 214, y - r * 2.1 * g); c.fill(); c.restore(); } }
    const u = t - hit, q = [78, 56]; if (u > 0 && u < .5) { c.save(); c.globalAlpha = 1 - k(u, .3, .5); for (const [vx, vy, r] of [[90, -120, 5], [30, -165, 6], [-45, -150, 4.5], [-95, -95, 5.5], [-70, -30, 4]]) { c.beginPath(); c.ellipse(q[0] + vx * u * 1.3, q[1] - 18 + vy * u * 1.3 + 480 * u * u, r * .85, r * 1.1, Math.atan2(vy * 1.3 + 960 * u, vx * 1.3) + Math.PI / 2, 0, 7); c.fill(); } c.restore(); }
    c.restore();
    const i = io(k(t, .3, hit)), slide = io(k(t, hit, .9)), o = inn(k(t, .9, 1.26)), [bx, by] = world(mix(52, 92, slide), 88);
    if (t > .3 && t < 1.26) brush(c, mix(-44, bx, i) - 70 * o, mix(-70, by, i) - 190 * o, -(mix(1, .5, i) + .18 * slide + .25 * o), '#ff8a1f', t > hit ? -11 * out(k(t, hit, hit + .1)) * (1 - k(t, .9, 1)) : 0, 1);
    word(c, k(t, 1.45, 1.8));
  }
  const show = t => { main.setTransform(1, 0, 0, 1, 0, 0); main.clearRect(0, 0, canvas.width, canvas.height); main.setTransform(S, 0, 0, S, w / 2 * dpr - 128 * S, h / 2 * dpr - 150 * S); draw(main, t); };
  if (still) { show(2); setTimeout(done, 500); return; }
  let start; const next = now => { start ??= now; const t = (now - start) / 1000 * 1.08; show(Math.min(2, t)); // segue o relógio: aparelho lento pula quadros, não demora mais
    if (t < 1.85) requestAnimationFrame(next); else done(); };
  requestAnimationFrame(next);
}
window.splashDone = new Promise(ok => {
  const box = document.createElement('div'), canvas = document.createElement('canvas'); box.id = 'splash'; box.translate = false; box.setAttribute('aria-hidden', 'true'); box.append(canvas); document.body.append(box);
  let over = false, worker, link;
  const end = () => { if (over) return; over = true; removeEventListener('keydown', key, true); box.classList.add('off'); setTimeout(() => { box.remove(); worker?.terminate(); if (link) URL.revokeObjectURL(link); ok(); }, 150); };
  const key = e => { if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return; e.stopImmediatePropagation(); if (!e.ctrlKey && !e.metaKey && !e.altKey && !/^F\d/.test(e.key)) e.preventDefault(); end(); };
  addEventListener('keydown', key, true); box.onpointerdown = end; setTimeout(end, 1850); // com o sumiço, no máximo 2 segundos
  try {
    const a = [innerWidth, innerHeight, Math.min(2, devicePixelRatio || 1), document.documentElement.dataset.theme === 'dark', matchMedia('(prefers-reduced-motion: reduce)').matches];
    if (canvas.transferControlToOffscreen && window.Worker) {
      link = URL.createObjectURL(new Blob([`onmessage = e => (${film})(...e.data, () => postMessage(1))`], { type: 'text/javascript' }));
      worker = new Worker(link); worker.onmessage = worker.onerror = end; const off = canvas.transferControlToOffscreen(); worker.postMessage([off, ...a], [off]);
    } else film(canvas, ...a, end);
  } catch (e) { console.warn(e); end(); }
});
