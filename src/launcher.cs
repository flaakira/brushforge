// BrushForge.exe: guarda o BrushForge.html dentro dele e o abre numa janela própria do Chrome ou do Edge.
using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyTitle("BrushForge")]
[assembly: AssemblyProduct("BrushForge")]
[assembly: AssemblyVersion("1.0.0.0")]

static class Launcher {
  [STAThread]
  static void Main() {
    try {
      string folder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "BrushForge");
      string page = Path.Combine(folder, "BrushForge.html");
      byte[] html;
      using (Stream s = Assembly.GetExecutingAssembly().GetManifestResourceStream("app.html"))
      using (MemoryStream m = new MemoryStream()) { s.CopyTo(m); html = m.ToArray(); }
      Directory.CreateDirectory(folder);
      if (!File.Exists(page) || !File.ReadAllBytes(page).SequenceEqual(html)) File.WriteAllBytes(page, html);

      string[] roots = {
        Environment.GetEnvironmentVariable("ProgramW6432"), Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
        Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)
      };
      string[] browsers = { @"Google\Chrome\Application\chrome.exe", @"Microsoft\Edge\Application\msedge.exe" };
      string exe = browsers.SelectMany(b => roots.Where(r => !string.IsNullOrEmpty(r)).Select(r => Path.Combine(r, b))).FirstOrDefault(File.Exists);
      if (exe == null) { MessageBox.Show("Please install Google Chrome or Microsoft Edge to use BrushForge.", "BrushForge"); return; }
      ProcessStartInfo info = new ProcessStartInfo(exe, "--app=\"" + new Uri(page).AbsoluteUri + "\"");
      info.UseShellExecute = false;
      Process.Start(info);
    } catch (Exception e) { MessageBox.Show("Could not open BrushForge.\n\n" + e.Message, "BrushForge"); }
  }
}
