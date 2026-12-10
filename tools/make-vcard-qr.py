#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera el código QR de la vCard de Viviana Sosa Jaén.

- Contenido: vCard 3.0 con nombre, teléfono y web.
- Corrección de errores: M (15 %).
- Módulos #0A0A0A sobre fondo #FAFAF8.
- Salida SVG vectorial con zona de silencio de 4 módulos.

Uso:
    python tools/make-vcard-qr.py
    python tools/make-vcard-qr.py --out dist/assets/qr-viviana.svg --size 512
"""

import argparse
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_M

NAME = "Viviana Sosa Jaén"
PHONE = "+5352433818"
WEB = "https://vivianasosajaen.pages.dev"

DARK = "#0A0A0A"
LIGHT = "#FAFAF8"
BORDER = 4  # zona de silencio recomendada por el estándar QR

VCARD = "\r\n".join([
    "BEGIN:VCARD",
    "VERSION:3.0",
    f"FN:{NAME}",
    "N:Sosa Jaén;Viviana;;;",
    f"TEL;TYPE=CELL:{PHONE}",
    f"URL:{WEB}",
    "END:VCARD",
    "",
])


def build_matrix(data: str) -> list[list[bool]]:
    qr = qrcode.QRCode(
        version=None,
        error_correction=ERROR_CORRECT_M,
        box_size=10,
        border=BORDER,
    )
    qr.add_data(data)
    qr.make(fit=True)
    return qr.get_matrix()


def path_data(matrix: list[list[bool]]) -> str:
    """Une módulos oscuros consecutivos de cada fila en un único path."""
    parts = []
    width = len(matrix)
    for y, row in enumerate(matrix):
        x = 0
        while x < width:
            if not row[x]:
                x += 1
                continue
            start = x
            while x < width and row[x]:
                x += 1
            run = x - start
            parts.append(f"M{start} {y}h{run}v1h-{run}z")
    return "".join(parts)


def build_svg(matrix: list[list[bool]], size: int) -> str:
    modules = len(matrix)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
        f'viewBox="0 0 {modules} {modules}" shape-rendering="crispEdges">\n'
        f"  <title>Código QR para guardar el contacto de {NAME}</title>\n"
        f'  <rect width="{modules}" height="{modules}" fill="{LIGHT}"/>\n'
        f'  <path d="{path_data(matrix)}" fill="{DARK}"/>\n'
        "</svg>\n"
    )


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Genera el QR de la vCard de Viviana.")
    parser.add_argument("--out", default=str(root / "dist" / "assets" / "qr-viviana.svg"))
    parser.add_argument("--size", type=int, default=512, help="tamaño intrínseco en píxeles")
    args = parser.parse_args()

    matrix = build_matrix(VCARD)
    svg = build_svg(matrix, args.size)

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(svg, encoding="utf-8", newline="\n")

    dark = sum(sum(row) for row in matrix)
    print(f"vCard: {NAME} | {PHONE} | {WEB}")
    print(f"Matriz: {len(matrix)}×{len(matrix)} módulos | corrección M (15 %)")
    print(f"Módulos oscuros: {dark} | zona de silencio: {BORDER} módulos")
    print(f"Colores: módulos {DARK} | fondo {LIGHT}")
    print(f"SVG: {out} ({out.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
