# Decisiones sobre huecos sin verificar

El informe de investigación (`docs/research/simple-sudoku.md`) marca varios puntos como «sin verificar» y deja huecos entre bandas. Este fichero registra lo que decide este proyecto y por qué. Regla: todo valor que no venga del informe vive aquí, nunca como constante mágica sin comentario.

| Hueco | Decisión | Justificación |
|---|---|---|
| ¿Módulos ES y Web Workers funcionan abriendo el fichero local? | **No se usan.** Scripts clásicos con `<script src>` y un espacio de nombres único. | El informe lo marca sin verificar y el coste de equivocarse es que el sitio no arranque con doble clic. Los scripts clásicos funcionan en ambos casos; es la única opción sin riesgo. |
| Soporte de `display: contents` en las filas del tablero accesible | **No se usa.** El tablero es una rejilla plana de 81 casillas. | Dependencia sin verificar y sin beneficio: la rejilla plana de CSS Grid da el mismo resultado. |
| ¿El número de pistas mide la dificultad real? | **No.** Se acepta la heurística y se documenta en la interfaz. | El informe lo afirma y validar la dificultad real exigiría análisis de técnicas de resolución (fuera de alcance). |
| Bandas de pistas exactas | Fácil 41–45, Medio 33–36, Difícil 27–30. | El informe da rangos con huecos (40–45, 32–36, 26–30); se toma un valor redondo dentro de cada banda, sin tocar el extremo inferior (mínimo absoluto del sudoku: 17 pistas). |
| Tiempo máximo aceptable de generación | 1 s en un móvil de gama media. | El informe sólo da estimaciones sin medir; se fija un listón y se mide en el primer ticket. |
| Etiqueta accesible de casilla vacía | «Fila 3, columna 5, vacío». | Texto citado por el informe. |
| Formato del temporizador | `MM:SS`, pausa al perder el foco de la ventana. | Valor razonable; el informe no lo fija. |

## Actualizar este fichero

Cada vez que se cambie un valor de la tabla de configuración sin fuente en el informe, se añade o actualiza una fila aquí en el mismo commit.
