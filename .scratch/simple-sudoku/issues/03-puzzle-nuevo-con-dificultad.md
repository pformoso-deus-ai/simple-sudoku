# 03: Puzzle nuevo con dificultad y solución única

**What to build:** elegir dificultad en «Nueva partida» y obtener en menos de un segundo un puzzle con solución única, generado con semilla para determinismo.

**Blocked by:** #01 Primera partida jugable.

**Status:** ready-for-agent

- [ ] Generador: rellena la cuadrícula completa al azar y retira pistas mientras la solución sea única.
- [ ] Acepta semilla; la misma semilla produce el mismo puzzle.
- [ ] Bandas de pistas según `docs/decisions.md`.
- [ ] Resolvedor con backtracking y heurística de Norvig.
- [ ] Test contra fuente externa (puzzle Inkala 2006 y solución publicados en norvig.com/sudoku.html), con los literales copiados de la fuente.
- [ ] Varias semillas: cada puzzle generado tiene una única solución; un tablero ambiguo se detecta.
- [ ] Generación < 1 s en móvil de gama media, medido y anotado.
- [ ] El código de referencia del informe se ejecuta y sus cifras se contrastan.
