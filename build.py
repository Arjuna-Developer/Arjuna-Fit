#!/usr/bin/env python3
"""
ArjunaFit · build.py (V8.0)

Regenera y COMPRUEBA la carpeta dist/ para que nunca haya una versión distinta a la que se revisó.

  python3 build.py            Regenera dist/ desde index.html + assets/ y la comprueba.
  python3 build.py --check    Solo comprueba (no escribe nada). Termina con error si dist/ no coincide.

Qué se publica: arjunafit.com publica la raíz del repositorio (index.html + assets/). dist/ es una COPIA de
esa misma página en un solo archivo (CSS, JS y logo adentro), con las imágenes que la página pide. Como todo lo
que está en el repositorio queda accesible (dist/index.html se abre en arjunafit.com/dist/), dist/ tiene que ser
siempre idéntica en contenido a la raíz: por eso se genera con este archivo y nunca a mano.

Qué hace:
  1. Lee index.html, assets/css/styles.css, assets/js/landing.js y assets/img/logo-arjunafit.webp.
  2. Escribe dist/index.html con el CSS, el JS y el logo adentro y una marca (comentario) con la huella
     de los tres archivos de origen: así se ve de qué versión salió.
  3. Copia a dist/ cada archivo de assets/ que la página o landing.js piden (imágenes de alumnas, og.jpg,
     apple-touch-icon.png, diag.js). Si la página pide uno que no existe, se detiene.
  4. Compara byte a byte lo escrito con lo esperado, comprueba que no sobre ni falte nada en dist/ y muestra
     la huella (sha256) de cada archivo.

Solo usa la biblioteca estándar de Python 3. No escribe fechas: dos corridas dan el mismo resultado.
"""
import base64
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
DIST = ROOT / "dist"

CSS_RUTA = "assets/css/styles.css"
JS_RUTA = "assets/js/landing.js"
LOGO_RUTA = "assets/img/logo-arjunafit.webp"
# Copias que ya existían en la raíz de dist/ (las pedía una versión antigua de la página). Se mantienen.
ARCHIVOS_RAIZ = ["og.jpg", "apple-touch-icon.png"]

LINK_CSS = re.compile(r'<link\b[^>]*\bhref="' + re.escape(CSS_RUTA) + r'"[^>]*>')
SCRIPT_JS = re.compile(r'<script\b[^>]*\bsrc="' + re.escape(JS_RUTA) + r'"[^>]*>\s*</script>')
DOCTYPE = re.compile(r"<!doctype html>\s*", re.I)
# Archivos de assets/ que pide la página (rutas relativas, /assets/... o https://arjunafit.com/assets/...)
PIDE_ASSET = re.compile(
    r"(?:https://arjunafit\.com)?/?(assets/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|svg|gif|ico|js|css|woff2?))"
)
# Fotos que se reemplazan después, sin tocar el código: las tarjetas de flacidez y celulitis (index.html, bloque 2.3) se ven
# solas cuando su foto real reemplaza a la de reserva (1 px) y su frase tiene texto. No se copian a dist/ (la página las pide
# a arjunafit.com): así, subir la foto no desajusta dist/.
OPCIONALES = {"assets/img/recomendaciones/flacidez.png", "assets/img/recomendaciones/celulitis.png"}


def sha(datos):
    return hashlib.sha256(datos).hexdigest()


def parar(mensaje):
    print("ERROR: " + mensaje)
    sys.exit(1)


def leer_bytes(ruta):
    p = ROOT / ruta
    if not p.is_file():
        parar("falta " + ruta)
    return p.read_bytes()


def contar(patron, texto, que, esperado=1):
    n = len(patron.findall(texto))
    if n != esperado:
        parar("en index.html debe haber %d %s y hay %d" % (esperado, que, n))


def esperado():
    """Devuelve {ruta dentro de dist/: bytes}."""
    html_b = leer_bytes("index.html")
    css_b = leer_bytes(CSS_RUTA)
    js_b = leer_bytes(JS_RUTA)
    logo_b = leer_bytes(LOGO_RUTA)
    html = html_b.decode("utf-8")
    css = css_b.decode("utf-8")
    js = js_b.decode("utf-8")

    # Lo que va dentro de <style> y <script> no puede cerrar la etiqueta
    if re.search(r"</style", css, re.I):
        parar(CSS_RUTA + " contiene </style: no se puede meter dentro de index.html")
    if re.search(r"</script|<!--", js, re.I):
        parar(JS_RUTA + " contiene </script o <!--: no se puede meter dentro de index.html")

    contar(LINK_CSS, html, "<link> a " + CSS_RUTA)
    contar(SCRIPT_JS, html, "<script> a " + JS_RUTA)
    contar(DOCTYPE, html, "<!doctype html>")
    if LOGO_RUTA not in html:
        parar("index.html no usa " + LOGO_RUTA)

    marca = "<!-- dist generado por build.py. Origen: index.html %s · styles.css %s · landing.js %s -->\n" % (
        sha(html_b)[:12],
        sha(css_b)[:12],
        sha(js_b)[:12],
    )
    logo_uri = "data:image/webp;base64," + base64.b64encode(logo_b).decode("ascii")

    out = LINK_CSS.sub(lambda m: "<style>\n" + css + "</style>", html, count=1)
    # El script va inline en el mismo lugar (final del body); ya no necesita defer ni onerror
    out = SCRIPT_JS.sub(lambda m: "<script>\n" + js + "</script>", out, count=1)
    out = out.replace(LOGO_RUTA, logo_uri)
    out = DOCTYPE.sub(lambda m: m.group(0).rstrip() + "\n" + marca, out, count=1)

    # Ya no debe quedar ninguna etiqueta que pida esos archivos aparte (el texto "assets/js/landing.js" puede
    # aparecer dentro del propio JS como comentario: eso no es una referencia)
    if LINK_CSS.search(out) or SCRIPT_JS.search(out) or LOGO_RUTA in out:
        parar("después de armar dist/index.html todavía queda una referencia al CSS, al JS o al logo de assets/")

    archivos = {"index.html": out.encode("utf-8")}

    # Archivos de assets/ que la página o landing.js piden (menos lo que ya va adentro)
    pedidos = set()
    for texto in (html, js):
        for m in PIDE_ASSET.finditer(texto):
            pedidos.add(m.group(1))
    for r in (CSS_RUTA, JS_RUTA, LOGO_RUTA):
        pedidos.discard(r)
    pedidos -= OPCIONALES
    faltan = sorted(r for r in pedidos if not (ROOT / r).is_file())
    if faltan:
        parar("la página pide archivos que no existen: " + ", ".join(faltan))
    for r in sorted(pedidos):
        archivos[r] = (ROOT / r).read_bytes()

    for nombre in ARCHIVOS_RAIZ:
        archivos[nombre] = leer_bytes("assets/img/" + nombre)

    return archivos


def lo_que_hay():
    hay = {}
    if DIST.is_dir():
        for p in sorted(DIST.rglob("*")):
            if p.is_file():
                hay[p.relative_to(DIST).as_posix()] = p.read_bytes()
    return hay


def comparar(archivos, hay):
    """Devuelve la lista de problemas (vacía = dist/ coincide)."""
    problemas = []
    for ruta, datos in archivos.items():
        if ruta not in hay:
            problemas.append("FALTA   dist/" + ruta)
        elif hay[ruta] != datos:
            problemas.append("DISTINTO dist/" + ruta)
    for ruta in hay:
        if ruta not in archivos:
            problemas.append("SOBRA   dist/" + ruta)
    return problemas


def mostrar(archivos):
    print("%-44s %9s  %s" % ("archivo", "bytes", "sha256 (16 primeros)"))
    for ruta in sorted(archivos):
        print("%-44s %9d  %s" % ("dist/" + ruta, len(archivos[ruta]), sha(archivos[ruta])[:16]))


def main():
    solo_comprobar = "--check" in sys.argv[1:]
    archivos = esperado()

    if not solo_comprobar:
        DIST.mkdir(exist_ok=True)
        for ruta, datos in archivos.items():
            destino = DIST / ruta
            destino.parent.mkdir(parents=True, exist_ok=True)
            destino.write_bytes(datos)
        # dist/ se genera entera: lo que no salga de aquí se borra
        for ruta in lo_que_hay():
            if ruta not in archivos:
                (DIST / ruta).unlink()
                print("borrado: dist/" + ruta)
        # carpetas vacías que pudieran quedar
        for p in sorted(DIST.rglob("*"), reverse=True):
            if p.is_dir() and not any(p.iterdir()):
                p.rmdir()

    problemas = comparar(archivos, lo_que_hay())
    mostrar(archivos)
    if problemas:
        print()
        for linea in problemas:
            print(linea)
        print("\nDIST DIFERENTE: corre `python3 build.py` (sin --check) para regenerarla.")
        sys.exit(1)
    print("\nDIST OK: coincide con index.html + assets/ (origen: index.html %s)." % sha(leer_bytes("index.html"))[:12])


if __name__ == "__main__":
    main()
