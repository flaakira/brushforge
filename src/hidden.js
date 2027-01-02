// Funções guardadas: o código continua aqui, mas elas não aparecem na tela, na ajuda nem nas novidades.
// Para mostrar de novo, troque true por false. Projetos que já usam essas funções abrem e salvam normalmente.
export const HIDDEN = {
  modeling: true, // grupo Modelagem: Imagem em 3D e Enfeite giratório
  more: true, //     “Mais formas”, a galeria
  loop: true, //     “Argola”
};
// Assuntos da ajuda que só falam delas
export const TOPICS_OF = { modeling: ['gyro', 'image', 'inks', 'models'], more: ['more'], loop: ['loop'] };
// Nome que aparece nos passos da ajuda: o passo com ele é trocado pela linha “sem.” do mesmo assunto, em helptext.js
export const NAME_OF = { modeling: '{Imagem em 3D}', more: '{Mais formas}', loop: '{Argola}' };
// Novidades de versões antigas que falam delas
const NEWS_OF = { modeling: /Imagem em 3D|Modelagem|[Ee]nfeite|partes soltas do desenho|Cada cor tem sua ordem/, more: /Mais formas/, loop: /Argola/ };
export const hidden = k => HIDDEN[k] === true;
export const told = text => Object.keys(HIDDEN).some(k => hidden(k) && NEWS_OF[k].test(text));
