#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Revisión rápida del sitio antes de publicar (sin dependencias externas).

Uso:
    python tools/check-site.py

Comprueba:
    - que existan todos los archivos referenciados en src/href/srcset y en las metas og/twitter
    - ids duplicados, imgs sin alt, imgs de galería sin width/height
    - JSON-LD válido, un solo <h1>, largo de title/description, canonical
    - contador "N Fotografías" contra el número real de fotos de la galería
    - variantes -400w / -800w de cada foto de la galería
    - sitemap.xml y sitemap-images.xml: XML válido, URLs con archivo real, imágenes existentes
"""

import io
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

DIST = "dist"
PAGES = ["index.html", "about_me.html", "servicios.html", "contact.html", "reservar.html",
         "fotografia-quinceaneras-matanzas.html", "fotografia-bodas-matanzas.html",
         "fotografia-maternidad-matanzas.html", "fotografia-familiar-matanzas.html",
         "retratos-profesionales-matanzas.html"]
SITE = "https://vivianasosajaen.pages.dev"

errors = []
warnings = []
checked = {"assets": 0, "imgs": 0, "jsonld": 0}


def err(page, msg):
    errors.append("[%s] %s" % (page, msg))


def warn(page, msg):
    warnings.append("[%s] %s" % (page, msg))


def local_refs(html):
    refs = set()
    flat = re.sub(r"\s+", " ", html)
    for m in re.finditer(r'(?:src|href)="((?:\./)?assets/[^"]+)"', html):
        refs.add(m.group(1).replace("./", ""))
    for m in re.finditer(r'(?:og:image|twitter:image)" content="([^"]+)"', flat):
        if m.group(1).startswith(SITE + "/assets/"):
            refs.add(m.group(1)[len(SITE) + 1:])
    for m in re.finditer(r'srcset="([^"]+)"', html):
        for part in m.group(1).split(","):
            part = part.strip()
            if part:
                refs.add(part.split(" ")[0].replace("./", ""))
    return {r for r in refs if not r.startswith(("http://", "https://"))}


def check_page(name):
    path = os.path.join(DIST, name)
    html = io.open(path, encoding="utf-8").read()
    # HTML estático sin <script>: las plantillas JS del wizard de reservar.html
    # contienen '<h1 id=...>' e ids como texto; no son HTML renderizado.
    static = re.sub(r"<script\b[^>]*>[\s\S]*?</script>", "", html)

    for ref in sorted(local_refs(html)):
        checked["assets"] += 1
        if not os.path.exists(os.path.join(DIST, ref)):
            err(name, "falta el archivo %s" % ref)

    ids = re.findall(r'\bid="([^"]+)"', static)
    dups = sorted({i for i in ids if ids.count(i) > 1})
    if dups:
        err(name, "ids duplicados: %s" % ", ".join(dups))

    imgs = re.findall(r"<img\b[\s\S]*?>", static)
    checked["imgs"] += len(imgs)
    for tag in imgs:
        if not re.search(r'\balt="[^"]+"', tag):
            err(name, "img sin alt: %s" % tag[:70].replace("\n", " "))

    # imgs de galería: deben llevar width/height
    for m in re.finditer(r'<a href="[^"]+" data-fancybox="gallery"[\s\S]*?<img\b[\s\S]*?>', static):
        tag = m.group(0)
        if not (re.search(r"\bwidth=\"\d+\"", tag) and re.search(r"\bheight=\"\d+\"", tag)):
            err(name, "foto de galería sin width/height: %s" % re.search(r'src="([^"]+)"', tag).group(1))

    blocks = re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', html)
    checked["jsonld"] += len(blocks)
    for i, b in enumerate(blocks, 1):
        try:
            json.loads(b)
        except Exception as e:
            err(name, "JSON-LD %d inválido: %s" % (i, e))

    h1 = len(re.findall(r"<h1\b", static))
    if h1 != 1:
        err(name, "%d <h1> (debe haber exactamente 1)" % h1)

    m = re.search(r"<title>([\s\S]*?)</title>", html)
    if not m:
        err(name, "sin <title>")
    else:
        n = len(m.group(1).strip())
        if not 30 <= n <= 65:
            warn(name, "title de %d caracteres (ideal 30-65)" % n)

    m = re.search(r'<meta\s+name="description"[^>]*content="([^"]*)"', html) or \
        re.search(r'<meta\s+content="([^"]*)"[^>]*name="description"', html)
    if not m:
        err(name, "sin meta description")
    else:
        n = len(m.group(1))
        if not 70 <= n <= 160:
            warn(name, "description de %d caracteres (ideal 70-160)" % n)

    if not re.search(r'<link rel="canonical" href="https://', html):
        err(name, "sin canonical absoluto")

    # contador de la galería
    m = re.search(r">\s*(\d+)\s+Fotograf", html)
    if m:
        declared = int(m.group(1))
        real = len(re.findall(r'<a [^>]*data-fancybox="gallery"', static))
        if declared != real:
            err(name, "el contador dice %d pero hay %d fotos en la galería" % (declared, real))

    # variantes de cada foto de galería
    for m in re.finditer(r'<a href="\./assets/([^"]+)" data-fancybox="gallery"', static):
        src = m.group(1)
        stem = os.path.splitext(src)[0]
        for size in (400, 800):
            v = "%s-%dw.jpg" % (stem, size)
            if not os.path.exists(os.path.join(DIST, "assets", v)):
                err(name, "falta la variante %s" % v)


def check_sitemaps():
    sm_path = os.path.join(DIST, "sitemap.xml")
    try:
        root = ET.parse(sm_path).getroot()
    except Exception as e:
        errors.append("[sitemap.xml] XML inválido: %s" % e)
        return
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    for loc in root.iter(ns + "loc"):
        url = loc.text.strip()
        rel = url.replace(SITE, "").strip("/")
        target = os.path.join(DIST, rel + ".html") if rel else os.path.join(DIST, "index.html")
        if not os.path.exists(target):
            errors.append("[sitemap.xml] la URL %s no tiene archivo (%s)" % (url, target))

    im_path = os.path.join(DIST, "sitemap-images.xml")
    try:
        iroot = ET.parse(im_path).getroot()
    except Exception as e:
        errors.append("[sitemap-images.xml] XML inválido: %s" % e)
        return
    ins = "{http://www.google.com/schemas/sitemap-image/1.1}"
    listed = 0
    for loc in iroot.iter(ins + "loc"):
        listed += 1
        rel = loc.text.strip().replace(SITE + "/", "")
        if not os.path.exists(os.path.join(DIST, rel)):
            errors.append("[sitemap-images.xml] imagen inexistente: %s" % rel)
    return listed


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    if not os.path.isdir(DIST):
        sys.exit("No encuentro la carpeta %s (ejecuta el script desde la raíz del proyecto)." % DIST)

    for page in PAGES:
        if os.path.exists(os.path.join(DIST, page)):
            check_page(page)
        else:
            warn(page, "la página no existe (¿la borraste o la renombraste?)")

    listed = check_sitemaps()

    print("Revisión: %d páginas | %d referencias a assets | %d imágenes | %d bloques JSON-LD | %d imágenes en sitemap-images"
          % (len(PAGES), checked["assets"], checked["imgs"], checked["jsonld"], listed or 0))

    if warnings:
        print("\nAvisos (%d):" % len(warnings))
        for w in warnings:
            print("  ~ " + w)
    if errors:
        print("\nErrores (%d):" % len(errors))
        for e in errors:
            print("  x " + e)
        sys.exit(1)
    print("\nTodo correcto: enlaces, assets, variantes, JSON-LD y sitemaps.")


if __name__ == "__main__":
    main()
