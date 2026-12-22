// Textos da ajuda. Cada assunto:
//   # id | seletor na tela | desenho | nome (texto da tela em português; vazio = o próprio título das linhas) | ferramenta a mostrar
//   k palavras para a busca, em qualquer idioma
//   pt/en/es/zh  explicação curta (até 50 caracteres) = passo / passo / passo
// {Nome} vira o nome do botão no idioma da tela, sempre igual ao que aparece no app.
export default `
# new | [data-act=new] | | Novo
k novo nova comecar zero limpar tudo new start clear empty nuevo empezar borrar 新建 清空 重新开始
pt Começa um projeto vazio = Clique em {Novo} para limpar a mesa e começar do zero. / Se houver algo não salvo, o app pergunta antes. / Salve primeiro se quiser guardar o trabalho atual.
en Starts an empty project = Click {Novo} to clear the bed and start over. / If something is not saved, the app asks first. / Save first if you want to keep your current work.
es Empieza un proyecto vacío = Haz clic en {Novo} para limpiar la cama y empezar de cero. / Si hay algo sin guardar, la app pregunta antes. / Guarda primero si quieres conservar tu trabajo.
zh 开始一个空项目 = 点击 {Novo} 清空打印板，重新开始。 / 如果有未保存的内容，应用会先询问。 / 想保留当前作品，请先保存。
# open | [data-act=open] | | Abrir
k abrir arquivo bambu studio makerworld carregar importar stl 3mf obj arrastar open file load import drag archivo cargar importar 打开 文件 导入
pt Abre projeto, STL, 3MF ou OBJ = Clique em {Abrir} e escolha o arquivo. / Também dá para arrastar o arquivo até a área 3D. / Você pode abrir vários de uma vez.
en Opens a project, STL, 3MF or OBJ file = Click {Abrir} and choose the file. / You can also drag the file onto the 3D area. / You can open several at once.
es Abre un proyecto, STL, 3MF u OBJ = Haz clic en {Abrir} y elige el archivo. / También puedes arrastrarlo al área 3D. / Puedes abrir varios a la vez.
zh 打开项目、STL、3MF 或 OBJ 文件 = 点击 {Abrir} 并选择文件。 / 也可以把文件拖到 3D 区域。 / 可以一次打开多个文件。
# save | #savebtn | | Salvar
k salvar guardar gravar exportar baixar bambu studio imprimir projeto brushforge stl 3mf sobrescrever save export download print slicer project guardar exportar imprimir proyecto 保存 导出 打印 项目
pt Salva o projeto ou um arquivo para imprimir = Clique no disquete, em cima. / {Salvar projeto…} guarda tudo editável: peças ocultas, negativos, palavras e cores. / Para imprimir, escolha 3MF, com cores e peças separadas, ou STL, só com a forma. / Abra o 3MF ou o STL no Bambu Studio. O arquivo de projeto só abre no BrushForge. / Se você abriu um arquivo, também dá para salvar por cima dele (Ctrl+S).
en Saves the project or a file for printing = Click the floppy disk at the top. / {Salvar projeto…} keeps everything editable: hidden parts, negatives, words and colors. / To print, choose 3MF, with colors and separate parts, or STL, shape only. / Open the 3MF or STL in Bambu Studio. The project file only opens in BrushForge. / If you opened a file, you can also save over it (Ctrl+S).
es Guarda el proyecto o un archivo para imprimir = Haz clic en el disquete, arriba. / {Salvar projeto…} guarda todo editable: piezas ocultas, negativos, palabras y colores. / Para imprimir, elige 3MF, con colores y piezas separadas, o STL, solo la forma. / Abre el 3MF o el STL en Bambu Studio. El archivo de proyecto solo se abre en BrushForge. / Si abriste un archivo, también puedes guardarlo encima (Ctrl+S).
zh 保存项目或用于打印的文件 = 点击上方的软盘图标。 / {Salvar projeto…} 保留全部可编辑内容：隐藏部件、负体积、文字和颜色。 / 要打印，请选择 3MF（含颜色和独立部件）或 STL（仅形状）。 / 在 Bambu Studio 中打开 3MF 或 STL。项目文件只能用 BrushForge 打开。 / 如果打开过文件，也可以直接覆盖它 (Ctrl+S)。
# center | [data-act=center] | center | Centralizar
k centralizar centro mesa center middle bed centrar medio cama 居中 中心 中间
pt Leva a peça ao centro da mesa = Selecione a peça. / Clique em {Centralizar}, em cima. A altura não muda. / Com várias selecionadas, o grupo vai junto.
en Moves the part to the center of the bed = Select the part. / Click {Centralizar} at the top. The height does not change. / With several selected, the group moves together.
es Lleva la pieza al centro de la cama = Selecciona la pieza. / Haz clic en {Centralizar}, arriba. La altura no cambia. / Con varias seleccionadas, el grupo se mueve junto.
zh 将部件移到打印板中心 = 选择部件。 / 点击上方的 {Centralizar}。高度不变。 / 选择多个时，会一起移动。
# bed | [data-act=bed] | bed | Pôr na mesa
k mesa encostar descer abaixar flutuando voando zero altura z drop floor floating lower ground cama apoyar bajar flotando 放到打印板 悬空 落下 贴
pt Encosta a peça na mesa (Z = 0) = Selecione a peça que está flutuando ou afundada. / Clique em {Pôr na mesa}, em cima. / Com várias selecionadas, cada uma encosta na mesa por conta própria.
en Rests the part on the bed (Z = 0) = Select the part that is floating or below the bed. / Click {Pôr na mesa} at the top. / With several selected, each one rests on the bed on its own.
es Apoya la pieza en la cama (Z = 0) = Selecciona la pieza que flota o está hundida. / Haz clic en {Pôr na mesa}, arriba. / Con varias seleccionadas, cada una se apoya por su cuenta.
zh 让部件贴在打印板上 (Z = 0) = 选择悬空或低于打印板的部件。 / 点击上方的 {Pôr na mesa}。 / 选择多个时，每个部件各自贴到打印板。
# stack | [data-act=stack] | stack | Empilhar
k empilhar cima topo outra other otra lado lateral encostar juntar colar duas pecas stack top side attach put on two apilar encima lado pegar dos 叠放 上面 侧面 贴合
pt Encosta a segunda peça num lado da primeira = Clique na primeira peça, a que fica parada. / Com Shift apertado, clique na segunda. / Clique em {Empilhar} e escolha o lado: em cima, na frente, à direita... / Clique em outro lado para trocar.
en Puts the second part on a side of the first = Click the first part, the one that stays still. / Hold Shift and click the second one. / Click {Empilhar} and choose the side: top, front, right... / Click another side to change it.
es Apoya la segunda pieza en un lado de la primera = Haz clic en la primera pieza, la que queda quieta. / Con Shift, haz clic en la segunda. / Haz clic en {Empilhar} y elige el lado: arriba, frente, derecha... / Haz clic en otro lado para cambiarlo.
zh 把第二个部件贴到第一个的某一面 = 点击第一个部件（保持不动的那个）。 / 按住 Shift 点击第二个。 / 点击 {Empilhar} 并选择面：顶部、正面、右侧…… / 点击其他面可以更换。
# hist | #histbtn, #hist | | Histórico
k historico desfazer voltar refazer etapa passo erro errei ctrl z undo redo history step mistake back historial deshacer rehacer paso error 历史 撤销 重做 步骤
pt Lista tudo o que você fez, para voltar atrás = Clique em {Histórico} para abrir ou fechar a lista. / Clique numa etapa para voltar a ela. / Clique no × para apagar só aquela etapa; as outras continuam valendo. / Atalhos: Ctrl+Z desfaz e Ctrl+Y refaz.
en Lists everything you did, so you can go back = Click {Histórico} to open or close the list. / Click a step to go back to it. / Click × to delete only that step; the others still apply. / Shortcuts: Ctrl+Z undoes and Ctrl+Y redoes.
es Lista todo lo que hiciste, para volver atrás = Haz clic en {Histórico} para abrir o cerrar la lista. / Haz clic en un paso para volver a él. / Haz clic en × para borrar solo ese paso; los demás siguen. / Atajos: Ctrl+Z deshace y Ctrl+Y rehace.
zh 列出所有操作，方便返回 = 点击 {Histórico} 打开或关闭列表。 / 点击某一步可返回到该步。 / 点击 × 只删除该步骤，其他步骤仍有效。 / 快捷键：Ctrl+Z 撤销，Ctrl+Y 重做。
# update | #updbtn | | Atualizações
k atualizar versao nova update version upgrade actualizar version 更新 版本
pt Verifica se há uma versão nova = Clique em {Atualizações}. O app consulta a internet só nesse momento. / Se houver versão nova, salve o trabalho e clique em {Atualizar agora}. / O botão só aparece no app do Windows; a versão online se atualiza sozinha.
en Checks for a new version = Click {Atualizações}. The app only goes online at that moment. / If there is a new version, save your work and click {Atualizar agora}. / The button only appears in the Windows app; the online version updates itself.
es Comprueba si hay una versión nueva = Haz clic en {Atualizações}. La app solo se conecta en ese momento. / Si hay versión nueva, guarda tu trabajo y haz clic en {Atualizar agora}. / El botón solo aparece en la app de Windows; la versión online se actualiza sola.
zh 检查是否有新版本 = 点击 {Atualizações}。应用只在此时联网。 / 如果有新版本，请先保存，再点击 {Atualizar agora}。 / 此按钮只在 Windows 应用中显示；在线版会自动更新。
# theme | #theme | | 
k escuro claro tema modo noite cor fundo dark light theme mode night oscuro claro tema 深色 浅色 主题
pt Muda entre tela clara e escura = Clique no botão com o sol ou a lua, em cima à direita. / O app lembra a sua escolha.
en Switches between light and dark screen = Click the button with the sun or moon, at the top right. / The app remembers your choice.
es Cambia entre pantalla clara y oscura = Haz clic en el botón del sol o la luna, arriba a la derecha. / La app recuerda tu elección.
zh 切换浅色和深色界面 = 点击右上角的太阳或月亮按钮。 / 应用会记住您的选择。
# lang | #lang | | Idioma
k idioma lingua portugues ingles espanhol chines language english spanish idioma ingles 语言 中文 英文
pt Troca o idioma do app = Abra a lista em cima, à direita. / Escolha português, inglês, espanhol ou chinês. A mudança é na hora.
en Changes the app language = Open the list at the top right. / Choose English, Portuguese, Spanish or Chinese. It changes right away.
es Cambia el idioma de la app = Abre la lista, arriba a la derecha. / Elige español, inglés, portugués o chino. El cambio es inmediato.
zh 更改应用语言 = 打开右上角的列表。 / 选择中文、英语、葡萄牙语或西班牙语，立即生效。
# select | #tools [data-tool=select] | move | Selecionar | select
k selecionar escolher pegar mover arrastar varias pecas shift select pick move drag several multiple seleccionar elegir mover arrastrar varias 选择 移动 拖动 多个
pt Escolhe e move peças = Clique numa peça para selecionar e arraste para mover. / Segure Shift e clique para selecionar várias. / Duplo clique seleciona só uma parte solta da peça. / Clique direito volta para a última ferramenta usada.
en Picks and moves parts = Click a part to select it, and drag to move it. / Hold Shift and click to select several. / Double-click selects just one loose section. / Right-click goes back to the last tool used.
es Elige y mueve piezas = Haz clic en una pieza para seleccionarla y arrastra para moverla. / Mantén Shift y haz clic para elegir varias. / Doble clic selecciona solo una parte suelta. / El clic derecho vuelve a la última herramienta.
zh 选择和移动部件 = 点击部件选中，拖动即可移动。 / 按住 Shift 点击可选择多个。 / 双击只选择部件中的一个独立部分。 / 右键返回上次使用的工具。
# fill | #tools [data-tool=fill] | fill | Balde | fill
k balde pintar colorir cor face lado tinta fill paint bucket color face cubo pintar colorear cara 填充 涂色 颜色 面
pt Pinta uma face com a cor atual = Escolha uma cor na paleta. / Clique em {Balde} e depois na face que quer pintar. / Ajuste o ângulo para a tinta parar antes ou passar das quinas. / Para pintar a peça inteira, selecione-a e clique na cor.
en Paints a face with the current color = Pick a color in the palette. / Click {Balde} and then the face you want to paint. / Adjust the angle so the paint stops at edges or goes past them. / To paint the whole part, select it and click the color.
es Pinta una cara con el color actual = Elige un color en la paleta. / Haz clic en {Balde} y luego en la cara que quieres pintar. / Ajusta el ángulo para que la pintura pare o pase las esquinas. / Para pintar toda la pieza, selecciónala y haz clic en el color.
zh 用当前颜色填充一个面 = 在调色板中选择颜色。 / 点击 {Balde}，再点击要涂的面。 / 调整角度，决定颜色在棱边停止还是越过。 / 要给整个部件上色，选中它再点击颜色。
# cut | #tools [data-tool=cut] | brush | Cortar | cut
k cortar corte tesoura separar dividir remover tirar pedaco cut scissors split remove piece slice cortar tijera separar quitar trozo 切割 剪 分开 去除
pt Corta ou separa pedaços da peça = Clique em {Cortar} e escolha um dos modos em cima. / {Tesoura}: tira por onde você passa. / {Dividir}: separa em duas com uma linha. / {Área}: recorta um contorno. / {Plano}: fatia reto, por X, Y ou Z. / Se houver peças selecionadas, só elas são cortadas.
en Cuts or separates pieces of the part = Click {Cortar} and choose one of the modes at the top. / {Tesoura}: removes where you pass. / {Dividir}: splits in two along a line. / {Área}: cuts out an outline. / {Plano}: straight slice along X, Y or Z. / If parts are selected, only those are cut.
es Corta o separa trozos de la pieza = Haz clic en {Cortar} y elige un modo arriba. / {Tesoura}: quita por donde pasas. / {Dividir}: separa en dos con una línea. / {Área}: recorta un contorno. / {Plano}: corte recto por X, Y o Z. / Si hay piezas seleccionadas, solo se cortan esas.
zh 切割或分离部件 = 点击 {Cortar}，在上方选择模式。 / {Tesoura}：去除经过的地方。 / {Dividir}：沿线分成两半。 / {Área}：按轮廓切出。 / {Plano}：沿 X、Y 或 Z 直切。 / 如果选中了部件，只切割选中的。
# draw | #tools [data-tool=draw] | draw | Desenhar | draw
k desenhar desenho linha riscar lapis mao livre draw line pencil sketch freehand dibujar linea lapiz 绘制 画 线条
pt Desenha linhas 3D a partir de uma peça = Clique em {Desenhar}. A vista muda para cima. / Comece em cima da peça e arraste para fora. / A linha sai com a mesma altura da peça naquele ponto. / Segure Shift para fazer linha reta.
en Draws 3D lines starting from a part = Click {Desenhar}. The view changes to the top. / Start on the part and drag outwards. / The line has the same height as the part at that point. / Hold Shift for a straight line.
es Dibuja líneas 3D a partir de una pieza = Haz clic en {Desenhar}. La vista cambia a la de arriba. / Empieza sobre la pieza y arrastra hacia afuera. / La línea sale con la misma altura de la pieza en ese punto. / Mantén Shift para una línea recta.
zh 从部件开始绘制 3D 线条 = 点击 {Desenhar}，视图会切换到顶部。 / 从部件上开始，向外拖动。 / 线条高度与该处部件相同。 / 按住 Shift 可画直线。
# text | #tools [data-tool=text] | words | Palavras | text
k palavra texto escrever nome letra lateral frente escrita fonte numero word text write name letter label font number palabra texto escribir nombre letra 文字 文本 写 名字 字母
pt Escreve texto em qualquer face da peça = Clique em {Palavras}, em Ferramentas. / Digite o texto e escolha fonte, tamanho e profundidade. / Clique no lugar da peça onde quer o texto, inclusive nas laterais. / Para mudar depois, selecione a palavra e edite no painel da direita. / Marque {Negativo} para gravar para dentro.
en Writes text on any face of the part = Click {Palavras}, in Tools. / Type the text and choose font, size and depth. / Click the spot on the part where you want it, sides included. / To change it later, select the word and edit it in the right panel. / Check {Negativo} to engrave it.
es Escribe texto en cualquier cara de la pieza = Haz clic en {Palavras}, en Herramientas. / Escribe el texto y elige fuente, tamaño y profundidad. / Haz clic en el lugar de la pieza donde lo quieres, también en los lados. / Para cambiarlo, selecciona la palabra y edítala en el panel derecho. / Marca {Negativo} para grabarlo hacia adentro.
zh 在部件的任意面上写文字 = 点击工具中的 {Palavras}。 / 输入文字，选择字体、大小和深度。 / 点击部件上要放文字的位置，侧面也可以。 / 之后要修改，选中文字并在右侧面板编辑。 / 勾选 {Negativo} 可向内雕刻。
# measure | #tools [data-tool=measure] | measure | Régua | measure
k medir regua distancia tamanho mm quanto measure ruler distance length how long medir regla distancia 测量 尺 距离
pt Mede a distância entre dois pontos = Clique em {Régua}. / Clique no primeiro ponto e depois no segundo. / A distância em mm aparece em cima. Um novo clique começa outra medida.
en Measures the distance between two points = Click {Régua}. / Click the first point and then the second. / The distance in mm appears at the top. Another click starts a new one.
es Mide la distancia entre dos puntos = Haz clic en {Régua}. / Haz clic en el primer punto y luego en el segundo. / La distancia en mm aparece arriba. Otro clic empieza una nueva medida.
zh 测量两点之间的距离 = 点击 {Régua}。 / 先点击第一个点，再点击第二个点。 / 距离（mm）显示在上方。再次点击开始新的测量。
# gmove | [data-help="gizmo:translate"] | move | Mover | select
k mover setas posicao levantar subir move arrows lift raise position mover flechas subir 移动 箭头 抬高
pt Mostra setas para mover a peça = Selecione a peça e clique em {Mover}. / Arraste uma seta: vermelha é X, verde é Y e azul é a altura (Z).
en Shows arrows to move the part = Select the part and click {Mover}. / Drag an arrow: red is X, green is Y and blue is height (Z).
es Muestra flechas para mover la pieza = Selecciona la pieza y haz clic en {Mover}. / Arrastra una flecha: roja es X, verde es Y y azul es la altura (Z).
zh 显示用于移动部件的箭头 = 选择部件并点击 {Mover}。 / 拖动箭头：红色为 X，绿色为 Y，蓝色为高度 (Z)。
# grotate | [data-help="gizmo:rotate"] | rotate | Girar | select
k girar rodar virar inclinar rotate turn spin tilt girar rotar voltear 旋转 转动 倾斜
pt Mostra anéis para girar a peça = Selecione a peça e clique em {Girar}. / Arraste um dos anéis coloridos. / Para um giro exato, use {Girar} no painel da direita, com os graus.
en Shows rings to rotate the part = Select the part and click {Girar}. / Drag one of the colored rings. / For an exact turn, use {Girar} in the right panel, with the degrees.
es Muestra anillos para girar la pieza = Selecciona la pieza y haz clic en {Girar}. / Arrastra uno de los anillos de color. / Para un giro exacto, usa {Girar} en el panel derecho, con los grados.
zh 显示用于旋转部件的圆环 = 选择部件并点击 {Girar}。 / 拖动彩色圆环。 / 要精确旋转，请在右侧面板的 {Girar} 中输入角度。
# gscale | [data-help="gizmo:scale"] | scale | Escalar | select
k escalar tamanho aumentar diminuir maior menor esticar scale resize bigger smaller stretch size agrandar achicar tamano estirar 缩放 放大 缩小 大小
pt Mostra alças para mudar o tamanho = Selecione a peça e clique em {Escalar}. / Arraste uma alça para esticar ou encolher. / Para um tamanho exato em mm, use {Dimensões} no painel da direita.
en Shows handles to resize the part = Select the part and click {Escalar}. / Drag a handle to stretch or shrink it. / For an exact size in mm, use {Dimensões} in the right panel.
es Muestra controles para cambiar el tamaño = Selecciona la pieza y haz clic en {Escalar}. / Arrastra un control para estirar o encoger. / Para un tamaño exacto en mm, usa {Dimensões} en el panel derecho.
zh 显示用于调整大小的手柄 = 选择部件并点击 {Escalar}。 / 拖动手柄进行拉伸或缩小。 / 要精确尺寸（mm），请用右侧面板的 {Dimensões}。
# snap | [data-help=snap] | | Encaixe (1 mm / 15°) | select
k encaixe grade alinhar snap grid align ajuste cuadricula 吸附 网格 对齐
pt Move de 1 em 1 mm e gira de 15 em 15° = Deixe marcado para posicionar com precisão. / Desmarque para mover e girar livremente.
en Moves in 1 mm and rotates in 15° steps = Keep it checked for precise placement. / Uncheck it to move and rotate freely.
es Mueve de 1 en 1 mm y gira de 15 en 15° = Déjalo marcado para colocar con precisión. / Desmárcalo para mover y girar libremente.
zh 每次移动 1 mm，旋转 15° = 勾选可精确定位。 / 取消勾选可自由移动和旋转。
# angle | [data-help=angle] | fill | Para em quinas de | fill
k angulo quina borda balde angle edge angulo esquina 角度 棱边
pt Ângulo de quina em que a tinta para = Valor baixo pinta só a face plana. / Valor alto deixa a tinta passar por curvas e quinas. / 180° pinta a peça inteira.
en Edge angle where the paint stops = A low value paints only the flat face. / A high value lets the paint go around curves and edges. / 180° paints the whole part.
es Ángulo de esquina donde para la pintura = Un valor bajo pinta solo la cara plana. / Un valor alto deja pasar la pintura por curvas y esquinas. / 180° pinta toda la pieza.
zh 颜色停止的棱边角度 = 数值小只涂平面。 / 数值大时颜色会越过曲面和棱边。 / 180° 涂满整个部件。
# brush | [data-help="cutMode:brush"] | brush | Tesoura | cut:brush
k tesoura cortar passar canaleta scissors groove tijera ranura 剪刀 槽
pt Tira material por onde você passa = Clique em {Cortar} e em {Tesoura}. / Escolha o diâmetro do corte. / Passe por cima do que quer tirar, segurando o botão do mouse. Shift faz linha reta.
en Removes material where you pass = Click {Cortar} and then {Tesoura}. / Choose the cut diameter. / Hold the mouse button and pass over what you want to remove. Shift makes a straight line.
es Quita material por donde pasas = Haz clic en {Cortar} y en {Tesoura}. / Elige el diámetro del corte. / Pasa por encima de lo que quieres quitar con el botón del ratón apretado. Shift hace línea recta.
zh 去除经过之处的材料 = 点击 {Cortar}，再点击 {Tesoura}。 / 选择切割直径。 / 按住鼠标划过要去除的部分。按住 Shift 画直线。
# split | [data-help="cutMode:free"] | split | Dividir | cut:free
k dividir metade meio cortar cut duas partes separar split half two dividir mitad dos 分割 一半 两半
pt Separa a peça em duas com uma linha = Clique em {Cortar} e em {Dividir}. / Desenhe uma linha que atravesse a peça de um lado ao outro. / Cada lado vira uma peça que você pode mover ou apagar.
en Splits the part in two with a line = Click {Cortar} and then {Dividir}. / Draw a line across the part, from one side to the other. / Each side becomes a part you can move or delete.
es Separa la pieza en dos con una línea = Haz clic en {Cortar} y en {Dividir}. / Dibuja una línea que cruce la pieza de lado a lado. / Cada lado se vuelve una pieza que puedes mover o borrar.
zh 用一条线把部件分成两半 = 点击 {Cortar}，再点击 {Dividir}。 / 画一条横穿部件的线。 / 每一侧成为可移动或删除的独立部件。
# area | [data-help="cutMode:piece"], #cutbox | area | Área | cut:piece
k area recortar contorno janela buraco pedaco area outline cut out window area recortar contorno ventana 区域 轮廓 挖
pt Recorta um contorno desenhado por você = Clique em {Cortar} e em {Área}. / Desenhe o contorno em cima da peça. / No painel da direita, ajuste largura, altura e profundidade. / Clique em {Separar pedaço} ou {Remover pedaço}.
en Cuts out an outline you draw = Click {Cortar} and then {Área}. / Draw the outline on the part. / In the right panel, adjust width, height and depth. / Click {Separar pedaço} or {Remover pedaço}.
es Recorta un contorno que dibujas = Haz clic en {Cortar} y en {Área}. / Dibuja el contorno sobre la pieza. / En el panel derecho, ajusta ancho, alto y profundidad. / Haz clic en {Separar pedaço} o {Remover pedaço}.
zh 按您画的轮廓切出 = 点击 {Cortar}，再点击 {Área}。 / 在部件上画出轮廓。 / 在右侧面板调整宽度、高度和深度。 / 点击 {Separar pedaço} 或 {Remover pedaço}。
# plane | [data-help="cutMode:plane"], [data-help=cutAt], [data-help^="axis:"] | plane | Plano | cut:plane
k plano reto fatiar altura eixo plane straight slice flat axis plano recto rebanar 平面 直切 切片
pt Fatia a peça reto, por X, Y ou Z = Clique em {Cortar} e em {Plano}. / Escolha o eixo: Z corta na horizontal; X e Y, na vertical. / Ajuste a posição e clique em {Cortar}.
en Slices the part straight, along X, Y or Z = Click {Cortar} and then {Plano}. / Choose the axis: Z cuts horizontally; X and Y, vertically. / Adjust the position and click {Cortar}.
es Corta la pieza recto, por X, Y o Z = Haz clic en {Cortar} y en {Plano}. / Elige el eje: Z corta en horizontal; X e Y, en vertical. / Ajusta la posición y haz clic en {Cortar}.
zh 沿 X、Y 或 Z 直线切开 = 点击 {Cortar}，再点击 {Plano}。 / 选择轴：Z 为水平切，X 和 Y 为竖直切。 / 调整位置，然后点击 {Cortar}。
# cutwidth | [data-help=cutWidth] | brush | Diâmetro | cut:brush
k diametro largura grossura diameter width thick diametro ancho 直径 宽度
pt Largura do corte da tesoura, em mm = Arraste a barra ou digite o valor. / As teclas [ e ] diminuem e aumentam. / O círculo na tela mostra o tamanho real do corte.
en Width of the scissors cut, in mm = Drag the slider or type the value. / The [ and ] keys decrease and increase it. / The circle on the screen shows the real cut size.
es Ancho del corte de la tijera, en mm = Arrastra la barra o escribe el valor. / Las teclas [ y ] lo reducen y aumentan. / El círculo en pantalla muestra el tamaño real del corte.
zh 剪刀切割的宽度 (mm) = 拖动滑块或输入数值。 / [ 和 ] 键可减小和增大。 / 屏幕上的圆圈显示实际切割大小。
# cutbehind | [data-help=cutBehind] | | Cortar também o que está atrás | cut:brush
k atras atravessar profundidade behind through detras atravesar 后面 穿透
pt Faz o corte atravessar tudo o que está atrás = Marcado, a tesoura corta também as peças escondidas atrás. / Desmarcado, corta só a peça que você vê.
en Makes the cut go through what is behind = Checked, the scissors also cut parts hidden behind. / Unchecked, they cut only the part you see.
es El corte atraviesa todo lo que está detrás = Marcado, la tijera también corta las piezas ocultas detrás. / Desmarcado, corta solo la pieza que ves.
zh 切割时穿透后面的部分 = 勾选后，剪刀也会切割后面被遮住的部件。 / 不勾选则只切割看得见的部件。
# lines | [data-help^="line:"], [data-help^="lasso:"], [data-help^="drawLine:"] | | | 
k linha reta livre retangulo contorno straight free rectangle line recta libre rectangulo 直线 自由 矩形
pt Escolhe entre traço livre ou reto = Livre segue a sua mão. / Reta ou retângulo faz a forma certinha: clique e arraste de um ponto ao outro.
en Chooses between free or straight strokes = Free follows your hand. / Straight or rectangle makes a neat shape: click and drag from one point to another.
es Elige entre trazo libre o recto = Libre sigue tu mano. / Recta o rectángulo hace la forma exacta: haz clic y arrastra de un punto a otro.
zh 选择自由笔画或直线 = 自由模式跟随您的手。 / 直线或矩形模式：从一点拖到另一点。
# drawwidth | [data-help=drawWidth] | draw | Largura | draw
k largura grossura traco linha width thick stroke ancho grosor 线宽 粗细
pt Largura da linha desenhada, em mm = Arraste a barra ou digite o valor. / Linhas com menos de 0,8 mm podem não imprimir bem.
en Width of the drawn line, in mm = Drag the slider or type the value. / Lines under 0.8 mm may not print well.
es Ancho de la línea dibujada, en mm = Arrastra la barra o escribe el valor. / Las líneas de menos de 0,8 mm pueden no imprimirse bien.
zh 所画线条的宽度 (mm) = 拖动滑块或输入数值。 / 小于 0.8 mm 的线条可能打印效果不佳。
# drawcolor | [data-help=drawColor] | | Usar a cor escolhida ao lado | draw
k cor linha desenho color line color linea 颜色 线条
pt Desenha com a cor escolhida na paleta = Marcado, a linha sai na cor atual. / Desmarcado, ela sai na mesma cor da peça.
en Draws with the color picked in the palette = Checked, the line uses the current color. / Unchecked, it uses the same color as the part.
es Dibuja con el color elegido en la paleta = Marcado, la línea usa el color actual. / Desmarcado, usa el mismo color de la pieza.
zh 用调色板中的颜色绘制 = 勾选后，线条使用当前颜色。 / 不勾选则与部件颜色相同。
# wordopts | #opts:has(textarea) | words | | text
k fonte tamanho letra profundidade font size depth fuente tamano profundidad 字体 大小 深度
pt Texto, fonte, tamanho e profundidade = Preencha antes de clicar na peça. / Tamanho é a altura das letras, e profundidade é a espessura, em mm. / Em Fonte, dá para abrir um arquivo de fonte seu.
en Text, font, size and depth = Fill these in before clicking the part. / Size is the letter height and depth is the thickness, in mm. / Under Font, you can open your own font file.
es Texto, fuente, tamaño y profundidad = Complétalo antes de hacer clic en la pieza. / Tamaño es la altura de las letras y profundidad es el grosor, en mm. / En Fuente puedes abrir tu propio archivo de fuente.
zh 文字、字体、大小和深度 = 点击部件之前先填写。 / 大小是字母高度，深度是厚度，单位 mm。 / 在字体中可以打开自己的字体文件。
# wordneg | [data-help=tneg] | negative | Negativo | text
k gravar engraved grabar 雕刻
pt Grava o texto para dentro da peça = Marque antes de clicar na peça. / O texto fica afundado, com a profundidade escolhida, em vez de saltar para fora.
en Engraves the text into the part = Check it before clicking the part. / The text goes in, to the depth you chose, instead of standing out.
es Graba el texto hacia adentro de la pieza = Márcalo antes de hacer clic en la pieza. / El texto queda hundido, con la profundidad elegida, en vez de sobresalir.
zh 把文字雕刻进部件 = 点击部件之前勾选。 / 文字会按所选深度凹进去，而不是凸出来。
# shape | #shapes button:not(#morebtn):not([data-help=loop]) | shapes | Formas
k forma cubo cilindro esfera cone anel caixa bola adicionar criar shape cube cylinder sphere ring box ball add create forma cubo esfera caja agregar 形状 立方体 圆柱 球 添加
pt Põe esta forma pronta na mesa = Clique na forma para colocá-la na mesa. / Mude o tamanho em {Dimensões}, no painel da direita. / Use {Combinar} para unir formas numa peça só.
en Puts this ready-made shape on the bed = Click the shape to place it on the bed. / Change its size in {Dimensões}, in the right panel. / Use {Combinar} to join shapes into one part.
es Pone esta forma lista en la cama = Haz clic en la forma para ponerla en la cama. / Cambia el tamaño en {Dimensões}, en el panel derecho. / Usa {Combinar} para unir formas en una sola pieza.
zh 把这个形状放到打印板上 = 点击形状，将其放到打印板上。 / 在右侧面板的 {Dimensões} 中修改大小。 / 用 {Combinar} 将多个形状合为一个部件。
# loop | [data-help=loop] | | Argola
k argola pendurar chaveiro enfeite gancho loop hang keychain ornament hook argolla colgar llavero adorno 挂环 悬挂 钥匙扣
pt Argola para pendurar enfeites e chaveiros = Clique em {Argola} para criá-la. / Arraste até encostar na borda da peça. / Selecione as duas e clique em {Combinar}.
en Loop for hanging ornaments and keychains = Click {Argola} to create it. / Drag it until it touches the edge of the part. / Select both and click {Combinar}.
es Argolla para colgar adornos y llaveros = Haz clic en {Argola} para crearla. / Arrástrala hasta tocar el borde de la pieza. / Selecciona las dos y haz clic en {Combinar}.
zh 用于悬挂饰品和钥匙扣的环 = 点击 {Argola} 创建。 / 拖动到部件边缘接触处。 / 选中两者并点击 {Combinar}。
# more | #morebtn | shapes | Mais formas
k mais formas adicionar add agregar galeria word estrela coracao seta balao smile contorno more gallery star heart arrow bubble outline mas galeria estrella corazon flecha 更多 形状 星 心 箭头
pt Abre a galeria com 148 formas = Clique em {Mais formas}. / Escolha a forma inteira ou só o contorno, o tamanho e a altura. / Clique na forma que quer: estrela, coração, seta, balão...
en Opens the gallery with 148 shapes = Click {Mais formas}. / Choose the full shape or outline only, the size and the height. / Click the shape you want: star, heart, arrow, bubble...
es Abre la galería con 148 formas = Haz clic en {Mais formas}. / Elige la forma entera o solo el contorno, el tamaño y la altura. / Haz clic en la forma: estrella, corazón, flecha, globo...
zh 打开包含 148 种形状的图库 = 点击 {Mais formas}。 / 选择完整形状或仅轮廓，以及大小和高度。 / 点击想要的形状：星形、心形、箭头、气泡……
# colors | #current, #palette button:not(.add) | color | Cor atual
k cor cores pintar trocar mudar paleta color colour paint change palette color pintar cambiar paleta 颜色 改变 更改 上色 调色板
pt Escolhe a cor e pinta o que está selecionado = Selecione uma peça e clique numa cor: ela muda inteira. / Sem nada selecionado, a cor vale para o {Balde} e para as próximas formas. / Duplo clique numa cor da paleta troca a cor.
en Picks the color and paints the selection = Select a part and click a color: the whole part changes. / With nothing selected, the color is used by {Balde} and the next shapes. / Double-click a palette color to change it.
es Elige el color y pinta lo seleccionado = Selecciona una pieza y haz clic en un color: cambia entera. / Sin nada seleccionado, el color vale para {Balde} y las próximas formas. / Doble clic en un color de la paleta para cambiarlo.
zh 选择颜色并给所选部件上色 = 选择部件并点击颜色，整个部件变色。 / 未选择时，颜色用于 {Balde} 和之后的形状。 / 双击调色板中的颜色可以更改它。
# palette | #palette .add | | 
k adicionar remover cor paleta mais menos add remove color plus minus agregar quitar color 添加 删除 颜色
pt Põe (+) ou tira (−) cores da paleta = Clique em + para criar uma cor nova, até 32. / Clique em − e depois nas cores que quer tirar. Clique em − de novo para terminar. / Com o − ligado, a seta traz de volta as cores removidas.
en Adds (+) or removes (−) palette colors = Click + to create a new color, up to 32. / Click − and then the colors you want to remove. Click − again to finish. / While − is on, the arrow brings removed colors back.
es Agrega (+) o quita (−) colores de la paleta = Haz clic en + para crear un color nuevo, hasta 32. / Haz clic en − y luego en los colores que quieres quitar. Otra vez en − para terminar. / Con − activo, la flecha recupera los colores quitados.
zh 添加 (+) 或移除 (−) 调色板颜色 = 点击 + 新建颜色，最多 32 种。 / 点击 −，再点击要移除的颜色。再次点击 − 结束。 / 开启 − 时，箭头可恢复已移除的颜色。
# panel | .mini-hide, .mini-open | | 
k painel lateral recolher minimizar esconder abrir espaco celular tela pequena panel side collapse minimize expand space phone small screen lateral ocultar espacio movil pantalla 面板 收起 展开 手机 空间
pt Recolhe ou abre este painel = Clique em », no alto do painel ou do {Histórico}, para recolher e ganhar espaço. / Fica só o nome, em pé: o do item selecionado ou {Histórico}. Clique nele para abrir de novo. / Na tela do celular, abrir um painel recolhe o outro. / Ao marcar uma área para cortar, o painel abre sozinho, porque os botões do corte ficam nele.
en Collapses or opens this panel = Click » at the top of the panel or of {Histórico} to collapse it and gain space. / Only the name stays, written vertically: the selected item or {Histórico}. Click it to open again. / On a phone screen, opening one panel collapses the other. / When you mark an area to cut, the panel opens by itself, because the cut buttons are there.
es Contrae o abre este panel = Haz clic en », arriba del panel o de {Histórico}, para contraerlo y ganar espacio. / Queda solo el nombre, en vertical: el del elemento seleccionado o {Histórico}. Haz clic en él para abrirlo. / En la pantalla del celular, abrir un panel contrae el otro. / Al marcar un área para cortar, el panel se abre solo, porque ahí están los botones del corte.
zh 收起或展开此面板 = 点击面板或 {Histórico} 顶部的 » 收起，腾出空间。 / 只保留竖排名称：所选项目或 {Histórico}，点击即可重新展开。 / 在手机屏幕上，展开一个面板会收起另一个。 / 标记切割区域时面板会自动展开，因为切割按钮在其中。
# parts | #list | parts | Peças
k pecas lista partes soltas ocultar mostrar esconder renomear parts list loose hide show rename piezas lista partes ocultar mostrar renombrar 部件 列表 隐藏 显示 重命名
pt Lista das peças e de suas partes soltas = Clique num nome para selecionar a peça; duplo clique renomeia. / {Ocultar} esconde a peça, e ela não é salva enquanto estiver oculta. / Peças com partes soltas mostram cada uma embaixo. Clique no × para apagar só aquela parte. / {Separar tudo em peças} transforma cada parte numa peça.
en List of parts and their loose sections = Click a name to select the part; double-click renames it. / {Ocultar} hides the part, and it is not saved while hidden. / Parts with loose sections list each one below. Click × to delete just that section. / {Separar tudo em peças} turns each section into a part.
es Lista de piezas y de sus partes sueltas = Haz clic en un nombre para seleccionar la pieza; doble clic la renombra. / {Ocultar} esconde la pieza, y no se guarda mientras esté oculta. / Las piezas con partes sueltas muestran cada una debajo. Haz clic en × para borrar solo esa parte. / {Separar tudo em peças} convierte cada parte en una pieza.
zh 部件及其独立部分的列表 = 点击名称选择部件，双击可重命名。 / {Ocultar} 隐藏部件，隐藏时不会被保存。 / 含独立部分的部件会在下方逐一列出。点击 × 只删除该部分。 / {Separar tudo em peças} 把每个部分变成独立部件。
# solo | #solorow | | Mostrar só o selecionado
k mostrar so selecionado sumiu desapareceu escondeu pecas somem show only selected disappeared missing hidden vanished mostrar solo desaparecio 只显示 消失 不见
pt Esconde o resto enquanto algo é selecionado = Marcado, só a peça selecionada fica na tela. / As outras não foram apagadas: clique fora da peça para vê-las de novo. / Segure Shift para vê-las por um momento. / Desmarque para ver sempre todas.
en Hides the rest while something is selected = Checked, only the selected part stays on screen. / The others were not deleted: click outside the part to see them again. / Hold Shift to see them for a moment. / Uncheck it to always see all.
es Oculta el resto mientras algo está elegido = Marcado, solo la pieza seleccionada queda en pantalla. / Las otras no se borraron: haz clic fuera de la pieza para verlas. / Mantén Shift para verlas un momento. / Desmárcalo para ver siempre todas.
zh 选中时隐藏其他部件 = 勾选后，屏幕上只显示所选部件。 / 其他部件并未删除：点击空白处即可重新显示。 / 按住 Shift 可临时显示。 / 取消勾选则始终显示全部。
# final | #finalrow | negative | Ver resultado final
k resultado final previa ver corte result preview final resultado vista 结果 预览
pt Mostra a peça já cortada pelos negativos = Aparece quando há algum item negativo. / Marque para ver como a peça vai sair na impressão. / Desmarque para voltar a editar o item negativo.
en Shows the part already cut by negatives = It appears when there is a negative item. / Check it to see how the part will print. / Uncheck it to go back to editing the negative item.
es Muestra la pieza ya cortada por negativos = Aparece cuando hay algún elemento negativo. / Márcalo para ver cómo saldrá la pieza impresa. / Desmárcalo para volver a editar el elemento negativo.
zh 显示被负体积切割后的部件 = 有负体积时才会出现。 / 勾选可查看打印后的效果。 / 取消勾选可继续编辑负体积。
# neg | #negrow | negative | Negativo
k negativo furo furar buraco gravar cavar subtrair vazar oco negative hole drill engrave subtract carve negativo agujero perforar grabar restar 负体积 孔 打孔 挖 减去
pt O item tira material em vez de somar = Ponha um item dentro da peça ou encostado nela. / Selecione esse item e marque {Negativo}, no painel da direita. / Ele fica azul transparente e cava as peças em que encosta. / Marque {Ver resultado final} para conferir. O arquivo salvo já sai cortado.
en The item removes material instead of adding = Place an item inside the part or overlapping it. / Select that item and check {Negativo} in the right panel. / It turns transparent blue and carves the parts it touches. / Check {Ver resultado final} to review. The saved file is already cut.
es El elemento quita material en vez de sumar = Pon un elemento dentro de la pieza o superpuesto. / Selecciónalo y marca {Negativo}, en el panel derecho. / Se vuelve azul transparente y excava las piezas que toca. / Marca {Ver resultado final} para revisar. El archivo guardado ya sale cortado.
zh 该项目去除材料而不是增加 = 把一个项目放在部件内部或与其重叠。 / 选中它，在右侧面板勾选 {Negativo}。 / 它会变成透明蓝色，并挖去接触到的部件。 / 勾选 {Ver resultado final} 查看。保存的文件已完成切割。
# wordedit | #wordbox | words | Palavras
k editar texto mudar palavra edit text change word editar texto cambiar 编辑 修改 文字
pt Muda o texto da palavra selecionada = Selecione a palavra na peça. / Mude texto, fonte, tamanho ou profundidade no painel. / Aperte Enter para aplicar; Shift+Enter pula linha.
en Changes the text of the selected word = Select the word on the part. / Change text, font, size or depth in the panel. / Press Enter to apply; Shift+Enter adds a line.
es Cambia el texto de la palabra seleccionada = Selecciona la palabra en la pieza. / Cambia texto, fuente, tamaño o profundidad en el panel. / Pulsa Enter para aplicar; Shift+Enter salta de línea.
zh 修改所选文字的内容 = 选中部件上的文字。 / 在面板中修改文字、字体、大小或深度。 / 按 Enter 应用，Shift+Enter 换行。
# dims | #dims, #lock, label:has(#lock), #unscale | scale | Dimensões
k dimensao tamanho medida mm altura largura comprimento porcentagem aumentar diminuir proporcional size dimension height width length percent resize tamano medida alto ancho largo 尺寸 大小 高度 宽度 长度 比例
pt Muda o tamanho em mm ou em % = Selecione a peça. / Em {Tamanho}, digite a medida em mm; em {Escala}, a porcentagem. / X é a largura, Y é o comprimento e Z é a altura. / Desmarque {Aumentar proporcionalmente} para mudar só uma medida.
en Changes the size in mm or % = Select the part. / Under {Tamanho}, type the measure in mm; under {Escala}, the percentage. / X is width, Y is length and Z is height. / Uncheck {Aumentar proporcionalmente} to change just one measure.
es Cambia el tamaño en mm o en % = Selecciona la pieza. / En {Tamanho}, escribe la medida en mm; en {Escala}, el porcentaje. / X es el ancho, Y es el largo y Z es la altura. / Desmarca {Aumentar proporcionalmente} para cambiar solo una medida.
zh 按 mm 或 % 修改大小 = 选择部件。 / 在 {Tamanho} 中输入 mm，在 {Escala} 中输入百分比。 / X 为宽度，Y 为长度，Z 为高度。 / 取消勾选 {Aumentar proporcionalmente} 可只改一个尺寸。
# pos | #pos | move | Posição (mm)
k posicao lugar exato coordenada position exact place coordinate posicion lugar exacto 位置 坐标
pt Posição exata na mesa, em mm = Selecione a peça e digite o valor. / X e Y iguais a 0 é o centro da mesa. / Z é a altura da parte de baixo da peça: 0 é encostada na mesa.
en Exact position on the bed, in mm = Select the part and type the value. / X and Y at 0 is the center of the bed. / Z is the height of the part's bottom: 0 is resting on the bed.
es Posición exacta en la cama, en mm = Selecciona la pieza y escribe el valor. / X e Y en 0 es el centro de la cama. / Z es la altura de la base de la pieza: 0 es apoyada en la cama.
zh 在打印板上的精确位置 (mm) = 选择部件并输入数值。 / X 和 Y 为 0 表示打印板中心。 / Z 是部件底部高度：0 表示贴在打印板上。
# rot | .row:has(#deg) | rotate | Girar
k girar graus lado side deitar pe virar 90 rotate degrees lay flat stand girar grados acostar 旋转 度 放平
pt Gira a peça pelos graus digitados = Selecione a peça e digite os graus, como 90. / Clique em X, Y ou Z. X e Y deitam ou levantam a peça; Z gira sobre a mesa. / Depois use {Pôr na mesa} para encostá-la.
en Rotates the part by the degrees typed = Select the part and type the degrees, such as 90. / Click X, Y or Z. X and Y lay it down or stand it up; Z turns it on the bed. / Then use {Pôr na mesa} to rest it.
es Gira la pieza los grados escritos = Selecciona la pieza y escribe los grados, como 90. / Haz clic en X, Y o Z. X e Y la acuestan o levantan; Z la gira sobre la cama. / Luego usa {Pôr na mesa} para apoyarla.
zh 按输入的角度旋转部件 = 选择部件并输入角度，例如 90。 / 点击 X、Y 或 Z。X 和 Y 让部件躺下或立起，Z 在打印板上转动。 / 然后用 {Pôr na mesa} 贴到打印板。
# dup | [data-act=dup] | | Duplicar
k duplicar copiar copia repetir ctrl d duplicate copy repeat clone duplicar copiar 复制 副本
pt Cria uma cópia da peça = Selecione a peça e clique em {Duplicar}, ou use Ctrl+D. / A cópia aparece um pouco ao lado, já selecionada. Arraste para o lugar.
en Makes a copy of the part = Select the part and click {Duplicar}, or press Ctrl+D. / The copy appears slightly to the side, already selected. Drag it into place.
es Crea una copia de la pieza = Selecciona la pieza y haz clic en {Duplicar}, o usa Ctrl+D. / La copia aparece un poco al lado, ya seleccionada. Arrástrala a su lugar.
zh 创建部件的副本 = 选择部件并点击 {Duplicar}，或按 Ctrl+D。 / 副本出现在旁边并已选中，拖到合适位置即可。
# del | [data-act=del] | | Excluir
k excluir apagar deletar remover delete remove erase borrar eliminar quitar 删除 移除
pt Apaga a peça selecionada = Selecione a peça ou uma parte solta. / Clique em {Excluir} ou aperte Delete. / Apagou sem querer? Use Ctrl+Z.
en Deletes the selected part = Select the part or a loose section. / Click {Excluir} or press Delete. / Deleted by mistake? Use Ctrl+Z.
es Borra la pieza seleccionada = Selecciona la pieza o una parte suelta. / Haz clic en {Excluir} o pulsa Delete. / ¿La borraste sin querer? Usa Ctrl+Z.
zh 删除所选部件 = 选择部件或其中的独立部分。 / 点击 {Excluir} 或按 Delete 键。 / 误删了？按 Ctrl+Z。
# mirror | [data-act=mirror] | mirror | Espelhar
k espelhar espelho inverter lado mirror flip reverse espejo reflejar invertir 镜像 翻转
pt Inverte a peça da esquerda para a direita = Selecione a peça. / Clique em {Espelhar}. Textos ficam ao contrário, como num espelho.
en Flips the part from left to right = Select the part. / Click {Espelhar}. Text becomes reversed, as in a mirror.
es Invierte la pieza de izquierda a derecha = Selecciona la pieza. / Haz clic en {Espelhar}. Los textos quedan al revés, como en un espejo.
zh 将部件左右翻转 = 选择部件。 / 点击 {Espelhar}。文字会像镜子里一样反过来。
# base | [data-act=base] | color | Cor da peça
k cor peca inteira whole part color color pieza entera 整个 部件 颜色
pt Pinta a peça inteira com a cor atual = Escolha a cor na paleta. / Selecione a peça e clique em {Cor da peça}.
en Paints the whole part with the current color = Pick the color in the palette. / Select the part and click {Cor da peça}.
es Pinta toda la pieza con el color actual = Elige el color en la paleta. / Selecciona la pieza y haz clic en {Cor da peça}.
zh 用当前颜色涂满整个部件 = 在调色板中选择颜色。 / 选择部件并点击 {Cor da peça}。
# combine | [data-act=combine] | combine | Combinar
k combinar base texto text unir juntar duas two dos colar fundir uma so combine join merge glue union combinar unir juntar pegar 合并 连接 组合
pt Une as peças selecionadas numa só = Encoste ou sobreponha as peças. / Selecione todas, com Shift+clique. / Clique em {Combinar}. / Se houver itens negativos na seleção, eles são descontados.
en Joins the selected parts into one = Make the parts touch or overlap. / Select them all with Shift+click. / Click {Combinar}. / Negative items in the selection are subtracted.
es Une las piezas seleccionadas en una sola = Haz que las piezas se toquen o superpongan. / Selecciónalas todas con Shift+clic. / Haz clic en {Combinar}. / Los elementos negativos de la selección se restan.
zh 把所选部件合为一个 = 让部件接触或重叠。 / 用 Shift+点击全部选中。 / 点击 {Combinar}。 / 选区中的负体积会被减去。
# info | #info | | 
k peso pesa pesar weigh pesa gramas filamento pla triangulos weight grams filament peso gramos filamento 重量 克 耗材
pt Peso estimado, cores usadas e triângulos = O peso é da peça maciça em PLA. Com preenchimento normal, a impressão fica mais leve. / Se houver itens negativos, marque {Ver resultado final} para descontar os cortes. / Avisos sobre a peça também aparecem aqui.
en Estimated weight, colors used and triangles = The weight is for a solid PLA part. With normal infill, the print is lighter. / If there are negative items, check {Ver resultado final} to subtract the cuts. / Warnings about the part also appear here.
es Peso estimado, colores usados y triángulos = El peso es de la pieza maciza en PLA. Con relleno normal, la impresión pesa menos. / Si hay elementos negativos, marca {Ver resultado final} para restar los cortes. / Aquí también aparecen avisos sobre la pieza.
zh 估计重量、使用颜色数和三角形数 = 重量按实心 PLA 计算，正常填充时更轻。 / 如果有负体积，请勾选 {Ver resultado final} 以扣除切割部分。 / 部件的警告也显示在这里。
# iso | [data-view=iso] | nav | 3D
k 3d perspectiva vista view perspective 视图 立体
pt Mostra a peça em perspectiva = Clique para voltar à vista em ângulo, boa para ver tudo.
en Shows the part in perspective = Click to go back to the angled view, good for seeing everything.
es Muestra la pieza en perspectiva = Haz clic para volver a la vista en ángulo, buena para ver todo.
zh 以透视角度显示部件 = 点击返回斜视图，便于查看全貌。
# top | [data-view=top] | nav | Topo
k topo cima ver olhar vista top above view arriba 顶部 俯视
pt Olha a peça de cima = Boa para alinhar peças na mesa e para desenhar.
en Looks at the part from above = Good for lining up parts on the bed and for drawing.
es Mira la pieza desde arriba = Buena para alinear piezas en la cama y para dibujar.
zh 从上方查看部件 = 适合在打印板上对齐部件和绘制。
# front | [data-view=front] | nav | Frente
k frente vista front view frente 正面
pt Olha a peça de frente = Boa para conferir a altura e se algo está flutuando.
en Looks at the part from the front = Good for checking height and whether something is floating.
es Mira la pieza de frente = Buena para revisar la altura y si algo está flotando.
zh 从正面查看部件 = 适合检查高度以及是否悬空。
# side | [data-view=right] | nav | Lado
k lado vista side view lado 侧面
pt Olha a peça de lado = Boa para conferir a profundidade e encaixes.
en Looks at the part from the side = Good for checking depth and how parts fit.
es Mira la pieza de lado = Buena para revisar la profundidad y los encajes.
zh 从侧面查看部件 = 适合检查深度和配合。
# fit | [data-view=fit] | nav | Enquadrar
k enquadrar perdi cade sumiu achar ver tudo fit lost find see all encuadrar perdi encontrar 适应 找不到 全部
pt Mostra tudo na tela = Perdeu a peça de vista? Clique em {Enquadrar} ou aperte H.
en Shows everything on screen = Lost sight of the part? Click {Enquadrar} or press H.
es Muestra todo en la pantalla = ¿Perdiste de vista la pieza? Haz clic en {Enquadrar} o pulsa H.
zh 在屏幕上显示全部 = 找不到部件了？点击 {Enquadrar} 或按 H 键。
# bedsize | footer label | | Mesa
k mesa tamanho impressora a1 mini p1s x1 bed plate size printer cama tamano impresora 打印板 尺寸 打印机
pt Tamanho da mesa da sua impressora, em mm = Digite a largura e o comprimento da mesa. / Exemplos: 256 × 256 para A1, P1S e X1C; 180 × 180 para A1 mini.
en Size of your printer's bed, in mm = Type the width and length of the bed. / Examples: 256 × 256 for A1, P1S and X1C; 180 × 180 for A1 mini.
es Tamaño de la cama de tu impresora, en mm = Escribe el ancho y el largo de la cama. / Ejemplos: 256 × 256 para A1, P1S y X1C; 180 × 180 para A1 mini.
zh 打印机打印板的尺寸 (mm) = 输入打印板的宽度和长度。 / 例如：A1、P1S、X1C 为 256 × 256，A1 mini 为 180 × 180。
# hint | #hint, #righthint | | 
k dica rodape hint tip pista 提示
pt Dica rápida da ferramenta em uso = Este texto muda conforme a ferramenta escolhida e diz o que fazer em seguida.
en Quick tip for the tool in use = This text changes with the chosen tool and tells you what to do next.
es Consejo rápido de la herramienta en uso = Este texto cambia según la herramienta y dice qué hacer después.
zh 当前工具的快速提示 = 此文字随所选工具变化，告诉您下一步做什么。
# nav | | nav | 
k girar vista camera zoom aproximar afastar mouse navegar view rotate camera pan navigate raton acercar alejar vista 视图 旋转 缩放 平移 鼠标
pt Como girar e aproximar a vista = Arraste um lugar vazio com o botão esquerdo para girar. / Use a roda do mouse para aproximar ou afastar. / Aperte a roda e arraste para deslizar a vista. / Perdeu a peça? Clique em {Enquadrar}, embaixo.
en How to rotate and zoom the view = Drag an empty spot with the left button to rotate. / Use the mouse wheel to zoom in or out. / Press the wheel and drag to slide the view. / Lost the part? Click {Enquadrar} at the bottom.
es Cómo girar y acercar la vista = Arrastra un lugar vacío con el botón izquierdo para girar. / Usa la rueda del ratón para acercar o alejar. / Aprieta la rueda y arrastra para deslizar la vista. / ¿Perdiste la pieza? Haz clic en {Enquadrar}, abajo.
zh 如何旋转和缩放视图 = 用左键拖动空白处旋转视图。 / 用鼠标滚轮放大或缩小。 / 按下滚轮并拖动可平移。 / 找不到部件？点击下方的 {Enquadrar}。
# hole | | negative | 
k furo furar buraco caixa box caja redondo parafuso passante hole drill screw round agujero tornillo redondo 孔 打孔 螺丝 圆孔
pt Como fazer um furo na peça = Clique em {Cilindro}, em Formas, e ajuste o diâmetro em {Dimensões}. / Arraste o cilindro para dentro da peça, no lugar do furo. / Para atravessar, deixe-o mais alto que a peça. / Com ele selecionado, marque {Negativo}. / Marque {Ver resultado final} para conferir.
en How to make a hole in the part = Click {Cilindro}, in Shapes, and set the diameter in {Dimensões}. / Drag the cylinder into the part, where the hole goes. / To go all the way through, make it taller than the part. / With it selected, check {Negativo}. / Check {Ver resultado final} to review.
es Cómo hacer un agujero en la pieza = Haz clic en {Cilindro}, en Formas, y ajusta el diámetro en {Dimensões}. / Arrastra el cilindro dentro de la pieza, donde va el agujero. / Para atravesarla, hazlo más alto que la pieza. / Con él seleccionado, marca {Negativo}. / Marca {Ver resultado final} para revisar.
zh 如何在部件上打孔 = 点击形状中的 {Cilindro}，在 {Dimensões} 中设置直径。 / 把圆柱拖到部件内需要打孔的位置。 / 要打通孔，让圆柱比部件更高。 / 选中圆柱，勾选 {Negativo}。 / 勾选 {Ver resultado final} 查看效果。
# keychain | | words | 
k chaveiro nome placa keychain keyring tag name llavero placa nombre 钥匙扣 名牌
pt Como fazer um chaveiro com nome = Crie a base: uma forma de {Mais formas} ou um {Cubo} achatado em {Dimensões}. / Clique em {Palavras}, digite o nome e clique em cima da base. / Clique em {Argola} e arraste até encostar na borda. / Selecione tudo com Ctrl+A e clique em {Combinar}. / Salve em 3MF.
en How to make a keychain with a name = Create the base: a shape from {Mais formas} or a {Cubo} flattened in {Dimensões}. / Click {Palavras}, type the name and click the top of the base. / Click {Argola} and drag it until it touches the edge. / Select everything with Ctrl+A and click {Combinar}. / Save as 3MF.
es Cómo hacer un llavero con nombre = Crea la base: una forma de {Mais formas} o un {Cubo} aplanado en {Dimensões}. / Haz clic en {Palavras}, escribe el nombre y haz clic encima de la base. / Haz clic en {Argola} y arrástrala hasta tocar el borde. / Selecciona todo con Ctrl+A y haz clic en {Combinar}. / Guarda en 3MF.
zh 如何制作带名字的钥匙扣 = 创建底座：用 {Mais formas} 中的形状，或在 {Dimensões} 中压扁的 {Cubo}。 / 点击 {Palavras}，输入名字，再点击底座上表面。 / 点击 {Argola}，拖到接触边缘。 / 用 Ctrl+A 全选并点击 {Combinar}。 / 保存为 3MF。
# recover | | | 
k recuperar continuar ultimo fechei fechar perdi trabalho automatico copia recover restore continue last closed close lost work autosave recuperar continuar ultimo cerre cerrar perdi trabajo 恢复 继续 上次 关闭 自动
pt Como continuar o último projeto = Ao abrir o app, escolha {Continuar o último projeto}. / O app guarda uma cópia do último projeto pouco depois de cada mudança, só neste computador. / O histórico de etapas recomeça. / A cópia some se você limpar os dados do navegador, então use {Salvar projeto…} para o que quiser manter.
en How to continue the last project = When the app opens, choose {Continuar o último projeto}. / The app stores a copy of the last project shortly after each change, only on this computer. / The list of history steps starts over. / The copy is lost if you clear the browser data, so use {Salvar projeto…} for anything you want to keep.
es Cómo continuar el último proyecto = Al abrir la app, elige {Continuar o último projeto}. / La app guarda una copia del último proyecto poco después de cada cambio, solo en esta computadora. / El historial de pasos empieza de nuevo. / La copia se pierde si borras los datos del navegador, así que usa {Salvar projeto…} para lo que quieras conservar.
zh 如何继续上次的项目 = 打开应用时，选择 {Continuar o último projeto}。 / 每次更改后不久，应用会自动保留上次项目的副本，仅存在此电脑上。 / 历史步骤会重新开始。 / 清除浏览器数据会丢失副本，想保留的内容请使用 {Salvar projeto…}。
# broken | | | 
k malha aberta defeito erro reparar conserta falha nao corta mesh open broken error repair fix malla abierta defecto reparar 网格 破损 修复 错误
pt O que fazer com "malha aberta" = O arquivo tem falhas na superfície, e por isso alguns cortes não funcionam. / Abra-o no Bambu Studio, clique com o botão direito na peça e escolha reparar. / Salve e abra de novo no BrushForge.
en What to do about an "open mesh" = The file has gaps in its surface, so some cuts do not work. / Open it in Bambu Studio, right-click the part and choose repair. / Save it and open it again in BrushForge.
es Qué hacer con una "malla abierta" = El archivo tiene fallos en la superficie y por eso algunos cortes no funcionan. / Ábrelo en Bambu Studio, haz clic derecho en la pieza y elige reparar. / Guárdalo y ábrelo otra vez en BrushForge.
zh 遇到"网格不封闭"怎么办 = 文件表面有缺陷，因此部分切割无法进行。 / 在 Bambu Studio 中打开，右键点击部件并选择修复。 / 保存后重新在 BrushForge 中打开。
# privacy | | | 
k privacidade internet offline enviar nuvem seguro privacy internet offline upload cloud safe privacidad subir nube seguro 隐私 离线 上传 网络
pt Meus arquivos vão para a internet? = Não. Tudo é feito no seu computador, também na versão online. / As perguntas desta ajuda também não são enviadas. / O app instalado só usa a internet quando você clica em {Atualizações}.
en Do my files go to the internet? = No. Everything is done on your computer, also in the online version. / Questions typed in this help are not sent either. / The installed app only goes online when you click {Atualizações}.
es ¿Mis archivos van a internet? = No. Todo se hace en tu computadora, también en la versión online. / Las preguntas de esta ayuda tampoco se envían. / La app instalada solo usa internet cuando haces clic en {Atualizações}.
zh 我的文件会上传到网络吗？ = 不会。所有操作都在您的电脑上完成，在线版也一样。 / 在此帮助中输入的问题也不会发送。 / 安装版只有在您点击 {Atualizações} 时才联网。
`;
