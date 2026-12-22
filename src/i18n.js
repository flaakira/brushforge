// Idiomas. O app é escrito em português; aqui os textos da tela são traduzidos na hora de aparecer.
// Tabela: português ¦ espanhol ¦ inglês ¦ chinês. Lacunas: {n} número, {a} eixo, {w} nome ou "N peças", {x} texto como está, {t} e {r} trechos também traduzidos ({r} pode ser vazio).
// Os modelos com lacunas são testados na ordem: os mais específicos vêm antes.
export const LANGS = { en: ['English', 'en'], pt: ['Português (BR)', 'pt-BR'], es: ['Español', 'es'], zh: ['中文（简体）', 'zh-CN'] };
const TABLE = `
Novo ¦ Nuevo ¦ New ¦ 新建
Abrir ¦ Abrir ¦ Open ¦ 打开
Salvar ¦ Guardar ¦ Save ¦ 保存
Salvar (Ctrl+S) ¦ Guardar (Ctrl+S) ¦ Save (Ctrl+S) ¦ 保存 (Ctrl+S)
Salvar por cima de “{x}” ¦ Guardar sobre “{x}” ¦ Overwrite “{x}” ¦ 覆盖保存“{x}”
Substitui o arquivo aberto (Ctrl+S) ¦ Reemplaza el archivo abierto (Ctrl+S) ¦ Replaces the open file (Ctrl+S) ¦ 替换已打开的文件 (Ctrl+S)
Salvar como 3MF… ¦ Guardar como 3MF… ¦ Save as 3MF… ¦ 另存为 3MF…
Com cores e peças separadas ¦ Con colores y piezas separadas ¦ With colors and separate parts ¦ 保留颜色和独立部件
Salvar como STL… ¦ Guardar como STL… ¦ Save as STL… ¦ 另存为 STL…
Só a forma, sem cores ¦ Solo la forma, sin colores ¦ Shape only, no colors ¦ 仅形状，无颜色
Salvo em “{x}”. ¦ Guardado en “{x}”. ¦ Saved to “{x}”. ¦ 已保存到“{x}”。
Salvar por cima de “{x}”? A versão antiga será substituída. ¦ ¿Guardar sobre “{x}”? La versión anterior será reemplazada. ¦ Overwrite “{x}”? The old version will be replaced. ¦ 覆盖“{x}”？旧版本将被替换。
O STL guarda só a forma, sem cores. ¦ El STL guarda solo la forma, sin colores. ¦ STL keeps only the shape, no colors. ¦ STL 仅保存形状，不含颜色。
Configurações de impressão feitas no Bambu Studio não são mantidas. ¦ Los ajustes de impresión hechos en Bambu Studio no se conservan. ¦ Print settings made in Bambu Studio are not kept. ¦ 在 Bambu Studio 中所做的打印设置不会保留。
Atenção: peças ocultas ficaram de fora. ¦ Atención: las piezas ocultas quedaron fuera. ¦ Note: hidden parts were left out. ¦ 注意：隐藏的部件未包含在内。
Não consegui salvar. Veja se o arquivo está aberto em outro programa e tente de novo. ¦ No pude guardar. Comprueba si el archivo está abierto en otro programa e inténtalo de nuevo. ¦ Could not save. Check whether the file is open in another program and try again. ¦ 无法保存。请检查文件是否在其他程序中打开，然后重试。
Sem permissão para alterar esse arquivo. Use “Salvar como”. ¦ Sin permiso para modificar ese archivo. Usa “Guardar como”. ¦ No permission to change that file. Use “Save as”. ¦ 没有修改该文件的权限。请使用“另存为”。
Histórico ¦ Historial ¦ History ¦ 历史记录
Histórico ({n}) ¦ Historial ({n}) ¦ History ({n}) ¦ 历史记录 ({n})
Mostra ou esconde as etapas. Ctrl+Z desfaz, Ctrl+Y refaz. ¦ Muestra u oculta los pasos. Ctrl+Z deshace, Ctrl+Y rehace. ¦ Shows or hides the steps. Ctrl+Z undoes, Ctrl+Y redoes. ¦ 显示或隐藏步骤。Ctrl+Z 撤销，Ctrl+Y 重做。
Topo ¦ Arriba ¦ Top ¦ 顶部
Frente ¦ Frente ¦ Front ¦ 正面
Lado ¦ Lado ¦ Side ¦ 侧面
Enquadrar ¦ Encuadrar ¦ Fit ¦ 适应窗口
Tecla H ¦ Tecla H ¦ H key ¦ H 键
Claro ¦ Claro ¦ Light ¦ 浅色
Escuro ¦ Oscuro ¦ Dark ¦ 深色
Mudar para o modo claro ¦ Cambiar al modo claro ¦ Switch to light mode ¦ 切换到浅色模式
Mudar para o modo escuro ¦ Cambiar al modo oscuro ¦ Switch to dark mode ¦ 切换到深色模式
Idioma ¦ Idioma ¦ Language ¦ 语言
Ferramentas ¦ Herramientas ¦ Tools ¦ 工具
Opções ¦ Opciones ¦ Options ¦ 选项
Opções: {t} ¦ Opciones: {t} ¦ Options: {t} ¦ 选项：{t}
Formas ¦ Formas ¦ Shapes ¦ 形状
Cor atual ¦ Color actual ¦ Current color ¦ 当前颜色
Cores (duplo clique muda a cor) ¦ Colores (doble clic para cambiar) ¦ Colors (double-click to change) ¦ 颜色（双击可更改）
Remover cores ¦ Quitar colores ¦ Remove colors ¦ 移除颜色
Terminar de remover cores ¦ Terminar de quitar colores ¦ Finish removing colors ¦ 完成移除颜色
Clique nas cores para remover ¦ Clic en los colores para quitarlos ¦ Click colors to remove them ¦ 点击要移除的颜色
Remover a cor {x} ¦ Quitar el color {x} ¦ Remove color {x} ¦ 移除颜色 {x}
Trazer de volta as cores removidas ¦ Recuperar los colores quitados ¦ Bring back removed colors ¦ 恢复已移除的颜色
A paleta precisa ter pelo menos uma cor. ¦ La paleta debe tener al menos un color. ¦ The palette needs at least one color. ¦ 调色板至少需要一种颜色。
Cor removida da paleta. ¦ Color quitado de la paleta. ¦ Color removed from the palette. ¦ 颜色已从调色板移除。
Cor removida da paleta. As peças que já usam essa cor continuam com ela. ¦ Color quitado de la paleta. Las piezas que ya lo usan lo conservan. ¦ Color removed from the palette. Parts already using it keep it. ¦ 颜色已从调色板移除。已使用该颜色的部件保持不变。
Nova cor ¦ Color nuevo ¦ New color ¦ 新颜色
O limite é de 32 cores. ¦ El límite es de 32 colores. ¦ The limit is 32 colors. ¦ 最多 32 种颜色。
Arraste um STL, 3MF ou OBJ para cá ¦ Arrastra aquí un STL, 3MF u OBJ ¦ Drag an STL, 3MF or OBJ here ¦ 将 STL、3MF 或 OBJ 文件拖到这里
ou clique numa forma para começar do zero ¦ o haz clic en una forma para empezar de cero ¦ or click a shape to start from scratch ¦ 或点击一个形状从头开始
Etapas aplicadas ¦ Pasos aplicados ¦ Applied steps ¦ 已应用的步骤
Mesa ¦ Cama ¦ Bed ¦ 打印板
Selecionar ¦ Seleccionar ¦ Select ¦ 选择
Balde ¦ Cubeta ¦ Fill ¦ 填充
Cortar ¦ Cortar ¦ Cut ¦ 切割
Desenhar ¦ Dibujar ¦ Draw ¦ 绘制
Régua ¦ Regla ¦ Ruler ¦ 标尺
Selecionar (V) ¦ Seleccionar (V) ¦ Select (V) ¦ 选择 (V)
Balde (G) ¦ Cubeta (G) ¦ Fill (G) ¦ 填充 (G)
Cortar (C) ¦ Cortar (C) ¦ Cut (C) ¦ 切割 (C)
Desenhar (D) ¦ Dibujar (D) ¦ Draw (D) ¦ 绘制 (D)
Régua (M) ¦ Regla (M) ¦ Ruler (M) ¦ 标尺 (M)
Clique numa peça e arraste. Shift+clique seleciona várias. Duplo clique seleciona só uma parte. ¦ Haz clic en una pieza y arrastra. Shift+clic selecciona varias. Doble clic selecciona solo una parte. ¦ Click a part and drag. Shift+click selects several. Double-click selects a single section. ¦ 点击部件并拖动。Shift+点击可多选。双击只选择其中一块。
{n} partes ¦ {n} partes ¦ {n} sections ¦ {n} 块
Parte {n} ¦ Parte {n} ¦ Section {n} ¦ 第 {n} 块
Clique seleciona a parte. Shift+clique seleciona várias. ¦ Clic selecciona la parte. Shift+clic selecciona varias. ¦ Click selects the section. Shift+click selects several. ¦ 点击选择该块。Shift+点击可多选。
Excluir a parte {n} ¦ Eliminar la parte {n} ¦ Delete section {n} ¦ 删除第 {n} 块
Mostrando {n1} de {n2} partes. Dê duplo clique no desenho para escolher as outras. ¦ Mostrando {n1} de {n2} partes. Haz doble clic en el dibujo para elegir las demás. ¦ Showing {n1} of {n2} sections. Double-click the model to pick the others. ¦ 显示 {n1} / {n2} 块。双击模型可选择其他块。
Mostrar só o selecionado ¦ Mostrar solo lo seleccionado ¦ Show only the selection ¦ 仅显示所选内容
Separar tudo em peças ¦ Separar todo en piezas ¦ Split all into parts ¦ 全部拆分为部件
Cada parte vira uma peça independente ¦ Cada parte se convierte en una pieza independiente ¦ Each section becomes its own part ¦ 每一块都变成独立部件
parte ¦ parte ¦ section ¦ 块
partes ¦ partes ¦ sections ¦ 块
Clique numa face para preenchê-la com a cor atual. ¦ Haz clic en una cara para rellenarla con el color actual. ¦ Click a face to fill it with the current color. ¦ 点击一个面，用当前颜色填充。
Escolha o diâmetro e passe por cima do que quer cortar. Shift faz linha reta; [ e ] mudam o diâmetro. ¦ Elige el diámetro y pasa por encima de lo que quieras cortar. Shift hace línea recta; [ y ] cambian el diámetro. ¦ Choose the diameter and drag over what you want to cut. Shift draws a straight line; [ and ] change the diameter. ¦ 选择直径，然后在要切除的部分上拖动。按住 Shift 画直线；[ 和 ] 调整直径。
Comece em cima da peça e arraste para fora. A linha sai com a mesma altura da peça nesse ponto. Shift faz linha reta. ¦ Empieza sobre la pieza y arrastra hacia afuera. La línea tendrá la misma altura que la pieza en ese punto. Shift hace línea recta. ¦ Start on the part and drag outward. The line gets the part's height at that point. Shift draws a straight line. ¦ 从部件上开始向外拖动。线条高度与该点的部件高度相同。按住 Shift 画直线。
Clique em dois pontos para medir a distância. ¦ Haz clic en dos puntos para medir la distancia. ¦ Click two points to measure the distance. ¦ 点击两个点以测量距离。
Clique direito: Selecionar ¦ Clic derecho: Seleccionar ¦ Right-click: Select ¦ 右键：选择
Clique direito: voltar para {t} ¦ Clic derecho: volver a {t} ¦ Right-click: back to {t} ¦ 右键：返回{t}
Mover ¦ Mover ¦ Move ¦ 移动
Girar ¦ Girar ¦ Rotate ¦ 旋转
Escalar ¦ Escalar ¦ Scale ¦ 缩放
Encaixe (1 mm / 15°) ¦ Ajuste (1 mm / 15°) ¦ Snap (1 mm / 15°) ¦ 吸附 (1 mm / 15°)
Para em quinas de ¦ Se detiene en ángulos de ¦ Stop at corners of ¦ 遇到此角度停止
180° preenche a peça inteira ¦ 180° rellena toda la pieza ¦ 180° fills the whole part ¦ 180° 填充整个部件
Tesoura ¦ Tijera ¦ Scissors ¦ 剪刀
Dividir ¦ Dividir ¦ Split ¦ 分割
Área ¦ Área ¦ Area ¦ 区域
Plano ¦ Plano ¦ Plane ¦ 平面
Diâmetro ¦ Diámetro ¦ Diameter ¦ 直径
Largura ¦ Ancho ¦ Width ¦ 宽度
Altura ¦ Alto ¦ Height ¦ 高度
Profundidade ¦ Profundidad ¦ Depth ¦ 深度
Cortar também o que está atrás ¦ Cortar también lo que está detrás ¦ Also cut what is behind ¦ 同时切割后面的部分
À mão livre ¦ A mano alzada ¦ Freehand ¦ 手绘
Linha reta ¦ Línea recta ¦ Straight line ¦ 直线
Usar a cor escolhida ao lado ¦ Usar el color elegido al lado ¦ Use the color picked at right ¦ 使用右侧所选颜色
Contorno livre ¦ Contorno libre ¦ Free outline ¦ 自由轮廓
Retângulo ¦ Rectángulo ¦ Rectangle ¦ 矩形
Posição ¦ Posición ¦ Position ¦ 位置
Clique no primeiro ponto ¦ Haz clic en el primer punto ¦ Click the first point ¦ 点击第一个点
Agora clique no segundo ponto ¦ Ahora haz clic en el segundo punto ¦ Now click the second point ¦ 现在点击第二个点
Texto ¦ Texto ¦ Text ¦ 文字
Fonte ¦ Fuente ¦ Font ¦ 字体
Abrir outra fonte… ¦ Abrir otra fuente… ¦ Open another font… ¦ 打开其他字体…
Fredoka (arredondada) ¦ Fredoka (redondeada) ¦ Fredoka (rounded) ¦ Fredoka（圆体）
Pacifico (manuscrita) ¦ Pacifico (manuscrita) ¦ Pacifico (handwritten) ¦ Pacifico（手写体）
Bebas Neue (cartaz) ¦ Bebas Neue (cartel) ¦ Bebas Neue (poster) ¦ Bebas Neue（海报体）
Nunito (limpa) ¦ Nunito (limpia) ¦ Nunito (clean) ¦ Nunito（简洁）
Não consegui ler essa fonte. Use um arquivo TTF, OTF ou WOFF. ¦ No pude leer esa fuente. Usa un archivo TTF, OTF o WOFF. ¦ Could not read that font. Use a TTF, OTF or WOFF file. ¦ 无法读取该字体。请使用 TTF、OTF 或 WOFF 文件。
Digite algum texto. ¦ Escribe algún texto. ¦ Type some text. ¦ 请输入文字。
Cubo ¦ Cubo ¦ Cube ¦ 立方体
Cilindro ¦ Cilindro ¦ Cylinder ¦ 圆柱体
Esfera ¦ Esfera ¦ Sphere ¦ 球体
Cone ¦ Cono ¦ Cone ¦ 圆锥体
Anel ¦ Anillo ¦ Ring ¦ 圆环
Argola ¦ Argolla ¦ Loop ¦ 挂环
Argola para pendurar enfeites ¦ Argolla para colgar adornos ¦ Loop for hanging ornaments ¦ 用于悬挂装饰品的挂环
Mais formas ¦ Más formas ¦ More shapes ¦ 更多形状
Todas as formas, como no Word ¦ Todas las formas, como en Word ¦ All shapes, like in Word ¦ 所有形状，如 Word 中一样
Forma inteira ¦ Forma completa ¦ Full shape ¦ 完整形状
Só o contorno ¦ Solo el contorno ¦ Outline only ¦ 仅轮廓
Traço ¦ Trazo ¦ Line ¦ 线宽
Esta forma tem {n} partes que não se encostam. ¦ Esta forma tiene {n} partes que no se tocan. ¦ This shape has {n} parts that do not touch each other. ¦ 此形状有 {n} 个互不相连的部分。
Linhas ¦ Líneas ¦ Lines ¦ 线条
Retângulos ¦ Rectángulos ¦ Rectangles ¦ 矩形
Formas básicas ¦ Formas básicas ¦ Basic shapes ¦ 基本形状
Setas largas ¦ Flechas de bloque ¦ Block arrows ¦ 箭头总汇
Formas de equação ¦ Formas de ecuación ¦ Equation shapes ¦ 公式形状
Fluxograma ¦ Diagrama de flujo ¦ Flowchart ¦ 流程图
Estrelas e faixas ¦ Cintas y estrellas ¦ Stars and banners ¦ 星与旗帜
Balões ¦ Llamadas ¦ Callouts ¦ 标注
Linha ¦ Línea ¦ Line ¦ 直线
Linha com seta ¦ Línea con flecha ¦ Line with arrow ¦ 箭头线
Linha com seta dupla ¦ Línea con doble flecha ¦ Line with double arrow ¦ 双箭头线
Conector angulado ¦ Conector angular ¦ Elbow connector ¦ 肘形连接符
Conector angulado com seta ¦ Conector angular con flecha ¦ Elbow connector with arrow ¦ 肘形箭头连接符
Conector curvo ¦ Conector curvo ¦ Curved connector ¦ 曲线连接符
Conector curvo com seta ¦ Conector curvo con flecha ¦ Curved connector with arrow ¦ 曲线箭头连接符
Quadrado ¦ Cuadrado ¦ Square ¦ 正方形
Retângulo arredondado ¦ Rectángulo redondeado ¦ Rounded rectangle ¦ 圆角矩形
Retângulo com um canto recortado ¦ Rectángulo con una esquina recortada ¦ Rectangle with one snipped corner ¦ 剪去单角的矩形
Retângulo com cantos do mesmo lado recortados ¦ Rectángulo con esquinas del mismo lado recortadas ¦ Rectangle with same-side snipped corners ¦ 剪去同侧角的矩形
Retângulo com cantos diagonais recortados ¦ Rectángulo con esquinas diagonales recortadas ¦ Rectangle with diagonal snipped corners ¦ 剪去对角的矩形
Retângulo com um canto recortado e outro arredondado ¦ Rectángulo con una esquina recortada y otra redondeada ¦ Rectangle with one snipped and one rounded corner ¦ 一角剪去一角圆化的矩形
Retângulo com um canto arredondado ¦ Rectángulo con una esquina redondeada ¦ Rectangle with one rounded corner ¦ 单圆角矩形
Retângulo com cantos do mesmo lado arredondados ¦ Rectángulo con esquinas del mismo lado redondeadas ¦ Rectangle with same-side rounded corners ¦ 同侧圆角矩形
Retângulo com cantos diagonais arredondados ¦ Rectángulo con esquinas diagonales redondeadas ¦ Rectangle with diagonal rounded corners ¦ 对角圆角矩形
Círculo ¦ Círculo ¦ Circle ¦ 圆形
Elipse ¦ Elipse ¦ Ellipse ¦ 椭圆
Triângulo ¦ Triángulo ¦ Triangle ¦ 三角形
Triângulo retângulo ¦ Triángulo rectángulo ¦ Right triangle ¦ 直角三角形
Paralelogramo ¦ Paralelogramo ¦ Parallelogram ¦ 平行四边形
Trapézio ¦ Trapecio ¦ Trapezoid ¦ 梯形
Losango ¦ Rombo ¦ Diamond ¦ 菱形
Pentágono ¦ Pentágono ¦ Pentagon ¦ 五边形
Hexágono ¦ Hexágono ¦ Hexagon ¦ 六边形
Heptágono ¦ Heptágono ¦ Heptagon ¦ 七边形
Octógono ¦ Octágono ¦ Octagon ¦ 八边形
Decágono ¦ Decágono ¦ Decagon ¦ 十边形
Dodecágono ¦ Dodecágono ¦ Dodecagon ¦ 十二边形
Pizza ¦ Sector ¦ Pie ¦ 饼形
Corda ¦ Cuerda ¦ Chord ¦ 弦形
Lágrima ¦ Lágrima ¦ Teardrop ¦ 泪滴形
Quadro ¦ Marco ¦ Frame ¦ 图文框
Meio quadro ¦ Medio marco ¦ Half frame ¦ 半闭框
Forma em L ¦ Forma en L ¦ L-shape ¦ L 形
Listra diagonal ¦ Franja diagonal ¦ Diagonal stripe ¦ 斜纹
Cruz ¦ Cruz ¦ Cross ¦ 十字形
Placa ¦ Placa ¦ Plaque ¦ 缺角矩形
Lata ¦ Lata ¦ Can ¦ 罐形
Caixa em perspectiva ¦ Caja en perspectiva ¦ Box in perspective ¦ 透视方块
Bisel ¦ Bisel ¦ Bevel ¦ 棱台
Rosca ¦ Rosquilla ¦ Donut ¦ 圆环形
Sinal de proibido ¦ Señal de prohibido ¦ "No" symbol ¦ 禁止符
Arco em bloco ¦ Arco de bloque ¦ Block arc ¦ 空心弧
Canto dobrado ¦ Esquina doblada ¦ Folded corner ¦ 折角形
Rosto feliz ¦ Cara sonriente ¦ Smiley face ¦ 笑脸
Coração ¦ Corazón ¦ Heart ¦ 心形
Raio ¦ Rayo ¦ Lightning bolt ¦ 闪电形
Sol ¦ Sol ¦ Sun ¦ 太阳形
Lua ¦ Luna ¦ Moon ¦ 新月形
Nuvem ¦ Nube ¦ Cloud ¦ 云形
Arco ¦ Arco ¦ Arc ¦ 弧形
Colchetes duplos ¦ Corchetes dobles ¦ Double brackets ¦ 双括号
Chaves duplas ¦ Llaves dobles ¦ Double braces ¦ 双大括号
Colchete esquerdo ¦ Corchete izquierdo ¦ Left bracket ¦ 左中括号
Colchete direito ¦ Corchete derecho ¦ Right bracket ¦ 右中括号
Chave esquerda ¦ Llave izquierda ¦ Left brace ¦ 左大括号
Chave direita ¦ Llave derecha ¦ Right brace ¦ 右大括号
Seta para a direita ¦ Flecha derecha ¦ Right arrow ¦ 右箭头
Seta para a esquerda ¦ Flecha izquierda ¦ Left arrow ¦ 左箭头
Seta para cima ¦ Flecha arriba ¦ Up arrow ¦ 上箭头
Seta para baixo ¦ Flecha abajo ¦ Down arrow ¦ 下箭头
Seta para a esquerda e para a direita ¦ Flecha izquierda y derecha ¦ Left-right arrow ¦ 左右箭头
Seta para cima e para baixo ¦ Flecha arriba y abajo ¦ Up-down arrow ¦ 上下箭头
Seta em quatro direções ¦ Flecha en cuatro direcciones ¦ Four-way arrow ¦ 十字箭头
Seta em três direções ¦ Flecha en tres direcciones ¦ Three-way arrow ¦ 丁字箭头
Seta dobrada ¦ Flecha doblada ¦ Bent arrow ¦ 圆角右箭头
Seta em U ¦ Flecha en U ¦ U-turn arrow ¦ 手杖形箭头
Seta para a esquerda e para cima ¦ Flecha izquierda y arriba ¦ Left-up arrow ¦ 直角双向箭头
Seta dobrada para cima ¦ Flecha doblada hacia arriba ¦ Bent-up arrow ¦ 直角上箭头
Seta curva para a direita ¦ Flecha curva hacia la derecha ¦ Curved right arrow ¦ 右弧形箭头
Seta curva para a esquerda ¦ Flecha curva hacia la izquierda ¦ Curved left arrow ¦ 左弧形箭头
Seta curva para cima ¦ Flecha curva hacia arriba ¦ Curved up arrow ¦ 上弧形箭头
Seta curva para baixo ¦ Flecha curva hacia abajo ¦ Curved down arrow ¦ 下弧形箭头
Seta listrada ¦ Flecha a rayas ¦ Striped arrow ¦ 虚尾箭头
Seta entalhada ¦ Flecha con muesca ¦ Notched arrow ¦ 燕尾形箭头
Seta em pentágono ¦ Flecha en pentágono ¦ Pentagon arrow ¦ 五边形箭头
Divisa ¦ Cheurón ¦ Chevron ¦ V 形箭头
Quadro com seta para a direita ¦ Cuadro con flecha derecha ¦ Box with right arrow ¦ 右箭头标注
Quadro com seta para a esquerda ¦ Cuadro con flecha izquierda ¦ Box with left arrow ¦ 左箭头标注
Quadro com seta para cima ¦ Cuadro con flecha arriba ¦ Box with up arrow ¦ 上箭头标注
Quadro com seta para baixo ¦ Cuadro con flecha abajo ¦ Box with down arrow ¦ 下箭头标注
Quadro com setas dos dois lados ¦ Cuadro con flechas a ambos lados ¦ Box with arrows on both sides ¦ 左右箭头标注
Quadro com setas para cima e para baixo ¦ Cuadro con flechas arriba y abajo ¦ Box with up and down arrows ¦ 上下箭头标注
Quadro com quatro setas ¦ Cuadro con cuatro flechas ¦ Box with four arrows ¦ 十字箭头标注
Seta circular ¦ Flecha circular ¦ Circular arrow ¦ 环形箭头
Sinal de mais ¦ Signo más ¦ Plus sign ¦ 加号
Sinal de menos ¦ Signo menos ¦ Minus sign ¦ 减号
Sinal de vezes ¦ Signo de multiplicar ¦ Multiplication sign ¦ 乘号
Sinal de divisão ¦ Signo de dividir ¦ Division sign ¦ 除号
Sinal de igual ¦ Signo igual ¦ Equal sign ¦ 等号
Sinal de diferente ¦ Signo distinto ¦ Not-equal sign ¦ 不等号
Fluxograma: {t} ¦ Diagrama de flujo: {t} ¦ Flowchart: {t} ¦ 流程图：{t}
processo ¦ proceso ¦ process ¦ 过程
processo alternativo ¦ proceso alternativo ¦ alternate process ¦ 可选过程
decisão ¦ decisión ¦ decision ¦ 决策
dados ¦ datos ¦ data ¦ 数据
processo predefinido ¦ proceso predefinido ¦ predefined process ¦ 预定义过程
armazenamento interno ¦ almacenamiento interno ¦ internal storage ¦ 内部贮存
documento ¦ documento ¦ document ¦ 文档
vários documentos ¦ multidocumento ¦ multidocument ¦ 多文档
terminação ¦ terminador ¦ terminator ¦ 终止
preparação ¦ preparación ¦ preparation ¦ 准备
entrada manual ¦ entrada manual ¦ manual input ¦ 手动输入
operação manual ¦ operación manual ¦ manual operation ¦ 手动操作
conector ¦ conector ¦ connector ¦ 接点
conector fora da página ¦ conector fuera de página ¦ off-page connector ¦ 离页连接符
cartão ¦ tarjeta ¦ card ¦ 卡片
fita perfurada ¦ cinta perforada ¦ punched tape ¦ 资料带
junção de soma ¦ unión de suma ¦ summing junction ¦ 汇总连接
ou ¦ o ¦ or ¦ 或者
agrupar ¦ intercalar ¦ collate ¦ 对照
classificar ¦ ordenar ¦ sort ¦ 排序
extrair ¦ extraer ¦ extract ¦ 摘录
mesclar ¦ combinar ¦ merge ¦ 合并
dados armazenados ¦ datos almacenados ¦ stored data ¦ 存储数据
atraso ¦ retraso ¦ delay ¦ 延期
acesso sequencial ¦ acceso secuencial ¦ sequential access ¦ 顺序访问存储器
disco magnético ¦ disco magnético ¦ magnetic disk ¦ 磁盘
acesso direto ¦ acceso directo ¦ direct access ¦ 直接访问存储器
exibir ¦ pantalla ¦ display ¦ 显示
Explosão 1 ¦ Explosión 1 ¦ Explosion 1 ¦ 爆炸形 1
Explosão 2 ¦ Explosión 2 ¦ Explosion 2 ¦ 爆炸形 2
Estrela de {n} pontas ¦ Estrella de {n} puntas ¦ {n}-point star ¦ {n} 角星
Faixa para cima ¦ Cinta hacia arriba ¦ Up ribbon ¦ 上凸带形
Faixa para baixo ¦ Cinta hacia abajo ¦ Down ribbon ¦ 前凸带形
Faixa curva para cima ¦ Cinta curva hacia arriba ¦ Curved up ribbon ¦ 上凸弯带形
Faixa curva para baixo ¦ Cinta curva hacia abajo ¦ Curved down ribbon ¦ 前凸弯带形
Pergaminho vertical ¦ Pergamino vertical ¦ Vertical scroll ¦ 竖卷形
Pergaminho horizontal ¦ Pergamino horizontal ¦ Horizontal scroll ¦ 横卷形
Onda ¦ Onda ¦ Wave ¦ 波形
Onda dupla ¦ Doble onda ¦ Double wave ¦ 双波形
Balão retangular ¦ Llamada rectangular ¦ Rectangular callout ¦ 矩形标注
Balão retangular arredondado ¦ Llamada rectangular redondeada ¦ Rounded rectangular callout ¦ 圆角矩形标注
Balão oval ¦ Llamada ovalada ¦ Oval callout ¦ 椭圆形标注
Balão de pensamento ¦ Burbuja de pensamiento ¦ Thought bubble ¦ 云形标注
Balão com linha {n} ¦ Llamada con línea {n} ¦ Line callout {n} ¦ 线形标注 {n}
Palavras ¦ Palabras ¦ Words ¦ 文字
Palavras (T) ¦ Palabras (T) ¦ Words (T) ¦ 文字 (T)
Escreva, escolha o tamanho e clique no lugar do modelo onde quer a palavra. ¦ Escribe, elige el tamaño y haz clic en el lugar del modelo donde quieres la palabra. ¦ Type, choose the size and click the spot on the model where you want the word. ¦ 输入文字，选择大小，然后点击模型上要放置文字的位置。
Tam. ¦ Tam. ¦ Size ¦ 大小
Prof. ¦ Prof. ¦ Depth ¦ 深度
Tamanho das letras em mm ¦ Tamaño de las letras en mm ¦ Letter size in mm ¦ 字母大小（mm）
Profundidade em mm ¦ Profundidad en mm ¦ Depth in mm ¦ 深度（mm）
Negativo ¦ Negativo ¦ Negative ¦ 负体积
(negativo) ¦ (negativo) ¦ (negative) ¦ （负）
Retira material das peças em que encosta, como o Negative Part do Bambu Studio ¦ Quita material de las piezas que toca, como Negative Part de Bambu Studio ¦ Removes material from the parts it touches, like Negative Part in Bambu Studio ¦ 从接触到的部件中去除材料，类似 Bambu Studio 的负零件
Ver resultado final ¦ Ver resultado final ¦ Show final result ¦ 显示最终效果
Enter aplica. Shift+Enter pula linha. ¦ Enter aplica. Shift+Enter salta de línea. ¦ Enter applies. Shift+Enter adds a line. ¦ Enter 应用，Shift+Enter 换行。
Une as peças selecionadas e subtrai os negativos ¦ Une las piezas seleccionadas y resta los negativos ¦ Joins the selected parts and subtracts the negatives ¦ 合并所选部件并减去负体积
Transformar em negativo: {w} ¦ Convertir en negativo: {w} ¦ Turn negative: {w} ¦ 转为负体积：{w}
Transformar em normal: {w} ¦ Convertir en normal: {w} ¦ Turn normal: {w} ¦ 转为普通：{w}
Editar palavra {w} ¦ Editar palabra {w} ¦ Edit word {w} ¦ 编辑文字 {w}
Palavra negativa criada: ela retira material de onde encosta. Ligue “Ver resultado final” para conferir. ¦ Palabra negativa creada: quita material de donde toca. Activa “Ver resultado final” para comprobarlo. ¦ Negative word created: it removes material where it touches. Turn on “Show final result” to check. ¦ 已创建负文字：它会去除接触处的材料。打开“显示最终效果”查看。
Palavra criada. Mude o texto, o tamanho e a profundidade no painel à direita. ¦ Palabra creada. Cambia el texto, el tamaño y la profundidad en el panel derecho. ¦ Word created. Change the text, size and depth in the panel on the right. ¦ 已创建文字。可在右侧面板修改文字、大小和深度。
Atenção: há um item negativo que não encosta em nenhuma peça. ¦ Atención: hay un elemento negativo que no toca ninguna pieza. ¦ Note: a negative item does not touch any part. ¦ 注意：有负体积未接触任何部件。
Os itens negativos apagaram tudo. Não há nada para salvar. ¦ Los elementos negativos borraron todo. No hay nada para guardar. ¦ The negative items erased everything. There is nothing to save. ¦ 负体积去除了全部内容，没有可保存的内容。
Texto: {x} ¦ Texto: {x} ¦ Text: {x} ¦ 文字：{x}
Tamanho do corte ¦ Tamaño del corte ¦ Cut size ¦ 切割尺寸
Atravessar a peça inteira ¦ Atravesar toda la pieza ¦ Cut through the whole part ¦ 贯穿整个部件
Desenhe em outro lugar para marcar mais uma área. ¦ Dibuja en otro lugar para marcar otra área. ¦ Draw somewhere else to mark another area. ¦ 在其他位置绘制可标记更多区域。
Área {n} ¦ Área {n} ¦ Area {n} ¦ 区域 {n}
Tirar a área {n} ¦ Quitar el área {n} ¦ Remove area {n} ¦ 移除区域 {n}
Separar pedaço ¦ Separar trozo ¦ Separate section ¦ 分离此块
Separar os {n} pedaços ¦ Separar los {n} trozos ¦ Separate the {n} sections ¦ 分离这 {n} 块
Remover pedaço ¦ Eliminar trozo ¦ Remove section ¦ 移除此块
Remover os {n} pedaços ¦ Eliminar los {n} trozos ¦ Remove the {n} sections ¦ 移除这 {n} 块
Cancelar ¦ Cancelar ¦ Cancel ¦ 取消
Cancelar todas ¦ Cancelar todas ¦ Cancel all ¦ 全部取消
Espessura da peça neste ponto: {n} mm ¦ Grosor de la pieza en este punto: {n} mm ¦ Part thickness at this point: {n} mm ¦ 此处部件厚度：{n} mm
A área está fora da peça. Aumente o tamanho ou desenhe de novo. ¦ El área está fuera de la pieza. Aumenta el tamaño o dibuja de nuevo. ¦ The area is outside the part. Make it larger or draw again. ¦ 该区域在部件之外。请增大尺寸或重新绘制。
Peças ¦ Piezas ¦ Parts ¦ 部件
Nenhuma peça ainda ¦ Todavía no hay piezas ¦ No parts yet ¦ 还没有部件
Ocultar ¦ Ocultar ¦ Hide ¦ 隐藏
Mostrar ¦ Mostrar ¦ Show ¦ 显示
{x} (duplo clique renomeia) ¦ {x} (doble clic para renombrar) ¦ {x} (double-click to rename) ¦ {x}（双击重命名）
Nome da peça: ¦ Nombre de la pieza: ¦ Part name: ¦ 部件名称：
Dimensões ¦ Dimensiones ¦ Dimensions ¦ 尺寸
Selecione uma peça para mudar as dimensões. ¦ Selecciona una pieza para cambiar las dimensiones. ¦ Select a part to change its dimensions. ¦ 选择一个部件以更改尺寸。
Escala ¦ Escala ¦ Scale ¦ 比例
Tamanho ¦ Tamaño ¦ Size ¦ 大小
Escala {a} ¦ Escala {a} ¦ Scale {a} ¦ 比例 {a}
Tamanho {a} ¦ Tamaño {a} ¦ Size {a} ¦ 大小 {a}
Posição {a} ¦ Posición {a} ¦ Position {a} ¦ 位置 {a}
várias ¦ varias ¦ mixed ¦ 多个
Aumentar proporcionalmente ¦ Aumentar en proporción ¦ Scale proportionally ¦ 等比例缩放
Voltar ao tamanho original (100%) ¦ Volver al tamaño original (100%) ¦ Back to original size (100%) ¦ 恢复原始大小 (100%)
Posição (mm) ¦ Posición (mm) ¦ Position (mm) ¦ 位置 (mm)
Graus ¦ Grados ¦ Degrees ¦ 度数
Ações ¦ Acciones ¦ Actions ¦ 操作
Duplicar ¦ Duplicar ¦ Duplicate ¦ 复制
Excluir ¦ Eliminar ¦ Delete ¦ 删除
Pôr na mesa ¦ A la cama ¦ Drop to bed ¦ 放到打印板
Empilhar ¦ Apilar ¦ Stack ¦ 叠放
Empilhar {w} ¦ Apilar {w} ¦ Stack {w} ¦ 叠放 {w}
Leva o selecionado para o centro da mesa, sem mudar a altura ¦ Lleva lo seleccionado al centro de la cama, sin cambiar la altura ¦ Moves the selection to the center of the bed, keeping its height ¦ 将所选内容移到打印板中心，高度不变
Encosta o selecionado na mesa (Z = 0) ¦ Apoya lo seleccionado en la cama (Z = 0) ¦ Rests the selection on the bed (Z = 0) ¦ 将所选内容贴到打印板 (Z = 0)
Já está encostado na mesa. ¦ Ya está apoyado en la cama. ¦ Already resting on the bed. ¦ 已贴在打印板上。
Já está no centro da mesa. ¦ Ya está en el centro de la cama. ¦ Already at the center of the bed. ¦ 已在打印板中心。
Selecione duas peças com Shift+clique: a segunda encosta no lado da primeira que você escolher ¦ Selecciona dos piezas con Shift+clic: la segunda se apoya en el lado de la primera que elijas ¦ Select two parts with Shift+click: the second goes on the side of the first that you choose ¦ 按住 Shift 点击选择两个部件：第二个会贴到第一个的所选侧面
O item negativo só encostou. Mova-o para dentro da peça para ele cavar. ¦ El elemento negativo solo quedó apoyado. Muévelo dentro de la pieza para que quite material. ¦ The negative item is only touching. Move it into the part so it removes material. ¦ 负体积只是接触表面。请将其移到部件内部以去除材料。
Em que lado de {x}? ¦ ¿En qué lado de {x}? ¦ On which side of {x}? ¦ 放在 {x} 的哪一侧？
Vai ser movida: {x} ¦ Se moverá: {x} ¦ Will be moved: {x} ¦ 将移动：{x}
Girar para deitar na face ¦ Girar para apoyar en la cara ¦ Turn to lie flat on the side ¦ 旋转以平贴该面
Embaixo ¦ Abajo ¦ Bottom ¦ 底部
Atrás ¦ Atrás ¦ Back ¦ 背面
Esquerda ¦ Izquierda ¦ Left ¦ 左侧
Direita ¦ Derecha ¦ Right ¦ 右侧
Face inclinada {n} ¦ Cara inclinada {n} ¦ Slanted side {n} ¦ 斜面 {n}
Atualizações ¦ Actualizaciones ¦ Updates ¦ 更新
Verificar se há uma versão nova ¦ Comprobar si hay una versión nueva ¦ Check for a new version ¦ 检查新版本
Atualizar agora ¦ Actualizar ahora ¦ Update now ¦ 立即更新
Verificando… ¦ Comprobando… ¦ Checking… ¦ 正在检查…
Sua versão: {x}. Salve seu trabalho antes de atualizar. ¦ Tu versión: {x}. Guarda tu trabajo antes de actualizar. ¦ Your version: {x}. Save your work before updating. ¦ 您的版本：{x}。更新前请保存您的作品。
Sua versão: {x} ¦ Tu versión: {x} ¦ Your version: {x} ¦ 您的版本：{x}
Não consegui verificar. ¦ No se pudo comprobar. ¦ Could not check. ¦ 无法检查。
Veja se o computador está com internet e tente de novo. ¦ Revisa la conexión a internet e inténtalo de nuevo. ¦ Check your internet connection and try again. ¦ 请检查网络连接后重试。
Você já tem a versão mais atual. ¦ Ya tienes la versión más reciente. ¦ You have the latest version. ¦ 您已是最新版本。
Versão {x} disponível ¦ Versión {x} disponible ¦ Version {x} available ¦ 有新版本 {x}
Atualização iniciada ¦ Actualización iniciada ¦ Update started ¦ 已开始更新
Se o navegador perguntar, permita abrir o BrushForge. No fim, a versão nova abre sozinha e você pode fechar esta janela. ¦ Si el navegador pregunta, permite abrir BrushForge. Al final, la versión nueva se abre sola y puedes cerrar esta ventana. ¦ If the browser asks, allow it to open BrushForge. When done, the new version opens by itself and you can close this window. ¦ 如果浏览器询问，请允许打开 BrushForge。完成后新版本会自动打开，您可以关闭此窗口。
Baixando o instalador ¦ Descargando el instalador ¦ Downloading the installer ¦ 正在下载安装程序
Quando terminar, abra o BrushForge-Setup.exe. Depois use o BrushForge pelo menu Iniciar. ¦ Cuando termine, abre BrushForge-Setup.exe. Después usa BrushForge desde el menú Inicio. ¦ When it finishes, open BrushForge-Setup.exe. Then use BrushForge from the Start menu. ¦ 下载完成后，请打开 BrushForge-Setup.exe。之后从开始菜单使用 BrushForge。
Centralizar ¦ Centrar ¦ Center ¦ 居中
Espelhar ¦ Reflejar ¦ Mirror ¦ 镜像
Cor da peça ¦ Color de pieza ¦ Part color ¦ 部件颜色
Combinar ¦ Combinar ¦ Combine ¦ 合并
Pinta o que está selecionado com a cor atual ¦ Pinta lo seleccionado con el color actual ¦ Paints the selection with the current color ¦ 用当前颜色为所选内容上色
Peso maciço em PLA: {n} g ¦ Peso macizo en PLA: {n} g ¦ Solid weight in PLA: {n} g ¦ PLA 实心重量：{n} g
Cores usadas: {n} ¦ Colores usados: {n} ¦ Colors used: {n} ¦ 已用颜色：{n}
Triângulos: {n} ¦ Triángulos: {n} ¦ Triangles: {n} ¦ 三角面：{n}
Há peças fora da mesa de impressão. ¦ Hay piezas fuera de la cama de impresión. ¦ Some parts are outside the print bed. ¦ 有部件超出打印板。
Há peças abaixo da mesa. Use “Pôr na mesa”. ¦ Hay piezas por debajo de la cama. Usa “A la cama”. ¦ Some parts are below the bed. Use “Drop to bed”. ¦ 有部件低于打印板。请使用“放到打印板”。
{n} etapas repetidas apagadas.{r} ¦ {n} pasos repetidos eliminados.{r} ¦ {n} repeated steps deleted.{r} ¦ 已删除 {n} 个重复步骤。{r}
Etapa “{t}” apagada.{r} ¦ Paso “{t}” eliminado.{r} ¦ Step “{t}” deleted.{r} ¦ 已删除步骤“{t}”。{r}
Uma etapa seguinte dependia disso e ficou sem efeito. ¦ Un paso posterior dependía de eso y quedó sin efecto. ¦ A later step depended on this and no longer has any effect. ¦ 有一个后续步骤依赖于此，已失效。
{n} etapas seguintes dependiam disso e ficaram sem efeito. ¦ {n} pasos posteriores dependían de eso y quedaron sin efecto. ¦ {n} later steps depended on this and no longer have any effect. ¦ 有 {n} 个后续步骤依赖于此，已失效。
Restaurar ¦ Restaurar ¦ Restore ¦ 恢复
sem efeito ¦ sin efecto ¦ no effect ¦ 无效
{n} sem efeito ¦ {n} sin efecto ¦ {n} no effect ¦ {n} 个无效
{t} (sem efeito: a peça que ela alterava não existe mais ou não foi atingida) ¦ {t} (sin efecto: la pieza que modificaba ya no existe o no fue alcanzada) ¦ {t} (no effect: the part it changed no longer exists or was not reached) ¦ {t}（无效：所修改的部件已不存在或未被触及）
Apagar a etapa {t} ¦ Eliminar el paso {t} ¦ Delete step {t} ¦ 删除步骤 {t}
Apagar as {n} etapas: {t} ¦ Eliminar los {n} pasos: {t} ¦ Delete the {n} steps: {t} ¦ 删除这 {n} 个步骤：{t}
{t}: {n} etapas repetidas. Clique para abrir. ¦ {t}: {n} pasos repetidos. Haz clic para abrir. ¦ {t}: {n} repeated steps. Click to open. ¦ {t}：{n} 个重复步骤。点击展开。
{t}: {n} etapas repetidas. Clique para fechar. ¦ {t}: {n} pasos repetidos. Haz clic para cerrar. ¦ {t}: {n} repeated steps. Click to close. ¦ {t}：{n} 个重复步骤。点击收起。
{n} de {n2} ¦ {n} de {n2} ¦ {n} of {n2} ¦ {n} / {n2}
Você voltou a uma etapa anterior. O que fizer agora entra neste ponto, e as etapas seguintes continuam valendo. ¦ Volviste a un paso anterior. Lo que hagas ahora se inserta en este punto, y los pasos siguientes siguen valiendo. ¦ You went back to an earlier step. What you do now is inserted here, and the later steps still apply. ¦ 您已返回较早的步骤。现在的操作会插入到此处，后续步骤仍然有效。
Você desfez uma etapa. Se fizer algo novo agora, ela será descartada. ¦ Deshiciste un paso. Si haces algo nuevo ahora, se descartará. ¦ You undid one step. If you do something new now, it will be discarded. ¦ 您撤销了一个步骤。如果现在进行新操作，该步骤将被丢弃。
Você desfez {n} etapas. Se fizer algo novo agora, elas serão descartadas. ¦ Deshiciste {n} pasos. Si haces algo nuevo ahora, se descartarán. ¦ You undid {n} steps. If you do something new now, they will be discarded. ¦ 您撤销了 {n} 个步骤。如果现在进行新操作，这些步骤将被丢弃。
Ir para a última etapa ¦ Ir al último paso ¦ Go to the last step ¦ 转到最后一步
Início ¦ Inicio ¦ Start ¦ 开始
{n} peças ¦ {n} piezas ¦ {n} parts ¦ {n} 个部件
Abrir {n} arquivos ¦ Abrir {n} archivos ¦ Open {n} files ¦ 打开 {n} 个文件
Abrir {x} ¦ Abrir {x} ¦ Open {x} ¦ 打开 {x}
Adicionar {x} ¦ Añadir {x} ¦ Add {x} ¦ 添加 {x}
Mover {w} ¦ Mover {w} ¦ Move {w} ¦ 移动 {w}
Girar {n}° em {a}: {w} ¦ Girar {n}° en {a}: {w} ¦ Rotate {n}° around {a}: {w} ¦ 绕 {a} 旋转 {n}°：{w}
Girar {w} ¦ Girar {w} ¦ Rotate {w} ¦ 旋转 {w}
Escala proporcional, {x}: {w} ¦ Escala proporcional, {x}: {w} ¦ Proportional scale, {x}: {w} ¦ 等比缩放，{x}：{w}
Tamanho proporcional, {x}: {w} ¦ Tamaño proporcional, {x}: {w} ¦ Proportional size, {x}: {w} ¦ 等比大小，{x}：{w}
Escala {x}: {w} ¦ Escala {x}: {w} ¦ Scale {x}: {w} ¦ 比例 {x}：{w}
Tamanho {x}: {w} ¦ Tamaño {x}: {w} ¦ Size {x}: {w} ¦ 大小 {x}：{w}
Posição {x}: {w} ¦ Posición {x}: {w} ¦ Position {x}: {w} ¦ 位置 {x}：{w}
Voltar ao tamanho original: {w} ¦ Volver al tamaño original: {w} ¦ Back to original size: {w} ¦ 恢复原始大小：{w}
Escalar {w} ¦ Escalar {w} ¦ Scale {w} ¦ 缩放 {w}
Preencher {w} ¦ Rellenar {w} ¦ Fill {w} ¦ 填充 {w}
Desenhar {n} mm em {w} ¦ Dibujar {n} mm en {w} ¦ Draw {n} mm on {w} ¦ 在 {w} 上绘制 {n} mm
Cortar {n} pedaços de {w} ¦ Cortar {n} trozos de {w} ¦ Cut {n} sections from {w} ¦ 从 {w} 切下 {n} 块
Cortar pedaço de {w} ¦ Cortar trozo de {w} ¦ Cut section from {w} ¦ 从 {w} 切下一块
Remover {n} pedaços de {w} ¦ Eliminar {n} trozos de {w} ¦ Remove {n} sections from {w} ¦ 从 {w} 移除 {n} 块
Remover pedaço de {w} ¦ Eliminar trozo de {w} ¦ Remove section from {w} ¦ 从 {w} 移除一块
Cortar {w} (tesoura) ¦ Cortar {w} (tijera) ¦ Cut {w} (scissors) ¦ 切割 {w}（剪刀）
Cortar {w} (plano {a}) ¦ Cortar {w} (plano {a}) ¦ Cut {w} (plane {a}) ¦ 切割 {w}（平面 {a}）
Cortar {w} ({n} mm) ¦ Cortar {w} ({n} mm) ¦ Cut {w} ({n} mm) ¦ 切割 {w}（{n} mm）
Duplicar {w} ¦ Duplicar {w} ¦ Duplicate {w} ¦ 复制 {w}
Separar as partes de {w} ¦ Separar las partes de {w} ¦ Split {w} into sections ¦ 拆分 {w}
Excluir {w} ¦ Eliminar {w} ¦ Delete {w} ¦ 删除 {w}
Pôr na mesa {w} ¦ A la cama {w} ¦ Drop to bed {w} ¦ 放到打印板 {w}
Centralizar {w} ¦ Centrar {w} ¦ Center {w} ¦ 居中 {w}
Espelhar {w} ¦ Reflejar {w} ¦ Mirror {w} ¦ 镜像 {w}
Combinar {w} ¦ Combinar {w} ¦ Combine {w} ¦ 合并 {w}
Renomear {w} ¦ Renombrar {w} ¦ Rename {w} ¦ 重命名 {w}
Ocultar {w} ¦ Ocultar {w} ¦ Hide {w} ¦ 隐藏 {w}
Mostrar {w} ¦ Mostrar {w} ¦ Show {w} ¦ 显示 {w}
Mudar a cor de {w} ¦ Cambiar el color de {w} ¦ Change color of {w} ¦ 更改 {w} 的颜色
Mudar cor da paleta ¦ Cambiar color de la paleta ¦ Change palette color ¦ 更改调色板颜色
cópia ¦ copia ¦ copy ¦ 副本
pedaço ¦ trozo ¦ section ¦ 切块
parte solta ¦ parte suelta ¦ loose part ¦ 脱落部分
A linha não passou por cima de nenhuma peça. ¦ La línea no pasó por encima de ninguna pieza. ¦ The line did not cross any part. ¦ 线条没有经过任何部件。
A linha não chegou a dividir a peça. Passe por cima dela de um lado ao outro. ¦ La línea no llegó a dividir la pieza. Crúzala de un lado al otro. ¦ The line did not split the part. Draw across it from one side to the other. ¦ 线条未能分割部件。请从一侧画到另一侧。
Cortado! A parte menor está selecionada: arraste para separar ou tecle Delete para excluir. ¦ ¡Cortado! La parte menor está seleccionada: arrástrala para separarla o pulsa Supr para eliminarla. ¦ Cut! The smaller part is selected: drag to separate it or press Delete to remove it. ¦ 已切割！较小的部分已选中：拖动可分离，按 Delete 可删除。
O contorno não está em cima de nenhuma peça. ¦ El contorno no está sobre ninguna pieza. ¦ The outline is not over any part. ¦ 轮廓不在任何部件上。
O corte não separou nada: a área cobre a peça inteira ou não encosta nela. ¦ El corte no separó nada: el área cubre toda la pieza o no la toca. ¦ The cut separated nothing: the area covers the whole part or does not touch it. ¦ 没有切下任何内容：区域覆盖了整个部件或未接触到它。
Removido. Você pode continuar cortando. ¦ Eliminado. Puedes seguir cortando. ¦ Removed. You can keep cutting. ¦ 已移除。您可以继续切割。
uma parte se soltou ¦ una parte se soltó ¦ one part came loose ¦ 有 1 个部分脱落
{n} partes se soltaram ¦ {n} partes se soltaron ¦ {n} parts came loose ¦ 有 {n} 个部分脱落
Removido, e {t} da peça. O que se soltou está selecionado: tecle Delete para excluir ou arraste para mover. ¦ Eliminado, y {t} de la pieza. Lo que se soltó está seleccionado: pulsa Supr para eliminarlo o arrástralo para moverlo. ¦ Removed, and {t}. What came loose is selected: press Delete to remove it or drag to move it. ¦ 已移除，{t}。脱落的部分已选中：按 Delete 删除，或拖动以移动。
Cortado, e {t} da peça. O que se soltou está selecionado: tecle Delete para excluir ou arraste para mover. ¦ Cortado, y {t} de la pieza. Lo que se soltó está seleccionado: pulsa Supr para eliminarlo o arrástralo para moverlo. ¦ Cut, and {t}. What came loose is selected: press Delete to remove it or drag to move it. ¦ 已切割，{t}。脱落的部分已选中：按 Delete 删除，或拖动以移动。
Separado e selecionado: arraste para mover ou tecle Delete para excluir.{r} ¦ Separado y seleccionado: arrastra para mover o pulsa Supr para eliminar.{r} ¦ Separated and selected: drag to move or press Delete to remove.{r} ¦ 已分离并选中：拖动以移动，或按 Delete 删除。{r}
Além disso, {t} da peça; veja na lista de peças. ¦ Además, {t} de la pieza; mira la lista de piezas. ¦ Also, {t}; see the parts list. ¦ 另外，{t}；请查看部件列表。
Arraste para desenhar a linha. ¦ Arrastra para dibujar la línea. ¦ Drag to draw the line. ¦ 拖动以绘制线条。
O traço ficou todo dentro da peça. Puxe a linha para fora dela. ¦ El trazo quedó todo dentro de la pieza. Lleva la línea hacia afuera. ¦ The stroke is entirely inside the part. Pull the line out of it. ¦ 线条完全在部件内部。请将线条拉到部件外。
Desenhado com {n} mm de altura, igual à peça. ¦ Dibujado con {n} mm de altura, igual que la pieza. ¦ Drawn {n} mm high, same as the part. ¦ 已绘制，高度 {n} mm，与部件相同。
Comece a linha em cima de uma peça. ¦ Empieza la línea sobre una pieza. ¦ Start the line on a part. ¦ 请从部件上开始画线。
Não há nada para cortar. ¦ No hay nada que cortar. ¦ There is nothing to cut. ¦ 没有可切割的内容。
O traço não passou por cima de nenhuma peça. ¦ El trazo no pasó por encima de ninguna pieza. ¦ The stroke did not cross any part. ¦ 笔画没有经过任何部件。
O corte não atingiu a peça. Tente um diâmetro maior. ¦ El corte no alcanzó la pieza. Prueba un diámetro mayor. ¦ The cut did not reach the part. Try a larger diameter. ¦ 切割未触及部件。请尝试更大的直径。
O corte não passa por nenhuma peça. ¦ El corte no pasa por ninguna pieza. ¦ The cut does not cross any part. ¦ 切割未经过任何部件。
Cortado em duas partes. A parte A está selecionada: arraste para separar. ¦ Cortado en dos partes. La parte A está seleccionada: arrástrala para separarla. ¦ Cut into two parts. Part A is selected: drag to separate it. ¦ 已切成两部分。A 部分已选中：拖动以分离。
Algo deu errado. ¦ Algo salió mal. ¦ Something went wrong. ¦ 出了点问题。
Descartar o projeto atual? ¦ ¿Descartar el proyecto actual? ¦ Discard the current project? ¦ 放弃当前项目？
Selecione pelo menos duas peças com Shift+clique, sendo uma delas sólida. ¦ Selecciona al menos dos piezas con Shift+clic, una de ellas sólida. ¦ Select at least two parts with Shift+click, one of them solid. ¦ 请用 Shift+点击至少选择两个部件，其中一个须为实体。
O furo apagou a peça inteira. ¦ El agujero borró toda la pieza. ¦ The hole erased the whole part. ¦ 孔把整个部件都去除了。
Não há peças visíveis para salvar. ¦ No hay piezas visibles para guardar. ¦ There are no visible parts to save. ¦ 没有可保存的可见部件。
STL salvo (só a forma, sem cores).{r} ¦ STL guardado (solo la forma, sin colores).{r} ¦ STL saved (shape only, no colors).{r} ¦ STL 已保存（仅形状，无颜色）。{r}
3MF salvo com {n} cor(es).{r} ¦ 3MF guardado con {n} color(es).{r} ¦ 3MF saved with {n} color(s).{r} ¦ 3MF 已保存，含 {n} 种颜色。{r}
Aberto. A malha tem falhas: dá para colorir, mas Combinar e Cortar podem não funcionar. ¦ Abierto. La malla tiene fallos: se puede colorear, pero Combinar y Cortar pueden no funcionar. ¦ Opened. The mesh has flaws: you can color it, but Combine and Cut may not work. ¦ 已打开。网格有缺陷：可以上色，但“合并”和“切割”可能无法使用。
Aberto. As bordas da pintura feita no Bambu Studio foram simplificadas. ¦ Abierto. Los bordes de la pintura hecha en Bambu Studio se simplificaron. ¦ Opened. The edges of the painting done in Bambu Studio were simplified. ¦ 已打开。在 Bambu Studio 中绘制的颜色边缘已被简化。
Aberto: {n} peça(s). ¦ Abierto: {n} pieza(s). ¦ Opened: {n} part(s). ¦ 已打开：{n} 个部件。
Formato .{x} não suportado. Use STL, OBJ ou 3MF. ¦ Formato .{x} no compatible. Usa STL, OBJ o 3MF. ¦ Format .{x} is not supported. Use STL, OBJ or 3MF. ¦ 不支持 .{x} 格式。请使用 STL、OBJ 或 3MF。
"{x}" não tem triângulos. ¦ "{x}" no tiene triángulos. ¦ "{x}" has no triangles. ¦ “{x}”没有三角面。
Este 3MF não tem modelo 3D dentro. ¦ Este 3MF no contiene un modelo 3D. ¦ This 3MF has no 3D model inside. ¦ 此 3MF 中没有 3D 模型。
Não encontrei nenhuma peça neste 3MF. ¦ No encontré ninguna pieza en este 3MF. ¦ No parts were found in this 3MF. ¦ 在此 3MF 中未找到任何部件。
"{x}" tem a malha aberta ou com defeito. Repare no Bambu Studio (botão direito → Reparar) e abra de novo. ¦ "{x}" tiene la malla abierta o dañada. Repárala en Bambu Studio (clic derecho → Reparar) y ábrela de nuevo. ¦ "{x}" has an open or damaged mesh. Repair it in Bambu Studio (right-click → Repair) and open it again. ¦ “{x}”的网格未闭合或已损坏。请在 Bambu Studio 中修复（右键 → 修复）后重新打开。
{t} em mm ¦ {t} en mm ¦ {t} in mm ¦ {t} (mm)
Ajuda ¦ Ayuda ¦ Help ¦ 帮助
Fechar a ajuda (Esc) ¦ Cerrar la ayuda (Esc) ¦ Close help (Esc) ¦ 关闭帮助 (Esc)
Fechar a ajuda ¦ Cerrar la ayuda ¦ Close help ¦ 关闭帮助
Escreva sua dúvida ¦ Escribe tu duda ¦ Type your question ¦ 输入您的问题
Perguntar ¦ Preguntar ¦ Ask ¦ 提问
Desenho de exemplo ¦ Dibujo de ejemplo ¦ Example drawing ¦ 示例图
Veja também ¦ Ver también ¦ See also ¦ 另请参阅
Perguntas comuns ¦ Preguntas frecuentes ¦ Common questions ¦ 常见问题
Passe o mouse em qualquer opção para ver uma explicação curta. Clique nela para ver a explicação completa aqui. ¦ Pasa el ratón por cualquier opción para ver una explicación corta. Haz clic en ella para ver la explicación completa aquí. ¦ Point at any option to see a short explanation. Click it to see the full explanation here. ¦ 将鼠标移到任意选项上可查看简短说明，点击则在此显示完整说明。
Com a ajuda aberta, os botões só explicam: nada é alterado na sua peça. ¦ Con la ayuda abierta, los botones solo explican: nada cambia en tu pieza. ¦ While help is open, buttons only explain: nothing changes in your part. ¦ 帮助打开时，按钮只做说明，不会更改您的部件。
Esta opção aparece depois que você escolhe a ferramenta que está piscando. ¦ Esta opción aparece después de elegir la herramienta que parpadea. ¦ This option appears after you choose the flashing tool. ¦ 选择正在闪烁的工具后，才会出现此选项。
Esta opção ainda não está na tela. Ela aparece quando puder ser usada, por exemplo com uma peça selecionada. ¦ Esta opción aún no está en pantalla. Aparece cuando se pueda usar, por ejemplo con una pieza seleccionada. ¦ This option is not on screen yet. It appears when it can be used, for example with a part selected. ¦ 此选项尚未显示。可以使用时才会出现，例如选中部件后。
Não encontrei esse assunto. Tente com outras palavras, como "furar", "pintar" ou "salvar", ou escolha abaixo. ¦ No encontré ese tema. Prueba con otras palabras, como "agujero", "pintar" o "guardar", o elige abajo. ¦ I could not find that. Try other words, such as "hole", "paint" or "save", or choose below. ¦ 没有找到相关内容。请换个说法，例如"打孔"、"上色"或"保存"，或从下面选择。
Bem-vindo de volta ¦ Hola de nuevo ¦ Welcome back ¦ 欢迎回来
Continuar o último projeto ¦ Continuar el último proyecto ¦ Continue the last project ¦ 继续上次的项目
Começar um projeto novo ¦ Empezar un proyecto nuevo ¦ Start a new project ¦ 开始新项目
O último continua guardado até você criar algo novo. ¦ El último sigue guardado hasta que crees algo nuevo. ¦ The last one stays stored until you create something new. ¦ 在您创建新内容之前，上次的项目会一直保留。
1 peça ¦ 1 pieza ¦ 1 part ¦ 1 个部件
Projeto recuperado ¦ Proyecto recuperado ¦ Project restored ¦ 已恢复项目
Projeto recuperado. Pode continuar de onde parou. ¦ Proyecto recuperado. Puedes seguir donde lo dejaste. ¦ Project restored. You can pick up where you left off. ¦ 项目已恢复，您可以继续之前的工作。
Não consegui recuperar o último projeto. ¦ No pude recuperar el último proyecto. ¦ Could not restore the last project. ¦ 无法恢复上次的项目。
Não consegui guardar a cópia automática. Salve o projeto num arquivo. ¦ No pude guardar la copia automática. Guarda el proyecto en un archivo. ¦ Could not store the automatic copy. Save the project to a file. ¦ 无法保存自动副本，请将项目保存为文件。
Deseja fechar sem salvar? ¦ ¿Quieres cerrar sin guardar? ¦ Close without saving? ¦ 要不保存就关闭吗？
Este projeto tem mudanças que ainda não foram salvas num arquivo. ¦ Este proyecto tiene cambios que aún no se guardaron en un archivo. ¦ This project has changes that are not saved to a file yet. ¦ 此项目有尚未保存到文件的更改。
Salvar e fechar ¦ Guardar y cerrar ¦ Save and close ¦ 保存并关闭
Fechar sem salvar ¦ Cerrar sin guardar ¦ Close without saving ¦ 不保存并关闭
Uma cópia fica neste computador para continuar depois. ¦ Una copia queda en esta computadora para continuar después. ¦ A copy stays on this computer so you can continue later. ¦ 此电脑上会保留一份副本，方便以后继续。
Voltar ao projeto ¦ Volver al proyecto ¦ Back to the project ¦ 返回项目
Salvo. Agora pode fechar esta janela. ¦ Guardado. Ya puedes cerrar esta ventana. ¦ Saved. You can close this window now. ¦ 已保存，现在可以关闭此窗口。
Pode fechar esta janela. Não vou perguntar de novo. ¦ Puedes cerrar esta ventana. No volveré a preguntar. ¦ You can close this window. I will not ask again. ¦ 您可以关闭此窗口，不会再次询问。
Salvar projeto… ¦ Guardar proyecto… ¦ Save project… ¦ 保存项目…
Guarda tudo editável, para continuar depois ¦ Guarda todo editable, para continuar después ¦ Keeps everything editable, to continue later ¦ 保留全部可编辑内容，方便以后继续
Para imprimir, com cores e peças separadas ¦ Para imprimir, con colores y piezas separadas ¦ For printing, with colors and separate parts ¦ 用于打印，保留颜色和独立部件
Para imprimir, só a forma, sem cores ¦ Para imprimir, solo la forma, sin colores ¦ For printing, shape only, no colors ¦ 用于打印，仅形状，无颜色
Projeto salvo. ¦ Proyecto guardado. ¦ Project saved. ¦ 项目已保存。
Não há nada para salvar. ¦ No hay nada para guardar. ¦ There is nothing to save. ¦ 没有可保存的内容。
Peças ocultas: {n} ¦ Piezas ocultas: {n} ¦ Hidden parts: {n} ¦ 隐藏的部件：{n}
Negativos: {n} ¦ Negativos: {n} ¦ Negatives: {n} ¦ 负体积：{n}
Palavras editáveis: {n} ¦ Palabras editables: {n} ¦ Editable words: {n} ¦ 可编辑文字：{n}
Para guardar tudo editável, use “Salvar projeto”. ¦ Para guardar todo editable, usa “Guardar proyecto”. ¦ To keep everything editable, use “Save project”. ¦ 要保留全部可编辑内容，请使用“保存项目”。
O Bambu Studio aceita até 32 cores: as outras podem não aparecer. ¦ Bambu Studio admite hasta 32 colores: los demás pueden no aparecer. ¦ Bambu Studio supports up to 32 colors: the others may not show. ¦ Bambu Studio 最多支持 32 种颜色，其余颜色可能无法显示。
São mais de 16 cores: versões antigas do Bambu Studio podem não reconhecer todas. ¦ Son más de 16 colores: las versiones antiguas de Bambu Studio pueden no reconocerlos todos. ¦ That is more than 16 colors: older Bambu Studio versions may not recognize them all. ¦ 颜色超过 16 种：旧版 Bambu Studio 可能无法全部识别。
Essa mudança deixaria a peça com medidas inválidas. Nada foi alterado. ¦ Ese cambio dejaría la pieza con medidas no válidas. No se cambió nada. ¦ That change would give the part invalid measures. Nothing was changed. ¦ 此更改会使部件尺寸无效，未做任何修改。
Esta peça não tem espessura em {a}, por isso não dá para mudar essa medida. ¦ Esta pieza no tiene espesor en {a}, por eso no se puede cambiar esa medida. ¦ This part has no thickness in {a}, so that measure cannot be changed. ¦ 此部件在 {a} 方向没有厚度，因此无法更改该尺寸。
Este arquivo de projeto está danificado. ¦ Este archivo de proyecto está dañado. ¦ This project file is damaged. ¦ 此项目文件已损坏。
Este projeto foi feito numa versão mais nova do BrushForge. Atualize o app para abrir. ¦ Este proyecto se hizo con una versión más nueva de BrushForge. Actualiza la app para abrirlo. ¦ This project was made in a newer version of BrushForge. Update the app to open it. ¦ 此项目由更新版本的 BrushForge 创建，请更新应用后再打开。
Abra o arquivo de projeto sozinho, sem outros arquivos junto. ¦ Abre el archivo de proyecto solo, sin otros archivos. ¦ Open the project file by itself, without other files. ¦ 请单独打开项目文件，不要同时打开其他文件。
O arquivo foi salvo, mas ele não guarda estes itens como editáveis: ¦ El archivo se guardó, pero no conserva estos elementos como editables: ¦ The file was saved, but it does not keep these items editable: ¦ 文件已保存，但以下内容在其中无法继续编辑：
Deseja fechar sem salvar o projeto? ¦ ¿Quieres cerrar sin guardar el proyecto? ¦ Close without saving the project? ¦ 要不保存项目就关闭吗？
Salvar projeto e fechar ¦ Guardar proyecto y cerrar ¦ Save project and close ¦ 保存项目并关闭
Abrir o painel ¦ Abrir el panel ¦ Open the panel ¦ 展开面板
Recolher o painel ¦ Contraer el panel ¦ Collapse the panel ¦ 收起面板
O peso não desconta os itens negativos. ¦ El peso no descuenta los elementos negativos. ¦ The weight does not subtract the negative items. ¦ 重量未扣除负体积。
O peso não desconta os itens negativos. Marque “Ver resultado final” para descontar. ¦ El peso no descuenta los elementos negativos. Marca “Ver resultado final” para descontarlos. ¦ The weight does not subtract the negative items. Check “Show final result” to subtract them. ¦ 重量未扣除负体积。勾选“显示最终效果”即可扣除。
Esta opção está no painel recolhido. Clique no nome em pé, à direita, para abrir. ¦ Esta opción está en el panel contraído. Haz clic en el nombre vertical, a la derecha, para abrirlo. ¦ This option is in the collapsed panel. Click the vertical name at the right to open it. ¦ 此选项位于已收起的面板中，点击右侧竖排名称即可展开。
`;
const ORDER = ['pt', 'es', 'en', 'zh'], exact = new Map(), models = [];
const HOLE = /\{(\w+)\}/g, PART = { n: '-?[\\d.,\\u00a0\\u202f]*\\d', a: '[XYZ]', r: '.*' };
for (const line of TABLE.trim().split('\n')) {
  const row = line.split(' ¦ '); if (row.length !== 4) throw new Error('Linha de tradução incompleta: ' + line);
  if (!row[0].includes('{')) { exact.set(row[0], row); continue; }
  const holes = [], re = row[0].split(HOLE).map((s, i) => { if (i % 2) { holes.push(s); return `(${PART[s[0]] || '.+?'})`; } return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('');
  models.push({ row, holes, re: new RegExp(`^${re}$`, 's') });
}
let lang = 'en'; try { if (LANGS[localStorage.paint3dLang]) lang = localStorage.paint3dLang; } catch {}
export const getLang = () => lang, locale = () => LANGS[lang][1], missing = new Set(); // missing: textos sem tradução, para conferência
export function tr(text) {
  if (lang === 'pt' || !text) return text;
  const k = ORDER.indexOf(lang), [, pre, body, post] = text.match(/^(\s*)(.*?)(\s*)$/s); if (!body) return text;
  const row = exact.get(body); if (row) return pre + row[k] + post;
  for (const m of models) {
    const f = m.re.exec(body); if (!f) continue;
    const v = {}; m.holes.forEach((h, i) => { const s = f[i + 1]; v[h] = h === 't' || h === 'r' || (h === 'w' && /^\d+ peças$/.test(s)) ? tr(s) : s; });
    return pre + m.row[k].replace(HOLE, (_, h) => v[h]) + post;
  }
  if (/[a-zà-ú]{3}/i.test(body)) missing.add(body);
  return text;
}
// Traduz a página: guarda o texto original de cada trecho, para poder trocar de idioma a qualquer momento
const ATTRS = ['title', 'aria-label', 'placeholder'], memo = new WeakMap(), skip = n => { const e = n.nodeType === 1 ? n : n.parentElement; return !e || e.closest('[translate=no],script,style'); };
function put(node, key, now, write, force) {
  let m = memo.get(node); if (!m) memo.set(node, m = {}); const old = m[key];
  if (!old || old.out !== now) m[key] = { src: now }; else if (!force) return;
  const out = tr(m[key].src); m[key].out = out; if (out !== now) write(out);
}
function visit(n, force) {
  if (skip(n)) return;
  if (n.nodeType === 3) return put(n, '#', n.data, v => { n.data = v; }, force);
  if (n.nodeType !== 1) return;
  for (const a of ATTRS) if (n.hasAttribute(a)) put(n, a, n.getAttribute(a), v => n.setAttribute(a, v), force);
  for (const c of n.childNodes) visit(c, force);
}
export function startTranslation() {
  document.documentElement.lang = locale(); visit(document.body);
  new MutationObserver(list => { for (const m of list) if (m.type === 'childList') m.addedNodes.forEach(n => visit(n)); else if (m.type === 'characterData') visit(m.target); else if (!skip(m.target) && m.target.hasAttribute(m.attributeName)) put(m.target, m.attributeName, m.target.getAttribute(m.attributeName), v => m.target.setAttribute(m.attributeName, v)); })
    .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
export function setLang(l) { lang = l; try { localStorage.paint3dLang = l; } catch {} document.documentElement.lang = locale(); visit(document.body, true); }
