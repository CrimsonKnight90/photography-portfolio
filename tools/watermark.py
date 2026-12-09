#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Añade una marca de agua discreta a las fotos de las galerías del sitio.

- Detecta las fotos únicas de las seis páginas con galería (data-fancybox="gallery").
- Procesa el original y sus variantes -400w / -800w.
- Escribe "© Viviana Sosa Jaén" en la esquina inferior derecha al 30 % de opacidad.
- Elige texto claro u oscuro según la luminancia de la zona para mantener legibilidad.
- Guarda JPEG calidad 85, optimizado y progresivo, sobrescribiendo (con copia de seguridad).
- No vuelve a marcar una imagen ya marcada salvo --force.

Uso:
    python tools/watermark.py --backup
    python tools/watermark.py --force --backup
    python tools/watermark.py --out-dir C:\\temp\\preview --limit 1
"""

import argparse
import shutil
import sys
import time
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageStat
except ImportError:
    sys.exit("Falta Pillow. Instálalo con:  python -m pip install Pillow")

MARKER = b"watermark-v1: (c) Viviana Sosa Jaen"
TEXT = "© Viviana Sosa Jaén"
FONT_CANDIDATES = [
    r"C:\Windows\Fonts\georgiai.ttf",
    r"C:\Windows\Fonts\constani.ttf",
    r"C:\Windows\Fonts\palai.ttf",
    r"C:\Windows\Fonts\timesi.ttf",
]
PAGES = [
    "index.html",
    "fotografia-quinceaneras-matanzas.html",
    "fotografia-bodas-matanzas.html",
    "fotografia-maternidad-matanzas.html",
    "fotografia-familiar-matanzas.html",
    "retratos-profesionales-matanzas.html",
]


def find_font():
    for candidate in FONT_CANDIDATES:
        if Path(candidate).is_file():
            return candidate
    return None


def gallery_photos(dist: Path):
    import re

    seen = []
    for page in PAGES:
        html = (dist / page).read_text(encoding="utf-8")
        for name in re.findall(r'<a href="\./assets/([^"]+)" data-fancybox="gallery"', html):
            if name not in seen:
                seen.append(name)
    return seen


def variant_names(name: str):
    base = name[:-4] if name.lower().endswith(".jpg") else name
    return [name, base + "-400w.jpg", base + "-800w.jpg"]


def already_marked(path: Path):
    try:
        with Image.open(path) as im:
            comment = im.info.get("comment")
            if isinstance(comment, bytes):
                return comment.startswith(MARKER)
            if isinstance(comment, str):
                return comment.encode("utf-8", "ignore").startswith(MARKER)
    except OSError:
        return False
    return False


def add_watermark(src: Path, dst: Path, font_path: str, text: str, opacity: float, quality: int):
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        w, h = im.size

        font_size = max(14, round(min(w, h) * 0.024))
        font = ImageFont.truetype(font_path, font_size)

        layer = Image.new("RGBA", im.size, (0, 0, 0, 0))
        probe = ImageDraw.Draw(layer)
        bbox = probe.textbbox((0, 0), text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]

        margin = max(10, round(w * 0.028))
        x = w - tw - margin
        y = h - th - margin

        # Luminancia media de la zona donde irá el texto.
        region = im.crop((max(0, x - 6), max(0, y - 6),
                          min(w, x + tw + 6), min(h, y + th + 6))).convert("L")
        mean = ImageStat.Stat(region).mean[0]

        if mean > 145:
            fill = (17, 17, 17, round(255 * opacity))
            shadow = (255, 255, 255, 60)
        else:
            fill = (255, 255, 255, round(255 * opacity))
            shadow = (0, 0, 0, 70)

        draw = ImageDraw.Draw(layer)
        offset = max(1, font_size // 22)
        draw.text((x + offset, y + offset), text, font=font, fill=shadow)
        draw.text((x, y), text, font=font, fill=fill)

        im = Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB")
        dst.parent.mkdir(parents=True, exist_ok=True)
        im.save(dst, "JPEG", quality=quality, optimize=True, progressive=True, comment=MARKER)

    return dst.stat().st_size


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    root = Path(__file__).resolve().parent.parent
    p = argparse.ArgumentParser(description="Marca de agua para las galerías del sitio.")
    p.add_argument("--dist", default=str(root / "dist"), help="carpeta dist")
    p.add_argument("--text", default=TEXT, help="texto de la marca")
    p.add_argument("--opacity", type=float, default=0.30, help="opacidad 0-1 (0.30)")
    p.add_argument("--quality", type=int, default=85, help="calidad JPEG (85)")
    p.add_argument("--font", default=None, help="ruta a una fuente TTF/OTF")
    p.add_argument("--force", action="store_true", help="volver a marcar aunque ya lo esté")
    p.add_argument("--backup", action="store_true", help="copiar los originales antes de sobrescribir")
    p.add_argument("--backup-dir", default=None, help="carpeta de copia de seguridad")
    p.add_argument("--out-dir", default=None, help="guardar aquí en vez de sobrescribir (pruebas)")
    p.add_argument("--limit", type=int, default=0, help="procesar solo N fotos (pruebas)")
    args = p.parse_args()

    dist = Path(args.dist)
    assets = dist / "assets"
    font_path = args.font or find_font()
    if not font_path or not Path(font_path).is_file():
        sys.exit("No se encontró una fuente elegante. Usa --font ruta.ttf")

    photos = gallery_photos(dist)
    if args.limit:
        photos = photos[:args.limit]
    if not photos:
        sys.exit("No se encontraron fotos de galería en las páginas.")

    backup_dir = None
    if args.backup:
        stamp = time.strftime("%Y%m%d-%H%M%S")
        backup_dir = Path(args.backup_dir or (Path.home() / "AppData" / "Local" / "Temp"
                                              / "opencode" / f"watermark-backup-{stamp}"))
        backup_dir.mkdir(parents=True, exist_ok=True)

    before = after = 0
    done = skipped = missing_before = missing_after = 0

    for name in photos:
        for variant in variant_names(name):
            src = assets / variant
            if not src.is_file():
                print(f"  falta: {variant}")
                missing_before += 1
                continue
            before += src.stat().st_size
            if already_marked(src) and not args.force and not args.out_dir:
                after += src.stat().st_size
                skipped += 1
                continue
            if backup_dir:
                shutil.copy2(src, backup_dir / variant)
            dst = (Path(args.out_dir) / variant) if args.out_dir else src
            size = add_watermark(src, dst, font_path, args.text, args.opacity, args.quality)
            after += size
            done += 1

    print(f"\nFotos de galería (únicas): {len(photos)}")
    print(f"Archivos procesados: {done} | ya marcados: {skipped} | faltantes: {missing_before}")
    print(f"Peso antes: {before / 1048576:.1f} MB | después: {after / 1048576:.1f} MB "
          f"({(after - before) / max(1, before) * 100:+.1f} %)")
    if backup_dir:
        print(f"Copia de seguridad: {backup_dir}")
    if args.out_dir:
        print(f"Vista previa en: {args.out_dir}")


if __name__ == "__main__":
    main()
