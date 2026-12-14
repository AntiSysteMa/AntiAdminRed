# Análisis de calidad de la Sala del Tiempo (versión 17)

14 de diciembre de 2026. Panel publicado como versión 17 en https://claude.ai/artifact/DwdWnBRwBDwiZFUbAzyEh3. En el historial del artefacto hay además una versión 18 («v17.1»). Solo cambia el prompt de Contenido del Taller, que ahora describe tu imagen final.

Este documento recoge la revisión completa que pediste: cada animación medida fotograma a fotograma, cada sección probada en móvil, en el ancho de junto al chat y en escritorio, cada botón nuevo probado con pruebas automáticas, los fallos que aparecieron y lo que queda por hacer. Las cifras salen de mediciones, no de estimaciones a ojo; el método está en el apartado 1.

## En pocas palabras

- **El panel ya no es solo para mirar.** Todo lo que apuntas se puede corregir (tareas, trabajos, pasos, notas, bloques de tiempo, días de salud, recetas, películas, series, planes y metas), y lo que borras o editas tiene «Deshacer».
- **Apuntar lleva dos toques desde cualquier página**: el botón + (o la tecla N) abre una hoja para nota, tarea, paso o tiempo, con la sección ya elegida según dónde estés.
- **«Para hoy»** en la cabecera dice cuántas cosas vencen hoy o mañana y las abre de un toque.
- **Las nueve animaciones se rehicieron** con un motor nuevo que mueve también el dibujo (agua, viento, ondas, islas) y cierra el bucle sin salto: el corte cada 5 s es entre 1,7 y 5,2 veces más pequeño que en la versión anterior.
- **Diez fallos corregidos**, dos de ellos serios: un guardado que podía perderse y un doble toque que tachaba dos pasos.
- **Lo que queda**: cuatro límites conocidos y explicados en el apartado 7, ninguno a medias.

## 1. Qué se revisó y cómo

| Qué | Cómo | Resultado |
|---|---|---|
| Las 9 animaciones | Los 150 fotogramas de cada vídeo comparados entre sí y con tu imagen original | Cierre del bucle entre 1,7 y 5,2 veces más limpio; más fieles a tu imagen en 8 de 9 |
| Las 10 páginas con tus datos reales | Navegador automático: móvil de 390 px en modo oscuro y escritorio de 1280 px en claro | 20 de 20 sin errores y sin desplazamiento lateral |
| Ancho de 720 px (panel junto al chat) | Las 10 páginas con datos de ejemplo | 10 de 10 sin errores |
| Base de datos vacía | Las 10 páginas sin ningún dato | 10 de 10 sin errores y sin escribir nada al abrir |
| Botones y funciones nuevas | 29 comprobaciones de interacción (apartado 6) | Todas correctas tras corregir los fallos 1 y 2 |
| Tus datos tras publicar | Lectura de cada colección de la base de datos | Idénticos a la copia previa: no se perdió ni se escribió nada |

Las pruebas del panel usan una base de datos falsa dentro del navegador, copiada de la tuya: nunca tocaron tus datos reales. Las capturas de pantalla se quedaron fuera de GitHub porque muestran tus fotos.

## 2. Fallos encontrados y corregidos

| # | Dónde | Qué pasaba | Arreglo |
|---|---|---|---|
| 1 | Todo lo que lanza partículas (guardar el día, Hecho, ahorro, entregar…) | El panel esperaba hasta 1,5 s a que las partículas llegaran a tu nivel de poder antes de guardar. Si cerrabas en ese momento, el dato se perdía | Guarda en cuanto el elemento termina de disolverse (unos 0,6 s); lo que espera a las partículas es la cifra de poder, así el efecto se mantiene |
| 2 | Ruta, «Solo tú», «Para pensar» y botones de borrar | Un doble toque rápido en «Hecho» tachaba dos pasos: el segundo toque caía sobre el paso que acababa de subir | Cada botón que tacha, quita o borra ignora un segundo toque durante 1,4 s |
| 3 | «Para hoy» y menú … | El desplegable quedaba por debajo de la etiqueta «Proyectos · 1 de 3», las flechas y los puntos del carrusel, porque estaban en la misma capa | Va por encima del carrusel y del botón +, y por debajo de las hojas |
| 4 | Hojas de apuntar y editar en escritorio | Ocupaban 980 px porque una regla de estilo anulaba a otra | 700 px, centradas |
| 5 | Trabajos de Leadec en móvil | El lápiz y la × se partían en dos líneas | Van juntos al lado del título |
| 6 | Ruta y «Para pensar» en móvil | «Editar» y «Quitar» en texto hacían saltar la fila a dos líneas | Iconos de lápiz y × que dicen su nombre al pasar el ratón |
| 7 | «Solo puedes hacerlo tú» en móvil | El texto de ayuda se cortaba («Algo que solo tú puedes ha…») | «Algo que solo haces tú» |
| 8 | Semana de Mi tiempo | La línea roja de «ahora» podía quedarse con el toque destinado al bloque de debajo | La línea ya no recibe toques |
| 9 | Imagen de cabecera de cada sección | El recuadro no era 3:4 y dejaba bandas borrosas | Recuadro 3:4 exacto en escritorio y en móvil; la imagen se ve entera |
| 10 | Vídeos | Dependían de la reproducción automática del navegador | El panel los arranca solo cuando se ve al menos el 15 % y los para al salir de pantalla o cambiar de pestaña |

## 3. Animaciones, una por una

### Qué cambia en el motor

La primera versión solo dibujaba luz por encima de tu imagen (brillos, partículas, barridos). La segunda trabaja en dos capas:

1. **Píxeles**: mueve lo que ya está dibujado con deformaciones suaves y locales: ondas (bandera, dragón, pelo, tira de película), agua que corre (dos copias de la textura que se alternan, así el agua nunca salta), aire caliente, islas y nubes que flotan, acuarela que respira y cuerdas que vibran al pulsarlas.
2. **Luz**: giros, luz que recorre bordes, brillos en el color de tu dibujo, chispas, partículas y barridos.

Cada efecto se repite un número entero de veces en los 5 s, o empieza y acaba fuera de la imagen, así que el último fotograma encaja con el primero por construcción. El texto (logos, nombres de grupos) y las caras de las fotos reales no se tocan nunca.

### Medidas antes (versión 16) y ahora (versión 17)

Qué mide cada columna (niveles de 0 a 255, a media resolución):

- **Movimiento**: cambio medio entre un fotograma y el siguiente. Más alto, más vivo.
- **Cierre del bucle**: diferencia entre el último fotograma y el primero. Más bajo, menos salto cada 5 s.
- **Cierre / movimiento**: el cierre comparado con un paso normal. Cerca de 1, el salto no se distingue de un fotograma más. Si el cierre está por debajo de 1, el salto es mínimo aunque esta proporción salga alta.
- **Zona que se mueve**: parte de la imagen que cambia de forma visible.
- **Cambio de color**: desviación media del color frente a tu imagen. Por debajo de 2 es muy difícil de notar.
- **Fidelidad zonas quietas**: parecido con tu imagen donde no hay movimiento. 40 dB o más es prácticamente idéntico.
- **Temblor zonas quietas**: cambio que queda donde todo debería estar quieto. Más bajo, mejor.

| Animación | Movimiento | Cierre del bucle | Cierre / movimiento | Zona que se mueve | Cambio de color | Fidelidad zonas quietas | Temblor zonas quietas |
|---|---|---|---|---|---|---|---|
| MAG Industries | 0,42 → 0,48 | 3,38 → 0,65 | 8,1 → 1,4 | 30,6 % → 18,3 % | 1,07 → 1,19 | 39,0 → 41,1 dB | 0,07 → 0,04 |
| Leadec | 0,10 → 0,10 | 2,05 → 0,58 | 21,5 → 5,8 | 26,3 % → 16,7 % | 1,87 → 1,76 | 38,5 → 41,1 dB | 0,26 → 0,44 |
| Deporte y cuidado | 0,24 → 0,43 | 1,49 → 0,84 | 6,2 → 2,0 | 26,3 % → 29,5 % | 0,37 → 0,24 | 36,0 → 39,5 dB | 0,16 → 0,09 |
| Música y entretenimiento | 0,43 → 0,54 | 1,26 → 0,76 | 2,9 → 1,4 | 10,8 % → 9,3 % | 2,31 → 1,75 | 34,4 → 37,3 dB | 0,06 → 0,08 |
| Metas | 0,10 → 0,16 | 1,05 → 0,52 | 10,7 → 3,2 | 17,0 % → 21,8 % | 1,41 → 0,88 | 37,7 → 41,1 dB | 0,11 → 0,09 |
| Love Moon | 0,05 → 0,03 | 0,66 → 0,20 | 13,0 → 6,4 | 16,1 % → 4,6 % | 3,14 → 1,91 | 39,2 → 40,7 dB | 0,07 → 0,07 |
| Con mi novia | 0,11 → 0,12 | 0,77 → 0,36 | 6,8 → 3,0 | 11,3 % → 12,2 % | 2,08 → 1,71 | 35,5 → 38,1 dB | 0,11 → 0,08 |
| Mi tiempo | 0,23 → 0,38 | 1,41 → 0,83 | 6,1 → 2,2 | 23,3 % → 32,7 % | 0,54 → 0,35 | 30,5 → 25,4 dB | 0,12 → 0,10 |
| Contenido | 0,06 → 0,13 | 1,74 → 0,41 | 31,1 → 3,3 | 15,5 % → 15,8 % | 1,45 → 1,63 | 38,0 → 40,7 dB | 0,22 → 0,08 |

| Animación | Cierre: veces más limpio | Cierre / movimiento: veces mejor | Movimiento máximo |
|---|---|---|---|
| MAG Industries | 5,2 × | 6,0 × | 0,47 → 0,89 |
| Leadec | 3,6 × | 3,7 × | 0,17 → 0,48 |
| Deporte y cuidado | 1,8 × | 3,2 × | 0,38 → 0,63 |
| Música y entretenimiento | 1,7 × | 2,1 × | 0,63 → 0,86 |
| Metas | 2,0 × | 3,4 × | 0,20 → 0,20 |
| Love Moon | 3,2 × | 2,0 × | 0,10 → 0,08 |
| Con mi novia | 2,1 × | 2,3 × | 0,28 → 0,18 |
| Mi tiempo | 1,7 × | 2,8 × | 0,36 → 0,48 |
| Contenido | 4,2 × | 9,5 × | 0,14 → 0,48 |

El cierre absoluto mejora entre 1,7 y 5,2 veces y, comparado con el movimiento de cada una, entre 2,0 y 9,5 veces. La fidelidad de las zonas quietas sube en 8 de 9 y el cambio de color baja en 7 de 9; las dos que suben de color (MAG y Contenido) se quedan por debajo de 2.

### MAG Industries

- **Ahora**: la luz gira sobre los álabes, el aire caliente tiembla a la salida del motor, la mancha de tinta de abajo respira, un brillo recorre la carcasa, se desplazan motas azules y parpadean las luces de las alas.
- **Antes**: solo luz por encima, y el mayor salto al cerrar el bucle de los nueve (3,38).
- **Veredicto**: el mejor bucle del conjunto (cierre / movimiento 1,4) y más fiel en las zonas quietas (39,0 → 41,1 dB).
- **Límite**: los álabes no giran de verdad. Girar el dibujo entero deforma la perspectiva; la luz que gira da la sensación de giro sin romper el dibujo.

### Leadec

- **Ahora**: el engranaje gira ajustado a su propia simetría, una luz da la vuelta a la brida y baja por el eje, el robot suelda a ráfagas con chispas naranjas, sube polvo y la aguada marrón respira.
- **Antes**: el movimiento era tan lento que el salto del cierre equivalía a 21,5 pasos normales.
- **Veredicto**: el cierre baja de 2,05 a 0,58, menos de un nivel de 255 de media. La proporción (5,8) sigue alta solo porque el fondo se mueve muy despacio (0,10).
- **A tener en cuenta**: el temblor de zonas quietas sube de 0,26 a 0,44 porque el barrido de luz y la aguada tocan casi toda la lámina con cambios de menos de 1 nivel. No es ruido de compresión. El logo y su subtítulo quedan quietos a propósito.

### Deporte y cuidado

- **Ahora**: las tres cascadas corren sin saltos, las cuatro islas flotan, el aura tiembla y chisporrotea, salta el sudor, salen rayas de velocidad del puño y se mueven las nubes.
- **Antes**: el agua y las islas estaban quietas; solo había efectos por encima.
- **Veredicto**: casi el doble de movimiento (0,24 → 0,43) y la lámina más fiel en sus zonas quietas (36,0 → 39,5 dB). Es la que más cambia a la vista.
- **Límite**: los personajes no hacen flexiones ni golpean. Eso pide un modelo de vídeo generativo; el prompt de animación está en el Taller.

### Música y entretenimiento

- **Ahora**: las cuerdas se pulsan dos veces y vibran, la bobina gira, los dos rayos destellan en su amarillo, la mancha naranja respira y suben notas de la guitarra.
- **Veredicto**: cierre / movimiento 1,4, el segundo mejor bucle después de MAG. Solo se mueve el 9,3 % de la imagen: los nombres de los grupos quedan quietos y legibles. El color se acerca a tu imagen (2,31 → 1,75).
- **Límite**: la persona que canta no se mueve.

### Metas

- **Ahora**: las siete esferas se encienden por turnos, una luz sube por el camino, el cuerpo del dragón ondula, la bandera de la cima ondea, pasan nubes y suben motas doradas.
- **Antes**: el dragón y la bandera estaban quietos, y el salto del cierre equivalía a 10,7 pasos normales.
- **Veredicto**: cierre a la mitad (1,05 → 0,52), color más fiel (1,41 → 0,88) y zonas quietas en 41,1 dB.
- **Límite**: el dragón ondula en su sitio; volar o girar la cabeza pide vídeo generativo.

### Love Moon

- **Ahora**: la acuarela se intensifica y se relaja, las colas de los dos zorros se mecen a destiempo, una luz recorre el borde de la luna y las estrellas titilan por turnos.
- **Antes**: una luz rosa y violeta que respiraba le cambiaba el color a la imagen: era el mayor desvío de color de la primera versión (3,14).
- **Veredicto**: color 3,14 → 1,91 y solo se mueve el 4,6 % (antes el 16,1 %). Es tu excepción minimalista y ahora se comporta como tal. Su cierre (0,20) es el más pequeño del conjunto.

### Con mi novia

- **Ahora**: el cielo pintado se desplaza, el sol respira, caen pétalos por los bordes y por el hueco del cielo y sube vapor del corazón. Las fotos, y sobre todo las caras, no se tocan.
- **Veredicto**: cierre a menos de la mitad (0,77 → 0,36), color más fiel (2,08 → 1,71) y zonas quietas 35,5 → 38,1 dB.
- **Límite**: por la regla de las fotos reales, nada se anima dentro de ellas.

### Mi tiempo

- **Ahora**: el pelo y la chaqueta se mueven con el viento, la luz recorre los engranajes y el borde de la esfera, la cúpula brilla, la mano y el reloj resplandecen, y hay arena, polvo y estrellas.
- **Veredicto**: la más viva del conjunto (se mueve el 32,7 %) y con el cierre casi a la mitad (1,41 → 0,83).
- **Lo que empeora y por qué**: la fidelidad de zonas quietas baja de 30,5 a 25,4 dB. Hay dos causas: los brillos y las partículas están encendidos también en el primer fotograma, y el vídeo mide 1 px menos de alto que tu imagen (1151 → 1150 px) porque el formato de vídeo exige medidas pares. Como el póster es ese mismo primer fotograma, al empezar no hay salto. A resolución completa, el primer fotograma se separa de tu imagen 4,14 de media (MAG 2,13; Deporte 3,84).

### Contenido

- **Ahora**: la tira de película ondula como una cinta, un brillo recorre el cigüeñal, parpadea el punto rojo de grabación, las luces respiran y sube vapor del café.
- **Antes**: el peor cierre relativo de la primera versión: el salto equivalía a 31,1 pasos normales.
- **Veredicto**: la mayor mejora del conjunto, 9,5 veces en cierre relativo, y zonas quietas 38,0 → 40,7 dB.
- **Límite**: el cigüeñal no gira en 3D.

### Codificación, póster y peso

- Los nueve: 5 s a 30 fotogramas por segundo (150 fotogramas), H.264 de alta calidad (crf 15) con el ajuste para grano, que respeta la textura del papel.
- Todos los fotogramas con la misma calidad y un solo fotograma clave por bucle, para que el último y el primero no se diferencien por la compresión.
- Se probaron siete combinaciones de ajustes y un método de «bucle cerrado» que corrige el último tramo antes de codificar. Ninguno mejoró al ajuste elegido.
- El póster de cada vídeo es exactamente su primer fotograma: la diferencia es solo la compresión JPEG (entre 1,6 y 2,2 de 255). Al empezar a reproducirse no hay salto.
- El panel solo descarga un vídeo cuando va a reproducirlo; antes, solo sus datos básicos.

| Animación | Vídeo | Póster |
|---|---|---|
| MAG Industries | 1,17 MB | 204 KB |
| Leadec | 1,32 MB | 314 KB |
| Deporte y cuidado | 2,46 MB | 334 KB |
| Música y entretenimiento | 1,66 MB | 371 KB |
| Metas | 1,59 MB | 254 KB |
| Love Moon | 0,44 MB | 163 KB |
| Con mi novia | 0,77 MB | 276 KB |
| Mi tiempo | 3,12 MB | 409 KB |
| Contenido | 1,91 MB | 290 KB |
| **Total** | **14,4 MB** | **2,6 MB** |

## 4. Secciones del panel: crítica y cambios

### Cabecera (en todas las páginas)

- **Antes**: fecha, horas libres, estado de guardado y nivel de poder. No había forma de saber de un vistazo qué vencía hoy.
- **Ahora**: «Para hoy» con el número de pendientes, o una marca y «Todo al día». Al tocarlo, la lista de lo que vence hoy, lo vencido y lo de mañana, cada cosa con «Abrir». El menú … reúne apuntar, copia de seguridad, pausar animaciones, personalizar el inicio y los atajos de teclado.

### Inicio

- **Se mantiene tu estructura**: carrusel de proyectos, «cómo va» y seis mosaicos. No se añadió ninguna pestaña.
- **Nuevo**: el botón + flotante (en móvil solo el icono) para apuntar sin entrar en ninguna sección.
- **Límite**: los mosaicos anchos de escritorio mantienen las bandas difuminadas (apartado 7).

### MAG Industries, Love Moon y Contenido

- **Antes**: en la ruta solo se podía marcar hecho o quitar; «Solo tú» y «Para pensar» no se podían corregir, y una errata obligaba a borrar y reescribir.
- **Ahora**: un bloque «Ahora» arriba con el siguiente paso, su botón «Hecho» y lo que vence en esa sección. En la ruta, «Hacer ahora» sube cualquier paso al primer puesto. Cada paso, cada «Solo tú» y cada «Para pensar» tiene lápiz para editar y ×, y todo se puede deshacer.
- **Ruta vacía**: dice cómo apuntar el primer paso en vez de quedarse en blanco.

### Leadec

- **Ahora**: lápiz y × junto al título de cada trabajo. La edición deja cambiar título, entrega, estado y horas. «Horas reales» se rellena con lo que ya tenía y pasa a llamarse «Cambiar horas». Borrar se puede deshacer.
- **Se mantiene**: solo títulos genéricos, con la nota visible en la página.

### Deporte y cuidado

- **Antes**: solo se podía apuntar el día de hoy; un día olvidado se perdía.
- **Ahora**: flechas y calendario para ir a cualquier día pasado (nunca futuro). Tocar una barra de sueño o de calorías abre ese día. La tarjeta dice «Hoy» o «Ese día» para que no haya dudas. La rutina se edita tocando su nombre y las recetas con el lápiz.

### Música y entretenimiento

- **Ahora**: las series tienen −1 además de +1, para corregir un toque de más. Películas, proyectos y series se editan con el lápiz.

### Con mi novia

- **Ahora**: planes y fechas editables, con deshacer al borrar. La conexión con Love Moon sigue pendiente de diseño y de su permiso.

### Metas

- **Ahora**: cada meta se edita entera (título, objetivo, ahorrado, avance y fecha), con deshacer.

### Mi tiempo

- **Antes**: solo se veía la semana actual, y un bloque apuntado no se podía cambiar ni borrar desde el panel.
- **Ahora**: semana anterior y siguiente, con «Volver a esta semana», y las cifras dicen de qué semana hablan. Tocar un bloque lo abre para cambiarlo o borrarlo. «Últimos apuntados» muestra los cinco más recientes con lápiz y ×. La cabecera tiene un bloque «Hoy» con lo apuntado del día.
- **Se mantiene**: tocar un hueco libre apunta un bloque en él.

### Taller de imagen

- Al subir un vídeo, el panel crea su póster (el primer fotograma) solo.
- El prompt de Contenido describe ya tu imagen final, igual que en `panel/prompts-imagenes.md`.

## 5. Botones y funciones nuevas

| Botón o función | Dónde | Qué hace |
|---|---|---|
| «Para hoy» | Cabecera | Cuenta y lista lo que vence hoy, lo vencido y lo de mañana; «Abrir» lleva a su sección |
| Menú … | Cabecera | Apuntar algo, descargar copia de seguridad, pausar o activar animaciones, personalizar el inicio y atajos |
| + Apuntar | Flotante, abajo a la derecha | Hoja con cuatro tipos: nota, tarea, siguiente paso y tiempo. La sección sale elegida según la página o el proyecto del carrusel. Guarda el borrador si cierras sin querer. Admite dictado |
| Lápiz | Cada elemento apuntado | Abre su hoja de edición con los campos de su tipo, más «Borrar» |
| Deshacer | Aviso inferior (8 s) y Ctrl/Cmd+Z | Revierte lo último: borrar, editar, marcar hecho, apuntar |
| Hacer ahora | La ruta de cada proyecto | Sube un paso al primer puesto |
| Bloque «Ahora» | Cabecera de cada sección, cuando hay un siguiente paso o algo que vence | El siguiente paso con «Hecho» y lo que vence en esa sección |
| ‹ fecha › | Deporte | Apuntar o corregir cualquier día pasado |
| Barras de 14 días | Deporte | Tocar una abre ese día |
| −1 | Series | Resta un episodio |
| ‹ semana › | Mi tiempo | Semana anterior y siguiente, y «Volver a esta semana» |
| Tocar un bloque | Semana de Mi tiempo | Lo abre para cambiarlo o borrarlo |
| Últimos apuntados | Mi tiempo | Los cinco bloques más recientes, con lápiz y × |
| Copia de seguridad | Menú … | Descarga `sala-del-tiempo-AAAA-MM-DD.json` con todo el panel |
| Pausar animaciones | Menú … | Para todos los vídeos y efectos; se recuerda en ese navegador |
| Teclado | Todo el panel | N apunta, Esc cierra (hoja, luego menú, luego vuelve al inicio), Tab no se sale de la hoja abierta, ← → mueven el carrusel |

## 6. Pruebas de interacción

Las 29 comprobaciones pasaron con la versión publicada:

1. «Para hoy» se abre y lista lo que vence, con su estado («Venció ayer») y su sección.
2. Tocar fuera lo cierra.
3. El menú … se abre con sus cuatro opciones y la lista de atajos.
4. Descargar copia de seguridad entrega `sala-del-tiempo-2026-12-14.json` y avisa «Copia de seguridad descargada.».
5. Pausar animaciones las para y queda recordado.
6. Esc cierra el menú.
7. El botón + abre «Apuntar algo» con el cursor ya en el texto.
8. Guardar una nota avisa «Apuntado en MAG Industries.»: la sección del carrusel ya venía elegida.
9. Deshacer la nota la borra y avisa «Recuperado.».
10. La tecla N abre la hoja.
11. El tipo «Tiempo» muestra categoría, día (hoy), hora, minutos y tipo.
12. Esc cierra la hoja.
13. El lápiz de una tarea abre su edición con título, fecha y nota.
14. Guardar cambios avisa «Cambios guardados.» con «Deshacer».
15. Deshacer devuelve la tarea exactamente a como estaba.
16. Borrar un trabajo de Leadec avisa con su título y ofrece «Deshacer».
17. Deshacer devuelve el trabajo con todos sus campos.
18. El lápiz de un paso de la ruta abre su texto.
19. Guardar el paso cambiado avisa «Cambiado.» con «Deshacer».
20. Semana anterior muestra «7–13 dic» y las cifras dicen «la semana pasada».
21. «Volver a esta semana» vuelve a «14–20 dic».
22. Tocar un bloque de la semana abre su edición.
23. Día anterior en Deporte pasa a ayer y la tarjeta dice «Ese día».
24. Tocar una barra de sueño abre ese día.
25. Guardar ese día avisa «Guardado el 1 dic.» en menos de un segundo.
26. Serie −1 resta un episodio.
27. Esc dentro de una sección vuelve al inicio.
28. Un doble toque rápido en «Hecho» tacha un solo paso.
29. En móvil, la hoja de apuntar y «Para hoy» se ven completas y por encima de todo.

## 7. Límites conocidos y por qué

1. **Mosaicos anchos del inicio en escritorio** (Leadec y Mi tiempo en tamaño ancho): mantienen las bandas difuminadas arriba y abajo. Con la imagen 3:4 entera, al texto le quedarían unos 142 px. Si te molesta, ponlos en tamaño normal o grande desde «Personalizar el inicio».
2. **Bloques de 15 minutos en la semana**: son pequeños para el dedo en el móvil. Para corregirlos, usa «Últimos apuntados».
3. **Copia de seguridad, dictado y deshacer**: la copia solo funciona abriendo el panel en claude.ai o en la app de Claude; el dictado, en navegadores como Chrome o Edge y en la app de escritorio; deshacer guarda solo la última acción (8 s en el aviso, o Ctrl/Cmd+Z).
4. **Animaciones**: son movimientos sobre tu dibujo. Que un personaje actúe (flexiones, golpes, el dragón volando) pide un modelo de vídeo generativo; los prompts de animación de cada sección están listos en el Taller y en `panel/prompts-imagenes.md`.

Además, sin cambios desde antes: la conexión con Love Moon sigue pendiente de diseño y de su permiso, y las fechas y horas salen en el formato de tu navegador.

## 8. Cómo volver atrás

- **Panel**: la versión 16 sigue en el historial del artefacto. Para deshacer solo el cambio del Taller, se vuelve a la 17.
- **Animaciones**: los vídeos y pósters de la versión 16 siguen guardados. Para volver a uno, basta con poner sus ids en `config/imagenes` (pídemelo y lo hago).

| Sección | Vídeo v17 (en uso) | Póster v17 | Vídeo v16 | Póster v16 |
|---|---|---|---|---|
| MAG Industries | `7c03c8dd19cee5c7f87cf63a72e7c173` | `da5882398e232624575548eb2f6fe0f2` | `f52f42f53c5bbfe1531613c457a71454` | `81904be3dbb234c0cee325660b49ce6d` |
| Leadec | `410295aa18e6f94d4dea24d910b04484` | `552778fe5d4324206341a69f421ba1f4` | `0518f9d802132ea49a16f90ca30c0ecc` | `e4bdd057a03e999390866843549d8dd6` |
| Deporte y cuidado | `56164abca7e9d1437299ef1f9172d297` | `ede1351c7320432ae99a3554425efeef` | `a71599b989aba43953f178a4f1d3cb6f` | `02f356a6051e47854a5dc36f5121859d` |
| Música y entretenimiento | `4f339ae0f10a396496f758156cfb5488` | `65466871082dbf6a5ea053c26575fd68` | `0cbfad05409d9d4d48d24b6bf83bbd3a` | `35736051b8e8a98f08dff3da7431e4ea` |
| Metas | `af0fb76434dfd277c18bdcc211ace331` | `16e5d5d15df783854f4c55d511ba5a9f` | `b3d0939c14c5093f3cec4aba776b7b8b` | `b80f600dd0880fef8cd526cf48b8e429` |
| Love Moon | `62cfea072c35e6292883c25d8b539337` | `e2cdacc3c7a5c7a3b2f55fb63e9757ce` | `09124cc1fcdb2016cfa2b588921b9da0` | `6790cd80ea21ec4b086dd100a24bb9aa` |
| Con mi novia | `5a5e1cce41f29e0733aad02d625b598f` | `019193d875df4094d72bc186ca92ff1c` | `4fde351fc415c62a54c55349f99f9aa3` | `4b1c90819fbda47258fc0f8f66e4bd33` |
| Mi tiempo | `43e7a5570a925eb04a25da8bb3b1826a` | `6b02018ac93484809d1c7d3f543853a7` | `ceac4c16ade08b6388c663ff2fb4e05b` | `39dd19a474f63125fb05967ad4a4fd1c` |
| Contenido | `888ca6cd8a81e604f74bb5b953fbfa30` | `f027d365cc97215f022efdac0574046a` | `2360597d8a66037c6b7261b42834a370` | `207e2b7baacd8b690d46dbbe13816e2f` |

## 9. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Código del panel | `panel/centro-de-mando.html` |
| Motor de animación v2 y su construcción (guía en `LEEME.md`) | `panel/animaciones/engine.js`, `build.py`, `render.sh` |
| Script de medida de las animaciones | `panel/animaciones/medir.py` |
| Prompts de imagen y animación | `panel/prompts-imagenes.md` y Taller de imagen del panel |
| Preferencias de este navegador | `st-cap` (borrador de apuntar), `st-anim` (animaciones pausadas), `st-sel` (proyecto elegido en el carrusel) |

Las imágenes, los vídeos y las capturas no se suben a GitHub: viven solo en el panel.

## 10. Siguientes pasos recomendados

1. **Usar el botón + una semana** para todo lo que se te ocurra. Hoy `items`, `tiempo`, `salud` y `recetas` siguen vacías: «Cómo va», «Para hoy» y el nivel de poder se llenan con el uso.
2. **Descargar una copia de seguridad cada semana** desde el menú …
3. **Si quieres más acción en una imagen**, usar su prompt de animación con un modelo de vídeo y subir el resultado desde el Taller: el panel crea el póster solo.
