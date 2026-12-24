#!/usr/bin/env python3
"""Reglas que deben cumplir todas las páginas. Uso: python3 docs/revisar-paginas.py"""
import pathlib
import sys
from html.parser import HTMLParser

RAIZ = pathlib.Path(__file__).resolve().parent.parent / "public"


class Pagina(HTMLParser):
    def __init__(self):
        super().__init__()
        self.main = 0
        self.h1 = 0
        self.lang = False
        self.imagenes_sin_medida = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "main":
            self.main += 1
        elif tag == "h1":
            self.h1 += 1
        elif tag == "html":
            self.lang = bool(a.get("lang"))
        elif tag == "img" and a.get("src") and not (a.get("width") and a.get("height")):
            self.imagenes_sin_medida.append(a["src"])


fallos = []
for ruta in sorted(RAIZ.rglob("*.html")):
    p = Pagina()
    p.feed(ruta.read_text(encoding="utf-8"))
    nombre = ruta.relative_to(RAIZ)
    if p.main != 1:
        fallos.append(f"{nombre}: tiene {p.main} <main> (debe tener 1)")
    # Las de administración tienen un título por vista (entrada y panel).
    if p.h1 != 1 and not ruta.name.startswith("admin-"):
        fallos.append(f"{nombre}: tiene {p.h1} <h1> (debe tener 1)")
    if not p.lang:
        fallos.append(f"{nombre}: falta lang en <html>")
    fallos += [f"{nombre}: imagen sin width/height: {s}" for s in p.imagenes_sin_medida]

if not (RAIZ / "favicon.ico").exists():
    fallos.append("falta favicon.ico (el navegador lo pide y da error 404)")
for ruta in sorted(RAIZ.rglob("*.html")):
    texto = ruta.read_text(encoding="utf-8")
    if 'role="tablist"' in texto and 'role="tab"' not in texto:
        fallos.append(f"{ruta.relative_to(RAIZ)}: role=tablist sin ningún role=tab")

if (RAIZ / "index.html").read_bytes() != (RAIZ / "mesa-creativa.html").read_bytes():
    fallos.append("index.html y mesa-creativa.html no son idénticos")

print("\n".join(fallos) or "Todas las páginas cumplen las reglas.")
sys.exit(1 if fallos else 0)
