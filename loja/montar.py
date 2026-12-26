"""Monta o pacote da Microsoft Store (BrushForge-3D.msix). Rode antes o build.py da pasta de cima. Não envia nada."""
import json, os, pathlib, shutil, subprocess
from PIL import Image
here = pathlib.Path(__file__).resolve().parent; root = here.parent; out = here / "pacote"
csc = pathlib.Path(os.environ.get("WINDIR", "C:/Windows")) / "Microsoft.NET/Framework64/v4.0.30319/csc.exe"
version = json.loads((root / "package.json").read_text(encoding="utf-8"))["version"]; assert version.count(".") == 2
shutil.rmtree(out, ignore_errors=True); (out / "Assets").mkdir(parents=True)
build = root / "node_modules/.launcher-loja.cs"
build.write_text((root / "src/launcher.cs").read_text(encoding="utf-8-sig").replace("0.0.0.0", version + ".0"), encoding="utf-8")
subprocess.run([str(csc), "/nologo", "/utf8output", "/codepage:65001", "/target:winexe", "/define:LOJA", f"/out:{out / 'BrushForge.exe'}", "/win32icon:src\\icon.ico", "/resource:BrushForge.html,app.html",
                "/reference:System.Windows.Forms.dll", "/reference:System.Core.dll", "/reference:System.Drawing.dll", "/reference:System.Web.Extensions.dll", str(build)], cwd=root, check=True)
shutil.copy(root / "LICENCAS.txt", out)
icon = Image.open(root / "icones/2-bigorna-com-tinta.png").convert("RGBA")
for name, w, h, size in [("StoreLogo", 50, 50, 50), ("Square44x44Logo", 44, 44, 44), ("Square150x150Logo", 150, 150, 100), ("Wide310x150Logo", 310, 150, 100)]:
    img = Image.new("RGBA", (w, h)); i = icon.resize((size, size), Image.LANCZOS); img.paste(i, ((w - size) // 2, (h - size) // 2)); img.save(out / "Assets" / (name + ".png"))
(out / "AppxManifest.xml").write_text((here / "AppxManifest.xml").read_text(encoding="utf-8").replace('Version="0.0.0.0"', f'Version="{version}.0"'), encoding="utf-8")
tool = root / "node_modules/.empacotar.exe"
subprocess.run([str(csc), "/nologo", "/utf8output", "/codepage:65001", f"/out:{tool}", str(here / "empacotar.cs")], check=True)
subprocess.run([str(tool), str(out), str(here / "BrushForge-3D.msix")], check=True)
