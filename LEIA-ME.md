# BrushForge-3D

Abra `BrushForge.exe` com duplo clique (janela própria) ou `BrushForge.html` no navegador. Precisa do Chrome ou do Edge instalado. Funciona sem internet e nenhum arquivo sai do computador.

- `src/main.js`: tela, ferramentas e formas
- `src/mesh.js`: malha e balde
- `src/i18n.js`: idiomas (tabela com os 10 idiomas)
- `src/solid.js`: combinar, furar, cortar e texto
- `src/lab.js`: abas Imagem em 3D e Conferir impressão, copiar e colar
- `src/hidden.js`: liga e desliga as funções guardadas (Modelagem, Mais formas e Argola)
- `src/image.js` e `src/print.js`: imagem em poucas cores e os 3 modelos que ligam as partes soltas
- `src/shots.js`: fotos dos problemas, com o ponto em vermelho
- `src/io.js`: abrir e salvar STL, 3MF e OBJ
- `src/project.js`: arquivo de projeto (`.brushforge`), com tudo editável
- `src/news.js`: novidades de cada versão, mostradas depois de atualizar
- `src/keep.js`: cópia automática do último projeto, dentro do navegador
- `src/help.js`, `src/helpfind.js` e `src/helptext.js`: ajuda do “?” (tela, busca e textos)
- `src/launcher.cs` e `src/icon.*`: executável e ícone
- Depois de mudar algo em `src`, rode `python build.py` para gerar o `BrushForge.html` e o `BrushForge.exe` de novo (usa a pasta `node_modules`).

## Instalador pelo GitHub

`.github/workflows/instalador.yml` gera o `BrushForge-Setup.exe` nos computadores do GitHub (com o Inno Setup, seguindo o `instalador.iss`). Enviar uma etiqueta como `v1.0` publica o instalador em "Releases", junto com uma cópia chamada `BrushForge-Update.exe`, que o app baixa ao se atualizar (assim o GitHub conta as atualizações à parte); dá também para gerar sem publicar, na aba "Actions".

O instalador também põe o app no "Abrir com" do Windows: `.brushforge` abre direto nele; STL, 3MF e OBJ só ganham o app na lista, sem trocar o programa padrão.

Para publicar uma versão nova: escreva as novidades em `src/news.js` (com tradução em `src/i18n.js`), mude o número em `package.json` (é o único lugar), gere o app, envie e crie a etiqueta com o mesmo número. Antes de publicar, o GitHub instala o app e testa a atualização. O botão "Atualizações" do app instalado compara o número dele com a última versão em "Releases".

Numeração: com menos de 5 mudanças, aumente só o terceiro número (1.4.1); com 5 ou mais, o segundo (1.5).

## Versão online

`.github/workflows/online.yml` publica o `BrushForge.html` em https://flaakira.github.io/brushforge/ sempre que ele muda na `main`.

A pasta `online` só vale para a versão online: `count.js` põe o botão de baixar, o aviso de privacidade e a contagem anônima (no Abacus, sem conta); `stats.html` mostra os números; `montar.py` junta tudo na publicação. O app instalado não conta nada.

## Segurança

- Bibliotecas e ferramentas da montagem têm versão e soma travadas (`package-lock.json` e os códigos nos arquivos de `.github/workflows`). Ao trocar uma biblioteca, atualize os dois `package*.json`.
- `build.py` põe na página uma regra (Content-Security-Policy) com a soma de cada código dela: nenhum outro roda. A versão online aceita também o `count.js`.
- O app instalado usa um perfil próprio do navegador, em `%LOCALAPPDATA%\BrushForge\profile`; desinstalar apaga essa pasta.
