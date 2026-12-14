/* Loop engine v2. Draws the picture and its effects as a pure function of t, so frame LOOP equals frame 0.
   Stage 1 (pixels): local warps and colour pulses computed from the original pixels — waves, flowing water,
   heat haze, bobbing islands, breathing watercolour, colour pops. Stage 2 (canvas): light drawn on top —
   rotations, spinning light, glows in the drawing's own colour, sparks, particles, glints and sweeps.
   Every effect repeats a whole number of times per loop or is off-picture at both ends of its window. */
(function () {
  const C = window.ANIM, LOOP = C.loop || 5, TAU = Math.PI * 2, RAD = Math.PI / 180;
  const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
  const W = C.w, H = C.h; cv.width = W; cv.height = H;
  const img = new Image(); img.src = C.src;
  const X = p => p * W / 100, YY = p => p * H / 100;
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } }
  const wave = (t, n, ph = 0) => 0.5 + 0.5 * Math.sin(TAU * (n * t / LOOP + ph));
  const smooth = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const level = (e, t) => (e.base || 0) + (e.amp == null ? 0.6 : e.amp) * Math.pow(wave(t, e.n || 1, e.ph || 0), e.sharp || 1);
  let SRC = null, FRAME = null;

  /* ---------- stage 1: pixels ---------- */
  // soft elliptical mask, pixel units: m = [cx%, cy%, a px, b px, rot deg, inner 0..1]
  function mask(e) {
    if (e._m) return e._m;
    const [cxp, cyp, a, b, rot = 0, inner = 0.5] = e.m, cx = X(cxp), cy = YY(cyp), c = Math.cos(rot * RAD), s = Math.sin(rot * RAD);
    const hw = Math.sqrt(a * a * c * c + b * b * s * s), hh = Math.sqrt(a * a * s * s + b * b * c * c);
    const x0 = Math.max(0, Math.floor(cx - hw)), x1 = Math.min(W - 1, Math.ceil(cx + hw)), y0 = Math.max(0, Math.floor(cy - hh)), y1 = Math.min(H - 1, Math.ceil(cy + hh));
    const w = x1 - x0 + 1, h = y1 - y0 + 1, M = new Float32Array(w * h), U = new Float32Array(w * h), V = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dx = x0 + x - cx, dy = y0 + y - cy, u = (dx * c + dy * s) / a, v = (-dx * s + dy * c) / b, d = Math.sqrt(u * u + v * v), k = y * w + x;
      U[k] = u; V[k] = v; M[k] = d >= 1 ? 0 : d <= inner ? 1 : 1 - smooth((d - inner) / (1 - inner));
    }
    return e._m = { x0, y0, w, h, M, U, V, cx, cy };
  }
  function samp(x, y, out, o) {
    if (x < 0) x = 0; else if (x > W - 1.001) x = W - 1.001;
    if (y < 0) y = 0; else if (y > H - 1.001) y = H - 1.001;
    const xi = x | 0, yi = y | 0, fx = x - xi, fy = y - yi, i = (yi * W + xi) * 4, j = i + W * 4;
    for (let ch = 0; ch < 3; ch++) {
      const p = SRC[i + ch] + (SRC[i + 4 + ch] - SRC[i + ch]) * fx, q = SRC[j + ch] + (SRC[j + 4 + ch] - SRC[j + ch]) * fx;
      out[o + ch] = p + (q - p) * fy;
    }
  }
  const D = [0, 0], T = new Float32Array(6);
  function warp(e, disp) {
    const g = mask(e), F = FRAME.data;
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      const k = y * g.w + x, m = g.M[k]; if (m <= 0) continue;
      const px = x + g.x0, py = y + g.y0; disp(g, k, px, py);
      samp(px - D[0] * m, py - D[1] * m, F, (py * W + px) * 4);
    }
  }
  const PX = {
    // travelling wave: A px, lam px, n cycles per loop, ang = travel direction, pol = displacement direction, ramp = grows along the mask's long axis
    wave(e, t) {
      const ang = e.ang || 0, lam = e.lam || 1e9, n = e.n || 1, ca = Math.cos(ang * RAD), sa = Math.sin(ang * RAD), pol = (e.pol == null ? ang + 90 : e.pol) * RAD, cp = Math.cos(pol), sp = Math.sin(pol);
      warp(e, (g, k, px, py) => {
        const pr = (px - g.cx) * ca + (py - g.cy) * sa;
        let a = e.A * Math.sin(TAU * (pr / lam - n * t / LOOP + (e.ph || 0)));
        if (e.ramp) a *= Math.pow(Math.max(0, (g.U[k] + 1) / 2), e.ramp);
        D[0] = a * cp; D[1] = a * sp;
      });
    },
    // plucked string: standing wave along the mask's long axis, plucked pl times per loop, decaying
    string(e, t) {
      const u = t / LOOP, pl = e.pl || 1, f = (u * pl) % 1, env = Math.exp(-(e.decay || 3) * f), osc = Math.sin(TAU * (e.n || 12) * u) * env;
      const pol = (e.pol || 0) * RAD, cp = Math.cos(pol), sp = Math.sin(pol);
      warp(e, (g, k) => { const a = e.A * osc * Math.sin(Math.PI * Math.min(1, Math.max(0, (g.U[k] + 1) / 2))); D[0] = a * cp; D[1] = a * sp; });
    },
    // the masked region moves as one piece: islands, clouds
    bob(e, t) { const s = Math.sin(TAU * ((e.n || 1) * t / LOOP + (e.ph || 0))); warp(e, () => { D[0] = (e.dx || 0) * s; D[1] = (e.dy || 0) * s; }); },
    // heat or energy shimmer
    haze(e, t) {
      const l = e.lam || 40, n = e.n || 2, u = t / LOOP;
      warp(e, (g, k, px, py) => {
        D[0] = e.A * (Math.sin(TAU * (py / l + n * u)) + 0.5 * Math.sin(TAU * (px / (l * 1.7) - (n + 1) * u) + 1.3));
        D[1] = e.A * 0.6 * Math.sin(TAU * (px / (l * 1.3) + py / (l * 2.1) - n * u + 0.7));
      });
    },
    // watercolour that slowly opens and closes around its centre
    breathe(e, t) { const s = e.A * Math.sin(TAU * ((e.n || 1) * t / LOOP + (e.ph || 0))); warp(e, (g, k, px, py) => { D[0] = (px - g.cx) * s; D[1] = (py - g.cy) * s; }); },
    // flowing water: two offset copies of the texture fade in turn so neither ever jumps; phase varies smoothly in space
    flow(e, t) {
      const g = mask(e), F = FRAME.data, a = e.ang * RAD, vx = Math.cos(a) * e.len, vy = Math.sin(a) * e.len, n = e.n || 4;
      if (!g.N) { g.N = new Float32Array(g.w * g.h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const px = x + g.x0, py = y + g.y0; g.N[y * g.w + x] = 0.45 * Math.sin(px / 37 + 1.7) + 0.35 * Math.sin(py / 53 - 0.6) + 0.3 * Math.sin((px + py) / 29); } }
      for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
        const k = y * g.w + x, m = g.M[k]; if (m <= 0) continue;
        const px = x + g.x0, py = y + g.y0, o = (py * W + px) * 4;
        let f1 = (n * t / LOOP + g.N[k]) % 1; if (f1 < 0) f1 += 1; const f2 = (f1 + 0.5) % 1, w1 = 1 - Math.abs(1 - 2 * f1);
        samp(px - vx * f1, py - vy * f1, T, 0); samp(px - vx * f2, py - vy * f2, T, 3);
        for (let ch = 0; ch < 3; ch++) { const fl = T[ch] * w1 + T[3 + ch] * (1 - w1) + (e.lift || 0) * Math.pow(w1 * (1 - w1) * 4, 2); F[o + ch] = SRC[o + ch] + (fl - SRC[o + ch]) * m; }
      }
    },
    // colour pulse of the drawing itself: saturation, gain and lift, no blob on top
    pop(e, t) {
      const g = mask(e), F = FRAME.data, lv = level(e, t), sat = e.sat || 0, gain = e.gain || 0, lift = e.lift || 0;
      for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
        const m = g.M[y * g.w + x] * lv; if (m <= 0.002) continue;
        const o = ((y + g.y0) * W + x + g.x0) * 4, r = F[o], gg = F[o + 1], b = F[o + 2], l = 0.299 * r + 0.587 * gg + 0.114 * b, k = 1 + sat * m, mu = 1 + gain * m, ad = lift * m;
        F[o] = (l + (r - l) * k) * mu + ad; F[o + 1] = (l + (gg - l) * k) * mu + ad; F[o + 2] = (l + (b - l) * k) * mu + ad;
      }
    },
  };

  /* ---------- stage 2: canvas ---------- */
  function rotLayer(e, a, alpha) {
    const cx = X(e.x), cy = YY(e.y), rx = X(e.rx), ry = YY(e.ry), k = ry / rx;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.translate(cx, cy); ctx.scale(1, k);
    ctx.beginPath(); ctx.arc(0, 0, rx * (e.clip || 1), 0, TAU); ctx.clip();
    ctx.rotate(a); ctx.scale(1, 1 / k); ctx.translate(-cx, -cy);
    ctx.drawImage(img, 0, 0); ctx.restore();
  }
  function exclude(ex) { if (!ex) return; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(X(ex[0]), YY(ex[1]), ex[2], 0, TAU); ctx.clip("evenodd"); }
  const CF = {
    // rotate an elliptical region in its own plane; a crossfade hides the seam when the turn is not a symmetry
    rot(e, t) {
      const a = e.deg * RAD * t / LOOP, f = e.fade || 0.18, u = t / LOOP;
      rotLayer(e, a, 1);
      if (u > 1 - f) rotLayer(e, a - e.deg * RAD, smooth((u - (1 - f)) / f));
      if (e.hold) { const h = e.hold; ctx.save(); ctx.beginPath(); ctx.ellipse(X(h.x), YY(h.y), X(h.rx), YY(h.ry), 0, 0, TAU); ctx.clip(); ctx.drawImage(img, 0, 0); ctx.restore(); }
    },
    // light wedges going round a disc: reads as spinning without bending the drawing
    spin(e, t) {
      const cx = X(e.x), cy = YY(e.y), rx = X(e.rx), k = YY(e.ry) / rx, n = e.n || 3, w = e.w || 0.06;
      ctx.save(); exclude(e.ex); ctx.translate(cx, cy); ctx.scale(1, k);
      ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); if (e.hole) ctx.arc(0, 0, rx * e.hole, 0, TAU, true); ctx.clip();
      const g = ctx.createConicGradient(TAU * (e.turns || 1) * t / LOOP * (e.dir || 1), 0, 0);
      for (let i = 0; i < n; i++) { const o = i / n; g.addColorStop(o, "rgba(0,0,0,0)"); g.addColorStop(o + w, e.c); g.addColorStop(o + 2 * w, "rgba(0,0,0,0)"); }
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = e.a || 0.35;
      ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
    },
    // flat radial glow (kept for night skies and lamps)
    glow(e, t) {
      const r = X(e.r), a = level(e, t);
      ctx.save(); ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = Math.min(1, a);
      const g = ctx.createRadialGradient(X(e.x), YY(e.y), 0, X(e.x), YY(e.y), r);
      g.addColorStop(0, e.c); g.addColorStop(e.core || 0.25, e.c); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.translate(X(e.x), YY(e.y)); ctx.scale(1, e.sy || 1); ctx.translate(-X(e.x), -YY(e.y));
      ctx.beginPath(); ctx.arc(X(e.x), YY(e.y), r, 0, TAU); ctx.fill(); ctx.restore();
    },
    // glow in the drawing's own colours: a blurred copy of the region, masked soft and pulsed
    bloom: {
      prep(e) {
        const [cxp, cyp, a, b, rot = 0] = e.m, cx = X(cxp), cy = YY(cyp), bl = e.blur || 10, R = Math.max(a, b) + bl * 3;
        const x0 = Math.max(0, Math.floor(cx - R)), y0 = Math.max(0, Math.floor(cy - R)), x1 = Math.min(W, Math.ceil(cx + R)), y1 = Math.min(H, Math.ceil(cy + R));
        const oc = document.createElement("canvas"); oc.width = x1 - x0; oc.height = y1 - y0; const o = oc.getContext("2d");
        o.filter = `blur(${bl}px) saturate(${e.boost || 1.4})`; o.drawImage(img, -x0, -y0); o.filter = "none";
        o.globalCompositeOperation = "destination-in"; o.translate(cx - x0, cy - y0); o.rotate(rot * RAD); o.scale(1, b / a);
        const gr = o.createRadialGradient(0, 0, 0, 0, 0, a); gr.addColorStop(0, "#000"); gr.addColorStop(e.inner || 0.3, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
        o.fillStyle = gr; o.beginPath(); o.arc(0, 0, a, 0, TAU); o.fill();
        e._b = { oc, x0, y0 };
      },
      draw(e, t) { ctx.save(); ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = Math.min(1, level(e, t)); ctx.drawImage(e._b.oc, e._b.x0, e._b.y0); ctx.restore(); },
    },
    twinkle(e, t) {
      const v = Math.pow(wave(t, e.n || 1, e.ph || 0), 3), L = X(e.s || 3) * (0.6 + 0.7 * v), x = X(e.x), y = YY(e.y), col = e.c || "rgba(255,240,205,1)";
      ctx.save(); ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = (e.a || 1) * (0.25 + 0.75 * v);
      const g = ctx.createRadialGradient(x, y, 0, x, y, L * 0.6); g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, L * 0.6, 0, TAU); ctx.fill(); ctx.lineCap = "round";
      for (const [dx, dy, w] of [[1, 0, 2.2], [0, 1, 2.2], [0.6, 0.6, 1.2], [0.6, -0.6, 1.2]]) {
        const l = w > 2 ? L : L * 0.45, gr = ctx.createLinearGradient(x - dx * l, y - dy * l, x + dx * l, y + dy * l);
        gr.addColorStop(0, "rgba(255,240,205,0)"); gr.addColorStop(0.5, col); gr.addColorStop(1, "rgba(255,240,205,0)");
        ctx.strokeStyle = gr; ctx.lineWidth = w * (e.w || 1); ctx.beginPath(); ctx.moveTo(x - dx * l, y - dy * l); ctx.lineTo(x + dx * l, y + dy * l); ctx.stroke();
      }
      ctx.restore();
    },
    // particles drifting through a box; each travels a whole number of box lengths per loop
    parts(e, t) {
      const R = rng(e.seed || 7), [x0, y0, x1, y1] = e.box, bw = x1 - x0, bh = y1 - y0;
      ctx.save(); ctx.globalCompositeOperation = e.mode || "source-over";
      for (let i = 0; i < e.count; i++) {
        const px = R(), py = R(), sz = e.size[0] + R() * (e.size[1] - e.size[0]), ph = R(), sway = R(), k = e.k || 1;
        let u = (py + (e.dir === "up" ? -1 : e.dir === "down" ? 1 : 0) * k * t / LOOP) % 1; if (u < 0) u += 1;
        let v = (px + (e.dir === "right" ? 1 : e.dir === "left" ? -1 : 0) * k * t / LOOP) % 1; if (v < 0) v += 1;
        let x, y;
        if (e.dir === "up" || e.dir === "down") { x = x0 + bw * px + (e.sway || 0) * Math.sin(TAU * (t / LOOP * (1 + Math.floor(sway * 2)) + ph)); y = y0 + bh * u; }
        else if (e.dir === "out") { const ang = TAU * px, d = (ph + k * t / LOOP) % 1; x = e.cx + Math.cos(ang) * d * bw / 2; y = e.cy + Math.sin(ang) * d * bh / 2; u = d; }
        else { x = x0 + bw * v; y = y0 + bh * py + (e.sway || 0) * Math.sin(TAU * (t / LOOP + ph)); u = v; }
        const edge = Math.min(1, Math.min(u, 1 - u) * 5), tw = e.tw ? 0.4 + 0.6 * wave(t, 1 + Math.floor(sway * 3), ph) : 1;
        ctx.globalAlpha = (e.a || 0.8) * edge * tw;
        const cx = X(x), cy = YY(y), s = X(sz);
        if (e.kind === "petal") {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(TAU * (ph + t / LOOP * (sway > 0.5 ? 1 : -1))); ctx.scale(1, 0.55 + 0.35 * Math.sin(TAU * (2 * t / LOOP + ph)));
          ctx.fillStyle = e.cols[i % e.cols.length]; ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.6, 0, 0, TAU); ctx.fill();
          ctx.globalAlpha *= 0.5; ctx.strokeStyle = "rgba(90,30,30,0.6)"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(-s * 0.7, 0); ctx.lineTo(s * 0.7, 0); ctx.stroke(); ctx.restore();
        } else if (e.kind === "streak") {
          const g = ctx.createLinearGradient(cx, cy - s * 6, cx, cy + s * 6); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, e.c); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g; ctx.fillRect(cx - s * 0.35, cy - s * 6, s * 0.7, s * 12);
        } else if (e.kind === "puff") {
          const r = s * (0.6 + 0.8 * u), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, e.c); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
        } else if (e.kind === "note") {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.25 * Math.sin(TAU * (t / LOOP + ph))); ctx.fillStyle = e.c; ctx.strokeStyle = e.c; ctx.lineWidth = s * 0.28;
          ctx.beginPath(); ctx.ellipse(0, 0, s * 0.55, s * 0.4, -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(s * 0.45, -s * 0.1); ctx.lineTo(s * 0.45, -s * 2); ctx.quadraticCurveTo(s * 1.1, -s * 1.6, s * 1.2, -s * 1.1); ctx.stroke(); ctx.restore();
        } else {
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, s); g.addColorStop(0, e.c); g.addColorStop(0.45, e.c); g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, s, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();
    },
    // bursts of sparks from a point (welding, energy); burst j starts at (j + ph) / n of the loop
    sparks(e, t) {
      const cx = X(e.x), cy = YY(e.y), n = e.n || 3, life = e.life || 0.55, grav = e.g == null ? 700 : e.g;
      ctx.save(); ctx.globalCompositeOperation = e.mode || "lighter"; ctx.lineCap = "round";
      for (let j = 0; j < n; j++) {
        const age = (((t - (j + (e.ph || 0)) / n * LOOP) % LOOP) + LOOP) % LOOP; if (age > life) continue;
        const R = rng((e.seed || 9) * 977 + j * 131);
        for (let i = 0; i < (e.count || 14); i++) {
          const ang = (e.a0 + (e.a1 - e.a0) * R()) * RAD, sp = (e.v || 220) * (0.35 + 0.9 * R()), lf = life * (0.45 + 0.55 * R()), w = (e.w || 1.6) * (0.6 + 0.6 * R());
          if (age > lf) continue;
          const vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp + grav * age, x = cx + Math.cos(ang) * sp * age, y = cy + Math.sin(ang) * sp * age + 0.5 * grav * age * age, tl = e.tail || 0.035;
          ctx.globalAlpha = (e.a || 0.95) * (1 - age / lf); ctx.strokeStyle = e.c || "rgba(255,196,90,1)"; ctx.lineWidth = w;
          ctx.beginPath(); ctx.moveTo(x - vx * tl, y - vy * tl); ctx.lineTo(x, y); ctx.stroke();
        }
        if (e.flash) { const fa = Math.max(0, 1 - age / (life * 0.35)); if (fa > 0) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, e.flash); g.addColorStop(0, e.fc || "rgba(255,240,200,1)"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.globalAlpha = fa * 0.9; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, e.flash, 0, TAU); ctx.fill(); } }
      }
      ctx.restore();
    },
    // radial speed lines that slide outwards and fade at both ends of their run
    speed(e, t) {
      const R = rng(e.seed || 3), cx = X(e.x), cy = YY(e.y);
      ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.lineCap = "round";
      for (let i = 0; i < e.count; i++) {
        const ang = (e.a0 + (e.a1 - e.a0) * R()) * RAD, r0 = X(e.r0 + R() * 6), len = X(e.len * (0.6 + R())), ph = R(), lw = 1 + R() * 2.5;
        const f = (ph + (e.k || 2) * t / LOOP) % 1, off = X(e.dist || 4) * f;
        ctx.globalAlpha = (e.a || 0.55) * Math.sin(Math.PI * f);
        ctx.strokeStyle = e.c; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * (r0 + off), cy + Math.sin(ang) * (r0 + off)); ctx.lineTo(cx + Math.cos(ang) * (r0 + off + len), cy + Math.sin(ang) * (r0 + off + len)); ctx.stroke();
      }
      ctx.restore();
    },
    // a band of light crossing the whole picture during [u0, u1]; off-picture at both ends
    sweep(e, t) {
      const u = t / LOOP, u0 = e.u0 == null ? 0.08 : e.u0, u1 = e.u1 == null ? 0.72 : e.u1; if (u <= u0 || u >= u1) return;
      const p = smooth((u - u0) / (u1 - u0)), th = (e.ang == null ? 22 : e.ang) * RAD, c = Math.cos(th), s = Math.sin(th);
      const pr = [[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => x * c + y * s), lo = Math.min(...pr), hi = Math.max(...pr), bw = (e.bw || 0.1) * (hi - lo), q = lo - bw + (hi - lo + 2 * bw) * p;
      const g = ctx.createLinearGradient((q - bw) * c, (q - bw) * s, (q + bw) * c, (q + bw) * s);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, e.c || "rgba(255,246,225,1)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save(); ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = e.a || 0.18; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    },
    // the same band, inside a soft rotated ellipse: a glint running along metal
    glint(e, t) {
      const u = t / LOOP, u0 = e.u0 == null ? 0.1 : e.u0, u1 = e.u1 == null ? 0.6 : e.u1; if (u <= u0 || u >= u1) return;
      const p = smooth((u - u0) / (u1 - u0)), [cxp, cyp, a, b, rot = 0] = e.m, bw = e.bw || a * 0.22, q = -a - bw + (2 * a + 2 * bw) * p;
      ctx.save(); ctx.translate(X(cxp), YY(cyp)); ctx.rotate(rot * RAD); ctx.beginPath(); ctx.ellipse(0, 0, a, b, 0, 0, TAU); ctx.clip();
      const g = ctx.createLinearGradient(q - bw, 0, q + bw, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, e.c || "rgba(255,250,235,1)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = e.a || 0.5; ctx.fillStyle = g; ctx.fillRect(-a, -b, 2 * a, 2 * b); ctx.restore();
    },
    // a light running along an arc (a dial rim) with a fading tail
    arcglint(e, t) {
      const u = t / LOOP, u0 = e.u0 == null ? 0.1 : e.u0, u1 = e.u1 == null ? 0.7 : e.u1; if (u <= u0 || u >= u1) return;
      const p = (u - u0) / (u1 - u0), fade = Math.sin(Math.PI * p), cx = X(e.x), cy = YY(e.y), rx = e.rx, ry = e.ry || e.rx;
      ctx.save(); ctx.globalCompositeOperation = e.mode || "screen";
      for (let i = 0; i < 14; i++) {
        const q = p - i * (e.tail || 0.012); if (q < 0) break;
        const ang = (e.a0 + (e.a1 - e.a0) * q) * RAD, x = cx + Math.cos(ang) * rx, y = cy + Math.sin(ang) * ry, r = (e.r || 7) * (1 - i / 16);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, e.c); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = fade * (1 - i / 14) * (e.a || 0.9); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
      ctx.restore();
    },
    // a glowing token travelling along a polyline once per loop
    path(e, t) {
      const P = e.pts.map(([x, y]) => [X(x), YY(y)]); let L = 0; const seg = [];
      for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
      const u = t / LOOP, run = e.run || 0.8; if (u > run) return;
      let d = L * smooth(u / run), i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
      const f = Math.min(1, d / seg[i]), x = P[i][0] + (P[i + 1][0] - P[i][0]) * f, y = P[i][1] + (P[i + 1][1] - P[i][1]) * f;
      const a = Math.min(1, Math.min(u, run - u) * 12);
      CF.glow({ x: x * 100 / W, y: y * 100 / H, r: e.r || 3, c: e.c, base: a, amp: 0, core: 0.2 }, t);
    },
    blink(e, t) { const on = ((t / LOOP * e.n) % 1) < (e.duty || 0.5) ? 1 : (e.low == null ? 0.15 : e.low); CF.glow({ ...e, amp: 0, base: on }, t); },
  };

  const HAS_PX = C.fx.some(e => PX[e.t]);
  function prep() {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    if (HAS_PX) { SRC = x.getImageData(0, 0, W, H).data; FRAME = new ImageData(W, H); }
    for (const e of C.fx) if (CF[e.t] && CF[e.t].prep) CF[e.t].prep(e);
  }
  const loaded = img.decode ? img.decode().catch(() => new Promise(r => { if (img.complete) r(); else img.onload = r; })) : new Promise(r => { img.onload = r; });
  let OK = false; const ready = loaded.then(prep).then(() => { OK = true; });
  function renderAt(t) {
    t = ((t % LOOP) + LOOP) % LOOP;
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    if (HAS_PX && SRC) { FRAME.data.set(SRC); for (const e of C.fx) if (PX[e.t]) PX[e.t](e, t); ctx.putImageData(FRAME, 0, 0); }
    else ctx.drawImage(img, 0, 0);
    for (const e of C.fx) { const f = CF[e.t]; if (f) (f.draw || f)(e, t); }
  }
  window.addEventListener("hf-seek", e => { const t = e.detail.time; if (OK) renderAt(t); if (e.detail.waitUntil) e.detail.waitUntil(ready.then(() => renderAt(t))); else ready.then(() => renderAt(t)); });
  ready.then(() => renderAt(0));
  window.__renderAt = renderAt; window.__ready = ready;
})();
