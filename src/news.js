// O que mudou em cada versão, da mais nova para a mais antiga. Aparece uma vez depois de atualizar.
// Os textos são em português e precisam de tradução em i18n.js, como os outros textos da tela.
const NEWS = [
  ['1.7', ['Novo na Modelagem: “Enfeite giratório” põe um desenho ou modelo 3D dentro de três anéis que giram.', 'No enfeite, escolha o tamanho da figura e onde ela se prende ao anel. O app avisa se o apoio for pouco.', '“Salvar 3MF para a A1…” leva o enfeite ao Bambu Studio já com as configurações de impressão.', 'As ferramentas da Modelagem agora são só ícones. O nome aparece ao passar o mouse.', 'O botão de modo claro ou escuro vira só um ícone depois da primeira escolha.', 'Correção: em “Imagem em 3D”, linhas inclinadas podiam sair mais curtas ou sumir.']],
  ['1.6', ['O app agora se chama BrushForge-3D. Seus projetos continuam abrindo normalmente.', 'A abertura do app agora é em 3D.', '“Imagem em 3D”, na Modelagem, transforma logos e desenhos em peça. Clique nas cores para vazar.', 'Três modelos ligam as partes soltas do desenho, para imprimir numa peça só.', '“Conferir impressão” procura problemas sozinho e mostra uma foto com o ponto em vermelho.', 'Cada aba da direita tem um × para fechar. “Peças” e “Histórico”, no topo, abrem de novo.', 'Ctrl+C copia a peça selecionada e Ctrl+V cola.', 'O app instalado abre no idioma escolhido na instalação. Depois da primeira escolha, o idioma vira um balão com bandeira.', 'Na versão online, a cópia do último projeto é apagada depois de 7 dias sem usar o app.', 'O botão “Apagar a cópia” remove o último projeto do computador na hora.']],
  ['1.5', ['O app instalado agora abre num espaço só dele: outras páginas do computador não leem seu projeto.', 'Por isso, no app instalado, idioma, cores e “continuar o último projeto” recomeçam uma vez. Seus arquivos salvos não mudam.', 'Arquivos feitos para travar o app são recusados, com uma mensagem clara.', 'Arquivos com uma cor inválida abrem com cinza no lugar e podem ser salvos.', 'Uma barreira a mais impede que código estranho rode no app.', 'O instalador é montado com ferramentas conferidas, e uma versão publicada não pode mais ser trocada.']],
  ['1.4.3', ['Animação de abertura. Clique ou aperte uma tecla para pular.']],
  ['1.4.2', ['A paleta começa com 10 cores, vai de 2 a 16 e fica como você deixou.', 'Correção: ao salvar, o projeto é conferido para sempre abrir de novo.', 'Projetos que davam erro por causa de uma cor voltam a abrir.']],
  ['1.4.1', ['O nome do arquivo aberto aparece no topo da página.', 'Mensagens claras quando um arquivo está danificado.', 'Palavras aceita letras como Ł, č e Ş.', 'Os cortes não deixam mais pedacinhos soltos.']],
  ['1.4', ['Seis idiomas novos: hindi, árabe, francês, bengali, russo e indonésio.', 'Depois de cada atualização, esta caixa mostra o que mudou.']],
  ['1.3', ['Ajuda no “?”, com busca e explicação de cada função.', 'Salvar projeto guarda tudo editável, para continuar depois.', 'Ao abrir, dá para continuar o último projeto; ao fechar, para salvar.', 'O painel da direita e o histórico recolhem com ».', 'Correções em peças planas ou muito grandes, nas cores, no Ctrl+A, no resultado final e no peso.']],
];
const newer = (a, b) => { const p = a.split('.').map(Number), q = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((p[i] || 0) !== (q[i] || 0)) return (p[i] || 0) > (q[i] || 0); return false; };
export const latest = version => NEWS.filter(([v]) => v === version);
let used = false; try { used = Object.keys(localStorage).some(k => k.startsWith('paint3d')); } catch {} // visto já ao carregar: o app grava preferências logo que abre
// Versão usada antes: a guardada aqui, a que o BrushForge.exe achou no computador, ou "1.3" se só há preferências de antes desta caixa existir
export function changes(version) {
  let old = null; const ok = v => /^\d+(\.\d+){1,2}$/.test(v || '') ? v : null;
  try { old = ok(localStorage.paint3dVersion) || ok(new URLSearchParams(location.search).get('from')) || (used ? '1.3' : null); } catch {}
  return old ? NEWS.filter(([v]) => newer(v, old) && !newer(v, version)) : [];
}
export const seen = version => { try { localStorage.paint3dVersion = version; } catch {} };
