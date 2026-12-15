# Estudio: panel deslizable y encargos a Claude Code (v18, 14-dic-2026)

Qué se ha construido, cómo funciona por dentro, qué cuesta, qué límites tiene y qué falta
comprobar con uso real. Escrito para decidir con datos, no para vender la idea.

## 1. Qué cambia para ti

**Todo se desliza, sin depender de botones:**

| Dónde | Gesto | Qué hace |
|---|---|---|
| Carrusel de proyectos | Dedo o arrastre con ratón | Pasa de proyecto. Un gesto rápido avanza uno; el ajuste a la tarjeta es nativo del navegador |
| Cualquier sección | Deslizar a izquierda o derecha | Va a la sección siguiente o anterior (orden: MAG → Love Moon → Contenido → tus mosaicos). Una pastilla anuncia a dónde vas antes de soltar |
| Trackpad | Desplazamiento horizontal con dos dedos | Igual que lo anterior |
| Teclado | ← → | Igual que lo anterior (no actúa si escribes en un campo) |
| Filas (tareas, pasos, ideas, encargos…) | Deslizar a la derecha | Hecho / A la ruta |
| Filas | Deslizar a la izquierda | Borrar, con «Deshacer» durante 8 s |
| Hojas (editar, apuntar, chat) | Arrastrar hacia abajo desde el asa | Cerrar |

Los botones siguen ahí: el gesto es un atajo, no la única vía (accesibilidad y ratón).

**Cada proyecto habla con su repositorio.** En MAG, Love Moon, Contenido, Deporte, Música,
Con mi novia, Metas y Mi tiempo hay una tarjeta «Con Claude Code» y un botón ✦ en cada tarea
y en cada paso de la ruta. Escribes qué quieres, eliges repositorio (ya viene puesto) y pulsas
«Enviar a Claude». También desde «+ Apuntar» → «Para Claude».

| Sección | Repositorio por defecto |
|---|---|
| MAG Industries | AntiSysteMa/mag-industries |
| Love Moon | AntiSysteMa/Love-moon (entorno «Love-moon») |
| Contenido y el resto | AntiSysteMa/AntiAdminRed |
| **Leadec** | **Ninguno, a propósito** (regla: datos de Leadec fuera de servicios personales) |

Se cambian sin tocar código en `config/claude` (ver §6).

## 2. Cómo funciona por dentro

```
Panel (artifact)                     claude.ai                       Nube de Claude Code
──────────────────                   ─────────                       ───────────────────
1. guarda encargos/<id>  ──db──▶  base de datos del panel
2. create_session ───────mcp──▶  conector «Claude Code Remote» ──▶  sesión nueva con el repo
3. guarda el id de sesión ─db─▶  encargos/<id>.sesion
4. get_session / list_events ◀──────────────────────────────────  estado y mensajes
5. send_message (responder) ───────────────────────────────────▶  la sesión sigue
6. la sesión escribe encargos/<id> = hecho  ◀── ArtifactData ───  al terminar (si puede)
```

- El panel llama al conector **con tus credenciales**, como tú. No guarda tokens.
- Cada encargo lleva un mensaje completo: qué hacer, tus detalles, el estado del proyecto
  sacado del panel (resumen, siguiente paso, lo que solo puedes hacer tú) y las reglas:
  seguir el `CLAUDE.md` del repo, rama nueva, sin PR ni publicar, preguntar antes que inventar.
  Lo ves antes de enviarlo en «Ver el mensaje».
- El chat del panel muestra solo texto (tus mensajes, respuestas de Claude y el cierre de
  cada turno). Todo se pinta como texto plano: lo que venga de una sesión no puede inyectar
  nada en la página.

### Tres niveles, de mejor a peor

1. **Directo**: el conector expone `create_session` a la página → sesión nueva en segundos.
2. **Central**: solo hay `send_message` → el encargo va a una sesión tuya fija que lo lanza
   (hay que poner su id en `config/claude.central`).
3. **Cola**: sin conector (app que no lo permite, permiso denegado, conector caído) → el
   encargo se guarda igual. Desde claude.ai pulsas «Enviar ahora», o «Copiar» y lo pegas en
   Claude Code, o le dices a cualquier Claude «revisa los encargos del panel».

El panel detecta solo en qué nivel está (`listTools` + estado del permiso) y lo dice en la
tarjeta y en «… → Claude Code: encargos y sesiones», con un diagnóstico.

## 3. Rendimiento y consumo

| Acción | Coste real |
|---|---|
| Gestos | Cero red. Transformaciones CSS en el hilo de composición; sin librerías |
| Abrir el panel | +1 `listTools` y 1 lectura de permiso. Sin llamadas si no hay encargos abiertos |
| Estado de encargos abiertos | `get_session` por sesión, como mucho 6, una vez cada 45 s por sesión, solo con la pestaña visible |
| Chat abierto | `list_events` + `get_session` cada 20 s mientras la sesión trabaja; se para cuando termina |
| Cada encargo | Una sesión de Claude Code: consume de tu plan igual que si la abrieras en claude.ai/code |

Lo caro no es el panel, son las sesiones. Recomendación: encargos concretos y acotados
(«añade X en Y»), no «mejora la web». Una sesión por tema; para seguir, responde en el chat
o elige «Seguir en la sesión abierta» en vez de abrir otra.

## 4. Lo que no está comprobado todavía (honesto)

- **Qué herramientas del conector ve la página.** Esta sesión sí tiene `create_session` y
  compañía, pero claude.ai puede dar a una página menos herramientas («a menudo solo las de
  tareas programadas»). Si falta `create_session`, el panel baja solo a «central» o «cola».
  Se sabe al pulsar «Conectar» la primera vez.
- **Forma de la respuesta de `create_session`.** Las de `get_session`, `list_sessions` y
  `list_events` salen de llamadas reales; la de crear sesión no se ha observado. El panel
  busca cualquier `session_…` en la respuesta, así que debería valer, pero hay que verlo.
- **Que la sesión nueva pueda escribir en el panel.** Depende de que esa sesión tenga
  ArtifactData. Si no, el encargo se queda en «Para revisar» y el resumen está en el chat;
  el mensaje ya le pide que lo diga así.
- **Gestos en iPhone real.** Probados con emulación táctil (Chromium) y ratón; falta Safari
  de verdad, sobre todo el gesto de «atrás» del borde de la pantalla, que puede competir con
  deslizar a la derecha si empiezas pegado al borde.

## 5. Seguridad

- Leadec no tiene tarjeta, botón ni opción en «Para Claude». No hay forma de mandar nada de
  Leadec a la nube desde el panel.
- El panel no guarda ni ve credenciales; el conector usa las tuyas y claude.ai pide permiso.
- Nada se publica solo: el mensaje prohíbe PR y publicaciones sin tu orden.
- El texto que llega de las sesiones se trata como dato (escapado), nunca como HTML.

## 6. Configuración (`config/claude`)

```json
{
  "repos": {"mag": "AntiSysteMa/mag-industries", "lovemoon": "AntiSysteMa/Love-moon",
            "contenido": "AntiSysteMa/AntiAdminRed", "...": "..."},
  "envs": {"AntiSysteMa/Love-moon": "env_01SLWptfCybgD1pPxjpw2DBo"},
  "env_default": "env_01BamgbNpkipcpTXXHao1p9z",
  "central": ""
}
```

Cada encargo queda en `encargos/<id>`: `area, texto, detalles, repo, prompt, origen
{coll,id}, estado (pendiente · enviado · en central · error · hecho), sesion, via, creado,
enviado, error, resumen, rama`.

## 7. Opciones siguientes (no hechas, para decidir)

1. **Tarea programada que vacía la cola** (cada mañana, por ejemplo): lanza los encargos en
   «pendiente» que no se pudieron enviar. Útil si la página resulta no tener `create_session`.
   Coste: una sesión diaria aunque no haya nada (se puede hacer que termine al instante).
2. **Trabajo local en tu PC**: tienes tres entornos «puente» en DESKTOP-D3H99BA (LoveMoon,
   ClaudeCode, LOGO_VECTORIZADO). Un encargo podría ir ahí para lo que necesita tu GPU o
   archivos locales. Requiere que el PC esté encendido con Remote Control.
3. **Sesión central** fija para el nivel 2, si el 1 no está disponible.

## 8. Cómo se ha probado

Pruebas automáticas con Playwright sobre una copia del panel con datos simulados, conector
simulado y emulación táctil:

- Carrusel: deslizar con el dedo y arrastrar con ratón en ambos sentidos.
- Secciones: deslizar a izquierda y derecha, scroll vertical sin cambiar de sección, flechas.
- Filas: derecha marca hecho, izquierda borra, «Deshacer» lo recupera, un gesto corto no hace nada.
- Hoja: arrastrar el asa hacia abajo la cierra.
- Encargo directo: crea sesión con repo, entorno y título correctos y guarda el id.
- Chat: lee mensajes, responde con `send_message`, no ejecuta HTML que venga de la sesión.
- Cola (sin conector), «Para Claude» desde Apuntar, y Leadec sin ningún control de Claude.
- Sin errores de consola; sin desbordamiento a 390, 720 y 1280 px.

Primera prueba real (14-dic-2026, 23:15): encargo `prueba-mag-1` a mag-industries. La sesión creó la
rama `claude/situacion-diciembre-2026`, escribió en el panel `estado: hecho`, el resumen y la rama
en unos 30 s, y sugirió un siguiente paso. Queda comprobado que una sesión hija puede escribir
en el panel con ArtifactData.

## 9. Móvil y escritorio (v18.1, 14-dic-2026)

- **Fijado** en la barra lateral de claude.ai.
- **App de escritorio:** en la app de escritorio de Claude, «… → Instalar como app de
  escritorio» (o «Instalar como app» en el menú del artefacto). Dentro de la app, «… →
  Activar avisos, bandeja y atajo» pide tres permisos: avisos (cuando un encargo te espera,
  termina o falla, y un resumen de «Para hoy» una vez al día), icono en la bandeja de Windows
  (Apuntar, Para hoy, Encargos, Abrir) y el atajo global **Alt+Shift+N** para apuntar desde
  cualquier programa. Sin esos permisos la app funciona igual que en el navegador. Los avisos
  de encargos solo saltan con la app abierta (el panel comprueba los encargos cada 20 s).
- **Widget de Android:** https://claude.ai/artifact/GEjbXevJakriTf3CVQdwqZ (código en `panel/widget-android/`). Muestra lo vencido y lo de hoy, los encargos abiertos, el siguiente paso de MAG, Love Moon y Contenido y lo que solo puede hacer Alex. Lo rellena cada día a las 6:52 (hora de Madrid) la tarea programada «Widget: Sala del Tiempo», que solo lee el panel.

## 10. Gestión directa y director (v19, 14-dic-2026)

- **Voz:** botón redondo con micrófono encima de «+ Apuntar». Abre «Apuntar» y empieza a
  dictar en el mismo toque; lo que vas diciendo se ve en vivo y lo confirmado se añade al
  texto. «Parar» en la hoja lo termina. El dictado del panel funciona en Chrome/Edge y en la
  app de escritorio. En la app de Claude para Android no está disponible: el botón abre
  «Apuntar» y recuerda usar el micrófono del teclado (Gboard).
- **Atajos:** cada sección con Claude muestra botones de un toque (el siguiente paso de la ruta
  y, en MAG, Love Moon y Contenido, «Resumen y 3 pasos», «Revisar ramas abiertas» y «Poner al
  día el estado»). El primer toque arma («¿Enviar? Toca otra vez», 4 s) y el segundo lanza la
  sesión. En «Ver todos» están los atajos de los tres proyectos.
- **Propuestas:** estado nuevo `propuesto` en `encargos/*`. Se ven primero, con «Aprobar» (pasa a
  `pendiente` y se envía si el panel puede; si no, lo lanza el director) y «Descartar».
- **Prompt:** cada encargo pide ahora también el campo `siguiente` (una frase con verbo).
- **Director:** tarea programada «Director: Sala del Tiempo» (`trig_01CQnw1v28JyAS9JTT8ewDo1`),
  a las 8:47, 13:47 y 20:47 (hora de Madrid). Cada ejecución abre una sesión nueva que lanza los
  encargos pendientes (más de 10 min, máximo 3), cierra los terminados con resumen y rama,
  convierte los `siguiente` en propuestas (máximo 3) y deja `config/claude.director`
  {ultima, resumen, proxima}, que el panel muestra. Nunca Leadec, nunca PR ni publicar. Envía
  un aviso al móvil cuando hay algo que contar. Se pausa o borra en claude.ai/code → Rutinas.
  Gasta uso del plan en cada pasada (poco si no hay nada que hacer).
- **Límite comprobado en la primera pasada:** las sesiones de tareas programadas no tienen
  `create_session` ni `get_session`. Por eso el director trabaja en «modo propio»: hace él mismo
  el encargo pendiente más antiguo (uno por pasada) con `add_repo`, en una rama y sin PR, y lo
  cierra en el panel. Las sesiones que abre el panel directamente siguen siendo en paralelo, y
  cada una escribe su propio resultado.

### Reorganización del 15-dic-2026

Las tareas programadas se rehicieron el 15-dic (11:04) y ahora se ejecutan dentro de una sesión
fija (la «central»), que sí tiene repositorios y herramientas de sesiones. Los ids antiguos de
este documento ya no existen. Tareas vigentes:

- «Sala del Tiempo · ronda de mañana» (6:23): revisión de repos, paso del día de contenido
  (integra respuestas, peldaños, misión), pasada del director y widget, todo en uno.
- «Sala del Tiempo · director» (13:47 y 20:47).
- «Sala del Tiempo · autoanálisis mensual MAG» (día 1, 7:41).
- «MAG · Lote semanal de contenido» (domingos 8:00): pausada por decisión de Alex (15-dic-2026).

Ya no hace falta adjuntar repositorios ni conectores a mano en las rutinas.


## 11. Contenido diario (v20, 14-dic-2026)

El detalle para Alex está en `contenido/LIMITES-Y-PROCESO.md`. Tareas programadas relacionadas:

- El paso del día va dentro de «Sala del Tiempo · ronda de mañana» (6:23). Las tareas sueltas
  «Contenido: paso del día» y «Director: Sala del Tiempo» se sustituyeron el 15-dic.
- Rama de trabajo de los guiones: `claude/guiones-stock-2-6`. Se fusionó en main (PR #40) y se
  recreó el 15-dic en el commit de `claude/noche-15-dic`, porque la instrucción de la ronda solo
  se puede cambiar desde la conversación central.
- «MAG · Lote semanal de contenido»: pausada por decisión de Alex el 15-dic-2026 (no se borra).

Los conectores de una tarea no se pueden adjuntar desde una sesión en esta organización. Para
que el director abra sesiones en paralelo, Alex tiene que añadir el conector «Claude Code
Remote» a la rutina en claude.ai/code → Rutinas.
