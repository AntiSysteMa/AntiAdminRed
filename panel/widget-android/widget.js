const M = Modifier, P = ColorProvider, { Normal, SemiBold, Bold } = FontWeight, DAY = 86400000;
// Crema e índigo del panel; de noche, el azul tinta del panel.
const K = { ground: P("#F6EBDD", "#16142A"), ink: P("#1E1C2B", "#F3EEE6"), soft: P("#5A546B", "#BDB6CC"), box: P("#EADDCB", "#25213F"), accent: P("#4B46A0", "#B3ADF5"), late: P("#A62B23", "#FF9C92") };
// Un punto del color de su sección, como en el panel.
const SEC = { "MAG": P("#3D78B8", "#8CB8E8"), "Love Moon": P("#B0377F", "#F09ACB"), "Contenido": P("#A97A0B", "#E6C25A"), "Leadec": P("#A9592C", "#E9A27A"), "Deporte": P("#5B4FB0", "#ABA2EE"), "Música": P("#C2620F", "#F2A866"), "Con mi novia": P("#B8322A", "#F29890"), "Metas": P("#3F8A2D", "#94D485") };
const TINT = { "MAG": P("#BCD4EE", "#22406A"), "Love Moon": P("#EDBFDB", "#55224A"), "Contenido": P("#EBD493", "#4E3E10"), "Leadec": P("#EBC6AD", "#58301A"), "Deporte": P("#CCC6F0", "#342C6E"), "Música": P("#F3C9A0", "#5A3612"), "Con mi novia": P("#EDBDB8", "#5E221D"), "Metas": P("#C2E2B6", "#1F4A17") };
const GROUPS = ["Vencida", "Hoy", "Te espera", "Mañana", "Trabajando", "Para revisar", "En cola", "Ahora", "Solo tú"];
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const text = v => (typeof v === "string" ? v.trim() : "");
const num = v => (typeof v === "number" && isFinite(v) && v >= 0 ? Math.floor(v) : 0);
// Cuántas líneas ocupa un texto: reparte palabras enteras como hace el móvil.
const wrap = (t, z, w, fs) => { const cw = c => (/[A-ZÁÉÍÓÚÑ]/.test(c) ? 0.72 : /[0-9]/.test(c) ? 0.62 : 0.58) * z * fs, ww = x => [...x].reduce((a, c) => a + cw(c), 0); let n = 1, cur = 0; for (const word of String(t).split(/\s+/)) { const x = ww(word), sp = cw(" "); if (cur && cur + sp + x > w) { n++; cur = x; } else cur += (cur ? sp : 0) + x; if (x > w) n += Math.floor(x / w); } return n; };
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));

widget = {
  initialState: { at: 0, hoy: 0, enc: 0, filas: [] }, refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN;
    ctx.state.at = isNaN(at) ? 0 : at;
    ctx.state.hoy = d ? num(d.hoy) : 0;
    ctx.state.enc = d ? num(d.enc) : 0;
    ctx.state.filas = (d && Array.isArray(d.filas) ? d.filas : []).filter(f => f && text(f.t)).slice(0, 14)
      .map(f => ({ t: text(f.t), s: text(f.s), w: text(f.w) }));
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.size, s = ctx.state, n = s.filas.length, E = edge(ctx);
    const wide = f === "wide", small = f === "small", flat = H < 160;
    const age = Math.floor((ctx.now - s.at) / DAY), old = s.at > 0 && age >= 2;
    const hero = W < 150 ? (!s.at ? "Pronto" : s.hoy ? s.hoy + " hoy" : "Al día") : !s.at ? "Llega mañana" : s.hoy ? s.hoy + (s.hoy === 1 ? " para hoy" : " para hoy") : "Todo al día";
    const meta = !s.at ? "El resumen del panel" : (old ? "Hace " + age + " d · " : "") + (s.enc ? s.enc + (s.enc === 1 ? " encargo abierto" : " encargos abiertos") : n + (n === 1 ? " cosa en marcha" : " cosas en marcha"));
    const zh = small || W < 300 ? 20 : 28, zr = f === "large" || (f === "tall" && W >= 200) ? 15 : 13, narrow = W < 200, lh = z => Math.round(z * 1.34);
    const showLabel = !small && H >= (f === "tall" ? 340 : 200), showMeta = !small || H >= 240 || old || !s.at, showRowMeta = !small && !flat && !(f === "tall" && W < 160);
    // La franja de colores: cuánto hay de cada sección.
    const bySec = []; for (const r of s.filas) { const b = bySec.find(x => x.s === r.s); if (b) b.n++; else bySec.push({ s: r.s, n: 1 }); }
    const strip = bySec.length && !flat && !(narrow && f === "tall") ? Row(M.fillMaxWidth().height(small ? 14 : 16), { horizontalArrangement: Arrangement.spacedBy(3) },
      bySec.map(b => Box(M.weight(b.n).fillMaxHeight().background(SEC[b.s] || K.accent, CircleShape)))) : null;
    const head = Column(M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(4) },
      showLabel ? say("Sala del Tiempo", 15, Normal, K.soft, M, { maxLines: 2 }) : null,
      say(hero, zh, Bold, s.hoy ? K.late : K.ink, M, { maxLines: 3 }),
      showMeta ? say(meta, 13, Normal, K.soft, M, { maxLines: 3 }) : null,
      strip ? Spacer(M.height(4)) : null, strip);
    // Filas: el título entero y debajo sección y etiqueta. Las k que caben se reparten la lista por su altura.
    const lw0 = wide ? (W - 2 * E - 16) * 0.64 : W - 2 * E, cols = lw0 >= 420 ? 2 : 1, lw = (lw0 - (cols - 1) * 8) / cols, rw = lw - (narrow ? 16 : 24);
    const lines = t => Math.min(6, wrap(t, zr, rw, ctx.fontScale));
    const ph1 = s.filas.map(r => 22 + (lh(zr) * lines(r.t) + (showRowMeta ? 4 + lh(13) * Math.min(3, wrap((r.s ? r.s + " · " : "") + r.w, 13, rw, 1) ) : 0)) * ctx.fontScale);
    const ph = s.filas.map((r, i) => Math.max(...ph1.slice(i - i % cols, i - i % cols + cols)));
    const headH = wide ? 0 : E + 12 + (showLabel ? lh(15) + 4 : 0) + lh(zh) * Math.min(2, Math.ceil(hero.length * 0.56 * zh / (W - 2 * E))) + (showMeta ? 4 + lh(13) * Math.min(2, Math.ceil(meta.length * 0.56 * 13 / (W - 2 * E))) : 0) + (strip ? 20 : 0) + 14;
    const room = wide ? H - E - 8 : H - headH * ctx.fontScale - 8;
    const rowsH = ph.filter((x, i) => i % cols === 0); let k = 1; while (k < rowsH.length && rowsH.slice(0, k + 1).reduce((a, b) => a + b, 0) <= room) k++;
    const share = rowsH.slice(0, k).reduce((a, b) => a + b, 0);
    const tone = w => (w === "Vencida" ? K.late : w === "Hoy" || w === "Te espera" ? K.accent : K.soft);
    const row = (i, r) => Box(M.fillMaxWidth().fillParentMaxHeight(ph[i] / share).padding({ vertical: 3 }),
      Column(M.fillMaxSize().background(TINT[r.s] || K.box, RoundedCornerShape(12)).padding({ horizontal: narrow ? 8 : 12, vertical: 7 }), { verticalArrangement: Arrangement.spacedBy(4, Alignment.CenterVertically) },
        say(r.t, zr, SemiBold, K.ink, M, { maxLines: 6 }),
        showRowMeta ? say((r.s ? r.s + " · " : "") + r.w, 13, r.w === "Vencida" || r.w === "Te espera" ? SemiBold : Normal, tone(r.w), M, { maxLines: 3 }) : null));
    const list = m => n
      ? LazyVerticalGrid(m, { columns: GridCells.Fixed(cols), horizontalArrangement: Arrangement.spacedBy(8) }, itemsIndexed(s.filas, { key: (i, r) => "f" + i }, row))
      : Box(m.background(K.box, RoundedCornerShape(16)).padding(14), { contentAlignment: Alignment.CenterStart },
        say(s.at ? "Nada pendiente" : "Llega a primera hora", zr, Normal, K.soft, M, { maxLines: 2 }));
    if (small) return Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding(E), { verticalArrangement: Arrangement.spacedBy(6) },
      Text(hero, M.fillMaxWidth(), { fontWeight: Bold, color: s.hoy ? K.late : K.ink, letterSpacing: 0, maxLines: 1, autoSize: TextAutoSize.StepBased({ minFontSize: 15, maxFontSize: 28 }) }),
      say(!s.at ? "Pronto" : old ? "Hace " + age + " d" : n + " en marcha", 13, Normal, K.soft),
      bySec.length ? Row(M.weight(1).fillMaxWidth().padding({ top: 6 }), { horizontalArrangement: Arrangement.spacedBy(4) }, bySec.map(b => Box(M.weight(b.n).fillMaxHeight().background(SEC[b.s] || K.accent, RoundedCornerShape(10))))) : Spacer(M.weight(1))));
    if (wide && flat) return Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { verticalArrangement: Arrangement.Center }, say(hero, 20, Bold, s.hoy ? K.late : K.ink), say(meta, 13, Normal, K.soft)));
    return Surface({ color: K.ground, contentColor: K.ink }, wide
      ? Row(M.fillMaxSize().padding({ start: E, end: E }), { horizontalArrangement: Arrangement.spacedBy(16) },
        Column(M.weight(0.36).fillMaxHeight().padding({ top: E, bottom: E }), head), list(M.weight(0.64).fillMaxHeight().padding({ top: E - 6, bottom: 8 })))
      : Column(M.fillMaxSize().padding({ start: E, end: E, top: E }), head, Spacer(M.height(12)), list(M.weight(1).fillMaxWidth().padding({ bottom: 8 }))));
  },
};
