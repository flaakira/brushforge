"""Gera o BrushForge.html (arquivo único, funciona offline) e o BrushForge.exe a partir da pasta src."""
import base64, hashlib, json, os, pathlib, re, subprocess
root = pathlib.Path(__file__).parent
subprocess.run([str(root / "node_modules/@esbuild/win32-x64/esbuild.exe"), "src/main.js", "--bundle", "--minify", "--format=esm",
                "--target=chrome110", "--loader:.wasm=binary", "--loader:.woff=binary", "--external:node:*", "--external:module", "--outfile=node_modules/.bundle.js", "--log-level=warning"], cwd=root, check=True)
subprocess.run([str(root / "node_modules/@esbuild/win32-x64/esbuild.exe"), "src/splash.js", "--minify", "--target=chrome110", "--outfile=node_modules/.splash.js", "--log-level=warning"], cwd=root, check=True)
read = lambda p: (root / p).read_text(encoding="utf-8")
version = json.loads(read("package.json"))["version"].removesuffix(".0")  # único lugar com o número da versão
html = read("src/index.html").replace("/*VERSAO*/", version).replace("/*ICON*/", "data:image/png;base64," + base64.b64encode((root / "src/icon.png").read_bytes()).decode()).replace("/*CSS*/", read("src/style.css")).replace("/*SPLASH*/", read("node_modules/.splash.js").strip()).replace("/*JS*/", read("node_modules/.bundle.js"))
# Barreira: só roda o código que está nesta página (conferido pela soma) e só fala com o GitHub, para ver se há versão nova
sums = " ".join("'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'" for s in re.findall(r"<script[^>]*>(.*?)</script>", html, re.S))
html = html.replace("/*CSP*/", f"default-src 'none'; script-src {sums} 'wasm-unsafe-eval'; worker-src blob:; style-src 'unsafe-inline'; img-src data: blob:; font-src data: blob:; connect-src https://api.github.com data: blob:; frame-src brushforge: file:; base-uri 'none'; form-action 'none'", 1)
(root / "BrushForge.html").write_text(html, encoding="utf-8")
print("Pronto: BrushForge.html,", len(html) // 1024, "KB")

# Licenças das bibliotecas usadas, que precisam acompanhar o programa
notes = []
for pkg in sorted((root / "node_modules").glob("*/package.json")) + sorted((root / "node_modules").glob("@fontsource/*/package.json")):
    for lic in sorted(f for f in pkg.parent.iterdir() if f.name.lower().startswith(("license", "licence"))):
        notes.append(f"===== {pkg.parent.name} =====\n\n" + lic.read_text(encoding="utf-8", errors="replace").strip() + "\n")
(root / "LICENCAS.txt").write_text("\n".join(notes), encoding="utf-8")

# Executável: usa o compilador que já vem com o Windows
csc = pathlib.Path(os.environ.get("WINDIR", "C:/Windows")) / "Microsoft.NET/Framework64/v4.0.30319/csc.exe"
if csc.exists():
    (root / "node_modules/.launcher.cs").write_text(read("src/launcher.cs").replace("0.0.0.0", version + ".0" * (3 - version.count("."))), encoding="utf-8")
    r = subprocess.run([str(csc), "/nologo", "/utf8output", "/codepage:65001", "/target:winexe", "/out:BrushForge.exe", "/win32icon:src\\icon.ico", "/resource:BrushForge.html,app.html",
                        "/reference:System.Windows.Forms.dll", "/reference:System.Core.dll", "/reference:System.Drawing.dll", "/reference:System.Web.Extensions.dll", "node_modules\\.launcher.cs"], cwd=root)
    if r.returncode: raise SystemExit("Não consegui gerar o BrushForge.exe.")
    print("Pronto: BrushForge.exe")
