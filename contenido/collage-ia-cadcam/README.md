# Collage · IA aplicada al CAD/CAM («Lote marcado»)

Publicación de Instagram, 4:5. Cuadrícula tipológica como hoja de inspección.

| Archivo | Qué es |
|---|---|
| `collage-1080x1350.jpg` | **El que se sube a Instagram** |
| `collage.png` | Render a 2160×2700 |
| `collage.svg` | Vectorial autocontenido (texto en trazos) |
| `brief.md` | El encargo y las reglas que aplican |
| `philosophy.md` | Las decisiones de estilo |
| `attributions.md` | Fuente y licencia de cada foto |
| `build.py` + `crops.tsv` | Regeneran la pieza: `python3 build.py` |

**Qué cuenta:** 19 ruedas de turbina y rodetes fotografiados por el laboratorio de
NASA Glenn para inspección, en una cuadrícula como la de un conjunto de datos. Una pieza,
un rodete realmente dañado («DAMAGED COMPRESSOR IMPELLER», NARA 17445135), sale de su celda
en dorado y deja el hueco rayado en rojo: lo que un sistema de visión señala en un lote.

**Referencia de fondo (no se anuncia en la pieza):** estas fotos son el registro de
inspección visual de un laboratorio de propulsión; hoy ese mismo trabajo de comparar
piezas iguales para encontrar la distinta es lo que se entrena en un modelo de visión.

**Para ajustar:** posiciones, colores, tamaño de la pieza dorada y textos están arriba de
`build.py`; los encuadres de cada celda, en `crops.tsv`. Necesita Inkscape y librsvg
(en una sesión nueva: `apt-get install -y inkscape librsvg2-bin`).
