#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Optimiza una fotografía y genera sus variantes -400w / -800w para el sitio.

Uso:
    python tools/add-photo.py "C:\\fotos\\IMG_1234.JPG" ^
        --slug retrato-quinceanera-vestido-verde-corona-jardin ^
        --alt "Retrato de una quinceañera con vestido verde esmeralda y corona dorada, de pie en un jardín con luz de tarde."

Genera en dist/assets/ (o --out-dir):
    <slug>.jpg        original optimizado (lado mayor <= 2000 px, progresivo)
    <slug>-400w.jpg   miniatura para móviles
    <slug>-800w.jpg   miniatura para tablets / columnas

Al terminar imprime:
    - el bloque HTML listo para pegar en la galería
    - el bloque XML listo para pegar en sitemap-images.xml

Requiere Pillow:  python -m pip install Pillow
"""

import argparse
import os
import re
import sys
from xml.sax.saxutils import escape

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Falta Pillow. Instálalo con:  python -m pip install Pillow")

SITE = "https://vivianasosajaen.pages.dev"
VARIANTS = (400, 800)
DEFAULT_OUT = os.path.join("dist", "assets")
SIZES_ATTR = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
IMG_CLASS = ("block w-full transition duration-200 ease-out "
             "hover:scale-[1.03] motion-reduce:transform-none")
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def out(text=""):
    sys.stdout.write(text + "\n")


def check_slug(slug):
    if not SLUG_RE.match(slug):
        sys.exit(
            "Slug inválido: %r\n"
            "Usa solo minúsculas, números y guiones (sin acentos, ñ, espacios ni guiones bajos).\n"
            "Ejemplo: retrato-quinceanera-vestido-lila-corona-estudio" % slug
        )
    if len(slug) > 90:
        sys.exit("Slug demasiado largo (%d caracteres). Acórtalo a menos de 90." % len(slug))


def check_alt(alt):
    alt = " ".join(alt.split())
    if len(alt) < 40:
        sys.exit("El alt es muy corto (%d caracteres). Describe sujeto, ropa y escenario." % len(alt))
    if len(alt) > 220:
        sys.exit("El alt es muy largo (%d caracteres). Máximo recomendado: 220." % len(alt))
    if not alt.endswith((".", "?", "!")):
        alt += "."
    return alt


def process(src, out_dir, slug, max_side, quality):
    os.makedirs(out_dir, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (250, 250, 248))  # brand-white
            bg.paste(im, mask=im.split()[-1])
            im = bg
        else:
            im = im.convert("RGB")

        w, h = im.size
        scale = min(1.0, float(max_side) / max(w, h))
        if scale < 1.0:
            im = im.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.LANCZOS)
        w, h = im.size

        base = os.path.join(out_dir, slug + ".jpg")
        im.save(base, "JPEG", quality=quality, optimize=True, progressive=True)

        made = []
        for size in VARIANTS:
            if w <= size:
                out("  aviso: el original mide %d px de ancho, no se genera -%dw" % (w, size))
                continue
            vw = size
            vh = max(1, round(h * size / float(w)))
            path = os.path.join(out_dir, "%s-%dw.jpg" % (slug, size))
            im.resize((vw, vh), Image.LANCZOS).save(
                path, "JPEG", quality=min(quality, 82), optimize=True, progressive=True
            )
            made.append(size)

    return w, h, made


def html_block(slug, alt, w, h, sizes):
    srcset = ["./assets/%s-%dw.jpg %dw" % (slug, s, s) for s in sizes]
    srcset.append("./assets/%s.jpg %dw" % (slug, w))
    return """        <a href="./assets/{slug}.jpg" data-fancybox="gallery"
          class="mb-4 block break-inside-avoid overflow-hidden">
          <img src="./assets/{slug}.jpg"
            srcset="{srcset}"
            sizes="{sizes}" alt="{alt}" width="{w}" height="{h}"
            loading="lazy" decoding="async"
            class="{cls}" />
        </a>""".format(
        slug=slug, srcset=", ".join(srcset), sizes=SIZES_ATTR, alt=alt,
        w=w, h=h, cls=IMG_CLASS,
    )


def xml_block(slug, alt):
    return """    <image:image>
      <image:loc>{site}/assets/{slug}.jpg</image:loc>
      <image:title>{alt}</image:title>
    </image:image>""".format(site=SITE, slug=slug, alt=escape(alt))


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    p = argparse.ArgumentParser(description="Optimiza una foto y genera variantes 400w/800w.")
    p.add_argument("photo", help="ruta de la foto original")
    p.add_argument("--slug", required=True, help="nombre descriptivo en kebab-case, sin extensión")
    p.add_argument("--alt", required=True, help="texto alternativo descriptivo")
    p.add_argument("--out-dir", default=DEFAULT_OUT, help="carpeta de salida (por defecto dist/assets)")
    p.add_argument("--max", type=int, default=2000, help="lado mayor máximo del original (por defecto 2000)")
    p.add_argument("--quality", type=int, default=85, help="calidad JPEG del original (por defecto 85)")
    p.add_argument("--dry-run", action="store_true", help="valida y muestra los snippets sin escribir archivos")
    args = p.parse_args()

    if not os.path.isfile(args.photo):
        sys.exit("No existe la foto: %s" % args.photo)

    check_slug(args.slug)
    alt = check_alt(args.alt)

    if args.dry_run:
        with Image.open(args.photo) as im:
            w, h = ImageOps.exif_transpose(im).size
        sizes = tuple(s for s in VARIANTS if s < w)
        out("(dry-run) %s -> %dx%d" % (args.photo, w, h))
    else:
        w, h, sizes = process(args.photo, args.out_dir, args.slug, args.max, args.quality)
        out("Archivos escritos en %s" % os.path.abspath(args.out_dir))
        for name in [args.slug + ".jpg"] + ["%s-%dw.jpg" % (args.slug, s) for s in sizes]:
            path = os.path.join(args.out_dir, name)
            out("  %-52s %6.1f KB" % (name, os.path.getsize(path) / 1024.0))

    out("\nDimensiones: %dx%d  |  variantes: %s" % (w, h, ", ".join("%dw" % s for s in sizes) or "ninguna"))

    out("\n1) Pega este bloque en dist/index.html, dentro de "
        '<div class="columns-1 gap-4 sm:columns-2 lg:columns-3">:\n')
    out(html_block(args.slug, alt, w, h, sizes))

    out("\n2) Pega este bloque en dist/sitemap-images.xml, dentro del <url> de la portada:\n")
    out(xml_block(args.slug, alt))

    out("\n3) Sube el contador de la galería en dist/index.html (por ejemplo 41 -> 42 Fotografías).")
    out("4) Revisa el orden temático de la galería y valida con:  python tools/check-site.py")
    if args.dry_run:
        out("\n(dry-run: no se escribió ningún archivo)")


if __name__ == "__main__":
    main()
