import TEXT from './helptext.js';
import { hidden, NAME_OF, TOPICS_OF } from './hidden.js';
// (o nome do assunto fica em `topic`, porque `id` é o código do indonésio)
// Lê os textos e procura o assunto que melhor combina com a pergunta. Tudo no computador, sem internet.
// Na versão da Microsoft Store não existe o botão Atualizações: o assunto deixa de apontar para ele
const STORE = new URLSearchParams(globalThis.location?.search).get('app') === 'store';
const steps = s => s.split(' / ').map(x => x.trim());
const forStore = (t, lang, v) => { const i = v.indexOf(' = '); if (i < 0) return void t[lang].steps.splice(-1, 1, v); t[lang] = { short: v.slice(0, i), steps: steps(v.slice(i + 3)) }; t.sel = t.name = ''; };
export const TOPICS = TEXT.trim().split(/^# /m).slice(1).map(block => {
  const [head, ...rows] = block.trim().split('\n'), [id, sel, art, name = '', tool = ''] = head.split('|').map(s => s.trim()), t = { topic: id, sel, art, name, tool, keys: '' };
  for (const row of rows) {
    const k = row.split(' ', 1)[0], v = row.slice(k.length + 1).trim();
    if (k.startsWith('sem.')) { const [, what, lang] = k.split('.'); if (hidden(what)) t[lang].steps = t[lang].steps.map(s => (s.includes(NAME_OF[what]) ? v : s)); } // vem depois do texto do idioma
    else if (k.startsWith('loja.')) { if (STORE) forStore(t, k.slice(5), v); } else if (k === 'k') t.keys = v; else if (k.startsWith('k.')) t[k] = v; else { const i = v.indexOf(' = '); t[k] = { short: v.slice(0, i).trim(), steps: steps(v.slice(i + 3)) }; }
  }
  return t;
}).filter(t => !Object.entries(TOPICS_OF).some(([k, list]) => hidden(k) && list.includes(t.topic)));
export const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655]/g, '').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const CJK = /[\u3400-\u9fff]+/g;
const words = s => plain(s).replace(CJK, ' ').match(/[\p{L}\p{M}\p{N}]+/gu)?.map(w => w.replace(/^(?:[وفبك]?ال|لل)(?=.{2})/, '')) || []; // em árabe, tira o artigo grudado
const pairs = s => (s.match(CJK) || []).flatMap(r => (r.length < 3 ? [r] : [...r].slice(1).map((c, i) => r[i] + c)));
const COMMON = new Set(words(`a o as os um uma de do da dos das no na nos nas em ao e ou que como onde qual quais quanto quanta quantos how much many cuanto por para pra pro com sem se eu meu minha me mim fazer faco faz fica ficam esta estao tem ter quero queria posso pode consigo isso esse essa este coisa item itens botao opcao funcao funciona serve usar uso
  the an of in on at to for from with without and or how do does did i my me is are can could want make get it its this that what where which use using button option function work works need
  el la los las un una unos del al y en como donde cual con sin mi quiero puedo hacer hago hace esta estan es son boton opcion funcion usar sirve lo su
  brushforge app aplicativo programa peca pecas part parts pieza objeto modelo object model
  le la les un une des du de et ou a au aux en dans sur pour par avec sans comment je mon ma mes me moi faire fais fait est sont peux puis veux que qui quoi quel quelle ca ce cette ces il elle on ne pas utiliser piece pieces
  как что где мне мой моя мои мою я в на с со и или для из к от по у это эту этот эта не можно могу хочу сделать делать нужно ли деталь детали деталью деталей
  cara bagaimana apa di ke dari dan atau untuk dengan yang saya ini itu bisa ingin mau membuat buat agar tanpa pada
  كيف ما هل في من على الى عن مع او و انا هذا هذه ان لا يمكن يمكنني اريد اعمل افعل قطعه القطعه قطع
  कैसे क्या में को का की के से पर और या है हैं हूँ मैं मुझे मेरा मेरी मेरे यह वह करें करूँ करना कर सकता सकते चाहिए चाहता एक पार्ट
  কীভাবে কিভাবে কি কী আমি আমার এ এই ওই ও এবং বা থেকে করব করবো করতে করা যায় হয় একটি পার্ট পার্টের পার্টে`));
function near(a, b) { // no máximo uma letra trocada, a mais, a menos ou fora de ordem
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}
const like = (q, w) => {
  if (q === w) return 1; if (q.length < 4 || w.length < 4) return 0;
  let n = 0; while (n < q.length && q[n] === w[n]) n++;
  return n >= 4 && n >= Math.max(q.length, w.length) - 3 ? .8 : q.length > 4 && near(q, w) ? .6 : 0;
};
const cache = {};
const index = (lang, tr) => cache[lang] ||= TOPICS.map(t => {
  const say = s => s.replace(/\{([^}]+)\}/g, (_, n) => tr(n)), body = t[lang];
  return [[t.keys + ' ' + (t['k.' + lang] || ''), 3], [tr(t.name), 3], [body.short, 2], [say(body.steps.join(' ')), .5]].map(([s, w]) => [new Set(words(s)), new Set([...pairs(s), ...(s.match(CJK) || [])]), w]);
});
export function find(question, lang, tr) {
  const all = words(question), some = all.filter(w => !COMMON.has(w)), q = [...new Set(some.length ? some : all.filter(w => w.length > 3))], han = (question.match(CJK) || []).join(' '), hq = [...new Set(pairs(question))], idx = index(lang, tr), score = TOPICS.map(() => 0);
  const count = hits => { const n = hits.filter(Boolean).length; if (n) hits.forEach((h, i) => { score[i] += h * Math.log(1 + TOPICS.length / n); }); };
  for (const w of q) count(idx.map(f => Math.max(...f.map(([set, , k]) => { let b = 0; for (const x of set) b = Math.max(b, like(w, x)); return b * k; }))));
  for (const p of hq) count(idx.map(f => Math.max(...f.map(([, set, k]) => (set.has(p) ? k : 0)))));
  if (han) TOPICS.forEach((t, i) => { for (const k of t.keys.match(CJK) || []) if (k.length === 1 && han.includes(k)) score[i] += 6; });
  return TOPICS.map((t, i) => ({ t, s: score[i] && score[i] + (t.sel ? 0 : .5) })).filter(r => r.s >= 3).sort((a, b) => b.s - a.s);
}
