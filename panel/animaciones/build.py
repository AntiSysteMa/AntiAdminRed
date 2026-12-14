"""Builds one HyperFrames project per panel section: the picture (inlined, so the canvas stays readable),
the loop engine and the effect list. Positions are % of the picture; mask sizes and amplitudes are pixels.
Run: python3 build.py [keys]  ->  proj/<key>/index.html
Needs src/<key>.jpg (the panel picture, not in git) and node_modules/gsap (npm install).
Folder: this script's own, or ANIM_DIR if set. See LEEME.md."""
import base64, json, os, shutil, sys
from PIL import Image
B = os.environ.get("ANIM_DIR") or os.path.dirname(os.path.abspath(__file__))
GOLD = "rgba(255,214,120,1)"



def tw(pts, s=1.6, n=1, **kw):
    return [{"t": "twinkle", "x": x, "y": y, "s": s, "n": n, "ph": (i * 0.37) % 1, **kw} for i, (x, y) in enumerate(pts)]


def m(cx, cy, a, b, rot=0, inner=0.5):
    """soft ellipse mask: centre in %, semi-axes in px"""
    return [cx, cy, a, b, rot, inner]


ORBS = [(47, 88.5), (72, 77.5), (53.5, 67.5), (77, 59), (65, 44), (79, 32), (76.3, 15.8)]
ORB_R = [55, 42, 40, 40, 38, 38, 38]

CFG = {
 # Jet engine plate: blades catch moving light, the exhaust shimmers with heat, blue ink drifts back,
 # a glint runs along the cowl, the wing-tip lights blink, the lower ink splash breathes.
 "mag": [
  {"t": "haze", "m": m(11, 37, 70, 130, 0, 0.35), "A": 1.5, "lam": 28, "n": 3},
  {"t": "breathe", "m": m(45, 80, 110, 95, 0, 0.3), "A": 0.014, "n": 1},
  {"t": "spin", "x": 62.5, "y": 32.3, "rx": 12.6, "ry": 11.0, "hole": 0.42, "n": 4, "w": 0.045, "turns": 3, "a": 0.5, "c": "rgba(190,215,255,0.9)"},
  {"t": "glint", "m": m(47, 33, 250, 130, -8), "u0": 0.18, "u1": 0.6, "a": 0.38, "bw": 55},
  {"t": "parts", "box": [4, 14, 58, 62], "dir": "left", "k": 1, "count": 26, "size": [0.25, 0.6], "c": "rgba(40,110,200,1)", "a": 0.55, "sway": 0.8, "seed": 11},
  {"t": "parts", "box": [20, 68, 70, 85], "dir": "left", "k": 1, "count": 14, "size": [0.2, 0.45], "c": "rgba(40,110,200,1)", "a": 0.5, "sway": 0.5, "seed": 12},
  {"t": "blink", "x": 3.6, "y": 63.8, "r": 1.3, "c": "rgba(230,40,40,1)", "n": 2, "duty": 0.5, "low": 0.25, "mode": "multiply"},
  {"t": "blink", "x": 95.6, "y": 63.8, "r": 1.3, "c": "rgba(40,180,80,1)", "n": 2, "duty": 0.5, "low": 0.25, "mode": "multiply"},
 ],
 # Automotive plant plate: the gear turns, light runs round the flange and down the shaft, the robot
 # welds in bursts, dust rises, the brown wash deepens and relaxes.
 "leadec": [
  {"t": "pop", "m": m(45, 84, 300, 110, 0, 0.3), "sat": 0.35, "gain": -0.04, "base": 0, "amp": 1, "n": 1},
  {"t": "rot", "x": 50.0, "y": 34.0, "rx": 11.87, "ry": 4.23, "clip": 1.04, "deg": 17.142857, "fade": 0.25},
  {"t": "spin", "x": 50, "y": 18.5, "rx": 20.5, "ry": 5.2, "hole": 0.45, "n": 2, "w": 0.05, "turns": 1, "a": 0.3, "c": "rgba(255,246,225,1)"},
  {"t": "glint", "m": m(50, 52, 140, 40, 90), "u0": 0.35, "u1": 0.75, "a": 0.45, "bw": 40},
  {"t": "sparks", "x": 70.8, "y": 38.9, "a0": 15, "a1": 165, "v": 175, "g": 560, "life": 0.6, "n": 4, "count": 18, "c": "rgba(235,120,30,1)", "w": 2.2, "mode": "source-over", "flash": 13, "fc": "rgba(255,190,90,0.9)", "seed": 33},
  {"t": "parts", "box": [8, 15, 92, 62], "dir": "up", "k": 1, "count": 30, "size": [0.15, 0.35], "c": "rgba(255,240,205,1)", "a": 0.5, "tw": 1, "mode": "screen", "seed": 31},
  {"t": "sweep", "a": 0.09, "ang": 24, "u0": 0.05, "u1": 0.6},
 ],
 # Training saga: the waterfalls flow, the islands float, the aura crackles and shimmers,
 # sweat flies, speed lines burst from the fist, clouds drift.
 "deporte": [
  {"t": "flow", "m": m(13.2, 37.5, 44, 125, 0, 0.55), "ang": 90, "len": 26, "n": 5},
  {"t": "flow", "m": m(82, 39.5, 34, 75, 0, 0.55), "ang": 90, "len": 22, "n": 5},
  {"t": "flow", "m": m(10, 70, 52, 82, 0, 0.55), "ang": 90, "len": 26, "n": 5},
  {"t": "bob", "m": m(25.3, 17, 80, 70, 0, 0.62), "dy": 3.5, "n": 1},
  {"t": "bob", "m": m(19.7, 20.8, 18, 18, 0, 0.6), "dy": 2.5, "n": 1, "ph": 0.3},
  {"t": "bob", "m": m(33.7, 20.6, 18, 18, 0, 0.6), "dy": 2.5, "n": 1, "ph": 0.6},
  {"t": "bob", "m": m(82, 25.8, 32, 26, 0, 0.6), "dy": 3, "n": 1, "ph": 0.45},
  {"t": "haze", "m": m(40.5, 30, 34, 300, 0, 0.4), "A": 1.6, "lam": 24, "n": 4},
  {"t": "haze", "m": m(58, 30, 34, 300, 0, 0.4), "A": 1.6, "lam": 24, "n": 4},
  {"t": "pop", "m": m(40.5, 30, 40, 300, 0, 0.4), "gain": 0.28, "sat": 0.3, "base": 0, "amp": 1, "n": 6, "sharp": 6},
  {"t": "pop", "m": m(58, 30, 40, 300, 0, 0.4), "gain": 0.28, "sat": 0.3, "base": 0, "amp": 1, "n": 5, "sharp": 6, "ph": 0.4},
  {"t": "glow", "x": 49, "y": 33, "r": 17, "sy": 1.6, "c": "rgba(190,120,255,1)", "base": 0.1, "amp": 0.28, "n": 4, "sharp": 2},
  {"t": "parts", "box": [36, 10, 62, 58], "dir": "up", "k": 2, "count": 30, "size": [0.2, 0.5], "c": "rgba(225,175,255,1)", "a": 0.85, "tw": 1, "mode": "screen", "sway": 1, "seed": 81},
  {"t": "parts", "box": [7, 44, 20, 50], "dir": "up", "k": 1, "count": 6, "kind": "puff", "size": [2, 4], "c": "rgba(255,255,255,1)", "a": 0.28, "seed": 82},
  {"t": "parts", "box": [77, 43, 87, 48], "dir": "up", "k": 1, "count": 4, "kind": "puff", "size": [1.5, 3], "c": "rgba(255,255,255,1)", "a": 0.25, "seed": 83},
  {"t": "parts", "box": [3, 74, 17, 80], "dir": "up", "k": 1, "count": 5, "kind": "puff", "size": [2, 3.5], "c": "rgba(255,255,255,1)", "a": 0.28, "seed": 84},
  {"t": "parts", "box": [2, 42, 30, 52], "dir": "right", "k": 1, "count": 6, "kind": "puff", "size": [3, 6], "c": "rgba(255,255,255,1)", "a": 0.25, "seed": 85},
  {"t": "speed", "x": 62, "y": 92, "a0": 185, "a1": 300, "count": 40, "r0": 16, "len": 9, "k": 2, "dist": 5, "a": 0.6, "c": "rgba(255,255,255,1)", "seed": 86},
  {"t": "parts", "dir": "out", "cx": 70, "cy": 72, "box": [0, 0, 40, 30], "k": 2, "count": 16, "size": [0.25, 0.5], "c": "rgba(220,240,255,1)", "a": 0.8, "mode": "screen", "seed": 87},
  {"t": "parts", "box": [0, 0, 100, 12], "dir": "right", "k": 1, "count": 6, "kind": "puff", "size": [5, 8], "c": "rgba(255,230,240,1)", "a": 0.18, "seed": 88},
 ],
 # Rock plate: the strings are plucked twice and ring out, the reel turns, both bolts flash in
 # their own yellow, the orange wash breathes, notes rise from the guitar.
 "musica": [
  {"t": "pop", "m": m(47, 50, 330, 420, 0, 0.35), "sat": 0.16, "base": 0, "amp": 1, "n": 1},
  {"t": "string", "m": m(47.6, 43.25, 354, 22, 88.06, 0.6), "A": 2.4, "n": 16, "pl": 2, "decay": 2.6, "pol": -2},
  {"t": "pop", "m": m(28, 31.7, 48, 52, 0, 0.45), "gain": 0.22, "sat": 0.7, "base": 0, "amp": 1, "n": 3, "sharp": 6},
  {"t": "pop", "m": m(72, 57, 58, 80, 0, 0.45), "gain": 0.22, "sat": 0.7, "base": 0, "amp": 1, "n": 3, "sharp": 6, "ph": 0.5},
  {"t": "rot", "x": 36.1, "y": 82.1, "rx": 11.86, "ry": 4.94, "clip": 0.92, "deg": 360, "fade": 0.001},
  {"t": "bloom", "m": m(28, 31.7, 50, 55, 0, 0.35), "blur": 9, "boost": 1.8, "mode": "screen", "base": 0, "amp": 0.75, "n": 3, "sharp": 6},
  {"t": "bloom", "m": m(72, 57, 60, 82, 0, 0.35), "blur": 10, "boost": 1.8, "mode": "screen", "base": 0, "amp": 0.75, "n": 3, "sharp": 6, "ph": 0.5},
  {"t": "parts", "box": [52, 46, 68, 70], "dir": "up", "k": 1, "count": 5, "kind": "note", "size": [0.9, 1.3], "c": "rgba(45,32,26,0.85)", "a": 0.75, "sway": 1.2, "mode": "multiply", "seed": 51},
  {"t": "parts", "box": [38, 52, 62, 76], "dir": "up", "k": 1, "count": 8, "size": [0.3, 0.6], "c": "rgba(240,140,40,1)", "a": 0.45, "sway": 1, "seed": 52},
 ],
 # Goals mountain: the seven orbs light up one after another in their own orange, a light climbs the
 # path, the dragon's coils undulate, the summit flag ripples, clouds drift, gold motes rise.
 "metas": [
  {"t": "wave", "m": m(31, 17, 164, 66, 0, 0.45), "ang": 0, "pol": 90, "A": 2.6, "lam": 300, "n": 1},
  {"t": "wave", "m": m(10, 32, 138, 43, 90, 0.45), "ang": 90, "pol": 0, "A": 2.4, "lam": 300, "n": 1, "ph": 0.25},
  {"t": "wave", "m": m(22, 66, 150, 45, 50, 0.45), "ang": 50, "pol": 140, "A": 2.2, "lam": 300, "n": 1, "ph": 0.5},
  {"t": "wave", "m": m(80.2, 9.5, 30, 16, 0, 0.45), "ang": 0, "pol": 90, "A": 2.2, "lam": 26, "n": 3, "ramp": 1.4},
 ] + [
  {"t": "pop", "m": m(x, y, r * 1.15, r * 1.15, 0, 0.55), "sat": 0.45, "gain": 0.16, "base": 0, "amp": 1, "n": 1, "sharp": 4, "ph": 0.25 - i / 7.0} for i, ((x, y), r) in enumerate(zip(ORBS, ORB_R))
 ] + [
  {"t": "bloom", "m": m(x, y, r * 1.7, r * 1.7, 0, 0.3), "blur": 8, "boost": 1.5, "mode": "screen", "base": 0, "amp": 0.6, "n": 1, "sharp": 4, "ph": 0.25 - i / 7.0} for i, ((x, y), r) in enumerate(zip(ORBS, ORB_R))
 ] + [
  {"t": "path", "pts": [list(p) for p in ORBS], "r": 2.6, "c": "rgba(255,240,180,1)", "run": 0.85},
  {"t": "parts", "box": [0, 25, 45, 80], "dir": "right", "k": 1, "count": 6, "kind": "puff", "size": [5, 8], "c": "rgba(255,255,255,1)", "a": 0.28, "seed": 71},
  {"t": "parts", "box": [40, 10, 90, 95], "dir": "up", "k": 1, "count": 18, "size": [0.15, 0.35], "c": GOLD, "a": 0.7, "tw": 1, "mode": "screen", "seed": 72},
 ],
 # Love Moon: watercolour deepens and relaxes, the two foxes' tails sway out of step, a light runs
 # along the rim of the moon, the stars twinkle in turn.
 "lovemoon": [
  {"t": "wave", "m": m(47.4, 60.5, 52, 26, -90, 0.35), "ang": 0, "pol": 0, "A": 2.6, "n": 1, "ramp": 2},
  {"t": "wave", "m": m(66.3, 60.5, 52, 26, -90, 0.35), "ang": 0, "pol": 0, "A": 2.6, "n": 1, "ramp": 2, "ph": 0.38},
  {"t": "pop", "m": m(30, 50, 200, 300, 0, 0.3), "sat": 0.35, "base": 0, "amp": 1, "n": 1},
  {"t": "pop", "m": m(55, 73, 230, 150, 0, 0.3), "sat": 0.35, "base": 0, "amp": 1, "n": 1, "ph": 0.5},
  {"t": "arcglint", "x": 56.64, "y": 51.3, "rx": 262, "a0": -84, "a1": -342, "u0": 0.12, "u1": 0.78, "r": 9, "c": "rgba(255,214,235,1)", "a": 0.85, "tail": 0.014},
  {"t": "parts", "box": [12, 18, 88, 88], "dir": "up", "k": 0, "count": 18, "size": [0.15, 0.35], "c": "rgba(190,90,170,1)", "a": 0.55, "tw": 1, "seed": 41},
 ] + tw([(62.5, 20), (66.5, 39), (32.5, 77.5)], 2.6) + tw([(72, 25.5), (43, 44), (71, 47), (23, 73), (37.5, 82.5), (73, 73)], 1.5, 2),
 # Couple scrapbook (real photos stay untouched): the painted sky drifts, the sun breathes,
 # petals fall at the edges and across the sky gap, steam rises from the heart.
 "pareja": [
  {"t": "bob", "m": m(50, 12, 110, 80, 0, 0.45), "dx": 4, "n": 1},
  {"t": "glow", "x": 50, "y": 20.5, "r": 9, "c": "rgba(255,220,150,1)", "base": 0.1, "amp": 0.35},
  {"t": "parts", "box": [44, 72, 58, 93], "dir": "up", "k": 1, "count": 10, "kind": "puff", "size": [2, 4], "c": "rgba(255,255,255,0.9)", "a": 0.4, "sway": 1, "seed": 61},
  {"t": "parts", "box": [0.5, 4, 7, 96], "dir": "down", "k": 1, "count": 5, "kind": "petal", "size": [0.9, 1.4], "cols": ["rgba(196,58,48,0.85)", "rgba(232,150,130,0.85)"], "a": 0.9, "sway": 1.5, "seed": 62},
  {"t": "parts", "box": [93, 4, 99.5, 96], "dir": "down", "k": 1, "count": 5, "kind": "petal", "size": [0.9, 1.4], "cols": ["rgba(232,150,130,0.85)", "rgba(196,58,48,0.85)"], "a": 0.9, "sway": 1.5, "seed": 63},
  {"t": "parts", "box": [38, 4, 62, 27], "dir": "right", "k": 1, "count": 4, "kind": "petal", "size": [0.8, 1.2], "cols": ["rgba(196,58,48,0.8)", "rgba(232,150,130,0.8)"], "a": 0.85, "sway": 2.5, "seed": 64},
 ],
 # Time traveller: hair and coat move in the wind, light catches the turning gears, a light runs over
 # the dial rim, the dome glints, the hand and the watch glow, sand and gold motes, dust, stars.
 "tiempo": [
  {"t": "wave", "m": m(40, 43, 127, 147, -90, 0.4), "ang": -90, "pol": 0, "A": 3.2, "lam": 140, "n": 2, "ramp": 1},
  {"t": "wave", "m": m(17, 79, 60, 80, 0, 0.4), "ang": -90, "pol": 0, "A": 2.2, "lam": 100, "n": 2, "ph": 0.3},
  {"t": "bob", "m": m(15, 8, 130, 80, 0, 0.45), "dx": 4, "n": 1},
  {"t": "bob", "m": m(84, 4, 110, 42, 0, 0.45), "dx": -3.5, "n": 1, "ph": 0.2},
  {"t": "spin", "x": 28.6, "y": 12.8, "rx": 3.8, "ry": 2.87, "hole": 0.55, "n": 2, "w": 0.06, "turns": 2, "a": 0.4, "c": "rgba(255,240,190,1)"},
  {"t": "spin", "x": 19.1, "y": 20.4, "rx": 5.4, "ry": 4.08, "hole": 0.55, "n": 2, "w": 0.06, "turns": 1, "dir": -1, "a": 0.4, "c": "rgba(255,240,190,1)"},
  {"t": "spin", "x": 70.9, "y": 12.3, "rx": 6.8, "ry": 5.13, "hole": 0.5, "n": 2, "w": 0.06, "turns": 1, "dir": -1, "a": 0.4, "c": "rgba(255,240,190,1)"},
  {"t": "arcglint", "x": 50, "y": 31.7, "rx": 263, "a0": 180, "a1": 360, "u0": 0.15, "u1": 0.7, "r": 13, "c": "rgba(255,236,170,1)", "a": 0.6, "tail": 0.012, "mode": "lighter"},
  {"t": "glint", "m": m(83.5, 41, 100, 75, -30), "u0": 0.5, "u1": 0.85, "a": 0.4, "bw": 30},
  {"t": "glow", "x": 10, "y": 57, "r": 20, "c": "rgba(255,210,100,1)", "base": 0.2, "amp": 0.45, "n": 2},
  {"t": "glow", "x": 72, "y": 82.5, "r": 7, "c": "rgba(255,225,140,1)", "base": 0.05, "amp": 0.45, "n": 2, "ph": 0.25},
  {"t": "glow", "x": 62, "y": 50, "r": 9, "c": "rgba(255,250,220,1)", "amp": 0.3, "n": 2},
  {"t": "glow", "x": 67, "y": 49.5, "r": 2.6, "c": "rgba(110,230,120,1)", "amp": 0.8, "n": 1, "sharp": 3, "ph": 0.6},
  {"t": "parts", "box": [55, 33, 72, 60], "dir": "down", "k": 1, "count": 40, "size": [0.15, 0.4], "c": GOLD, "a": 0.9, "sway": 0.8, "tw": 1, "mode": "screen", "seed": 21},
  {"t": "parts", "box": [0, 40, 30, 76], "dir": "up", "k": 1, "count": 22, "size": [0.2, 0.6], "c": GOLD, "a": 0.85, "tw": 1, "mode": "screen", "sway": 1, "seed": 22},
  {"t": "parts", "box": [0, 86, 100, 101], "dir": "right", "k": 1, "count": 10, "kind": "puff", "size": [4, 8], "c": "rgba(245,230,205,1)", "a": 0.3, "seed": 23},
 ] + tw([(88, 4), (93, 11), (81, 8), (96, 3), (90, 16)], 1.3, 2),
 # Content desk: the film strip ripples like a ribbon, a glint runs along the crankshaft, the REC dot
 # blinks, the lights breathe, steam rises from the coffee, dust floats.
 "contenido": [
  {"t": "wave", "m": m(52, 19, 400, 150, 0, 0.5), "ang": 0, "pol": 90, "A": 3, "lam": 240, "n": 1},
  {"t": "glint", "m": m(49.9, 52.1, 340, 78, -54), "u0": 0.15, "u1": 0.55, "a": 0.62, "bw": 45},
  {"t": "blink", "x": 76, "y": 68.6, "r": 1.6, "c": "rgba(255,50,40,1)", "n": 5, "mode": "screen"},
  {"t": "glow", "x": 84.5, "y": 72, "r": 10, "c": "rgba(255,250,225,1)", "base": 0.2, "amp": 0.25},
  {"t": "glow", "x": 84, "y": 57.5, "r": 8, "c": "rgba(255,250,225,1)", "base": 0.15, "amp": 0.2, "ph": 0.3},
  {"t": "parts", "box": [9, 66, 21, 77], "dir": "up", "k": 1, "count": 8, "kind": "puff", "size": [1.5, 3], "c": "rgba(255,255,255,0.9)", "a": 0.35, "sway": 0.8, "seed": 91},
  {"t": "parts", "box": [20, 30, 80, 62], "dir": "up", "k": 1, "count": 22, "size": [0.15, 0.35], "c": "rgba(255,240,205,1)", "a": 0.5, "tw": 1, "mode": "screen", "seed": 92},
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
if __name__ == "__main__":
    for k in (sys.argv[1:] or CFG):
        if k not in CFG: sys.exit(f"{k}: no section with that name ({', '.join(CFG)})")
        if not os.path.exists(f"{B}/src/{k}.jpg"): sys.exit(f"{k}: missing src/{k}.jpg")
        d = f"{B}/proj/{k}"; os.makedirs(d + "/assets", exist_ok=True)
        w, h = Image.open(f"{B}/src/{k}.jpg").size; w -= w % 2; h -= h % 2
        shutil.copy(f"{B}/src/{k}.jpg", d + "/assets/img.jpg"); shutil.copy(f"{B}/engine.js", d + "/engine.js"); shutil.copy(f"{B}/node_modules/gsap/dist/gsap.min.js", d + "/gsap.min.js")
        src = "data:image/jpeg;base64," + base64.b64encode(open(f"{B}/src/{k}.jpg", "rb").read()).decode()
        cfg = {"src": src, "w": w, "h": h, "loop": 5, "fx": CFG[k]}
        open(d + "/index.html", "w").write(HTML.format(w=w, h=h, cfg=json.dumps(cfg)))
        print(k, w, h, len(CFG[k]), "effects")
