import json, os, shutil, sys
from PIL import Image
B = "/tmp/claude-0/s/038135365231/scratchpad/anim"
GOLD = "rgba(255,214,120,1)"
def tw(pts, s=1.6, n=1):
    return [{"t": "twinkle", "x": x, "y": y, "s": s, "n": n, "ph": (i * 0.37) % 1} for i, (x, y) in enumerate(pts)]

ORBS = [(47, 88.5), (72, 77.5), (53.5, 67.5), (77, 59), (65, 44), (79, 32), (77, 16)]
CFG = {
 "mag": [
  {"t": "spin", "x": 62.5, "y": 32.3, "rx": 12.6, "ry": 11.0, "hole": 0.42, "n": 3, "w": 0.05, "turns": 3, "a": 0.55, "c": "rgba(190,215,255,0.9)"},
  {"t": "glow", "x": 22, "y": 38, "r": 26, "c": "rgba(70,140,220,1)", "mode": "multiply", "amp": 0.14, "base": 0},
  {"t": "parts", "box": [4, 14, 58, 62], "dir": "left", "k": 1, "count": 26, "size": [0.25, 0.6], "c": "rgba(40,110,200,1)", "a": 0.55, "sway": 0.8, "seed": 11},
  {"t": "parts", "box": [20, 68, 70, 85], "dir": "left", "k": 1, "count": 14, "size": [0.2, 0.45], "c": "rgba(40,110,200,1)", "a": 0.5, "sway": 0.5, "seed": 12},
  {"t": "sweep", "a": 0.14},
 ],
 "tiempo": [
  {"t": "glow", "x": 10, "y": 57, "r": 20, "c": "rgba(255,210,100,1)", "base": 0.2, "amp": 0.45, "n": 2},
  {"t": "glow", "x": 72, "y": 82.5, "r": 7, "c": "rgba(255,225,140,1)", "base": 0.05, "amp": 0.45, "n": 2, "ph": 0.25},
  {"t": "glow", "x": 62, "y": 50, "r": 9, "c": "rgba(255,250,220,1)", "amp": 0.3, "n": 2},
  {"t": "glow", "x": 67, "y": 49.5, "r": 2.6, "c": "rgba(110,230,120,1)", "amp": 0.8, "n": 1, "sharp": 3, "ph": 0.6},
  {"t": "parts", "box": [55, 33, 72, 60], "dir": "down", "k": 1, "count": 40, "size": [0.15, 0.4], "c": GOLD, "a": 0.9, "sway": 0.8, "tw": 1, "mode": "screen", "seed": 21},
  {"t": "parts", "box": [0, 40, 30, 76], "dir": "up", "k": 1, "count": 22, "size": [0.2, 0.6], "c": GOLD, "a": 0.85, "tw": 1, "mode": "screen", "sway": 1, "seed": 22},
  {"t": "parts", "box": [0, 86, 100, 101], "dir": "right", "k": 1, "count": 10, "kind": "puff", "size": [4, 8], "c": "rgba(245,230,205,1)", "a": 0.3, "seed": 23},
 ] + tw([(88, 4), (93, 11), (81, 8), (96, 3), (90, 16)], 1.3, 2),
 "leadec": [
  {"t": "rot", "x": 50.0, "y": 34.0, "rx": 11.87, "ry": 4.23, "clip": 1.04, "deg": 17.142857, "fade": 0.25},
  {"t": "glow", "x": 45, "y": 82, "r": 32, "sy": 0.5, "c": "rgba(170,110,50,1)", "mode": "multiply", "amp": 0.13},
  {"t": "glow", "x": 67, "y": 44, "r": 2.4, "c": "rgba(255,170,60,1)", "amp": 0.9, "n": 5, "sharp": 5},
  {"t": "glow", "x": 33, "y": 43, "r": 2.2, "c": "rgba(255,170,60,1)", "amp": 0.9, "n": 4, "sharp": 5, "ph": 0.5},
  {"t": "parts", "box": [8, 15, 92, 62], "dir": "up", "k": 1, "count": 30, "size": [0.15, 0.35], "c": "rgba(255,240,205,1)", "a": 0.5, "tw": 1, "mode": "screen", "seed": 31},
  {"t": "sweep", "a": 0.1},
 ],
 "lovemoon": [
  {"t": "glow", "x": 30, "y": 50, "r": 26, "c": "rgba(190,60,140,1)", "mode": "multiply", "amp": 0.14},
  {"t": "glow", "x": 55, "y": 72, "r": 20, "c": "rgba(120,80,190,1)", "mode": "multiply", "amp": 0.12, "ph": 0.5},
  {"t": "parts", "box": [12, 18, 88, 88], "dir": "up", "k": 0, "count": 26, "size": [0.15, 0.35], "c": "rgba(190,90,170,1)", "a": 0.6, "tw": 1, "seed": 41},
 ] + tw([(62.5, 20), (66.5, 39), (32.5, 77.5)], 2.6) + tw([(72, 25.5), (43, 44), (71, 47), (23, 73), (37.5, 82.5), (73, 73)], 1.5, 2),
 "musica": [
  {"t": "rot", "x": 36.1, "y": 82.1, "rx": 11.86, "ry": 4.94, "clip": 0.92, "deg": 360, "fade": 0.001},
  {"t": "glow", "x": 45, "y": 45, "r": 28, "c": "rgba(240,140,40,1)", "mode": "multiply", "amp": 0.12},
  {"t": "glow", "x": 31, "y": 33, "r": 6, "c": "rgba(255,225,90,1)", "amp": 0.9, "n": 3, "sharp": 6},
  {"t": "glow", "x": 69, "y": 57, "r": 6, "c": "rgba(255,225,90,1)", "amp": 0.9, "n": 3, "sharp": 6, "ph": 0.33},
  {"t": "glow", "x": 36, "y": 62, "r": 5, "c": "rgba(255,225,90,1)", "amp": 0.9, "n": 3, "sharp": 6, "ph": 0.66},
  {"t": "parts", "box": [38, 52, 62, 76], "dir": "up", "k": 1, "count": 10, "size": [0.3, 0.7], "c": "rgba(240,140,40,1)", "a": 0.55, "sway": 1, "seed": 51},
 ],
 "pareja": [
  {"t": "glow", "x": 50, "y": 20.5, "r": 9, "c": "rgba(255,220,150,1)", "base": 0.1, "amp": 0.35},
  {"t": "parts", "box": [44, 72, 58, 93], "dir": "up", "k": 1, "count": 10, "kind": "puff", "size": [2, 4], "c": "rgba(255,255,255,0.9)", "a": 0.4, "sway": 1, "seed": 61},
  {"t": "parts", "box": [0.5, 4, 7, 96], "dir": "down", "k": 1, "count": 5, "kind": "petal", "size": [0.9, 1.4], "cols": ["rgba(196,58,48,0.85)", "rgba(232,150,130,0.85)"], "a": 0.9, "sway": 1.5, "seed": 62},
  {"t": "parts", "box": [93, 4, 99.5, 96], "dir": "down", "k": 1, "count": 5, "kind": "petal", "size": [0.9, 1.4], "cols": ["rgba(232,150,130,0.85)", "rgba(196,58,48,0.85)"], "a": 0.9, "sway": 1.5, "seed": 63},
 ],
 "metas": [
  {"t": "glow", "x": x, "y": y, "r": 8, "c": "rgba(255,190,60,1)", "amp": 0.75, "n": 1, "sharp": 4, "ph": 0.25 - i / 7.0} for i, (x, y) in enumerate(ORBS)
 ] + [
  {"t": "path", "pts": [list(p) for p in ORBS], "r": 2.6, "c": "rgba(255,240,180,1)", "run": 0.85},
  {"t": "parts", "box": [0, 25, 45, 80], "dir": "right", "k": 1, "count": 6, "kind": "puff", "size": [5, 8], "c": "rgba(255,255,255,1)", "a": 0.28, "seed": 71},
  {"t": "parts", "box": [40, 10, 90, 95], "dir": "up", "k": 1, "count": 18, "size": [0.15, 0.35], "c": GOLD, "a": 0.7, "tw": 1, "mode": "screen", "seed": 72},
 ],
 "deporte": [
  {"t": "glow", "x": 49, "y": 33, "r": 17, "sy": 1.6, "c": "rgba(190,120,255,1)", "base": 0.15, "amp": 0.35, "n": 4, "sharp": 2},
  {"t": "parts", "box": [36, 10, 62, 58], "dir": "up", "k": 2, "count": 30, "size": [0.2, 0.5], "c": "rgba(225,175,255,1)", "a": 0.85, "tw": 1, "mode": "screen", "sway": 1, "seed": 81},
  {"t": "parts", "box": [13, 27, 22, 48], "dir": "down", "k": 3, "count": 16, "kind": "streak", "size": [0.4, 0.8], "c": "rgba(255,255,255,0.9)", "a": 0.45, "mode": "screen", "seed": 82},
  {"t": "parts", "box": [78, 33, 86, 46], "dir": "down", "k": 3, "count": 12, "kind": "streak", "size": [0.4, 0.8], "c": "rgba(255,255,255,0.9)", "a": 0.45, "mode": "screen", "seed": 83},
  {"t": "parts", "box": [4, 63, 16, 77], "dir": "down", "k": 3, "count": 10, "kind": "streak", "size": [0.4, 0.7], "c": "rgba(255,255,255,0.9)", "a": 0.45, "mode": "screen", "seed": 84},
  {"t": "parts", "box": [2, 42, 30, 52], "dir": "right", "k": 1, "count": 6, "kind": "puff", "size": [3, 6], "c": "rgba(255,255,255,1)", "a": 0.3, "seed": 85},
  {"t": "speed", "x": 62, "y": 92, "a0": 185, "a1": 300, "count": 40, "r0": 16, "len": 9, "c": "rgba(255,255,255,1)", "seed": 86},
  {"t": "parts", "dir": "out", "cx": 70, "cy": 72, "box": [0, 0, 40, 30], "k": 2, "count": 16, "size": [0.25, 0.5], "c": "rgba(220,240,255,1)", "a": 0.8, "mode": "screen", "seed": 87},
  {"t": "parts", "box": [0, 0, 100, 12], "dir": "right", "k": 1, "count": 6, "kind": "puff", "size": [5, 8], "c": "rgba(255,230,240,1)", "a": 0.18, "seed": 88},
 ],
 "contenido": [
  {"t": "blink", "x": 76, "y": 68.6, "r": 1.6, "c": "rgba(255,50,40,1)", "n": 5, "mode": "screen"},
  {"t": "glow", "x": 84.5, "y": 72, "r": 10, "c": "rgba(255,250,225,1)", "base": 0.2, "amp": 0.25},
  {"t": "glow", "x": 84, "y": 57.5, "r": 8, "c": "rgba(255,250,225,1)", "base": 0.15, "amp": 0.2, "ph": 0.3},
  {"t": "glow", "x": 17, "y": 26.5, "r": 7, "c": "rgba(255,200,110,1)", "base": 0.05, "amp": 0.35},
  {"t": "parts", "box": [9, 66, 21, 77], "dir": "up", "k": 1, "count": 8, "kind": "puff", "size": [1.5, 3], "c": "rgba(255,255,255,0.9)", "a": 0.35, "sway": 0.8, "seed": 91},
  {"t": "parts", "box": [20, 30, 80, 62], "dir": "up", "k": 1, "count": 22, "size": [0.15, 0.35], "c": "rgba(255,240,205,1)", "a": 0.5, "tw": 1, "mode": "screen", "seed": 92},
  {"t": "sweep", "a": 0.12},
 ],
}

HTML = """<!doctype html>
<html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#F6EBDD}}#root{{position:relative;width:{w}px;height:{h}px;overflow:hidden}}#cv{{position:absolute;inset:0;width:100%;height:100%}}</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="5" data-fps="30" data-width="{w}" data-height="{h}">
<canvas id="cv"></canvas>
</div>
<script>window.ANIM={cfg};</script>
<script src="gsap.min.js"></script>
<script src="engine.js"></script>
<script>const tl=gsap.timeline({{paused:true}});tl.to("#cv",{{opacity:1,duration:5}},0);window.__timelines=window.__timelines||{{}};window.__timelines["main"]=tl;</script>
</body></html>
"""
for k in (sys.argv[1:] or CFG):
    d = f"{B}/proj/{k}"; os.makedirs(d + "/assets", exist_ok=True)
    w, h = Image.open(f"{B}/src/{k}.jpg").size
    w -= w % 2; h -= h % 2
    shutil.copy(f"{B}/src/{k}.jpg", d + "/assets/img.jpg"); shutil.copy(f"{B}/engine.js", d + "/engine.js"); shutil.copy(f"{B}/node_modules/gsap/dist/gsap.min.js", d + "/gsap.min.js")
    cfg = {"src": "assets/img.jpg", "w": w, "h": h, "loop": 5, "fx": CFG[k]}
    open(d + "/index.html", "w").write(HTML.format(w=w, h=h, cfg=json.dumps(cfg)))
    print(k, w, h)
