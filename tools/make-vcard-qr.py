#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera el código QR de la vCard de Viviana Sosa Jaén.

- Contenido: vCard 3.0 con nombre, teléfono, organización, dirección, geo y horario.
- Corrección de errores: M (15 %).
- Módulos #0A0A0A sobre fondo blanco #FFFFFF.
- Zona de silencio de 4 módulos (blanca).
- Logo dorado del estudio al centro, sobre recuadro blanco.
- Salida SVG vectorial (sin metadatos C2PA).

Uso:
    python tools/make-vcard-qr.py
    python tools/make-vcard-qr.py --out dist/assets/qr-vcard.svg --size 512
"""

import argparse
import re
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_M

NAME = "Viviana Sosa Jaén"
PHONE = "+5352727450"
WEB = "https://vivianasosajaen.pages.dev"

DARK = "#0A0A0A"
LIGHT = "#FFFFFF"
BORDER = 4  # zona de silencio recomendada por el estándar QR
LOGO_RATIO = 0.20  # lado del logo respecto al QR (sin contar la zona de silencio)

VCARD = "\r\n".join([
    "BEGIN:VCARD",
    "VERSION:3.0",
    f"FN:{NAME}",
    "N:Sosa Jaén;Viviana;;;",
    "ORG:Estudio Áurea",
    f"TEL;TYPE=CELL:{PHONE}",
    "ADR;TYPE=WORK:;;Calle 161 entre 176 y 180\\, Reparto Iglesias;Matanzas;Matanzas;41100;Cuba",
    "GEO:23.031004;-81.531497",
    "NOTE:Horario de atención: lunes a viernes\\, 8:00 AM - 5:00 PM",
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


def load_logo() -> str:
    """Extrae el SVG del logotipo (defs + paths) sin metadatos."""
    root = Path(__file__).resolve().parent.parent
    svg = (root / "dist" / "assets" / "Logo.svg").read_text(encoding="utf-8")
    svg = re.sub(r"<metadata>.*?</metadata>", "", svg, flags=re.S)
    body = svg[svg.find("<defs>"):svg.rfind("</svg>")]
    return body.strip()


def build_svg(matrix: list[list[bool]], size: int, logo: str, logo_ratio: float) -> str:
    modules = len(matrix)
    quiet = BORDER
    core = modules - quiet * 2
    side = max(5, int(round(core * logo_ratio)))
    if side % 2 == 0:
        side += 1
    cx = cy = modules / 2
    x0 = int(round(cx - side / 2))
    y0 = int(round(cy - side / 2))

    # Borra los módulos bajo el logo para dejar un recuadro blanco limpio.
    for y in range(y0, y0 + side):
        for x in range(x0, x0 + side):
            matrix[y][x] = False

    pad = side * 0.12
    lw = side - pad * 2
    lh = lw * 968 / 1024
    lx = x0 + (side - lw) / 2
    ly = y0 + (side - lh) / 2

    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" '
        f'viewBox="0 0 {modules} {modules}" shape-rendering="crispEdges">\n'
        f"  <title>Código QR para guardar el contacto de {NAME}</title>\n"
        f"  <desc>vCard con nombre, teléfono, organización, dirección y sitio web. Zona de silencio de {BORDER} módulos.</desc>\n"
        f'  <rect width="{modules}" height="{modules}" fill="{LIGHT}"/>\n'
        f'  <path d="{path_data(matrix)}" fill="{DARK}"/>\n'
        f'  <rect x="{x0}" y="{y0}" width="{side}" height="{side}" rx="{side * 0.12:.2f}" fill="{LIGHT}"/>\n'
        f'  <svg x="{lx:.2f}" y="{ly:.2f}" width="{lw:.2f}" height="{lh:.2f}" '
        f'viewBox="0 0 1024 968" preserveAspectRatio="xMidYMid meet">\n'
        f"{logo}\n"
        f"  </svg>\n"
        "</svg>\n"
    )


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Genera el QR de la vCard de Viviana.")
    parser.add_argument("--out", default=str(root / "dist" / "assets" / "qr-vcard.svg"))
    parser.add_argument("--size", type=int, default=512, help="tamaño intrínseco en píxeles")
    parser.add_argument("--logo-ratio", type=float, default=LOGO_RATIO,
                        help="lado del logo respecto al QR (sin zona de silencio)")
    args = parser.parse_args()

    logo = load_logo()
    matrix = build_matrix(VCARD)
    svg = build_svg(matrix, args.size, logo, args.logo_ratio)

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
