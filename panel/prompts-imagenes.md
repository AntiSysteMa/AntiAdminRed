# Imágenes y animaciones del panel «Sala del Tiempo»

Prompts para las nueve ilustraciones del panel: las tres tarjetas de proyectos del carrusel y los seis mosaicos de secciones. Todas salen con tu personaje en estilo anime de acción de los 90, y aquí también se explica cómo subirlas. Los prompts están en inglés porque los generadores responden mejor así; las explicaciones van en español. Son una base para que tú los afines.

Si alguna de estas imágenes se publica fuera del panel (Instagram, la web), hay que decir que está hecha con IA.

## El método (el que funcionó en Love Moon)

| Paso | Qué haces | Qué adjuntas |
|---|---|---|
| 1. Tu personaje | Una hoja con tu personaje de frente, de tres cuartos y de espaldas, más dos primeros planos. Se hace una sola vez. | Tu foto de frente con luz de día, y otra de perfil si la tienes. |
| 2. La lámina | Los nueve recuadros en una sola imagen de 3×3, para que compartan estilo, luz y personaje. | Tu foto, la hoja del paso 1, las escenas de los zorritos de Love Moon y, solo si ella quiere salir, una foto de tu novia. |
| 3. Cada recuadro en grande | Rehaces cada recuadro a 16:9 con su prompt completo de este documento. | Tu foto, la hoja del personaje y su viñeta recortada de la lámina. |
| 4. Animación (opcional) | Conviertes la imagen final en un bucle de 5 segundos. | La imagen final del paso 3. |
| 5. Subirla | En el panel pulsas «Personalizar» y después «Imagen y prompt» en el mosaico o en la tarjeta del proyecto. | El archivo final. |

Para que salgas igual en todas:

- Adjunta siempre la hoja del personaje, aunque el prompt ya describa la ropa.
- Genera cuatro o más variantes de cada recuadro y quédate con la que mejor respete la cara.
- Si una imagen está casi bien, edítala en lugar de rehacerla. Di solo lo que cambia y repite lo que se queda igual: cara, peinado, ropa, pose, luz, encuadre y colores.
- Si tu generador admite una imagen de referencia de personaje y otra de estilo, usa la hoja como referencia de personaje y la lámina como referencia de estilo.

## Medidas

- **Imagen:** 16:9, 1920×1080 o más, en PNG, JPG o WebP.
- **Encuadre:** el panel recorta cada imagen según el tamaño del mosaico, desde casi cuadrada hasta 2:1. Lo importante tiene que quedar en el 55 % central del ancho y el 75 % central del alto. Después de subirla, pruébala en «Personalizar» cambiando el mosaico entre Normal, Ancho y Grande.
- **Vídeo:** MP4 o WebM, de 4 a 6 segundos en bucle, sin sonido, hasta 32 MB. Cinco segundos a 1080p suelen pesar muy por debajo de ese límite; si no, bájalo a 720p. Una imagen sin vídeo se ve quieta; si no subes nada, el mosaico conserva su ilustración animada.
- **Colores:** cada escena usa los dos colores de su mosaico para que la imagen case con el panel.

| Sección | De | A |
|---|---|---|
| MAG Industries | melocotón `#FFC48A` | naranja intenso `#FF6A1A` |
| Love Moon | rosa caramelo `#FFB8DE` | violeta `#9B4DFF` |
| Contenido | amarillo mantequilla `#FFE58A` | ámbar `#FF9F1A` |
| Leadec | azul hielo `#9CCBFF` | cobalto `#2F5BFF` |
| Deporte y cuidado | menta `#A6F5DB` | esmeralda `#12B886` |
| Música y entretenimiento | lavanda `#CFC2FF` | índigo eléctrico `#5B3BF0` |
| Con mi novia | rubor `#FFC6DA` | rosa intenso `#FF3D7F` |
| Metas | girasol `#FFE58A` | naranja `#FF8A00` |
| Mi tiempo | cielo pálido `#BFE6FF` | aciano `#3F7BFF` |

Si el generador escribe los códigos de color dentro de la imagen, quítalos del prompt: con los nombres de los colores basta.

## Bloques comunes

El prompt de imagen de cada recuadro se forma así: **estilo + escena + formato**. Más abajo están ya unidos y listos para pegar. Aquí van por separado por si quieres cambiar algo en los nueve a la vez.

### Estilo (va delante de cada escena)

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.
```

### Formato (va al final de cada imagen)

```text
Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

### Animación (va delante del movimiento de cada recuadro)

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion:
```

## Paso 1 · Hoja de tu personaje

Primero se fija tu personaje, como se hizo con los zorritos de Love Moon: una hoja con vistas de frente, de tres cuartos y de espaldas. Esa hoja va adjunta en todas las demás imágenes para que salgas igual en todas.

**Adjunta:**

1. Una foto tuya de frente con luz de día (y otra de perfil si la tienes)

```text
Character turnaround sheet for an original anime hero in the look of a 1990s Japanese shonen action TV series, based on the attached photo of me: keep my face shape, hairstyle and skin tone, translated into that style. On a plain off-white background, show the same character five times: full body from the front, from three-quarters and from the back in a relaxed standing pose, plus two head close-ups, one calm and one powered up with a golden flame-shaped aura and his spiky dark hair lifted by the energy. Outfit: dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. Bold ink outlines of varying weight, flat two-tone cel shading with hard-edged shadows, consistent proportions in every view, about seven heads tall. Under the figures, a row of small colour squares with his palette: hair, skin, jacket, orange details and aura. No text, no letters, no numbers, no logos. Landscape 3:2, 2400x1600 or larger.
```

## Paso 2 · Lámina de los nueve recuadros

Como las láminas de Love Moon: los nueve recuadros en una sola imagen, para que compartan estilo, luz y personaje. Después rehaces cada uno en grande con su prompt y su viñeta de la lámina como referencia.

**Adjunta:**

1. Tu foto
2. La hoja del personaje (paso 1)
3. Escenas de Love Moon: abrazo, cocinar juntos, tarde de mantita y propuesta
4. Una foto de tu novia, solo si ella quiere salir

```text
One sheet with a 3x3 grid of nine separate anime key-art panels, each panel 16:9, separated by thin white gutters. Style for every panel: 1990s Japanese shonen action TV series, bold ink outlines, two-tone cel shading with hard-edged shadows, hand-painted gradient skies, flame-shaped auras, speed lines and small four-pointed sparkles, warm key light from the upper left. The same original hero from the attached character sheet appears in every panel except panel 2. Panels, left to right and top to bottom. 1, consulting: the hero programs a glowing orange toolpath around a floating holographic metal turbine impeller, all digital, peach to blazing orange. 2, Love Moon: the two foxes from the attached app art, he on the left in darker red-orange, she on the right in peach with a lilac flower, sit on a giant crescent moon over a night city, in their own flat cartoon style, pink to violet sky. 3, content: the hero films a slowly turning steel crankshaft hologram with a phone on a gimbal while six video thumbnails glow in an arc, one of them gold, butter yellow to amber. 4, work: a calm engineering office, the hero studies a blue wireframe 3D assembly on two monitors, subtle cool aura, ice blue to cobalt. 5, sport and care: sunrise rooftop, the hero lifts a dumbbell with a green aura, a meal-prep box on a bench, mint to emerald. 6, music: the hero sings and plays electric guitar in a home studio, friends in silhouette, violet sound rings, lavender to indigo. 7, girlfriend: the hero and his girlfriend share headphones on a hilltop at sunset, soft pink aura, blush to rose. 8, goals: on a summit at dawn, seven glowing golden orbs float in a circle above his open palm, sunflower to orange. 9, my time: the hero meditates in front of a giant 24-hour clock dial in the sky with blue work hours, mint free hours and an indigo night, pale sky to cornflower. Consistent line weight, lighting and character design across all nine panels. No text, no letters, no numbers, no logos.
```

## Paso 3 · Los nueve recuadros, listos para pegar

El orden es el de la lámina: primero los tres proyectos del carrusel y después los seis mosaicos.

### 1. MAG Industries

**Qué muestra:** Tú programando una trayectoria de cinco ejes alrededor de un rodete holográfico. Todo digital: MAG diseña y programa, no fabrica.

**Dónde va:** tarjeta del carrusel. Colores: de melocotón `#FFC48A` a naranja intenso `#FF6A1A`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: in a dark, minimal design studio, the hero stands at a sleek desk, programming a five-axis machining toolpath. In front of him floats a large translucent hologram of a metal turbine impeller; bright orange toolpath lines spiral around its curved blades like streams of energy, and tiny sparks appear where the virtual tool touches the surface. Behind him hangs a softly glowing technical drawing with an empty title block. One hand is raised, guiding the path, with a calm orange aura around him. There is no real machine and no factory: it is design and programming, all digital. Palette: peach #FFC48A to blazing orange #FF6A1A, deep navy shadows, white highlights. Medium-wide shot from a slightly low angle; the hero and the hologram share the centre of the frame.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the orange toolpath lines flow along the blades, tiny sparks pop and fade, the hologram turns a few degrees and back, the aura flickers and his hair moves slightly.
```

### 2. Love Moon

**Qué muestra:** Los zorritos de Love Moon, tal cual su hoja de personaje, sentados en una luna creciente sobre la ciudad de noche. Sin tu personaje.

**Dónde va:** tarjeta del carrusel. Colores: de rosa caramelo `#FFB8DE` a violeta `#9B4DFF`.

**Adjunta, en este orden:**

1. Escenas de Love Moon: abrazo, cocinar juntos, tarde de mantita y propuesta
2. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: the two Love Moon foxes from the attached app art sit together on top of a giant glowing crescent moon above a sleeping city at night. He sits on the LEFT with darker red-orange fur (#F0804C); she sits on the RIGHT with lighter peach fur (#FAAD75) and a small lilac flower on one ear. They share a checked blanket and look at a small floating heart. Keep the foxes exactly in their own flat cartoon style from the references: thin dark maroon outline, flat shading, cream chest, lilac blush. Only the sky, the moon and the city are painted in the anime style. Lilac sparkles, tiny hearts and stars around them. Palette: candy pink #FFB8DE to violet #9B4DFF night sky, warm window lights in the city below. Wide shot; the moon and the foxes fill the centre and the sky fades softly to every edge. The hero does not appear in this image.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: stars twinkle, the foxes' tails sway slowly, the small heart floats up and down, a few city windows switch on and off.
```

### 3. Contenido

**Qué muestra:** Tú grabando un cigüeñal holográfico con el móvil; seis miniaturas en arco: una dorada (el vídeo terminado) y cinco en marcha.

**Dónde va:** tarjeta del carrusel. Colores: de amarillo mantequilla `#FFE58A` a ámbar `#FF9F1A`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: the hero as an engineering video creator in a compact home studio at golden hour. A vertical phone on a small gimbal points at a glowing hologram of a steel crankshaft that turns slowly in mid-air. Around it, six floating vertical video thumbnails form an arc like charging crystals: one is fully lit in gold, the finished video, and the other five glow as soft outlines, still in progress. A ring light makes a bright halo behind him; he is mid-explanation, one open hand toward the part, with a golden aura. Palette: butter yellow #FFE58A to amber #FF9F1A, warm white light, deep brown shadows. Medium shot at eye level; the hero and the arc of thumbnails fill the centre, with soft bokeh towards the edges.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the crankshaft turns slowly, the six thumbnails drift a little along their arc, the gold one pulses, the ring light shimmers and the aura flickers.
```

### 4. Leadec

**Qué muestra:** Tú en una oficina de ingeniería tranquila, revisando un conjunto 3D genérico en dos monitores. Sin logos ni nada de la empresa, y sin fotos de tu puesto real.

**Dónde va:** mosaico de la pantalla de inicio. Colores: de azul hielo `#9CCBFF` a cobalto `#2F5BFF`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: the hero in a calm, modern engineering office early in the morning, seated at a desk with two monitors and a headset around his neck. On the screens, a large generic 3D assembly of an industrial machine frame is drawn as clean blue wireframe and shaded parts, inside an invented interface with no recognisable software and no readable text. Beside the keyboard lie a printed drawing with an empty title block, a red pen and a cup of coffee. His aura is subtle and cool blue: focused work mode, not battle mode. Palette: ice blue #9CCBFF to cobalt #2F5BFF, white daylight from a large window, soft grey shadows. Medium-wide shot from behind his shoulder; the monitors and the hero share the centre. No company names, logos or badges anywhere.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the 3D assembly on the screen rotates slowly, daylight shifts a little across the desk, steam rises from the coffee and the blue aura breathes softly.
```

### 5. Deporte y cuidado

**Qué muestra:** Entreno al amanecer en una azotea: pesas, comida preparada y la luna que se va. Sueño, comida y entreno en una sola escena.

**Dónde va:** mosaico de la pantalla de inicio. Colores: de menta `#A6F5DB` a esmeralda `#12B886`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: sunrise training on a city rooftop. The hero, in a sleeveless training top and shorts, lifts a heavy dumbbell overhead with a bright green aura; drops of sweat catch the light. A jump rope and a water bottle lie at his feet. On a bench beside him: a meal-prep box with rice, chicken and vegetables and a bowl of fruit. In the sky, the pale crescent of the setting moon fades on one side while the sun rises on the other. Palette: mint #A6F5DB to emerald #12B886, warm sunrise orange on the skin, long morning shadows. Full-body shot from a low angle; the hero and the bench fill the centre and the sky gradient runs to every edge.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the hero lifts and lowers the dumbbell in one smooth repetition, sweat drops glint, the green aura pulses with the lift, the sun rises a touch while the moon fades.
```

### 6. Música y entretenimiento

**Qué muestra:** Tú tocando y cantando en un estudio en casa con amigos en silueta; pósters inventados y un mando de consola para series, anime y juegos.

**Dónde va:** mosaico de la pantalla de inicio. Colores: de lavanda `#CFC2FF` a índigo eléctrico `#5B3BF0`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: a jam session in a small, cosy home studio at night. The hero plays an electric guitar and sings into a microphone, mouth open mid-note; two friends are partly visible behind him as soft silhouettes, one on drums and one on keys. The speakers pulse with visible sound waves drawn as violet energy rings, and musical notes float up as sparkles. On the wall, posters of invented anime and series with no readable text; a shelf of figures, and a TV with a game controller on the sofa. Palette: lavender #CFC2FF to electric indigo #5B3BF0, warm lamp light and a neon purple rim light. Medium shot with a slight tilt; the hero fills the centre and the room continues softly to the edges.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the speaker rings pulse to a steady beat, notes drift upward and fade, the guitar strings vibrate and the lamp light flickers softly.
```

### 7. Con mi novia

**Qué muestra:** Vosotros dos al atardecer en una colina, compartiendo auriculares junto a un mapa de planes. Solo si ella quiere salir.

**Dónde va:** mosaico de la pantalla de inicio. Colores: de rubor `#FFC6DA` a rosa intenso `#FF3D7F`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Una foto que ella elija, solo con su permiso
4. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: the hero and his girlfriend, drawn from the photo she chose, sit close together on a blanket on a hilltop at sunset, sharing a pair of headphones and looking at the city lights switching on below. Next to them lie a picnic basket and a small paper map with a route of plans drawn in pink marker. A soft pink aura surrounds both of them; petals and tiny heart-shaped sparkles drift in the air. Tender and calm, no action poses. Palette: blush #FFC6DA to rose #FF3D7F sky, warm gold sun, violet dusk shadows. Wide shot, the couple seen three-quarters from behind in the centre of the frame; the sunset sky extends to every edge.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: petals and heart sparkles drift, hair and the blanket move in a light breeze, the city lights twinkle on and the sun dips slightly.
```

### 8. Metas

**Qué muestra:** Tú en una cumbre al amanecer con siete esferas doradas en círculo sobre la mano, tus siete metas, y luz que sube del valle: ahorro e inversión.

**Dónde va:** mosaico de la pantalla de inicio. Colores: de girasol `#FFE58A` a naranja `#FF8A00`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: the hero stands on a mountain summit at dawn with one palm open; above it, seven glowing golden orbs float in a perfect circle, each with a soft inner light. Some orbs shine brightly and others are dimmer, like goals at different stages. Small coins of light rise from the valley below like particles and gather into the orbs: savings and investment becoming goals. A small flag planted beside him flutters in the wind. Palette: sunflower #FFE58A to orange #FF8A00, cool blue mountains, pink dawn clouds. Wide shot from a low angle; the hero and the circle of orbs fill the centre and the sky continues calmly to the edges.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the seven orbs orbit slowly in their circle and glow one after another, coins of light rise from the valley and the flag flutters.
```

### 9. Mi tiempo

**Qué muestra:** Tú meditando ante un reloj gigante de 24 horas con tu jornada real: trabajo en azul, comida en lila, horas libres en verde y la noche en añil.

**Dónde va:** mosaico de la pantalla de inicio. Colores: de cielo pálido `#BFE6FF` a aciano `#3F7BFF`.

**Adjunta, en este orden:**

1. Tu foto
2. La hoja del personaje
3. Su viñeta de la lámina (paso 2), recortada: guía el encuadre y la luz

**Prompt de imagen:**

```text
Original anime key art in the look of a 1990s Japanese shonen action TV series. Bold, confident ink outlines of varying weight; two-tone cel shading with hard-edged shadows; hand-painted gradient skies; saturated colours. Energy is drawn the classic way: a flickering flame-shaped aura that hugs the silhouette, sharp radial speed lines, glowing particles and small four-pointed sparkles. Warm key light from the upper left and a coloured rim light from behind that matches this scene's palette. The recurring hero is an original character based on my photo and on the character sheet I attach: same face shape, hairstyle and skin tone, translated into this anime style; spiky dark hair lifted slightly by the aura; determined, friendly expression; athletic build; dark navy technical jacket with orange details over a white T-shirt, dark trousers, white trainers. His design is identical in every image. Everything is original: no existing anime characters, no logos, no brand names.

Scene: the hero sits cross-legged in mid-air, meditating calmly in front of an enormous translucent clock face that fills the sky. The dial is a 24-hour ring: the work hours from seven to one and from two to six glow cobalt blue, the lunch hour glows lilac, the free evening hours glow mint green and the night is deep indigo with a small moon; the sun rises on the left of the ring. Small floating hourglasses and calendar pages drift around him. A thin white aura, focused and serene. Palette: pale sky #BFE6FF to cornflower #3F7BFF, mint #20D39B accents, indigo night. Medium-wide shot; the hero sits in the centre, in front of the dial, and the sky gradient extends to every edge.

Format: 16:9, 1920x1080 or larger. Keep the hero and the key objects inside the central area of the frame, about the middle 55 % of the width and 75 % of the height; the background continues calmly to every edge, because the dashboard crops this image to shapes from nearly square to about 2:1. Sharp focus, clean edges, rich detail in the centre and calmer detail towards the borders. No text, no letters, no numbers, no logos, no watermark anywhere in the image.
```

**Prompt de animación** (adjunta la imagen final):

```text
Animate the attached image as a seamless 5-second loop for a dashboard tile. Locked-off camera: no zoom, no pan, no cuts. Keep the composition, the colours and the hero's face and design exactly as in the image; the last frame matches the first. No new objects, no text. Only subtle, continuous motion: the clock hand sweeps slowly, the ring segments glow softly, the hourglasses turn and the hero floats gently up and down.
```

## Para llevarlos más lejos

Son ideas para afinar los prompts a tu gusto. Cada una trae una frase en inglés que puedes añadir o cambiar.

- **Tus referencias de Dragon Ball Z.** Adjúntalas como referencia de estilo: línea, color, auras. No escribas nombres de series ni de personajes en el prompt, porque muchos generadores lo bloquean y el resultado debe ser tuyo. Para acercarte más a ese look: *"thick tapered ink lines, airbrushed highlights on hair, painted cel backgrounds with soft watercolour skies, 4:3 TV anime colour palette"*.
- **Niveles de poder.** De cada sección puedes hacer tres versiones: en calma, cargando energía y a plena potencia. Solo cambia el aura: *"calm, no aura"*, *"charging: a thin aura and small rising particles"*, *"full power: a towering golden flame aura, crackling energy and wind-blown debris"*. Hoy el panel muestra una sola imagen por sección. Si te gusta la idea, se puede hacer que la cambie según el avance (metas cumplidas, horas de la semana…).
- **Plano de impacto.** Para las escenas de acción (deporte, música), un fotograma típico del anime de los 90: *"impact frame: inverted colours for a split second, heavy speed lines converging on the hero, dramatic low angle with strong foreshortening"*. Úsalo con cuidado, porque en un mosaico pequeño se lee peor que una escena tranquila.
- **La hora del día como firma.** Cada sección tiene su luz: amanecer en Deporte y Metas, hora dorada en Contenido, noche en Love Moon y Música, atardecer con tu novia, mañana en Leadec. Si mantienes esa hora, cada mosaico se reconoce de un vistazo aunque las imágenes se parezcan.
- **Textura de época.** Para que parezca sacado de la tele de entonces: *"subtle film grain and slight colour bleed of a 1990s TV broadcast"*. Mejor en pequeñas dosis, porque el panel se ve en pantallas nítidas.
- **Un bucle sin salto.** Si la herramienta de vídeo deja poner fotograma inicial y final, pon la misma imagen en los dos. Pide movimientos pequeños y continuos (aura, partículas, pelo, luz) y nunca giros de cámara ni cambios de cara.
- **Más vistas del personaje.** Si en alguna escena se te deforma la cara, haz una segunda hoja solo con expresiones (sonriendo, concentrado, gritando al cargar energía) y adjúntala también.

## Qué no debe salir

- **Leadec:** ni fotos de tu puesto, ni logos, ni planos reales. El conjunto 3D tiene que ser genérico.
- **MAG:** nada de fábricas ni máquinas propias. MAG diseña y programa, no fabrica.
- **Ningún software CAD/CAM reconocible** en pantallas ni interfaces. Los controles de máquina sí pueden salir.
- **Tu novia:** solo con su permiso y con la foto que ella elija. Sin ubicaciones reales.
- **Sin texto en las imágenes:** el panel pone los títulos.
