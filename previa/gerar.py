"""Gera a cópia local de apresentação a partir de docs/, sem dependências."""
import base64
from pathlib import Path
import re

destino = Path(__file__).resolve().parent
site = destino.parent / "docs"


def ler(arquivo):
    return (site / arquivo).read_text(encoding="utf-8")


def incorporar(arquivo, tipo):
    conteudo = (site / arquivo).read_bytes()
    return f"data:{tipo};base64," + base64.b64encode(conteudo).decode("ascii")


pagina = ler("index.html")
politica = ler("politica-de-privacidade.html").split('<main id="conteudo" class="secao politica">')[1].split("</main>")[0]
politica = politica.replace("h2>", "h3>").replace("h1>", "h2>").replace("./index.html", "#inicio")
politica = '<section id="privacidade" class="secao politica" aria-label="Política de privacidade">' + politica + "</section>"
pagina = pagina.replace("./politica-de-privacidade.html", "#privacidade").replace("</main>", "</main>\n" + politica)
pagina = pagina.replace("./assets/img/favicon.svg", incorporar("assets/img/favicon.svg", "image/svg+xml"))
pagina = re.sub(r' srcset="[^"]+" sizes="[^"]+"', "", pagina)
for imagem in ("cafe-1254.webp", "hamburguer-800.webp"):
    pagina = pagina.replace("./assets/img/" + imagem, incorporar("assets/img/" + imagem, "image/webp"))

estilo = ler("assets/css/style.css")
for fonte in (site / "assets/fonts").glob("*.woff2"):
    estilo = estilo.replace("../fonts/" + fonte.name, incorporar(fonte, "font/woff2"))
for licenca in (site / "assets/fonts").glob("OFL*.txt"):
    estilo += "\n/*\n" + ler(licenca) + "\n*/\n"
estilo += """
#privacidade:not(:target), body:has(#privacidade:target) main { display: none }
#privacidade h2 { font-size: clamp(2.25rem, 4.3vw, 4rem); margin: 0 0 32px }
#privacidade h3 { font-size: 1.6rem; margin: 30px 0 14px }
"""
pagina = pagina.replace('<link rel="stylesheet" href="./assets/css/style.css">', '<style>' + estilo + '</style>')
pagina = re.sub(r'<script defer src="[^"]+"></script>', "", pagina)
scripts = ler("assets/js/config.js") + "\n" + ler("assets/js/main.js")
pagina = pagina.replace("</body>", "<script>" + scripts + "</script>\n</body>")
assert "./assets" not in pagina
(destino / "Cindie-Braz.html").write_text(pagina, encoding="utf-8")
