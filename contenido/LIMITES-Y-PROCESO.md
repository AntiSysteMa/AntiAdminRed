# Contenido diario: cómo funciona, qué limita y cómo mejora

Escrito el 14-dic-2026 para Alex. Se actualiza cuando cambie el sistema.


> ⛔ **Regla obligatoria (16-dic-2026):** la rutina nunca sube un vídeo de peldaño ni hace
> figuras o renders. Solo Alex aprueba cada peldaño. Detalle en el `CLAUDE.md` de mag-industries.

## 1. El objetivo

Terminar el stock de seis vídeos sin dejar de avanzar ni un día. Después, publicar y seguir
produciendo vídeos nuevos. La constancia la ponen dos cosas: un paso pequeño cada día y una
racha visible.

## 2. El ciclo de cada día

```
06:23  Rutina de contenido (en la nube, sin ti)
       ├─ integra en los guiones lo que respondiste ayer (rama claude/guiones-stock-2-6)
       ├─ sube de peldaño los vídeos que ya cumplen
       ├─ elige UNA misión para ti (de 2 a 15 min entre semana, más larga en fin de semana)
       ├─ apunta lo aprendido, si hay un dato que lo respalde
       └─ te avisa en el móvil con la misión
06:52  El widget de Android la recoge («Solo tú»)
Tarde  Tú: abres Contenido en el panel → «Responder por voz» o «Hecho»
       La racha suma un día (también si apuntas tiempo de Guiones, Producción o Redes)
Domingo  La misma rutina hace la revisión de la semana
```

Las respuestas van con tus palabras. Claude no las reescribe, las ordena en el guion. Es la
regla «la IA entrevista, no escribe» del método de historias.

## 3. Qué puede hacer Claude solo y qué solo puedes hacer tú

| Lo hace Claude sin ti | Solo puedes hacerlo tú |
|---|---|
| Ordenar tus respuestas en el guion | Responder lo que sabes del oficio |
| Buscar y verificar cifras con fuente | Elegir el gancho |
| Proponer tres ganchos y el guion visual | Conseguir la referencia real (foto o pieza) |
| Revisar el texto con «Lo que delata el texto de máquina» | Grabar la voz si el vídeo la lleva |
| Preparar encargos para bocetos y previas | Renderizar en el PC con GPU |
| Llevar la cuenta del avance y la racha | Validar tu voz (`docs/VOZ.md`) |
| | Publicar. Nada se publica solo |

## 4. Límites y condiciones que hay que conocer

1. **Sin respuestas tuyas, el plan no avanza.** Hoy hay 15 preguntas abiertas (tres por vídeo).
   Las cinco elecciones de gancho vienen detrás. Son unos 20 pasos pequeños. A uno por día
   entre semana y tres en fin de semana (unos 11 a la semana), los guiones quedan cerrados en
   unas dos semanas.
2. **No se inventa nada.** Si falta una experiencia, queda un hueco con la pregunta. Las cifras
   llevan fuente o no entran.
3. **Reglas de marca** (`mag-industries/CLAUDE.md`):
   - ninguna suite CAD/CAM nombrada ni reconocible;
   - MAG no fabrica ni tiene máquinas, así que las simulaciones son ilustración;
   - nada de tu vida privada, ni de empresas anteriores ni de sueldos.
4. **Tu voz aún no está validada.** Todo lo redactado es una reconstrucción hasta que
   valides un texto propio.
5. **El render final necesita tu PC con GPU.** La nube prepara, tú renderizas.
6. **Las figuras y vídeos se hacen bajo petición,** nunca en una tarea automática. La rutina
   propone el encargo y tú lo apruebas en el panel.
7. **Las tareas programadas no abren otras sesiones** (comprobado el 14-dic). El director hace
   él mismo un encargo por pasada. Las sesiones en paralelo se lanzan desde el panel.
8. **Uso del plan.** Cada pasada gasta uso:
   - rutina diaria: poco;
   - director: poco si no hay nada pendiente;
   - lote semanal: pausado desde el 15-dic por tu decisión (gastaba mucho porque renderiza).

   El 14-dic tu límite semanal ya estaba en aviso. Si se agota, las tareas esperan a que se
   renueve.
9. **Dictado:** en Chrome o en la app de escritorio, el panel transcribe. En la app de Claude
   para Android, usa el micrófono del teclado.
10. **Analítica:** las notas de evaluación solo con datos de una herramienta (vidIQ, cuando la
    autorices), nunca a ojo.

## 5. Cómo se nota que mejora la calidad

- **Por vídeo:** cada guion pasa por la lista «Lo que delata el texto de máquina» y la tabla de
  fuentes. La rutina apunta qué falla y se corrige en el siguiente.
- **Por semana:** el domingo se revisa:
  - días con avance de 7;
  - misiones hechas;
  - peldaños ganados;
  - qué frenó;
  - una sola mejora para la semana siguiente.
- **Por publicación:** al publicar, retención a los 3 s, guardados y envíos (de la herramienta).
  Cada vídeo cambia una sola cosa respecto al anterior, para saber qué funcionó.
- **«Lo que vamos aprendiendo»,** en Contenido, guarda lo que los datos enseñan. Es la memoria
  del proceso: cada sesión empieza de cero y solo recuerda lo que está escrito ahí o en el
  repositorio.

## 6. Después de los seis

Cuando falten dos vídeos para el render, la rutina empieza a preparar el siguiente lote: una
idea por semana, sacada de tus ideas de Contenido, propuesta como encargo para que la apruebes.
El orden de publicación y el calendario se deciden contigo cuando los seis estén listos.

## 7. Revisión y paso a producción (16-dic-2026)

- **Una sola mesa de revisión:** el documento «Mesa de revisión de contenido»
  (https://claude.ai/artifact/Y32Sxv4K7dq8A22FgRrssu). Ahí va, en formato legible, lo que
  toca revisar (investigación, historia, guion, paquete de producción). Alex marca casillas o
  comenta; al aprobar o descartar, su contenido se sustituye por lo siguiente. La versión
  completa con fuentes vive en el repositorio; no se crean documentos nuevos por cada revisión.
- **Paquete de producción:** cuando Alex diga que un vídeo está listo para producción, Claude
  entrega en la mesa:
  1. el **guion de locución** (texto limpio para leer, con pausas y tiempo estimado por plano);
  2. el **prompt completo para la sesión del PC**: contexto, reglas, plano a plano, plantilla
     y reglas de realismo, pasos del render, comprobaciones y entregables, con el nivel del
     vídeo 1 como referencia.
- **Orden: la voz antes del render final.** Previa barata sin voz → Alex graba la locución →
  Claude ajusta la duración de cada plano a la voz → un solo render final en la GPU. Si la voz
  llega después del render, o se fuerza a encajar o se renderiza dos veces. Con varios vídeos a
  la vez, las locuciones se graban en una misma sesión.
