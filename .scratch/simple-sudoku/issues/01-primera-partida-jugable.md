# 01: Primera partida jugable

**What to build:** abrir `index.html` y jugar ya: cuadrícula 9x9 con un puzzle de ejemplo, pistas fijas distinguibles y no editables, selección con ratón y flechas, escritura 1–9, borrado, resaltado de fila/columna/caja y victoria sólo con las 81 casillas llenas y cero conflictos.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] Un único `index.html` más scripts clásicos (`<script src>`); sin bundler, sin dependencias, sin módulos ES, sin recursos externos.
- [ ] Tablero como lista de 81 números con `0` = vacío; pistas fijas como máscara aparte.
- [ ] Una pista fija no se sobrescribe ni se borra.
- [ ] Flechas mueven selección y foco; 1–9 escriben; Retroceso/Borrar vacía.
- [ ] Se resaltan fila, columna y caja de la casilla seleccionada.
- [ ] Victoria = 81 casillas llenas y cero conflictos; un tablero lleno con conflicto no gana.
- [ ] Funciona abriendo el fichero con doble clic y servido estáticamente, sin conexión.
- [ ] Vocabulario de código y tests según `GLOSSARY.md`.