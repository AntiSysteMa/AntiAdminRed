# Animaciones del panel

Cada imagen del panel es un vídeo en bucle de 5 s: 150 fotogramas a 30 fps, hecho con HyperFrames. Aquí solo está el código. Las imágenes y los vídeos no se suben a GitHub: viven en el panel.

| Archivo | Qué hace |
|---|---|
| `engine.js` | El motor del bucle. Mueve el dibujo (ondas, viento, vaivén, calima, respiración) y pinta la luz encima (giros, brillos, chispas, partículas, parpadeos). A los 5 s todo vuelve a su punto de partida. |
| `build.py` | Tiene la lista de efectos de cada sección y monta un proyecto de HyperFrames por sección. |
| `render.sh` | Renderiza el vídeo, lo codifica y saca el póster, que es el primer fotograma. |
| `medir.py` | Compara cada bucle con tu imagen. Mide el movimiento, el salto al cerrar el bucle, el color y la nitidez de lo que no se mueve. |

## Rehacer una animación

Necesitas Python 3 con Pillow y numpy, Node con `npx`, y ffmpeg.

1. Guarda tu imagen como `src/<sección>.jpg`. Las secciones son mag, leadec, deporte, musica, metas, lovemoon, pareja, tiempo y contenido.
2. Ejecuta `npm install`. Solo hace falta la primera vez: instala GSAP 3.12.5.
3. Ejecuta `python3 build.py <sección>`. Crea `proj/<sección>/`.
4. Ejecuta `./render.sh <sección>`. Deja `out/<sección>.mp4` y `out/<sección>.jpg`.
5. Ejecuta `python3 medir.py prueba out <sección>`. Guarda las medidas en `qa/prueba.json` y una hoja con cuatro fotogramas y un mapa de lo que se mueve.
6. El vídeo y el póster se suben al panel como recursos del artefacto (pídemelo y lo hago). Sus ids van a `config/imagenes`.

Si cambias una imagen, revisa en `build.py` las posiciones de sus efectos. Las posiciones están en % de la imagen y los tamaños de las máscaras, en píxeles.

Lo comprobé el 14-dic-2026 con HyperFrames 0.10.43 y ffmpeg 6.1.1: estos scripts vuelven a generar el vídeo de MAG publicado, idéntico byte a byte. Con otras versiones el resultado puede variar un poco.
