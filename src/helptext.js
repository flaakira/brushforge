// Textos da ajuda. Cada assunto:
//   # id | seletor na tela | desenho | nome (texto da tela em português; vazio = o próprio título das linhas) | ferramenta a mostrar
//   k palavras para a busca, em qualquer idioma
//   k.fr, k.ru...  palavras para a busca só naquele idioma
//   pt/en/es/zh/hi/ar/fr/bn/ru/id  explicação curta (até 50 caracteres) = passo / passo / passo
//   loja.pt, loja.en...  na versão da Microsoft Store: com " = ", troca a explicação e os passos; sem, troca só o último passo
//   sem.modeling.pt, sem.loop.en...  com a função guardada em hidden.js, troca o passo que fala dela; fica depois do texto do idioma
// {Nome} vira o nome do botão no idioma da tela, sempre igual ao que aparece no app.
export default `
# new | [data-act=new] | | Novo
k novo nova comecar zero limpar tudo new start clear empty nuevo empezar borrar 新建 清空 重新开始
pt Começa um projeto vazio = Clique em {Novo} para limpar a mesa e começar do zero. / Se houver algo não salvo, o app pergunta antes. / Salve primeiro se quiser guardar o trabalho atual.
en Starts an empty project = Click {Novo} to clear the bed and start over. / If something is not saved, the app asks first. / Save first if you want to keep your current work.
es Empieza un proyecto vacío = Haz clic en {Novo} para limpiar la cama y empezar de cero. / Si hay algo sin guardar, la app pregunta antes. / Guarda primero si quieres conservar tu trabajo.
zh 开始一个空项目 = 点击 {Novo} 清空打印板，重新开始。 / 如果有未保存的内容，应用会先询问。 / 想保留当前作品，请先保存。
hi खाली प्रोजेक्ट शुरू करता है = बेड खाली करके शुरू से बनाने के लिए {Novo} पर क्लिक करें। / कुछ सहेजा न हो तो ऐप पहले पूछता है। / मौजूदा काम रखना हो तो पहले सहेजें।
k.hi नया शुरू खाली साफ
ar يبدأ مشروعًا فارغًا = انقر {Novo} لإفراغ اللوح والبدء من الصفر. / إذا وُجد شيء غير محفوظ فسيسألك التطبيق أولًا. / احفظ أولًا إن أردت الاحتفاظ بعملك الحالي.
k.ar جديد بدء مسح فارغ
fr Commence un projet vide = Cliquez sur {Novo} pour vider le plateau et partir de zéro. / Si quelque chose n'est pas enregistré, l'app demande avant. / Enregistrez d'abord si vous voulez garder votre travail.
k.fr nouveau commencer vider zéro
bn খালি প্রজেক্ট শুরু করে = বেড খালি করে শুরু থেকে বানাতে {Novo}-এ ক্লিক করুন। / কিছু সেভ করা না থাকলে অ্যাপ আগে জিজ্ঞাসা করে। / বর্তমান কাজ রাখতে চাইলে আগে সেভ করুন।
k.bn নতুন শুরু খালি
ru Начинает пустой проект = Нажмите {Novo}, чтобы очистить стол и начать с нуля. / Если что-то не сохранено, приложение сначала спросит. / Сохраните работу заранее, если она вам нужна.
k.ru новый начать очистить заново
id Memulai proyek kosong = Klik {Novo} untuk mengosongkan meja dan mulai dari nol. / Jika ada yang belum disimpan, aplikasi bertanya dulu. / Simpan dulu jika ingin mempertahankan pekerjaan saat ini.
k.id baru mulai kosongkan nol
# open | [data-act=open], #fname | | Abrir
k abrir arquivo bambu studio makerworld carregar importar stl 3mf obj arrastar open file load import drag archivo cargar importar 打开 文件 导入
pt Abre projeto, STL, 3MF ou OBJ = Clique em {Abrir} e escolha o arquivo. / Também dá para arrastar o arquivo até a área 3D. / Você pode abrir vários de uma vez.
en Opens a project, STL, 3MF or OBJ file = Click {Abrir} and choose the file. / You can also drag the file onto the 3D area. / You can open several at once.
es Abre un proyecto, STL, 3MF u OBJ = Haz clic en {Abrir} y elige el archivo. / También puedes arrastrarlo al área 3D. / Puedes abrir varios a la vez.
zh 打开项目、STL、3MF 或 OBJ 文件 = 点击 {Abrir} 并选择文件。 / 也可以把文件拖到 3D 区域。 / 可以一次打开多个文件。
hi प्रोजेक्ट, STL, 3MF या OBJ फ़ाइल खोलता है = {Abrir} पर क्लिक करके फ़ाइल चुनें। / फ़ाइल को 3D क्षेत्र पर खींचकर भी ला सकते हैं। / एक साथ कई फ़ाइलें खोल सकते हैं।
k.hi खोलें खोलना खोलूँ फ़ाइल आयात लोड
ar يفتح مشروعًا أو ملف STL أو 3MF أو OBJ = انقر {Abrir} واختر الملف. / يمكنك أيضًا سحب الملف إلى المنطقة ثلاثية الأبعاد. / يمكنك فتح عدة ملفات معًا.
k.ar فتح افتح ملف استيراد تحميل سحب
fr Ouvre un projet ou un fichier STL, 3MF ou OBJ = Cliquez sur {Abrir} et choisissez le fichier. / Vous pouvez aussi glisser le fichier sur la zone 3D. / Vous pouvez en ouvrir plusieurs à la fois.
k.fr ouvrir fichier importer charger glisser
bn প্রজেক্ট, STL, 3MF বা OBJ ফাইল খোলে = {Abrir}-এ ক্লিক করে ফাইল বাছুন। / ফাইলটি 3D এলাকায় টেনেও আনতে পারেন। / একসঙ্গে একাধিক ফাইল খোলা যায়।
k.bn খুলুন খোলা খুলব ফাইল আমদানি লোড
ru Открывает проект или файл STL, 3MF, OBJ = Нажмите {Abrir} и выберите файл. / Файл можно и перетащить в область 3D. / Можно открыть сразу несколько.
k.ru открыть файл загрузить импорт перетащить
id Membuka proyek atau file STL, 3MF, OBJ = Klik {Abrir} lalu pilih file. / File juga bisa diseret ke area 3D. / Anda bisa membuka beberapa sekaligus.
k.id buka membuka file impor muat seret
# save | #savebtn, #saveasbtn | | Salvar
k salvar guardar gravar exportar baixar bambu studio imprimir projeto brushforge stl 3mf sobrescrever save export download print slicer project guardar exportar imprimir proyecto 保存 导出 打印 项目
pt Salva a peça em 3MF para imprimir = Clique no disquete, em cima, ou use Ctrl+S. / O app salva em 3MF, que abre no Bambu Studio com cores e peças separadas. / Se o 3MF não guardar algo, como negativos, peças ocultas ou o texto das palavras, o app mostra o que se perde e pergunta. / Terminou? Salve em 3MF. Quer editar depois? Salve em .brushforge, que só abre no BrushForge-3D. / Na setinha ao lado, em {Salvar como}, também há o STL, que guarda só a forma, sem cores.
en Saves the part as 3MF for printing = Click the floppy disk at the top, or use Ctrl+S. / The app saves as 3MF, which opens in Bambu Studio with colors and separate parts. / If 3MF cannot keep something, such as negatives, hidden parts or the text of words, the app shows what is lost and asks. / Done? Save as 3MF. Want to edit later? Save as .brushforge, which only opens in BrushForge-3D. / The small arrow next to it, {Salvar como}, also has STL, which keeps only the shape, no colors.
es Guarda la pieza en 3MF para imprimir = Haz clic en el disquete, arriba, o usa Ctrl+S. / La app guarda en 3MF, que se abre en Bambu Studio con colores y piezas separadas. / Si el 3MF no conserva algo, como negativos, piezas ocultas o el texto de las palabras, la app muestra lo que se pierde y pregunta. / ¿Terminaste? Guarda en 3MF. ¿Quieres editar después? Guarda en .brushforge, que solo se abre en BrushForge-3D. / En la flechita de al lado, {Salvar como}, también está el STL, que guarda solo la forma, sin colores.
zh 将部件保存为 3MF 以供打印 = 点击上方的软盘图标，或按 Ctrl+S。 / 应用会保存为 3MF，可在 Bambu Studio 中打开，保留颜色和独立部件。 / 如果 3MF 无法保留某些内容，例如负体积、隐藏部件或文字内容，应用会列出并询问。 / 已完成？保存为 3MF。以后还要编辑？保存为 .brushforge，只能用 BrushForge-3D 打开。 / 旁边的小箭头 {Salvar como} 中还有 STL，仅保存形状，不含颜色。
hi पार्ट को प्रिंट के लिए 3MF में सहेजता है = ऊपर फ़्लॉपी डिस्क पर क्लिक करें या Ctrl+S दबाएँ। / ऐप 3MF में सहेजता है, जो Bambu Studio में रंगों और अलग पार्ट के साथ खुलता है। / 3MF अगर कुछ नहीं रख सकता, जैसे नेगेटिव, छिपे पार्ट या शब्दों का टेक्स्ट, तो ऐप बताता है कि क्या खोएगा और पूछता है। / काम पूरा हुआ? 3MF में सहेजें। बाद में बदलना है? .brushforge में सहेजें, जो केवल BrushForge-3D में खुलता है। / पास के छोटे तीर {Salvar como} में STL भी है, जिसमें केवल आकृति रहती है, रंग नहीं।
k.hi सहेजें सहेजना सहेजूँ सेव निर्यात प्रिंट प्रोजेक्ट डाउनलोड
ar يحفظ القطعة بصيغة 3MF للطباعة = انقر رمز القرص المرن في الأعلى أو استخدم Ctrl+S. / يحفظ التطبيق بصيغة 3MF التي تُفتح في Bambu Studio مع الألوان والقطع المنفصلة. / إذا كان 3MF لا يحفظ شيئًا، مثل العناصر السالبة أو القطع المخفية أو نص الكلمات، يعرض التطبيق ما سيضيع ويسألك. / انتهيت؟ احفظ بصيغة 3MF. تريد التعديل لاحقًا؟ احفظ بصيغة ‎.brushforge التي تُفتح في BrushForge-3D فقط. / في السهم الصغير بجانبه، {Salvar como}، تجد أيضًا STL الذي يحفظ الشكل فقط بدون ألوان.
k.ar حفظ احفظ أحفظ تصدير طباعة مشروع تنزيل
fr Enregistre la pièce en 3MF pour l'imprimer = Cliquez sur la disquette en haut, ou utilisez Ctrl+S. / L'app enregistre en 3MF, qui s'ouvre dans Bambu Studio avec couleurs et pièces séparées. / Si le 3MF ne peut pas garder quelque chose, comme les négatifs, les pièces masquées ou le texte des mots, l'app montre ce qui se perd et demande. / Terminé ? Enregistrez en 3MF. Envie de modifier plus tard ? Enregistrez en .brushforge, qui ne s'ouvre que dans BrushForge-3D. / La petite flèche à côté, {Salvar como}, propose aussi le STL, qui garde seulement la forme, sans couleurs.
k.fr enregistrer sauvegarder sauver exporter imprimer projet télécharger
bn প্রিন্টের জন্য পার্ট 3MF হিসেবে সেভ করে = উপরে ফ্লপি ডিস্কে ক্লিক করুন, অথবা Ctrl+S চাপুন। / অ্যাপ 3MF হিসেবে সেভ করে, যা Bambu Studio-তে রং ও আলাদা পার্টসহ খোলে। / 3MF কিছু রাখতে না পারলে, যেমন নেগেটিভ, লুকানো পার্ট বা শব্দের লেখা, অ্যাপ দেখায় কী হারাবে এবং জিজ্ঞেস করে। / কাজ শেষ? 3MF হিসেবে সেভ করুন। পরে সম্পাদনা করবেন? .brushforge হিসেবে সেভ করুন, যা শুধু BrushForge-3D-এ খোলে। / পাশের ছোট তীরে, {Salvar como}, STL-ও আছে, যা শুধু আকৃতি রাখে, রং নয়।
k.bn সেভ সংরক্ষণ রপ্তানি প্রিন্ট প্রজেক্ট ডাউনলোড
ru Сохраняет деталь в 3MF для печати = Нажмите дискету вверху или Ctrl+S. / Приложение сохраняет в 3MF, который открывается в Bambu Studio с цветами и отдельными деталями. / Если 3MF не может что-то сохранить, например негативы, скрытые детали или текст слов, приложение покажет, что пропадёт, и спросит. / Закончили? Сохраните в 3MF. Хотите править позже? Сохраните в .brushforge, он открывается только в BrushForge-3D. / В маленькой стрелке рядом, {Salvar como}, есть и STL: он хранит только форму, без цветов.
k.ru сохранить сохранение экспорт печать напечатать проект скачать
id Menyimpan part sebagai 3MF untuk dicetak = Klik ikon disket di atas, atau gunakan Ctrl+S. / Aplikasi menyimpan sebagai 3MF, yang terbuka di Bambu Studio dengan warna dan part terpisah. / Jika 3MF tidak bisa menyimpan sesuatu, seperti negatif, part tersembunyi, atau teks kata, aplikasi menunjukkan yang hilang dan bertanya. / Sudah selesai? Simpan sebagai 3MF. Ingin mengedit nanti? Simpan sebagai .brushforge, yang hanya terbuka di BrushForge-3D. / Panah kecil di sebelahnya, {Salvar como}, juga punya STL, yang hanya menyimpan bentuk, tanpa warna.
k.id simpan menyimpan ekspor cetak mencetak proyek unduh
# center | [data-act=center] | center | Centralizar
k centralizar centro mesa center middle bed centrar medio cama 居中 中心 中间
pt Leva a peça ao centro da mesa = Selecione a peça. / Clique em {Centralizar}, em cima. A altura não muda. / Com várias selecionadas, o grupo vai junto.
en Moves the part to the center of the bed = Select the part. / Click {Centralizar} at the top. The height does not change. / With several selected, the group moves together.
es Lleva la pieza al centro de la cama = Selecciona la pieza. / Haz clic en {Centralizar}, arriba. La altura no cambia. / Con varias seleccionadas, el grupo se mueve junto.
zh 将部件移到打印板中心 = 选择部件。 / 点击上方的 {Centralizar}。高度不变。 / 选择多个时，会一起移动。
hi पार्ट को बेड के बीच में ले जाता है = पार्ट चुनें। / ऊपर {Centralizar} पर क्लिक करें। ऊँचाई नहीं बदलती। / कई चुने हों तो पूरा समूह साथ खिसकता है।
k.hi बीच केंद्र मध्य
ar ينقل القطعة إلى وسط اللوح = حدد القطعة. / انقر {Centralizar} في الأعلى. لا يتغير الارتفاع. / عند تحديد عدة قطع تتحرك المجموعة معًا.
k.ar توسيط وسط منتصف مركز
fr Place la pièce au centre du plateau = Sélectionnez la pièce. / Cliquez sur {Centralizar} en haut. La hauteur ne change pas. / Avec plusieurs pièces sélectionnées, le groupe se déplace ensemble.
k.fr centrer centre milieu plateau
bn পার্টকে বেডের মাঝখানে নেয় = পার্ট নির্বাচন করুন। / উপরে {Centralizar}-এ ক্লিক করুন। উচ্চতা বদলায় না। / একাধিক নির্বাচিত থাকলে পুরো দল একসঙ্গে সরে।
k.bn মাঝখানে মাঝে কেন্দ্র
ru Ставит деталь в центр стола = Выберите деталь. / Нажмите {Centralizar} вверху. Высота не меняется. / Если выбрано несколько деталей, группа двигается вместе.
k.ru центр центрировать середина
id Memindahkan part ke tengah meja = Pilih part. / Klik {Centralizar} di atas. Tingginya tidak berubah. / Jika beberapa dipilih, semuanya pindah bersama.
k.id tengah tengahkan pusat meja
# bed | [data-act=bed] | bed | Pôr na mesa
k mesa encostar descer abaixar flutuando voando zero altura z drop floor floating lower ground cama apoyar bajar flotando 放到打印板 悬空 落下 贴
pt Encosta a peça na mesa (Z = 0) = Selecione a peça que está flutuando ou afundada. / Clique em {Pôr na mesa}, em cima. / Com várias selecionadas, cada uma encosta na mesa por conta própria.
en Rests the part on the bed (Z = 0) = Select the part that is floating or below the bed. / Click {Pôr na mesa} at the top. / With several selected, each one rests on the bed on its own.
es Apoya la pieza en la cama (Z = 0) = Selecciona la pieza que flota o está hundida. / Haz clic en {Pôr na mesa}, arriba. / Con varias seleccionadas, cada una se apoya por su cuenta.
zh 让部件贴在打印板上 (Z = 0) = 选择悬空或低于打印板的部件。 / 点击上方的 {Pôr na mesa}。 / 选择多个时，每个部件各自贴到打印板。
hi पार्ट को बेड पर रखता है (Z = 0) = हवा में तैरता या बेड के नीचे वाला पार्ट चुनें। / ऊपर {Pôr na mesa} पर क्लिक करें। / कई चुने हों तो हर एक अलग से बेड पर टिकता है।
k.hi बेड हवा तैरता नीचे रखें रखना
ar يضع القطعة على اللوح (Z = 0) = حدد القطعة العائمة أو الموجودة أسفل اللوح. / انقر {Pôr na mesa} في الأعلى. / عند تحديد عدة قطع توضع كل واحدة على حدة.
k.ar لوح عائمة تطفو إنزال وضع
fr Pose la pièce sur le plateau (Z = 0) = Sélectionnez la pièce qui flotte ou qui est sous le plateau. / Cliquez sur {Pôr na mesa} en haut. / Avec plusieurs pièces, chacune se pose séparément.
k.fr poser plateau flotte flotter descendre sol
bn পার্টকে বেডের উপর রাখে (Z = 0) = ভাসমান বা বেডের নিচে থাকা পার্টটি নির্বাচন করুন। / উপরে {Pôr na mesa}-এ ক্লিক করুন। / একাধিক নির্বাচিত থাকলে প্রতিটি আলাদাভাবে বেডে বসে।
k.bn বেড ভাসছে ভাসমান নামানো রাখা
ru Ставит деталь на стол (Z = 0) = Выберите деталь, которая висит в воздухе или ниже стола. / Нажмите {Pôr na mesa} вверху. / Если выбрано несколько, каждая встанет на стол отдельно.
k.ru стол висит воздухе опустить поставить
id Meletakkan part di atas meja (Z = 0) = Pilih part yang melayang atau berada di bawah meja. / Klik {Pôr na mesa} di atas. / Jika beberapa dipilih, masing-masing diletakkan sendiri.
k.id meja melayang turunkan taruh lantai
# stack | [data-act=stack] | stack | Empilhar
k empilhar cima topo outra other otra lado lateral encostar colar duas pecas stack top side attach put on two apilar encima lado pegar dos 叠放 上面 侧面 贴合
pt Encosta a segunda peça num lado da primeira = Clique na primeira peça, a que fica parada. / Com Shift apertado, clique na segunda. / Clique em {Empilhar} e escolha o lado: em cima, na frente, à direita... / Clique em outro lado para trocar.
en Puts the second part on a side of the first = Click the first part, the one that stays still. / Hold Shift and click the second one. / Click {Empilhar} and choose the side: top, front, right... / Click another side to change it.
es Apoya la segunda pieza en un lado de la primera = Haz clic en la primera pieza, la que queda quieta. / Con Shift, haz clic en la segunda. / Haz clic en {Empilhar} y elige el lado: arriba, frente, derecha... / Haz clic en otro lado para cambiarlo.
zh 把第二个部件贴到第一个的某一面 = 点击第一个部件（保持不动的那个）。 / 按住 Shift 点击第二个。 / 点击 {Empilhar} 并选择面：顶部、正面、右侧…… / 点击其他面可以更换。
hi दूसरे पार्ट को पहले की किसी तरफ़ रखता है = पहले पार्ट पर क्लिक करें, वह अपनी जगह रहेगा। / Shift दबाकर दूसरे पर क्लिक करें। / {Empilhar} पर क्लिक करके तरफ़ चुनें: ऊपर, सामने, दाएँ... / बदलने के लिए दूसरी तरफ़ पर क्लिक करें।
k.hi ऊपर रखें दूसरे एक तरफ़ चिपकाना सटाना
ar يضع القطعة الثانية على جانب من الأولى = انقر القطعة الأولى، وهي التي تبقى ثابتة. / اضغط Shift مع النقر على الثانية. / انقر {Empilhar} واختر الجانب: أعلى، أمام، يمين... / انقر جانبًا آخر للتغيير.
k.ar تكديس فوق أخرى جانب إلصاق قطعتين
fr Place la 2e pièce sur un côté de la première = Cliquez sur la première pièce, celle qui ne bouge pas. / Maintenez Maj et cliquez sur la deuxième. / Cliquez sur {Empilhar} et choisissez le côté : dessus, face, droite... / Cliquez sur un autre côté pour changer.
k.fr empiler dessus autre côté coller attacher deux
bn দ্বিতীয় পার্ট প্রথমটির এক পাশে রাখে = প্রথম পার্টে ক্লিক করুন, সেটি জায়গায় থাকবে। / Shift চেপে দ্বিতীয়টিতে ক্লিক করুন। / {Empilhar}-এ ক্লিক করে পাশ বাছুন: উপর, সামনে, ডান... / বদলাতে অন্য পাশে ক্লিক করুন।
k.bn উপরে রাখা আরেকটির অন্যটির পাশে লাগানো
ru Ставит вторую деталь на сторону первой = Щёлкните первую деталь, она останется на месте. / Удерживая Shift, щёлкните вторую. / Нажмите {Empilhar} и выберите сторону: сверху, спереди, справа... / Щёлкните другую сторону, чтобы изменить.
k.ru поставить сверху другую сторону приставить прикрепить
id Menaruh part kedua di sisi part pertama = Klik part pertama, yang tetap diam. / Tahan Shift lalu klik part kedua. / Klik {Empilhar} dan pilih sisinya: atas, depan, kanan... / Klik sisi lain untuk mengubahnya.
k.id tumpuk menumpuk atas sisi tempel dua
# hist | #histbtn, #hist | | Histórico
k historico desfazer voltar refazer etapa passo erro errei ctrl z undo redo history step mistake back historial deshacer rehacer paso error 历史 撤销 重做 步骤
pt Lista tudo o que você fez, para voltar atrás = Clique em {Histórico} para abrir ou fechar a lista. / Clique numa etapa para voltar a ela. / Clique no × para apagar só aquela etapa; as outras continuam valendo. / Atalhos: Ctrl+Z desfaz e Ctrl+Y refaz.
en Lists everything you did, so you can go back = Click {Histórico} to open or close the list. / Click a step to go back to it. / Click × to delete only that step; the others still apply. / Shortcuts: Ctrl+Z undoes and Ctrl+Y redoes.
es Lista todo lo que hiciste, para volver atrás = Haz clic en {Histórico} para abrir o cerrar la lista. / Haz clic en un paso para volver a él. / Haz clic en × para borrar solo ese paso; los demás siguen. / Atajos: Ctrl+Z deshace y Ctrl+Y rehace.
zh 列出所有操作，方便返回 = 点击 {Histórico} 打开或关闭列表。 / 点击某一步可返回到该步。 / 点击 × 只删除该步骤，其他步骤仍有效。 / 快捷键：Ctrl+Z 撤销，Ctrl+Y 重做。
hi आपके हर काम की सूची, ताकि लौट सकें = सूची खोलने या बंद करने के लिए {Histórico} पर क्लिक करें। / किसी चरण पर लौटने के लिए उस पर क्लिक करें। / केवल वही चरण मिटाने के लिए × पर क्लिक करें; बाकी बने रहते हैं। / शॉर्टकट: Ctrl+Z पूर्ववत और Ctrl+Y फिर से करता है।
k.hi इतिहास पूर्ववत वापस गलती चरण अनडू
ar يسرد كل ما فعلته لتتمكن من الرجوع = انقر {Histórico} لفتح القائمة أو إغلاقها. / انقر خطوة للعودة إليها. / انقر × لحذف تلك الخطوة فقط، وتبقى الخطوات الأخرى سارية. / اختصارات: Ctrl+Z للتراجع وCtrl+Y للإعادة.
k.ar سجل تراجع التراجع إعادة خطوة خطأ رجوع
fr Liste ce que vous avez fait, pour revenir = Cliquez sur {Histórico} pour ouvrir ou fermer la liste. / Cliquez sur une étape pour y revenir. / Cliquez sur × pour supprimer seulement cette étape ; les autres restent valables. / Raccourcis : Ctrl+Z annule et Ctrl+Y rétablit.
k.fr historique annuler rétablir revenir étape erreur arrière
bn যা করেছেন তার তালিকা, ফেরার জন্য = তালিকা খুলতে বা বন্ধ করতে {Histórico}-এ ক্লিক করুন। / কোনো ধাপে ফিরতে তাতে ক্লিক করুন। / শুধু ওই ধাপ মুছতে ×-এ ক্লিক করুন; বাকিগুলো থাকে। / শর্টকাট: Ctrl+Z বাতিল করে এবং Ctrl+Y আবার করে।
k.bn ইতিহাস বাতিল ফেরা ভুল ধাপ আনডু
ru Список всех действий для возврата назад = Нажмите {Histórico}, чтобы открыть или закрыть список. / Щёлкните шаг, чтобы вернуться к нему. / Щёлкните ×, чтобы удалить только этот шаг; остальные останутся. / Клавиши: Ctrl+Z отменяет, Ctrl+Y повторяет.
k.ru история отменить отмена вернуть повторить шаг ошибка назад
id Daftar semua yang Anda lakukan = Klik {Histórico} untuk membuka atau menutup daftar. / Klik sebuah langkah untuk kembali ke sana. / Klik × untuk menghapus langkah itu saja; yang lain tetap berlaku. / Pintasan: Ctrl+Z membatalkan dan Ctrl+Y mengulangi.
k.id riwayat batal batalkan membatalkan ulangi langkah salah kembali
# update | #updbtn | | Atualizações
k atualizar versao nova update version upgrade actualizar version 更新 版本
pt Verifica se há uma versão nova = Clique em {Atualizações}. O app consulta a internet só nesse momento. / Se houver versão nova, salve o trabalho e clique em {Atualizar agora}. / O botão só aparece no app do Windows; a versão online se atualiza sozinha.
en Checks for a new version = Click {Atualizações}. The app only goes online at that moment. / If there is a new version, save your work and click {Atualizar agora}. / The button only appears in the Windows app; the online version updates itself.
es Comprueba si hay una versión nueva = Haz clic en {Atualizações}. La app solo se conecta en ese momento. / Si hay versión nueva, guarda tu trabajo y haz clic en {Atualizar agora}. / El botón solo aparece en la app de Windows; la versión online se actualiza sola.
zh 检查是否有新版本 = 点击 {Atualizações}。应用只在此时联网。 / 如果有新版本，请先保存，再点击 {Atualizar agora}。 / 此按钮只在 Windows 应用中显示；在线版会自动更新。
hi नया संस्करण जाँचता है = {Atualizações} पर क्लिक करें। ऐप केवल उसी समय इंटरनेट से जुड़ता है। / नया संस्करण हो तो अपना काम सहेजें और {Atualizar agora} पर क्लिक करें। / यह बटन केवल Windows ऐप में है; ऑनलाइन संस्करण अपने आप अपडेट होता है।
k.hi अपडेट संस्करण नया
ar يبحث عن إصدار جديد = انقر {Atualizações}. لا يتصل التطبيق بالإنترنت إلا في تلك اللحظة. / إذا وُجد إصدار جديد فاحفظ عملك وانقر {Atualizar agora}. / يظهر الزر في تطبيق Windows فقط، أما النسخة على الإنترنت فتتحدث تلقائيًا.
k.ar تحديث تحديثات إصدار نسخة جديدة
fr Recherche une nouvelle version = Cliquez sur {Atualizações}. L'app ne va en ligne qu'à ce moment. / S'il y a une nouvelle version, enregistrez votre travail et cliquez sur {Atualizar agora}. / Le bouton n'existe que dans l'app Windows ; la version en ligne se met à jour seule.
k.fr mise à jour version nouvelle actualiser
bn নতুন সংস্করণ আছে কি না দেখে = {Atualizações}-এ ক্লিক করুন। অ্যাপ শুধু তখনই ইন্টারনেটে যায়। / নতুন সংস্করণ থাকলে কাজ সেভ করে {Atualizar agora}-এ ক্লিক করুন। / বোতামটি শুধু Windows অ্যাপে আছে; অনলাইন সংস্করণ নিজেই আপডেট হয়।
k.bn আপডেট সংস্করণ নতুন
ru Проверяет новую версию = Нажмите {Atualizações}. Приложение выходит в интернет только в этот момент. / Если есть новая версия, сохраните работу и нажмите {Atualizar agora}. / Кнопка есть только в приложении для Windows; онлайн-версия обновляется сама.
k.ru обновить обновление версия новая
id Memeriksa versi baru = Klik {Atualizações}. Aplikasi hanya terhubung ke internet saat itu. / Jika ada versi baru, simpan pekerjaan lalu klik {Atualizar agora}. / Tombol ini hanya ada di aplikasi Windows; versi online diperbarui sendiri.
k.id perbarui pembaruan memperbarui versi
loja.pt Como atualizar o app = A Microsoft Store atualiza o app sozinha. / Para verificar na hora, abra a Microsoft Store e procure as atualizações por lá. / Seus arquivos salvos não mudam.
loja.en How to update the app = The Microsoft Store updates the app by itself. / To check right away, open the Microsoft Store and look for updates there. / Your saved files do not change.
loja.es Cómo actualizar la app = Microsoft Store actualiza la app sola. / Para comprobarlo al momento, abre Microsoft Store y busca allí las actualizaciones. / Tus archivos guardados no cambian.
loja.zh 如何更新应用 = Microsoft Store 会自动更新应用。 / 想立即检查，请打开 Microsoft Store 查看更新。 / 您已保存的文件不会改变。
loja.hi ऐप कैसे अपडेट करें = Microsoft Store ऐप को अपने आप अपडेट करता है। / तुरंत जाँचने के लिए Microsoft Store खोलें और वहाँ अपडेट देखें। / आपकी सहेजी फ़ाइलें नहीं बदलतीं।
loja.ar كيفية تحديث التطبيق = يحدّث Microsoft Store التطبيق تلقائيًا. / للتحقق فورًا، افتح Microsoft Store وابحث عن التحديثات هناك. / ملفاتك المحفوظة لا تتغير.
loja.fr Comment mettre à jour l'app = Le Microsoft Store met l'app à jour tout seul. / Pour vérifier tout de suite, ouvrez le Microsoft Store et cherchez-y les mises à jour. / Vos fichiers enregistrés ne changent pas.
loja.bn অ্যাপ কীভাবে আপডেট করবেন = Microsoft Store নিজেই অ্যাপ আপডেট করে। / এখনই দেখতে Microsoft Store খুলে সেখানে আপডেট খুঁজুন। / আপনার সেভ করা ফাইল বদলায় না।
loja.ru Как обновить приложение = Microsoft Store обновляет приложение сам. / Чтобы проверить сразу, откройте Microsoft Store и поищите обновления там. / Сохранённые файлы не меняются.
loja.id Cara memperbarui aplikasi = Microsoft Store memperbarui aplikasi secara otomatis. / Untuk memeriksa sekarang, buka Microsoft Store dan cari pembaruan di sana. / File yang Anda simpan tidak berubah.
# theme | #theme | | 
k escuro claro tema modo noite cor fundo dark light theme mode night oscuro claro tema 深色 浅色 主题
pt Muda entre tela clara e escura = Clique no botão com o sol ou a lua, em cima à direita. / O app lembra a sua escolha.
en Switches between light and dark screen = Click the button with the sun or moon, at the top right. / The app remembers your choice.
es Cambia entre pantalla clara y oscura = Haz clic en el botón del sol o la luna, arriba a la derecha. / La app recuerda tu elección.
zh 切换浅色和深色界面 = 点击右上角的太阳或月亮按钮。 / 应用会记住您的选择。
hi हल्की और गहरी स्क्रीन के बीच बदलता है = ऊपर दाईं ओर सूरज या चाँद वाले बटन पर क्लिक करें। / ऐप आपकी पसंद याद रखता है।
k.hi गहरा हल्का थीम मोड रात डार्क
ar يبدّل بين الشاشة الفاتحة والداكنة = انقر الزر الذي يحمل الشمس أو القمر في أعلى اليمين. / يتذكر التطبيق اختيارك.
k.ar داكن فاتح مظهر وضع ليلي
fr Passe de l'écran clair à l'écran sombre = Cliquez sur le bouton avec le soleil ou la lune, en haut à droite. / L'app retient votre choix.
k.fr sombre clair thème mode nuit fond
bn হালকা ও গাঢ় পর্দার মধ্যে বদলায় = উপরে ডানে সূর্য বা চাঁদের বোতামে ক্লিক করুন। / অ্যাপ আপনার পছন্দ মনে রাখে।
k.bn গাঢ় হালকা থিম মোড রাত ডার্ক
ru Переключает светлую и тёмную тему = Нажмите кнопку с солнцем или луной справа вверху. / Приложение запомнит выбор.
k.ru тёмная светлая тема режим ночь фон
id Beralih antara layar terang dan gelap = Klik tombol bergambar matahari atau bulan di kanan atas. / Aplikasi mengingat pilihan Anda.
k.id gelap terang tema mode malam
# lang | #langbox | | Idioma
k idioma lingua portugues ingles espanhol chines language english spanish idioma ingles 语言 中文 英文
pt Troca o idioma do app = Clique no balão com a bandeira, em cima à direita. Antes da primeira escolha, aparece a lista {Idioma}. / Escolha um dos 10 idiomas. A troca é na hora.
en Changes the app language = Click the balloon with a flag at the top right. Before the first choice, the {Idioma} list is shown. / Choose one of the 10 languages. It changes right away.
es Cambia el idioma de la app = Haz clic en el globo con la bandera, arriba a la derecha. Antes de la primera elección aparece la lista {Idioma}. / Elige uno de los 10 idiomas. El cambio es inmediato.
zh 更改应用语言 = 点击右上角的国旗气泡。首次选择前显示 {Idioma} 列表。 / 从 10 种语言中选择，立即切换。
hi ऐप की भाषा बदलता है = ऊपर दाईं ओर झंडे वाले गुब्बारे पर क्लिक करें। पहली बार चुनने से पहले {Idioma} सूची दिखती है। / भाषा चुनें। बदलाव तुरंत होता है।
k.hi भाषा हिंदी अंग्रेज़ी अनुवाद
ar يغيّر لغة التطبيق = انقر البالون ذا العلم في أعلى اليمين. قبل الاختيار الأول تظهر قائمة {Idioma}. / اختر لغة. يتم التغيير فورًا.
k.ar لغة اللغة عربي عربية إنجليزي ترجمة
fr Change la langue de l'app = Cliquez sur la bulle au drapeau, en haut à droite. Avant le premier choix, la liste {Idioma} est affichée. / Choisissez une langue. Le changement est immédiat.
k.fr langue français anglais traduire
bn অ্যাপের ভাষা বদলায় = উপরে ডানে পতাকার বেলুনে ক্লিক করুন। প্রথমবার বাছার আগে {Idioma} তালিকা দেখা যায়। / একটি ভাষা বাছুন। সঙ্গে সঙ্গে বদলে যায়।
k.bn ভাষা বাংলা ইংরেজি অনুবাদ
ru Меняет язык приложения = Нажмите на облачко с флагом справа вверху. До первого выбора показан список {Idioma}. / Выберите язык. Он изменится сразу.
k.ru язык русский английский перевод
id Mengubah bahasa aplikasi = Klik balon bendera di kanan atas. Sebelum pilihan pertama, daftar {Idioma} ditampilkan. / Pilih bahasa. Tampilan langsung berubah.
k.id bahasa indonesia inggris terjemahan
# select | #tools [data-tool=select] | move | Selecionar | select
k selecionar escolher pegar mover arrastar varias pecas shift select pick move drag several multiple seleccionar elegir mover arrastrar varias 选择 移动 拖动 多个
pt Escolhe e move peças = Clique numa peça para selecionar e arraste para mover. / Segure Shift e clique para selecionar várias. / Duplo clique seleciona só uma parte solta da peça. / Clique direito volta para a última ferramenta usada.
en Picks and moves parts = Click a part to select it, and drag to move it. / Hold Shift and click to select several. / Double-click selects just one loose section. / Right-click goes back to the last tool used.
es Elige y mueve piezas = Haz clic en una pieza para seleccionarla y arrastra para moverla. / Mantén Shift y haz clic para elegir varias. / Doble clic selecciona solo una parte suelta. / El clic derecho vuelve a la última herramienta.
zh 选择和移动部件 = 点击部件选中，拖动即可移动。 / 按住 Shift 点击可选择多个。 / 双击只选择部件中的一个独立部分。 / 右键返回上次使用的工具。
hi पार्ट चुनता और खिसकाता है = पार्ट चुनने के लिए क्लिक करें और खिसकाने के लिए खींचें। / कई चुनने के लिए Shift दबाकर क्लिक करें। / डबल-क्लिक से केवल एक अलग हिस्सा चुना जाता है। / राइट-क्लिक से पिछला टूल लौट आता है।
k.hi चुनें चुनना खिसकाना खींचना कई
ar يحدد القطع ويحركها = انقر قطعة لتحديدها واسحبها لتحريكها. / اضغط Shift مع النقر لتحديد عدة قطع. / النقر المزدوج يحدد جزءًا منفصلًا واحدًا فقط. / النقر الأيمن يعيدك إلى آخر أداة استخدمتها.
k.ar تحديد اختيار تحريك نقل سحب عدة
fr Choisit et déplace les pièces = Cliquez sur une pièce pour la sélectionner et faites-la glisser pour la déplacer. / Maintenez Maj et cliquez pour en sélectionner plusieurs. / Un double-clic sélectionne une seule partie détachée. / Un clic droit revient au dernier outil utilisé.
k.fr sélectionner choisir déplacer glisser plusieurs
bn পার্ট নির্বাচন করে ও সরায় = নির্বাচন করতে পার্টে ক্লিক করুন, সরাতে টানুন। / একাধিক নির্বাচন করতে Shift চেপে ক্লিক করুন। / ডাবল-ক্লিকে শুধু একটি আলগা অংশ নির্বাচন হয়। / রাইট-ক্লিকে আগের টুলে ফেরা যায়।
k.bn নির্বাচন বাছাই সরানো টানা একাধিক
ru Выбирает и двигает детали = Щёлкните деталь, чтобы выбрать её, и перетащите, чтобы сдвинуть. / Удерживая Shift, выберите несколько. / Двойной щелчок выбирает только одну отдельную часть. / Правая кнопка возвращает последний инструмент.
k.ru выбрать выделить двигать переместить перетащить несколько
id Memilih dan memindahkan part = Klik part untuk memilihnya, lalu seret untuk memindahkannya. / Tahan Shift dan klik untuk memilih beberapa. / Klik dua kali memilih satu bagian lepas saja. / Klik kanan kembali ke alat terakhir yang dipakai.
k.id pilih memilih pindah memindahkan geser seret beberapa
# pickarea | #tools [data-tool=rect], #tools [data-tool=outline], #cutcopy | area | Copiar pedaço | rect
k copiar pedaco area marcar selecionar retangulo contorno livre ctrl c v colar parte copy area selection rectangle free form lasso piece section copiar trozo seleccion rectangulo 复制 区域 选区 矩形
pt Copia só um pedaço da peça = Em {Ferramentas}, escolha {Retângulo} ou {Contorno livre} e desenhe em volta do pedaço. / No painel da direita, ajuste o tamanho. Desmarque {Atravessar a peça inteira} para copiar só até uma profundidade. / Clique em {Copiar pedaço}: a cópia aparece ao lado, na mesa, e a peça original não muda. / Ctrl+C guarda o pedaço e Ctrl+V cola quantas vezes quiser. / {Selecionar} volta ao modo normal.
en Copies just a section of the part = In {Ferramentas}, choose {Retângulo} or {Contorno livre} and draw around the section. / Adjust the size in the right panel. Uncheck {Atravessar a peça inteira} to copy only down to a depth. / Click {Copiar pedaço}: the copy appears to the side, on the bed, and the original does not change. / Ctrl+C keeps the section and Ctrl+V pastes it as many times as you like. / {Selecionar} goes back to normal mode.
es Copia solo un trozo de la pieza = En {Ferramentas}, elige {Retângulo} o {Contorno livre} y dibuja alrededor del trozo. / Ajusta el tamaño en el panel derecho. Desmarca {Atravessar a peça inteira} para copiar solo hasta cierta profundidad. / Haz clic en {Copiar pedaço}: la copia aparece al lado, sobre la cama, y la pieza original no cambia. / Ctrl+C guarda el trozo y Ctrl+V lo pega las veces que quieras. / {Selecionar} vuelve al modo normal.
zh 只复制部件的一块 = 在 {Ferramentas} 中选择 {Retângulo} 或 {Contorno livre}，在要复制的部分周围绘制。 / 在右侧面板调整尺寸。取消勾选 {Atravessar a peça inteira} 可只复制到一定深度。 / 点击 {Copiar pedaço}：副本出现在旁边的打印板上，原部件不变。 / Ctrl+C 保留此块，Ctrl+V 可多次粘贴。 / {Selecionar} 返回普通模式。
hi पार्ट का सिर्फ़ एक टुकड़ा कॉपी करता है = {Ferramentas} में {Retângulo} या {Contorno livre} चुनें और टुकड़े के चारों ओर बनाएँ। / दाएँ पैनल में आकार ठीक करें। कुछ गहराई तक ही कॉपी करने के लिए {Atravessar a peça inteira} हटाएँ। / {Copiar pedaço} पर क्लिक करें: कॉपी बगल में बेड पर आती है और मूल पार्ट नहीं बदलता। / Ctrl+C टुकड़ा रखता है और Ctrl+V जितनी बार चाहें चिपकाता है। / {Selecionar} सामान्य मोड पर लौटाता है।
k.hi टुकड़ा कॉपी क्षेत्र आयत चिपकाना
ar ينسخ جزءًا فقط من القطعة = في {Ferramentas} اختر {Retângulo} أو {Contorno livre} وارسم حول الجزء. / اضبط الحجم في اللوحة اليمنى. ألغِ {Atravessar a peça inteira} للنسخ حتى عمق معين فقط. / انقر {Copiar pedaço}: تظهر النسخة بجانبها على السرير ولا تتغير القطعة الأصلية. / Ctrl+C يحتفظ بالجزء وCtrl+V يلصقه بعدد المرات التي تريدها. / {Selecionar} يعيدك إلى الوضع العادي.
k.ar نسخ جزء منطقة مستطيل لصق
fr Copie seulement un morceau de la pièce = Dans {Ferramentas}, choisissez {Retângulo} ou {Contorno livre} et dessinez autour du morceau. / Réglez la taille dans le panneau de droite. Décochez {Atravessar a peça inteira} pour copier jusqu'à une certaine profondeur. / Cliquez sur {Copiar pedaço} : la copie apparaît à côté, sur le plateau, et l'original ne change pas. / Ctrl+C garde le morceau et Ctrl+V le colle autant de fois que vous voulez. / {Selecionar} revient au mode normal.
k.fr copier morceau zone rectangle coller sélection
bn পার্টের শুধু একটি টুকরো কপি করে = {Ferramentas}-এ {Retângulo} বা {Contorno livre} বেছে টুকরোর চারপাশে আঁকুন। / ডান প্যানেলে মাপ ঠিক করুন। নির্দিষ্ট গভীরতা পর্যন্ত কপি করতে {Atravessar a peça inteira} তুলে দিন। / {Copiar pedaço}-এ ক্লিক করুন: কপি পাশে বেডে আসে, মূল পার্ট বদলায় না। / Ctrl+C টুকরোটি রাখে আর Ctrl+V যতবার খুশি পেস্ট করে। / {Selecionar} সাধারণ মোডে ফেরায়।
k.bn টুকরো কপি এলাকা আয়তক্ষেত্র পেস্ট
ru Копирует только кусок детали = В {Ferramentas} выберите {Retângulo} или {Contorno livre} и обведите кусок. / Настройте размер на панели справа. Снимите {Atravessar a peça inteira}, чтобы копировать только до нужной глубины. / Нажмите {Copiar pedaço}: копия появится рядом, на столе, а исходная деталь не изменится. / Ctrl+C запоминает кусок, Ctrl+V вставляет его сколько угодно раз. / {Selecionar} возвращает обычный режим.
k.ru копировать кусок область прямоугольник вставить
id Menyalin satu potongan saja = Di {Ferramentas}, pilih {Retângulo} atau {Contorno livre} lalu gambar di sekitar potongan. / Atur ukurannya di panel kanan. Hapus centang {Atravessar a peça inteira} untuk menyalin sampai kedalaman tertentu saja. / Klik {Copiar pedaço}: salinan muncul di samping, di atas meja, dan part asli tidak berubah. / Ctrl+C menyimpan potongan dan Ctrl+V menempelkannya sebanyak yang Anda mau. / {Selecionar} kembali ke mode biasa.
k.id salin potongan area persegi tempel
# fill | #tools [data-tool=fill] | fill | Balde | fill
k balde pintar colorir cor face lado tinta fill paint bucket color face cubo pintar colorear cara 填充 涂色 颜色 面
pt Pinta uma face com a cor atual = Escolha uma cor na paleta. / Clique em {Balde} e depois na face que quer pintar. / Ajuste o ângulo para a tinta parar antes ou passar das quinas. / Para pintar a peça inteira, selecione-a e clique na cor.
en Paints a face with the current color = Pick a color in the palette. / Click {Balde} and then the face you want to paint. / Adjust the angle so the paint stops at edges or goes past them. / To paint the whole part, select it and click the color.
es Pinta una cara con el color actual = Elige un color en la paleta. / Haz clic en {Balde} y luego en la cara que quieres pintar. / Ajusta el ángulo para que la pintura pare o pase las esquinas. / Para pintar toda la pieza, selecciónala y haz clic en el color.
zh 用当前颜色填充一个面 = 在调色板中选择颜色。 / 点击 {Balde}，再点击要涂的面。 / 调整角度，决定颜色在棱边停止还是越过。 / 要给整个部件上色，选中它再点击颜色。
hi सतह को मौजूदा रंग से रंगता है = पैलेट से रंग चुनें। / {Balde} पर और फिर जिस सतह को रंगना है उस पर क्लिक करें। / कोण बदलें ताकि रंग किनारों पर रुके या आगे जाए। / पूरा पार्ट रंगने के लिए उसे चुनें और रंग पर क्लिक करें।
k.hi भरें भरना रंगना रंगूँ पेंट सतह
ar يلوّن وجهًا باللون الحالي = اختر لونًا من لوحة الألوان. / انقر {Balde} ثم الوجه الذي تريد تلوينه. / اضبط الزاوية ليتوقف اللون عند الحواف أو يتجاوزها. / لتلوين القطعة كلها حددها ثم انقر اللون.
k.ar تعبئة تلوين ألون طلاء لون وجه
fr Peint une face avec la couleur actuelle = Choisissez une couleur dans la palette. / Cliquez sur {Balde}, puis sur la face à peindre. / Réglez l'angle pour que la peinture s'arrête aux arêtes ou les dépasse. / Pour peindre toute la pièce, sélectionnez-la et cliquez sur la couleur.
k.fr remplir peindre peinture colorer face pot
bn বর্তমান রঙে একটি তল রাঙায় = প্যালেট থেকে রং বাছুন। / {Balde}-এ এবং তারপর যে তল রাঙাতে চান তাতে ক্লিক করুন। / কোণ ঠিক করুন যাতে রং কিনারায় থামে বা পেরিয়ে যায়। / পুরো পার্ট রাঙাতে সেটি নির্বাচন করে রঙে ক্লিক করুন।
k.bn ভরাট রাঙানো রং তল পেইন্ট
ru Красит грань текущим цветом = Выберите цвет в палитре. / Нажмите {Balde}, затем грань, которую нужно покрасить. / Настройте угол, чтобы краска останавливалась на рёбрах или шла дальше. / Чтобы покрасить всю деталь, выберите её и щёлкните цвет.
k.ru залить заливка покрасить красить краска грань
id Mewarnai satu sisi dengan warna saat ini = Pilih warna di palet. / Klik {Balde} lalu klik sisi yang ingin diwarnai. / Atur sudut agar warna berhenti di tepi atau melewatinya. / Untuk mewarnai seluruh part, pilih part lalu klik warnanya.
k.id isi mewarnai warnai cat sisi ember
# cut | #tools [data-tool=cut] | brush | Cortar | cut
k cortar corte tesoura separar dividir remover tirar pedaco cut scissors split remove piece slice cortar tijera separar quitar trozo 切割 剪 分开 去除
pt Corta ou separa pedaços da peça = Clique em {Cortar} e escolha um dos modos em cima. / {Tesoura}: tira por onde você passa. / {Dividir}: separa em duas com uma linha. / {Área}: recorta um contorno. / {Plano}: fatia reto, por X, Y ou Z. / Se houver peças selecionadas, só elas são cortadas.
en Cuts or separates pieces of the part = Click {Cortar} and choose one of the modes at the top. / {Tesoura}: removes where you pass. / {Dividir}: splits in two along a line. / {Área}: cuts out an outline. / {Plano}: straight slice along X, Y or Z. / If parts are selected, only those are cut.
es Corta o separa trozos de la pieza = Haz clic en {Cortar} y elige un modo arriba. / {Tesoura}: quita por donde pasas. / {Dividir}: separa en dos con una línea. / {Área}: recorta un contorno. / {Plano}: corte recto por X, Y o Z. / Si hay piezas seleccionadas, solo se cortan esas.
zh 切割或分离部件 = 点击 {Cortar}，在上方选择模式。 / {Tesoura}：去除经过的地方。 / {Dividir}：沿线分成两半。 / {Área}：按轮廓切出。 / {Plano}：沿 X、Y 或 Z 直切。 / 如果选中了部件，只切割选中的。
hi पार्ट से टुकड़े काटता या अलग करता है = {Cortar} पर क्लिक करके ऊपर कोई तरीका चुनें। / {Tesoura}: जहाँ से गुज़रें वहाँ से हटाता है। / {Dividir}: रेखा के साथ दो भाग करता है। / {Área}: रूपरेखा काटता है। / {Plano}: X, Y या Z पर सीधी कटाई। / पार्ट चुने हों तो केवल वही कटते हैं।
k.hi काटें काटना काटूँ कटाई अलग हटाना टुकड़ा
ar يقص القطعة أو يفصل أجزاء منها = انقر {Cortar} واختر أحد الأوضاع في الأعلى. / {Tesoura}: يزيل حيث تمر. / {Dividir}: يقسم إلى اثنين على طول خط. / {Área}: يقص محيطًا. / {Plano}: قص مستقيم على X أو Y أو Z. / إذا حُددت قطع فلن يُقص غيرها.
k.ar قص أقص قطع فصل إزالة جزء
fr Coupe ou sépare des morceaux de la pièce = Cliquez sur {Cortar} et choisissez un des modes en haut. / {Tesoura} : enlève là où vous passez. / {Dividir} : sépare en deux selon une ligne. / {Área} : découpe un contour. / {Plano} : coupe droite selon X, Y ou Z. / Si des pièces sont sélectionnées, seules celles-ci sont coupées.
k.fr couper coupe découper séparer enlever morceau
bn পার্ট থেকে টুকরো কাটে বা আলাদা করে = {Cortar}-এ ক্লিক করে উপরে একটি মোড বাছুন। / {Tesoura}: যেখান দিয়ে যান সেখান থেকে সরায়। / {Dividir}: রেখা বরাবর দুই ভাগ করে। / {Área}: একটি রূপরেখা কাটে। / {Plano}: X, Y বা Z বরাবর সোজা কাটা। / পার্ট নির্বাচিত থাকলে শুধু সেগুলোই কাটে।
k.bn কাটা কাটুন কাটব আলাদা সরানো টুকরো
ru Режет деталь или отделяет куски = Нажмите {Cortar} и выберите режим вверху. / {Tesoura}: убирает там, где вы проводите. / {Dividir}: делит надвое по линии. / {Área}: вырезает контур. / {Plano}: прямой срез по X, Y или Z. / Если детали выбраны, режутся только они.
k.ru резать разрезать отрезать вырезать разделить убрать кусок
id Memotong atau memisahkan bagian part = Klik {Cortar} dan pilih salah satu mode di atas. / {Tesoura}: membuang bagian yang Anda lewati. / {Dividir}: membelah dua mengikuti garis. / {Área}: memotong sebuah kontur. / {Plano}: irisan lurus pada X, Y, atau Z. / Jika ada part yang dipilih, hanya itu yang dipotong.
k.id potong memotong iris pisahkan buang
# draw | #tools [data-tool=draw] | draw | Desenhar | draw
k desenhar desenho linha riscar lapis mao livre draw line pencil sketch freehand dibujar linea lapiz 绘制 画 线条
pt Desenha linhas 3D a partir de uma peça = Clique em {Desenhar}. A vista muda para cima. / Comece em cima da peça e arraste para fora. / A linha sai com a mesma altura da peça naquele ponto. / Segure Shift para fazer linha reta.
en Draws 3D lines starting from a part = Click {Desenhar}. The view changes to the top. / Start on the part and drag outwards. / The line has the same height as the part at that point. / Hold Shift for a straight line.
es Dibuja líneas 3D a partir de una pieza = Haz clic en {Desenhar}. La vista cambia a la de arriba. / Empieza sobre la pieza y arrastra hacia afuera. / La línea sale con la misma altura de la pieza en ese punto. / Mantén Shift para una línea recta.
zh 从部件开始绘制 3D 线条 = 点击 {Desenhar}，视图会切换到顶部。 / 从部件上开始，向外拖动。 / 线条高度与该处部件相同。 / 按住 Shift 可画直线。
hi पार्ट से शुरू होकर 3D रेखाएँ बनाता है = {Desenhar} पर क्लिक करें। दृश्य ऊपर से हो जाता है। / पार्ट पर शुरू करें और बाहर की ओर खींचें। / रेखा की ऊँचाई उस जगह पार्ट जितनी होती है। / सीधी रेखा के लिए Shift दबाए रखें।
k.hi बनाएँ चित्र ड्रॉ रेखा पेंसिल
ar يرسم خطوطًا ثلاثية الأبعاد من القطعة = انقر {Desenhar}. ينتقل العرض إلى الأعلى. / ابدأ فوق القطعة واسحب إلى الخارج. / يكون ارتفاع الخط مثل ارتفاع القطعة عند تلك النقطة. / اضغط Shift لرسم خط مستقيم.
k.ar رسم أرسم خط قلم
fr Dessine des traits 3D depuis une pièce = Cliquez sur {Desenhar}. La vue passe au-dessus. / Commencez sur la pièce et tirez vers l'extérieur. / Le trait a la même hauteur que la pièce à cet endroit. / Maintenez Maj pour une ligne droite.
k.fr dessiner dessin trait tracer crayon main levée
bn পার্ট থেকে শুরু করে 3D রেখা আঁকে = {Desenhar}-এ ক্লিক করুন। দৃশ্য উপর থেকে হয়ে যায়। / পার্টের উপর শুরু করে বাইরে টানুন। / রেখার উচ্চতা সেখানে পার্টের সমান হয়। / সোজা রেখার জন্য Shift চেপে রাখুন।
k.bn আঁকা আঁকব আঁকুন রেখা পেনসিল
ru Рисует 3D-линии от детали = Нажмите {Desenhar}. Вид сменится на вид сверху. / Начните на детали и ведите наружу. / Высота линии такая же, как у детали в этой точке. / Удерживайте Shift для прямой линии.
k.ru рисовать нарисовать линия карандаш
id Menggambar garis 3D mulai dari sebuah part = Klik {Desenhar}. Tampilan berubah menjadi dari atas. / Mulai di atas part lalu seret ke luar. / Garis setinggi part di titik itu. / Tahan Shift untuk garis lurus.
k.id gambar menggambar garis pensil coret
# text | #tools [data-tool=text] | words | Palavras | text
k palavra texto escrever nome letra lateral frente escrita fonte numero word text write name letter label font number palabra texto escribir nombre letra 文字 文本 写 名字 字母
pt Escreve texto em qualquer face da peça = Clique em {Palavras}, em Ferramentas. / Digite o texto e escolha fonte, tamanho e profundidade. / Clique no lugar da peça onde quer o texto, inclusive nas laterais. / Para mudar depois, selecione a palavra e edite no painel da direita. / Marque {Negativo} para gravar para dentro.
en Writes text on any face of the part = Click {Palavras}, in Tools. / Type the text and choose font, size and depth. / Click the spot on the part where you want it, sides included. / To change it later, select the word and edit it in the right panel. / Check {Negativo} to engrave it.
es Escribe texto en cualquier cara de la pieza = Haz clic en {Palavras}, en Herramientas. / Escribe el texto y elige fuente, tamaño y profundidad. / Haz clic en el lugar de la pieza donde lo quieres, también en los lados. / Para cambiarlo, selecciona la palabra y edítala en el panel derecho. / Marca {Negativo} para grabarlo hacia adentro.
zh 在部件的任意面上写文字 = 点击工具中的 {Palavras}。 / 输入文字，选择字体、大小和深度。 / 点击部件上要放文字的位置，侧面也可以。 / 之后要修改，选中文字并在右侧面板编辑。 / 勾选 {Negativo} 可向内雕刻。
hi पार्ट की किसी भी सतह पर पाठ लिखता है = टूल में {Palavras} पर क्लिक करें। / पाठ लिखें और फ़ॉन्ट, आकार और गहराई चुनें। / पार्ट पर मनचाही जगह क्लिक करें, बगल की सतह भी चलेगी। / बाद में बदलने के लिए शब्द चुनें और दाएँ पैनल में बदलें। / खोदने के लिए {Negativo} चालू करें।
k.hi पाठ शब्द लिखें लिखना लिखूँ नाम अक्षर
ar يكتب نصًا على أي وجه من القطعة = انقر {Palavras} ضمن الأدوات. / اكتب النص واختر الخط والحجم والعمق. / انقر المكان الذي تريده على القطعة، بما في ذلك الجوانب. / لتغييره لاحقًا حدد الكلمة وعدّلها في اللوحة اليمنى. / فعّل {Negativo} لنقشه.
k.ar نص كلمة كلمات كتابة أكتب اسم حروف
fr Écrit un texte sur une face de la pièce = Cliquez sur {Palavras}, dans les outils. / Saisissez le texte et choisissez la police, la taille et la profondeur. / Cliquez sur la pièce à l'endroit voulu, même sur les côtés. / Pour le modifier ensuite, sélectionnez le mot et changez-le dans le panneau de droite. / Cochez {Negativo} pour le graver.
k.fr texte mot écrire nom lettre écriture police
bn পার্টের যেকোনো তলে লেখা বসায় = টুলে {Palavras}-এ ক্লিক করুন। / লিখুন এবং ফন্ট, মাপ ও গভীরতা বাছুন। / পার্টের যেখানে চান সেখানে ক্লিক করুন, পাশের তলেও হয়। / পরে বদলাতে শব্দটি নির্বাচন করে ডান প্যানেলে সম্পাদনা করুন। / খোদাই করতে {Negativo} চালু করুন।
k.bn লেখা লিখব লিখতে শব্দ নাম অক্ষর
ru Пишет текст на любой грани детали = Нажмите {Palavras} в инструментах. / Введите текст и выберите шрифт, размер и глубину. / Щёлкните нужное место на детали, можно и сбоку. / Чтобы изменить позже, выберите слово и правьте его на панели справа. / Включите {Negativo}, чтобы выгравировать.
k.ru текст слово написать надпись имя буквы писать
id Menulis teks di sisi mana pun pada part = Klik {Palavras} di bagian alat. / Ketik teks lalu pilih font, ukuran, dan kedalaman. / Klik tempat yang diinginkan pada part, termasuk sisi samping. / Untuk mengubahnya nanti, pilih kata itu dan edit di panel kanan. / Centang {Negativo} untuk mengukirnya.
k.id teks kata tulis menulis tulisan nama huruf
# measure | #tools [data-tool=measure] | measure | Régua | measure
k medir regua distancia tamanho mm quanto measure ruler distance length how long medir regla distancia 测量 尺 距离
pt Mede a distância entre dois pontos = Clique em {Régua}. / Clique no primeiro ponto e depois no segundo. / A distância em mm aparece em cima. Um novo clique começa outra medida.
en Measures the distance between two points = Click {Régua}. / Click the first point and then the second. / The distance in mm appears at the top. Another click starts a new one.
es Mide la distancia entre dos puntos = Haz clic en {Régua}. / Haz clic en el primer punto y luego en el segundo. / La distancia en mm aparece arriba. Otro clic empieza una nueva medida.
zh 测量两点之间的距离 = 点击 {Régua}。 / 先点击第一个点，再点击第二个点。 / 距离（mm）显示在上方。再次点击开始新的测量。
hi दो बिंदुओं के बीच की दूरी मापता है = {Régua} पर क्लिक करें। / पहले बिंदु पर और फिर दूसरे पर क्लिक करें। / दूरी ऊपर मिमी में दिखती है। एक और क्लिक से नई माप शुरू होती है।
k.hi मापना मापूँ दूरी रूलर लंबाई
ar يقيس المسافة بين نقطتين = انقر {Régua}. / انقر النقطة الأولى ثم الثانية. / تظهر المسافة بالمليمتر في الأعلى. نقرة أخرى تبدأ قياسًا جديدًا.
k.ar قياس أقيس مسطرة مسافة طول
fr Mesure la distance entre deux points = Cliquez sur {Régua}. / Cliquez sur le premier point, puis sur le deuxième. / La distance en mm s'affiche en haut. Un autre clic recommence.
k.fr mesurer mesure règle distance longueur
bn দুই বিন্দুর মধ্যের দূরত্ব মাপে = {Régua}-এ ক্লিক করুন। / প্রথম বিন্দুতে, তারপর দ্বিতীয়টিতে ক্লিক করুন। / উপরে মিমি-তে দূরত্ব দেখা যায়। আরেক ক্লিকে নতুন মাপ শুরু হয়।
k.bn মাপা মাপব দূরত্ব রুলার দৈর্ঘ্য
ru Измеряет расстояние между двумя точками = Нажмите {Régua}. / Щёлкните первую точку, затем вторую. / Расстояние в мм появится вверху. Ещё один щелчок начнёт заново.
k.ru измерить линейка расстояние длина
id Mengukur jarak antara dua titik = Klik {Régua}. / Klik titik pertama lalu titik kedua. / Jarak dalam mm muncul di atas. Klik lagi untuk mengukur ulang.
k.id ukur mengukur jarak penggaris panjang
# gmove | [data-help="gizmo:translate"] | move | Mover | select
k mover setas posicao levantar subir move arrows lift raise position mover flechas subir 移动 箭头 抬高
pt Mostra setas para mover a peça = Selecione a peça e clique em {Mover}. / Arraste uma seta: vermelha é X, verde é Y e azul é a altura (Z).
en Shows arrows to move the part = Select the part and click {Mover}. / Drag an arrow: red is X, green is Y and blue is height (Z).
es Muestra flechas para mover la pieza = Selecciona la pieza y haz clic en {Mover}. / Arrastra una flecha: roja es X, verde es Y y azul es la altura (Z).
zh 显示用于移动部件的箭头 = 选择部件并点击 {Mover}。 / 拖动箭头：红色为 X，绿色为 Y，蓝色为高度 (Z)。
hi पार्ट खिसकाने के तीर दिखाता है = पार्ट चुनें और {Mover} पर क्लिक करें। / तीर खींचें: लाल X, हरा Y और नीला ऊँचाई (Z) है।
k.hi खिसकाना तीर उठाना
ar يُظهر أسهمًا لتحريك القطعة = حدد القطعة وانقر {Mover}. / اسحب سهمًا: الأحمر لـ X والأخضر لـ Y والأزرق للارتفاع (Z).
k.ar تحريك أسهم رفع نقل
fr Affiche des flèches pour déplacer la pièce = Sélectionnez la pièce et cliquez sur {Mover}. / Tirez une flèche : rouge pour X, vert pour Y et bleu pour la hauteur (Z).
k.fr déplacer flèches lever monter bouger
bn পার্ট সরানোর তীর দেখায় = পার্ট নির্বাচন করে {Mover}-এ ক্লিক করুন। / একটি তীর টানুন: লাল X, সবুজ Y এবং নীল উচ্চতা (Z)।
k.bn সরানো তীর তোলা
ru Показывает стрелки для перемещения = Выберите деталь и нажмите {Mover}. / Тяните стрелку: красная — X, зелёная — Y, синяя — высота (Z).
k.ru двигать стрелки поднять переместить
id Menampilkan panah untuk memindahkan part = Pilih part lalu klik {Mover}. / Seret panah: merah untuk X, hijau untuk Y, dan biru untuk tinggi (Z).
k.id pindah memindahkan panah angkat naik
# grotate | [data-help="gizmo:rotate"] | rotate | Girar | select
k girar rodar virar inclinar rotate turn spin tilt girar rotar voltear 旋转 转动 倾斜
pt Mostra anéis para girar a peça = Selecione a peça e clique em {Girar}. / Arraste um dos anéis coloridos. / Para um giro exato, use {Girar} no painel da direita, com os graus.
en Shows rings to rotate the part = Select the part and click {Girar}. / Drag one of the colored rings. / For an exact turn, use {Girar} in the right panel, with the degrees.
es Muestra anillos para girar la pieza = Selecciona la pieza y haz clic en {Girar}. / Arrastra uno de los anillos de color. / Para un giro exacto, usa {Girar} en el panel derecho, con los grados.
zh 显示用于旋转部件的圆环 = 选择部件并点击 {Girar}。 / 拖动彩色圆环。 / 要精确旋转，请在右侧面板的 {Girar} 中输入角度。
hi पार्ट घुमाने के छल्ले दिखाता है = पार्ट चुनें और {Girar} पर क्लिक करें। / किसी रंगीन छल्ले को खींचें। / सटीक घुमाव के लिए दाएँ पैनल में {Girar} में डिग्री लिखें।
k.hi घुमाना घुमाऊँ मोड़ना झुकाना
ar يُظهر حلقات لتدوير القطعة = حدد القطعة وانقر {Girar}. / اسحب إحدى الحلقات الملونة. / لتدوير دقيق استخدم {Girar} في اللوحة اليمنى مع الدرجات.
k.ar تدوير أدور دوران إمالة
fr Affiche des anneaux pour pivoter la pièce = Sélectionnez la pièce et cliquez sur {Girar}. / Tirez un des anneaux colorés. / Pour un angle exact, utilisez {Girar} dans le panneau de droite, avec les degrés.
k.fr pivoter tourner rotation incliner
bn পার্ট ঘোরানোর রিং দেখায় = পার্ট নির্বাচন করে {Girar}-এ ক্লিক করুন। / একটি রঙিন রিং টানুন। / নিখুঁত ঘোরানোর জন্য ডান প্যানেলের {Girar}-এ ডিগ্রি লিখুন।
k.bn ঘোরানো ঘোরাব কাত
ru Показывает кольца для вращения = Выберите деталь и нажмите {Girar}. / Тяните одно из цветных колец. / Для точного поворота используйте {Girar} на панели справа и укажите градусы.
k.ru вращать повернуть поворот наклонить
id Menampilkan cincin untuk memutar part = Pilih part lalu klik {Girar}. / Seret salah satu cincin berwarna. / Untuk putaran tepat, gunakan {Girar} di panel kanan dengan derajatnya.
k.id putar memutar rotasi miring
# gscale | [data-help="gizmo:scale"] | scale | Escalar | select
k escalar tamanho aumentar diminuir maior menor esticar scale resize bigger smaller stretch size agrandar achicar tamano estirar 缩放 放大 缩小 大小
pt Mostra alças para mudar o tamanho = Selecione a peça e clique em {Escalar}. / Arraste uma alça para esticar ou encolher. / Para um tamanho exato em mm, use {Dimensões} no painel da direita.
en Shows handles to resize the part = Select the part and click {Escalar}. / Drag a handle to stretch or shrink it. / For an exact size in mm, use {Dimensões} in the right panel.
es Muestra controles para cambiar el tamaño = Selecciona la pieza y haz clic en {Escalar}. / Arrastra un control para estirar o encoger. / Para un tamaño exacto en mm, usa {Dimensões} en el panel derecho.
zh 显示用于调整大小的手柄 = 选择部件并点击 {Escalar}。 / 拖动手柄进行拉伸或缩小。 / 要精确尺寸（mm），请用右侧面板的 {Dimensões}。
hi आकार बदलने के हैंडल दिखाता है = पार्ट चुनें और {Escalar} पर क्लिक करें। / फैलाने या छोटा करने के लिए हैंडल खींचें। / मिमी में सटीक आकार के लिए दाएँ पैनल में {Dimensões} का उपयोग करें।
k.hi आकार बड़ा छोटा फैलाना
ar يُظهر مقابض لتغيير حجم القطعة = حدد القطعة وانقر {Escalar}. / اسحب مقبضًا للتمديد أو التصغير. / لحجم دقيق بالمليمتر استخدم {Dimensões} في اللوحة اليمنى.
k.ar تحجيم تكبير تصغير تمديد
fr Affiche des poignées pour redimensionner = Sélectionnez la pièce et cliquez sur {Escalar}. / Tirez une poignée pour étirer ou réduire. / Pour une taille exacte en mm, utilisez {Dimensões} dans le panneau de droite.
k.fr redimensionner agrandir réduire étirer taille
bn মাপ বদলানোর হাতল দেখায় = পার্ট নির্বাচন করে {Escalar}-এ ক্লিক করুন। / বড় বা ছোট করতে হাতল টানুন। / মিমি-তে নিখুঁত মাপের জন্য ডান প্যানেলে {Dimensões} ব্যবহার করুন।
k.bn মাপ বড় ছোট স্কেল
ru Показывает ручки для изменения размера = Выберите деталь и нажмите {Escalar}. / Тяните ручку, чтобы растянуть или сжать. / Для точного размера в мм используйте {Dimensões} на панели справа.
k.ru масштаб увеличить уменьшить растянуть
id Menampilkan pegangan untuk mengubah ukuran = Pilih part lalu klik {Escalar}. / Seret pegangan untuk meregangkan atau mengecilkan. / Untuk ukuran tepat dalam mm, gunakan {Dimensões} di panel kanan.
k.id skala besarkan memperbesar kecilkan memperkecil regangkan
# snap | [data-help=snap] | | Encaixe (1 mm / 15°) | select
k encaixe grade alinhar snap grid align ajuste cuadricula 吸附 网格 对齐
pt Move de 1 em 1 mm e gira de 15 em 15° = Deixe marcado para posicionar com precisão. / Desmarque para mover e girar livremente.
en Moves in 1 mm and rotates in 15° steps = Keep it checked for precise placement. / Uncheck it to move and rotate freely.
es Mueve de 1 en 1 mm y gira de 15 en 15° = Déjalo marcado para colocar con precisión. / Desmárcalo para mover y girar libremente.
zh 每次移动 1 mm，旋转 15° = 勾选可精确定位。 / 取消勾选可自由移动和旋转。
hi 1 मिमी और 15° के कदमों में चलता है = सटीक जगह रखने के लिए चालू रखें। / खुलकर खिसकाने और घुमाने के लिए बंद करें।
k.hi स्नैप ग्रिड सीध सटीक
ar يحرك بخطوة 1 مم ويدور بخطوة 15° = أبقه مفعّلًا للوضع الدقيق. / عطّله للتحريك والتدوير بحرية.
k.ar التقاط شبكة محاذاة دقة
fr Déplace par 1 mm et pivote par 15° = Laissez coché pour un placement précis. / Décochez pour déplacer et pivoter librement.
k.fr aimantation grille aligner précis
bn 1 মিমি ও 15° ধাপে নড়ায় = নিখুঁত বসানোর জন্য চালু রাখুন। / স্বাধীনভাবে সরাতে ও ঘোরাতে বন্ধ করুন।
k.bn স্ন্যাপ গ্রিড সারিবদ্ধ
ru Двигает по 1 мм и вращает по 15° = Оставьте включённым для точной расстановки. / Выключите, чтобы двигать и вращать свободно.
k.ru привязка сетка выровнять точно
id Bergerak per 1 mm dan berputar per 15° = Biarkan tercentang untuk penempatan yang tepat. / Hapus centang untuk memindah dan memutar bebas.
k.id snap kisi sejajar presisi
# angle | [data-help=angle] | fill | Para em quinas de | fill
k angulo quina borda balde angle edge angulo esquina 角度 棱边
pt Ângulo de quina em que a tinta para = Valor baixo pinta só a face plana. / Valor alto deixa a tinta passar por curvas e quinas. / 180° pinta a peça inteira.
en Edge angle where the paint stops = A low value paints only the flat face. / A high value lets the paint go around curves and edges. / 180° paints the whole part.
es Ángulo de esquina donde para la pintura = Un valor bajo pinta solo la cara plana. / Un valor alto deja pasar la pintura por curvas y esquinas. / 180° pinta toda la pieza.
zh 颜色停止的棱边角度 = 数值小只涂平面。 / 数值大时颜色会越过曲面和棱边。 / 180° 涂满整个部件。
hi किनारे का कोण जहाँ रंग रुकता है = कम मान केवल सपाट सतह रंगता है। / ज़्यादा मान रंग को मोड़ों और किनारों से आगे जाने देता है। / 180° पूरा पार्ट रंगता है।
k.hi कोण किनारा
ar زاوية الحافة التي يتوقف عندها اللون = القيمة المنخفضة تلوّن الوجه المسطح فقط. / القيمة العالية تجعل اللون يتجاوز المنحنيات والحواف. / 180° تلوّن القطعة كلها.
k.ar زاوية حافة حواف
fr Angle d'arête où la peinture s'arrête = Une valeur basse ne peint que la face plane. / Une valeur haute laisse la peinture suivre courbes et arêtes. / 180° peint toute la pièce.
k.fr angle arête bord
bn কিনারার যে কোণে রং থামে = কম মান শুধু সমতল তল রাঙায়। / বেশি মানে রং বাঁক ও কিনারা পেরিয়ে যায়। / 180° পুরো পার্ট রাঙায়।
k.bn কোণ কিনারা
ru Угол ребра, на котором краска остановится = При малом значении красится только плоская грань. / При большом краска переходит через изгибы и рёбра. / 180° красит всю деталь.
k.ru угол ребро край
id Sudut tepi tempat warna berhenti = Nilai rendah hanya mewarnai sisi datar. / Nilai tinggi membuat warna melewati lengkungan dan tepi. / 180° mewarnai seluruh part.
k.id sudut tepi
# brush | [data-help="cutMode:brush"] | brush | Tesoura | cut:brush
k tesoura cortar passar canaleta scissors groove tijera ranura 剪刀 槽
pt Tira material por onde você passa = Clique em {Cortar} e em {Tesoura}. / Escolha o diâmetro do corte. / Passe por cima do que quer tirar, segurando o botão do mouse. Shift faz linha reta.
en Removes material where you pass = Click {Cortar} and then {Tesoura}. / Choose the cut diameter. / Hold the mouse button and pass over what you want to remove. Shift makes a straight line.
es Quita material por donde pasas = Haz clic en {Cortar} y en {Tesoura}. / Elige el diámetro del corte. / Pasa por encima de lo que quieres quitar con el botón del ratón apretado. Shift hace línea recta.
zh 去除经过之处的材料 = 点击 {Cortar}，再点击 {Tesoura}。 / 选择切割直径。 / 按住鼠标划过要去除的部分。按住 Shift 画直线。
hi जहाँ से गुज़रें वहाँ से सामग्री हटाता है = {Cortar} और फिर {Tesoura} पर क्लिक करें। / कटाई का व्यास चुनें। / माउस बटन दबाकर जो हटाना है उस पर घुमाएँ। Shift सीधी रेखा बनाता है।
k.hi कैंची नाली
ar يزيل المادة حيث تمر = انقر {Cortar} ثم {Tesoura}. / اختر قطر القص. / اضغط زر الفأرة ومرّر فوق ما تريد إزالته. Shift يرسم خطًا مستقيمًا.
k.ar مقص أخدود
fr Enlève la matière là où vous passez = Cliquez sur {Cortar} puis sur {Tesoura}. / Choisissez le diamètre de la coupe. / Gardez le bouton de la souris enfoncé et passez sur ce que vous voulez enlever. Maj fait une ligne droite.
k.fr ciseaux rainure passer
bn যেখান দিয়ে যান সেখান থেকে উপাদান সরায় = {Cortar}-এ, তারপর {Tesoura}-এ ক্লিক করুন। / কাটার ব্যাস বাছুন। / মাউস বোতাম চেপে যা সরাতে চান তার উপর টানুন। Shift সোজা রেখা করে।
k.bn কাঁচি খাঁজ
ru Убирает материал там, где вы проводите = Нажмите {Cortar}, затем {Tesoura}. / Выберите диаметр выреза. / Удерживая кнопку мыши, проведите по тому, что нужно убрать. Shift даёт прямую линию.
k.ru ножницы канавка провести
id Membuang material yang Anda lewati = Klik {Cortar} lalu {Tesoura}. / Pilih diameter potongan. / Tahan tombol mouse dan lewati bagian yang ingin dibuang. Shift membuat garis lurus.
k.id gunting alur
# split | [data-help="cutMode:free"] | split | Dividir | cut:free
k dividir metade meio cortar cut duas partes separar split half two dividir mitad dos 分割 一半 两半
pt Separa a peça em duas com uma linha = Clique em {Cortar} e em {Dividir}. / Desenhe uma linha que atravesse a peça de um lado ao outro. / Cada lado vira uma peça que você pode mover ou apagar.
en Splits the part in two with a line = Click {Cortar} and then {Dividir}. / Draw a line across the part, from one side to the other. / Each side becomes a part you can move or delete.
es Separa la pieza en dos con una línea = Haz clic en {Cortar} y en {Dividir}. / Dibuja una línea que cruce la pieza de lado a lado. / Cada lado se vuelve una pieza que puedes mover o borrar.
zh 用一条线把部件分成两半 = 点击 {Cortar}，再点击 {Dividir}。 / 画一条横穿部件的线。 / 每一侧成为可移动或删除的独立部件。
hi रेखा से पार्ट के दो भाग करता है = {Cortar} और फिर {Dividir} पर क्लिक करें। / पार्ट के आर-पार एक तरफ़ से दूसरी तरफ़ रेखा खींचें। / हर भाग एक पार्ट बनता है जिसे खिसका या मिटा सकते हैं।
k.hi आधा दो भाग बाँटना
ar يقسم القطعة إلى اثنتين بخط = انقر {Cortar} ثم {Dividir}. / ارسم خطًا عبر القطعة من جانب إلى آخر. / يصبح كل جانب قطعة يمكنك تحريكها أو حذفها.
k.ar تقسيم أقسم نصف نصفين
fr Sépare la pièce en deux avec une ligne = Cliquez sur {Cortar} puis sur {Dividir}. / Tracez une ligne à travers la pièce, d'un côté à l'autre. / Chaque côté devient une pièce à déplacer ou à supprimer.
k.fr diviser couper moitié deux séparer milieu
bn রেখা দিয়ে পার্ট দুই ভাগ করে = {Cortar}-এ, তারপর {Dividir}-এ ক্লিক করুন। / পার্টের এক পাশ থেকে অন্য পাশ পর্যন্ত রেখা টানুন। / প্রতিটি ভাগ একটি পার্ট হয়, যা সরানো বা মোছা যায়।
k.bn অর্ধেক দুই ভাগ
ru Делит деталь надвое линией = Нажмите {Cortar}, затем {Dividir}. / Проведите линию через деталь от края до края. / Каждая половина станет деталью, которую можно сдвинуть или удалить.
k.ru разделить половина пополам надвое
id Membelah part menjadi dua dengan garis = Klik {Cortar} lalu {Dividir}. / Tarik garis melintasi part, dari satu sisi ke sisi lain. / Setiap sisi menjadi part yang bisa dipindah atau dihapus.
k.id belah membelah setengah dua bagi
# area | [data-help="cutMode:piece"], #cutbox | area | Área | cut:piece
k area recortar contorno janela buraco pedaco area outline cut out window area recortar contorno ventana 区域 轮廓 挖
pt Recorta um contorno desenhado por você = Clique em {Cortar} e em {Área}. / Desenhe o contorno em cima da peça. / No painel da direita, ajuste largura, altura e profundidade. / Clique em {Separar pedaço} ou {Remover pedaço}.
en Cuts out an outline you draw = Click {Cortar} and then {Área}. / Draw the outline on the part. / In the right panel, adjust width, height and depth. / Click {Separar pedaço} or {Remover pedaço}.
es Recorta un contorno que dibujas = Haz clic en {Cortar} y en {Área}. / Dibuja el contorno sobre la pieza. / En el panel derecho, ajusta ancho, alto y profundidad. / Haz clic en {Separar pedaço} o {Remover pedaço}.
zh 按您画的轮廓切出 = 点击 {Cortar}，再点击 {Área}。 / 在部件上画出轮廓。 / 在右侧面板调整宽度、高度和深度。 / 点击 {Separar pedaço} 或 {Remover pedaço}。
hi आपकी बनाई रूपरेखा काटता है = {Cortar} और फिर {Área} पर क्लिक करें। / पार्ट पर रूपरेखा बनाएँ। / दाएँ पैनल में चौड़ाई, ऊँचाई और गहराई ठीक करें। / {Separar pedaço} या {Remover pedaço} पर क्लिक करें।
k.hi क्षेत्र रूपरेखा खिड़की
ar يقص محيطًا ترسمه أنت = انقر {Cortar} ثم {Área}. / ارسم المحيط فوق القطعة. / في اللوحة اليمنى اضبط العرض والارتفاع والعمق. / انقر {Separar pedaço} أو {Remover pedaço}.
k.ar منطقة محيط نافذة فتحة
fr Découpe un contour que vous dessinez = Cliquez sur {Cortar} puis sur {Área}. / Dessinez le contour sur la pièce. / Dans le panneau de droite, réglez la largeur, la hauteur et la profondeur. / Cliquez sur {Separar pedaço} ou {Remover pedaço}.
k.fr zone contour découper fenêtre ouverture
bn আপনার আঁকা রূপরেখা কাটে = {Cortar}-এ, তারপর {Área}-এ ক্লিক করুন। / পার্টের উপর রূপরেখা আঁকুন। / ডান প্যানেলে প্রস্থ, উচ্চতা ও গভীরতা ঠিক করুন। / {Separar pedaço} বা {Remover pedaço}-এ ক্লিক করুন।
k.bn এলাকা রূপরেখা জানালা
ru Вырезает нарисованный вами контур = Нажмите {Cortar}, затем {Área}. / Нарисуйте контур на детали. / На панели справа задайте ширину, высоту и глубину. / Нажмите {Separar pedaço} или {Remover pedaço}.
k.ru область контур окно вырез
id Memotong kontur yang Anda gambar = Klik {Cortar} lalu {Área}. / Gambar kontur di atas part. / Di panel kanan, atur lebar, tinggi, dan kedalaman. / Klik {Separar pedaço} atau {Remover pedaço}.
k.id area kontur jendela bukaan
# plane | [data-help="cutMode:plane"], [data-help=cutAt], [data-help^="axis:"] | plane | Plano | cut:plane
k plano reto fatiar altura eixo plane straight slice flat axis plano recto rebanar 平面 直切 切片
pt Fatia a peça reto, por X, Y ou Z = Clique em {Cortar} e em {Plano}. / Escolha o eixo: Z corta na horizontal; X e Y, na vertical. / Ajuste a posição e clique em {Cortar}.
en Slices the part straight, along X, Y or Z = Click {Cortar} and then {Plano}. / Choose the axis: Z cuts horizontally; X and Y, vertically. / Adjust the position and click {Cortar}.
es Corta la pieza recto, por X, Y o Z = Haz clic en {Cortar} y en {Plano}. / Elige el eje: Z corta en horizontal; X e Y, en vertical. / Ajusta la posición y haz clic en {Cortar}.
zh 沿 X、Y 或 Z 直线切开 = 点击 {Cortar}，再点击 {Plano}。 / 选择轴：Z 为水平切，X 和 Y 为竖直切。 / 调整位置，然后点击 {Cortar}。
hi पार्ट को X, Y या Z पर सीधा काटता है = {Cortar} और फिर {Plano} पर क्लिक करें। / अक्ष चुनें: Z आड़ा काटता है; X और Y खड़ा। / स्थिति ठीक करें और {Cortar} पर क्लिक करें।
k.hi तल सीधी कटाई अक्ष
ar يقص القطعة بشكل مستقيم على X أو Y أو Z = انقر {Cortar} ثم {Plano}. / اختر المحور: Z يقص أفقيًا، وX وY عموديًا. / اضبط الموضع وانقر {Cortar}.
k.ar مستوى مستقيم شريحة محور
fr Coupe la pièce droit, selon X, Y ou Z = Cliquez sur {Cortar} puis sur {Plano}. / Choisissez l'axe : Z coupe à l'horizontale ; X et Y, à la verticale. / Réglez la position et cliquez sur {Cortar}.
k.fr plan droit trancher axe
bn X, Y বা Z বরাবর পার্ট সোজা কাটে = {Cortar}-এ, তারপর {Plano}-এ ক্লিক করুন। / অক্ষ বাছুন: Z আড়াআড়ি কাটে; X ও Y খাড়া। / অবস্থান ঠিক করে {Cortar}-এ ক্লিক করুন।
k.bn তল সোজা অক্ষ
ru Режет деталь прямо по X, Y или Z = Нажмите {Cortar}, затем {Plano}. / Выберите ось: Z режет горизонтально, X и Y — вертикально. / Настройте положение и нажмите {Cortar}.
k.ru плоскость прямо срез ось
id Mengiris part lurus pada X, Y, atau Z = Klik {Cortar} lalu {Plano}. / Pilih sumbu: Z memotong mendatar; X dan Y tegak. / Atur posisi lalu klik {Cortar}.
k.id bidang iris lurus sumbu
# cutwidth | [data-help=cutWidth] | brush | Diâmetro | cut:brush
k diametro largura grossura diameter width thick diametro ancho 直径 宽度
pt Largura do corte da tesoura, em mm = Arraste a barra ou digite o valor. / As teclas [ e ] diminuem e aumentam. / O círculo na tela mostra o tamanho real do corte.
en Width of the scissors cut, in mm = Drag the slider or type the value. / The [ and ] keys decrease and increase it. / The circle on the screen shows the real cut size.
es Ancho del corte de la tijera, en mm = Arrastra la barra o escribe el valor. / Las teclas [ y ] lo reducen y aumentan. / El círculo en pantalla muestra el tamaño real del corte.
zh 剪刀切割的宽度 (mm) = 拖动滑块或输入数值。 / [ 和 ] 键可减小和增大。 / 屏幕上的圆圈显示实际切割大小。
hi कैंची की कटाई की चौड़ाई, मिमी में = स्लाइडर खिसकाएँ या मान लिखें। / [ और ] कुंजियाँ इसे घटाती और बढ़ाती हैं। / स्क्रीन पर वृत्त कटाई का असली आकार दिखाता है।
k.hi व्यास चौड़ाई मोटाई
ar عرض قص المقص بالمليمتر = حرّك المؤشر أو اكتب القيمة. / المفتاحان [ و] يصغّرانه ويكبّرانه. / الدائرة على الشاشة تبيّن الحجم الحقيقي للقص.
k.ar قطر عرض سمك
fr Largeur de coupe des ciseaux, en mm = Déplacez le curseur ou saisissez la valeur. / Les touches [ et ] la diminuent et l'augmentent. / Le cercle à l'écran montre la taille réelle de la coupe.
k.fr diamètre largeur épaisseur
bn কাঁচির কাটার প্রস্থ, মিমি = স্লাইডার টানুন বা মান লিখুন। / [ ও ] কী এটি কমায় ও বাড়ায়। / পর্দার বৃত্তটি কাটার আসল মাপ দেখায়।
k.bn ব্যাস প্রস্থ পুরু
ru Ширина выреза ножниц в мм = Двигайте ползунок или введите значение. / Клавиши [ и ] уменьшают и увеличивают её. / Круг на экране показывает настоящий размер выреза.
k.ru диаметр ширина толщина
id Lebar potongan gunting, dalam mm = Geser penggeser atau ketik nilainya. / Tombol [ dan ] mengecilkan dan membesarkannya. / Lingkaran di layar menunjukkan ukuran potongan sebenarnya.
k.id diameter lebar tebal
# cutbehind | [data-help=cutBehind] | | Cortar também o que está atrás | cut:brush
k atras atravessar profundidade behind through detras atravesar 后面 穿透
pt Faz o corte atravessar tudo o que está atrás = Marcado, a tesoura corta também as peças escondidas atrás. / Desmarcado, corta só a peça que você vê.
en Makes the cut go through what is behind = Checked, the scissors also cut parts hidden behind. / Unchecked, they cut only the part you see.
es El corte atraviesa todo lo que está detrás = Marcado, la tijera también corta las piezas ocultas detrás. / Desmarcado, corta solo la pieza que ves.
zh 切割时穿透后面的部分 = 勾选后，剪刀也会切割后面被遮住的部件。 / 不勾选则只切割看得见的部件。
hi पीछे की चीज़ों को भी काटता है = चालू होने पर कैंची पीछे छिपे पार्ट भी काटती है। / बंद होने पर केवल दिखने वाला पार्ट कटता है।
k.hi पीछे आर-पार
ar يجعل القص يخترق ما في الخلف = عند تفعيله يقص المقص القطع المخفية في الخلف أيضًا. / عند تعطيله يقص القطعة الظاهرة فقط.
k.ar خلف اختراق
fr La coupe traverse aussi ce qui est derrière = Coché, les ciseaux coupent aussi les pièces cachées derrière. / Décoché, ils ne coupent que la pièce visible.
k.fr derrière traverser
bn পেছনে যা আছে তা-ও কাটে = চালু থাকলে কাঁচি পেছনে লুকানো পার্টও কাটে। / বন্ধ থাকলে শুধু দেখা যাওয়া পার্ট কাটে।
k.bn পেছনে ভেদ
ru Режет и то, что находится позади = Если включено, ножницы режут и детали, скрытые позади. / Если выключено, режется только видимая деталь.
k.ru позади сзади насквозь
id Potongan menembus yang ada di belakang = Jika dicentang, gunting juga memotong part yang tersembunyi di belakang. / Jika tidak, hanya part yang terlihat yang dipotong.
k.id belakang tembus
# lines | [data-help^="line:"], [data-help^="lasso:"], [data-help^="drawLine:"] | | | 
k linha reta livre retangulo contorno straight free rectangle line recta libre rectangulo 直线 自由 矩形
pt Escolhe entre traço livre ou reto = Livre segue a sua mão. / Reta ou retângulo faz a forma certinha: clique e arraste de um ponto ao outro.
en Chooses between free or straight strokes = Free follows your hand. / Straight or rectangle makes a neat shape: click and drag from one point to another.
es Elige entre trazo libre o recto = Libre sigue tu mano. / Recta o rectángulo hace la forma exacta: haz clic y arrastra de un punto a otro.
zh 选择自由笔画或直线 = 自由模式跟随您的手。 / 直线或矩形模式：从一点拖到另一点。
hi मुक्त या सीधी रेखा चुनता है = मुक्त रेखा आपके हाथ के साथ चलती है। / सीधी रेखा या आयत साफ़ आकृति बनाता है: एक बिंदु से दूसरे तक खींचें।
k.hi रेखा सीधी मुक्त आयत
ar يختار بين الخط الحر والمستقيم = الحر يتبع يدك. / المستقيم أو المستطيل يعطي شكلًا منتظمًا: انقر واسحب من نقطة إلى أخرى.
k.ar خط مستقيم حر مستطيل
fr Choisit entre trait libre et trait droit = Le trait libre suit votre main. / Ligne droite ou rectangle donne une forme nette : cliquez et tirez d'un point à l'autre.
k.fr ligne droite libre rectangle
bn মুক্ত বা সোজা রেখা বাছে = মুক্ত রেখা আপনার হাত অনুসরণ করে। / সোজা রেখা বা আয়তক্ষেত্র পরিষ্কার আকৃতি দেয়: এক বিন্দু থেকে অন্য বিন্দুতে টানুন।
k.bn রেখা সোজা মুক্ত আয়তক্ষেত্র
ru Выбор между свободной и прямой линией = Свободная линия следует за рукой. / Прямая или прямоугольник дают ровную форму: нажмите и ведите от точки к точке.
k.ru линия прямая свободная прямоугольник
id Memilih goresan bebas atau lurus = Mode bebas mengikuti tangan Anda. / Garis lurus atau persegi panjang membuat bentuk rapi: klik dan seret dari satu titik ke titik lain.
k.id garis lurus bebas persegi
# drawwidth | [data-help=drawWidth] | draw | Largura | draw
k largura grossura traco linha width thick stroke ancho grosor 线宽 粗细
pt Largura da linha desenhada, em mm = Arraste a barra ou digite o valor. / Linhas com menos de 0,8 mm podem não imprimir bem.
en Width of the drawn line, in mm = Drag the slider or type the value. / Lines under 0.8 mm may not print well.
es Ancho de la línea dibujada, en mm = Arrastra la barra o escribe el valor. / Las líneas de menos de 0,8 mm pueden no imprimirse bien.
zh 所画线条的宽度 (mm) = 拖动滑块或输入数值。 / 小于 0.8 mm 的线条可能打印效果不佳。
hi बनाई गई रेखा की चौड़ाई, मिमी में = स्लाइडर खिसकाएँ या मान लिखें। / 0.8 मिमी से पतली रेखाएँ शायद ठीक से प्रिंट न हों।
k.hi चौड़ाई मोटाई रेखा
ar عرض الخط المرسوم بالمليمتر = حرّك المؤشر أو اكتب القيمة. / قد لا تُطبع جيدًا الخطوط الأقل من 0.8 مم.
k.ar عرض سمك الخط
fr Largeur du trait dessiné, en mm = Déplacez le curseur ou saisissez la valeur. / Un trait de moins de 0,8 mm peut mal s'imprimer.
k.fr largeur épaisseur trait
bn আঁকা রেখার প্রস্থ, মিমি = স্লাইডার টানুন বা মান লিখুন। / 0.8 মিমি-র কম রেখা ভালোভাবে প্রিন্ট না-ও হতে পারে।
k.bn প্রস্থ পুরু রেখা
ru Ширина рисуемой линии в мм = Двигайте ползунок или введите значение. / Линии тоньше 0,8 мм могут плохо напечататься.
k.ru ширина толщина линии
id Lebar garis yang digambar, dalam mm = Geser penggeser atau ketik nilainya. / Garis di bawah 0,8 mm mungkin tidak tercetak dengan baik.
k.id lebar tebal garis
# drawcolor | [data-help=drawColor] | | Usar a cor escolhida ao lado | draw
k cor linha desenho color line color linea 颜色 线条
pt Desenha com a cor escolhida na paleta = Marcado, a linha sai na cor atual. / Desmarcado, ela sai na mesma cor da peça.
en Draws with the color picked in the palette = Checked, the line uses the current color. / Unchecked, it uses the same color as the part.
es Dibuja con el color elegido en la paleta = Marcado, la línea usa el color actual. / Desmarcado, usa el mismo color de la pieza.
zh 用调色板中的颜色绘制 = 勾选后，线条使用当前颜色。 / 不勾选则与部件颜色相同。
hi पैलेट में चुने रंग से बनाता है = चालू होने पर रेखा मौजूदा रंग लेती है। / बंद होने पर पार्ट का रंग लेती है।
k.hi रंग रेखा
ar يرسم باللون المختار من اللوحة = عند تفعيله يستخدم الخط اللون الحالي. / عند تعطيله يستخدم لون القطعة.
k.ar لون الخط الرسم
fr Dessine avec la couleur de la palette = Coché, le trait utilise la couleur actuelle. / Décoché, il prend la couleur de la pièce.
k.fr couleur trait dessin
bn প্যালেটে বাছা রঙে আঁকে = চালু থাকলে রেখা বর্তমান রং নেয়। / বন্ধ থাকলে পার্টের রং নেয়।
k.bn রং রেখা
ru Рисует цветом, выбранным в палитре = Если включено, линия текущего цвета. / Если выключено, она того же цвета, что и деталь.
k.ru цвет линии рисунка
id Menggambar dengan warna dari palet = Jika dicentang, garis memakai warna saat ini. / Jika tidak, garis memakai warna part.
k.id warna garis gambar
# wordopts | #opts:has(textarea) | words | | text
k fonte tamanho letra profundidade font size depth fuente tamano profundidad 字体 大小 深度
pt Texto, fonte, tamanho e profundidade = Preencha antes de clicar na peça. / Tamanho é a altura das letras, e profundidade é a espessura, em mm. / Em Fonte, dá para abrir um arquivo de fonte seu.
en Text, font, size and depth = Fill these in before clicking the part. / Size is the letter height and depth is the thickness, in mm. / Under Font, you can open your own font file.
es Texto, fuente, tamaño y profundidad = Complétalo antes de hacer clic en la pieza. / Tamaño es la altura de las letras y profundidad es el grosor, en mm. / En Fuente puedes abrir tu propio archivo de fuente.
zh 文字、字体、大小和深度 = 点击部件之前先填写。 / 大小是字母高度，深度是厚度，单位 mm。 / 在字体中可以打开自己的字体文件。
hi पाठ, फ़ॉन्ट, आकार और गहराई = पार्ट पर क्लिक करने से पहले इन्हें भरें। / आकार अक्षरों की ऊँचाई है और गहराई उनकी मोटाई, मिमी में। / फ़ॉन्ट की सूची से अपनी फ़ॉन्ट फ़ाइल खोल सकते हैं।
k.hi फ़ॉन्ट आकार अक्षर गहराई
ar النص والخط والحجم والعمق = املأها قبل نقر القطعة. / الحجم هو ارتفاع الحروف والعمق هو سُمكها، بالمليمتر. / من قائمة الخط يمكنك فتح ملف خط خاص بك.
k.ar خط حجم الحروف عمق
fr Texte, police, taille et profondeur = Remplissez ceci avant de cliquer sur la pièce. / La taille est la hauteur des lettres et la profondeur est l'épaisseur, en mm. / Dans Police, vous pouvez ouvrir votre propre fichier.
k.fr police taille lettre profondeur
bn লেখা, ফন্ট, মাপ ও গভীরতা = পার্টে ক্লিক করার আগে এগুলো পূরণ করুন। / মাপ হলো অক্ষরের উচ্চতা আর গভীরতা হলো পুরুত্ব, মিমি-তে। / ফন্ট তালিকা থেকে নিজের ফন্ট ফাইল খুলতে পারেন।
k.bn ফন্ট মাপ অক্ষর গভীরতা
ru Текст, шрифт, размер и глубина = Заполните до щелчка по детали. / Размер — высота букв, глубина — толщина, в мм. / В списке «Шрифт» можно открыть свой файл шрифта.
k.ru шрифт размер букв глубина
id Teks, font, ukuran, dan kedalaman = Isi dulu sebelum mengklik part. / Ukuran adalah tinggi huruf dan kedalaman adalah ketebalannya, dalam mm. / Di Font, Anda bisa membuka file font sendiri.
k.id font ukuran huruf kedalaman
# wordneg | [data-help=tneg] | negative | Negativo | text
k gravar engraved grabar 雕刻
pt Grava o texto para dentro da peça = Marque antes de clicar na peça. / O texto fica afundado, com a profundidade escolhida, em vez de saltar para fora.
en Engraves the text into the part = Check it before clicking the part. / The text goes in, to the depth you chose, instead of standing out.
es Graba el texto hacia adentro de la pieza = Márcalo antes de hacer clic en la pieza. / El texto queda hundido, con la profundidad elegida, en vez de sobresalir.
zh 把文字雕刻进部件 = 点击部件之前勾选。 / 文字会按所选深度凹进去，而不是凸出来。
hi पाठ को पार्ट में खोदता है = पार्ट पर क्लिक करने से पहले चालू करें। / पाठ उभरने के बजाय चुनी हुई गहराई तक अंदर जाता है।
k.hi खोदना उकेरना नक्काशी
ar ينقش النص داخل القطعة = فعّله قبل نقر القطعة. / يدخل النص بالعمق الذي اخترته بدل أن يبرز.
k.ar نقش حفر محفور
fr Grave le texte dans la pièce = Cochez avant de cliquer sur la pièce. / Le texte s'enfonce de la profondeur choisie au lieu de ressortir.
k.fr graver gravure creux
bn লেখা পার্টের ভেতরে খোদাই করে = পার্টে ক্লিক করার আগে চালু করুন। / লেখা উঁচু না হয়ে আপনার বাছা গভীরতায় ভেতরে ঢোকে।
k.bn খোদাই
ru Гравирует текст в детали = Включите до щелчка по детали. / Текст уйдёт внутрь на выбранную глубину, а не будет выступать.
k.ru гравировать гравировка углубить
id Mengukir teks ke dalam part = Centang sebelum mengklik part. / Teks masuk sedalam yang Anda pilih, bukan menonjol.
k.id ukir mengukir cekung
# shape | #shapes button:not(#morebtn):not([data-help=loop]) | shapes | Formas
k forma cubo cilindro esfera cone anel caixa bola adicionar criar shape cube cylinder sphere ring box ball add create forma cubo esfera caja agregar 形状 立方体 圆柱 球 添加
pt Põe esta forma pronta na mesa = Clique na forma para colocá-la na mesa. / Mude o tamanho em {Dimensões}, no painel da direita. / Use {Combinar} para unir formas numa peça só.
en Puts this ready-made shape on the bed = Click the shape to place it on the bed. / Change its size in {Dimensões}, in the right panel. / Use {Combinar} to join shapes into one part.
es Pone esta forma lista en la cama = Haz clic en la forma para ponerla en la cama. / Cambia el tamaño en {Dimensões}, en el panel derecho. / Usa {Combinar} para unir formas en una sola pieza.
zh 把这个形状放到打印板上 = 点击形状，将其放到打印板上。 / 在右侧面板的 {Dimensões} 中修改大小。 / 用 {Combinar} 将多个形状合为一个部件。
hi यह तैयार आकृति बेड पर रखता है = बेड पर रखने के लिए आकृति पर क्लिक करें। / दाएँ पैनल में {Dimensões} से उसका आकार बदलें। / आकृतियों को एक पार्ट बनाने के लिए {Combinar} का उपयोग करें।
k.hi आकृति घन बेलन गोला डिब्बा गेंद
ar يضع هذا الشكل الجاهز على اللوح = انقر الشكل لوضعه على اللوح. / غيّر حجمه من {Dimensões} في اللوحة اليمنى. / استخدم {Combinar} لجمع الأشكال في قطعة واحدة.
k.ar شكل مكعب أسطوانة كرة صندوق إضافة إنشاء
fr Pose cette forme toute faite sur le plateau = Cliquez sur la forme pour la poser sur le plateau. / Changez sa taille dans {Dimensões}, dans le panneau de droite. / Utilisez {Combinar} pour réunir les formes en une pièce.
k.fr forme cube cylindre sphère boîte balle ajouter créer
bn তৈরি আকৃতিটি বেডে বসায় = বেডে বসাতে আকৃতিতে ক্লিক করুন। / ডান প্যানেলের {Dimensões} থেকে মাপ বদলান। / আকৃতিগুলো এক পার্ট করতে {Combinar} ব্যবহার করুন।
k.bn আকৃতি ঘনক সিলিন্ডার গোলক বাক্স বল
ru Ставит готовую фигуру на стол = Щёлкните фигуру, чтобы поставить её на стол. / Измените размер в разделе {Dimensões} на панели справа. / Используйте {Combinar}, чтобы соединить фигуры в одну деталь.
k.ru фигура куб цилиндр сфера шар коробка добавить создать
id Menaruh bentuk siap pakai ini di meja = Klik bentuk untuk menaruhnya di meja. / Ubah ukurannya di {Dimensões} pada panel kanan. / Gunakan {Combinar} untuk menyatukan bentuk menjadi satu part.
k.id bentuk kubus silinder bola kotak tambah menambah buat
# loop | [data-help=loop] | | Argola
k argola pendurar chaveiro enfeite gancho loop hang keychain ornament hook argolla colgar llavero adorno 挂环 悬挂 钥匙扣
pt Argola para pendurar enfeites e chaveiros = Clique em {Argola} para criá-la. / Arraste até encostar na borda da peça. Ela desliza encostada na mesa. Para levantar, puxe a seta azul; para pôr em pé, use {Girar}. / Selecione as duas e clique em {Combinar}.
en Loop for hanging ornaments and keychains = Click {Argola} to create it. / Drag it until it touches the edge of the part. It slides flat on the bed. To lift it, pull the blue arrow; to stand it up, use {Girar}. / Select both and click {Combinar}.
es Argolla para colgar adornos y llaveros = Haz clic en {Argola} para crearla. / Arrástrala hasta tocar el borde de la pieza. Se desliza apoyada en la cama. Para levantarla, tira de la flecha azul; para ponerla de pie, usa {Girar}. / Selecciona las dos y haz clic en {Combinar}.
zh 用于悬挂饰品和钥匙扣的环 = 点击 {Argola} 创建。 / 拖动到部件边缘接触处。 它会贴着打印板滑动。要抬起，请拉蓝色箭头；要竖起来，请用 {Girar}。 / 选中两者并点击 {Combinar}。
hi सजावट और कीचेन लटकाने का कुंडा = बनाने के लिए {Argola} पर क्लिक करें। / उसे पार्ट के किनारे को छूने तक खींचें। यह बेड से सटकर खिसकता है। उठाने के लिए नीला तीर खींचें; खड़ा करने के लिए {Girar} का उपयोग करें। / दोनों चुनें और {Combinar} पर क्लिक करें।
k.hi कुंडा लटकाना लटकाऊँ हुक
ar علّاقة للزينة وسلاسل المفاتيح = انقر {Argola} لإنشائها. / اسحبها حتى تلمس حافة القطعة. تنزلق وهي ملامسة للسرير. لرفعها اسحب السهم الأزرق، ولإيقافها استخدم {Girar}. / حدد الاثنتين وانقر {Combinar}.
k.ar علاقة تعليق أعلق خطاف
fr Attache pour décorations et porte-clés = Cliquez sur {Argola} pour la créer. / Faites-la glisser jusqu'à toucher le bord de la pièce. Elle glisse posée sur le plateau. Pour la soulever, tirez la flèche bleue ; pour la mettre debout, utilisez {Girar}. / Sélectionnez les deux et cliquez sur {Combinar}.
k.fr attache accrocher suspendre crochet anneau porte-clés
bn সাজসজ্জা ও চাবির রিং ঝোলানোর আংটা = তৈরি করতে {Argola}-এ ক্লিক করুন। / পার্টের কিনারা ছোঁয়া পর্যন্ত টানুন। এটি বেডে লেগে সরে। তুলতে নীল তীর টানুন; দাঁড় করাতে {Girar} ব্যবহার করুন। / দুটিই নির্বাচন করে {Combinar}-এ ক্লিক করুন।
k.bn আংটা ঝোলানো ঝোলাব হুক
ru Петля для украшений и брелоков = Нажмите {Argola}, чтобы создать её. / Перетащите её до края детали. Она скользит по столу. Чтобы поднять, потяните синюю стрелку; чтобы поставить вертикально, используйте {Girar}. / Выберите обе и нажмите {Combinar}.
k.ru петля подвесить повесить крючок
id Gantungan untuk hiasan dan gantungan kunci = Klik {Argola} untuk membuatnya. / Seret sampai menyentuh tepi part. Ia bergeser menempel di meja. Untuk mengangkat, tarik panah biru; untuk menegakkan, gunakan {Girar}. / Pilih keduanya lalu klik {Combinar}.
k.id gantungan gantung menggantung kait
# more | #morebtn | shapes | Mais formas
k mais formas adicionar add agregar galeria word estrela coracao seta balao smile contorno more gallery star heart arrow bubble outline mas galeria estrella corazon flecha 更多 形状 星 心 箭头
pt Abre a galeria com 148 formas = Clique em {Mais formas}. / Escolha a forma inteira ou só o contorno, o tamanho e a altura. / Clique na forma que quer: estrela, coração, seta, balão...
en Opens the gallery with 148 shapes = Click {Mais formas}. / Choose the full shape or outline only, the size and the height. / Click the shape you want: star, heart, arrow, bubble...
es Abre la galería con 148 formas = Haz clic en {Mais formas}. / Elige la forma entera o solo el contorno, el tamaño y la altura. / Haz clic en la forma: estrella, corazón, flecha, globo...
zh 打开包含 148 种形状的图库 = 点击 {Mais formas}。 / 选择完整形状或仅轮廓，以及大小和高度。 / 点击想要的形状：星形、心形、箭头、气泡……
hi 148 आकृतियों की गैलरी खोलता है = {Mais formas} पर क्लिक करें। / पूरी आकृति या केवल रूपरेखा, आकार और ऊँचाई चुनें। / मनचाही आकृति पर क्लिक करें: तारा, दिल, तीर, कॉलआउट...
k.hi और आकृतियाँ गैलरी तारा दिल तीर
ar يفتح معرض الأشكال وفيه 148 شكلًا = انقر {Mais formas}. / اختر الشكل الكامل أو المحيط فقط والحجم والارتفاع. / انقر الشكل الذي تريده: نجمة أو قلب أو سهم أو فقاعة...
k.ar أشكال أخرى معرض نجمة قلب سهم فقاعة
fr Ouvre la galerie de 148 formes = Cliquez sur {Mais formas}. / Choisissez la forme pleine ou le contour seul, la taille et la hauteur. / Cliquez sur la forme voulue : étoile, cœur, flèche, bulle...
k.fr plus formes galerie étoile cœur flèche bulle contour
bn 148টি আকৃতির গ্যালারি খোলে = {Mais formas}-এ ক্লিক করুন। / পূর্ণ আকৃতি বা শুধু রূপরেখা, মাপ ও উচ্চতা বাছুন। / যে আকৃতি চান তাতে ক্লিক করুন: তারা, হৃদয়, তীর, কলআউট...
k.bn আরও আকৃতি গ্যালারি তারা হৃদয় তীর
ru Открывает галерею из 148 фигур = Нажмите {Mais formas}. / Выберите фигуру целиком или только контур, размер и высоту. / Щёлкните нужную фигуру: звезда, сердце, стрелка, выноска...
k.ru больше фигуры галерея звезда сердце стрелка контур
id Membuka galeri dengan 148 bentuk = Klik {Mais formas}. / Pilih bentuk penuh atau hanya kontur, ukuran, dan tinggi. / Klik bentuk yang diinginkan: bintang, hati, panah, balon...
k.id bentuk lainnya galeri bintang hati panah balon
# gyro | [data-lab=gyro], #labbox[data-open=gyro] | | Enfeite giratório
k modelo 3d model enfeite giratorio natal anel aneis gyro ornamento pingente ornament spinning ring christmas adorno giratorio navidad anillo 挂饰 旋转 圆环 圣诞
pt Transforma um modelo 3D ou desenho em enfeite com três anéis que giram = Selecione um modelo na mesa e clique em {Enfeite giratório}: ele vira a figura. Sem nada selecionado, use {Escolher imagem…}. Se o modelo tiver mais de uma cor, escolha a dos anéis em {Cor das argolas}. / Na imagem, use {Lápis}, {Borracha} e {Mover} na prévia para corrigir o desenho. / Ao mover a figura na prévia, uma linha tracejada aparece quando ela está no centro do anel; são duas linhas quando está no centro nos dois sentidos. / Diminua a figura em {Tamanho da figura}: se ela deixar de encostar no anel, o app cria pontes; se o apoio for pouco, ele pergunta antes. Escolha onde elas ficam em {Pontos de contato}; pode ser um ponto só. Se cobrirem partes pequenas, diminua {Largura dos conectores}. / Veja se tudo está com ✓. Se não, siga a dica escrita ao lado. / Clique em {Salvar 3MF para a A1…} e abra no Bambu Studio: as configurações já vão junto.
en Turns a 3D model or drawing into an ornament with three spinning rings = Select a model on the bed and click {Enfeite giratório}: it becomes the figure. With nothing selected, use {Escolher imagem…}. If the model has more than one color, pick the ring color in {Cor das argolas}. / For an image, use {Lápis}, {Borracha} and {Mover} on the preview to fix the drawing. / As you move the figure on the preview, a dashed line shows when it is centered in the ring; you see two lines when it is centered both ways. / Shrink the figure with {Tamanho da figura}: if it no longer touches the ring, the app adds bridges; if the support is weak, it asks first. Choose where they go in {Pontos de contato}; a single point works too. If they cover small parts, lower {Largura dos conectores}. / Check that everything shows ✓. If not, follow the tip next to it. / Click {Salvar 3MF para a A1…} and open it in Bambu Studio: the settings are included.
es Convierte un modelo 3D o un dibujo en un adorno con tres anillos que giran = Selecciona un modelo en la cama y haz clic en {Enfeite giratório}: se convierte en la figura. Sin nada seleccionado, usa {Escolher imagem…}. Si el modelo tiene más de un color, elige el de los anillos en {Cor das argolas}. / Con una imagen, usa {Lápis}, {Borracha} y {Mover} en la vista previa para corregir el dibujo. / Al mover la figura en la vista previa, aparece una línea discontinua cuando está en el centro del anillo; son dos líneas si está centrada en ambos sentidos. / Reduce la figura en {Tamanho da figura}: si deja de tocar el anillo, la app crea puentes; si el apoyo es poco, pregunta antes. Elige dónde van en {Pontos de contato}; puede ser un solo punto. Si tapan partes pequeñas, reduce {Largura dos conectores}. / Comprueba que todo tenga ✓. Si no, sigue el consejo de al lado. / Haz clic en {Salvar 3MF para a A1…} y ábrelo en Bambu Studio: los ajustes ya van incluidos.
zh 把 3D 模型或图画变成带三个旋转圆环的挂饰 = 在打印板上选中模型，再点击 {Enfeite giratório}，它就会成为中间的图案。未选中任何内容时，请用 {Escolher imagem…}。如果模型有多种颜色，可在 {Cor das argolas} 中选择圆环的颜色。 / 使用图片时，在预览中用 {Lápis}、{Borracha} 和 {Mover} 修正图案。 / 在预览中移动图形时，图形位于圆环中心会出现一条虚线；两个方向都居中时会出现两条虚线。 / 用 {Tamanho da figura} 缩小图案：图案不再接触圆环时，应用会自动添加连接桥；支撑不足时会先询问。在 {Pontos de contato} 中选择位置，也可以只用一个点。如果遮住了小部件，请减小 {Largura dos conectores}。 / 确认所有项目都显示 ✓；否则按旁边的提示操作。 / 点击 {Salvar 3MF para a A1…} 并在 Bambu Studio 中打开：已包含打印设置。
hi 3D मॉडल या चित्र को तीन घूमने वाली रिंग की सजावट बनाता है = बेड पर मॉडल चुनें और {Enfeite giratório} पर क्लिक करें: वही बीच की आकृति बनेगा। कुछ न चुना हो तो {Escolher imagem…} का उपयोग करें। मॉडल में एक से ज़्यादा रंग हों तो {Cor das argolas} में रिंग का रंग चुनें। / चित्र सुधारने के लिए पूर्वावलोकन पर {Lápis}, {Borracha} और {Mover} का उपयोग करें। / प्रीव्यू में आकृति हिलाते समय, रिंग के बीच में आने पर एक टूटी रेखा दिखती है; दोनों दिशाओं में बीच में होने पर दो रेखाएँ दिखती हैं। / {Tamanho da figura} से आकृति छोटी करें: रिंग से संपर्क छूटने पर ऐप पुल बनाता है; सहारा कम हो तो पहले पूछता है। उनकी जगह {Pontos de contato} में चुनें; सिर्फ़ एक बिंदु भी हो सकता है। अगर वे छोटे हिस्सों को ढक दें तो {Largura dos conectores} घटाएँ। / देखें कि सब पर ✓ हो। न हो तो साथ लिखी सलाह मानें। / {Salvar 3MF para a A1…} पर क्लिक करें और Bambu Studio में खोलें: सेटिंग शामिल हैं।
ar يحوّل نموذجًا ثلاثي الأبعاد أو رسمًا إلى زينة بثلاث حلقات تدور = حدد نموذجًا على السرير وانقر {Enfeite giratório}: يصبح هو الشكل. إن لم تحدد شيئًا فاستخدم {Escolher imagem…}. إذا كان للنموذج أكثر من لون فاختر لون الحلقات من {Cor das argolas}. / مع الصورة، استخدم {Lápis} و{Borracha} و{Mover} في المعاينة لتصحيح الرسم. / عند تحريك الشكل في المعاينة، يظهر خط متقطع عندما يكون في وسط الحلقة؛ ويظهر خطان إذا كان في الوسط في الاتجاهين. / صغّر الشكل من {Tamanho da figura}: إذا لم يعد يلامس الحلقة يضيف التطبيق جسورًا، وإذا كان التثبيت ضعيفًا يسألك أولًا. اختر مواضعها من {Pontos de contato}، ويمكن الاكتفاء بنقطة واحدة. إذا غطّت الأجزاء الصغيرة فقلّل {Largura dos conectores}. / تأكد من ظهور ✓ بجانب كل بند، وإلا فاتبع النصيحة المجاورة. / انقر {Salvar 3MF para a A1…} وافتح الملف في Bambu Studio: الإعدادات مضمّنة.
fr Transforme un modèle 3D ou un dessin en ornement avec trois anneaux qui tournent = Sélectionnez un modèle sur le plateau et cliquez sur {Enfeite giratório} : il devient la figure. Sans sélection, utilisez {Escolher imagem…}. Si le modèle a plusieurs couleurs, choisissez celle des anneaux dans {Cor das argolas}. / Avec une image, utilisez {Lápis}, {Borracha} et {Mover} sur l'aperçu pour corriger le dessin. / Quand vous déplacez la figure dans l'aperçu, une ligne pointillée apparaît si elle est au centre de l'anneau ; deux lignes si elle est centrée dans les deux sens. / Réduisez la figure avec {Tamanho da figura} : si elle ne touche plus l'anneau, l'app ajoute des ponts ; si l'appui est faible, elle demande d'abord. Choisissez leur place dans {Pontos de contato} ; un seul point est possible. S'ils couvrent de petites parties, réduisez {Largura dos conectores}. / Vérifiez que tout affiche ✓. Sinon, suivez le conseil à côté. / Cliquez sur {Salvar 3MF para a A1…} et ouvrez-le dans Bambu Studio : les réglages sont inclus.
bn 3D মডেল বা ছবিকে তিনটি ঘূর্ণায়মান রিংয়ের অলংকার বানায় = বেডে একটি মডেল নির্বাচন করে {Enfeite giratório}-এ ক্লিক করুন: সেটিই মাঝের আকৃতি হবে। কিছু নির্বাচিত না থাকলে {Escolher imagem…} ব্যবহার করুন। মডেলে একাধিক রং থাকলে {Cor das argolas}-এ রিংয়ের রং বাছুন। / ছবি ঠিক করতে প্রিভিউতে {Lápis}, {Borracha} ও {Mover} ব্যবহার করুন। / প্রিভিউতে আকৃতি সরানোর সময়, রিংয়ের মাঝখানে এলে একটি ড্যাশ রেখা দেখা যায়; দুই দিকেই মাঝখানে থাকলে দুটি রেখা দেখা যায়। / {Tamanho da figura} দিয়ে আকৃতি ছোট করুন: রিং আর না ছুঁলে অ্যাপ সেতু যোগ করে; সংযোগ কম হলে আগে জিজ্ঞেস করে। {Pontos de contato}-এ তাদের জায়গা বাছুন; শুধু একটি বিন্দুও হতে পারে। ছোট অংশ ঢেকে গেলে {Largura dos conectores} কমান। / সবকিছুতে ✓ আছে কি না দেখুন। না থাকলে পাশের পরামর্শ মানুন। / {Salvar 3MF para a A1…}-এ ক্লিক করে Bambu Studio-তে খুলুন: সেটিংস দেওয়া আছে।
ru Превращает 3D-модель или рисунок в украшение с тремя вращающимися кольцами = Выберите модель на столе и нажмите {Enfeite giratório}: она станет фигурой. Если ничего не выбрано, используйте {Escolher imagem…}. Если в модели несколько цветов, выберите цвет колец в {Cor das argolas}. / Если взято изображение, исправьте рисунок в предпросмотре: {Lápis}, {Borracha} и {Mover}. / При перемещении фигуры в предпросмотре появляется пунктирная линия, когда она в центре кольца; если она по центру в обоих направлениях, линий две. / Уменьшите фигуру в {Tamanho da figura}: если она не касается кольца, приложение добавит мостики; если опоры мало, сначала спросит. Их места выберите в {Pontos de contato}; можно оставить одну точку. Если они закрывают мелкие части, уменьшите {Largura dos conectores}. / Проверьте, что везде стоит ✓. Если нет, следуйте подсказке рядом. / Нажмите {Salvar 3MF para a A1…} и откройте файл в Bambu Studio: настройки уже внутри.
id Mengubah model 3D atau gambar menjadi ornamen dengan tiga cincin berputar = Pilih model di meja dan klik {Enfeite giratório}: model itu menjadi figurnya. Jika tidak ada yang dipilih, gunakan {Escolher imagem…}. Jika model punya lebih dari satu warna, pilih warna cincin di {Cor das argolas}. / Untuk gambar, gunakan {Lápis}, {Borracha}, dan {Mover} pada pratinjau untuk memperbaiki gambar. / Saat memindahkan figur di pratinjau, garis putus-putus muncul ketika figur berada di tengah cincin; dua garis muncul jika di tengah pada kedua arah. / Perkecil gambar di {Tamanho da figura}: jika tidak lagi menyentuh cincin, aplikasi menambahkan jembatan; jika penopangnya kurang, aplikasi bertanya dulu. Pilih letaknya di {Pontos de contato}; satu titik saja juga bisa. Jika menutupi bagian kecil, kecilkan {Largura dos conectores}. / Pastikan semuanya bertanda ✓. Jika tidak, ikuti saran di sebelahnya. / Klik {Salvar 3MF para a A1…} dan buka di Bambu Studio: pengaturannya sudah termasuk.
# image | [data-lab=img], #labbox | | Imagem em 3D
k imagem foto desenho logo figura png jpg svg vazar vazado recorte transformar converter 3d image picture photo drawing logo convert cutout imagen dibujo vaciar convertir 图片 图像 照片 标志 镂空 转换 chaveiro argola keychain llavero 钥匙扣
pt Transforma um logo ou desenho em peça = Clique em {Imagem em 3D} e em {Escolher imagem…}. Logos e desenhos de poucas cores funcionam melhor. / Clique numa cor para trocar por outra ou vazar, ou numa parte do desenho para apagar. / Escolha tamanho, altura e fundo e clique em {Criar peça 3D}. Para chaveiro, escolha o lado em {Argola para chaveiro}. / Em {Relevo}, escolha {Cada cor num degrau} para mudar a ordem das cores e a altura de cada uma, em mm. Para cores na mesma altura, marque-as e use {Agrupar no mesmo nível}. / Se algo ficar solto, use {Gerar 3 modelos}. Em {Estilo da peça}, o fundo branco com linhas pretas não deixa nada solto.
en Turns a logo or drawing into a part = Click {Imagem em 3D}, then {Escolher imagem…}. Logos and drawings with few colors work best. / Click a color to change it or cut it out, or a section of the drawing to erase it. / Choose size, height and background and click {Criar peça 3D}. For a keychain, choose a side in {Argola para chaveiro}. / In {Relevo}, choose {Cada cor num degrau} to set the order of the colors and the height of each one, in mm. For colors at the same height, mark them and use {Agrupar no mesmo nível}. / If anything is loose, use {Gerar 3 modelos}. In {Estilo da peça}, a white base with black lines leaves nothing loose.
es Convierte un logo o dibujo en pieza = Haz clic en {Imagem em 3D} y en {Escolher imagem…}. Los logos y dibujos de pocos colores funcionan mejor. / Haz clic en un color para cambiarlo o vaciarlo, o en una parte del dibujo para borrarla. / Elige tamaño, altura y fondo y haz clic en {Criar peça 3D}. Para un llavero, elige el lado en {Argola para chaveiro}. / En {Relevo}, elige {Cada cor num degrau} para cambiar el orden de los colores y la altura de cada uno, en mm. Para colores a la misma altura, márcalos y usa {Agrupar no mesmo nível}. / Si algo queda suelto, usa {Gerar 3 modelos}. En {Estilo da peça}, el fondo blanco con líneas negras no deja nada suelto.
zh 把标志或图画变成部件 = 点击 {Imagem em 3D}，再点击 {Escolher imagem…}。颜色较少的标志和图画效果最好。 / 点击颜色可更换或镂空，点击图画的某一块可擦除。 / 选择大小、高度和背景，然后点击 {Criar peça 3D}。制作钥匙扣时，请在 {Argola para chaveiro} 中选择位置。 / 在 {Relevo} 中选择 {Cada cor num degrau}，可更改颜色顺序和每种颜色的高度（毫米）。要让多种颜色高度相同，请标记它们并使用 {Agrupar no mesmo nível}。 / 如有松散部分，请使用 {Gerar 3 modelos}。在 {Estilo da peça} 中选择白色底板加黑色线条，就不会有松散部分。
hi लोगो या चित्र को पार्ट बनाता है = {Imagem em 3D} और फिर {Escolher imagem…} पर क्लिक करें। कम रंगों वाले लोगो और चित्र सबसे अच्छे रहते हैं। / रंग बदलने या खाली करने के लिए उस पर, या हिस्सा मिटाने के लिए चित्र पर क्लिक करें। / आकार, ऊँचाई और पृष्ठभूमि चुनकर {Criar peça 3D} पर क्लिक करें। चाबी के छल्ले के लिए {Argola para chaveiro} में जगह चुनें। / {Relevo} में {Cada cor num degrau} चुनकर रंगों का क्रम और हर रंग की ऊँचाई mm में बदलें। एक ही ऊँचाई के लिए रंगों को चुनें और {Agrupar no mesmo nível} दबाएँ। / कुछ अलग रह जाए तो {Gerar 3 modelos} इस्तेमाल करें। {Estilo da peça} में सफ़ेद आधार पर काली रेखाएँ चुनने से कुछ भी ढीला नहीं रहता।
k.hi चित्र फ़ोटो तस्वीर लोगो खाली बदलना
ar يحوّل شعارًا أو رسمًا إلى قطعة = انقر {Imagem em 3D} ثم {Escolher imagem…}. الشعارات والرسوم قليلة الألوان تعطي أفضل نتيجة. / انقر لونًا لتغييره أو تفريغه، أو جزءًا من الرسم لمسحه. / اختر الحجم والارتفاع والخلفية ثم انقر {Criar peça 3D}. لعمل علّاقة مفاتيح اختر الجهة من {Argola para chaveiro}. / من {Relevo} اختر {Cada cor num degrau} لتغيير ترتيب الألوان وارتفاع كل منها بالمليمتر. لجعل الألوان بالارتفاع نفسه حدّدها واستخدم {Agrupar no mesmo nível}. / إن بقي شيء منفصل فاستخدم {Gerar 3 modelos}. من {Estilo da peça} اختر خلفية بيضاء بخطوط سوداء، وهي لا تترك أي جزء منفصل.
k.ar صورة رسم شعار تحويل تفريغ
fr Transforme un logo ou un dessin en pièce = Cliquez sur {Imagem em 3D}, puis sur {Escolher imagem…}. Les logos et dessins de peu de couleurs marchent mieux. / Cliquez sur une couleur pour la changer ou l'évider, ou sur une partie du dessin pour l'effacer. / Choisissez taille, hauteur et fond, puis cliquez sur {Criar peça 3D}. Pour un porte-clés, choisissez le côté dans {Argola para chaveiro}. / Dans {Relevo}, choisissez {Cada cor num degrau} pour régler l'ordre des couleurs et la hauteur de chacune, en mm. Pour des couleurs à la même hauteur, cochez-les et utilisez {Agrupar no mesmo nível}. / Si quelque chose est détaché, utilisez {Gerar 3 modelos}. Dans {Estilo da peça}, le fond blanc avec lignes noires ne laisse rien de détaché.
k.fr image photo dessin logo convertir évider
bn লোগো বা ছবিকে পার্ট বানায় = {Imagem em 3D}, তারপর {Escolher imagem…}-এ ক্লিক করুন। কম রঙের লোগো ও ছবি সবচেয়ে ভালো হয়। / রং বদলাতে বা ফাঁকা করতে তাতে, বা কোনো অংশ মুছতে ছবিতে ক্লিক করুন। / মাপ, উচ্চতা ও পটভূমি বেছে {Criar peça 3D}-এ ক্লিক করুন। চাবির রিংয়ের জন্য {Argola para chaveiro}-এ দিক বাছুন। / {Relevo}-এ {Cada cor num degrau} বেছে রঙের ক্রম ও প্রতিটির উচ্চতা mm-এ বদলান। একই উচ্চতার জন্য রংগুলো চিহ্নিত করে {Agrupar no mesmo nível} চাপুন। / কিছু আলগা থাকলে {Gerar 3 modelos} ব্যবহার করুন। {Estilo da peça}-এ সাদা ভিত্তিতে কালো রেখা বাছলে কিছুই আলগা থাকে না।
k.bn ছবি ফটো লোগো আঁকা ফাঁকা রূপান্তর
ru Превращает логотип или рисунок в деталь = Нажмите {Imagem em 3D}, затем {Escolher imagem…}. Лучше всего подходят логотипы и рисунки с малым числом цветов. / Щёлкните цвет, чтобы заменить или вырезать его, или часть рисунка, чтобы стереть. / Выберите размер, высоту и фон и нажмите {Criar peça 3D}. Для брелока выберите сторону в {Argola para chaveiro}. / В {Relevo} выберите {Cada cor num degrau}, чтобы задать порядок цветов и высоту каждого в мм. Чтобы цвета были одной высоты, отметьте их и нажмите {Agrupar no mesmo nível}. / Если что-то отделяется, используйте {Gerar 3 modelos}. В {Estilo da peça} выберите белый фон с чёрными линиями: ничего не останется отдельным.
k.ru картинка изображение фото рисунок логотип преобразовать вырезать
id Mengubah logo atau gambar menjadi part = Klik {Imagem em 3D}, lalu {Escolher imagem…}. Logo dan gambar dengan sedikit warna paling cocok. / Klik warna untuk mengganti atau melubanginya, atau bagian gambar untuk menghapusnya. / Pilih ukuran, tinggi, dan latar, lalu klik {Criar peça 3D}. Untuk gantungan kunci, pilih sisinya di {Argola para chaveiro}. / Di {Relevo}, pilih {Cada cor num degrau} untuk mengatur urutan warna dan tinggi masing-masing dalam mm. Untuk warna dengan tinggi yang sama, tandai lalu gunakan {Agrupar no mesmo nível}. / Jika ada yang lepas, gunakan {Gerar 3 modelos}. Di {Estilo da peça}, dasar putih dengan garis hitam membuat tidak ada bagian yang lepas.
k.id gambar foto logo ubah lubangi
# inks | #inks, #labbox .inkopen | | Editar cores…
k editar cores tons filamento juntar menos cores pintar parte edit colors shades filament merge fewer editar colores tonos filamento 编辑颜色 色调 耗材 合并
pt Muda as cores do desenho por partes = Na {Imagem em 3D}, clique em {Editar cores…}. Em {Quantidade de cores}, escolha quantos filamentos usar. / Em {Tons da imagem}, clique num tom para mudar a cor dele no desenho todo. / Clique numa parte do desenho para mudar só ela, ou escolha {Vazio} para deixar sem cor, com um buraco no lugar. / A roda do mouse aproxima. A peça só muda quando você clica em {Confirmar}.
en Changes the drawing's colors by section = In {Imagem em 3D}, click {Editar cores…}. In {Quantidade de cores}, choose how many filaments to use. / In {Tons da imagem}, click a shade to change its color across the drawing. / Click a section of the drawing to change only that one, or choose {Vazio} to leave a hole there instead of a color. / The mouse wheel zooms. The part only changes when you click {Confirmar}.
es Cambia los colores del dibujo por partes = En {Imagem em 3D}, haz clic en {Editar cores…}. En {Quantidade de cores}, elige cuántos filamentos usar. / En {Tons da imagem}, haz clic en un tono para cambiar su color en todo el dibujo. / Haz clic en una parte del dibujo para cambiar solo esa, o elige {Vazio} para dejar un hueco en lugar de un color. / La rueda del ratón acerca. La pieza solo cambia al hacer clic en {Confirmar}.
zh 分块更改图画的颜色 = 在 {Imagem em 3D} 中点击 {Editar cores…}，用 {Quantidade de cores} 选择耗材数量。 / 在 {Tons da imagem} 中点击某个色调，可在整幅图画中更换其颜色。 / 点击图画的某一块可只更改该处，也可选择 {Vazio}，不填颜色而留空。 / 滚动鼠标滚轮可缩放。点击 {Confirmar} 后部件才会改变。
hi चित्र के रंग हिस्सों में बदलता है = {Imagem em 3D} में {Editar cores…} पर क्लिक करें। {Quantidade de cores} में चुनें कि कितने फ़िलामेंट इस्तेमाल करने हैं। / {Tons da imagem} में किसी शेड पर क्लिक करके पूरे चित्र में उसका रंग बदलें। / केवल एक हिस्सा बदलने के लिए चित्र में उस पर क्लिक करें, या रंग की जगह खाली छोड़ने के लिए {Vazio} चुनें। / माउस व्हील से ज़ूम होता है। पार्ट तभी बदलता है जब आप {Confirmar} पर क्लिक करते हैं।
k.hi रंग संपादित शेड फ़िलामेंट हिस्सा
ar يغيّر ألوان الرسم جزءًا جزءًا = في {Imagem em 3D} انقر {Editar cores…}. من {Quantidade de cores} اختر عدد الخيوط. / في {Tons da imagem} انقر درجة لتغيير لونها في الرسم كله. / انقر جزءًا من الرسم لتغييره وحده، أو اختر {Vazio} لترك فراغ بدلًا من اللون. / عجلة الفأرة تكبّر العرض. لا تتغير القطعة إلا عند النقر على {Confirmar}.
k.ar تعديل ألوان درجات خيط
fr Change les couleurs du dessin par parties = Dans {Imagem em 3D}, cliquez sur {Editar cores…}. Dans {Quantidade de cores}, choisissez le nombre de filaments. / Dans {Tons da imagem}, cliquez sur une teinte pour changer sa couleur dans tout le dessin. / Cliquez sur une partie du dessin pour ne changer qu'elle, ou choisissez {Vazio} pour laisser un trou à la place d'une couleur. / La molette zoome. La pièce ne change que lorsque vous cliquez sur {Confirmar}.
k.fr couleurs teintes filament modifier
bn ছবির রং অংশ ধরে বদলায় = {Imagem em 3D}-এ {Editar cores…}-এ ক্লিক করুন। {Quantidade de cores}-এ কতগুলো ফিলামেন্ট লাগবে বাছুন। / {Tons da imagem}-এ কোনো শেডে ক্লিক করে পুরো ছবিতে তার রং বদলান। / শুধু একটি অংশ বদলাতে ছবির সেই অংশে ক্লিক করুন, বা রঙের বদলে ফাঁকা রাখতে {Vazio} বাছুন। / মাউসের চাকায় জুম হয়। {Confirmar}-এ ক্লিক করলেই পার্ট বদলায়।
k.bn রং শেড ফিলামেন্ট সম্পাদনা
ru Меняет цвета рисунка по частям = В {Imagem em 3D} нажмите {Editar cores…}. В {Quantidade de cores} выберите число филаментов. / В {Tons da imagem} щёлкните оттенок, чтобы заменить его цвет во всём рисунке. / Щёлкните часть рисунка, чтобы изменить только её, или выберите {Vazio}, чтобы вместо цвета осталось отверстие. / Колесо мыши меняет масштаб. Деталь изменится только после нажатия {Confirmar}.
k.ru цвета оттенки филамент изменить
id Mengubah warna gambar per bagian = Di {Imagem em 3D}, klik {Editar cores…}. Di {Quantidade de cores}, pilih jumlah filamen. / Di {Tons da imagem}, klik sebuah rona untuk mengganti warnanya di seluruh gambar. / Klik satu bagian gambar untuk mengubah bagian itu saja, atau pilih {Vazio} agar bagian itu berlubang, tanpa warna. / Roda mouse memperbesar. Part baru berubah saat Anda mengeklik {Confirmar}.
k.id warna rona filamen edit
# models | #labbox .cards, #labbox .gen | | Gerar 3 modelos
k modelos variacoes perninhas ligar soltas partes conectar traco espessura models connectors loose link join thickness modelos conectores sueltas unir 方案 连接 松散 粗细
pt Liga as partes soltas numa peça só = Clique em {Gerar 3 modelos} e depois no modelo preferido para pôr na mesa. / {Perninhas} liga com traços finos, {Aproximar} move as partes e {Mistura} faz um pouco de cada. / {Diâmetro do traço} deixa todos os traços iguais ou como no desenho. / {Atualizar: mais 3 modelos} cria outras opções. O modelo que você mais usa vem primeiro.
en Links loose sections into one piece = Click {Gerar 3 modelos}, then the model you prefer to put it on the bed. / {Perninhas} links with thin lines, {Aproximar} moves the sections and {Mistura} does a bit of each. / {Diâmetro do traço} makes all lines equal or keeps them as drawn. / {Atualizar: mais 3 modelos} creates other options. The model you use most comes first.
es Une las partes sueltas en una sola pieza = Haz clic en {Gerar 3 modelos} y luego en el modelo que prefieras para ponerlo en la cama. / {Perninhas} une con trazos finos, {Aproximar} mueve las partes y {Mistura} hace un poco de cada cosa. / {Diâmetro do traço} deja todos los trazos iguales o como en el dibujo. / {Atualizar: mais 3 modelos} crea otras opciones. El modelo que más usas va primero.
zh 把松散部分连成一个整体 = 点击 {Gerar 3 modelos}，再点击喜欢的方案放到打印板。 / {Perninhas} 用细线连接，{Aproximar} 移动各部分，{Mistura} 两者结合。 / {Diâmetro do traço} 可让所有线条相同，或保持图画原样。 / {Atualizar: mais 3 modelos} 会生成其他方案。您最常用的方案排在最前。
hi अलग हिस्सों को एक पार्ट में जोड़ता है = {Gerar 3 modelos} पर क्लिक करें, फिर पसंद का मॉडल बेड पर रखने के लिए उस पर क्लिक करें। / {Perninhas} पतली रेखाओं से जोड़ता है, {Aproximar} हिस्से खिसकाता है और {Mistura} दोनों थोड़ा-थोड़ा करता है। / {Diâmetro do traço} सभी रेखाएँ बराबर या चित्र जैसी रखता है। / {Atualizar: mais 3 modelos} नए विकल्प बनाता है। आपका सबसे ज़्यादा इस्तेमाल किया मॉडल पहले आता है।
k.hi मॉडल जोड़ना अलग हिस्से कनेक्टर मोटाई
ar يصل الأجزاء المنفصلة في قطعة واحدة = انقر {Gerar 3 modelos} ثم النموذج الذي تفضله لوضعه على اللوح. / {Perninhas} يصل بخطوط رفيعة، و{Aproximar} يحرّك الأجزاء، و{Mistura} يجمع بينهما. / {Diâmetro do traço} يجعل الخطوط متساوية أو كما في الرسم. / {Atualizar: mais 3 modelos} ينشئ خيارات أخرى. النموذج الأكثر استخدامًا يظهر أولًا.
k.ar نماذج نموذج وصل وصلات منفصلة سمك
fr Relie les parties détachées = Cliquez sur {Gerar 3 modelos}, puis sur le modèle voulu pour le poser sur le plateau. / {Perninhas} relie par des traits fins, {Aproximar} déplace les parties et {Mistura} fait un peu des deux. / {Diâmetro do traço} rend tous les traits égaux ou les garde comme sur le dessin. / {Atualizar: mais 3 modelos} crée d'autres options. Le modèle que vous utilisez le plus vient en premier.
k.fr modèles relier liaison détachées épaisseur
bn আলগা অংশ জুড়ে একটি পার্ট করে = {Gerar 3 modelos}-এ ক্লিক করুন, তারপর পছন্দের মডেলে ক্লিক করে বেডে রাখুন। / {Perninhas} সরু রেখায় জোড়ে, {Aproximar} অংশ সরায় আর {Mistura} দুটোই একটু করে। / {Diâmetro do traço} সব রেখা সমান বা ছবির মতো রাখে। / {Atualizar: mais 3 modelos} অন্য বিকল্প তৈরি করে। আপনি যে মডেল বেশি ব্যবহার করেন সেটি আগে আসে।
k.bn মডেল জোড়া আলগা সংযোগ পুরুত্ব
ru Соединяет отдельные части в одну деталь = Нажмите {Gerar 3 modelos}, затем щёлкните нужный вариант, чтобы поставить его на стол. / {Perninhas} соединяет тонкими линиями, {Aproximar} сдвигает части, {Mistura} делает понемногу и то и другое. / {Diâmetro do traço} делает все линии одинаковыми или оставляет как в рисунке. / {Atualizar: mais 3 modelos} создаёт другие варианты. Тот, что вы выбираете чаще, идёт первым.
k.ru варианты соединить перемычки отдельные толщина
id Menyambung bagian lepas jadi satu part = Klik {Gerar 3 modelos}, lalu model yang Anda suka untuk menaruhnya di meja. / {Perninhas} menyambung dengan garis tipis, {Aproximar} memindahkan bagian, dan {Mistura} memadukan keduanya. / {Diâmetro do traço} membuat semua garis sama atau tetap sesuai gambar. / {Atualizar: mais 3 modelos} membuat pilihan lain. Model yang paling sering Anda pakai tampil pertama.
k.id model sambung lepas penghubung tebal
# check | #checkbtn, #checks, #checktip | | Conferir impressão
k conferir verificar erro problema impressao suporte flutuando parede fina apoio falha check verify error problem print support floating thin wall overhang revisar problema soporte flotando pared fina 检查 问题 打印 支撑 悬空 薄壁
pt Procura problemas antes de imprimir = O app confere sozinho quando você para de mexer. O número no botão, em cima à direita, diz quantos pontos achou. / Clique nele para abrir a aba: cada foto mostra o ponto em vermelho. {Mostrar onde} leva até ele. / A impressora com o círculo verde riscado quer dizer que não achou nenhum problema. / É só um aviso: você pode salvar e imprimir mesmo assim.
en Looks for problems before printing = The app checks by itself when you stop editing. The number on the button, top right, says how many things it found. / Click it to open the tab: each picture shows the spot in red. {Mostrar onde} takes you there. / The printer with the crossed green circle means no problem was found. / It is only a notice: you can still save and print.
es Busca problemas antes de imprimir = La app revisa sola cuando dejas de editar. El número del botón, arriba a la derecha, dice cuántos puntos encontró. / Haz clic en él para abrir la pestaña: cada foto muestra el punto en rojo. {Mostrar onde} te lleva hasta él. / La impresora con el círculo verde tachado significa que no encontró ningún problema. / Es solo un aviso: puedes guardar e imprimir igual.
zh 打印前查找问题 = 停止编辑后，应用会自动检查。右上角按钮上的数字表示发现了几处。 / 点击它打开标签页：每张图以红色标出位置，{Mostrar onde} 可带您前往。 / 打印机上有带斜线的绿色圆圈，表示未发现问题。 / 这只是提醒，您仍可保存和打印。
hi प्रिंट से पहले समस्याएँ ढूँढता है = आप रुकते हैं तो ऐप अपने आप जाँचता है। ऊपर दाईं ओर बटन पर संख्या बताती है कि कितनी बातें मिलीं। / टैब खोलने के लिए उस पर क्लिक करें: हर तस्वीर जगह को लाल में दिखाती है। {Mostrar onde} आपको वहाँ ले जाता है। / कटे हरे घेरे वाला प्रिंटर मतलब कोई समस्या नहीं मिली। / यह केवल सूचना है: आप फिर भी सहेज और प्रिंट कर सकते हैं।
k.hi जाँच समस्या गलती प्रिंट सपोर्ट पतली दीवार
ar يبحث عن المشكلات قبل الطباعة = يفحص التطبيق تلقائيًا عندما تتوقف عن التعديل. الرقم على الزر أعلى اليمين هو عدد النقاط التي وجدها. / انقره لفتح علامة التبويب: كل صورة تُظهر الموضع بالأحمر، و{Mostrar onde} ينقلك إليه. / الطابعة ذات الدائرة الخضراء المشطوبة تعني عدم وجود مشكلات. / هذا مجرد تنبيه: يمكنك الحفظ والطباعة على أي حال.
k.ar فحص مشكلة خطأ طباعة دعامات جدار رقيق
fr Cherche les problèmes avant d'imprimer = L'app vérifie seule quand vous arrêtez de modifier. Le nombre sur le bouton, en haut à droite, indique combien de points elle a trouvés. / Cliquez dessus pour ouvrir l'onglet : chaque image montre le point en rouge. {Mostrar onde} vous y amène. / L'imprimante au cercle vert barré signifie qu'aucun problème n'a été trouvé. / C'est un simple avis : vous pouvez quand même enregistrer et imprimer.
k.fr vérifier problème erreur impression support paroi fine
bn প্রিন্টের আগে সমস্যা খোঁজে = আপনি থামলে অ্যাপ নিজেই যাচাই করে। উপরে ডানের বোতামের সংখ্যা বলে কতটি বিষয় পাওয়া গেছে। / ট্যাব খুলতে তাতে ক্লিক করুন: প্রতিটি ছবিতে জায়গাটি লাল দেখায়। {Mostrar onde} সেখানে নিয়ে যায়। / কাটা সবুজ বৃত্তসহ প্রিন্টার মানে কোনো সমস্যা নেই। / এটি শুধু একটি জানান: আপনি তবুও সেভ ও প্রিন্ট করতে পারেন।
k.bn যাচাই সমস্যা ভুল প্রিন্ট সাপোর্ট পাতলা দেয়াল
ru Ищет проблемы перед печатью = Приложение проверяет само, когда вы перестаёте менять модель. Число на кнопке справа вверху показывает, сколько мест найдено. / Нажмите её, чтобы открыть вкладку: на каждом снимке место выделено красным. {Mostrar onde} перенесёт вас туда. / Принтер с перечёркнутым зелёным кругом означает, что проблем нет. / Это только подсказка: сохранять и печатать можно в любом случае.
k.ru проверка проверить проблема ошибка печать поддержка тонкая стенка
id Mencari masalah sebelum mencetak = Aplikasi memeriksa sendiri saat Anda berhenti mengubah. Angka pada tombol di kanan atas menunjukkan berapa hal yang ditemukan. / Klik untuk membuka tab: setiap gambar menampilkan titiknya berwarna merah. {Mostrar onde} membawa Anda ke sana. / Printer dengan lingkaran hijau dicoret berarti tidak ada masalah. / Ini hanya pemberitahuan: Anda tetap bisa menyimpan dan mencetak.
k.id periksa masalah kesalahan cetak penyangga dinding tipis
# colors | #current, #palette button:not(.add) | color | Cor atual
k cor cores pintar trocar mudar paleta color colour paint change palette color pintar cambiar paleta 颜色 改变 更改 上色 调色板
pt Escolhe a cor e pinta o que está selecionado = Selecione uma peça e clique numa cor: ela muda inteira. / Sem nada selecionado, a cor vale para o {Balde} e para as próximas formas. / Duplo clique numa cor da paleta troca a cor.
en Picks the color and paints the selection = Select a part and click a color: the whole part changes. / With nothing selected, the color is used by {Balde} and the next shapes. / Double-click a palette color to change it.
es Elige el color y pinta lo seleccionado = Selecciona una pieza y haz clic en un color: cambia entera. / Sin nada seleccionado, el color vale para {Balde} y las próximas formas. / Doble clic en un color de la paleta para cambiarlo.
zh 选择颜色并给所选部件上色 = 选择部件并点击颜色，整个部件变色。 / 未选择时，颜色用于 {Balde} 和之后的形状。 / 双击调色板中的颜色可以更改它。
hi रंग चुनता है और चुने हुए को रंगता है = पार्ट चुनें और रंग पर क्लिक करें: पूरा पार्ट बदल जाता है। / कुछ न चुना हो तो रंग {Balde} और अगली आकृतियों में लगता है। / पैलेट का रंग बदलने के लिए उस पर डबल-क्लिक करें।
k.hi रंग बदलना बदलूँ रंगना पैलेट
ar يختار اللون ويلوّن المحدد = حدد قطعة وانقر لونًا: تتغير القطعة كلها. / دون تحديد يُستخدم اللون في {Balde} والأشكال التالية. / انقر لونًا في اللوحة مرتين لتغييره.
k.ar لون ألوان تغيير أغير تلوين
fr Choisit la couleur et peint la sélection = Sélectionnez une pièce et cliquez sur une couleur : toute la pièce change. / Sans sélection, la couleur sert pour {Balde} et les prochaines formes. / Double-cliquez sur une couleur de la palette pour la modifier.
k.fr couleur couleurs changer peindre palette
bn রং বাছে এবং নির্বাচিতটি রাঙায় = পার্ট নির্বাচন করে রঙে ক্লিক করুন: পুরো পার্ট বদলে যায়। / কিছু নির্বাচিত না থাকলে রংটি {Balde} ও পরের আকৃতিতে লাগে। / প্যালেটের রং বদলাতে তাতে ডাবল-ক্লিক করুন।
k.bn রং বদলানো বদলাব রাঙানো প্যালেট
ru Выбирает цвет и красит выбранное = Выберите деталь и щёлкните цвет: изменится вся деталь. / Если ничего не выбрано, цвет используют {Balde} и следующие фигуры. / Дважды щёлкните цвет палитры, чтобы изменить его.
k.ru цвет цвета изменить поменять покрасить палитра
id Memilih warna dan mewarnai pilihan = Pilih part lalu klik warna: seluruh part berubah. / Tanpa pilihan, warna dipakai oleh {Balde} dan bentuk berikutnya. / Klik dua kali warna di palet untuk mengubahnya.
k.id warna ganti mengganti ubah mewarnai palet
# palette | #palette .add | | 
k adicionar remover cor paleta mais menos add remove color plus minus agregar quitar color 添加 删除 颜色
pt Põe (+) ou tira (−) cores da paleta = Clique em + para criar uma cor nova, até 16. / Clique em − e depois nas cores que quer tirar. Clique em − de novo para terminar. / Com o − ligado, a seta traz de volta as cores removidas.
en Adds (+) or removes (−) palette colors = Click + to create a new color, up to 16. / Click − and then the colors you want to remove. Click − again to finish. / While − is on, the arrow brings removed colors back.
es Agrega (+) o quita (−) colores de la paleta = Haz clic en + para crear un color nuevo, hasta 16. / Haz clic en − y luego en los colores que quieres quitar. Otra vez en − para terminar. / Con − activo, la flecha recupera los colores quitados.
zh 添加 (+) 或移除 (−) 调色板颜色 = 点击 + 新建颜色，最多 16 种。 / 点击 −，再点击要移除的颜色。再次点击 − 结束。 / 开启 − 时，箭头可恢复已移除的颜色。
hi रंग जोड़ता (+) या हटाता (−) है = नया रंग बनाने के लिए + पर क्लिक करें, 16 तक। / − पर और फिर हटाने वाले रंगों पर क्लिक करें। समाप्त करने के लिए फिर − दबाएँ। / − चालू रहने पर तीर हटाए गए रंग वापस लाता है।
k.hi जोड़ना हटाना रंग पैलेट
ar يضيف (+) أو يزيل (−) ألوان اللوحة = انقر + لإنشاء لون جديد، حتى 16. / انقر − ثم الألوان التي تريد إزالتها. انقر − مجددًا للإنهاء. / أثناء تفعيل − يعيد السهم الألوان المُزالة.
k.ar إضافة إزالة حذف لون
fr Ajoute (+) ou retire (−) des couleurs = Cliquez sur + pour créer une couleur, jusqu'à 16. / Cliquez sur − puis sur les couleurs à retirer. Cliquez de nouveau sur − pour terminer. / Tant que − est actif, la flèche rétablit les couleurs retirées.
k.fr ajouter retirer couleur palette
bn রং যোগ (+) করে বা সরায় (−) = নতুন রং বানাতে +-এ ক্লিক করুন, 16টি পর্যন্ত। / −-এ, তারপর যে রং সরাতে চান তাতে ক্লিক করুন। শেষ করতে আবার −-এ ক্লিক করুন। / − চালু থাকলে তীরটি সরানো রং ফিরিয়ে আনে।
k.bn যোগ সরানো রং প্যালেট
ru Добавляет (+) или удаляет (−) цвета = Нажмите +, чтобы создать новый цвет, до 16. / Нажмите −, затем ненужные цвета. Ещё раз −, чтобы закончить. / Пока включён −, стрелка возвращает удалённые цвета.
k.ru добавить цвет палитра
id Menambah (+) atau menghapus (−) warna palet = Klik + untuk membuat warna baru, hingga 16. / Klik − lalu warna yang ingin dihapus. Klik − lagi untuk selesai. / Selama − aktif, panah mengembalikan warna yang dihapus.
k.id tambah hapus warna palet
# tabs | #sidebtn, #histclose, #sideclose, .checkhead button | |
k aba abas fechar abrir reabrir sumiu painel pecas x tab tabs close open reopen missing panel pestana cerrar abrir desaparecio 标签页 关闭 打开 不见了
pt Fecha e abre as abas da direita = Clique no × da aba para fechar, ou no » para só recolher. / Para reabrir, use os botões do topo: {Peças}, {Histórico}, {Conferir impressão} e {Imagem em 3D}. / Clicar de novo no mesmo botão fecha a aba. / As abas {Peças} e {Histórico} voltam quando você abre o app de novo.
en Closes and opens the tabs on the right = Click × on the tab to close it, or » to just collapse it. / To reopen, use the buttons at the top: {Peças}, {Histórico}, {Conferir impressão} and {Imagem em 3D}. / Clicking the same button again closes the tab. / The {Peças} and {Histórico} tabs come back when you open the app again.
es Cierra y abre las pestañas de la derecha = Haz clic en la × de la pestaña para cerrarla, o en » para solo contraerla. / Para reabrirla, usa los botones de arriba: {Peças}, {Histórico}, {Conferir impressão} e {Imagem em 3D}. / Otro clic en el mismo botón cierra la pestaña. / Las pestañas {Peças} y {Histórico} vuelven al abrir la app de nuevo.
zh 关闭和打开右侧标签页 = 点击标签页的 × 关闭，或点击 » 仅收起。 / 要重新打开，请使用顶部按钮：{Peças}、{Histórico}、{Conferir impressão} 和 {Imagem em 3D}。 / 再次点击同一按钮可关闭标签页。 / 重新打开应用后，{Peças} 和 {Histórico} 标签页会恢复。
hi दाईं ओर के टैब बंद करता और खोलता है = बंद करने के लिए टैब के × पर, या केवल समेटने के लिए » पर क्लिक करें। / फिर खोलने के लिए ऊपर के बटन इस्तेमाल करें: {Peças}, {Histórico}, {Conferir impressão} और {Imagem em 3D}। / उसी बटन पर दोबारा क्लिक करने से टैब बंद होता है। / ऐप फिर खोलने पर {Peças} और {Histórico} टैब लौट आते हैं।
k.hi टैब बंद खोलना गायब पैनल
ar يغلق علامات التبويب على اليمين ويفتحها = انقر × لإغلاق علامة التبويب، أو » لطيّها فقط. / لفتحها من جديد استخدم الأزرار العلوية: {Peças} و{Histórico} و{Conferir impressão} و{Imagem em 3D}. / النقر على الزر نفسه مرة أخرى يغلقها. / تعود علامتا {Peças} و{Histórico} عند فتح التطبيق من جديد.
k.ar تبويب إغلاق فتح اختفت لوحة
fr Ferme et ouvre les onglets de droite = Cliquez sur × pour fermer l'onglet, ou sur » pour le réduire seulement. / Pour le rouvrir, utilisez les boutons du haut : {Peças}, {Histórico}, {Conferir impressão} et {Imagem em 3D}. / Un nouveau clic sur le même bouton ferme l'onglet. / Les onglets {Peças} et {Histórico} reviennent quand vous rouvrez l'app.
k.fr onglet fermer ouvrir disparu panneau
bn ডানের ট্যাব বন্ধ ও খোলে = বন্ধ করতে ট্যাবের ×-এ, বা শুধু গুটাতে »-এ ক্লিক করুন। / আবার খুলতে উপরের বোতাম ব্যবহার করুন: {Peças}, {Histórico}, {Conferir impressão} ও {Imagem em 3D}। / একই বোতামে আবার ক্লিক করলে ট্যাব বন্ধ হয়। / অ্যাপ আবার খুললে {Peças} ও {Histórico} ট্যাব ফিরে আসে।
k.bn ট্যাব বন্ধ খোলা হারিয়ে প্যানেল
ru Закрывает и открывает вкладки справа = Нажмите × на вкладке, чтобы закрыть её, или », чтобы только свернуть. / Чтобы открыть снова, используйте кнопки вверху: {Peças}, {Histórico}, {Conferir impressão} и {Imagem em 3D}. / Повторное нажатие той же кнопки закрывает вкладку. / Вкладки {Peças} и {Histórico} вернутся при следующем запуске.
k.ru вкладка закрыть открыть пропала панель
id Menutup dan membuka tab di kanan = Klik × pada tab untuk menutupnya, atau » untuk menciutkannya saja. / Untuk membuka lagi, gunakan tombol di atas: {Peças}, {Histórico}, {Conferir impressão}, dan {Imagem em 3D}. / Klik lagi tombol yang sama untuk menutup tab. / Tab {Peças} dan {Histórico} kembali saat aplikasi dibuka lagi.
k.id tab tutup buka hilang panel
sem.modeling.pt Para reabrir, use os botões do topo: {Peças}, {Histórico} e {Conferir impressão}.
sem.modeling.en To reopen, use the buttons at the top: {Peças}, {Histórico} and {Conferir impressão}.
sem.modeling.es Para reabrirla, usa los botones de arriba: {Peças}, {Histórico} y {Conferir impressão}.
sem.modeling.zh 要重新打开，请使用顶部按钮：{Peças}、{Histórico} 和 {Conferir impressão}。
sem.modeling.hi फिर खोलने के लिए ऊपर के बटन इस्तेमाल करें: {Peças}, {Histórico} और {Conferir impressão}।
sem.modeling.ar لفتحها من جديد استخدم الأزرار العلوية: {Peças} و{Histórico} و{Conferir impressão}.
sem.modeling.fr Pour le rouvrir, utilisez les boutons du haut : {Peças}, {Histórico} et {Conferir impressão}.
sem.modeling.bn আবার খুলতে উপরের বোতাম ব্যবহার করুন: {Peças}, {Histórico} ও {Conferir impressão}।
sem.modeling.ru Чтобы открыть снова, используйте кнопки вверху: {Peças}, {Histórico} и {Conferir impressão}.
sem.modeling.id Untuk membuka lagi, gunakan tombol di atas: {Peças}, {Histórico}, dan {Conferir impressão}.
# panel | .mini-hide, .mini-open | | 
k painel lateral recolher minimizar esconder abrir espaco celular tela pequena panel side collapse minimize expand space phone small screen lateral ocultar espacio movil pantalla 面板 收起 展开 手机 空间
pt Recolhe ou abre este painel = Clique em », no alto do painel ou do {Histórico}, para recolher e ganhar espaço. / Fica só o nome, em pé: o do item selecionado ou {Histórico}. Clique nele para abrir de novo. / Na tela do celular, abrir um painel recolhe o outro. / Ao marcar uma área para cortar, o painel abre sozinho, porque os botões do corte ficam nele.
en Collapses or opens this panel = Click » at the top of the panel or of {Histórico} to collapse it and gain space. / Only the name stays, written vertically: the selected item or {Histórico}. Click it to open again. / On a phone screen, opening one panel collapses the other. / When you mark an area to cut, the panel opens by itself, because the cut buttons are there.
es Contrae o abre este panel = Haz clic en », arriba del panel o de {Histórico}, para contraerlo y ganar espacio. / Queda solo el nombre, en vertical: el del elemento seleccionado o {Histórico}. Haz clic en él para abrirlo. / En la pantalla del celular, abrir un panel contrae el otro. / Al marcar un área para cortar, el panel se abre solo, porque ahí están los botones del corte.
zh 收起或展开此面板 = 点击面板或 {Histórico} 顶部的 » 收起，腾出空间。 / 只保留竖排名称：所选项目或 {Histórico}，点击即可重新展开。 / 在手机屏幕上，展开一个面板会收起另一个。 / 标记切割区域时面板会自动展开，因为切割按钮在其中。
hi यह पैनल समेटता या खोलता है = जगह बढ़ाने के लिए पैनल या {Histórico} के ऊपर » पर क्लिक करें। / केवल खड़ा नाम रह जाता है: चुना हुआ आइटम या {Histórico}। फिर खोलने के लिए उस पर क्लिक करें। / फ़ोन की स्क्रीन पर एक पैनल खोलने से दूसरा सिमट जाता है। / काटने का क्षेत्र चुनने पर पैनल अपने आप खुलता है, क्योंकि कटाई के बटन वहीं हैं।
k.hi पैनल समेटना छोटा जगह फ़ोन मोबाइल स्क्रीन
ar يطوي هذه اللوحة أو يفتحها = انقر » أعلى اللوحة أو أعلى {Histórico} لطيّها وكسب مساحة. / يبقى الاسم فقط عموديًا: العنصر المحدد أو {Histórico}. انقره للفتح من جديد. / على شاشة الهاتف يؤدي فتح لوحة إلى طي الأخرى. / عند تحديد منطقة للقص تُفتح اللوحة تلقائيًا لأن أزرار القص فيها.
k.ar لوحة طي تصغير مساحة هاتف شاشة
fr Réduit ou ouvre ce panneau = Cliquez sur » en haut du panneau ou de {Histórico} pour le réduire et gagner de la place. / Seul le nom reste, à la verticale : l'élément sélectionné ou {Histórico}. Cliquez dessus pour rouvrir. / Sur un téléphone, ouvrir un panneau réduit l'autre. / Quand vous marquez une zone à couper, le panneau s'ouvre seul, car les boutons de coupe s'y trouvent.
k.fr panneau réduire fermer place téléphone écran petit
bn এই প্যানেল গুটায় বা খোলে = জায়গা বাড়াতে প্যানেল বা {Histórico}-এর উপরে »-এ ক্লিক করুন। / শুধু খাড়া নামটি থাকে: নির্বাচিত আইটেম বা {Histórico}। আবার খুলতে তাতে ক্লিক করুন। / ফোনের পর্দায় একটি প্যানেল খুললে অন্যটি গুটিয়ে যায়। / কাটার এলাকা চিহ্নিত করলে প্যানেল নিজেই খোলে, কারণ কাটার বোতাম সেখানেই।
k.bn প্যানেল গুটানো ছোট জায়গা ফোন মোবাইল পর্দা
ru Сворачивает или открывает эту панель = Нажмите » вверху панели или раздела {Histórico}, чтобы свернуть и освободить место. / Останется только вертикальное название: выбранный элемент или {Histórico}. Щёлкните его, чтобы открыть снова. / На телефоне одна открытая панель сворачивает другую. / Когда вы отмечаете область для резки, панель открывается сама: кнопки резки находятся там.
k.ru панель свернуть скрыть место телефон экран
id Menciutkan atau membuka panel ini = Klik » di atas panel atau {Histórico} untuk menciutkannya dan menambah ruang. / Hanya namanya yang tersisa, tertulis tegak: item terpilih atau {Histórico}. Klik untuk membuka lagi. / Di layar ponsel, membuka satu panel menciutkan yang lain. / Saat Anda menandai area potong, panel terbuka sendiri karena tombol potong ada di sana.
k.id panel ciutkan kecilkan tutup ruang ponsel layar
# parts | #list | parts | Peças
k pecas lista partes soltas ocultar mostrar esconder renomear parts list loose hide show rename piezas lista partes ocultar mostrar renombrar 部件 列表 隐藏 显示 重命名
pt Lista das peças e de suas partes soltas = Clique num nome para selecionar a peça; duplo clique renomeia. / {Ocultar} esconde a peça, e ela não é salva enquanto estiver oculta. / Peças com partes soltas mostram cada uma embaixo. Clique no × para apagar só aquela parte. / {Separar tudo em peças} transforma cada parte numa peça.
en List of parts and their loose sections = Click a name to select the part; double-click renames it. / {Ocultar} hides the part, and it is not saved while hidden. / Parts with loose sections list each one below. Click × to delete just that section. / {Separar tudo em peças} turns each section into a part.
es Lista de piezas y de sus partes sueltas = Haz clic en un nombre para seleccionar la pieza; doble clic la renombra. / {Ocultar} esconde la pieza, y no se guarda mientras esté oculta. / Las piezas con partes sueltas muestran cada una debajo. Haz clic en × para borrar solo esa parte. / {Separar tudo em peças} convierte cada parte en una pieza.
zh 部件及其独立部分的列表 = 点击名称选择部件，双击可重命名。 / {Ocultar} 隐藏部件，隐藏时不会被保存。 / 含独立部分的部件会在下方逐一列出。点击 × 只删除该部分。 / {Separar tudo em peças} 把每个部分变成独立部件。
hi पार्ट और उनके अलग हिस्सों की सूची = पार्ट चुनने के लिए नाम पर क्लिक करें; डबल-क्लिक से नाम बदलता है। / {Ocultar} पार्ट को छिपाता है, और छिपा रहने तक वह सहेजा नहीं जाता। / अलग हिस्से पार्ट के नीचे दिखते हैं। केवल वही हिस्सा मिटाने के लिए × पर क्लिक करें। / {Separar tudo em peças} हर हिस्से को पार्ट बना देता है।
k.hi सूची छिपाना दिखाना नाम पार्ट
ar قائمة القطع وأجزائها المنفصلة = انقر اسمًا لتحديد القطعة، والنقر المزدوج يعيد تسميتها. / {Ocultar} يخفي القطعة، ولا تُحفظ ما دامت مخفية. / تُدرج الأجزاء المنفصلة أسفل القطعة. انقر × لحذف ذلك الجزء فقط. / {Separar tudo em peças} يحوّل كل جزء إلى قطعة.
k.ar قائمة قطع إخفاء إظهار تسمية
fr Liste des pièces et de leurs parties = Cliquez sur un nom pour sélectionner la pièce ; un double-clic la renomme. / {Ocultar} masque la pièce, qui n'est pas enregistrée tant qu'elle est masquée. / Les parties détachées sont listées sous la pièce. Cliquez sur × pour supprimer seulement celle-là. / {Separar tudo em peças} transforme chaque partie en pièce.
k.fr pièces liste masquer afficher cacher renommer détachée
bn পার্ট ও তাদের আলগা অংশের তালিকা = পার্ট নির্বাচন করতে নামে ক্লিক করুন; ডাবল-ক্লিকে নাম বদলায়। / {Ocultar} পার্টটি লুকায়, আর লুকানো থাকলে তা সেভ হয় না। / আলগা অংশ পার্টের নিচে থাকে। শুধু ওই অংশ মুছতে ×-এ ক্লিক করুন। / {Separar tudo em peças} প্রতিটি অংশকে পার্ট বানায়।
k.bn তালিকা লুকানো দেখানো নাম পার্ট
ru Список деталей и их отдельных частей = Щёлкните название, чтобы выбрать деталь; двойной щелчок переименовывает. / {Ocultar} скрывает деталь; скрытая деталь не сохраняется. / Отдельные части показаны под деталью. Щёлкните ×, чтобы удалить только эту часть. / {Separar tudo em peças} превращает каждую часть в деталь.
k.ru детали список скрыть показать переименовать
id Daftar part dan bagian lepasnya = Klik nama untuk memilih part; klik dua kali mengganti namanya. / {Ocultar} menyembunyikan part, dan part itu tidak disimpan selama tersembunyi. / Bagian lepas tercantum di bawah part. Klik × untuk menghapus bagian itu saja. / {Separar tudo em peças} mengubah setiap bagian menjadi part.
k.id daftar part sembunyikan tampilkan nama lepas
# solo | #solorow | | Mostrar só o selecionado
k mostrar so selecionado sumiu desapareceu escondeu pecas somem show only selected disappeared missing hidden vanished mostrar solo desaparecio 只显示 消失 不见
pt Esconde o resto enquanto algo é selecionado = Marcado, só a peça selecionada fica na tela. / As outras não foram apagadas: clique fora da peça para vê-las de novo. / Segure Shift para vê-las por um momento. / Desmarque para ver sempre todas.
en Hides the rest while something is selected = Checked, only the selected part stays on screen. / The others were not deleted: click outside the part to see them again. / Hold Shift to see them for a moment. / Uncheck it to always see all.
es Oculta el resto mientras algo está elegido = Marcado, solo la pieza seleccionada queda en pantalla. / Las otras no se borraron: haz clic fuera de la pieza para verlas. / Mantén Shift para verlas un momento. / Desmárcalo para ver siempre todas.
zh 选中时隐藏其他部件 = 勾选后，屏幕上只显示所选部件。 / 其他部件并未删除：点击空白处即可重新显示。 / 按住 Shift 可临时显示。 / 取消勾选则始终显示全部。
hi कुछ चुना होने पर बाकी छिपाता है = चालू होने पर केवल चुना हुआ पार्ट दिखता है। / बाकी मिटे नहीं हैं: फिर देखने के लिए पार्ट के बाहर क्लिक करें। / थोड़ी देर देखने के लिए Shift दबाए रखें। / हमेशा सब देखने के लिए इसे बंद करें।
k.hi गायब गुम केवल चुना
ar يخفي الباقي ما دام هناك شيء محدد = عند تفعيله تبقى القطعة المحددة فقط على الشاشة. / لم تُحذف القطع الأخرى: انقر خارج القطعة لرؤيتها من جديد. / اضغط Shift لرؤيتها للحظة. / عطّله لرؤية الكل دائمًا.
k.ar اختفت اختفى تختفي فقط المحدد
fr Masque le reste pendant une sélection = Coché, seule la pièce sélectionnée reste à l'écran. / Les autres n'ont pas été supprimées : cliquez hors de la pièce pour les revoir. / Maintenez Maj pour les voir un instant. / Décochez pour toujours tout voir.
k.fr disparu disparaît disparues disparaissent cachées seulement
bn কিছু নির্বাচিত থাকলে বাকি সব লুকায় = চালু থাকলে শুধু নির্বাচিত পার্ট দেখা যায়। / বাকিগুলো মোছা হয়নি: আবার দেখতে পার্টের বাইরে ক্লিক করুন। / কিছুক্ষণের জন্য দেখতে Shift চেপে রাখুন। / সবসময় সব দেখতে এটি বন্ধ করুন।
k.bn উধাও হারিয়ে গায়েব শুধু নির্বাচিত
ru Скрывает остальное, пока что-то выбрано = Если включено, на экране только выбранная деталь. / Остальные не удалены: щёлкните вне детали, чтобы увидеть их снова. / Удерживайте Shift, чтобы увидеть их на время. / Выключите, чтобы всегда видеть всё.
k.ru пропали пропала исчезли исчезла только выбранное
id Menyembunyikan yang lain saat ada pilihan = Jika dicentang, hanya part terpilih yang terlihat. / Yang lain tidak dihapus: klik di luar part untuk melihatnya lagi. / Tahan Shift untuk melihatnya sebentar. / Hapus centang agar semua selalu terlihat.
k.id hilang menghilang lenyap hanya
# final | #finalrow | negative | Ver resultado final
k resultado final previa ver corte result preview final resultado vista 结果 预览
pt Mostra a peça já cortada pelos negativos = Aparece quando há algum item negativo. / Marque para ver como a peça vai sair na impressão. / Desmarque para voltar a editar o item negativo.
en Shows the part already cut by negatives = It appears when there is a negative item. / Check it to see how the part will print. / Uncheck it to go back to editing the negative item.
es Muestra la pieza ya cortada por negativos = Aparece cuando hay algún elemento negativo. / Márcalo para ver cómo saldrá la pieza impresa. / Desmárcalo para volver a editar el elemento negativo.
zh 显示被负体积切割后的部件 = 有负体积时才会出现。 / 勾选可查看打印后的效果。 / 取消勾选可继续编辑负体积。
hi नेगेटिव से कटा हुआ पार्ट दिखाता है = नेगेटिव आइटम होने पर ही दिखता है। / पार्ट कैसा प्रिंट होगा यह देखने के लिए चालू करें। / नेगेटिव आइटम फिर बदलने के लिए बंद करें।
k.hi अंतिम परिणाम पूर्वावलोकन
ar يُظهر القطعة بعد طرح العناصر السالبة = يظهر عند وجود عنصر سالب. / فعّله لترى القطعة كما ستُطبع. / عطّله للعودة إلى تعديل العنصر السالب.
k.ar نتيجة نهائية معاينة
fr Montre la pièce coupée par les négatifs = Cette option apparaît quand il y a un élément négatif. / Cochez-la pour voir la pièce telle qu'elle sera imprimée. / Décochez-la pour modifier de nouveau l'élément négatif.
k.fr résultat final aperçu
bn নেগেটিভে কাটা পার্টটি দেখায় = নেগেটিভ আইটেম থাকলে এটি দেখা যায়। / পার্ট কেমন প্রিন্ট হবে দেখতে চালু করুন। / নেগেটিভ আইটেম আবার বদলাতে বন্ধ করুন।
k.bn চূড়ান্ত ফল প্রিভিউ
ru Показывает деталь после вычета негативов = Появляется, когда есть негатив. / Включите, чтобы увидеть деталь такой, какой она напечатается. / Выключите, чтобы снова править негатив.
k.ru итог результат просмотр
id Menampilkan part setelah dipotong negatif = Muncul bila ada item negatif. / Centang untuk melihat hasil cetaknya nanti. / Hapus centang untuk kembali mengedit item negatif.
k.id hasil akhir pratinjau
# neg | #negrow | negative | Negativo
k negativo furo furar buraco gravar cavar subtrair vazar oco negative hole drill engrave subtract carve negativo agujero perforar grabar restar 负体积 孔 打孔 挖 减去
pt O item tira material em vez de somar = Ponha um item dentro da peça ou encostado nela. / Selecione esse item e marque {Negativo}, no painel da direita. / Ele fica azul transparente e cava as peças em que encosta. / Marque {Ver resultado final} para conferir. O arquivo salvo já sai cortado.
en The item removes material instead of adding = Place an item inside the part or overlapping it. / Select that item and check {Negativo} in the right panel. / It turns transparent blue and carves the parts it touches. / Check {Ver resultado final} to review. The saved file is already cut.
es El elemento quita material en vez de sumar = Pon un elemento dentro de la pieza o superpuesto. / Selecciónalo y marca {Negativo}, en el panel derecho. / Se vuelve azul transparente y excava las piezas que toca. / Marca {Ver resultado final} para revisar. El archivo guardado ya sale cortado.
zh 该项目去除材料而不是增加 = 把一个项目放在部件内部或与其重叠。 / 选中它，在右侧面板勾选 {Negativo}。 / 它会变成透明蓝色，并挖去接触到的部件。 / 勾选 {Ver resultado final} 查看。保存的文件已完成切割。
hi आइटम सामग्री जोड़ने के बजाय हटाता है = आइटम को पार्ट के अंदर या उससे सटाकर रखें। / वह आइटम चुनें और दाएँ पैनल में {Negativo} चालू करें। / वह पारदर्शी नीला हो जाता है और छुए हुए पार्ट को काटता है। / जाँचने के लिए {Ver resultado final} चालू करें। सहेजी गई फ़ाइल पहले से कटी होती है।
k.hi नेगेटिव छेद घटाना खोदना
ar العنصر يزيل المادة بدل إضافتها = ضع عنصرًا داخل القطعة أو متداخلًا معها. / حدد ذلك العنصر وفعّل {Negativo} في اللوحة اليمنى. / يصبح أزرق شفافًا ويحفر القطع التي يلمسها. / فعّل {Ver resultado final} للتحقق. الملف المحفوظ يكون مقصوصًا.
k.ar سالب ثقب حفر طرح نقش تجويف
fr L'élément retire de la matière = Placez un élément dans la pièce ou à cheval dessus. / Sélectionnez cet élément et cochez {Negativo} dans le panneau de droite. / Il devient bleu transparent et creuse les pièces qu'il touche. / Cochez {Ver resultado final} pour vérifier. Le fichier enregistré est déjà coupé.
k.fr négatif creuser soustraire trou percer graver
bn আইটেমটি যোগ না করে উপাদান সরায় = আইটেমটি পার্টের ভেতরে বা তার উপর চাপিয়ে রাখুন। / সেটি নির্বাচন করে ডান প্যানেলে {Negativo} চালু করুন। / এটি স্বচ্ছ নীল হয় এবং যে পার্ট ছোঁয় তা কাটে। / যাচাই করতে {Ver resultado final} চালু করুন। সেভ করা ফাইলে কাটা থাকেই।
k.bn নেগেটিভ ছিদ্র বাদ খোদাই
ru Элемент убирает материал, а не добавляет = Поместите элемент внутрь детали или внахлёст. / Выберите его и включите {Negativo} на панели справа. / Он станет прозрачно-синим и вырежет детали, которых касается. / Включите {Ver resultado final} для проверки. В сохранённом файле всё уже вырезано.
k.ru негатив отверстие вычесть вырезать дырка гравировать
id Item membuang material, bukan menambah = Letakkan item di dalam part atau menumpuk dengannya. / Pilih item itu dan centang {Negativo} di panel kanan. / Item menjadi biru transparan dan melubangi part yang disentuhnya. / Centang {Ver resultado final} untuk memeriksa. File yang disimpan sudah terpotong.
k.id negatif lubang melubangi kurangi ukir
# wordedit | #wordbox | words | Palavras
k editar texto mudar palavra edit text change word editar texto cambiar 编辑 修改 文字
pt Muda o texto da palavra selecionada = Selecione a palavra na peça. / Mude texto, fonte, tamanho ou profundidade no painel. / Aperte Enter para aplicar; Shift+Enter pula linha.
en Changes the text of the selected word = Select the word on the part. / Change text, font, size or depth in the panel. / Press Enter to apply; Shift+Enter adds a line.
es Cambia el texto de la palabra seleccionada = Selecciona la palabra en la pieza. / Cambia texto, fuente, tamaño o profundidad en el panel. / Pulsa Enter para aplicar; Shift+Enter salta de línea.
zh 修改所选文字的内容 = 选中部件上的文字。 / 在面板中修改文字、字体、大小或深度。 / 按 Enter 应用，Shift+Enter 换行。
hi चुने हुए शब्द का पाठ बदलता है = पार्ट पर शब्द चुनें। / पैनल में पाठ, फ़ॉन्ट, आकार या गहराई बदलें। / लागू करने के लिए Enter दबाएँ; Shift+Enter नई पंक्ति जोड़ता है।
k.hi बदलना पाठ शब्द संपादन
ar يغيّر نص الكلمة المحددة = حدد الكلمة على القطعة. / غيّر النص أو الخط أو الحجم أو العمق في اللوحة. / اضغط Enter للتطبيق، وShift+Enter لإضافة سطر.
k.ar تعديل تغيير نص كلمة
fr Change le texte du mot sélectionné = Sélectionnez le mot sur la pièce. / Changez le texte, la police, la taille ou la profondeur dans le panneau. / Appuyez sur Entrée pour appliquer ; Maj+Entrée ajoute une ligne.
k.fr modifier changer texte mot
bn নির্বাচিত শব্দের লেখা বদলায় = পার্টের উপর শব্দটি নির্বাচন করুন। / প্যানেলে লেখা, ফন্ট, মাপ বা গভীরতা বদলান। / প্রয়োগ করতে Enter চাপুন; Shift+Enter নতুন লাইন যোগ করে।
k.bn সম্পাদনা বদলানো লেখা শব্দ
ru Меняет текст выбранного слова = Выберите слово на детали. / Измените текст, шрифт, размер или глубину на панели. / Enter применяет; Shift+Enter добавляет строку.
k.ru изменить редактировать текст слово
id Mengubah teks dari kata yang dipilih = Pilih kata pada part. / Ubah teks, font, ukuran, atau kedalaman di panel. / Tekan Enter untuk menerapkan; Shift+Enter menambah baris.
k.id edit mengedit ubah teks kata
# dims | #dims, #lock, label:has(#lock), #unscale | scale | Dimensões
k dimensao tamanho medida mm altura largura comprimento porcentagem aumentar diminuir proporcional size dimension height width length percent resize tamano medida alto ancho largo 尺寸 大小 高度 宽度 长度 比例
pt Muda o tamanho em mm ou em % = Selecione a peça. / Em {Tamanho}, digite a medida em mm; em {Escala}, a porcentagem. / X é a largura, Y é o comprimento e Z é a altura. / Desmarque {Aumentar proporcionalmente} para mudar só uma medida.
en Changes the size in mm or % = Select the part. / Under {Tamanho}, type the measure in mm; under {Escala}, the percentage. / X is width, Y is length and Z is height. / Uncheck {Aumentar proporcionalmente} to change just one measure.
es Cambia el tamaño en mm o en % = Selecciona la pieza. / En {Tamanho}, escribe la medida en mm; en {Escala}, el porcentaje. / X es el ancho, Y es el largo y Z es la altura. / Desmarca {Aumentar proporcionalmente} para cambiar solo una medida.
zh 按 mm 或 % 修改大小 = 选择部件。 / 在 {Tamanho} 中输入 mm，在 {Escala} 中输入百分比。 / X 为宽度，Y 为长度，Z 为高度。 / 取消勾选 {Aumentar proporcionalmente} 可只改一个尺寸。
hi आकार मिमी या % में बदलता है = पार्ट चुनें। / {Tamanho} में मिमी में माप लिखें; {Escala} में प्रतिशत। / X चौड़ाई, Y लंबाई और Z ऊँचाई है। / केवल एक माप बदलने के लिए {Aumentar proporcionalmente} बंद करें।
k.hi आकार माप ऊँचाई चौड़ाई लंबाई प्रतिशत बड़ा छोटा
ar يغيّر الحجم بالمليمتر أو بالنسبة % = حدد القطعة. / في {Tamanho} اكتب المقاس بالمليمتر، وفي {Escala} النسبة المئوية. / X هو العرض وY الطول وZ الارتفاع. / عطّل {Aumentar proporcionalmente} لتغيير مقاس واحد فقط.
k.ar حجم أبعاد مقاس ارتفاع عرض طول نسبة تكبير تصغير أكبر أصغر
fr Change la taille en mm ou en % = Sélectionnez la pièce. / Dans {Tamanho}, saisissez la mesure en mm ; dans {Escala}, le pourcentage. / X est la largeur, Y la longueur et Z la hauteur. / Décochez {Aumentar proporcionalmente} pour changer une seule mesure.
k.fr taille dimension hauteur largeur longueur pourcentage agrandir réduire mesure
bn মিমি বা %-এ মাপ বদলায় = পার্ট নির্বাচন করুন। / {Tamanho}-এ মিমি-তে মাপ লিখুন; {Escala}-এ শতাংশ। / X প্রস্থ, Y দৈর্ঘ্য এবং Z উচ্চতা। / শুধু একটি মাপ বদলাতে {Aumentar proporcionalmente} বন্ধ করুন।
k.bn মাপ পরিমাপ উচ্চতা প্রস্থ দৈর্ঘ্য শতাংশ বড় ছোট
ru Меняет размер в мм или % = Выберите деталь. / В строке {Tamanho} введите размер в мм, в строке {Escala} — проценты. / X — ширина, Y — длина, Z — высота. / Выключите {Aumentar proporcionalmente}, чтобы менять только один размер.
k.ru размер размеры высота ширина длина процент увеличить уменьшить больше меньше
id Mengubah ukuran dalam mm atau % = Pilih part. / Di {Tamanho}, ketik ukuran dalam mm; di {Escala}, persentasenya. / X adalah lebar, Y panjang, dan Z tinggi. / Hapus centang {Aumentar proporcionalmente} untuk mengubah satu ukuran saja.
k.id ukuran dimensi tinggi lebar panjang persen besar kecil perbesar perkecil
# pos | #pos | move | Posição (mm)
k posicao lugar exato coordenada position exact place coordinate posicion lugar exacto 位置 坐标
pt Posição exata na mesa, em mm = Selecione a peça e digite o valor. / X e Y iguais a 0 é o centro da mesa. / Z é a altura da parte de baixo da peça: 0 é encostada na mesa.
en Exact position on the bed, in mm = Select the part and type the value. / X and Y at 0 is the center of the bed. / Z is the height of the part's bottom: 0 is resting on the bed.
es Posición exacta en la cama, en mm = Selecciona la pieza y escribe el valor. / X e Y en 0 es el centro de la cama. / Z es la altura de la base de la pieza: 0 es apoyada en la cama.
zh 在打印板上的精确位置 (mm) = 选择部件并输入数值。 / X 和 Y 为 0 表示打印板中心。 / Z 是部件底部高度：0 表示贴在打印板上。
hi बेड पर सटीक स्थिति, मिमी में = पार्ट चुनें और मान लिखें। / X और Y का 0 बेड का बीच है। / Z पार्ट के निचले सिरे की ऊँचाई है: 0 मतलब बेड पर टिका हुआ।
k.hi स्थिति सटीक जगह निर्देशांक
ar الموضع الدقيق على اللوح بالمليمتر = حدد القطعة واكتب القيمة. / عندما يكون X وY صفرًا فهذا وسط اللوح. / Z هو ارتفاع أسفل القطعة: 0 يعني أنها على اللوح.
k.ar موضع مكان دقيق إحداثيات
fr Position exacte sur le plateau, en mm = Sélectionnez la pièce et saisissez la valeur. / X et Y à 0 correspondent au centre du plateau. / Z est la hauteur du bas de la pièce : 0 signifie posée sur le plateau.
k.fr position exacte endroit coordonnées
bn বেডে নিখুঁত অবস্থান, মিমি = পার্ট নির্বাচন করে মান লিখুন। / X ও Y-এর 0 হলো বেডের মাঝখান। / Z হলো পার্টের তলার উচ্চতা: 0 মানে বেডের উপর বসা।
k.bn অবস্থান নিখুঁত জায়গা স্থানাঙ্ক
ru Точное положение на столе в мм = Выберите деталь и введите значение. / X и Y, равные 0, — центр стола. / Z — высота низа детали: 0 значит, что она стоит на столе.
k.ru положение точное место координаты
id Posisi tepat di meja, dalam mm = Pilih part lalu ketik nilainya. / X dan Y pada 0 adalah tengah meja. / Z adalah tinggi sisi bawah part: 0 berarti menempel di meja.
k.id posisi tepat letak koordinat
# rot | .row:has(#deg) | rotate | Girar
k girar graus lado side deitar pe virar 90 rotate degrees lay flat stand girar grados acostar 旋转 度 放平
pt Gira a peça pelos graus digitados = Selecione a peça e digite os graus, como 90. / Clique em X, Y ou Z. X e Y deitam ou levantam a peça; Z gira sobre a mesa. / Depois use {Pôr na mesa} para encostá-la.
en Rotates the part by the degrees typed = Select the part and type the degrees, such as 90. / Click X, Y or Z. X and Y lay it down or stand it up; Z turns it on the bed. / Then use {Pôr na mesa} to rest it.
es Gira la pieza los grados escritos = Selecciona la pieza y escribe los grados, como 90. / Haz clic en X, Y o Z. X e Y la acuestan o levantan; Z la gira sobre la cama. / Luego usa {Pôr na mesa} para apoyarla.
zh 按输入的角度旋转部件 = 选择部件并输入角度，例如 90。 / 点击 X、Y 或 Z。X 和 Y 让部件躺下或立起，Z 在打印板上转动。 / 然后用 {Pôr na mesa} 贴到打印板。
hi लिखी गई डिग्री से पार्ट घुमाता है = पार्ट चुनें और डिग्री लिखें, जैसे 90। / X, Y या Z पर क्लिक करें। X और Y उसे लिटाते या खड़ा करते हैं; Z बेड पर घुमाता है। / फिर टिकाने के लिए {Pôr na mesa} का उपयोग करें।
k.hi घुमाना डिग्री लिटाना खड़ा
ar يدوّر القطعة بالدرجات المكتوبة = حدد القطعة واكتب الدرجات، مثل 90. / انقر X أو Y أو Z. يقوم X وY بإمالتها أو إيقافها، وZ يديرها على اللوح. / ثم استخدم {Pôr na mesa} لوضعها.
k.ar تدوير درجات إمالة
fr Pivote la pièce du nombre de degrés saisi = Sélectionnez la pièce et saisissez les degrés, par exemple 90. / Cliquez sur X, Y ou Z. X et Y la couchent ou la redressent ; Z la tourne sur le plateau. / Utilisez ensuite {Pôr na mesa} pour la poser.
k.fr pivoter tourner degrés coucher debout
bn লেখা ডিগ্রি অনুযায়ী পার্ট ঘোরায় = পার্ট নির্বাচন করে ডিগ্রি লিখুন, যেমন 90। / X, Y বা Z-এ ক্লিক করুন। X ও Y এটিকে শোয়ায় বা দাঁড় করায়; Z বেডের উপর ঘোরায়। / তারপর বসাতে {Pôr na mesa} ব্যবহার করুন।
k.bn ঘোরানো ডিগ্রি শোয়ানো দাঁড়
ru Поворачивает деталь на заданные градусы = Выберите деталь и введите градусы, например 90. / Нажмите X, Y или Z. X и Y кладут или ставят её, Z поворачивает на столе. / Затем используйте {Pôr na mesa}, чтобы поставить её.
k.ru повернуть градусы положить поставить вращать
id Memutar part sebesar derajat yang diketik = Pilih part lalu ketik derajatnya, misalnya 90. / Klik X, Y, atau Z. X dan Y merebahkan atau menegakkannya; Z memutarnya di atas meja. / Lalu gunakan {Pôr na mesa} untuk meletakkannya.
k.id putar memutar derajat rebahkan tegak
# dup | [data-act=dup] | | Duplicar
k duplicar copiar copia repetir ctrl d duplicate copy repeat clone duplicar copiar 复制 副本 ctrl c v colar paste pegar 粘贴
pt Cria uma cópia da peça = Selecione a peça e clique em {Duplicar}, ou use Ctrl+D. / A cópia aparece um pouco ao lado, já selecionada. Arraste para o lugar. / Ctrl+C copia e Ctrl+V cola quantas vezes quiser.
en Makes a copy of the part = Select the part and click {Duplicar}, or press Ctrl+D. / The copy appears slightly to the side, already selected. Drag it into place. / Ctrl+C copies and Ctrl+V pastes as many times as you like.
es Crea una copia de la pieza = Selecciona la pieza y haz clic en {Duplicar}, o usa Ctrl+D. / La copia aparece un poco al lado, ya seleccionada. Arrástrala a su lugar. / Ctrl+C copia y Ctrl+V pega las veces que quieras.
zh 创建部件的副本 = 选择部件并点击 {Duplicar}，或按 Ctrl+D。 / 副本出现在旁边并已选中，拖到合适位置即可。 / Ctrl+C 复制，Ctrl+V 可多次粘贴。
hi पार्ट की कॉपी बनाता है = पार्ट चुनें और {Duplicar} पर क्लिक करें, या Ctrl+D दबाएँ। / कॉपी थोड़ा बगल में, पहले से चुनी हुई दिखती है। उसे जगह पर खींचें। / Ctrl+C कॉपी करता है और Ctrl+V जितनी बार चाहें चिपकाता है।
k.hi कॉपी नकल दोहराना प्रति
ar ينشئ نسخة من القطعة = حدد القطعة وانقر {Duplicar} أو اضغط Ctrl+D. / تظهر النسخة إلى الجانب قليلًا وهي محددة. اسحبها إلى مكانها. / Ctrl+C ينسخ وCtrl+V يلصق بعدد المرات التي تريدها.
k.ar تكرار نسخ أنسخ نسخة
fr Fait une copie de la pièce = Sélectionnez la pièce et cliquez sur {Duplicar}, ou appuyez sur Ctrl+D. / La copie apparaît un peu à côté, déjà sélectionnée. Faites-la glisser à sa place. / Ctrl+C copie et Ctrl+V colle autant de fois que vous voulez.
k.fr dupliquer copier copie répéter
bn পার্টের একটি কপি বানায় = পার্ট নির্বাচন করে {Duplicar}-এ ক্লিক করুন, বা Ctrl+D চাপুন। / কপিটি একটু পাশে, নির্বাচিত অবস্থায় আসে। জায়গামতো টানুন। / Ctrl+C কপি করে আর Ctrl+V যতবার খুশি পেস্ট করে।
k.bn কপি নকল প্রতিলিপি
ru Делает копию детали = Выберите деталь и нажмите {Duplicar} или Ctrl+D. / Копия появится чуть в стороне, уже выбранная. Перетащите её на место. / Ctrl+C копирует, Ctrl+V вставляет сколько угодно раз.
k.ru дублировать копировать копия скопировать
id Membuat salinan part = Pilih part lalu klik {Duplicar}, atau tekan Ctrl+D. / Salinan muncul sedikit di samping dan sudah terpilih. Seret ke tempatnya. / Ctrl+C menyalin dan Ctrl+V menempel sebanyak yang Anda mau.
k.id duplikat salin menyalin salinan gandakan
# del | [data-act=del] | | Excluir
k excluir apagar deletar remover delete remove erase borrar eliminar quitar 删除 移除
pt Apaga a peça selecionada = Selecione a peça ou uma parte solta. / Clique em {Excluir} ou aperte Delete. / Apagou sem querer? Use Ctrl+Z.
en Deletes the selected part = Select the part or a loose section. / Click {Excluir} or press Delete. / Deleted by mistake? Use Ctrl+Z.
es Borra la pieza seleccionada = Selecciona la pieza o una parte suelta. / Haz clic en {Excluir} o pulsa Delete. / ¿La borraste sin querer? Usa Ctrl+Z.
zh 删除所选部件 = 选择部件或其中的独立部分。 / 点击 {Excluir} 或按 Delete 键。 / 误删了？按 Ctrl+Z。
hi चुना हुआ पार्ट मिटाता है = पार्ट या कोई अलग हिस्सा चुनें। / {Excluir} पर क्लिक करें या Delete दबाएँ। / गलती से मिट गया? Ctrl+Z दबाएँ।
k.hi मिटाना मिटाऊँ हटाना डिलीट
ar يحذف القطعة المحددة = حدد القطعة أو جزءًا منفصلًا. / انقر {Excluir} أو اضغط Delete. / حذفتها بالخطأ؟ استخدم Ctrl+Z.
k.ar حذف أحذف مسح إزالة
fr Supprime la pièce sélectionnée = Sélectionnez la pièce ou une partie détachée. / Cliquez sur {Excluir} ou appuyez sur Suppr. / Supprimée par erreur ? Utilisez Ctrl+Z.
k.fr supprimer effacer enlever
bn নির্বাচিত পার্ট মোছে = পার্ট বা একটি আলগা অংশ নির্বাচন করুন। / {Excluir}-এ ক্লিক করুন বা Delete চাপুন। / ভুলে মুছেছেন? Ctrl+Z চাপুন।
k.bn মোছা মুছব মুছুন ডিলিট
ru Удаляет выбранную деталь = Выберите деталь или отдельную часть. / Нажмите {Excluir} или клавишу Delete. / Удалили случайно? Нажмите Ctrl+Z.
k.ru удалить стереть убрать
id Menghapus part yang dipilih = Pilih part atau sebuah bagian lepas. / Klik {Excluir} atau tekan Delete. / Terhapus karena salah? Gunakan Ctrl+Z.
k.id hapus menghapus buang
# mirror | [data-act=mirror] | mirror | Espelhar
k espelhar espelho inverter lado mirror flip reverse espejo reflejar invertir 镜像 翻转
pt Inverte a peça da esquerda para a direita = Selecione a peça. / Clique em {Espelhar}. Textos ficam ao contrário, como num espelho.
en Flips the part from left to right = Select the part. / Click {Espelhar}. Text becomes reversed, as in a mirror.
es Invierte la pieza de izquierda a derecha = Selecciona la pieza. / Haz clic en {Espelhar}. Los textos quedan al revés, como en un espejo.
zh 将部件左右翻转 = 选择部件。 / 点击 {Espelhar}。文字会像镜子里一样反过来。
hi पार्ट को बाएँ से दाएँ पलटता है = पार्ट चुनें। / {Espelhar} पर क्लिक करें। पाठ उल्टा हो जाता है, जैसे शीशे में।
k.hi शीशा पलटना उल्टा दर्पण
ar يعكس القطعة من اليسار إلى اليمين = حدد القطعة. / انقر {Espelhar}. يصبح النص معكوسًا كما في المرآة.
k.ar عكس مرآة قلب
fr Inverse la pièce de gauche à droite = Sélectionnez la pièce. / Cliquez sur {Espelhar}. Le texte devient inversé, comme dans un miroir.
k.fr miroir inverser retourner symétrie
bn পার্ট বাম থেকে ডানে উল্টায় = পার্ট নির্বাচন করুন। / {Espelhar}-এ ক্লিক করুন। লেখা আয়নার মতো উল্টে যায়।
k.bn আয়না উল্টানো প্রতিবিম্ব
ru Отражает деталь слева направо = Выберите деталь. / Нажмите {Espelhar}. Текст станет перевёрнутым, как в зеркале.
k.ru зеркало отразить перевернуть
id Membalik part dari kiri ke kanan = Pilih part. / Klik {Espelhar}. Teks menjadi terbalik, seperti di cermin.
k.id cermin cerminkan balik membalik
# base | [data-act=base] | color | Cor da peça
k cor peca inteira whole part color color pieza entera 整个 部件 颜色
pt Pinta a peça inteira com a cor atual = Escolha a cor na paleta. / Selecione a peça e clique em {Cor da peça}.
en Paints the whole part with the current color = Pick the color in the palette. / Select the part and click {Cor da peça}.
es Pinta toda la pieza con el color actual = Elige el color en la paleta. / Selecciona la pieza y haz clic en {Cor da peça}.
zh 用当前颜色涂满整个部件 = 在调色板中选择颜色。 / 选择部件并点击 {Cor da peça}。
hi पूरा पार्ट मौजूदा रंग से रंगता है = पैलेट से रंग चुनें। / पार्ट चुनें और {Cor da peça} पर क्लिक करें।
k.hi पूरा रंग
ar يلوّن القطعة كلها باللون الحالي = اختر اللون من لوحة الألوان. / حدد القطعة وانقر {Cor da peça}.
k.ar لون كاملة كلها
fr Peint toute la pièce avec la couleur actuelle = Choisissez la couleur dans la palette. / Sélectionnez la pièce et cliquez sur {Cor da peça}.
k.fr couleur entière toute
bn পুরো পার্ট বর্তমান রঙে রাঙায় = প্যালেট থেকে রং বাছুন। / পার্ট নির্বাচন করে {Cor da peça}-এ ক্লিক করুন।
k.bn পুরো রং
ru Красит всю деталь текущим цветом = Выберите цвет в палитре. / Выберите деталь и нажмите {Cor da peça}.
k.ru цвет целиком вся
id Mewarnai seluruh part dengan warna saat ini = Pilih warna di palet. / Pilih part lalu klik {Cor da peça}.
k.id warna seluruh
# combine | [data-act=combine] | combine | Combinar
k combinar base texto text unir juntar duas two dos colar fundir uma so combine join merge glue union combinar unir juntar pegar 合并 连接 组合
pt Une as peças selecionadas numa só = Encoste ou sobreponha as peças. / Selecione todas, com Shift+clique. / Clique em {Combinar}. / Se houver itens negativos na seleção, eles são descontados.
en Joins the selected parts into one = Make the parts touch or overlap. / Select them all with Shift+click. / Click {Combinar}. / Negative items in the selection are subtracted.
es Une las piezas seleccionadas en una sola = Haz que las piezas se toquen o superpongan. / Selecciónalas todas con Shift+clic. / Haz clic en {Combinar}. / Los elementos negativos de la selección se restan.
zh 把所选部件合为一个 = 让部件接触或重叠。 / 用 Shift+点击全部选中。 / 点击 {Combinar}。 / 选区中的负体积会被减去。
hi चुने हुए पार्ट को जोड़कर एक बनाता है = पार्ट को आपस में छूने या चढ़ने दें। / Shift+क्लिक से सभी चुनें। / {Combinar} पर क्लिक करें। / चुने हुए नेगेटिव आइटम घटा दिए जाते हैं।
k.hi जोड़ें जोड़ना जोड़ूँ मिलाना एक चिपकाना दो
ar يجمع القطع المحددة في قطعة واحدة = اجعل القطع متلامسة أو متداخلة. / حددها كلها بواسطة Shift+نقرة. / انقر {Combinar}. / تُطرح العناصر السالبة المحددة.
k.ar دمج أدمج جمع ربط لصق توحيد قطعتين
fr Réunit les pièces sélectionnées en une seule = Faites en sorte que les pièces se touchent ou se chevauchent. / Sélectionnez-les toutes avec Maj+clic. / Cliquez sur {Combinar}. / Les éléments négatifs sélectionnés sont soustraits.
k.fr combiner réunir joindre fusionner coller unir assembler
bn নির্বাচিত পার্টগুলো জুড়ে একটি করে = পার্টগুলো একে অপরকে ছুঁয়ে বা চেপে রাখুন। / Shift+ক্লিকে সবগুলো নির্বাচন করুন। / {Combinar}-এ ক্লিক করুন। / নির্বাচিত নেগেটিভ আইটেম বাদ যায়।
k.bn জোড়া জোড়ানো জুড়ব একত্র আঠা
ru Соединяет выбранные детали в одну = Сделайте так, чтобы детали касались или пересекались. / Выберите их все через Shift+щелчок. / Нажмите {Combinar}. / Выбранные негативы вычитаются.
k.ru объединить соединить склеить слить сложить
id Menyatukan part yang dipilih menjadi satu = Buat part saling bersentuhan atau bertumpuk. / Pilih semuanya dengan Shift+klik. / Klik {Combinar}. / Item negatif yang terpilih akan dikurangkan.
k.id gabung gabungkan menggabungkan satukan menyatukan sambung
# info | #info | | 
k peso pesa pesar weigh pesa gramas filamento pla triangulos weight grams filament peso gramos filamento 重量 克 耗材
pt Peso estimado, cores usadas e triângulos = O peso é da peça maciça em PLA. Com preenchimento normal, a impressão fica mais leve. / Se houver itens negativos, marque {Ver resultado final} para descontar os cortes. / Avisos sobre a peça também aparecem aqui.
en Estimated weight, colors used and triangles = The weight is for a solid PLA part. With normal infill, the print is lighter. / If there are negative items, check {Ver resultado final} to subtract the cuts. / Warnings about the part also appear here.
es Peso estimado, colores usados y triángulos = El peso es de la pieza maciza en PLA. Con relleno normal, la impresión pesa menos. / Si hay elementos negativos, marca {Ver resultado final} para restar los cortes. / Aquí también aparecen avisos sobre la pieza.
zh 估计重量、使用颜色数和三角形数 = 重量按实心 PLA 计算，正常填充时更轻。 / 如果有负体积，请勾选 {Ver resultado final} 以扣除切割部分。 / 部件的警告也显示在这里。
hi अनुमानित वज़न, रंग और त्रिभुज = वज़न ठोस PLA पार्ट का है। सामान्य इन्फ़िल के साथ प्रिंट हल्का होता है। / नेगेटिव आइटम हों तो कटाई घटाने के लिए {Ver resultado final} चालू करें। / पार्ट की चेतावनियाँ भी यहीं दिखती हैं।
k.hi वज़न ग्राम फ़िलामेंट भार
ar الوزن التقديري والألوان والمثلثات = الوزن لقطعة مصمتة من PLA. مع الحشو العادي تكون الطباعة أخف. / إذا وُجدت عناصر سالبة ففعّل {Ver resultado final} لطرح القص. / تظهر هنا أيضًا التنبيهات الخاصة بالقطعة.
k.ar وزن غرام خيوط
fr Poids estimé, couleurs utilisées et triangles = Le poids est celui d'une pièce pleine en PLA. Avec un remplissage normal, l'impression est plus légère. / S'il y a des éléments négatifs, cochez {Ver resultado final} pour soustraire les coupes. / Les avertissements sur la pièce s'affichent aussi ici.
k.fr poids pèse grammes filament
bn আনুমানিক ওজন, রং ও ত্রিভুজ = ওজনটি নিরেট PLA পার্টের। সাধারণ ইনফিলে প্রিন্ট হালকা হয়। / নেগেটিভ আইটেম থাকলে কাটা অংশ বাদ দিতে {Ver resultado final} চালু করুন। / পার্ট নিয়ে সতর্কতাও এখানে দেখা যায়।
k.bn ওজন গ্রাম ফিলামেন্ট
ru Примерный вес, цвета и треугольники = Вес указан для сплошной детали из PLA. С обычным заполнением отпечаток легче. / Если есть негативы, включите {Ver resultado final}, чтобы вычесть вырезы. / Здесь же появляются предупреждения о детали.
k.ru вес весит граммы пластик
id Perkiraan berat, warna, dan segitiga = Berat dihitung untuk part PLA padat. Dengan isian normal, hasil cetak lebih ringan. / Jika ada item negatif, centang {Ver resultado final} untuk mengurangi potongannya. / Peringatan tentang part juga muncul di sini.
k.id berat gram filamen
# iso | [data-view=iso] | nav | 3D
k 3d perspectiva vista view perspective 视图 立体
pt Mostra a peça em perspectiva = Clique para voltar à vista em ângulo, boa para ver tudo.
en Shows the part in perspective = Click to go back to the angled view, good for seeing everything.
es Muestra la pieza en perspectiva = Haz clic para volver a la vista en ángulo, buena para ver todo.
zh 以透视角度显示部件 = 点击返回斜视图，便于查看全貌。
hi पार्ट को परिप्रेक्ष्य में दिखाता है = तिरछे दृश्य पर लौटने के लिए क्लिक करें, सब कुछ देखने के लिए अच्छा।
k.hi परिप्रेक्ष्य दृश्य
ar يعرض القطعة بشكل منظوري = انقر للعودة إلى العرض المائل، وهو مناسب لرؤية كل شيء.
k.ar منظور عرض
fr Montre la pièce en perspective = Cliquez pour revenir à la vue inclinée, pratique pour tout voir.
k.fr perspective vue
bn পার্টটি পরিপ্রেক্ষিতে দেখায় = হেলানো দৃশ্যে ফিরতে ক্লিক করুন, সবকিছু দেখতে সুবিধা।
k.bn পরিপ্রেক্ষিত দৃশ্য
ru Показывает деталь в перспективе = Нажмите, чтобы вернуться к виду под углом: так удобно видеть всё.
k.ru перспектива вид
id Menampilkan part dalam perspektif = Klik untuk kembali ke tampilan miring, cocok untuk melihat semuanya.
k.id perspektif tampilan
# top | [data-view=top] | nav | Topo
k topo cima ver olhar vista top above view arriba 顶部 俯视
pt Olha a peça de cima = Boa para alinhar peças na mesa e para desenhar.
en Looks at the part from above = Good for lining up parts on the bed and for drawing.
es Mira la pieza desde arriba = Buena para alinear piezas en la cama y para dibujar.
zh 从上方查看部件 = 适合在打印板上对齐部件和绘制。
hi पार्ट को ऊपर से देखता है = बेड पर पार्ट सीध में लाने और बनाने के लिए अच्छा।
k.hi ऊपर दृश्य
ar ينظر إلى القطعة من الأعلى = مناسب لمحاذاة القطع على اللوح وللرسم.
k.ar أعلى فوق عرض
fr Regarde la pièce d'en haut = Pratique pour aligner les pièces sur le plateau et pour dessiner.
k.fr haut dessus vue
bn পার্টটি উপর থেকে দেখে = বেডে পার্ট সারিবদ্ধ করতে ও আঁকতে সুবিধা।
k.bn উপর দৃশ্য
ru Вид на деталь сверху = Удобно выравнивать детали на столе и рисовать.
k.ru сверху вид
id Melihat part dari atas = Cocok untuk menyejajarkan part di meja dan untuk menggambar.
k.id atas tampilan
# front | [data-view=front] | nav | Frente
k frente vista front view frente 正面
pt Olha a peça de frente = Boa para conferir a altura e se algo está flutuando.
en Looks at the part from the front = Good for checking height and whether something is floating.
es Mira la pieza de frente = Buena para revisar la altura y si algo está flotando.
zh 从正面查看部件 = 适合检查高度以及是否悬空。
hi पार्ट को सामने से देखता है = ऊँचाई और कुछ हवा में तो नहीं, यह जाँचने के लिए अच्छा।
k.hi सामने दृश्य
ar ينظر إلى القطعة من الأمام = مناسب للتحقق من الارتفاع ومن وجود شيء عائم.
k.ar أمام عرض
fr Regarde la pièce de face = Pratique pour vérifier la hauteur et voir si quelque chose flotte.
k.fr face avant vue
bn পার্টটি সামনে থেকে দেখে = উচ্চতা এবং কিছু ভাসছে কি না দেখতে সুবিধা।
k.bn সামনে দৃশ্য
ru Вид на деталь спереди = Удобно проверить высоту и не висит ли что-то в воздухе.
k.ru спереди вид
id Melihat part dari depan = Cocok untuk memeriksa tinggi dan apakah ada yang melayang.
k.id depan tampilan
# side | [data-view=right] | nav | Lado
k lado vista side view lado 侧面
pt Olha a peça de lado = Boa para conferir a profundidade e encaixes.
en Looks at the part from the side = Good for checking depth and how parts fit.
es Mira la pieza de lado = Buena para revisar la profundidad y los encajes.
zh 从侧面查看部件 = 适合检查深度和配合。
hi पार्ट को बगल से देखता है = गहराई और पार्ट की फ़िटिंग जाँचने के लिए अच्छा।
k.hi बगल दृश्य
ar ينظر إلى القطعة من الجانب = مناسب للتحقق من العمق ومن تطابق القطع.
k.ar جانب عرض
fr Regarde la pièce de côté = Pratique pour vérifier la profondeur et les ajustements.
k.fr côté vue
bn পার্টটি পাশ থেকে দেখে = গভীরতা ও পার্টের মিল দেখতে সুবিধা।
k.bn পাশ দৃশ্য
ru Вид на деталь сбоку = Удобно проверить глубину и как детали подходят друг к другу.
k.ru сбоку вид
id Melihat part dari samping = Cocok untuk memeriksa kedalaman dan kecocokan part.
k.id samping tampilan
# fit | [data-view=fit] | nav | Enquadrar
k enquadrar perdi cade sumiu achar ver tudo fit lost find see all encuadrar perdi encontrar 适应 找不到 全部
pt Mostra tudo na tela = Perdeu a peça de vista? Clique em {Enquadrar} ou aperte H.
en Shows everything on screen = Lost sight of the part? Click {Enquadrar} or press H.
es Muestra todo en la pantalla = ¿Perdiste de vista la pieza? Haz clic en {Enquadrar} o pulsa H.
zh 在屏幕上显示全部 = 找不到部件了？点击 {Enquadrar} 或按 H 键。
hi सब कुछ स्क्रीन पर दिखाता है = पार्ट नहीं दिख रहा? {Enquadrar} पर क्लिक करें या H दबाएँ।
k.hi फ़िट खो ढूँढना सब
ar يُظهر كل شيء على الشاشة = لا ترى القطعة؟ انقر {Enquadrar} أو اضغط H.
k.ar ملاءمة ضاعت أجد رؤية الكل
fr Montre tout à l'écran = Vous ne voyez plus la pièce ? Cliquez sur {Enquadrar} ou appuyez sur H.
k.fr cadrer perdu trouver retrouver voir tout
bn সবকিছু পর্দায় দেখায় = পার্ট খুঁজে পাচ্ছেন না? {Enquadrar}-এ ক্লিক করুন বা H চাপুন।
k.bn ফিট খুঁজে সব
ru Показывает всё на экране = Потеряли деталь? Нажмите {Enquadrar} или клавишу H.
k.ru вписать потерял найти увидеть всё
id Menampilkan semuanya di layar = Part tidak terlihat? Klik {Enquadrar} atau tekan H.
k.id paskan cari temukan lihat semua
# bedsize | footer label | | Mesa
k mesa tamanho impressora a1 mini p1s x1 bed plate size printer cama tamano impresora 打印板 尺寸 打印机
pt Tamanho da mesa da sua impressora, em mm = Digite a largura e o comprimento da mesa. / Exemplos: 256 × 256 para A1, P1S e X1C; 180 × 180 para A1 mini.
en Size of your printer's bed, in mm = Type the width and length of the bed. / Examples: 256 × 256 for A1, P1S and X1C; 180 × 180 for A1 mini.
es Tamaño de la cama de tu impresora, en mm = Escribe el ancho y el largo de la cama. / Ejemplos: 256 × 256 para A1, P1S y X1C; 180 × 180 para A1 mini.
zh 打印机打印板的尺寸 (mm) = 输入打印板的宽度和长度。 / 例如：A1、P1S、X1C 为 256 × 256，A1 mini 为 180 × 180。
hi आपके प्रिंटर के बेड का आकार, मिमी में = बेड की चौड़ाई और लंबाई लिखें। / उदाहरण: A1, P1S और X1C के लिए 256 × 256; A1 mini के लिए 180 × 180।
k.hi बेड प्रिंटर आकार
ar حجم لوح طابعتك بالمليمتر = اكتب عرض اللوح وطوله. / أمثلة: 256 × 256 لـ A1 وP1S وX1C، و180 × 180 لـ A1 mini.
k.ar لوح طابعة حجم
fr Taille du plateau de l'imprimante, en mm = Saisissez la largeur et la longueur du plateau. / Exemples : 256 × 256 pour A1, P1S et X1C ; 180 × 180 pour A1 mini.
k.fr plateau imprimante taille
bn আপনার প্রিন্টারের বেডের মাপ, মিমি = বেডের প্রস্থ ও দৈর্ঘ্য লিখুন। / উদাহরণ: A1, P1S ও X1C-এর জন্য 256 × 256; A1 mini-র জন্য 180 × 180।
k.bn বেড প্রিন্টার মাপ
ru Размер стола принтера в мм = Введите ширину и длину стола. / Примеры: 256 × 256 для A1, P1S и X1C; 180 × 180 для A1 mini.
k.ru стол принтер размер
id Ukuran meja printer Anda, dalam mm = Ketik lebar dan panjang meja. / Contoh: 256 × 256 untuk A1, P1S, dan X1C; 180 × 180 untuk A1 mini.
k.id meja printer ukuran
# hint | #hint, #righthint | | 
k dica rodape hint tip pista 提示
pt Dica rápida da ferramenta em uso = Este texto muda conforme a ferramenta escolhida e diz o que fazer em seguida.
en Quick tip for the tool in use = This text changes with the chosen tool and tells you what to do next.
es Consejo rápido de la herramienta en uso = Este texto cambia según la herramienta y dice qué hacer después.
zh 当前工具的快速提示 = 此文字随所选工具变化，告诉您下一步做什么。
hi उपयोग हो रहे टूल का छोटा सुझाव = यह पाठ चुने हुए टूल के साथ बदलता है और बताता है कि आगे क्या करना है।
k.hi सुझाव संकेत
ar نصيحة سريعة للأداة المستخدمة = يتغير هذا النص حسب الأداة المختارة ويخبرك بما تفعله بعد ذلك.
k.ar نصيحة تلميح
fr Conseil rapide pour l'outil utilisé = Ce texte change selon l'outil choisi et indique quoi faire ensuite.
k.fr conseil astuce
bn ব্যবহৃত টুলের ছোট পরামর্শ = বাছা টুল অনুযায়ী এই লেখা বদলায় এবং এরপর কী করতে হবে বলে।
k.bn পরামর্শ ইঙ্গিত
ru Краткая подсказка для инструмента = Текст меняется вместе с инструментом и говорит, что делать дальше.
k.ru подсказка совет
id Tips singkat untuk alat yang dipakai = Teks ini berubah sesuai alat yang dipilih dan memberi tahu langkah berikutnya.
k.id tips petunjuk
# nav | | nav | 
k girar vista camera zoom aproximar afastar mouse navegar view rotate camera pan navigate raton acercar alejar vista 视图 旋转 缩放 平移 鼠标
pt Como girar e aproximar a vista = Arraste um lugar vazio com o botão esquerdo para girar. / Use a roda do mouse para aproximar ou afastar. / Aperte a roda e arraste para deslizar a vista. / Perdeu a peça? Clique em {Enquadrar}, embaixo.
en How to rotate and zoom the view = Drag an empty spot with the left button to rotate. / Use the mouse wheel to zoom in or out. / Press the wheel and drag to slide the view. / Lost the part? Click {Enquadrar} at the bottom.
es Cómo girar y acercar la vista = Arrastra un lugar vacío con el botón izquierdo para girar. / Usa la rueda del ratón para acercar o alejar. / Aprieta la rueda y arrastra para deslizar la vista. / ¿Perdiste la pieza? Haz clic en {Enquadrar}, abajo.
zh 如何旋转和缩放视图 = 用左键拖动空白处旋转视图。 / 用鼠标滚轮放大或缩小。 / 按下滚轮并拖动可平移。 / 找不到部件？点击下方的 {Enquadrar}。
hi दृश्य को कैसे घुमाएँ और ज़ूम करें = घुमाने के लिए खाली जगह को बाएँ बटन से खींचें। / पास या दूर जाने के लिए माउस व्हील का उपयोग करें। / दृश्य खिसकाने के लिए व्हील दबाकर खींचें। / पार्ट नहीं दिख रहा? नीचे {Enquadrar} पर क्लिक करें।
k.hi दृश्य कैमरा ज़ूम पास दूर माउस
ar كيفية تدوير العرض وتقريبه = اسحب مكانًا فارغًا بالزر الأيسر للتدوير. / استخدم عجلة الفأرة للتقريب أو الإبعاد. / اضغط العجلة واسحب لإزاحة العرض. / لا ترى القطعة؟ انقر {Enquadrar} في الأسفل.
k.ar عرض كاميرا تقريب إبعاد فأرة
fr Comment tourner et zoomer la vue = Tirez une zone vide avec le bouton gauche pour tourner. / Utilisez la molette pour approcher ou éloigner. / Appuyez sur la molette et tirez pour faire glisser la vue. / Pièce perdue ? Cliquez sur {Enquadrar} en bas.
k.fr vue caméra zoom approcher éloigner souris naviguer tourner
bn দৃশ্য কীভাবে ঘোরাবেন ও জুম করবেন = ঘোরাতে খালি জায়গা বাম বোতামে টানুন। / কাছে বা দূরে যেতে মাউসের চাকা ব্যবহার করুন। / দৃশ্য সরাতে চাকা চেপে টানুন। / পার্ট খুঁজে পাচ্ছেন না? নিচে {Enquadrar}-এ ক্লিক করুন।
k.bn দৃশ্য ক্যামেরা জুম কাছে দূরে মাউস
ru Как вращать и приближать вид = Тяните пустое место левой кнопкой, чтобы вращать. / Колёсико мыши приближает и отдаляет. / Нажмите колёсико и тяните, чтобы сдвинуть вид. / Потеряли деталь? Нажмите {Enquadrar} внизу.
k.ru вид камера приблизить отдалить мышь вращать
id Cara memutar dan memperbesar tampilan = Seret area kosong dengan tombol kiri untuk memutar. / Gunakan roda mouse untuk mendekat atau menjauh. / Tekan roda lalu seret untuk menggeser tampilan. / Part tidak terlihat? Klik {Enquadrar} di bawah.
k.id tampilan kamera zoom dekat jauh mouse navigasi
# hole | | negative | 
k furo furar buraco caixa box caja redondo parafuso passante hole drill screw round agujero tornillo redondo 孔 打孔 螺丝 圆孔
pt Como fazer um furo na peça = Clique em {Cilindro}, em Formas, e ajuste o diâmetro em {Dimensões}. / Arraste o cilindro para dentro da peça, no lugar do furo. / Para atravessar, deixe-o mais alto que a peça. / Com ele selecionado, marque {Negativo}. / Marque {Ver resultado final} para conferir.
en How to make a hole in the part = Click {Cilindro}, in Shapes, and set the diameter in {Dimensões}. / Drag the cylinder into the part, where the hole goes. / To go all the way through, make it taller than the part. / With it selected, check {Negativo}. / Check {Ver resultado final} to review.
es Cómo hacer un agujero en la pieza = Haz clic en {Cilindro}, en Formas, y ajusta el diámetro en {Dimensões}. / Arrastra el cilindro dentro de la pieza, donde va el agujero. / Para atravesarla, hazlo más alto que la pieza. / Con él seleccionado, marca {Negativo}. / Marca {Ver resultado final} para revisar.
zh 如何在部件上打孔 = 点击形状中的 {Cilindro}，在 {Dimensões} 中设置直径。 / 把圆柱拖到部件内需要打孔的位置。 / 要打通孔，让圆柱比部件更高。 / 选中圆柱，勾选 {Negativo}。 / 勾选 {Ver resultado final} 查看效果。
hi पार्ट में छेद कैसे करें = आकृतियों में {Cilindro} पर क्लिक करें और {Dimensões} में व्यास रखें। / बेलन को पार्ट के अंदर वहाँ खींचें जहाँ छेद चाहिए। / आर-पार छेद के लिए उसे पार्ट से ऊँचा बनाएँ। / उसे चुना रखकर {Negativo} चालू करें। / जाँचने के लिए {Ver resultado final} चालू करें।
k.hi छेद छिद्र ड्रिल पेंच गोल
ar كيفية عمل ثقب في القطعة = انقر {Cilindro} ضمن الأشكال واضبط القطر في {Dimensões}. / اسحب الأسطوانة إلى داخل القطعة حيث تريد الثقب. / ليكون الثقب نافذًا اجعلها أطول من القطعة. / وهي محددة فعّل {Negativo}. / فعّل {Ver resultado final} للتحقق.
k.ar ثقب أثقب فتحة برغي دائري
fr Comment faire un trou dans la pièce = Cliquez sur {Cilindro}, dans les formes, et réglez le diamètre dans {Dimensões}. / Faites glisser le cylindre dans la pièce, là où va le trou. / Pour traverser, rendez-le plus haut que la pièce. / En le gardant sélectionné, cochez {Negativo}. / Cochez {Ver resultado final} pour vérifier.
k.fr trou trouer percer vis rond
bn পার্টে কীভাবে ছিদ্র করবেন = আকৃতিতে {Cilindro}-এ ক্লিক করে {Dimensões}-এ ব্যাস দিন। / সিলিন্ডারটি পার্টের ভেতরে, যেখানে ছিদ্র চান সেখানে টানুন। / পুরো ভেদ করতে এটি পার্টের চেয়ে উঁচু করুন। / নির্বাচিত রেখেই {Negativo} চালু করুন। / যাচাই করতে {Ver resultado final} চালু করুন।
k.bn ছিদ্র ফুটো ড্রিল স্ক্রু গোল
ru Как сделать отверстие в детали = Нажмите {Cilindro} в фигурах и задайте диаметр в разделе {Dimensões}. / Перетащите цилиндр в деталь, туда, где нужно отверстие. / Чтобы оно было сквозным, сделайте его выше детали. / Не снимая выбора, включите {Negativo}. / Включите {Ver resultado final} для проверки.
k.ru отверстие дырка дырку просверлить винт круглое
id Cara membuat lubang pada part = Klik {Cilindro} di bagian bentuk, lalu atur diameternya di {Dimensões}. / Seret silinder ke dalam part, di tempat lubang. / Agar tembus, buat lebih tinggi dari part. / Selagi terpilih, centang {Negativo}. / Centang {Ver resultado final} untuk memeriksa.
k.id lubang melubangi bor sekrup bulat
# keychain | | words | 
k chaveiro nome placa keychain keyring tag name llavero placa nombre 钥匙扣 名牌
pt Como fazer um chaveiro com nome = Crie a base: uma forma de {Mais formas} ou um {Cubo} achatado em {Dimensões}. / Clique em {Palavras}, digite o nome e clique em cima da base. / Clique em {Argola} e arraste até encostar na borda. / Selecione tudo com Ctrl+A e clique em {Combinar}. / Salve em 3MF.
en How to make a keychain with a name = Create the base: a shape from {Mais formas} or a {Cubo} flattened in {Dimensões}. / Click {Palavras}, type the name and click the top of the base. / Click {Argola} and drag it until it touches the edge. / Select everything with Ctrl+A and click {Combinar}. / Save as 3MF.
es Cómo hacer un llavero con nombre = Crea la base: una forma de {Mais formas} o un {Cubo} aplanado en {Dimensões}. / Haz clic en {Palavras}, escribe el nombre y haz clic encima de la base. / Haz clic en {Argola} y arrástrala hasta tocar el borde. / Selecciona todo con Ctrl+A y haz clic en {Combinar}. / Guarda en 3MF.
zh 如何制作带名字的钥匙扣 = 创建底座：用 {Mais formas} 中的形状，或在 {Dimensões} 中压扁的 {Cubo}。 / 点击 {Palavras}，输入名字，再点击底座上表面。 / 点击 {Argola}，拖到接触边缘。 / 用 Ctrl+A 全选并点击 {Combinar}。 / 保存为 3MF。
hi नाम वाला कीचेन कैसे बनाएँ = आधार बनाएँ: {Mais formas} की कोई आकृति या {Dimensões} में चपटा किया हुआ {Cubo}। / {Palavras} पर क्लिक करें, नाम लिखें और आधार के ऊपर क्लिक करें। / {Argola} पर क्लिक करें और उसे किनारे को छूने तक खींचें। / Ctrl+A से सब चुनें और {Combinar} पर क्लिक करें। / 3MF में सहेजें।
k.hi कीचेन चाबी नाम टैग
ar كيفية عمل سلسلة مفاتيح باسم = أنشئ القاعدة: شكلًا من {Mais formas} أو {Cubo} مسطحًا من {Dimensões}. / انقر {Palavras} واكتب الاسم وانقر أعلى القاعدة. / انقر {Argola} واسحبها حتى تلمس الحافة. / حدد الكل بواسطة Ctrl+A وانقر {Combinar}. / احفظ بصيغة 3MF.
k.ar سلسلة مفاتيح ميدالية اسم
fr Comment faire un porte-clés avec un nom = Créez la base : une forme de {Mais formas} ou un {Cubo} aplati dans {Dimensões}. / Cliquez sur {Palavras}, écrivez le nom et cliquez sur le dessus de la base. / Cliquez sur {Argola} et faites-la glisser jusqu'au bord. / Sélectionnez tout avec Ctrl+A et cliquez sur {Combinar}. / Enregistrez en 3MF.
k.fr porte-clés porte clés nom étiquette
bn নামসহ চাবির রিং কীভাবে বানাবেন = ভিত্তি বানান: {Mais formas} থেকে একটি আকৃতি বা {Dimensões}-এ চ্যাপ্টা করা {Cubo}। / {Palavras}-এ ক্লিক করে নাম লিখুন এবং ভিত্তির উপরে ক্লিক করুন। / {Argola}-এ ক্লিক করে কিনারা ছোঁয়া পর্যন্ত টানুন। / Ctrl+A দিয়ে সব নির্বাচন করে {Combinar}-এ ক্লিক করুন। / 3MF হিসেবে সেভ করুন।
k.bn চাবির চাবি রিং নাম ট্যাগ
ru Как сделать брелок с именем = Создайте основу: фигуру из раздела {Mais formas} или {Cubo}, сплющенный в разделе {Dimensões}. / Нажмите {Palavras}, введите имя и щёлкните верх основы. / Нажмите {Argola} и перетащите её до края. / Выберите всё через Ctrl+A и нажмите {Combinar}. / Сохраните как 3MF.
k.ru брелок брелка имя бирка ключей
id Cara membuat gantungan kunci bernama = Buat alasnya: bentuk dari {Mais formas} atau {Cubo} yang dipipihkan di {Dimensões}. / Klik {Palavras}, ketik nama, lalu klik bagian atas alas. / Klik {Argola} dan seret sampai menyentuh tepi. / Pilih semua dengan Ctrl+A lalu klik {Combinar}. / Simpan sebagai 3MF.
k.id gantungan kunci nama label
sem.more.pt Crie a base: um {Cubo} achatado em {Dimensões}.
sem.more.en Create the base: a {Cubo} flattened in {Dimensões}.
sem.more.es Crea la base: un {Cubo} aplanado en {Dimensões}.
sem.more.zh 创建底座：在 {Dimensões} 中压扁的 {Cubo}。
sem.more.hi आधार बनाएँ: {Dimensões} में चपटा किया हुआ {Cubo}।
sem.more.ar أنشئ القاعدة: {Cubo} مسطحًا من {Dimensões}.
sem.more.fr Créez la base : un {Cubo} aplati dans {Dimensões}.
sem.more.bn ভিত্তি বানান: {Dimensões}-এ চ্যাপ্টা করা {Cubo}।
sem.more.ru Создайте основу: {Cubo}, сплющенный в разделе {Dimensões}.
sem.more.id Buat alasnya: {Cubo} yang dipipihkan di {Dimensões}.
sem.loop.pt Clique em {Anel}, diminua em {Dimensões} e arraste até encostar na borda.
sem.loop.en Click {Anel}, make it smaller in {Dimensões} and drag it until it touches the edge.
sem.loop.es Haz clic en {Anel}, redúcelo en {Dimensões} y arrástralo hasta tocar el borde.
sem.loop.zh 点击 {Anel}，在 {Dimensões} 中缩小，再拖到接触边缘。
sem.loop.hi {Anel} पर क्लिक करें, {Dimensões} में उसे छोटा करें और किनारे को छूने तक खींचें।
sem.loop.ar انقر {Anel} وصغّرها من {Dimensões} ثم اسحبها حتى تلمس الحافة.
sem.loop.fr Cliquez sur {Anel}, réduisez-le dans {Dimensões} et faites-le glisser jusqu'au bord.
sem.loop.bn {Anel}-এ ক্লিক করুন, {Dimensões}-এ ছোট করুন এবং কিনারা ছোঁয়া পর্যন্ত টানুন।
sem.loop.ru Нажмите {Anel}, уменьшите его в разделе {Dimensões} и перетащите до края.
sem.loop.id Klik {Anel}, kecilkan di {Dimensões}, lalu seret sampai menyentuh tepi.
# recover | | | 
k recuperar continuar ultimo fechei fechar perdi trabalho automatico copia recover restore continue last closed close lost work autosave recuperar continuar ultimo cerre cerrar perdi trabajo 恢复 继续 上次 关闭 自动
pt Como continuar o último projeto = Ao abrir o app, escolha {Continuar o último projeto}. / O app guarda uma cópia do último projeto pouco depois de cada mudança, só neste computador. / O histórico de etapas recomeça. / Na versão online, a cópia do último projeto é apagada depois de 7 dias sem usar o app. / O botão “Apagar a cópia” remove o último projeto do computador na hora. / A cópia some se você limpar os dados do navegador, então use {Salvar como .brushforge…} para o que quiser manter.
en How to continue the last project = When the app opens, choose {Continuar o último projeto}. / The app stores a copy of the last project shortly after each change, only on this computer. / The list of history steps starts over. / In the online version, the copy of the last project is deleted after 7 days without using the app. / The “Delete the copy” button removes the last project from the computer right away. / The copy is lost if you clear the browser data, so use {Salvar como .brushforge…} for anything you want to keep.
es Cómo continuar el último proyecto = Al abrir la app, elige {Continuar o último projeto}. / La app guarda una copia del último proyecto poco después de cada cambio, solo en esta computadora. / El historial de pasos empieza de nuevo. / En la versión en línea, la copia del último proyecto se borra después de 7 días sin usar la app. / El botón «Borrar la copia» quita el último proyecto de la computadora al instante. / La copia se pierde si borras los datos del navegador, así que usa {Salvar como .brushforge…} para lo que quieras conservar.
zh 如何继续上次的项目 = 打开应用时，选择 {Continuar o último projeto}。 / 每次更改后不久，应用会自动保留上次项目的副本，仅存在此电脑上。 / 历史步骤会重新开始。 / 在线版中，7 天未使用应用后，上次项目的副本会被删除。 / “删除副本”按钮可立即从电脑中移除上次的项目。 / 清除浏览器数据会丢失副本，想保留的内容请使用 {Salvar como .brushforge…}。
hi पिछला प्रोजेक्ट कैसे जारी रखें = ऐप खुलने पर {Continuar o último projeto} चुनें। / ऐप हर बदलाव के थोड़ी देर बाद पिछले प्रोजेक्ट की कॉपी रखता है, केवल इसी कंप्यूटर पर। / चरणों की सूची नए सिरे से शुरू होती है। / ऑनलाइन संस्करण में, 7 दिन तक ऐप का उपयोग न करने पर पिछले प्रोजेक्ट की कॉपी हटा दी जाती है। / “कॉपी हटाएँ” बटन पिछले प्रोजेक्ट को कंप्यूटर से तुरंत हटा देता है। / ब्राउज़र का डेटा साफ़ करने पर कॉपी चली जाती है, इसलिए जो रखना है उसके लिए {Salvar como .brushforge…} का उपयोग करें।
k.hi पिछला जारी वापस बंद खोया काम
ar كيفية متابعة المشروع الأخير = عند فتح التطبيق اختر {Continuar o último projeto}. / يحفظ التطبيق نسخة من المشروع الأخير بعد كل تغيير بقليل، على هذا الحاسوب فقط. / تبدأ قائمة الخطوات من جديد. / في النسخة عبر الإنترنت، تُحذف نسخة المشروع الأخير بعد 7 أيام دون استخدام التطبيق. / يزيل زر «حذف النسخة» المشروع الأخير من الحاسوب فورًا. / تضيع النسخة إذا مسحت بيانات المتصفح، لذا استخدم {Salvar como .brushforge…} لما تريد الاحتفاظ به.
k.ar استعادة متابعة أخير أغلقت فقدت عمل تلقائي
fr Comment continuer le dernier projet = À l'ouverture de l'app, choisissez {Continuar o último projeto}. / L'app garde une copie du dernier projet peu après chaque changement, seulement sur cet ordinateur. / La liste des étapes recommence. / Dans la version en ligne, la copie du dernier projet est supprimée après 7 jours sans utiliser l'application. / Le bouton « Supprimer la copie » retire immédiatement le dernier projet de l'ordinateur. / La copie disparaît si vous effacez les données du navigateur : utilisez {Salvar como .brushforge…} pour ce que vous voulez garder.
k.fr récupérer continuer dernier fermé restaurer perdu travail automatique
bn শেষ প্রজেক্ট কীভাবে চালিয়ে যাবেন = অ্যাপ খুললে {Continuar o último projeto} বাছুন। / প্রতিটি পরিবর্তনের কিছু পরেই অ্যাপ শেষ প্রজেক্টের কপি রাখে, শুধু এই কম্পিউটারে। / ধাপের তালিকা নতুন করে শুরু হয়। / অনলাইন সংস্করণে, ৭ দিন অ্যাপ ব্যবহার না করলে শেষ প্রজেক্টের কপি মুছে যায়। / “কপি মুছুন” বোতাম শেষ প্রজেক্টটি সঙ্গে সঙ্গে কম্পিউটার থেকে সরিয়ে দেয়। / ব্রাউজারের ডেটা মুছলে কপিটি হারায়, তাই যা রাখতে চান তার জন্য {Salvar como .brushforge…} ব্যবহার করুন।
k.bn শেষ চালিয়ে ফেরানো বন্ধ হারানো কাজ
ru Как продолжить последний проект = При открытии приложения выберите {Continuar o último projeto}. / Приложение сохраняет копию последнего проекта вскоре после каждого изменения, только на этом компьютере. / Список шагов начинается заново. / В онлайн-версии копия последнего проекта удаляется, если 7 дней не пользоваться приложением. / Кнопка «Удалить копию» сразу убирает последний проект с компьютера. / Копия пропадёт, если очистить данные браузера, поэтому для важного используйте {Salvar como .brushforge…}.
k.ru восстановить продолжить последний закрыл потерял работа
id Cara melanjutkan proyek terakhir = Saat aplikasi terbuka, pilih {Continuar o último projeto}. / Aplikasi menyimpan salinan proyek terakhir sesaat setelah setiap perubahan, hanya di komputer ini. / Daftar langkah dimulai dari awal. / Di versi online, salinan proyek terakhir dihapus setelah 7 hari aplikasi tidak digunakan. / Tombol “Hapus salinan” langsung menghapus proyek terakhir dari komputer. / Salinan hilang jika data browser dihapus, jadi gunakan {Salvar como .brushforge…} untuk yang ingin Anda simpan.
k.id pulihkan memulihkan lanjutkan melanjutkan terakhir tertutup otomatis
# broken | | | 
k malha aberta defeito erro reparar conserta falha nao corta mesh open broken error repair fix malla abierta defecto reparar 网格 破损 修复 错误
pt O que fazer com "malha aberta" = O arquivo tem falhas na superfície, e por isso alguns cortes não funcionam. / Abra-o no Bambu Studio, clique com o botão direito na peça e escolha reparar. / Salve e abra de novo no BrushForge-3D.
en What to do about an "open mesh" = The file has gaps in its surface, so some cuts do not work. / Open it in Bambu Studio, right-click the part and choose repair. / Save it and open it again in BrushForge-3D.
es Qué hacer con una "malla abierta" = El archivo tiene fallos en la superficie y por eso algunos cortes no funcionan. / Ábrelo en Bambu Studio, haz clic derecho en la pieza y elige reparar. / Guárdalo y ábrelo otra vez en BrushForge-3D.
zh 遇到"网格不封闭"怎么办 = 文件表面有缺陷，因此部分切割无法进行。 / 在 Bambu Studio 中打开，右键点击部件并选择修复。 / 保存后重新在 BrushForge-3D 中打开。
hi "खुले मेश" का क्या करें = फ़ाइल की सतह में दरारें हैं, इसलिए कुछ कटाई काम नहीं करती। / उसे Bambu Studio में खोलें, पार्ट पर राइट-क्लिक करें और Repair चुनें। / सहेजें और BrushForge-3D में फिर खोलें।
k.hi मेश खुला ख़राब ठीक त्रुटि
ar ما العمل مع «شبكة مفتوحة» = في سطح الملف فجوات، لذلك لا تعمل بعض عمليات القص. / افتحه في Bambu Studio وانقر القطعة بالزر الأيمن واختر الإصلاح. / احفظه وافتحه من جديد في BrushForge-3D.
k.ar شبكة مفتوحة خطأ إصلاح تالف
fr Que faire d'un « maillage ouvert » = Le fichier a des trous dans sa surface, donc certaines coupes échouent. / Ouvrez-le dans Bambu Studio, faites un clic droit sur la pièce et choisissez réparer. / Enregistrez et rouvrez-le dans BrushForge-3D.
k.fr maillage ouvert erreur réparer défaut
bn "খোলা মেশ" হলে কী করবেন = ফাইলের পৃষ্ঠে ফাঁক আছে, তাই কিছু কাটা কাজ করে না। / Bambu Studio-তে খুলে পার্টে রাইট-ক্লিক করুন এবং Repair বাছুন। / সেভ করে BrushForge-3D-এ আবার খুলুন।
k.bn মেশ খোলা ত্রুটি মেরামত নষ্ট
ru Что делать с «открытой сеткой» = В поверхности файла есть разрывы, поэтому некоторые разрезы не работают. / Откройте файл в Bambu Studio, щёлкните деталь правой кнопкой и выберите исправление. / Сохраните и снова откройте в BrushForge-3D.
k.ru сетка открытая ошибка исправить повреждена
id Yang harus dilakukan pada "mesh terbuka" = Permukaan file memiliki celah, sehingga beberapa potongan gagal. / Buka di Bambu Studio, klik kanan part, lalu pilih perbaiki. / Simpan dan buka lagi di BrushForge-3D.
k.id mesh terbuka rusak kesalahan perbaiki
# privacy | | | 
k privacidade internet offline enviar nuvem seguro privacy internet offline upload cloud safe privacidad subir nube seguro 隐私 离线 上传 网络
pt Meus arquivos vão para a internet? = Não. Tudo é feito no seu computador, também na versão online. / As perguntas desta ajuda também não são enviadas. / O app instalado só usa a internet quando você clica em {Atualizações}.
en Do my files go to the internet? = No. Everything is done on your computer, also in the online version. / Questions typed in this help are not sent either. / The installed app only goes online when you click {Atualizações}.
es ¿Mis archivos van a internet? = No. Todo se hace en tu computadora, también en la versión online. / Las preguntas de esta ayuda tampoco se envían. / La app instalada solo usa internet cuando haces clic en {Atualizações}.
zh 我的文件会上传到网络吗？ = 不会。所有操作都在您的电脑上完成，在线版也一样。 / 在此帮助中输入的问题也不会发送。 / 安装版只有在您点击 {Atualizações} 时才联网。
hi क्या मेरी फ़ाइलें इंटरनेट पर जाती हैं? = नहीं। सब कुछ आपके कंप्यूटर पर होता है, ऑनलाइन संस्करण में भी। / इस मदद में लिखे सवाल भी नहीं भेजे जाते। / इंस्टॉल किया ऐप केवल {Atualizações} पर क्लिक करने पर इंटरनेट से जुड़ता है।
k.hi निजता गोपनीयता इंटरनेट ऑफ़लाइन भेजना सुरक्षित
ar هل تُرسل ملفاتي إلى الإنترنت؟ = لا. كل شيء يتم على حاسوبك، حتى في النسخة على الإنترنت. / الأسئلة المكتوبة في هذه المساعدة لا تُرسل أيضًا. / لا يتصل التطبيق المثبت بالإنترنت إلا عند نقر {Atualizações}.
k.ar خصوصية إنترنت إرسال أمان
fr Mes fichiers vont-ils sur internet ? = Non. Tout se fait sur votre ordinateur, même dans la version en ligne. / Les questions de cette aide ne sont pas envoyées non plus. / L'app installée ne va en ligne que lorsque vous cliquez sur {Atualizações}.
k.fr confidentialité internet hors ligne envoyer sécurité
bn আমার ফাইল কি ইন্টারনেটে যায়? = না। সবকিছু আপনার কম্পিউটারেই হয়, অনলাইন সংস্করণেও। / এই সাহায্যে লেখা প্রশ্নও পাঠানো হয় না। / ইনস্টল করা অ্যাপ শুধু {Atualizações}-এ ক্লিক করলে ইন্টারনেটে যায়।
k.bn গোপনীয়তা ইন্টারনেট অফলাইন পাঠানো নিরাপদ
ru Мои файлы отправляются в интернет? = Нет. Всё делается на вашем компьютере, даже в онлайн-версии. / Вопросы в этой справке тоже никуда не отправляются. / Установленное приложение выходит в интернет, только когда вы нажимаете {Atualizações}.
k.ru приватность интернет отправляются безопасно
id Apakah file saya dikirim ke internet? = Tidak. Semua dikerjakan di komputer Anda, termasuk pada versi online. / Pertanyaan di bantuan ini juga tidak dikirim. / Aplikasi terpasang hanya terhubung saat Anda mengklik {Atualizações}.
k.id privasi internet luring kirim aman
loja.pt O app não acessa a internet: quem cuida das atualizações é a Microsoft Store.
loja.en The app does not go online: the Microsoft Store takes care of updates.
loja.es La app no se conecta a internet: Microsoft Store se encarga de las actualizaciones.
loja.zh 应用不会联网：更新由 Microsoft Store 负责。
loja.hi ऐप इंटरनेट से नहीं जुड़ता: अपडेट Microsoft Store संभालता है।
loja.ar لا يتصل التطبيق بالإنترنت: يتولى Microsoft Store التحديثات.
loja.fr L'app ne va pas en ligne : le Microsoft Store s'occupe des mises à jour.
loja.bn অ্যাপ ইন্টারনেটে যায় না: আপডেটের দায়িত্ব Microsoft Store-এর।
loja.ru Приложение не выходит в интернет: обновлениями занимается Microsoft Store.
loja.id Aplikasi tidak terhubung ke internet: pembaruan diurus Microsoft Store.
`;
