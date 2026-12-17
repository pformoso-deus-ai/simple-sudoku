# 02: Errores a la vista

**What to build:** al escribir un dígito que repite otro en la misma fila, columna o caja, las casillas implicadas se marcan al momento con un rasgo no cromático, y la marca desaparece al corregir.

**Blocked by:** #01 Primera partida jugable.

**Status:** ready-for-agent

- [ ] Los conflictos se derivan del tablero en cada cambio; no se guardan.
- [ ] Conflicto en fila, columna y caja marca todas las casillas implicadas.
- [ ] La marca tiene un rasgo no cromático visible.
- [ ] Al quitar o cambiar el dígito, la marca se retira.
- [ ] Al menos 3 escenarios de test sobre la costura de `sudoku-core`, con esperados del glosario o del informe.
- [ ] Funciona abriendo el fichero con doble clic.
