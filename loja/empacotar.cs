// Monta o .msix com o empacotador que já vem no Windows (AppxPackaging.dll). Uso: empacotar <pasta> <saida.msix>
using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;

[ComImport, Guid("5842A140-FF9F-4166-8F5C-62F5B7B0C781")] class AppxFactory { }
[StructLayout(LayoutKind.Sequential)] struct Settings { public int ForceZip32; public IntPtr HashMethod; }
[ComImport, Guid("BEB94909-E451-438B-B5A7-D79E767B75D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IAppxFactory {
  IWriter CreatePackageWriter(IStream output, ref Settings settings);
  [return: MarshalAs(UnmanagedType.IUnknown)] object CreatePackageReader(IStream input);
}
[ComImport, Guid("9099E33B-246F-41E4-881A-008EB613F858"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IWriter {
  void AddPayloadFile([MarshalAs(UnmanagedType.LPWStr)] string name, [MarshalAs(UnmanagedType.LPWStr)] string type, int compression, IStream input);
  void Close(IStream manifest);
}
static class Program {
  [DllImport("shlwapi.dll", CharSet = CharSet.Unicode, PreserveSig = false)]
  static extern void SHCreateStreamOnFileEx(string file, uint mode, uint attributes, bool create, IntPtr template, out IStream stream);
  [DllImport("urlmon.dll", CharSet = CharSet.Unicode, PreserveSig = false)]
  static extern void CreateUri(string uri, uint flags, IntPtr reserved, out IntPtr result);
  static IStream Open(string f) { IStream s; SHCreateStreamOnFileEx(f, 0x20, 0, false, IntPtr.Zero, out s); return s; }
  static int Main(string[] a) {
    try {
      string folder = Path.GetFullPath(a[0]).TrimEnd('\\') + "\\", output = Path.GetFullPath(a[1]);
      IAppxFactory factory = (IAppxFactory)new AppxFactory(); IStream target; Settings s = new Settings { ForceZip32 = 1 };
      CreateUri("http://www.w3.org/2001/04/xmlenc#sha256", 1, IntPtr.Zero, out s.HashMethod);
      SHCreateStreamOnFileEx(output, 0x1011, 0x80, true, IntPtr.Zero, out target);
      IWriter w = factory.CreatePackageWriter(target, ref s);
      foreach (string f in Directory.GetFiles(folder, "*", SearchOption.AllDirectories)) {
        string name = f.Substring(folder.Length); if (name == "AppxManifest.xml") continue;
        string e = Path.GetExtension(f); w.AddPayloadFile(name, e == ".png" ? "image/png" : e == ".txt" ? "text/plain" : "application/x-msdownload", e == ".png" ? 0 : 1, Open(f));
      }
      w.Close(Open(folder + "AppxManifest.xml")); target.Commit(0); Marshal.ReleaseComObject(w); Marshal.ReleaseComObject(target);
      factory.CreatePackageReader(Open(output)); // reabre e confere
      Console.WriteLine("Pronto: " + output); return 0;
    } catch (Exception e) { Console.WriteLine("Erro: 0x" + Marshal.GetHRForException(e).ToString("X8") + " " + e.Message); return 1; }
  }
}
