# SPEC — Sudoku simple (9x9)

**Estado:** ready-for-agent · **Origen:** informe de investigación `docs/research/simple-sudoku.md` (commit `6561bd7`) · **Tracker:** este repo (issues + `.scratch/simple-sudoku/issues/`)

## Problem Statement

Quien abre una web para jugar a una partida rápida de sudoku se encuentra una de dos cosas: una app cargada de anuncios, registro, rachas y notificaciones, o un clon mínimo que se rompe en detalles que se notan al segundo de jugar — una cuadrícula que no se puede navegar con el teclado, casillas editables que en realidad son pistas del puzzle, errores que no se marcan hasta que pierdes cinco minutos, un «nuevo juego» que te da otro puzzle imposible porque se generó mal, o una partida que se pierde al recargar la página.

El jugador no busca un sudoku «con extras»: busca empezar a jugar en dos segundos, tener pistas fiables, enterarse de cuándo se equivoca y poder dejar la partida y volver más tarde. Y quien quiera una referencia legible de cómo se construye un sudoku por dentro (resolver, generar con solución única, decidir la dificultad) no tiene una pieza pequeña que se pueda leer y abrir.

## Solution

Un sitio estático autónomo — HTML, CSS y JavaScript clásico, sin build, sin bundler, sin dependencias y sin recursos externos — que da una partida de sudoku 9x9 completa y fiable:

- Cuadrícula de 9x9 con pistas fijas no editables y casillas editables.
- Selección con el ratón y navegación completa con teclado (flechas, 1–9, Retroceso/Borrar).
- Resaltado de fila, columna y caja de la casilla seleccionada, y marcado de los conflictos (dígito repetido en fila, columna o caja).
- Nuevo juego con dificultad (Fácil, Medio, Difícil), generado en el propio navegador con solución única garantizada y aceptando una semilla para que los tests sean deterministas.
- Detección de victoria al completar las 81 casillas correctamente.
- Partida conservada en `localStorage`, envuelto en `try/catch` porque el almacenamiento puede fallar al abrir el sitio como fichero local.

Todo funciona abriendo el fichero con doble clic o sirviéndolo estáticamente: sin conexión, sin red, sin terceros.

## User Stories

1. Como jugador, quiero abrir una sola página y jugar, para no instalar ni configurar nada.
2. Como jugador, quiero que el sitio funcione sin conexión, para jugar en el tren.
3. Como jugador, quiero empezar una partida nueva al abrir la página, para jugar sin pasos previos.
4. Como jugador, quiero elegir la dificultad del puzzle nuevo (Fácil, Medio, Difícil), para que la partida se ajuste a mi nivel.
5. Como jugador, quiero que el puzzle nuevo tenga solución única, para no quedarme atascado adivinando.
6. Como jugador, quiero que el puzzle nuevo se genere rápido (menos de un segundo en un móvil normal), para no esperar.
7. Como jugador, quiero distinguir las pistas fijas de las casillas que puedo editar, para no intentar borrar el enunciado.
8. Como jugador, quiero que una pista fija no se pueda sobrescribir ni borrar, para no romper el puzzle por error.
9. Como jugador, quiero seleccionar una casilla con el ratón, para empezar a jugar sin leer instrucciones.
10. Como jugador, quiero escribir un dígito del 1 al 9 en la casilla seleccionada, para rellenar la cuadrícula.
11. Como jugador, quiero borrar el dígito de una casilla mía, para corregirme.
12. Como jugador, quiero moverme por la cuadrícula con las flechas, para jugar sin ratón.
13. Como jugador, quiero que el foco y la casilla seleccionada sean siempre la misma, para no perder el sitio.
14. Como jugador, quiero que fila, columna y caja de la casilla seleccionada se resalten, para ver de un golpe dónde puedo escribir.
15. Como jugador, quiero que se marquen las casillas que entran en conflicto con la seleccionada, para ver por qué mi dígito está mal.
16. Como jugador, quiero que cualquier dígito repetido en su fila, columna o caja quede marcado como conflicto, para enterarme de mi error en cuanto lo escribo.
17. Como jugador, quiero que el conflicto se señale con más que color (borde, icono o texto), para no depender sólo del color.
18. Como jugador, quiero saber cuándo he completado el sudoku, para que la partida termine sola y sin ambigüedad.
19. Como jugador, quiero que un tablero lleno pero incorrecto NO cuente como victoria, para que «ganar» signifique ganar.
20. Como jugador, quiero que al ganar se indique claramente, para saber que he terminado.
21. Como jugador, quiero que al recargar la página siga mi partida en curso, para no perder el progreso.
22. Como jugador, quiero que si el navegador no deja guardar, la partida siga funcionando igual, para que un fallo de almacenamiento no me impida jugar.
23. Como jugador, quiero un botón «nueva partida», para empezar de cero cuando me rinda.
24. Como jugador, quiero que el teclado numérico en pantalla funcione, para jugar en un móvil sin teclado físico.
25. Como jugador, quiero que los botones y las casillas sean lo bastante grandes (mínimo 24 px), para acertarles con el dedo.
26. Como jugador, quiero que el tablero se adapte al tamaño de la pantalla, para jugar en móvil y en escritorio.
27. Como lector de pantalla, quiero que cada casilla tenga una etiqueta legible («Fila 3, columna 5, vacío»), para saber dónde estoy.
28. Como lector de pantalla, quiero que la casilla seleccionada se anuncie como tal, para orientarme en el tablero.
29. Como jugador, quiero ver el temporizador de la partida, para saber cuánto llevo.
30. Como jugador, quiero que el temporizador se pause al cambiar de pestaña, para que no me cuente el tiempo que no estuve.
31. Como jugador, quiero anotar notas a lápiz en una casilla, para recordar candidatos mientras razono.
32. Como jugador, quiero que escribir un dígito limpio borre las notas de esa casilla, para no dejar contradicciones.
33. Como jugador, quiero que el modo notas se active y se desactive claramente, para no escribir notas sin querer.
34. Como jugador, quiero mostrar la solución cuando me rinda, para ver cómo iba.
35. Como jugador, quiero que mostrar la solución me pida confirmación, para no arruinar la partida por un clic distraído.
36. Como jugador, quiero un modo oscuro, para jugar de noche sin mancharme la pantalla.
37. Como jugador, quiero que el modo oscuro recuerde mi elección entre sesiones, para no volver a configurarlo.
38. Como desarrollador, quiero un generador que acepte una semilla, para que los tests den siempre el mismo puzzle.
39. Como desarrollador, quiero comprobar que un puzzle tiene solución única, para no publicar puzzles ambiguos por error.
40. Como desarrollador, quiero resolver los puzzles de referencia de Norvig y comparar con sus soluciones publicadas, para validar el resolvedor contra una fuente externa y no contra mí mismo.
41. Como mantenedor, quiero un glosario de dominio (casilla, pista, caja, conflicto, solución, dificultad, notas), para que código, tests y spec hablen el mismo idioma.
42. Como mantenedor, quiero que toda decisión sobre un hueco que el informe no fija quede anotada, para no repetir la investigación.
43. Como mantenedor, quiero que la lógica del juego no dependa del DOM, para poder probarla sin navegador.

## Implementation Decisions

- **Sin build, sin dependencias, sin módulos ES.** El informe advierte de que los módulos ES y los Web Workers fallan al abrir el sitio como fichero local; se descarta esa ruta por diseño. Se usan **scripts clásicos** (`<script src>` con variables globales en un espacio de nombres único), de modo que el mismo fichero funciona con doble clic y servido. Es la decisión que resuelve el hueco «sin verificar» del informe.
- **Módulos por responsabilidad**, con el vocabulario del glosario: `sudoku-core` (reglas puras: conflictos, resolver, generar, solución única), `storage` (persistencia tolerante a fallos), `app` (estado de la partida, entrada del usuario, render del tablero y del HUD).
- **Tablero como lista de 81 números.** Cero en casilla vacía; misma representación interna para el puzzle y para la partida. Las **pistas fijas** se guardan como máscara aparte, no como un valor especial dentro de los 81.
- **Costura única de lógica: las funciones puras de `sudoku-core`.** No leen el reloj, no leen el DOM, no leen `localStorage`; todo entra por argumento y todo sale por retorno. Cualquier prueba de comportamiento pasa por ahí, y la interfaz sólo las consume.
- **Resolvedor:** backtracking con la heurística de Norviz (casilla con menos candidatos primero). Se valida contra las soluciones publicadas de los puzzles de referencia del informe.
- **Generador:** rellenar una cuadrícula completa al azar (con semilla) y retirar pistas mientras la solución siga siendo única. Acepta semilla para determinismo en tests.
- **Dificultad por número de pistas** (Fácil 40–45, Medio 32–36, Difícil 26–30), con la advertencia del informe de que es una heurística y no mide la dificultad real. El informe deja huecos entre bandas; los valores concretos se fijan en `docs/decisions.md`.
- **Conflictos** se derivan del tablero en cada cambio (nunca se guardan): un dígito repite fila, columna o caja. La detección de victoria es «81 casillas llenas y cero conflictos», no «81 casillas llenas».
- **Accesibilidad como requisito, no como extra:** cuadrícula navegable con teclado, etiqueta descriptiva por casilla, conflictos señalados sin depender sólo del color, y objetivos táctiles de 24 px mínimo. No se usa `display: contents` en las filas del tablero accesible: el informe lo marca sin verificar y se evita la dependencia.
- **Persistencia defensiva.** `localStorage` envuelto en `try/catch` en lectura y escritura; si falla, la partida sigue en memoria y se avisa una sola vez. La partida guardada incluye tablero, pistas, dificultad, notas, temporizador y si se ha mostrado la solución.
- **Interfaz en español**, 9x9, un jugador, sin backend.

## Testing Decisions

- **Costura única: las funciones puras de `sudoku-core`.** Se prueba entrada → salida, sin DOM y sin reloj. La interfaz (`app`) y el almacenamiento (`storage`) quedan fuera del automatizado y se verifican a mano en navegador, salvo la tolerancia a fallos de `storage`, que se prueba inyectando un almacén que lanza.
- **Qué hace un buen test aquí:** «el resolvedor devuelve la solución publicada para el puzzle de referencia», «el puzzle generado con la semilla X tiene exactamente una solución», «un 9 repetido en la misma fila produce conflicto en las dos casillas», «un tablero completo pero con un conflicto no se declara victoria». Los valores esperados salen del informe y de las soluciones publicadas de Norvig, **no** del código: si un test recalcula su esperado como lo hace la implementación, es tautológico y se rechaza.
- **Módulos cubiertos:** `sudoku-core` (conflictos, resolver, solución única, generar con semilla, bandas de pistas por dificultad) y el contrato de `storage` (guardar/cargar/redondear un fallo).
- **Prior art:** la spec del prototipo Pac-Man de este mismo autor fijó el criterio «reconducir los tests a la costura pública, con valores esperados de fuente externa»; esta spec hereda ese criterio.
- **Runner mínimo** propio (`tests.html` para navegador y/o `node --test`), sin framework de npm. Los escenarios se leen como especificación.
- **Los tests del informe son la checklist mínima:** resolver los puzzles de referencia y comparar con sus soluciones publicadas; varias semillas comprobando solución única; y el puzzle «hard1» con más de una solución.

## Out of Scope

- Cuentas, rankings, multijugador, telemetría, anuncios ni notificaciones.
- Sudokus de tamaño distinto (4x4, 6x6, 16x16), sudoku variado (jigsaw, sátoku, etc.).
- Validación de dificultad «real» (análisis de técnicas de resolución, como las cadenas lógicas del informe de McGuire).
- Sprites, imágenes, fuentes o audio externos: todo por código y CSS.
- Paso de compilación, bundler, framework de UI o dependencias de npm.
- Internacionalización: la interfaz está en español y no se traduce.
- Generación de puzzles en un Web Worker o en segundo plano (prohibido por la restricción de fichero local).
- Publicación del sitio (paso aparte).

## Further Notes

- El informe de investigación es la fuente de verdad de los números y reglas. Ante una discrepancia, manda el informe; los huecos marcados «sin verificar» se resuelven aquí y se anotan en `docs/decisions.md`.
- Tres huecos del informe siguen abiertos y condicionan decisiones: (a) módulos ES y Web Workers fallan en fichero local → se decide por scripts clásicos; (b) `display: contents` sin verificar → se evita; (c) el número de pistas mide poco la dificultad real → se acepta la heurística y se documenta.
- **El código de referencia del informe no se ha ejecutado** y sus cifras de rendimiento son estimaciones. El primer ticket lo pasa por los tests antes de construir encima.
- Los datos duros citados por el informe: mínimo de 17 pistas (McGuire et al., 2012) y 6.670.903.752.021.072.936.960 cuadrículas completas.
- Vocabulario obligatorio en código y tests: *casilla*, *pista*, *caja*, *conflicto*, *solución*, *dificultad*, *notas*, *pista fija*.
- Los tickets viven en `.scratch/simple-sudoku/issues/` y son issues de este repo con la etiqueta `ready-for-agent`.
