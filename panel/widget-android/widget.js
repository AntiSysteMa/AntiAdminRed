const M = Modifier, P = ColorProvider, { Normal, SemiBold, Bold } = FontWeight, DAY = 86400000;
// Fondo de «Mi tiempo»: cielo del amanecer a la noche, cañones, sol, luna y el gran reloj dorado de la jornada.
const SKY = { top: "#15113A", mid: "#2E2366", low: "#4C2F75", warm: "#8E4A55", sun: "#F2B544", far: "#3A2458", near: "#1D1534", gold: "#E8B64A", river: "#E58A4E", star: "#FFF1C9" };
const K = { ink: "#FFF6EA", soft: "#DCD2F0", late: "#FFB3A6", card: P("#F6EBDD", "#221D3D"), cardInk: P("#1E1C2B", "#F3EEE6"), cardSoft: P("#4F4960", "#C4BDD4"), redInk: P("#9E2A22", "#FF9C92"), accent: P("#3F3A94", "#B9B3F7") };
// Cada tarjeta en el tono de su sección, como en el panel.
const TINT = { "MAG": P("#C9DCF0", "#22406A"), "Love Moon": P("#F0CBE1", "#55224A"), "Contenido": P("#EEDCA4", "#4E3E10"), "Leadec": P("#EED0BC", "#58301A"), "Deporte": P("#D5D0F2", "#342C6E"), "Música": P("#F5D3B0", "#5A3612"), "Con mi novia": P("#F0C9C5", "#5E221D"), "Metas": P("#CDE7C3", "#1F4A17") };
const say = (t, size, weight, color, m = M, more) => Text(String(t), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...more });
const text = v => (typeof v === "string" ? v.trim() : "");
const num = v => (typeof v === "number" && isFinite(v) && v >= 0 ? Math.floor(v) : 0);
// Cuántas líneas ocupa un texto: reparte palabras enteras como hace el móvil.
const wrap = (t, z, w, fs) => { const cw = c => (/[A-ZÁÉÍÓÚÑ]/.test(c) ? 0.72 : /[0-9]/.test(c) ? 0.62 : 0.58) * z * fs, ww = x => [...x].reduce((a, c) => a + cw(c), 0); let n = 1, cur = 0; for (const word of String(t).split(/\s+/)) { const x = ww(word), sp = cw(" "); if (cur && cur + sp + x > w) { n++; cur = x; } else cur += (cur ? sp : 0) + x; if (x > w) n += Math.floor(x / w); } return n; };
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// El reloj de la jornada: cuñas de trabajo, comida, tiempo libre y noche, aro dorado con engranajes y la aguja roja.
const clockAt = (d, x, y, R) => {
  const c = Offset(x, y), tl = Offset(x - R, y - R), sz = Size(2 * R, 2 * R), r = dice(11);
  for (let i = 0; i < 8; i++) d.drawCircle({ color: SKY.star, radius: 0.7 + r(), center: Offset(x + (r() - 0.5) * 2 * R, y + (r() - 0.5) * 2 * R), alpha: 0.6 });
  [["#8A5A3C", 105, 75], ["#A99BE0", 180, 15], ["#6FB86A", 195, 75], ["#2C4C9A", 270, 195]].forEach(([color, a, s]) => d.drawArc({ color, startAngle: a, sweepAngle: s, useCenter: true, topLeft: tl, size: sz, alpha: 0.55 }));
  d.drawCircle({ color: SKY.gold, radius: R, center: c, style: Stroke({ width: Math.max(2.5, R * 0.08) }) });
  d.drawCircle({ color: SKY.gold, radius: R * 0.8, center: c, style: Stroke({ width: 1 }), alpha: 0.7 });
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI; d.drawCircle({ color: SKY.gold, radius: i % 6 ? Math.max(1, R * 0.04) : Math.max(2, R * 0.08), center: Offset(x + Math.cos(a) * R * 1.12, y + Math.sin(a) * R * 1.12) }); }
  const h = -Math.PI / 2 + 0.9; d.drawLine({ color: "#E2423A", start: c, end: Offset(x + Math.cos(h) * R * 0.75, y + Math.sin(h) * R * 0.75), strokeWidth: Math.max(2, R * 0.06), cap: StrokeCap.Round });
  d.drawCircle({ color: SKY.gold, radius: Math.max(2.5, R * 0.09), center: c });
};
// Un viajero del tiempo original, de cintura para arriba: pelo negro en punta, mirada seria, abrigo violeta y reloj de bolsillo.
const travellerAt = (d, bx, by, S) => {
  const p = (x, y) => `${bx + x * S} ${by + y * S}`, ln = (a, b, c, e, color, w) => d.drawLine({ color, start: Offset(bx + a * S, by + b * S), end: Offset(bx + c * S, by + e * S), strokeWidth: Math.max(1.2, w * S), cap: StrokeCap.Round });
  d.drawPath({ path: Path(`M${p(0.14, 1)} L${p(0.22, 0.74)} Q${p(0.3, 0.67)} ${p(0.42, 0.66)} L${p(0.58, 0.66)} Q${p(0.7, 0.67)} ${p(0.78, 0.74)} L${p(0.86, 1)} Z`), color: "#4A3A8C" });
  d.drawPath({ path: Path(`M${p(0.42, 0.66)} L${p(0.5, 0.84)} L${p(0.58, 0.66)} Z`), color: "#1D1534" });
  ln(0.42, 0.66, 0.36, 0.84, "#2E2560", 0.025); ln(0.58, 0.66, 0.64, 0.84, "#2E2560", 0.025);
  ln(0.3, 0.74, 0.62, 1, "#5A3A2A", 0.03); d.drawRect({ color: "#E2423A", topLeft: Offset(bx + 0.43 * S, by + 0.83 * S), size: Size(0.06 * S, 0.06 * S) });
  d.drawRect({ color: "#D9A47F", topLeft: Offset(bx + 0.45 * S, by + 0.58 * S), size: Size(0.1 * S, 0.1 * S) });
  d.drawOval({ color: "#E9B48F", topLeft: Offset(bx + 0.36 * S, by + 0.32 * S), size: Size(0.28 * S, 0.32 * S) });
  d.drawPath({ path: Path(`M${p(0.35, 0.52)} L${p(0.3, 0.4)} L${p(0.36, 0.38)} L${p(0.29, 0.26)} L${p(0.4, 0.3)} L${p(0.41, 0.15)} L${p(0.5, 0.27)} L${p(0.58, 0.13)} L${p(0.6, 0.29)} L${p(0.72, 0.23)} L${p(0.65, 0.37)} L${p(0.72, 0.41)} L${p(0.65, 0.52)} L${p(0.63, 0.42)} L${p(0.56, 0.38)} L${p(0.5, 0.42)} L${p(0.43, 0.37)} L${p(0.37, 0.43)} Z`), color: "#17131F" });
  ln(0.4, 0.44, 0.48, 0.465, "#17131F", 0.022); ln(0.6, 0.44, 0.52, 0.465, "#17131F", 0.022);
  ln(0.42, 0.49, 0.47, 0.495, "#17131F", 0.018); ln(0.58, 0.49, 0.53, 0.495, "#17131F", 0.018);
  ln(0.47, 0.57, 0.53, 0.57, "#8A4A3A", 0.014);
  ln(0.64, 0.84, 0.8, 0.88, SKY.gold, 0.012); d.drawCircle({ color: SKY.gold, radius: 0.065 * S, center: Offset(bx + 0.8 * S, by + 0.92 * S) }); d.drawCircle({ color: "#FFF1C9", radius: 0.042 * S, center: Offset(bx + 0.8 * S, by + 0.92 * S) });
};
// El paisaje al tamaño real del widget: sol del amanecer, dos líneas de cañones y un río; el reloj donde la cabecera le deja sitio.
const scene = (W, H, clock, land) => Canvas(M.size(W, H), d => {
  if (!land) return;
  d.drawCircle({ color: SKY.sun, radius: Math.min(W, H) * 0.22, center: Offset(W * 0.06, H * 0.86), alpha: 0.5 });
  d.drawPath({ path: Path(`M0 ${H * 0.8} L${W * 0.18} ${H * 0.72} L${W * 0.3} ${H * 0.76} L${W * 0.5} ${H * 0.66} L${W * 0.66} ${H * 0.74} L${W * 0.85} ${H * 0.68} L${W} ${H * 0.73} L${W} ${H} L0 ${H} Z`), color: SKY.far });
  d.drawPath({ path: Path(`M0 ${H * 0.9} L${W * 0.22} ${H * 0.84} L${W * 0.4} ${H * 0.9} L${W * 0.62} ${H * 0.82} L${W * 0.8} ${H * 0.88} L${W} ${H * 0.83} L${W} ${H} L0 ${H} Z`), color: SKY.near });
  d.drawPath({ path: Path(`M${W * 0.3} ${H} Q${W * 0.45} ${H * 0.95} ${W * 0.36} ${H * 0.91} Q${W * 0.3} ${H * 0.88} ${W * 0.42} ${H * 0.86}`), color: SKY.river, style: Stroke({ width: 2.5, cap: StrokeCap.Round }), alpha: 0.7 });
  if (clock) { clockAt(d, clock.x, clock.y, clock.R); const S = clock.R * 2.3; travellerAt(d, clock.x - S / 2, clock.y - S * 0.5, S); }
});

widget = {
  initialState: { at: 0, hoy: 0, enc: 0, filas: [] }, refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN;
    ctx.state.at = isNaN(at) ? 0 : at;
    ctx.state.hoy = d ? num(d.hoy) : 0;
    ctx.state.enc = d ? num(d.enc) : 0;
    ctx.state.filas = (d && Array.isArray(d.filas) ? d.filas : []).filter(f => f && text(f.t)).slice(0, 14).map(f => ({ t: text(f.t), s: text(f.s), w: text(f.w) }));
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.size, s = ctx.state, n = s.filas.length, fs = ctx.fontScale;
    const E = W < 150 || H < 130 ? 16 : 20, small = f === "small", wide = f === "wide", flat = H < 160, lh = z => z * 1.34 * fs;
    const age = Math.floor((ctx.now - s.at) / DAY), old = s.at > 0 && age >= 2;
    const hero = W < 150 || (f === "tall" && W < 260) ? (!s.at ? "Pronto" : s.hoy ? s.hoy + " hoy" : "Al día") : !s.at ? "Llega mañana" : s.hoy ? s.hoy + " para hoy" : "Todo al día";
    const meta = !s.at ? "Resumen del panel" : f === "tall" && W < 260 && old ? "Hace " + age + " d" : (old ? "Hace " + age + " d · " : "") + (s.enc ? s.enc + (s.enc === 1 ? " encargo abierto" : " encargos") : n + " en marcha");
    const zh = f === "large" ? 28 : 20, showLabel = !small && !flat && H >= 200 && !(f === "tall" && W >= 170 && W < 260);
    // El reloj: en large y tall junto a la cabecera; en wide, debajo de ella.
    const B = f === "large" ? Math.round(Math.min(120, H * 0.28, W * 0.32)) : f === "tall" && W >= 170 ? 56 : 0;
    const colW = wide ? (W - 2 * E - 16) * (flat ? 0.45 : 0.4) : 0, txW = wide ? colW : W - 2 * E - (B ? B + 12 : 0);
    const textsH = (showLabel ? lh(15) * wrap("Sala del Tiempo", 15, txW, fs) + 4 : 0) + lh(zh) * Math.min(2, wrap(hero, zh, txW, fs)) + 4 + lh(13) * Math.min(2, wrap(meta, 13, txW, fs));
    const wideR = wide && !flat ? Math.min(colW, H - 2 * E - textsH - 8) / 2.4 : 0;
    const clock = B ? { x: W - E - B / 2, y: E + B / 2.3, R: B / 2.3 } : wideR >= 14 ? { x: E + colW / 2, y: H - E - wideR * 1.15, R: wideR } : null;
    // La lista: todas las filas igual de altas y con su título entero. Si no caben dos, quita la línea de sección o baja la letra.
    const bare = W < 150, px = bare ? 0 : 12, lw = wide ? (W - 2 * E - 16) - colW : W - 2 * E, tw = lw - 2 * px;
    const headH = wide ? 0 : Math.max(B, textsH) + 12;
    const room = wide ? H - 2 * E + 6 : H - E - headH - 8, need = small || flat ? 1 : wide ? 2 : f === "large" ? 4 : 3;
    const plan = [[15, !small && !flat && !wide], [15, false], [13, false]].map(([zr, meta]) => {
      const L = Math.min(5, Math.max(1, ...s.filas.map(r => wrap(r.t, zr, tw, fs)))), pitch = 6 + 14 + lh(zr) * L + (meta ? 4 + lh(13) * Math.min(2, wrap("Love Moon · Solo tú", 13, tw, fs)) : 0);
      return { zr, meta, L, k: Math.floor(room / pitch) };
    });
    const pick = plan.find(p => p.k >= need) || plan[2], { zr, L, k } = pick, rowMeta = pick.meta, hasList = n > 0 && k >= 1;
    const tone = w => (w === "Vencida" ? K.redInk : w === "Hoy" || w === "Te espera" ? K.accent : K.cardSoft);
    const row = r => Box(M.fillMaxWidth().fillParentMaxHeight(1 / k).padding({ vertical: 3 }),
      Column(bare ? M.fillMaxSize() : M.fillMaxSize().background(TINT[r.s] || K.card, RoundedCornerShape(12)).padding({ horizontal: px, vertical: 7 }), { verticalArrangement: Arrangement.spacedBy(4, Alignment.CenterVertically) },
        say(r.t, zr, SemiBold, bare ? K.ink : K.cardInk, M, { maxLines: L, lineHeight: zr * 1.3 }),
        rowMeta ? say((r.s ? r.s + " · " : "") + r.w, 13, r.w === "Vencida" || r.w === "Te espera" ? SemiBold : Normal, tone(r.w), M, { maxLines: 2 }) : null));
    const empty = m => Box(m.background(K.card, RoundedCornerShape(16)).padding(14), { contentAlignment: Alignment.CenterStart },
      say(s.at ? "Nada pendiente" : "Llega a primera hora", 15, Normal, K.cardSoft, M, { maxLines: 2 }));
    const list = m => (hasList ? LazyColumn(m, items(s.filas, { key: r => r.s + r.w + r.t }, row)) : n ? Spacer(m) : empty(m));
    const texts = m => Column(m, { verticalArrangement: Arrangement.spacedBy(4) },
      showLabel ? say("Sala del Tiempo", 15, Normal, K.soft, M, { maxLines: 2 }) : null,
      say(hero, zh, Bold, s.hoy ? K.late : K.ink, M, { maxLines: 2 }),
      say(meta, 13, Normal, K.soft, M, { maxLines: 2 }));
    const body = wide
      ? Row(M.fillMaxSize().padding({ horizontal: E, vertical: flat ? 12 : E }), { horizontalArrangement: Arrangement.spacedBy(16) },
        Column(M.width(colW).fillMaxHeight(), { verticalArrangement: flat ? Arrangement.Center : Arrangement.Top }, texts(M.fillMaxWidth())),
        list(M.weight(1).fillMaxHeight()))
      : Column(M.fillMaxSize().padding({ start: E, end: E, top: E }),
        Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(12) }, texts(M.weight(1)), B ? Spacer(M.size(B)) : null),
        Spacer(M.height(12)), list(M.weight(1).fillMaxWidth().padding({ bottom: 8 })));
    return Surface({ color: Brush.verticalGradient([SKY.top, SKY.mid, SKY.low, SKY.warm]), contentColor: K.ink }, Box(M.fillMaxSize(), scene(W, H, clock, !flat && !bare), body));
  },
};
