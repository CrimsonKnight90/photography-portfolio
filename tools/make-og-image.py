#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera una imagen Open Graph 1200x630 a partir de tres fotos (tríptico).

Uso:
    python tools/make-og-image.py --out dist/assets/og-image.jpg foto1.jpg foto2.jpg foto3.jpg
    python tools/make-og-image.py --out dist/assets/og-quinceaneras.jpg q1.jpg q2.jpg q3.jpg --quality 88

Composición por defecto (la misma que usa el sitio):
    lienzo 1200x630, fondo #0A0A0A
    3 recortes de 380x570, separación de 15 px, margen superior de 30 px
    recorte centrado al 50 % horizontal y 30 % vertical (deja aire sobre la cabeza)

Después de regenerarla, actualiza también el texto de og:image:alt / twitter:image:alt.
Requiere Pillow:  python -m pip install Pillow
"""

import argparse
import os
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Falta Pillow. Instálalo con:  python -m pip install Pillow")

WIDTH, HEIGHT = 1200, 630
TILE_W, TILE_H = 380, 570
GUTTER, TOP = 15, 30
BACKGROUND = (10, 10, 10)


def build(images):
    canvas = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    for i, path in enumerate(images[:3]):
        with Image.open(path) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            tile = ImageOps.fit(im, (TILE_W, TILE_H), Image.LANCZOS, centering=(0.5, 0.3))
        x = GUTTER + i * (TILE_W + GUTTER)
        canvas.paste(tile, (x, TOP))
    return canvas


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    p = argparse.ArgumentParser(description="Genera una imagen Open Graph 1200x630 (tríptico).")
    p.add_argument("images", nargs="+", help="rutas de las fotos (se usan las tres primeras)")
    p.add_argument("--out", required=True, help="archivo de salida, por ejemplo dist/assets/og-image.jpg")
    p.add_argument("--quality", type=int, default=88, help="calidad JPEG (por defecto 88)")
    args = p.parse_args()

    if len(args.images) < 3:
        sys.exit("Se necesitan al menos 3 fotos para el tríptico.")
    for f in args.images[:3]:
        if not os.path.isfile(f):
            sys.exit("No existe la foto: %s" % f)

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    canvas = build(args.images)
    canvas.save(args.out, "JPEG", quality=args.quality, optimize=True, progressive=True)

    print("og generada: %s" % os.path.abspath(args.out))
    print("  %dx%d  |  %.1f KB  |  %d tiles de %dx%d" % (
        WIDTH, HEIGHT, os.path.getsize(args.out) / 1024.0, 3, TILE_W, TILE_H))
    print("\nRecuerda actualizar og:image, og:image:width/height, og:image:alt y twitter:image en el <head>.")


if __name__ == "__main__":
    main()
