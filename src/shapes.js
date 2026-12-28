// Galeria de formas, nos mesmos grupos do Word. Coordenadas com y para baixo, como no SVG.
// p: áreas (unidas) · l: detalhes internos (sulco na forma inteira, traço no contorno) · s: traços · k: áreas sempre cheias
// t: transformações aplicadas em ordem: x/y espelham, t troca os eixos (gira a seta), c curva a faixa
const P = (...n) => 'M' + n.join(' ') + 'Z';
const R = (x, y, w, h) => P(x, y, x + w, y, x + w, y + h, x, y + h);
const E = (x, y, rx, ry = rx) => `M${x - rx} ${y}A${rx} ${ry} 0 0 1 ${x + rx} ${y}A${rx} ${ry} 0 0 1 ${x - rx} ${y}Z`;
// retângulo com cantos: positivo arredonda, negativo recorta
const box = (w, h, a, b, c, d) => {
  const f = r => Math.abs(r), go = (r, x, y) => (r > 0 ? `A${r} ${r} 0 0 1 ${x} ${y}` : `L${x} ${y}`);
  return `M${f(a)} 0L${w - f(b)} 0${go(b, w, f(b))}L${w} ${h - f(c)}${go(c, w - f(c), h)}L${f(d)} ${h}${go(d, 0, h - f(d))}L0 ${f(a)}${go(a, f(a), 0)}Z`;
};
const ring = (n, r, turn = 0) => P(...Array.from({ length: n }, (_, i) => { const g = (i / n + turn) * 2 * Math.PI, q = typeof r === 'function' ? r(i) : r; return [50 + q * Math.sin(g), 50 - q * Math.cos(g)]; }).flat().map(v => +v.toFixed(3)));
const star = (n, k) => ring(n * 2, i => (i % 2 ? 50 * k : 50));
const spin = (n, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), o = []; for (let i = 0; i < n.length; i += 2) { const x = n[i] - 50, y = n[i + 1] - 50; o.push(50 + x * c - y * s, 50 + x * s + y * c); } return o; };
const cross = a => [a, 0, 100 - a, 0, 100 - a, a, 100, a, 100, 100 - a, 100 - a, 100 - a, 100 - a, 100, a, 100, a, 100 - a, 0, 100 - a, 0, a, a, a];
const cloud = [E(50, 38, 32, 22), E(22, 38, 20, 17), E(38, 21, 20, 19), E(62, 19, 19, 17), E(80, 33, 19, 17), E(75, 51, 20, 15), E(48, 55, 24, 15), E(25, 52, 16, 12)];
const doc = (x, y) => `M${x} ${y}H${x + 84}V${y + 44}C${x + 42} ${y + 44} ${x + 42} ${y + 64} ${x} ${y + 52}Z`;
const RIGHT = P(0, 20, 60, 20, 60, 0, 100, 40, 60, 80, 60, 60, 0, 60), LR = P(0, 40, 25, 0, 25, 20, 75, 20, 75, 0, 100, 40, 75, 80, 75, 60, 25, 60, 25, 80);
const CALL = P(0, 0, 62, 0, 62, 32, 78, 32, 78, 20, 100, 40, 78, 60, 78, 48, 62, 48, 62, 80, 0, 80), CALL2 = P(0, 40, 20, 20, 20, 32, 30, 32, 30, 0, 70, 0, 70, 32, 80, 32, 80, 20, 100, 40, 80, 60, 80, 48, 70, 48, 70, 80, 30, 80, 30, 48, 20, 48, 20, 60);
const CURVE = 'M0 50A45 45 0 0 1 90 50H100L81 75L62 50H72A36 30 0 0 0 0 50Z';
const RIB = { p: [P(0, 10, 32, 10, 32, 40, 0, 40, 10, 25), P(100, 10, 68, 10, 68, 40, 100, 40, 90, 25), R(20, 0, 60, 30)], l: ['M20 10V30H32V40', 'M80 10V30H68V40'] };
const SCROLL = { p: ['M6 12H88V6A6 6 0 0 1 100 6V62A6 6 0 0 1 94 68H12V74A6 6 0 0 1 0 74V18A6 6 0 0 1 6 12Z'], l: ['M88 12H94A6 6 0 0 0 100 6', 'M12 68V18A6 6 0 0 0 0 18'] };
const scale = (k, n) => P(...n.map(v => +(v / k).toFixed(2)));
const CAN = { p: ['M0 12A35 12 0 0 1 70 12V88A35 12 0 0 1 0 88Z'], l: ['M0 12A35 12 0 0 0 70 12'] };

export const GALLERY = [
  ['Linhas', {
    'Linha': { s: ['M0 0H100'] },
    'Linha com seta': { s: ['M0 12H84'], k: [P(78, 0, 100, 12, 78, 24)] },
    'Linha com seta dupla': { s: ['M16 12H84'], k: [P(78, 0, 100, 12, 78, 24), P(22, 0, 0, 12, 22, 24)] },
    'Conector angulado': { s: ['M0 0H50V60H100'] },
    'Conector angulado com seta': { s: ['M0 0H50V60H84'], k: [P(78, 48, 100, 60, 78, 72)] },
    'Conector curvo': { s: ['M0 0C60 0 40 60 100 60'] },
    'Conector curvo com seta': { s: ['M0 0C60 0 30 60 84 60'], k: [P(78, 48, 100, 60, 78, 72)] },
  }],
  ['Retângulos', {
    'Retângulo': { p: [R(0, 0, 100, 60)] },
    'Quadrado': { p: [R(0, 0, 100, 100)] },
    'Retângulo arredondado': { p: [box(100, 60, 10, 10, 10, 10)] },
    'Retângulo com um canto recortado': { p: [box(100, 60, 0, -14, 0, 0)] },
    'Retângulo com cantos do mesmo lado recortados': { p: [box(100, 60, -14, -14, 0, 0)] },
    'Retângulo com cantos diagonais recortados': { p: [box(100, 60, 0, -14, 0, -14)] },
    'Retângulo com um canto recortado e outro arredondado': { p: [box(100, 60, 14, -14, 0, 0)] },
    'Retângulo com um canto arredondado': { p: [box(100, 60, 0, 14, 0, 0)] },
    'Retângulo com cantos do mesmo lado arredondados': { p: [box(100, 60, 14, 14, 0, 0)] },
    'Retângulo com cantos diagonais arredondados': { p: [box(100, 60, 14, 0, 14, 0)] },
  }],
  ['Formas básicas', {
    'Círculo': { p: [E(50, 50, 50)] },
    'Elipse': { p: [E(50, 35, 50, 35)] },
    'Triângulo': { p: [P(50, 0, 100, 87, 0, 87)] },
    'Triângulo retângulo': { p: [P(0, 0, 100, 80, 0, 80)] },
    'Paralelogramo': { p: [P(25, 0, 100, 0, 75, 60, 0, 60)] },
    'Trapézio': { p: [P(22, 0, 78, 0, 100, 60, 0, 60)] },
    'Losango': { p: [P(50, 0, 100, 50, 50, 100, 0, 50)] },
    'Pentágono': { p: [ring(5, 50)] },
    'Hexágono': { p: [ring(6, 50, .25)] },
    'Heptágono': { p: [ring(7, 50)] },
    'Octógono': { p: [ring(8, 50, 1 / 16)] },
    'Decágono': { p: [ring(10, 50)] },
    'Dodecágono': { p: [ring(12, 50, 1 / 24)] },
    'Pizza': { p: ['M50 50H100A50 50 0 1 1 50 0Z'] },
    'Corda': { p: ['M85.36 85.36A50 50 0 1 1 50 0Z'] },
    'Lágrima': { p: ['M50 0H100V50A50 50 0 1 1 50 0Z'] },
    'Quadro': { p: [R(0, 0, 100, 100) + R(12.5, 12.5, 75, 75)] },
    'Meio quadro': { p: [P(0, 0, 100, 0, 67, 33, 33, 33, 33, 67, 0, 100)] },
    'Forma em L': { p: [P(0, 0, 50, 0, 50, 50, 100, 50, 100, 100, 0, 100)] },
    'Listra diagonal': { p: [P(50, 0, 100, 0, 0, 100, 0, 50)] },
    'Cruz': { p: [P(...cross(25))] },
    'Placa': { p: ['M17 0H83A17 17 0 0 0 100 17V83A17 17 0 0 0 83 100H17A17 17 0 0 0 0 83V17A17 17 0 0 0 17 0Z'] },
    'Lata': CAN,
    'Caixa em perspectiva': { p: [P(0, 25, 25, 0, 100, 0, 100, 75, 75, 100, 0, 100)], l: ['M0 25H75V100', 'M75 25L100 0'] },
    'Bisel': { p: [R(0, 0, 100, 100)], l: [R(14, 14, 72, 72), 'M0 0L14 14', 'M100 0L86 14', 'M100 100L86 86', 'M0 100L14 86'] },
    'Argola de chaveiro': { p: [E(50, 50, 50) + E(50, 50, 25), R(28, 80, 44, 45)], mm: [12.5, 3] }, // mm: tamanho e altura próprios, com furo de 5 mm
    'Rosca': { p: [E(50, 50, 50) + E(50, 50, 25)] },
    'Sinal de proibido': { p: [E(50, 50, 50) + E(50, 50, 36), P(...spin([7, 43, 93, 43, 93, 57, 7, 57], 45))] },
    'Arco em bloco': { p: ['M0 50A50 50 0 0 1 100 50H75A25 25 0 0 0 25 50Z'] },
    'Canto dobrado': { p: [P(0, 0, 100, 0, 100, 83, 83, 100, 0, 100)], l: ['M83 100L86 86L100 83'] },
    'Rosto feliz': { p: [E(50, 50, 50) + E(33, 37, 6) + E(67, 37, 6)], l: ['M25 63Q50 92 75 63'] },
    'Coração': { p: ['M50 95C-15 50 5 2 30 2C42 2 50 12 50 22C50 12 58 2 70 2C95 2 115 50 50 95Z'] },
    'Raio': { p: [scale(216, [8472, 0, 12860, 6080, 11050, 6797, 16577, 12007, 14767, 12877, 21600, 21600, 10012, 14915, 12222, 13987, 5022, 9705, 7602, 8382, 0, 3890])] },
    'Sol': { p: [E(50, 50, 25), ...Array.from({ length: 8 }, (_, i) => P(...spin([50, 0, 59, 27, 41, 27], i * 45)))] },
    'Lua': { p: ['M50 0A50 50 0 0 0 50 100A62.5 62.5 0 0 1 50 0Z'] },
    'Nuvem': { p: cloud },
    'Arco': { s: ['M0 0A60 60 0 0 1 60 60'] },
    'Colchetes duplos': { s: ['M12 0A12 12 0 0 0 0 12V58A12 12 0 0 0 12 70', 'M88 0A12 12 0 0 1 100 12V58A12 12 0 0 1 88 70'] },
    'Chaves duplas': { s: ['M14 0Q7 0 7 8V27Q7 35 0 35Q7 35 7 43V62Q7 70 14 70', 'M86 0Q93 0 93 8V27Q93 35 100 35Q93 35 93 43V62Q93 70 86 70'] },
    'Colchete esquerdo': { s: ['M14 0Q0 0 0 10V90Q0 100 14 100'] },
    'Colchete direito': { s: ['M0 0Q14 0 14 10V90Q14 100 0 100'] },
    'Chave esquerda': { s: ['M20 0Q10 0 10 10V40Q10 50 0 50Q10 50 10 60V90Q10 100 20 100'] },
    'Chave direita': { s: ['M0 0Q10 0 10 10V40Q10 50 20 50Q10 50 10 60V90Q10 100 0 100'] },
  }],
  ['Setas largas', {
    'Seta para a direita': { p: [RIGHT] },
    'Seta para a esquerda': { p: [RIGHT], t: 'x' },
    'Seta para cima': { p: [RIGHT], t: 'ty' },
    'Seta para baixo': { p: [RIGHT], t: 't' },
    'Seta para a esquerda e para a direita': { p: [LR] },
    'Seta para cima e para baixo': { p: [LR], t: 't' },
    'Seta em quatro direções': { p: [P(50, 0, 66, 20, 57, 20, 57, 43, 80, 43, 80, 34, 100, 50, 80, 66, 80, 57, 57, 57, 57, 80, 66, 80, 50, 100, 34, 80, 43, 80, 43, 57, 20, 57, 20, 66, 0, 50, 20, 34, 20, 43, 43, 43, 43, 20, 34, 20)] },
    'Seta em três direções': { p: [P(50, 0, 66, 20, 57, 20, 57, 43, 80, 43, 80, 34, 100, 50, 80, 66, 80, 57, 20, 57, 20, 66, 0, 50, 20, 34, 20, 43, 43, 43, 43, 20, 34, 20)] },
    'Seta dobrada': { p: ['M0 100V56A38 38 0 0 1 38 18H72V0L100 28L72 56V38H38A18 18 0 0 0 20 56V100Z'] },
    'Seta em U': { p: ['M0 100V38A38 38 0 0 1 38 0H42A38 38 0 0 1 80 38V50H95L70 78L45 50H60V38A18 18 0 0 0 42 20H38A18 18 0 0 0 20 38V100Z'] },
    'Seta para a esquerda e para cima': { p: [P(80, 0, 100, 20, 88, 20, 88, 88, 20, 88, 20, 100, 0, 80, 20, 60, 20, 72, 72, 72, 72, 20, 60, 20)] },
    'Seta dobrada para cima': { p: [P(80, 0, 100, 20, 90, 20, 90, 90, 0, 90, 0, 70, 70, 70, 70, 20, 60, 20)] },
    'Seta curva para a direita': { p: [CURVE], t: 't' },
    'Seta curva para a esquerda': { p: [CURVE], t: 'tx' },
    'Seta curva para cima': { p: [CURVE], t: 'y' },
    'Seta curva para baixo': { p: [CURVE] },
    'Seta listrada': { p: [R(0, 20, 4, 40), R(8, 20, 8, 40), P(20, 20, 60, 20, 60, 0, 100, 40, 60, 80, 60, 60, 20, 60)] },
    'Seta entalhada': { p: [P(0, 20, 60, 20, 60, 0, 100, 40, 60, 80, 60, 60, 0, 60, 16, 40)] },
    'Seta em pentágono': { p: [P(0, 0, 75, 0, 100, 30, 75, 60, 0, 60)] },
    'Divisa': { p: [P(0, 0, 70, 0, 100, 30, 70, 60, 0, 60, 30, 30)] },
    'Quadro com seta para a direita': { p: [CALL] },
    'Quadro com seta para a esquerda': { p: [CALL], t: 'x' },
    'Quadro com seta para cima': { p: [CALL], t: 'ty' },
    'Quadro com seta para baixo': { p: [CALL], t: 't' },
    'Quadro com setas dos dois lados': { p: [CALL2] },
    'Quadro com setas para cima e para baixo': { p: [CALL2], t: 't' },
    'Quadro com quatro setas': { p: [P(50, 0, 62, 14, 55, 14, 55, 26, 74, 26, 74, 45, 86, 45, 86, 38, 100, 50, 86, 62, 86, 55, 74, 55, 74, 74, 55, 74, 55, 86, 62, 86, 50, 100, 38, 86, 45, 86, 45, 74, 26, 74, 26, 55, 14, 55, 14, 62, 0, 50, 14, 38, 14, 45, 26, 45, 26, 26, 45, 26, 45, 14, 38, 14)] },
    'Seta circular': { p: ['M27 89.84A46 46 0 1 1 96 50H104L88 69L72 50H80A30 30 0 1 0 35 75.98Z'] },
  }],
  ['Formas de equação', {
    'Sinal de mais': { p: [P(...cross(37))] },
    'Sinal de menos': { p: [R(0, 0, 100, 26)] },
    'Sinal de vezes': { p: [P(...spin(cross(37), 45))] },
    'Sinal de divisão': { p: [R(0, 38, 100, 24), E(50, 14, 14), E(50, 86, 14)] },
    'Sinal de igual': { p: [R(0, 0, 100, 24), R(0, 44, 100, 24)] },
    'Sinal de diferente': { p: [R(0, 0, 100, 24), R(0, 44, 100, 24), P(60, -20, 78, -13, 40, 88, 22, 81)] },
  }],
  ['Fluxograma', {
    'Fluxograma: processo': { p: [R(0, 0, 100, 60)] },
    'Fluxograma: processo alternativo': { p: [box(100, 60, 10, 10, 10, 10)] },
    'Fluxograma: decisão': { p: [P(50, 0, 100, 30, 50, 60, 0, 30)] },
    'Fluxograma: dados': { p: [P(20, 0, 100, 0, 80, 60, 0, 60)] },
    'Fluxograma: processo predefinido': { p: [R(0, 0, 100, 60)], l: ['M13 0V60', 'M87 0V60'] },
    'Fluxograma: armazenamento interno': { p: [R(0, 0, 100, 100)], l: ['M15 0V100', 'M0 15H100'] },
    'Fluxograma: documento': { p: ['M0 0H100V50C50 50 50 74 0 60Z'] },
    'Fluxograma: vários documentos': { p: [doc(16, 0), doc(8, 8), doc(0, 16)], l: ['M0 16H84V60', 'M8 8H92V52'] },
    'Fluxograma: terminação': { p: [box(100, 40, 19.99, 19.99, 19.99, 19.99)] },
    'Fluxograma: preparação': { p: [P(20, 0, 80, 0, 100, 30, 80, 60, 20, 60, 0, 30)] },
    'Fluxograma: entrada manual': { p: [P(0, 14, 100, 0, 100, 60, 0, 60)] },
    'Fluxograma: operação manual': { p: [P(0, 0, 100, 0, 80, 60, 20, 60)] },
    'Fluxograma: conector': { p: [E(50, 50, 50)] },
    'Fluxograma: conector fora da página': { p: [P(0, 0, 100, 0, 100, 75, 50, 100, 0, 75)] },
    'Fluxograma: cartão': { p: [P(20, 0, 100, 0, 100, 80, 0, 80, 0, 20)] },
    'Fluxograma: fita perfurada': { p: ['M0 8C20 24 30 24 50 8C70 -8 80 -8 100 8V72C80 56 70 56 50 72C30 88 20 88 0 72Z'] },
    'Fluxograma: junção de soma': { p: [E(50, 50, 50)], l: ['M14.6 14.6L85.4 85.4', 'M85.4 14.6L14.6 85.4'] },
    'Fluxograma: ou': { p: [E(50, 50, 50)], l: ['M50 0V100', 'M0 50H100'] },
    'Fluxograma: agrupar': { p: [P(0, 0, 100, 0, 54, 50, 100, 100, 0, 100, 46, 50)] },
    'Fluxograma: classificar': { p: [P(50, 0, 100, 50, 50, 100, 0, 50)], l: ['M0 50H100'] },
    'Fluxograma: extrair': { p: [P(50, 0, 100, 87, 0, 87)] },
    'Fluxograma: mesclar': { p: [P(0, 0, 100, 0, 50, 87)] },
    'Fluxograma: dados armazenados': { p: ['M17 0H100A17 40 0 0 0 100 80H17A17 40 0 0 1 17 0Z'] },
    'Fluxograma: atraso': { p: ['M0 0H50A50 40 0 0 1 50 80H0Z'] },
    'Fluxograma: acesso sequencial': { p: [E(50, 50, 50), R(50, 86, 50, 14)] },
    'Fluxograma: disco magnético': { p: ['M0 15A50 15 0 0 1 100 15V85A50 15 0 0 1 0 85Z'], l: ['M0 15A50 15 0 0 0 100 15'] },
    'Fluxograma: acesso direto': { ...CAN, t: 'tx' },
    'Fluxograma: exibir': { p: ['M17 0H83A17 40 0 0 1 83 80H17L0 40Z'] },
  }],
  ['Estrelas e faixas', {
    'Explosão 1': { p: [scale(216, [10800, 5800, 14522, 0, 14155, 5325, 18380, 4457, 16702, 7315, 21097, 8137, 17607, 10475, 21600, 13290, 16837, 12942, 18145, 18095, 14020, 14457, 13247, 19737, 10532, 14935, 8485, 21600, 7715, 15627, 4762, 17617, 5667, 13937, 135, 14587, 3722, 11775, 0, 8615, 4627, 7617, 370, 2295, 7312, 6320, 8352, 2295])] },
    'Explosão 2': { p: [scale(216, [11462, 4342, 14790, 0, 14525, 5777, 18007, 3172, 16380, 6532, 21600, 6645, 16985, 9402, 18270, 11290, 16380, 12310, 18877, 15632, 14640, 14350, 14942, 17370, 12180, 15935, 11612, 18842, 9872, 17370, 8700, 19712, 7527, 18125, 4917, 21600, 4805, 18240, 1285, 17825, 3330, 15370, 0, 12877, 3935, 11592, 1172, 8270, 5372, 7817, 4502, 3625, 8550, 6382, 9722, 1887])] },
    ...Object.fromEntries([[4, .3], [5, .4], [6, .58], [7, .69], [8, .75], [10, .82], [12, .78], [16, .8], [24, .82], [32, .85]].map(([n, k]) => [`Estrela de ${n} pontas`, { p: [star(n, k)] }])),
    'Faixa para cima': RIB,
    'Faixa para baixo': { ...RIB, t: 'y' },
    'Faixa curva para cima': { ...RIB, t: 'c' },
    'Faixa curva para baixo': { ...RIB, t: 'cy' },
    'Pergaminho vertical': { ...SCROLL, t: 't' },
    'Pergaminho horizontal': SCROLL,
    'Onda': { p: ['M0 10C33 -12 66 32 100 10V50C66 72 33 28 0 50Z'] },
    'Onda dupla': { p: ['M0 8C17 -6 33 22 50 8C67 -6 83 22 100 8V52C83 66 67 38 50 52C33 66 17 38 0 52Z'] },
  }],
  ['Balões', {
    'Balão retangular': { p: [P(0, 0, 100, 0, 100, 60, 42, 60, 22, 82, 17, 60, 0, 60)] },
    'Balão retangular arredondado': { p: [box(100, 60, 10, 10, 10, 10), P(17, 50, 42, 50, 42, 60, 22, 82, 17, 60)] },
    'Balão oval': { p: [E(50, 32, 50, 32), P(17, 48, 45, 58, 20, 84)] },
    'Balão de pensamento': { p: [...cloud, E(22, 77, 8, 6), E(11, 90, 5, 4)] },
    'Balão com linha 1': { p: [R(36, 0, 64, 50)], s: ['M36 14L0 72'] },
    'Balão com linha 2': { p: [R(36, 0, 64, 50)], s: ['M36 14H22L0 72'] },
    'Balão com linha 3': { p: [R(36, 0, 64, 50)], s: ['M36 14H18V44L0 72'] },
  }],
];

// Converte um caminho SVG (M L H V C Q A Z, absolutos) em listas de pontos
function flatten(d) {
  const out = []; let cur = null, x = 0, y = 0;
  const to = (a, b) => { x = a; y = b; cur.push([x, y]); };
  for (const [, c, args] of d.matchAll(/([MLHVCQAZ])([^MLHVCQAZ]*)/g)) {
    const n = (args.match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number);
    if (c === 'M') { cur = []; out.push(cur); for (let i = 0; i < n.length; i += 2) to(n[i], n[i + 1]); }
    else if (c === 'L') for (let i = 0; i < n.length; i += 2) to(n[i], n[i + 1]);
    else if (c === 'H') to(n[0], y); else if (c === 'V') to(x, n[0]);
    else if (c === 'Z') { cur.closed = true; [x, y] = cur[0]; }
    else if (c === 'C' || c === 'Q') {
      const [x0, y0] = [x, y], q = c === 'Q' ? [x0 + 2 / 3 * (n[0] - x0), y0 + 2 / 3 * (n[1] - y0), n[2] + 2 / 3 * (n[0] - n[2]), n[3] + 2 / 3 * (n[1] - n[3]), n[2], n[3]] : n;
      for (let i = 1; i <= 24; i++) { const t = i / 24, u = 1 - t, f = (a, b, e, g) => u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * e + t ** 3 * g; to(f(x0, q[0], q[2], q[4]), f(y0, q[1], q[3], q[5])); }
    } else { // arco: da ponta ao centro, como na especificação do SVG (sem rotação)
      let [rx, ry, , big, sweep, x2, y2] = n; const x0 = x, y0 = y, dx = (x0 - x2) / 2, dy = (y0 - y2) / 2, l = dx * dx / (rx * rx) + dy * dy / (ry * ry);
      if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
      const k = (big === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * dy * dy - ry * ry * dx * dx) / (rx * rx * dy * dy + ry * ry * dx * dx)));
      const cx = k * rx * dy / ry + (x0 + x2) / 2, cy = -k * ry * dx / rx + (y0 + y2) / 2, a = Math.atan2((y0 - cy) / ry, (x0 - cx) / rx); let da = Math.atan2((y2 - cy) / ry, (x2 - cx) / rx) - a;
      if (sweep && da < 0) da += 2 * Math.PI; else if (!sweep && da > 0) da -= 2 * Math.PI;
      const s = Math.max(4, Math.ceil(Math.abs(da) / (Math.PI / 40)));
      for (let i = 1; i <= s; i++) i === s ? to(x2, y2) : to(cx + rx * Math.cos(a + da * i / s), cy + ry * Math.sin(a + da * i / s));
    }
  }
  for (const c of out) if (c.closed && Math.hypot(c[0][0] - c.at(-1)[0], c[0][1] - c.at(-1)[1]) < 1e-6) c.pop();
  return out;
}
// Devolve a forma pronta em pontos: { p, k: áreas; l, s: linhas }, com as transformações aplicadas
const done = new Map();
export function outline(def) {
  if (done.has(def)) return done.get(def);
  const r = {}; for (const key of ['p', 'l', 's', 'k']) r[key] = (def[key] || []).map(flatten);
  const lists = Object.values(r).flat(2), all = () => lists.flat(); let w = Math.max(...all().map(q => q[0])), h = Math.max(...all().map(q => q[1]));
  for (const t of def.t || '') {
    if (t === 'c') for (const c of lists) { const n = c.length, src = [...c], closed = c.closed; c.length = 0; for (let i = 0; i < n; i++) { const a = src[i], b = src[(i + 1) % n]; if (i === n - 1 && !closed) { c.push(a); break; } const m = Math.max(1, Math.ceil(Math.abs(b[0] - a[0]) / 3)); for (let j = 0; j < m; j++) c.push([a[0] + (b[0] - a[0]) * j / m, a[1] + (b[1] - a[1]) * j / m]); } for (const q of c) q[1] += 14 * ((q[0] - 50) / 50) ** 2; }
    else for (const q of all()) { if (t === 'x') q[0] = w - q[0]; else if (t === 'y') q[1] = h - q[1]; else q.reverse(); }
    if (t === 't') [w, h] = [h, w]; else if (t === 'c') h = Math.max(...all().map(q => q[1]));
  }
  done.set(def, r); return r;
}
