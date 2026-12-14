// Sala del Tiempo: en qué punto está cada proyecto. Solo texto y colores: una ficha por proyecto con fase, medida, avance, siguiente paso y tus tareas; arriba lo de hoy.
const M = Modifier, P = ColorProvider, { Normal, SemiBold } = FontWeight, DAY = 86400000;
const K = { ground: P("#F6EBDD", "#16142A"), ink: P("#1E1C2B", "#F3EEF8"), soft: P("#4A4558", "#C4BFD3"), accent: P("#4B46A0", "#B9B2F0"), track: P("#E3D5C3", "#34304F"), late: P("#A3261C", "#FF9C8F"), mate: P("#EBDFD0", "#24213A") };
const SEC = { mag: P("#4A86C5", "#7FB0E3"), lovemoon: P("#C2408F", "#E77BBE"), contenido: P("#C99412", "#E8BD4A"), leadec: P("#A9592C", "#D98A5C") };
const TINT = { mag: P("#DCE8F5", "#1E2C44"), lovemoon: P("#F6DDEB", "#3A1E33"), contenido: P("#F3E5BF", "#382E16"), leadec: P("#F2DDCF", "#3A2518") };
const BYNAME = { "MAG": "mag", "Love Moon": "lovemoon", "Contenido": "contenido", "Leadec": "leadec" };
// SYSTEM
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const text = v => (typeof v === "string" ? v.trim() : "");
const num = v => (typeof v === "number" && isFinite(v) ? Math.max(0, Math.round(v)) : 0);
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const ago = n => (n <= 0 ? "hoy" : n === 1 ? "ayer" : "hace " + n + " d");

widget = {
  initialState: { at: 0, hoy: 0, enc: 0, proy: [], filas: [] }, refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN, s = ctx.state;
    s.at = isNaN(at) ? 0 : at;
    s.hoy = d ? num(d.hoy) : 0;
    s.enc = d ? num(d.enc) : 0;
    s.proy = (d && Array.isArray(d.proy) ? d.proy : []).filter(p => p && text(p.n)).slice(0, 6).map(p => ({
      id: text(p.id), n: text(p.n), c: text(p.c), r: text(p.r), m: text(p.m), u: text(p.u), ud: text(p.ud), sig: text(p.sig), pl: text(p.pl),
      p: typeof p.p === "number" && p.p >= 0 && p.p <= 100 ? Math.round(p.p) : -1, ti: num(p.ti) }));
    s.filas = (d && Array.isArray(d.filas) ? d.filas : []).filter(f => f && text(f.t)).slice(0, 12).map(f => ({ t: text(f.t), s: text(f.s), w: text(f.w) }));
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, s = ctx.state, E = edge(ctx), fs = ctx.fontScale, lh = z => Math.round(z * 1.34);
    const lines = (v, z, room, most) => Math.max(1, Math.min(most, Math.ceil(String(v).length * 0.58 * z * fs / Math.max(room, 40))));
    const today = dayOf(ctx.now, ctx.timeZone), age = Math.floor((ctx.now - s.at) / DAY), old = s.at > 0 && age >= 2;
    const urg = s.filas.filter(f => f.w !== "Solo tú"), mine = s.filas.filter(f => f.w === "Solo tú");
    const tuyas = s.proy.reduce((a, p) => a + p.ti, 0) || mine.length;
    // Head: label and one line that counts what is due and what only you can do.
    const narrow = W < 200, low = H < 170;
    const head = !s.at ? "Sin datos aún" : (old ? "Hace " + age + " d · " : "") + (s.hoy ? s.hoy + " para hoy" : "Al día") + (narrow ? "" : " · " + tuyas + (tuyas === 1 ? " tarea tuya" : " tareas tuyas")) + (s.enc && !narrow ? " · " + s.enc + " encargos" : "");
    const lab = old ? (narrow ? "Hace " + age + " d" : "Proyectos · datos de hace " + age + " d") : "Proyectos";
    const hz = narrow ? 20 : 17, hw = W - 2 * E, showLab = false;
    const headH = E + (showLab ? lh(15) * lines(lab, 15, hw, 2) + 2 : 0) + lh(hz) * lines(head, hz, hw, 2) + 8;
    // Cells: 2 columns in a wide, low cell; else 1.
    const cols = W >= 300 && W > H * 1.25 ? 2 : 1, gap = 8, LP = W < 150 ? E : 12, cw = (W - 2 * LP - (cols - 1) * gap) / cols, bare = cw < 120, tw = cw - (bare ? 9 : 16);
    const thin = cw < 170, ttl = p => p.n + (p.c && !thin ? " · " + p.c : "");
    const meta = p => [p.ti ? p.ti + (p.ti === 1 ? " tuya" : " tuyas") : "", p.ud && !isNaN(dayOf(p.ud)) ? "último " + ago(today - dayOf(p.ud)) : ""].filter(Boolean).join(" · ");
    // What a project card says at each level of detail, and its height.
    const parts = (p, lv) => [
      [ttl(p), 15, SemiBold, K.ink, 3],
      lv >= 2 && thin && p.c ? [p.c, 13, SemiBold, K.ink, 3] : null,
      lv >= 1 && p.m ? [p.m, 13, Normal, K.ink, 5] : null,
      lv >= 1 && p.p >= 0 ? ["bar"] : null,
      lv >= 2 && p.pl ? [p.pl, 13, Normal, K.soft, 4] : null,
      lv >= 2 && p.sig ? ["Ahora: " + p.sig, 13, Normal, K.ink, 6] : null,
      lv >= 3 && meta(p) ? [meta(p), 13, Normal, K.soft, 3] : null,
      lv >= 4 && p.u ? ["Último: " + p.u, 13, Normal, K.soft, 4] : null,
      lv >= 4 && p.r ? [p.r, 13, Normal, K.soft, 8] : null,
    ].filter(Boolean);
    const hOf = list => 16 + list.reduce((a, q, i) => a + (i ? 4 : 0) + 2 + (q[0] === "bar" ? 16 : lh(q[1]) * lines(q[0], q[1], tw, q[4])), 0) * fs;
    const fila = f => [[f.t, thin ? 13 : 15, SemiBold, K.ink, 5], [f.w + (f.s ? " · " + f.s : ""), 13, Normal, /Vencida|Revisa/.test(f.w) ? K.late : K.soft, 3]];
    // Rows: dated things first, then the projects, then what only you can do.
    const cells = lv => [...urg.map(f => ({ k: "f", f, q: fila(f) })), ...s.proy.map(p => ({ k: "p", p, q: parts(p, lv) })), ...mine.map(f => ({ k: "m", f, q: fila(f) }))];
    const rowsOf = lv => { const c = cells(lv), r = []; for (let i = 0; i < c.length; i += cols) { const g = c.slice(i, i + cols); r.push({ g, lv, h: Math.max(...g.map(x => hOf(x.q))) }); } return r; };
    const room = H - headH - 12, core = Math.ceil((urg.length + s.proy.length) / cols);
    const sum = r => r.reduce((a, x) => a + x.h, 0), fitN = r => { let n = 0, t = 0; while (n < r.length && t + r[n].h <= room) t += r[n++].h; return Math.max(1, n); };
    // Detail: the most that lets every project show whole.
    let lv = 4; while (lv > 0 && fitN(rowsOf(lv)) < core) lv--;
    const rows = rowsOf(lv);
    let k = Math.min(core, fitN(rows));
    // Room left over goes to more detail, one step at a time for each project that shows, never to empty space.
    const lift = (r, to) => { const g = r.g.map(x => (x.k === "p" ? { ...x, q: parts(x.p, to) } : x)); return { g, lv: to, h: Math.max(...g.map(x => hOf(x.q))) }; };
    for (let to = lv + 1; to <= 4; to++) for (let i = 0; i < k; i++) { if (rows[i].lv !== to - 1) continue; const r = lift(rows[i], to); if (sum(rows.slice(0, k)) - rows[i].h + r.h <= room) rows[i] = r; }
    while (k < rows.length && sum(rows.slice(0, k + 1)) <= room) k++;
    k = Math.max(k, Math.min(1, rows.length));
    const share = sum(rows.slice(0, k));
    const bar = (p, color) => Row(M.fillMaxWidth().height(16), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(8) },
      LinearProgressIndicator(M.weight(1).height(6), { progress: p.p / 100, color, trackColor: K.track }),
      say(p.p + "%", 13, SemiBold, K.ink));
    const cell = x => {
      const id = x.k === "p" ? x.p.id : BYNAME[x.f.s], color = SEC[id] ?? K.accent;
      const body = Column(bare ? M.weight(1) : M.fillMaxWidth(), { verticalArrangement: Arrangement.spacedBy(4) },
        ...x.q.map(q => q[0] === "bar" ? bar(x.p, color) : say(q[0], q[1], q[2], q[3], M, { maxLines: q[4] })));
      return bare
        ? Row(M.weight(1).fillMaxHeight().padding({ vertical: 2 }), { verticalAlignment: Alignment.CenterVertically }, Box(M.width(3).fillMaxHeight().background(color, RoundedCornerShape(2))), Spacer(M.width(6)), body)
        : Box(M.weight(1).fillMaxHeight().padding({ vertical: 2 }).background(x.k === "p" ? TINT[id] ?? K.mate : K.mate, RoundedCornerShape(12)).padding({ horizontal: 8, vertical: 6 }), { contentAlignment: Alignment.CenterStart }, body);
    };
    const row = (i, r) => Row(M.fillMaxWidth().fillParentMaxHeight(r.h / share), { horizontalArrangement: Arrangement.spacedBy(gap) },
      ...r.g.map(cell), ...(r.g.length < cols ? [Spacer(M.weight(cols - r.g.length))] : []));
    const lead = Column(M.padding({ horizontal: E, top: E, bottom: 8 }),
      showLab ? say(lab, 15, Normal, old ? K.late : K.soft, M.padding({ bottom: 2 }), { maxLines: 2 }) : null,
      say(head, hz, FontWeight.Bold, K.ink, M, { maxLines: 2 }));
    const list = rows.length
      ? LazyColumn(M.weight(1).fillMaxWidth().padding({ horizontal: LP, bottom: 12 }), itemsIndexed(rows, { key: i => "r" + i }, row))
      : Box(M.weight(1).fillMaxWidth().padding({ horizontal: E, bottom: E }), { contentAlignment: Alignment.CenterStart }, say(s.at ? "Nada pendiente" : "Llega mañana a las 6:52", 15, Normal, K.soft, M, { maxLines: 2 }));
    return Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize(), lead, list));
  },
};
