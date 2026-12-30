// BrushForge.exe: guarda o BrushForge.html dentro dele e o abre numa janela própria do Chrome ou do Edge.
// Chamado com "brushforge:update/<idioma>" (botão Atualizações do app instalado), baixa o instalador novo do GitHub, confere e instala.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Net;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("BrushForge-3D")]
[assembly: AssemblyProduct("BrushForge-3D")]
[assembly: AssemblyVersion("0.0.0.0")]

static class Launcher {
  [STAThread]
  static void Main(string[] args) {
#if !LOJA
    if (args.Length > 0 && args[0].StartsWith("brushforge:", StringComparison.OrdinalIgnoreCase)) { Updater.Run(args[0]); return; }
#endif
    try {
#if LOJA
      string folder = StoreFolder();
#else
      string folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "BrushForge");
#endif
      string page = Path.Combine(folder, "BrushForge.html");
      byte[] html;
      using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("app.html"))
      using (MemoryStream m = new MemoryStream()) { s.CopyTo(m); html = m.ToArray(); }
      Directory.CreateDirectory(folder);
      // se a página guardada é de outra versão, o app foi atualizado: avisa de qual versão veio, para ele mostrar as novidades
      string before = File.Exists(page) ? VersionOf(File.ReadAllBytes(page)) : "", from = before != "" && before != VersionOf(html) ? "&from=" + before : "";
      if (!File.Exists(page) || !File.ReadAllBytes(page).SequenceEqual(html)) File.WriteAllBytes(page, html);

      string[] roots = {
        Environment.GetEnvironmentVariable("ProgramW6432"), Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
        Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)
      };
      string[] browsers = { @"Google\Chrome\Application\chrome.exe", @"Microsoft\Edge\Application\msedge.exe" };
      string exe = browsers.SelectMany(b => roots.Where(r => !string.IsNullOrEmpty(r)).Select(r => Path.Combine(r, b))).FirstOrDefault(File.Exists);
      if (exe == null) { MessageBox.Show("Please install Google Chrome or Microsoft Edge to use BrushForge-3D.", "BrushForge-3D"); return; }
      bool installed = File.Exists(Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "unins000.exe"));
      string chosen = installed ? Registry.GetValue(@"HKEY_CURRENT_USER\Software\BrushForge", "Language", "") as string : null; // idioma da instalação; o que for escolhido no app vale mais
      string lang = chosen != null && Regex.IsMatch(chosen, "^[a-z]{2}$") ? "&lang=" + chosen : "";
      // perfil só do app: outras páginas abertas do computador e extensões do navegador não alcançam o último projeto
      string file = Hand(folder, args); if (file != "") ShowOpen();
      ProcessStartInfo info = new ProcessStartInfo(exe, "--user-data-dir=\"" + Path.Combine(folder, "profile") + "\" --no-first-run --no-default-browser-check --disable-features=Translate --app=\"" + new Uri(page).AbsoluteUri + "?app=" + Kind(installed) + from + lang + (file != "" ? "&file=" + file : "") + "\"");
      info.UseShellExecute = false;
      List<IntPtr> older = from != "" ? Windows(Path.Combine(folder, "profile")) : new List<IntPtr>(); // anotadas antes de abrir a nova
      Process.Start(info);
      if (older.Count > 0) CloseAll(older);
      if (file != "") { Thread.Sleep(30000); File.Delete(Path.Combine(folder, "open", file + ".html")); } // a página já leu a cópia
    } catch (Exception e) { MessageBox.Show("Could not open BrushForge-3D.\n\n" + e.Message, "BrushForge-3D"); }
  }
  // Arquivos escolhidos em "Abrir com": a página não lê o disco, então recebe uma cópia, em src/handoff.js. Devolve a senha da cópia
  static string Hand(string folder, string[] args) {
    string open = Path.Combine(folder, "open"); string[] files = args.Where(File.Exists).ToArray();
    if (Directory.Exists(open)) foreach (string old in Directory.GetFiles(open, "*.html")) try { if (File.GetLastWriteTimeUtc(old) < DateTime.UtcNow.AddMinutes(-2)) File.Delete(old); } catch (IOException) { }
    if (files.Length == 0) return "";
    if (files.Sum(f => new FileInfo(f).Length) > 400L << 20) throw new Exception("This file is too large.");
    byte[] key = new byte[16]; using (RandomNumberGenerator r = RandomNumberGenerator.Create()) r.GetBytes(key);
    string token = BitConverter.ToString(key).Replace("-", "").ToLowerInvariant(); Directory.CreateDirectory(open);
    using (StreamWriter w = new StreamWriter(Path.Combine(open, token + ".html"), false, new UTF8Encoding(false))) {
      w.Write("<!doctype html><meta charset=\"utf-8\"><script>var F=[];function d(s){s=atob(s);var a=new Uint8Array(s.length);for(var i=0;i<a.length;i++)a[i]=s.charCodeAt(i);return a}function f(n){F.push({name:new TextDecoder().decode(d(n)),p:[]})}function p(s){F[F.length-1].p.push(d(s))}</script>\n");
      byte[] part = new byte[3 << 18];
      foreach (string f in files) {
        w.Write("<script>f(\"" + Convert.ToBase64String(Encoding.UTF8.GetBytes(Path.GetFileName(f))) + "\")</script>\n");
        using (FileStream s = new FileStream(f, FileMode.Open, FileAccess.Read, FileShare.ReadWrite)) for (int n; (n = s.Read(part, 0, part.Length)) > 0; ) w.Write("<script>p(\"" + Convert.ToBase64String(part, 0, n) + "\")</script>\n");
      }
      w.Write("<script>parent.postMessage(F.map(function(x){return{name:x.name,blob:new Blob(x.p)}}),'*')</script>");
    }
    return token;
  }
  // Se o app já está aberto, a janela dele vem para a frente: é ela que recebe o arquivo, e a nova se fecha sozinha
  delegate bool Each(IntPtr window, IntPtr extra);
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool EnumWindows(Each fn, IntPtr extra);
  [System.Runtime.InteropServices.DllImport("user32.dll", CharSet = System.Runtime.InteropServices.CharSet.Unicode)] static extern int GetWindowText(IntPtr window, StringBuilder text, int max);
  [System.Runtime.InteropServices.DllImport("user32.dll", CharSet = System.Runtime.InteropServices.CharSet.Unicode)] static extern int GetClassName(IntPtr window, StringBuilder text, int max);
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool IsIconic(IntPtr window);
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool ShowWindow(IntPtr window, int how);
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr window);
  // Depois de atualizar fica só a janela nova. A página nova já pede às antigas que guardem o projeto e se fechem (src/handoff.js);
  // aqui se fecham as que sobrarem, como as de versões que não conheciam esse pedido. Se houver algo sem salvar, elas perguntam.
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr window, out uint process);
  [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool PostMessage(IntPtr window, uint message, IntPtr a, IntPtr b);
  static List<IntPtr> Windows(string profile) {
    List<IntPtr> found = new List<IntPtr>(); HashSet<uint> own = new HashSet<uint>();
    try { // só janelas do navegador aberto com o perfil do app: a versão online, no navegador da pessoa, não é tocada
      using (System.Management.ManagementObjectSearcher q = new System.Management.ManagementObjectSearcher("SELECT ProcessId, CommandLine FROM Win32_Process WHERE Name = 'chrome.exe' OR Name = 'msedge.exe'"))
        foreach (System.Management.ManagementBaseObject p in q.Get()) { string line = p["CommandLine"] as string; if (line != null && line.IndexOf(profile, StringComparison.OrdinalIgnoreCase) >= 0) own.Add((uint)p["ProcessId"]); }
    } catch (Exception) { return found; }
    EnumWindows(delegate(IntPtr w, IntPtr x) { uint id; GetWindowThreadProcessId(w, out id); if (own.Contains(id) && IsApp(w)) found.Add(w); return true; }, IntPtr.Zero);
    return found;
  }
  static bool IsApp(IntPtr w) {
    StringBuilder title = new StringBuilder(64), kind = new StringBuilder(64); GetWindowText(w, title, 64); GetClassName(w, kind, 64);
    return IsWindowVisible(w) && (title.ToString() == "BrushForge-3D" || title.ToString() == "BrushForge") && kind.ToString() == "Chrome_WidgetWin_1";
  }
  static void CloseAll(List<IntPtr> older) {
    for (int i = 0; i < 16 && older.Any(IsApp); i++) Thread.Sleep(500); // tempo para a página nova abrir e as antigas guardarem o projeto
    foreach (IntPtr w in older) if (IsApp(w)) PostMessage(w, 0x10, IntPtr.Zero, IntPtr.Zero); // WM_CLOSE, igual a clicar no X
  }
  static void ShowOpen() {
    EnumWindows(delegate(IntPtr w, IntPtr x) {
      if (!IsApp(w)) return true;
      if (IsIconic(w)) ShowWindow(w, 9); SetForegroundWindow(w); return false;
    }, IntPtr.Zero);
  }
#if LOJA
  // Versão da Microsoft Store: quem atualiza é a loja, e os dados ficam na pasta própria do pacote, apagada na desinstalação
  [System.Runtime.InteropServices.DllImport("kernel32.dll", CharSet = System.Runtime.InteropServices.CharSet.Unicode)]
  static extern int GetCurrentPackageFamilyName(ref uint length, StringBuilder name);
  static string StoreFolder() {
    uint n = 256; StringBuilder name = new StringBuilder(256); int error = GetCurrentPackageFamilyName(ref n, name);
    if (error != 0) throw new Exception("Please install BrushForge-3D from the Microsoft Store. (" + error + ")");
    return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Packages", name.ToString(), "LocalCache", "Local", "BrushForge");
  }
  static string Kind(bool installed) { return "store"; }
#else
  static string Kind(bool installed) { return installed ? "installed" : "portable"; }
#endif
  static string VersionOf(byte[] html) { return Regex.Match(Encoding.UTF8.GetString(html), "data-version=\"([0-9.]{1,12})\"").Groups[1].Value; }
}

#if !LOJA
static class Updater {
  const string Api = "https://api.github.com/repos/flaakira/brushforge/releases/latest";
  const string Files = "https://github.com/flaakira/brushforge/releases/download/"; // só aceita arquivo daqui
  static readonly Dictionary<string, string[]> Texts = new Dictionary<string, string[]> {
    { "en", new[] { "Downloading the new version…", "You already have the latest version.", "Could not update BrushForge-3D. Your current version was not changed.", "The downloaded file does not match the published one." } },
    { "pt", new[] { "Baixando a versão nova…", "Você já tem a versão mais atual.", "Não consegui atualizar o BrushForge-3D. Sua versão atual não foi alterada.", "O arquivo baixado não confere com o publicado." } },
    { "es", new[] { "Descargando la versión nueva…", "Ya tienes la versión más reciente.", "No se pudo actualizar BrushForge-3D. Tu versión actual no cambió.", "El archivo descargado no coincide con el publicado." } },
    { "zh", new[] { "正在下载新版本…", "您已是最新版本。", "无法更新 BrushForge-3D。当前版本未更改。", "下载的文件与发布的文件不一致。" } },
    { "hi", new[] { "नया संस्करण डाउनलोड हो रहा है…", "आपके पास पहले से नवीनतम संस्करण है।", "BrushForge-3D अपडेट नहीं हो सका। आपका मौजूदा संस्करण नहीं बदला गया।", "डाउनलोड की गई फ़ाइल प्रकाशित फ़ाइल से मेल नहीं खाती।" } },
    { "ar", new[] { "جارٍ تنزيل الإصدار الجديد…", "لديك أحدث إصدار بالفعل.", "تعذّر تحديث BrushForge-3D. لم يتغير إصدارك الحالي.", "الملف الذي تم تنزيله لا يطابق الملف المنشور." } },
    { "fr", new[] { "Téléchargement de la nouvelle version…", "Vous avez déjà la dernière version.", "Impossible de mettre à jour BrushForge-3D. Votre version actuelle n'a pas changé.", "Le fichier téléchargé ne correspond pas au fichier publié." } },
    { "bn", new[] { "নতুন সংস্করণ ডাউনলোড হচ্ছে…", "আপনার কাছে সর্বশেষ সংস্করণই আছে।", "BrushForge-3D আপডেট করা যায়নি। আপনার বর্তমান সংস্করণ বদলায়নি।", "ডাউনলোড করা ফাইলটি প্রকাশিত ফাইলের সঙ্গে মেলে না।" } },
    { "ru", new[] { "Загрузка новой версии…", "У вас уже последняя версия.", "Не удалось обновить BrushForge-3D. Текущая версия не изменена.", "Загруженный файл не совпадает с опубликованным." } },
    { "id", new[] { "Mengunduh versi baru…", "Anda sudah memakai versi terbaru.", "Gagal memperbarui BrushForge-3D. Versi Anda saat ini tidak berubah.", "File yang diunduh tidak cocok dengan yang diterbitkan." } }
  };

  public static void Run(string url) {
    // do endereço só se usa o idioma, e só se for um dos conhecidos
    string lang = Texts.Keys.FirstOrDefault(k => url.TrimEnd('/').EndsWith("/" + k, StringComparison.OrdinalIgnoreCase)) ?? "en";
    string[] t = Texts[lang];
    bool first; using (Mutex one = new Mutex(true, "BrushForgeUpdate", out first)) {
      if (!first) return;
      Application.EnableVisualStyles();
      Form f = new Form { Text = "BrushForge-3D", ClientSize = new Size(360, 80), FormBorderStyle = FormBorderStyle.FixedDialog, MaximizeBox = false, MinimizeBox = false, StartPosition = FormStartPosition.CenterScreen, TopMost = true, Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath) };
      Label label = new Label { Text = t[0], Left = 14, Top = 14, Width = 332 };
      ProgressBar bar = new ProgressBar { Left = 14, Top = 42, Width = 332, Height = 18 };
      f.Controls.Add(label); f.Controls.Add(bar);
      string setup = null; Exception bad = null; bool closed = false;
      f.FormClosing += delegate { closed = true; };
      f.Shown += delegate {
        Thread w = new Thread(() => {
          try { setup = Download(t, p => { try { f.BeginInvoke((Action)(() => { bar.Value = p; })); } catch (InvalidOperationException) { } }, () => closed); } catch (Exception e) { bad = e; }
          try { f.BeginInvoke((Action)f.Dispose); } catch (InvalidOperationException) { }
        });
        w.IsBackground = true; w.Start();
      };
      Application.Run(f);
      if (setup == null && bad == null && closed) return; // a pessoa fechou a janela
      if (bad != null) { Say(t[2] + "\n\n" + bad.Message); return; }
      if (setup == "") { Say(t[1]); return; }
#if TESTE
      Console.WriteLine("instalaria: " + setup);
#else
      try { Process.Start(new ProcessStartInfo(setup, "/SILENT /NORESTART /reabrir=1") { UseShellExecute = false }); } // o instalador troca este .exe depois que ele fecha
      catch (Exception e) { Say(t[2] + "\n\n" + e.Message); }
#endif
    }
  }

  static void Say(string m) {
#if TESTE
    Console.WriteLine("mensagem: " + m.Replace("\n", " "));
#else
    MessageBox.Show(m, "BrushForge-3D");
#endif
  }

  static Version Four(string v) { string[] p = (v + ".0.0.0").Split('.'); return new Version(string.Join(".", p.Take(4))); }

  // Caminho do instalador já conferido, "" se não há versão nova, ou null se a janela foi fechada
  static string Download(string[] t, Action<int> progress, Func<bool> stop) {
    ServicePointManager.SecurityProtocol = (SecurityProtocolType)3072; // TLS 1.2
    Dictionary<string, object> r;
    using (WebClient web = new WebClient()) { web.Headers["User-Agent"] = "BrushForge"; r = new JavaScriptSerializer { MaxJsonLength = 4000000 }.Deserialize<Dictionary<string, object>>(web.DownloadString(Api)); }
    Version now = Assembly.GetExecutingAssembly().GetName().Version, next = Four(((string)r["tag_name"]).TrimStart('v'));
    if (next <= now) return "";
    // BrushForge-Update.exe é o mesmo instalador com outro nome: assim o GitHub conta as atualizações separadas dos downloads novos
    List<Dictionary<string, object>> l = ((ArrayList)r["assets"]).Cast<Dictionary<string, object>>().ToList();
    Dictionary<string, object> a = l.FirstOrDefault(x => (string)x["name"] == "BrushForge-Update.exe") ?? l.First(x => (string)x["name"] == "BrushForge-Setup.exe");
    string from = (string)a["browser_download_url"], sum = a.ContainsKey("digest") ? a["digest"] as string : null;
    if (!from.StartsWith(Files, StringComparison.Ordinal) || sum == null || !sum.StartsWith("sha256:")) throw new Exception(t[3]);
    string folder = Path.Combine(Path.GetTempPath(), "BrushForge-" + Guid.NewGuid().ToString("N")), file = Path.Combine(folder, "BrushForge-Setup.exe");
    Directory.CreateDirectory(folder);
    HttpWebRequest q = (HttpWebRequest)WebRequest.Create(from); q.UserAgent = "BrushForge"; q.Timeout = q.ReadWriteTimeout = 30000;
    using (WebResponse s = q.GetResponse()) using (Stream i = s.GetResponseStream()) using (FileStream o = File.Create(file)) {
      byte[] b = new byte[65536]; long all = s.ContentLength, done = 0; int n;
      while ((n = i.Read(b, 0, b.Length)) > 0) { if (stop()) break; o.Write(b, 0, n); done += n; if (all > 0) progress((int)Math.Min(100, done * 100 / all)); }
    }
    string got; using (SHA256 h = SHA256.Create()) using (FileStream i = File.OpenRead(file)) got = BitConverter.ToString(h.ComputeHash(i)).Replace("-", "").ToLowerInvariant();
    if (!stop() && got == sum.Substring(7)) return file;
    Directory.Delete(folder, true); if (stop()) return null; throw new Exception(t[3]);
  }
}
#endif
