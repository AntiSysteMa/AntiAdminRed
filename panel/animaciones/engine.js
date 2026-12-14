/* Loop engine: draws the base image and its effects on a canvas as a pure function of t.
   Every effect repeats an integer number of times in LOOP seconds, so frame LOOP == frame 0. */
(function () {
  const C = window.ANIM, LOOP = C.loop || 5, TAU = Math.PI * 2;
  const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
  const W = C.w, H = C.h; cv.width = W; cv.height = H;
  const img = new Image(); img.src = C.src;
  const ready = img.decode ? img.decode().catch(() => new Promise(r => { img.onload = r })) : new Promise(r => { img.onload = r });
  const X = p => p * W / 100, YY = p => p * H / 100;
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; } }
  const wave = (t, n, ph = 0) => 0.5 + 0.5 * Math.sin(TAU * (n * t / LOOP + ph));
  const smooth = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

  function rotLayer(e, a, alpha) {
    const cx = X(e.x), cy = YY(e.y), rx = X(e.rx), ry = YY(e.ry), k = ry / rx;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.translate(cx, cy); ctx.scale(1, k);
    ctx.beginPath(); ctx.arc(0, 0, rx * (e.clip || 1), 0, TAU); ctx.clip();
    ctx.rotate(a); ctx.scale(1, 1 / k); ctx.translate(-cx, -cy);
    ctx.drawImage(img, 0, 0, W, H); ctx.restore();
  }
  const FX = {
    // rotate an elliptical region of the picture in its own plane; crossfade hides any seam
    rot(e, t) {
      const a = e.deg * Math.PI / 180 * t / LOOP, f = e.fade || 0.18, u = t / LOOP;
      rotLayer(e, a, 1);
      if (u > 1 - f) rotLayer(e, a - e.deg * Math.PI / 180, smooth((u - (1 - f)) / f));
      if (e.hold) { const h = e.hold; ctx.save(); ctx.beginPath(); ctx.ellipse(X(h.x), YY(h.y), X(h.rx), YY(h.ry), 0, 0, TAU); ctx.clip(); ctx.drawImage(img, 0, 0, W, H); ctx.restore(); }
    },
    // light wedges sweeping round a disc: reads as spinning without warping the drawing
    spin(e, t) {
      const cx = X(e.x), cy = YY(e.y), rx = X(e.rx), k = YY(e.ry) / rx, n = e.n || 3;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, k);
      ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU);
      if (e.hole) ctx.arc(0, 0, rx * e.hole, 0, TAU, true);
      ctx.clip();
      const g = ctx.createConicGradient(TAU * (e.turns || 1) * t / LOOP, 0, 0);
      for (let i = 0; i < n; i++) { const o = i / n, w = (e.w || 0.06);
        g.addColorStop(o, "rgba(0,0,0,0)"); g.addColorStop(o + w, e.c); g.addColorStop(o + 2 * w, "rgba(0,0,0,0)"); }
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = e.a || 0.35;
      ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
    },
    glow(e, t) {
      const r = X(e.r), a = (e.base || 0) + (e.amp == null ? 0.6 : e.amp) * Math.pow(wave(t, e.n || 1, e.ph || 0), e.sharp || 1);
      ctx.save(); ctx.globalCompositeOperation = e.mode || "screen"; ctx.globalAlpha = Math.min(1, a);
      const g = ctx.createRadialGradient(X(e.x), YY(e.y), 0, X(e.x), YY(e.y), r);
      g.addColorStop(0, e.c); g.addColorStop(e.core || 0.25, e.c); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.translate(X(e.x), YY(e.y)); ctx.scale(1, e.sy || 1); ctx.translate(-X(e.x), -YY(e.y));
      ctx.beginPath(); ctx.arc(X(e.x), YY(e.y), r, 0, TAU); ctx.fill(); ctx.restore();
    },
    twinkle(e, t) {
      const v = Math.pow(wave(t, e.n || 1, e.ph || 0), 3), L = X(e.s || 3) * (0.6 + 0.7 * v);
      const x = X(e.x), y = YY(e.y);
      ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = 0.25 + 0.75 * v;
      const g = ctx.createRadialGradient(x, y, 0, x, y, L * 0.6); g.addColorStop(0, e.c || "rgba(255,236,190,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, L * 0.6, 0, TAU); ctx.fill();
      ctx.strokeStyle = e.c || "rgba(255,240,205,1)"; ctx.lineCap = "round";
      for (const [dx, dy, w] of [[1, 0, 2.2], [0, 1, 2.2], [0.6, 0.6, 1.2], [0.6, -0.6, 1.2]]) {
        const l = (w > 2 ? L : L * 0.45);
        const gr = ctx.createLinearGradient(x - dx * l, y - dy * l, x + dx * l, y + dy * l);
        gr.addColorStop(0, "rgba(255,240,205,0)"); gr.addColorStop(0.5, e.c || "rgba(255,244,215,1)"); gr.addColorStop(1, "rgba(255,240,205,0)");
        ctx.strokeStyle = gr; ctx.lineWidth = w * (e.w || 1); ctx.beginPath(); ctx.moveTo(x - dx * l, y - dy * l); ctx.lineTo(x + dx * l, y + dy * l); ctx.stroke();
      }
      ctx.restore();
    },
    // particles drifting through a box; each travels an integer number of box lengths per loop
    parts(e, t) {
      const R = rng(e.seed || 7), [x0, y0, x1, y1] = e.box, bw = x1 - x0, bh = y1 - y0;
      ctx.save(); ctx.globalCompositeOperation = e.mode || "source-over";
      for (let i = 0; i < e.count; i++) {
        const px = R(), py = R(), sz = e.size[0] + R() * (e.size[1] - e.size[0]), ph = R(), sway = R();
        const k = e.k || 1;
        let u = (py + (e.dir === "up" ? -1 : e.dir === "down" ? 1 : 0) * k * t / LOOP) % 1; if (u < 0) u += 1;
        let v = (px + (e.dir === "right" ? 1 : e.dir === "left" ? -1 : 0) * k * t / LOOP) % 1; if (v < 0) v += 1;
        let x, y;
        if (e.dir === "up" || e.dir === "down") { x = x0 + bw * px + (e.sway || 0) * Math.sin(TAU * (t / LOOP * (1 + Math.floor(sway * 2)) + ph)); y = y0 + bh * u; }
        else if (e.dir === "out") { const ang = TAU * px, d = ((ph + k * t / LOOP) % 1); x = e.cx + Math.cos(ang) * d * bw / 2; y = e.cy + Math.sin(ang) * d * bh / 2; u = d; }
        else { x = x0 + bw * v; y = y0 + bh * py + (e.sway || 0) * Math.sin(TAU * (t / LOOP + ph)); u = v; }
        const edge = Math.min(1, Math.min(u, 1 - u) * 5);
        const tw = e.tw ? (0.4 + 0.6 * wave(t, 1 + Math.floor(sway * 3), ph)) : 1;
        ctx.globalAlpha = (e.a || 0.8) * edge * tw;
        const cx = X(x), cy = YY(y), s = X(sz);
        if (e.kind === "petal") {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(TAU * (ph + t / LOOP * (sway > 0.5 ? 1 : -1))); ctx.scale(1, 0.55 + 0.35 * Math.sin(TAU * (2 * t / LOOP + ph)));
          ctx.fillStyle = e.cols[i % e.cols.length]; ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.6, 0, 0, TAU); ctx.fill(); ctx.restore();
        } else if (e.kind === "streak") {
          const g = ctx.createLinearGradient(cx, cy - s * 6, cx, cy + s * 6); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, e.c); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g; ctx.fillRect(cx - s * 0.35, cy - s * 6, s * 0.7, s * 12);
        } else if (e.kind === "puff") {
          const r = s * (0.6 + 0.8 * u), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, e.c); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
        } else {
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, s); g.addColorStop(0, e.c); g.addColorStop(0.45, e.c); g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, s, 0, TAU); ctx.fill();
        }
      }
      ctx.restore();
    },
    // radial speed lines that pulse
    speed(e, t) {
      const R = rng(e.seed || 3), cx = X(e.x), cy = YY(e.y);
      ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.lineCap = "round";
      for (let i = 0; i < e.count; i++) {
        const ang = (e.a0 + (e.a1 - e.a0) * R()) * Math.PI / 180, r0 = X(e.r0 + R() * 6), len = X(e.len * (0.6 + R())), ph = R();
        const off = X(4) * ((ph + 2 * t / LOOP) % 1);
        ctx.globalAlpha = 0.55 * wave(t, 2 + Math.floor(ph * 2), ph);
        ctx.strokeStyle = e.c; ctx.lineWidth = 1 + R() * 2.5;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * (r0 + off), cy + Math.sin(ang) * (r0 + off)); ctx.lineTo(cx + Math.cos(ang) * (r0 + off + len), cy + Math.sin(ang) * (r0 + off + len)); ctx.stroke();
      }
      ctx.restore();
    },
    // diagonal light sweep, once per loop, off-picture at the loop point
    sweep(e, t) {
      const u = t / LOOP, p = -0.4 + 1.8 * u, x = X(p * 100);
      ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = e.a || 0.18;
      const g = ctx.createLinearGradient(x - X(12), 0, x + X(12), YY(30)); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, e.c || "rgba(255,246,225,1)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    },
    // a glowing token that travels along a polyline once per loop
    path(e, t) {
      const P = e.pts.map(([x, y]) => [X(x), YY(y)]); let L = 0; const seg = [];
      for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; }
      const u = t / LOOP, run = e.run || 0.8; if (u > run) return;
      let d = L * smooth(u / run), i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
      const f = Math.min(1, d / seg[i]), x = P[i][0] + (P[i + 1][0] - P[i][0]) * f, y = P[i][1] + (P[i + 1][1] - P[i][1]) * f;
      const a = Math.min(1, Math.min(u, run - u) * 12);
      FX.glow({ x: x * 100 / W, y: y * 100 / H, r: e.r || 3, c: e.c, base: a, amp: 0, core: 0.2 }, t);
    },
    blink(e, t) {
      const on = ((t / LOOP * e.n) % 1) < 0.5 ? 1 : 0.15;
      FX.glow({ ...e, amp: 0, base: on }, t);
    },
  };
  function renderAt(t) {
    t = ((t % LOOP) + LOOP) % LOOP;
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(img, 0, 0, W, H);
    for (const e of C.fx) FX[e.t](e, t);
  }
  window.addEventListener("hf-seek", e => { const t = e.detail.time; e.detail.waitUntil && e.detail.waitUntil(ready.then(() => renderAt(t))); if (img.complete) renderAt(t); });
  ready.then(() => renderAt(0));
  window.__renderAt = renderAt;
})();
