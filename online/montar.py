"""Copia o BrushForge.html acrescentando o online/count.js no fim. Uso: montar.py entrada saida"""
import hashlib, pathlib, sys
page = pathlib.Path(sys.argv[1]).read_bytes()
mark = hashlib.sha256((pathlib.Path(__file__).parent / "count.js").read_bytes()).hexdigest()[:8]  # evita o navegador usar um count.js antigo
for old, new in ((b"script-src ", b"script-src 'self' "), (b"connect-src ", b"connect-src https://abacus.jasoncameron.dev ")):  # a barreira da página também precisa aceitar o contador
    assert page.count(old) == 1, old
    page = page.replace(old, new)
head, end, tail = page.rpartition(b"</body>")
assert end, "nao achei </body>"
pathlib.Path(sys.argv[2]).write_bytes(head + f'<script src="count.js?{mark}" defer></script>\n'.encode() + end + tail)
