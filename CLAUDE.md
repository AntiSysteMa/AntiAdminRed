# AntiAdminRed — centro de mando de contenido de Alex

Este repo es desde donde Alex gestiona su contenido de redes con Claude. Aquí viven
las skills, el contexto y las piezas en curso. **El repo de negocio es
`AntiSysteMa/mag-industries`**: su `CLAUDE.md` manda sobre todo lo que se publique
(redacción, divulgación, figuras y vídeo, storytelling). Si una regla de aquí
choca con aquella, gana la de `mag-industries`.

## Situación de Alex (dic-2026) — leer antes que nada

- **Trabajo principal:** contratado por **Leadec** (servicios industriales, trabajan
  con SolidWorks). MAG INDUSTRIES pasa a ser proyecto de tiempo libre.
- **Lo que vende MAG:** diseño y programación CAM con software especializado
  (mecanizado de madera, metal y plástico, láser, impresión 3D, documentación,
  automatización). **No fabrica ni tiene máquinas.** El contenido no debe dar a
  entender lo contrario.
- **Tres frentes, por orden de tiempo disponible:** 1) Leadec (horario laboral),
  2) contenido de ingeniería para monetizar (stock de 6 vídeos antes de publicar:
  1 rodete hecho; 2 matriz de extrusión, 3 cigüeñal, 4 molde, 5 implante, 6 blisk),
  3) MAG como consultora (propuesta comercial cerrada, sin clientes activos).
- **App de documentación:** repo `AntiSysteMa/Mag-DocumentsAPP` (Streamlit + Node
  `docx`, Supabase). Idea en estudio: espacios de trabajo conmutables
  (MAG / Leadec / Contenido). **Datos de Leadec fuera de servicios personales**
  (Supabase, GitHub, IA en la nube) hasta que Leadec lo autorice por escrito.
- **Panel personal «Sala del Tiempo» (sustituye a Notion desde el 13-dic-2026):**
  https://claude.ai/artifact/DwdWnBRwBDwiZFUbAzyEh3 · código en `panel/centro-de-mando.html`.
  **Siete secciones, en este orden** (Alex lo fijó así): **Proyectos** (la principal: MAG
  Industries, Love Moon y Contenido juntos en una ventana que se desliza; al elegir uno se
  ve su estado, tareas y notas), **Leadec** (sola: tablero de trabajos Por hacer / En curso /
  Entregado con horas estimadas y reales, y notas de método; solo títulos genéricos),
  **Deporte y cuidado** (sueño, calorías, peso, entreno, rutina, recetas), **Música y
  entretenimiento** (canciones y covers por fases, series y anime por episodios, películas
  por ver y vistas con nota, pasatiempos),
  **Con mi novia** (planes y fechas; conexión con Love Moon pendiente de diseño y de su
  permiso), **Metas** (siete esferas; metas con objetivo en € y ahorrado) y **Mi tiempo**
  (semana dibujada con la jornada fija L-V 7-13 y 14-18, comida 13-14, y las horas libres
  de cada día). No añadir pestañas ni separar lo que va junto sin que Alex lo pida.
  **Pantalla de inicio (v6, 13-dic-2026):** arriba el carrusel de los tres proyectos (no gira
  solo: se mueve con flechas, puntos o teclado); debajo, «cómo va» el proyecto elegido en
  gráfico (resumen y cifras, la ruta hecho → ahora → después, «solo puedes hacerlo tú»,
  «para pensar» y tiempo dedicado, o la escalera de los seis vídeos en Contenido); y al final
  las otras seis secciones como mosaicos grandes que se abren al tocarlos. No hay pestañas
  arriba. «Personalizar» cambia tamaño (normal, ancho, grande), orden, color e imagen de
  cada mosaico. **Diseño v9 (13-dic-2026):** el estilo de la v7 (Bungee + Rubik,
  ilustraciones animadas, carrusel) con colores sacados de las dos referencias de Alex.
  Alex rechazó el cuaderno de tinta de la v8: solo quería cambiar colores. Fondo crema
  `#F6EBDD` (noche `#12111F`), texto `#1E1C2B`, acento índigo de la chaqueta `#4B46A0`→`#6E5BBF`
  (elegido por Alex en lugar del azul), dorado del pelo y rojo de la hebilla de detalle.
  Colores de sección validados: leadec `#A9592C`, mag `#4A86C5`, musica `#E07A1A`, lovemoon
  `#C2408F`, contenido `#C99412`, pareja `#B8322A`, metas `#4FA03A`, deporte `#5B4FB0`.
  **Imágenes (14-dic-2026):** las de Alex van tal cual en `config/imagenes` (MAG, Deporte,
  Leadec, Love Moon, Música, Con mi novia, Metas, Mi tiempo, Contenido). Se
  muestran enteras en recuadros altos. Desde el 14-dic cada una es un vídeo en bucle de 5 s
  hecho con HyperFrames (`{id, tipo:"video", poster}`; código en `panel/animaciones/`, sin
  medios en git). Prompts en `panel/prompts-imagenes.md` y en el
  «Taller de imagen»: cada uno completo, listo para pegar, y con su animación.
  **Versión 17 (14-dic-2026), tras la crítica completa; el detalle está en
  `panel/analisis-calidad.md`:**
  - En la cabecera: «Para hoy» (lo que vence hoy, lo vencido y lo de mañana) y el menú …
    (apuntar, copia de seguridad en JSON, pausar animaciones, personalizar, atajos).
  - Botón flotante «+ Apuntar» (tecla N) para notas, tareas o tiempo.
  - Cada registro se edita en su propia hoja. Cualquier borrado o cambio se puede deshacer
    (aviso de 8 s o Ctrl/Cmd+Z). Protección contra el doble toque.
  - Mi tiempo navega por semanas y Deporte por días. A las series se les puede quitar un
    episodio (−1).
  - Los vídeos son de la segunda versión del motor y solo se reproducen cuando están a la
    vista.
  - Preferencias guardadas en el navegador: `st-cap` (borrador), `st-anim` (pausa) y
    `st-sel` (proyecto elegido).
  - Para regenerar una animación: `panel/animaciones/LEEME.md`.
  **Versión 18 (14-dic-2026), estudio en `panel/estudio-claude-code.md`:**
  - Todo se desliza: el carrusel con dedo o ratón, las secciones a izquierda y derecha (también
    trackpad y ← →), las filas a la derecha para «hecho» y a la izquierda para borrar, y las hojas
    hacia abajo para cerrarlas. Los botones siguen.
  - Encargos a Claude Code: cada sección (menos Leadec, nunca) abre sesiones en su repositorio
    y se sigue la conversación desde el panel. Si la página no puede usar el conector, el
    encargo queda en la cola (`encargos/*`, estado `pendiente`): al ver uno así, lánzalo con
    create_session y guarda su id en `sesion`. Repos y entornos en `config/claude`.
  - Móvil y escritorio (v18.1): panel fijado en la barra de claude.ai; se instala como app de
    escritorio (bandeja, avisos, atajo Alt+Shift+N); widget de Android
    https://claude.ai/artifact/GEjbXevJakriTf3CVQdwqZ (código en `panel/widget-android/`),
    rellenado cada mañana por la tarea programada «Sala del Tiempo · ronda de mañana».
  **Versión 19 (14-dic-2026), gestión directa:** botón de voz (dictado en vivo; en Android, el
  micrófono del teclado), atajos de dos toques por sección, encargos `propuesto` con
  Aprobar/Descartar y el **director** (dentro de la ronda de las 6:23 y en la tarea «Sala del
  Tiempo · director», 13:47 y 20:47 de Madrid): lanza los pendientes, cierra los terminados, convierte `siguiente` en
  propuestas y escribe `config/claude.director`. Ramas sí, PR nunca sin Alex. Detalle en
  `panel/estudio-claude-code.md` §10.
  **Versión 20 (14-dic-2026), contenido diario:** en Contenido, tarjeta «Hoy, para el
  contenido» (misión de `estado/contenido.hoy`, botón «Hecho»), racha de días con avance
  (`estado/contenido.dias` + tiempo de contenido + respuestas), «Responder» en cada pregunta
  de los guiones (por voz o texto, a `guiones/vN.respuestas[{p,t,f,integrada}]`) y «Lo que
  vamos aprendiendo» (`estado/contenido.aprendido[{f,t}]`). La tarea «Contenido: paso del
  día» (6:23 de Madrid, cada día) integra las respuestas en los guiones (rama
  `claude/guiones-stock-2-6`, recreada el 15-dic con el trabajo de esa noche tras fusionarse
  la primera versión en main), sube peldaños, deja la misión y los domingos hace la revisión
  semanal. Límites y proceso para Alex: `contenido/LIMITES-Y-PROCESO.md`.
- **Gustos de diseño de Alex (aprendidos de sus imágenes finales; mis primeros prompts no le
  gustaron):** vertical 3:4 en dos familias: lámina sobre papel crema de acuarela (MAG, Leadec, Metas, Música,
  Love Moon, Contenido) y anime a todo color con paisaje épico (Deporte, Mi tiempo); tinta + acuarela con salpicaduras
  y anotaciones de plano (cotas, ejes, globos vacíos) incluso en temas no técnicos; el motivo
  dentro de su mundo (planta de coches, montaña, avión), no suelto en el vacío; imágenes
  densas y ricas, cada una en el color de su sección; anime de acción y rock como referencias
  personales; texto y logos cuando identifican; lo personal con fotos reales. Love Moon es la
  excepción minimalista. En los prompts nunca nombrar ni describir personajes con derechos:
  Alex adjunta su imagen como referencia. En animaciones, cámara quieta, bucle de 5 s, texto
  y caras de fotos reales quietos.
  Base de datos: `items/*` (area: leadec, mag, lovemoon, contenido, deporte, musica, pareja,
  metas; titulo, fecha, estado, creado y, según tipo: tarea; trabajo `entrega`, `entregado`,
  `h_est`, `h_real`; rutina `dia` 0-6; proyecto `fase` 0-4, `clase`, `con`; serie `clase`,
  `total`, `visto`; película `anio`, `nota`, `visto_el`, `valoracion` 0-5; plan; fecha (se repite cada año); meta `objetivo`, `ahorrado`,
  `progreso`), `salud/<fecha>` (sueno, kcal, peso, entreno, nota), `recetas/*` (nombre, kcal,
  nota), `estado/<sección>` (resumen, siguiente[], de_ti[], pensar[], ultimo, fecha_ultimo,
  historial[{t,f}], actualizado, fuente), `config/inicio` (orden, tam, color de los
  mosaicos), `config/imagenes` ({sección: id del archivo, o {id, tipo:"video", poster}}) e
  `inspiracion/*` (lo que sube Alex), `guiones/v1..v6` (peldaño 0-6, gancho, huecos, `eval`
  {nicho, gancho, retencion, fuente, notas}, `metricas`), `tiempo/*` (fecha, inicio,
  minutos, cat, act, momento, tipo Hecho/Plan), `ideas/*` (texto, area o frente, estado,
  origen, creado) `encargos/*` (area, texto, detalles, repo, prompt, origen, estado propuesto/pendiente/enviado/en central/esperando/error/hecho, sesion, via, resumen, rama, siguiente, propuesta_creada), `config/claude` (repos por sección, envs, env_default, central) y `config/general` (jornada, `dormir` —si falta, el panel supone las
  23:00—, sueno_obj, objetivos semanales; `kcal_obj` solo si Alex lo pone). Cuando Alex
  dicte tiempo o ideas en el chat, se escriben ahí con ArtifactData. Notion ya no se usa
  (sus bases siguen existiendo pero no se actualizan).
- **Herramientas de análisis (consulta abierta, 13-dic-2026):** NexLev (unos 42 €/mes,
  solo YouTube) descartado por precio de momento; vidIQ conectado pero en pausa. Alex
  quiere reevaluar más adelante y buscar alternativas gratuitas u open source
  (bangermap-mcp, Creator Research MCP, TubeLab, Viral Outliers). Notas de evaluación
  solo con datos de una herramienta, nunca estimadas a ojo.
- **Guiones del stock (17-dic-2026):** vídeos 2-6 con investigación aprobada e **historia
  preaprobada** (peldaño 1), en la rama `claude/guiones-stock-2-6` de `mag-industries`, sin fusionar
  en main. Enfoques: 2 rascacielos → perfilería → matriz; 3 transición avión → coche del cigüeñal;
  4 molde de fibra del jacuzzi y series; 5 histórico, del reloj suizo al implante (torbellino
  protagonista); 6 histórico, del álabe encajado al blisk, con ensayos. Investigaciones en
  `docs/referencias/*-realismo*.md`. Falta pulir guiones (mejoras de Alex en el 2; datos de
  resultados y llamada a la acción en el 3) antes del peldaño 2. Revisión en la «Mesa de revisión
  de contenido» (https://claude.ai/artifact/Y32Sxv4K7dq8A22FgRrssu). Figuras y el borrador
  `video/matriz-extrusion/` siguen sin aprobar.
  **Fotogramas (17-dic-2026):** todo el lote en un solo documento, «Lote de vídeos 2-6 · Guiones, investigación
  y fotogramas» (Drive, https://docs.google.com/document/d/1OjDKj_5EIPyCB2f7CTVWepxNNnjDa8vw6LBRZ9gUEmY), con copia
  generada en `docs/referencias-visuales/lote-2-6.md` de mag-industries: un prompt de inicio y otro de final por
  momento para Nano Banana (168 en total). Nada de documentos sueltos por vídeo. Los planos donde salía Alex
  grabado son simulaciones: los modelos y programas de las empresas son confidenciales.
  **Estilo de la casa (17-dic-2026, tras la queja de Alex):** los 168 prompts siguen el estilo del vídeo 1
  (plantilla 3D `video/escena3d`: navy, aluminio espejo, máquinas sin marca, oro/rojo/verde con significado,
  secciones con rayado, sin personas); las escenas históricas son reconstrucciones 3D de época. Los prompts
  sirven para aprobar el aspecto antes de construir; el vídeo se hace con la plantilla 3D + Hyperframes.
  Stock de máquinas (hechas y por hacer, nada construido) en `video/escena3d/STOCK-MAQUINAS.md`. Pedido a la
  sesión del PC: fotogramas de referencia del vídeo 1 en `civic-turbo\referencia-estilo\` e informe en la
  rama local `claude/referencia-estilo-v1` (push pendiente de Alex).
  **Decisiones de Alex (17-dic):** simulaciones sí (2.6 y 3.11), molde hembra, fotos reales de época las adjunta él;
  «primero creamos y mejoramos la infraestructura». Hecho: banco de pruebas por máquina (`--stock` en
  `boceto.sh`/`renderizar.mjs`, funciona sin GPU en la nube) y **torno suizo v0** (`lib/suizo.js`, `stock/suizo/`) en la
  rama `claude/stock-maquinas` de mag-industries. Siguen la célula del cigüeñal y la prensa con matriz.
  **Borradores v1 (20-dic-2026):** Alex renderizó en su PC los vídeos 2-6 (rama local `claude/videos-stock-2-6`, sin
  push), le gustaron y pidió iterar. Revisión fotograma a fotograma, con fallos globales, mejoras por vídeo y decisiones
  pendientes, en `docs/carpeta-local/REVISION-V1-LOTE-2-6.md` (`claude/stock-maquinas`), enviada a la sesión del PC. Lo
  más grave: la matriz del 2 tiene que ser de puente (hueca), y el final debe centrarse en el perfil, no en el acero.
  **Decisiones de Alex (20-dic):** final del 2 «…Su cara, aluminio extruido. Y la forma de ese aluminio la decide una pieza
  que casi nadie conoce»; frase de la matriz hueca aprobada; **ningún vídeo termina en «ese es mi trabajo»**; **cada paso
  explica su porqué, qué mejora o un dato histórico**; las máquinas de todos los vídeos al detalle; vídeo 4 solo con cifras
  de moldes y jacuzzi premium (rectangular, 5-6 plazas, tumbona, hidromasaje, LED); escenas de época al final, con sus
  fotos. Fichas de máquinas y porqués en `docs/carpeta-local/ESPECIFICACION-V2-LOTE-2-6.md`. Push de
  `claude/videos-stock-2-6` autorizado (sin PR). **Bitácora compartida entre sesiones:** `docs/carpeta-local/BITACORA.md`
  (`claude/stock-maquinas`): léela al empezar y añade una línea por avance.
- **Estado del stock (27-dic-2026, noche):** vídeos 2-6 **definitivos aprobados** (peldaño 5); el 1, rehecho, espera visto
  bueno y tiene dos cifras sin confirmar. Textos de los seis aprobados; frases de portada elegidas, imágenes sin aprobar.
  «Jacuzzi» se queda en voz, portada y texto del 4 (Alex, 27-dic). Nada publicado. Todo en el **PR #44** de mag-industries
  (rama `claude/videos-stock-2-6`, sin fusionar: hasta entonces se lee esa rama, no main). Documentos que mandan:
  `docs/MANTENIMIENTO.md` (reparto propuesto por el PC, sin decidir por Alex: esta sesión, como «Instagram agent skill»,
  lleva `docs/INSTAGRAM.md`, la skill `mag-linkedin`, los textos de publicación y el futuro registro de lo publicado),
  `docs/METODO-VIDEOS.md` y `docs/guiones/stock/TEXTOS-PUBLICACION.md`. Alineado el 27-dic en la rama
  `claude/instagram-docs-27dic` y en `.claude/instagram/contexto.md`. Después, Alex pondrá al día las referencias y la web
  con prompts que prepara en otro chat.
- **Orden entre sesiones (16-dic-2026):** solo esta conversación con Alex le pide fusiones o PR;
  la sesión del PC, las rutinas y los encargos dejan ramas y lo apuntan. Reglas en
  `docs/ORGANIZACION-CARPETA-LOCAL.md` §6.1 de mag-industries. `IDEAS.md` y las guías de texto de
  la carpeta van a `docs/carpeta-local/`; las imágenes de referencia a Drive, carpeta «MAG ·
  referencias de vídeo» (https://drive.google.com/drive/folders/1qaFC_JoeaItBPbXm0MV0ghpLt6I0aI09).
  Prompt para abrir sesión en la carpeta: `contenido/PROMPT-SESION-CARPETA-VIDEO.md`.
- **Fuente de verdad de Contenido (27-dic-2026, tras la queja de Alex):** la sesión del PC va por delante de GitHub
  (no sube nada desde el 20-dic) y el panel se quedaba en la v3 y en los peldaños 0-1. Desde ahora la sesión del PC escribe
  `estado/contenido` con `fuente "pc"` y `pc_actualizado` al cerrar cada avance, y cambia `guiones/vN.peldano` solo con la
  aprobación de Alex en su chat; si no puede escribir en el panel, deja `docs/carpeta-local/ESTADO-PC.md`. Antes de tocar
  `estado/contenido` o los guiones desde la nube o una rutina, se lee esa sesión (get_session y sus últimos mensajes propios,
  sin los de subagentes) y lo que escribió; nunca se pisa un resumen, `siguiente` u `hoy` de `fuente "pc"` con datos de
  GitHub más viejos, y la misión del día sale de las preguntas del PC, no de huecos antiguos de los guiones.
- **Lote semanal de contenido:** pausado por decisión de Alex el 15-dic-2026. No se borra
  ni se reactiva sin que él lo pida.
- **App:** rama `claude/espacios-de-trabajo` de Mag-DocumentsAPP con los espacios
  MAG / Leadec / Contenido / Mi tiempo. Falta el token de Notion en sus secretos.
- **Collage `contenido/collage-ia-cadcam`:** prueba técnica del flujo de collage.
  Su metáfora (lote inspeccionado) es de fabricación, no del servicio de MAG: no
  publicar en `mag.industries` sin replantearlo.

## Al empezar una sesión

1. Comprueba qué hay en la máquina: las sesiones en la nube cambian de contenedor
   y solo sobrevive lo que está subido a GitHub. Lo instalado a mano (Inkscape,
   librsvg) se pierde.
2. Si la tarea toca marca, vídeo o reglas de contenido, añade `mag-industries` a
   la sesión y clónalo. Lee su `CLAUDE.md` y `PROJECT_STATE.md`.
3. Lee `.claude/instagram/contexto.md` (cuentas, pilares, voz pendiente).
4. Lee el panel «Sala del Tiempo» (ArtifactData: `ideas`, `items`, `guiones`) para ver
   ideas, tareas y estado de los vídeos.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Contexto de cuentas, pilares y voz | `.claude/instagram/contexto.md` |
| Plantilla del perfil de voz (pendiente) | `.claude/instagram/voice.template.md` |
| Skills de Instagram (`/ig-reel`, `/ig-caption`…) | `.claude/skills/ig-*` |
| Vídeo desde HTML (Hyperframes) | `.claude/skills/hyperframes*`, `media-use`, etc. |
| Collage con material de archivo abierto | `.claude/skills/collage-design` |
| Piezas en curso | `contenido/<pieza>/` (brief, fuentes, script, salida) |
| Ideas, tareas, tiempo y vídeos | Panel «Sala del Tiempo» (artifact) |
| Prompts de imagen y animación del panel | `panel/prompts-imagenes.md` |
| Análisis de calidad del panel (v17) | `panel/analisis-calidad.md` |
| Estudio de gestos y encargos a Claude Code (v18) | `panel/estudio-claude-code.md` |
| Código de las animaciones del panel | `panel/animaciones/` (guía en `LEEME.md`) |
| Estado de cada proyecto (copia) | `ESTADO-PROYECTOS.md` |
| Vídeos, figuras y plantilla 3D de MAG | repo `mag-industries`: `video/`, `figuras/`, `sim/` |

## Conexiones

| Conexión | Estado | Para qué |
|---|---|---|
| GitHub `AntiAdminRed` | Activa, con escritura | Este repo |
| GitHub `mag-industries` | Se añade por sesión | Marca, reglas, vídeos, simulaciones |
| Notion | Activa, en desuso desde el 13-dic | Sustituida por el panel |
| Google Drive, Gmail | Activas | Leer archivos y correo |
| Canva | Activa | Diseños y plantillas |
| Supabase, Vercel | Activas | Web y leads de MAG |
| vidIQ | Requiere autorizar el plugin | Analítica de Instagram/YouTube, publicar reels |
| Instagram directo | No conectado | Se haría con vidIQ, Buzzfy o Windsor.ai |
| Google Calendar, Slack | Conectadas en claude.ai, no cargadas aquí | Activarlas en los permisos del conector |
| WhatsApp | Descartado por ahora (coste de API) | Sustituido por el chat con Claude + panel |

## Reglas de trabajo

- **⛔ Máxima prioridad (17-dic-2026): el diseño 3D, el modelado de máquinas y piezas, los renders (también las
  hojas de prueba) y la creación de vídeo se hacen SOLO en el PC de Alex.** Se trabaja en la carpeta `VIDEOS REDES
  SOCIALES`, desde la sesión «MAG Industries GPU rendering setup», con su GPU. La nube, las rutinas y los subagentes
  no diseñan ni renderizan: investigan, escriben y le dejan el encargo a esa sesión (por send_message y con un archivo
  en el repo; el del stock está en `docs/carpeta-local/ENCARGO-STOCK-MAQUINAS-PC.md` de mag-industries). Si el PC está
  apagado, se espera.
- **⛔ Escalera de vídeo obligatoria (16-dic-2026, tras un error real).** Ningún peldaño
  (investigación de realismo → historia y guion → referencia real → fotos clave → previa →
  render) sin el visto bueno explícito de Alex al anterior. Si falta contexto (su carpeta
  local, referencias, cómo se hace la pieza en la realidad), se para y se le pregunta. Nada
  de figuras ni renders por adelantado, ni siquiera con «trabaja libremente». Texto completo:
  regla ⛔ al principio del `CLAUDE.md` de `mag-industries`.
- **Carpeta local de vídeo:** `Desktop\Claude COWORK\VIDEOS REDES SOCIALES\` en el PC de
  Alex (Windows). Las sesiones en la nube no pueden abrirla directamente. Se trabaja a través de
  una sesión de Claude Code en esa carpeta con Remote Control (hoy «MAG Industries GPU rendering
  setup», id en `config/claude.pc` del panel): la nube le escribe con send_message (autorizado
  por Alex el 16-dic) y puede crear otra sesión allí cuando haga falta. Esa sesión no puede
  contestar por mensaje ni subir lo que pida otra sesión: deja un archivo y Alex aprueba el push.
  Si el PC está apagado, se avisa y se sigue con lo demás. Reparto completo:
  `docs/ORGANIZACION-CARPETA-LOCAL.md` §6 e informe `docs/carpeta-local/` de mag-industries.
- **Nada se publica solo.** Claude prepara; Alex revisa y publica.
- **Nada inventado.** Cifras, casos y fechas, verificables y con fuente.
- **Ningún software CAD/CAM nombrado ni reconocible.** Los controles de máquina sí.
- **Voz:** hasta que Alex valide un texto propio, todo lo redactado en su voz es
  una reconstrucción y se dice al entregarlo.
- **Imágenes:** material real con licencia abierta o aportado por Alex. Si una
  pieza usa IA generativa, se dice.
- **Cada pieza en su carpeta** de `contenido/`, con su brief y sus fuentes, subida
  al terminar para que no se pierda al cambiar de máquina.
- **Credenciales:** nunca en el chat ni en el repo.
