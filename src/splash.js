// Abertura em 3D: a bigorna cai inclinada e ganha volume, o pincel passa, a tinta pinga e tudo volta de frente, como no ícone.
// Roda enquanto o app carrega. "film" não usa nada de fora: vai inteira para um Worker, para não engasgar durante o carregamento.
function film(canvas, w, h, dpr, dark, still, done) {
  canvas.width = w * dpr; canvas.height = h * dpr; const main = canvas.getContext('2d'), zoom = Math.min(1.25, w / 330, h / 470), far = h / 2 / zoom; // far: distância até sair da tela
function flat(d, N = 7) { // caminho SVG (M H V C A h v Z) para pontos
  const T = d.match(/[MHVCAZ]|-?[\d.]+/g), P = []; let i = 0, x = 0, y = 0, c; const n = () => +T[i++];
  while (i < T.length) { if (/[A-Z]/.test(T[i])) c = T[i++];
    if (c === 'Z') break; if (c === 'M') { x = n(); y = n(); P.push([x, y]); } else if (c === 'H') { x = n(); P.push([x, y]); } else if (c === 'V') { y = n(); P.push([x, y]); }
    else if (c === 'C') { const a = [n(), n(), n(), n(), n(), n()]; for (let k = 1; k <= N; k++) { const t = k / N, u = 1 - t; P.push([u*u*u*x + 3*u*u*t*a[0] + 3*u*t*t*a[2] + t*t*t*a[4], u*u*u*y + 3*u*u*t*a[1] + 3*u*t*t*a[3] + t*t*t*a[5]]); } x = a[4]; y = a[5]; }
    else if (c === 'A') { const r = n(); n(); n(); n(); const s = n(), X = n(), Y = n(), cx = (x + X) / 2, cy = (y + Y) / 2, R = Math.hypot(X - x, Y - y) / 2, a0 = Math.atan2(y - cy, x - cx); for (let k = 1; k <= 10; k++) { const a = a0 + (s ? 1 : -1) * Math.PI * k / 10; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } x = X; y = Y; } }
  const Q = P.filter((p, j) => { const q = P[(j + 1) % P.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > .05; }).map(p => [p[0] - 128, 206 - p[1]]);
  return area(Q) < 0 ? Q.reverse() : Q; }
const area = P => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const round = (w, h, r) => { const P = []; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([a, b, q]) => { for (let k = 0; k <= 10; k++) { const t = (q + k / 10) * Math.PI / 2; P.push([a * (w / 2 - r) + r * Math.cos(t), b * (h / 2 - r) + r * Math.sin(t)]); } }); return P; };
function ears(P) { const I = P.map((_, i) => i), T = [], X = (a, b, c) => (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0]); let guard = 9999;
  while (I.length > 3 && guard--) { let ok = false; for (let i = 0; i < I.length; i++) { const a = I[(i + I.length - 1) % I.length], b = I[i], c = I[(i + 1) % I.length]; if (X(P[a], P[b], P[c]) <= 1e-9) continue;
      if (I.some(j => j !== a && j !== b && j !== c && X(P[a], P[b], P[j]) >= 0 && X(P[b], P[c], P[j]) >= 0 && X(P[c], P[a], P[j]) >= 0)) continue; T.push([a, b, c]); I.splice(i, 1); ok = true; break; } if (!ok) I.splice(0, 1); }
  T.push(I); return T; }
function inset(P, d) { return P.map((p, i) => { const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], n = (u, v) => { const l = Math.hypot(v[0]-u[0], v[1]-u[1]); return [-(v[1]-u[1]) / l, (v[0]-u[0]) / l]; }, m = n(a, p), k = n(p, b), s = [m[0]+k[0], m[1]+k[1]], q = Math.max(.35, 1 + m[0]*k[0] + m[1]*k[1]); return [p[0] + s[0] * d / q, p[1] + s[1] * d / q]; }); }
function solid(P, D, b, steps = 4) { // extrusão com borda arredondada
  const V = [], rings = [], put = (p, n) => V.push(...p, ...n); for (let k = 0; k <= steps; k++) { const a = k / steps * Math.PI / 2; rings.push([b * (1 - Math.cos(a)), D / 2 - b + b * Math.sin(a), Math.cos(a), Math.sin(a)]); }
  const all = [...rings].reverse().map(r => [...r]).concat(rings.map(r => [r[0], -r[1], r[2], -r[3]])), L = all.map(r => inset(P, r[0])), N = P.length;
  const en = P.map((p, i) => { const q = P[(i + 1) % N], l = Math.hypot(q[0]-p[0], q[1]-p[1]); return [(q[1]-p[1]) / l, -(q[0]-p[0]) / l]; });
  const vn = (i, e) => { const a = en[(i + N - 1) % N], c = en[i % N]; if (a[0]*c[0] + a[1]*c[1] < .7) return en[e]; const s = [a[0]+c[0], a[1]+c[1]], l = Math.hypot(...s); return [s[0]/l, s[1]/l]; };
  for (let r = 0; r < all.length - 1; r++) for (let i = 0; i < N; i++) { const j = (i + 1) % N, A = L[r], B = L[r + 1], z = all[r][1], w = all[r + 1][1], n1 = vn(i, i), n2 = vn(i + 1, i), g = (n, q) => [n[0] * q[2], n[1] * q[2], q[3]], a = [[...A[i], z], g(n1, all[r])], c = [[...A[j], z], g(n2, all[r])], d = [[...B[i], w], g(n1, all[r + 1])], e = [[...B[j], w], g(n2, all[r + 1])]; for (const v of [a, d, c, c, d, e]) put(...v); }
  const C = L[0]; for (const t of ears(C)) { for (const i of t) put([...C[i], D / 2], [0, 0, 1]); for (const i of [t[0], t[2], t[1]]) put([...C[i], -D / 2], [0, 0, -1]); }
  return new Float32Array(V); }
function lathe(R, N = 28) { const V = []; for (let k = 0; k < R.length - 1; k++) { const [r, y] = R[k], [s, w] = R[k + 1], l = Math.hypot(w - y, r - s) || 1, nr = (w - y) / l, ny = (r - s) / l; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, b = (i + 1) / N * 2 * Math.PI, p = (q, h, t) => V.push(q * Math.cos(t), h, q * Math.sin(t), nr * Math.cos(t), ny, nr * Math.sin(t)); p(r, y, a); p(s, w, a); p(r, y, b); p(r, y, b); p(s, w, a); p(s, w, b); } } return new Float32Array(V); }
const ANVIL = flat('M34 92H222V118C222 124 218 128 210 128H190C170 128 160 142 160 158V172H188C196 172 200 178 200 186V206H72V186C72 178 76 172 84 172H108V158C108 140 96 134 80 130C56 124 38 114 34 92Z');
const PAINT = flat('M66 58C66 46 76 44 86 46C112 52 140 38 176 44C204 48 222 62 222 84V108A10 10 0 0 1 202 108V106A9 9 0 0 0 184 106V138A11 11 0 0 1 162 138V112A9 9 0 0 0 144 112V122A10 10 0 0 1 124 122V108A9 9 0 0 0 106 106C98 108 60 108 34 92C54 92 66 78 66 58Z');
const mul = (a, b) => { const o = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o.push(a[r]*b[c*4] + a[r+4]*b[c*4+1] + a[r+8]*b[c*4+2] + a[r+12]*b[c*4+3]); return o; }, all = (...m) => m.reduce(mul);
const mv = (x, y, z) => [1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1], sc = (x, y = x, z = x) => [x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];
const rx = a => [1,0,0,0,0,Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1], ry = a => [Math.cos(a),0,-Math.sin(a),0,0,1,0,0,Math.sin(a),0,Math.cos(a),0,0,0,0,1], rz = a => [Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1,0,0,0,0,1];
const about = (p, m) => all(mv(...p), m, mv(-p[0], -p[1], -p[2])), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const clamp = v => Math.min(1, Math.max(0, v)), k = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, p) => a + (b - a) * p, out = p => 1 - (1 - p) ** 3, inn = p => p ** 3, io = p => p < .5 ? 4*p**3 : 1 - (2 - 2*p) ** 3 / 2, back = p => 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2, wob = (t, a, f, d) => t > a ? Math.exp(-(t - a) * d) * Math.sin((t - a) * f) : 0;

const W = canvas.width, H = canvas.height, cv = typeof document === 'undefined' ? new OffscreenCanvas(W, H) : Object.assign(document.createElement('canvas'), { width: W, height: H }), gl = cv.getContext('webgl', { antialias: true, preserveDrawingBuffer: true, alpha: true });
if (!gl) return done();
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }, pr = gl.createProgram();
gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p,n;uniform mat4 M,C;uniform vec3 view;varying vec3 N,Q,E;void main(){vec4 w=M*vec4(p,1.);Q=w.xyz;N=mat3(M)*n;vec4 e=C*w;E=e.xyz;float d=1100.-e.z;gl_Position=vec4(e.x*view.x,e.y*view.y+d*view.z,d*(d-600.)/1200.*2.-d,d);}'));
gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec3 N,Q,E;uniform mat4 C;uniform vec3 col;uniform float flatc;
void main(){vec3 n=normalize(N);if(flatc>.5){gl_FragColor=vec4(col,1.);return;}
if(!gl_FrontFacing)n=-n;
float a=max(dot(n,normalize(vec3(-.45,.85,.55))),0.),b=max(dot(n,normalize(vec3(.8,.25,.6))),0.);vec3 v=normalize((C*vec4(n,0.)).xyz);float s=pow(max(dot(v,normalize(vec3(-.35,.6,.75))),0.),42.);
vec3 c=col*(vec3(.56,.52,.60)+vec3(.52,.52,.46)*a+vec3(.20,.19,.18)*b)+s*.28;gl_FragColor=vec4(c,1.);}`));
gl.linkProgram(pr); gl.useProgram(pr); const uu = Object.fromEntries(['M', 'C', 'col', 'flatc', 'view'].map(n => [n, gl.getUniformLocation(pr, n)])); gl.uniform3f(uu.view, 2184 * zoom / w, 2184 * zoom / h, 46 * zoom / h);
const mesh = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return { b, n: d.length / 6 }; };
const D = 78, anvil = mesh(solid(ANVIL, D, 5)), paint = mesh(solid(PAINT, D + 16, 7)), tile = mesh(solid(round(244, 244, 54), 26, 6)), ball = mesh(lathe(Array.from({ length: 15 }, (_, i) => [Math.sin(i / 14 * Math.PI), -Math.cos(i / 14 * Math.PI)])));
const B = { tip: mesh(lathe([[0, 0], [7, 5], [14, 16], [18, 30]])), hair: mesh(lathe([[18, 30], [19, 38], [16, 48]])), iron: mesh(lathe([[0, 46], [18, 46], [19, 48], [19, 68], [17, 71], [0, 71]])), wood: mesh(lathe([[0, 70], [13, 70], [15, 80], [11, 104], [7, 134], [8, 156], [5, 164], [0, 166]])) };
const gota = mesh(lathe([[0, -1], [.5, -.87], [.87, -.5], [1, 0], [.86, .5], [.5, 1.15], [.2, 1.8], [0, 2.2]]));
const shine = (() => { const A = [], B = []; for (let i = 0; i <= 14; i++) { const t = i / 14, u = 1 - t, q = (a, b, c, d) => u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d, x = q(88, 116, 146, 186) - 128, y = 206 - q(64, 70, 56, 64); A.push([x, y - 5.5]); B.push([x, y + 5.5]); }
  const cap = (x, y, a) => Array.from({ length: 7 }, (_, i) => [x + 5.5 * Math.cos(a + (i + 1) / 8 * Math.PI), y + 5.5 * Math.sin(a + (i + 1) / 8 * Math.PI)]); return mesh(solid([...A, ...cap(58, 142, -Math.PI / 2), ...B.reverse(), ...cap(-40, 142, Math.PI / 2)], 5, 2)); })();
const O = '#ff8a1f', WHITE = '#f4f5ff', PURPLE = '#5a3fe0', JOIN = 114; // JOIN: altura do tampo
let cam; const draw = (m, M, col, flatc = 0) => { gl.bindBuffer(gl.ARRAY_BUFFER, m.b); for (const [i, n] of ['p', 'n'].entries()) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, i * 12); }
    gl.uniformMatrix4fv(uu.M, false, M); gl.uniformMatrix4fv(uu.C, false, cam); gl.uniform3fv(uu.col, hex(col)); gl.uniform1f(uu.flatc, flatc); gl.drawArrays(gl.TRIANGLES, 0, m.n); };
const shade2 = (m, M) => draw(m, all([1,0,0,0, 0,1,0,0, .3,-.42,0,0, 0,0,.5,1], M), '#33229a', 1); // sombra na placa
const wet = (sx, sy, px = 0, sz = 1) => about([px, JOIN - 2, 0], sc(1.015 * sx, sy, sz));
const brush = M => { const F = all(M, sc(1, 1, .7)); draw(B.tip, F, O); draw(B.hair, F, '#3b2b4f'); draw(B.iron, M, '#c9d2e0'); draw(B.wood, M, '#e0503f'); };
function scene(t) {
    const p = back(k(t, 0, .22)) || .001, there = io(k(t, .42, .98)), home = io(k(t, 2.12, 2.66)), g = there * (1 - home), e = mix(.12, 1, there);
    const hit = 1.12, slam = 2.08, land = inn(k(t, .1, .36)), down = inn(k(t, 1.86, slam)), jolt = 4 * wob(t, .36, 60, 14) + 5 * wob(t, slam, 60, 14);
    cam = all(mv(0, 18 - jolt, 0), rx(.3 * g), ry(-.62 * g), sc(1.08 * p), mv(0, -78, 0));
    draw(tile, mv(0, 78, -13.2), PURPLE);
    const tilt = (.3 + .07 * wob(t, .36, 26, 9) - .06 * wob(t, hit, 15, 6)) * (1 - down) + (t > slam ? .035 * Math.exp(-(t - slam) * 11) * Math.abs(Math.sin((t - slam) * 17)) : 0), sq = .05 * wob(t, slam, 30, 12);
    const G = all(mv(72 - 24 * (1 - down), (far + 160) * (1 - land), 0), rz(-tilt), sc(1 + sq, 1 - sq, 1), mv(-72, 0, 0)), F = all(G, sc(1, 1, e), mv(0, 0, D / 2));
    const at = (x, y, z) => { const M = all(G, mv(x, y, z)); return [M[12], M[13], M[14]]; };
    if (t > .1) { if (land > .75) shade2(anvil, F); draw(anvil, F, WHITE); }
    const f = k(t, hit, 1.72), run = f < .5 ? 1.6 * f * f + .2 * f : 1 - (1 - f) ** 1.7 * 1.625, grow = mix(.12, .42, k(t, hit, hit + .2)) + .16 * out(k(t, 1.45, 1.85)) + .42 * out(k(t, slam + .04, 2.62));
    if (t > hit) { const Pm = all(F, mv(0, 0, 1), wet(Math.max(.02, run), grow, -94, mix(.3, 1, k(t, hit, hit + .16)))); shade2(paint, Pm); draw(paint, Pm, O);
      const s = io(k(t, 2.4, 2.75)); if (s) draw(shine, all(F, mv(0, 0, D / 2 + 9.5), about([-40, 142, 0], sc(s, 1, 1))), '#ffe27a'); }
    for (const [a, q, z] of [[1.62, 8.5, 74], [1.68, 6.5, 24], [1.73, 7.5, 52], [1.8, 6, 80], [1.87, 8, 38]]) { const u = t - a; if (u <= 0 || u > .62) continue; const w = at(91, 92, z), h = out(k(u, 0, .1)), y = w[1] - 5 * h - 700 * Math.max(0, u - .08) ** 2, m = q * h * (1 - k(y, -40, -92)); if (m > .05) draw(gota, all(mv(w[0], y, w[2]), sc(m, m * (1 + Math.min(.45, u)), m)), O); }
    const u = t - hit; if (u > 0 && u < .5) { const w = at(-84, 122, 45); for (const [vx, vy, vz, q] of [[90, 130, 60, 6], [30, 175, 90, 7], [-45, 160, 20, 5.5], [-95, 100, 70, 6.5], [-70, 40, 110, 5]]) draw(ball, all(mv(w[0] + vx * u * 1.3, w[1] + 14 + vy * u * 1.3 - 480 * u * u, w[2] + vz * u), sc(q * (1 - k(u, .3, .5)) + .01)), O); }
    const c = io(k(t, .78, hit)), l = io(k(t, hit, 1.62)), o = inn(k(t, 1.6, 1.94)); if (t > .78 && t < 1.94) { const w = at(mix(-84, 74, l), JOIN + mix(6, 26, k(l, 0, .4)), 46); brush(all(mv(mix(-far, w[0], c) + far * .8 * o, mix(far + 130, w[1], c) + (far + 60) * o, mix(110, w[2], c)), rz(mix(.8, .38, c) - .62 * l), rx(.25))); } }
function show(t) {
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); scene(t);
  main.setTransform(1, 0, 0, 1, 0, 0); main.clearRect(0, 0, W, H); main.drawImage(cv, 0, 0);
  const p = k(t, 2.38, 2.72); if (!p) return; const S = zoom * dpr / 2, c = main; c.setTransform(S, 0, 0, S, W / 2, H / 2); c.globalAlpha = p; c.font = '700 76px "Segoe UI", system-ui, sans-serif';
  const a = 'BrushForge-', n = c.measureText(a).width, x = -(n + c.measureText('3D').width) / 2, y = 372 + 18 * (1 - out(p)), e = Math.round(9 * out(k(t, 2.48, 2.76)));
  c.fillStyle = dark ? '#e6ebf1' : '#2f2357'; c.fillText(a, x, y); c.fillStyle = '#b3540a'; for (let i = e; i > 0; i--) c.fillText('3D', x + n + i, y + i * .8); c.fillStyle = O; c.fillText('3D', x + n, y); c.globalAlpha = 1;
}
  if (still) { show(3); setTimeout(done, 500); return; }
  let start; const next = now => { start ??= now; const t = (now - start) / 1000 * 1.6; show(Math.min(3, t)); // segue o relógio: aparelho lento pula quadros, não demora mais
    if (t < 2.9) requestAnimationFrame(next); else done(); };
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
