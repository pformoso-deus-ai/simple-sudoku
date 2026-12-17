# Glosario de dominio — Sudoku simple

Vocabulario obligatorio en código, tests y docs. Si una palabra no está aquí, o se añade aquí, o no se usa.

| Término | Definición |
|---|---|
| **tablero** | Los 81 números del sudoku en una sola lista. `0` = casilla vacía. Misma forma para el puzzle generado y para la partida en curso. |
| **casilla** | Una de las 81 posiciones. Se nombra `(fila, columna)` con filas y columnas de 1 a 9, y su índice es `fila*9 + columna`. |
| **pista** | Dígito que viene del puzzle original. Es fijo: no se edita ni se borra. |
| **pista fija** | La máscara que dice qué casillas son pistas. Se guarda aparte del tablero, nunca como un valor especial dentro de los 81. |
| **caja** | Cada una de las 9 regiones de 3x3. También llamada bloque. |
| **vecinos** | Casillas que comparten fila, columna o caja con otra. Es de dónde sale la regla del sudoku. |
| **conflicto** | Un dígito repetido entre casillas vecinas. Se deriva del tablero en cada cambio; nunca se guarda. |
| **solución** | Un tablero completo, de 1 a 9 en todas las casillas, sin conflictos. |
| **solución única** | Propiedad del puzzle: existe exactamente una solución. El generador la garantiza antes de entregar el puzzle. |
| **semilla** | Número entero que fija la aleatoriedad del generador. Con la misma semilla, siempre el mismo puzzle. |
| **dificultad** | Fácil, Medio o Difícil. Se elige por número de pistas y es una heurística, no una medida de dificultad real. |
| **notas** | Anotaciones a lápiz de una casilla: los dígitas candidatos que el jugador se apunta. No cuentan para la victoria ni generan conflictos. |
| **modo notas** | Interruptor del jugador: cuando está activo, escribir apunta notas en vez de poner un dígito. |
| **victoria** | Estado terminal: las 81 casillas llenas **y** cero conflictos. Un tablero lleno con conflictos no es victoria. |
| **partida** | Todo lo que hay que conservar para retomar: tablero, pistas fijas, dificultad, notas, temporizador y si se ha mostrado la solución. |
| **almacén** | El `localStorage` del navegador, envuelto en un adaptador que no lanza nunca: si falla, la partida sigue en memoria. |
| **costura** | La frontera por la que entran las pruebas. Aquí, una: las funciones puras de `sudoku-core`. |
