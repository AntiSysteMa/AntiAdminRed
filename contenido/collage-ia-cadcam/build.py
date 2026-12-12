#!/usr/bin/env python3
"""Lote marcado · IA aplicada al CAD/CAM — collage para publicación de Instagram (4:5).

Regenera la pieza entera desde esta carpeta:  python3 build.py
Necesita: ImageMagick, Inkscape, librsvg, Python con Pillow y NumPy, y la skill
collage-design del repo (scripts en ../../.claude/skills/collage-design/scripts).

El porqué está en philosophy.md; aquí está el cómo. Todo lo que se ajusta está arriba.
"""
import csv, os, subprocess, sys
from pathlib import Path

HERE  = Path(__file__).resolve().parent
SKILL = HERE.parents[1] / ".claude/skills/collage-design/scripts"
sys.path.insert(0, str(SKILL))
os.chdir(HERE)
import svgkit                                   # noqa: E402
from PIL import Image, ImageFilter, ImageOps   # noqa: E402

# --- parámetros ---------------------------------------------------------------
W, H          = 2160, 2700            # 4:5, el doble de 1080×1350
NAVY          = "#041A25"             # fondo de las figuras de marca
PANEL         = "#0A2A3A"
RULE          = "#1F4257"             # retícula fina de la hoja
TITAN         = "#E6EBEE"
TITAN2        = "#B0C2CD"
TITAN3        = "#7D94A3"
GOLD          = "#D4AF37"
RED           = "#FF5A3C"             # solo para lo que falta, nunca sobre una foto

# Duotono del lote (mismo para todas las fichas) y del rodete señalado
LOT_TONE      = dict(dark=NAVY, mid="#58768A", light=TITAN)
FLAG_TONE     = dict(dark=NAVY, mid="#8C6D1E", light="#F6E7B4")
GRAIN_SEED    = 7
GRAIN_AMOUNT  = 0.05

# Retícula
COLS, ROWS    = 4, 5
MARGIN_X      = 99
GUTTER        = 22
CELL_W        = 474
CELL_H        = 402                    # mismo aspecto que los recortes (954×810)
GRID_TOP      = 330
EMPTY_CELL    = (1, 2)                 # (columna, fila) desde 0 → B3: de aquí salió la pieza

# Pieza señalada
FLAG_SRC      = "sources/damaged_compressor_impeller_nara_17445135.jpg"
FLAG_KO       = dict(bg="253,253,253", tolerance=60)   # elegidos por knockout --tolerance auto
FLAG_FRAY     = dict(seed=4, jitter=5)
FLAG_W        = 900                    # ≈1,9 celdas: la única variación de escala
FLAG_X, FLAG_Y = 1010, 1180
BALLOON       = (1118, 1232, 48)       # centro y radio del globo, sobre la pieza

# Sombras: una sola lámpara arriba a la izquierda
CELL_SHADOW   = dict(dx=4, dy=5, blur=3, alpha=0.55)
FLAG_SHADOW   = dict(dx=22, dy=30, blur=24, alpha=0.60)

TITLE         = "IA APLICADA AL CAD/CAM"
KICKER        = "HOJA DE INSPECCIÓN · LOTE DE 20 PIEZAS"
CREDIT        = "Fotografías: NASA Glenn Research Center · Archivo Nacional de EE. UU. (NARA) · Dominio público"
# ------------------------------------------------------------------------------

WORK = HERE / "work/build"; WORK.mkdir(parents=True, exist_ok=True)
CROP_W, CROP_H, FILL = 954, 810, 0.80


def run(*cmd):
    subprocess.run([str(c) for c in cmd], check=True)


def crop_cells():
    """Recorta cada rueda centrada y al mismo diámetro (crops.tsv), gris normalizado."""
    rows = [r for r in csv.reader(open("crops.tsv"), delimiter="\t") if r and not r[0].startswith("#")]
    out = []
    for cid, src, cx, cy, d in rows:
        im = Image.open("sources/" + src).convert("L"); iw, ih = im.size
        cx, cy, d = float(cx) * iw, float(cy) * ih, float(d) * iw
        h = d / FILL; w = h * CROP_W / CROP_H
        c = im.crop((int(cx - w / 2), int(cy - h / 2), int(cx + w / 2), int(cy + h / 2)))
        c = ImageOps.autocontrast(c.resize((CROP_W, CROP_H), Image.LANCZOS), cutoff=1)
        p = WORK / f"{cid}_norm.png"; c.convert("RGB").save(p)
        out.append((cid, src, p))
    return out


def tone(inp, outp, t):
    """El movimiento que reconcilia: tritono + grano con la misma semilla para todo."""
    tmp = WORK / (Path(outp).stem + "_t.png")
    run(sys.executable, "-I", SKILL / "treat.py", "--style", "tritone", "--dark", t["dark"],
        "--mid", t["mid"], "--light", t["light"], inp, tmp)
    run(sys.executable, "-I", SKILL / "treat.py", "--style", "grain", "--amount", GRAIN_AMOUNT,
        "--seed", GRAIN_SEED, tmp, outp)


def bake_shadow(inp, outp, dx, dy, blur, alpha, pad=None):
    """Sombra horneada en el raster (sin filtros SVG). Devuelve el margen añadido."""
    im = Image.open(inp).convert("RGBA")
    pad = pad or (max(abs(dx), abs(dy)) + blur * 3)
    cv = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
    a = im.split()[3].point(lambda v: int(v * alpha))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 255)); sh.putalpha(a)
    cv.alpha_composite(sh, (pad + dx, pad + dy))
    cv = cv.filter(ImageFilter.GaussianBlur(blur)) if blur else cv
    cv.alpha_composite(im, (pad, pad))
    cv.save(outp)
    return pad


def cell_xy(col, row):
    return MARGIN_X + col * (CELL_W + GUTTER), GRID_TOP + row * (CELL_H + GUTTER)


def hatch(x, y, w, h, step=22, color=RED, width=4.5):
    """Rayado de corte a 45°, recortado a la celda."""
    cid = f"hc{int(x)}{int(y)}"
    lines = []
    for k in range(-int(h), int(w) + int(h), step):
        lines.append(f'<line x1="{x + k}" y1="{y + h}" x2="{x + k + h}" y2="{y}" />')
    return (f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}"/></clipPath>'
            f'<g clip-path="url(#{cid})" stroke="{color}" stroke-width="{width}">{"".join(lines)}</g>')


def main():
    # --- Stage A: fichas del lote ---------------------------------------------
    cells = crop_cells()
    lot = []
    for cid, src, norm in cells:
        toned = WORK / f"{cid}_tone.png"; tone(norm, toned, LOT_TONE)
        fin = WORK / f"{cid}_final.png"
        im = Image.open(toned).resize((CELL_W * 2, CELL_H * 2), Image.LANCZOS); im.save(toned)
        pad = bake_shadow(toned, fin, **{k: v * 2 if k != "alpha" else v for k, v in CELL_SHADOW.items()})
        nara = src.rsplit("_nara_", 1)[1].split(".")[0]
        lot.append((fin, pad // 2, nara))

    # --- Stage A: pieza señalada ----------------------------------------------
    ko = WORK / "flag_ko.png"
    run(sys.executable, "-I", SKILL / "knockout.py", "--bg", FLAG_KO["bg"], "--tolerance",
        FLAG_KO["tolerance"], "--keep-largest", "--erode", 3, "--feather", 0.5, FLAG_SRC, ko)
    Image.open(ko).crop(Image.open(ko).getbbox()).save(ko)
    frayed = WORK / "flag_fray.png"
    run(sys.executable, "-I", SKILL / "cut.py", "--style", "rough", "--from-alpha", "--seed",
        FLAG_FRAY["seed"], "--jitter", FLAG_FRAY["jitter"], ko, frayed)
    rgb = WORK / "flag_rgb.png"; alpha = Image.open(frayed).split()[3]
    Image.open(frayed).convert("RGB").save(rgb)
    toned = WORK / "flag_tone.png"; tone(rgb, toned, FLAG_TONE)
    t = Image.open(toned).convert("RGBA"); t.putalpha(alpha); t.save(toned)
    flag = WORK / "flag_final.png"
    fpad = bake_shadow(toned, flag, **FLAG_SHADOW)

    # --- Stage B: la hoja -----------------------------------------------------
    c = svgkit.Canvas(W, H, bg=NAVY)
    # retícula fina de la hoja técnica, bajo todo
    grid = [f'<line x1="{x}" y1="0" x2="{x}" y2="{H}"/>' for x in range(0, W, 54)]
    grid += [f'<line x1="0" y1="{y}" x2="{W}" y2="{y}"/>' for y in range(0, H, 54)]
    c.raw(f'<g stroke="{RULE}" stroke-width="1" opacity="0.55">{"".join(grid)}</g>')

    # cabecera
    c.text(KICKER, MARGIN_X, 128, size=30, font="Barlow", weight=600, fill=TITAN3, spacing=6)
    c.text("HOJA 1 / 1", W - MARGIN_X, 128, size=30, font="Barlow", weight=600, fill=TITAN3,
           spacing=6, anchor="end")
    c.text(TITLE, MARGIN_X - 4, 262, size=128, font="Saira Stencil One", fill=TITAN)
    c.raw(f'<rect x="{MARGIN_X}" y="296" width="{W - 2 * MARGIN_X}" height="3" fill="{TITAN2}"/>')

    # fichas del lote, fila a fila; la celda vacía lleva el rayado rojo
    refs = iter(lot)
    for row in range(ROWS):
        for col in range(COLS):
            x, y = cell_xy(col, row)
            ref = f"{'ABCD'[col]}{row + 1}"
            if (col, row) == EMPTY_CELL:
                c.raw(f'<rect x="{x}" y="{y}" width="{CELL_W}" height="{CELL_H}" fill="{PANEL}"/>')
                c.raw(hatch(x + 10, y + 10, CELL_W - 20, CELL_H - 20))
                c.raw(f'<rect x="{x + 1}" y="{y + 1}" width="{CELL_W - 2}" height="{CELL_H - 2}" '
                      f'fill="none" stroke="{TITAN2}" stroke-width="2" stroke-dasharray="14 10"/>')
                tag_fill, nara = PANEL, None
            else:
                fin, pad, nara = next(refs)
                e = c.embed(str(fin), max_width=CELL_W + 2 * pad, colors=96)
                c.place(e, x - pad, y - pad, w=CELL_W + 2 * pad)
                tag_fill = NAVY
            c.raw(f'<rect x="{x}" y="{y}" width="58" height="36" fill="{tag_fill}"/>')
            c.text(ref, x + 29, y + 27, size=24, font="Barlow", weight=600, fill=TITAN, anchor="middle")
            if nara:
                c.raw(f'<rect x="{x}" y="{y + CELL_H - 30}" width="170" height="30" fill="{NAVY}" opacity="0.85"/>')
                c.text(f"NARA {nara}", x + 10, y + CELL_H - 8, size=19, font="Barlow", weight=500,
                       fill=TITAN2, spacing=1.5)

    # leyenda y créditos
    ly = GRID_TOP + ROWS * (CELL_H + GUTTER) + 60
    items = [(TITAN, "LOTE DE REFERENCIA"), (GOLD, "PIEZA SEÑALADA"), (None, "LO QUE FALTA")]
    lx = MARGIN_X
    for color, label in items:
        if color:
            c.raw(f'<rect x="{lx}" y="{ly - 26}" width="34" height="34" fill="{color}"/>')
        else:
            c.raw(f'<rect x="{lx}" y="{ly - 26}" width="34" height="34" fill="{PANEL}"/>')
            c.raw(hatch(lx, ly - 26, 34, 34, step=9, width=2))
        c.text(label, lx + 50, ly, size=27, font="Barlow", weight=600, fill=TITAN2, spacing=3)
        lx += 50 + len(label) * 19 + 70
    c.text(CREDIT, MARGIN_X, ly + 78, size=22, font="Barlow", weight=500, fill=TITAN3, spacing=1)
    c.text("MAG INDUSTRIES", W - MARGIN_X, ly + 78, size=22, font="Barlow", weight=600, fill=TITAN3,
           spacing=5, anchor="end")

    # la pieza señalada sale de B3, sube de plano y tapa a sus vecinas
    ex, ey = cell_xy(*EMPTY_CELL)
    bx, by, br = BALLOON
    fe = c.embed(str(flag), max_width=FLAG_W + 2 * fpad, colors=128)
    fw, fh = Image.open(flag).size
    scale = (FLAG_W + 2 * fpad) / fw
    c.place(fe, FLAG_X - fpad * scale, FLAG_Y - fpad * scale, w=FLAG_W + 2 * fpad * scale)
    c.raw(f'<line x1="{ex + CELL_W / 2}" y1="{ey + CELL_H / 2}" x2="{bx - br * 0.7}" y2="{by + br * 0.7}" '
          f'stroke="{GOLD}" stroke-width="3"/>')
    c.raw(f'<circle cx="{ex + CELL_W / 2}" cy="{ey + CELL_H / 2}" r="7" fill="{GOLD}"/>')
    c.raw(f'<circle cx="{bx}" cy="{by}" r="{br}" fill="{NAVY}" stroke="{GOLD}" stroke-width="4"/>')
    c.text("B3", bx, by + 13, size=36, font="Barlow", weight=700, fill=GOLD, anchor="middle")

    c.save("work/collage_live.svg")
    run("bash", SKILL / "vectorize_text.sh", c.fontconfig, "work/collage_live.svg", "collage.svg")
    svgkit.render("collage.svg", "collage.png", W, fontconfig=c.fontconfig)
    Image.open("collage.png").convert("RGB").resize((1080, 1350), Image.LANCZOS).save(
        "collage-1080x1350.jpg", quality=92)
    print("ok → collage.svg, collage.png, collage-1080x1350.jpg")


if __name__ == "__main__":
    main()
