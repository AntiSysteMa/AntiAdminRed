# Imágenes del panel «Sala del Tiempo»: tu sistema y los prompts

Este documento sale de las nueve imágenes que elegiste. Antes los prompts eran míos y no te gustaron; ahora cada uno describe **tu** imagen final, para poder sacar variantes o rehacerla, y el de **Contenido** está escrito con tus reglas. Cada prompt está completo: se copia entero y se pega tal cual.

Si una imagen se publica fuera del panel (Instagram, la web), hay que decir que está hecha con IA.

## Estado

| Sección | Imagen | Animación |
|---|---|---|
| Contenido | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| Mi tiempo | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| MAG Industries | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| Deporte y cuidado | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| Leadec | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| Love Moon | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| Música y entretenimiento | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |
| Con mi novia | Puesta (tus fotos) | Puesta (HyperFrames, bucle de 5 s) |
| Metas | Puesta (tu imagen) | Puesta (HyperFrames, bucle de 5 s) |


## Animaciones hechas (14-dic-2026, segunda versión)

Las nueve imágenes del panel se animan con HyperFrames: bucles de 5 s, cámara quieta, sin tocar texto ni caras de fotos reales. El código está en `panel/animaciones/` (`engine.js` y `build.py`; las imágenes y los vídeos no se suben a GitHub, viven solo en el panel). En `config/imagenes` cada sección guarda `{id del vídeo, tipo: "video", poster: id de la imagen}`; para volver a la imagen quieta basta con subirla otra vez desde el panel.

La segunda versión del motor mueve también lo dibujado, no solo la luz de encima: ondas, agua que corre, aire caliente, islas que flotan y acuarela que respira, calculadas píxel a píxel sobre tu dibujo. El salto al cerrar el bucle es entre 1,7 y 5,2 veces más pequeño que en la primera versión, el póster es exactamente el primer fotograma (no salta al empezar) y los vídeos solo se reproducen cuando se ven en pantalla. Las medidas, una por una, están en `panel/analisis-calidad.md`.

Lo que pide un modelo de vídeo generativo (el dragón volando, flexiones, el cigüeñal girando en 3D, piezas separándose) no se puede hacer así: para eso están los prompts de animación de cada sección.

| Sección | Qué se mueve |
|---|---|
| MAG Industries | La luz gira sobre los álabes, el aire caliente tiembla en la salida del motor, la mancha de tinta de abajo respira, un brillo recorre la carcasa, las motas azules se desplazan y parpadean las luces de las alas |
| Leadec | El engranaje gira, una luz da la vuelta a la brida y baja por el eje, el robot suelda a ráfagas, sube polvo y la aguada marrón se intensifica y se relaja |
| Deporte y cuidado | Las cascadas corren, las islas flotan, el aura chisporrotea y tiembla, salta el sudor, salen rayas de velocidad del puño y las nubes se desplazan |
| Música y entretenimiento | Las cuerdas se pulsan dos veces y vibran, la bobina gira, los dos rayos destellan en su amarillo, la mancha naranja respira y suben notas de la guitarra |
| Metas | Las siete esferas se encienden una tras otra, una luz sube por el camino, el cuerpo del dragón ondula, la bandera de la cima ondea, nubes y motas doradas |
| Love Moon | La acuarela se intensifica y se relaja, las colas de los dos zorros se mecen a destiempo, una luz recorre el borde de la luna y las estrellas titilan por turnos |
| Con mi novia | El cielo pintado se desplaza, el sol respira, caen pétalos por los bordes y sube vapor del corazón; las fotos quedan quietas |
| Mi tiempo | El pelo y la chaqueta se mueven con el viento, la luz recorre los engranajes y el borde de la esfera, la cúpula brilla, la mano y el reloj resplandecen, arena, polvo y estrellas |
| Contenido | La tira de película ondula como una cinta, un brillo recorre el cigüeñal, parpadea el punto rojo de grabación, las luces respiran y sube vapor del café |

## Tu sistema de imágenes

Sacado de las nueve imágenes que elegiste. Cada prompt de abajo ya lo sigue: se copia entero y se pega tal cual.

1. Formato: vertical 3:4. Dos familias: lámina de tinta y acuarela sobre papel crema (MAG, Leadec, Metas, Música, Love Moon, Contenido) y anime a todo color con paisaje épico (Deporte y cuidado, Mi tiempo).
2. Técnica: tinta a mano más acuarela que se sale de la línea, con salpicaduras. Y anotaciones de plano (cotas, ejes, círculos de construcción, globos vacíos con línea guía) incluso en temas que no son técnicos, como Metas o Love Moon.
3. El mundo del tema detrás del motivo: la planta de coches en Leadec, la montaña y el dragón en Metas, el avión en MAG. Un objeto suelto en el vacío se queda corto; la excepción es Love Moon, que es íntima y limpia.
4. Personajes y cultura pop que te importan (anime de acción, rock). Si un personaje concreto tiene derechos, el prompt describe la escena y tú adjuntas tu imagen como referencia para conseguir el tuyo.
5. Texto cuando identifica: el logo de Leadec con su subtítulo, nombres de grupos en Música. En las animaciones, todo texto queda quieto para que no se deforme.
6. Densidad: imágenes ricas, con muchas capas que contar; cada una en el color de su sección (sepia y ocre, verde y naranja, naranja, magenta y violeta, rosa y melocotón).
7. Lo personal va con tus fotos reales: Con mi novia es un álbum de vuestras fotos sobre papel acuarelado, no objetos simbólicos.
8. Animación: movimiento pequeño y continuo de lo que ya está dibujado (agua, polvo, chispas, cables, pétalos), cámara quieta y bucle perfecto. Las caras de las fotos reales no se animan.

## Qué cambió entre mis prompts y tus imágenes

| Mis prompts pedían | Tú hiciste | Regla que queda |
|---|---|---|
| Formato 16:9 con el motivo en una zona segura | Todo vertical 3:4 | Vertical 3:4 siempre |
| Un objeto suelto sobre mucho papel vacío | El objeto dentro de su mundo (planta de coches, montaña, avión) | El tema en su contexto |
| Personajes «originales» genéricos | Los personajes que te gustan | Adjuntar tu imagen cuando el personaje tiene derechos |
| Nada de texto ni logos | Logo de Leadec, nombres de grupos | Texto cuando identifica |
| Pareja solo con objetos | Álbum con vuestras fotos | Lo personal, con fotos reales |
| Paleta común para todas | Un color fuerte por sección | Cada imagen en el color de su sección |

Lo que sí sobrevivió de mis ideas: el despiece de Leadec, la luna con los dos zorros, las siete esferas con camino y bandera, la guitarra con cascos y bobina, y el corazón de vapor con el atardecer. **Las ideas de escena valían; la ejecución tenía que ser más rica y más tuya.**

## Los prompts, sección por sección

### 1. Contenido

**Qué es:** Tu imagen: el cigüeñal en diagonal con sus cotas, una tira de película arriba con los vídeos del stock en fotogramas y, abajo, tu mesa de grabación: móvil en trípode con aro de luz y micrófono, claqueta, cuadernos y café.

**Nota:** Seguiste el prompt y le diste la mesa de grabación: así se entiende que es tu canal y que tú grabas, no una fábrica. Es la lámina con más objetos del sistema. El prompt de abajo ya describe tu imagen final, para sacar variantes.

**Adjunta:**

1. Tu imagen de Contenido: manda en composición y objetos (para variantes)

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

An ink and watercolour engineering illustration on warm cream watercolour paper (#F6EBDD) with a soft deckled edge. Across the top, a strip of film curls from left to right, held by small binder clips, with six frames drawn in ink and light wash: the first holds a small impeller washed in warm colour, the next ones show an electrode, a crankshaft, a mould, a medical implant and a bladed disc. In the centre, a crankshaft lies diagonally from lower left to upper right, drawn as a precise technical study with its main journals, crank pins, webs and counterweights in brass and ochre washes, wrapped in technical-drawing annotations: a dash-dot centre line, dimension arrows, a dashed rotation arrow at the top end, thin construction circles and empty balloon callouts with leader lines. Along the bottom, a creator's recording desk in warm wood seen in perspective: a smartphone on a small tripod with a short shotgun microphone on top, its screen showing the crankshaft and a tiny red recording dot; a ring light and a small LED panel on an arm; headphones, a clapperboard, a compact audio recorder and a camera lens; on the left, a storyboard notebook with thumbnail frames, a pencil, a ruler and a cup of coffee with a wisp of steam. Golden ochre, brass and warm grey watercolour with indigo in the shadows and small paint splashes. No logos, no software screens, no readable text.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Add no new objects.

Only these subtle, continuous movements: the crankshaft turns slowly a quarter turn and back, the red dot on the phone blinks, the film strip curls a little, the first frame glows warmly, the ochre stains breathe.
```

### 2. Mi tiempo

**Qué es:** Tu imagen: un viajero del tiempo detiene el tiempo con la mano y sujeta un reloj de bolsillo; detrás, un gran reloj dorado con tu jornada en colores, engranajes, tareas en papeles que vuelan, su cápsula del tiempo y un cielo que pasa del amanecer a la noche.

**Nota:** De mi prompt quedaron el reloj de 24 horas por colores, la mano que detiene el tiempo, el reloj de bolsillo, las tareas, los engranajes, el observatorio y el cielo de día a noche. Tú lo pasaste a anime a todo color con el paisaje épico y tu personaje. El prompt describe un viajero y una cápsula originales; para los tuyos, adjunta tu imagen.

**Adjunta:**

1. Tu imagen de Mi tiempo: manda en personaje, cápsula y composición

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

Full-colour anime illustration in the style of a hand-inked manga cover: confident black outlines, cel shading in two or three tones, crisp highlights, speed lines, flying sparks and dust, and a richly painted epic landscape with real depth. In the foreground, an original young time traveller from the waist up, windswept short black hair, a long deep-violet coat over a dark shirt, a leather strap with a small red buckle, one hand thrust toward the viewer with the palm open as if stopping time in a burst of golden light, the other holding an open brass pocket watch on a chain. Behind him, a huge golden clock ring fills the sky, its face divided into translucent coloured wedges that tint the landscape seen through them: warm brown for work, soft lavender for lunch, fresh green for free time and deep blue for the night, with a single red hand. Brass gears turn along the ring's edge, and a ribbon of small paper task cards with tick boxes and check marks flies out of the clock in a neat arc, the finished ones ticked green. Golden sand drifts down through the air. On the right, his time-travel pod: a teardrop-shaped brass and teal pod with a porthole hatch swung open, standing on a single curved support arm on the dusty ground. Far behind, canyons, a winding river and an observatory with a brass orrery on a cliff, under a sky that runs from sunrise on the left to a starry night with a crescent moon on the right. Dust clouds at his feet. No readable text, no logos, no watermark.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The characters, the landscape, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Add no new objects.

Only these subtle, continuous movements: the golden light around the open hand pulses, the clock's red hand stays frozen while the gears turn, the paper task cards flutter along their arc and one new card ticks itself green, the golden sand drifts down, the hair and the coat whip in the wind, the dust clouds roll, the stars twinkle on the night side.
```

### 3. MAG Industries

**Qué es:** Tu imagen: boceto técnico de un turbofán en corte con su avión, salpicaduras de acuarela azul y notas de especificación.

**Nota:** Es tu referencia Aero CNC, puesta tal cual. Funcionó porque mezcla plano técnico con mancha de acuarela y deja ver el avión: el contexto del motor.

**Adjunta:**

1. Tu imagen Aero CNC (para variantes, adjúntala como referencia de estilo y tema)

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

A technical concept sketch on warm cream watercolour paper (#F6EBDD) with a soft deckled texture: a turbofan jet engine in a three-quarter cutaway fills the upper half, its fan blades and compressor stages drawn with precise layered navy ink lines, and below it, in the same drawing, a front view of a twin-engine airliner whose engine lines up with the cutaway. Around both, technical-drawing annotations woven through the picture: dashed centre lines, dimension arrows, thin construction circles and empty balloon callouts with leader lines, plus short columns of hand-lettered specification notes in small technical capitals. Expressive ultramarine and cerulean watercolour splashes and dry-brush streaks burst behind the engine and trail behind the aircraft like airflow, with a few warm amber touches on the blades. A small hand-lettered motto in technical capitals near the bottom. Lots of bare cream paper around the drawing. Design and engineering on paper only: no machine tools, no workshop, no software screens, no logos.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Every letter, logo and label stays perfectly still and sharp, never redrawn. Add no new objects.

Only these subtle, continuous movements: the fan blades turn slowly, the blue watercolour streaks flow backwards like airflow and settle, tiny ink flecks drift, the construction circles shimmer faintly.
```

### 4. Deporte y cuidado

**Qué es:** Tu imagen: página de manga a todo color en tres viñetas. Arriba, un guerrero de brazos cruzados con aura violeta sobre un acantilado con cascadas e islas flotantes; abajo, flexiones junto a las pesas y un puñetazo en primer plano.

**Nota:** Cambió el enfoque: de un retrato pasaste a una historia de entreno en tres viñetas, con pesas, cuerdas y cadenas, y el paisaje épico al atardecer. Es la otra familia de tu sistema: anime a todo color, no lámina de acuarela. El personaje tiene derechos: el prompt describe uno original; para el tuyo, adjunta tu imagen.

**Adjunta:**

1. Tu imagen de Deporte y cuidado: manda en personaje, viñetas y color

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

Full-colour anime illustration in the style of a hand-inked manga cover: confident black outlines, cel shading in two or three tones, crisp highlights, speed lines, flying sparks and dust, and a richly painted epic landscape with real depth. A vertical manga page split into three dynamic panels by slanted white gutters. Top panel, the largest: an original muscular martial artist with short dark hair tied back, in a deep blue training gi with a crimson sash and wrapped hands, stands on a cliff edge with his arms crossed and a calm, fierce look, wrapped in a crackling violet aura, beside a kettlebell, a dumbbell and a coiled rope. Behind him, an epic sunset landscape of tall waterfalls pouring from mesas into mist, floating rock islands and a ringed planet with a thin crescent moon in a violet and gold sky. Bottom left panel: the same warrior doing push-ups on the rock, sweat flying, gritting his teeth, with a barbell and a chain beside him and waterfalls behind. Bottom right panel: an extreme close-up of him throwing a punch straight at the viewer with huge foreshortening on the wrapped fist, radial speed lines and sweat droplets. Palette: deep blue, crimson, violet aura, warm sunset gold and rock browns. No text, no logos, no watermark.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The characters, the landscape, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Add no new objects.

Only these subtle, continuous movements: the violet aura crackles and flickers around the warrior in the top panel, the waterfalls flow and their mist rolls, the floating islands bob slowly, the clouds drift; in the push-up panel the arms bend and straighten once per loop; in the punch panel the speed lines pulse and the sweat droplets fly outward. The panel borders stay fixed.
```

### 5. Leadec

**Qué es:** Tu imagen: despiece en vertical (tapa, engranaje, rodamientos, eje y carcasa) dibujado sobre una planta de montaje de coches con robots, con el logo de Leadec arriba.

**Nota:** Diferencia con mi prompt: añadiste el mundo de Leadec detrás (línea de carrocerías, robots, puente grúa), el logo y un subtítulo, y pasaste a sepia y ocre. Es la regla «el tema en su contexto».

**Adjunta:**

1. Tu imagen de Leadec (para variantes)
2. El logo de Leadec en PNG, para que lo copie exacto

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

An exploded-view engineering illustration in ink and watercolour on warm cream watercolour paper (#F6EBDD) with a soft deckled texture. Down the centre, along a dashed vertical explosion axis, five parts float apart from top to bottom: a ribbed circular cover plate with bolt holes, a bronze spur gear, a ball bearing on a stepped shaft, a second bearing, and a heavy ribbed housing with a square bolted base at the bottom, all drawn with precise ink lines and metallic sepia and brass washes. Empty balloon callouts with leader lines point to each part, and dimension arrows run along the base. Behind the parts, sketched lighter in perspective, an automotive assembly plant: car bodies in white on conveyor lines at both sides, orange robot arms welding, an overhead crane and steel roof trusses fading into the paper. Warm sepia, ochre and brass watercolour stains pool under the base, with soft blue-grey in the background. In the top-left corner, the company wordmark from the attached logo image in its own colours, and under it, in small technical capitals, the line "AUTOMOTIVE INDUSTRIAL EQUIPMENT STUDY". No other text.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Every letter, logo and label stays perfectly still and sharp, never redrawn. Add no new objects.

Only these subtle, continuous movements: the five parts drift a few millimetres apart along the dashed axis and back together, the gear turns slowly, the robot arms in the background move a little, the car bodies slide a few centimetres along the conveyors and return, the watercolour stains breathe.
```

### 6. Love Moon

**Qué es:** Tu imagen: luna creciente en tinta y acuarela magenta y violeta, con dos zorros sentados en su curva, círculo de construcción y estrellas doradas.

**Nota:** Casi idéntica a mi prompt: aquí funcionó lo íntimo y limpio, con mucho papel en blanco. Es la única imagen minimalista del sistema.

**Adjunta:**

1. Tu imagen de Love Moon (para variantes)

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

A delicate ink and watercolour illustration on warm cream watercolour paper (#F6EBDD) with a soft deckled texture, centred with wide margins of bare paper: a large crescent moon drawn with a fine black ink outline and cross-hatching, filled with wet magenta, plum and violet watercolour that blooms and splatters past the line. A thin pencil construction circle completes the moon's full outline, with a centre cross and faint guide lines. Sitting together on the lower inner curve of the moon, two small fox silhouettes in solid black ink, facing each other, their tails curled. Around them, a few hand-drawn four-pointed stars outlined in ink with soft golden watercolour centres. Quiet, tender, lots of empty paper. No text.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Add no new objects.

Only these subtle, continuous movements: the stars twinkle one after another, the foxes' tails sway gently, the magenta and violet watercolour slowly blooms and settles, a few tiny splatter dots shimmer.
```

### 7. Música y entretenimiento

**Qué es:** Tu imagen: guitarra eléctrica de pie con cascos colgados y una bobina de película a sus pies, un cantante de rock gritando al micro y, alrededor, nombres y logos de grupos que te gustan.

**Nota:** Diferencia con mi prompt: lo llenaste de identidad (tus grupos y un cantante), con rayos y mucha densidad. Los logos y las personas reales no se pueden pedir por nombre a un generador: el prompt deja el espacio para rótulos de grupos y tú adjuntas tu imagen para mantener los tuyos.

**Adjunta:**

1. Tu imagen de Música: manda en todo (logos, cantante y composición)

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

A dense, energetic ink and watercolour music poster on warm cream watercolour paper (#F6EBDD) with a soft deckled texture. In the centre, a sunburst electric guitar stands upright, drawn in detail, with a pair of over-ear headphones hanging from its neck, and at its foot a silver film reel whose loose strip curls up around the guitar body. Behind it on the right, a tattooed rock singer in a white tank top screams into a microphone, eyes shut, drawn with expressive ink lines. All around fills with hand-lettered band-style wordmarks in many different typographic styles (punk ransom letters, heavy metal blackletter, sixties pop, circular target logos, stencil type), plus lightning bolts, music notes, star bursts and doodles. Burnt orange, amber and red watercolour splashes behind the guitar, black ink everywhere else.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Every letter, logo and label stays perfectly still and sharp, never redrawn. Add no new objects.

Only these subtle, continuous movements: one guitar string vibrates, the film reel turns and its strip curls and uncurls, the lightning bolts flicker, the music notes float up and fade, the orange watercolour splashes pulse softly; the singer stays almost still.
```

### 8. Con mi novia

**Qué es:** Tu imagen: álbum de vuestras fotos con cinta y bordes rasgados sobre papel acuarelado, con atardecer, flores secas, corazones dorados y un corazón de vapor.

**Nota:** Cambio de enfoque: yo propuse solo objetos; tú hiciste un álbum con vuestras fotos reales. Mejor así: es personal. El panel es privado; mantenlo sin compartir porque salen fotos de ella.

**Adjunta:**

1. Vuestras fotos, de 5 a 7 (la principal, primera)
2. Tu imagen de Con mi novia (para la maqueta)

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

A romantic scrapbook collage on warm cream watercolour paper (#F6EBDD) with a soft deckled texture, using the attached photos exactly as they are, without changing any face. Arrange the photos as printed pictures with white torn-paper borders and strips of washi tape at the corners, slightly rotated: the first photo larger in the centre, the rest around it in two columns. Between and behind them, soft watercolour washes in peach, blush pink and apricot; a watercolour sunset over gentle hills at the top; pressed flowers and dried red petals scattered across the page; thin golden line-drawn hearts and botanical sprigs in the margins; and a small heart drawn in white rising steam at the bottom. Warm, tender, with cream paper visible between the pieces. No text.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. The photos and every face in them stay completely still and unchanged. Add no new objects.

Only these subtle, continuous movements: a few dried petals drift down and rest, the steam heart rises and reforms, the watercolour sun glows a little, the washi tape edges lift and settle slightly.
```

### 9. Metas

**Qué es:** Tu imagen: un dragón verde enroscado a una montaña con un niño guerrero a lomos, y siete esferas naranjas con estrellas en un camino discontinuo hasta la bandera, con etiquetas vacías.

**Nota:** De mi prompt quedaron las siete esferas, el camino y la bandera; tú le pusiste el dragón y el guerrero, que dan la energía. El personaje tiene derechos: el prompt describe una escena original del mismo estilo y, para la tuya, adjuntas tu imagen.

**Adjunta:**

1. Tu imagen de Metas: manda en personajes y composición

**Prompt de imagen:**

```text
Vertical 3:4 portrait, 1536 × 2048 pixels or larger (the panel shows it whole, uncropped).

A lively ink and watercolour anime illustration on warm cream watercolour paper (#F6EBDD) with a soft deckled texture. A towering rocky mountain rises on the right, with a dashed path zigzagging up to a small red flag on its summit. Seven glowing amber glass orbs sit along the path at rising heights, the lowest marked with one small engraved dot and each orb above with one more, up to seven at the top; each orb has a thin leader line to an empty label box. A long jade-green eastern dragon with a golden mane coils around the mountain and across the sky, and on its head rides an original cheerful kid adventurer with a red headband, a small backpack and a wooden staff, pointing up the path. Light pencil construction lines, small dimension marks and motion arrows around the dragon. Soft clouds, warm beige rock washes, green and orange as the main colours.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image into a seamless 5-second loop, vertical 3:4 exactly like the image, silent.

Locked camera: no zoom, no pan, no cuts. The paper, its grain, the drawing, the colours and the composition stay identical to the image, and the last frame matches the first so the loop is invisible. Add no new objects.

Only these subtle, continuous movements: the dragon's body undulates slowly through the clouds, its whiskers sway, the orbs glow one after another from the bottom to the top, the dashed path draws itself upward and the flag ripples.
```

## Cuidado con

- **Personajes con derechos** (el guerrero, el niño y el dragón de Metas): los prompts no los nombran ni los copian. Si los quieres, adjunta tu imagen como referencia.
- **Personas reales y logos de grupos** en Música: igual, se consiguen adjuntando tu imagen; no se piden por nombre.
- **Fotos de tu novia:** el panel no está compartido; mantenlo así mientras salgan sus fotos.
- **MAG** diseña y programa, no fabrica: nada de talleres ni máquinas como si fueran suyos.
