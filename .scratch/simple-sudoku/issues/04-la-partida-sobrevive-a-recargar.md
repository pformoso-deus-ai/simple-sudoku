# 04: La partida sobrevive a recargar

**What to build:** retomar la partida al volver a la página, y que un almacenamiento que falle no impida jugar.

**Blocked by:** #01 Primera partida jugable.

**Status:** ready-for-agent

- [ ] Se guardan tablero, pistas fijas, dificultad, notas, temporizador y si se mostró la solución.
- [ ] Al cargar se retoma la partida guardada o se ofrece una nueva.
- [ ] Todo acceso a `localStorage` envuelto en `try/catch`, en lectura y escritura.
- [ ] Si falla, la partida sigue en memoria y se avisa una sola vez.
- [ ] Adaptador de almacenamiento inyectable; tests de guardar/cargar y de almacén que lanza.
- [ ] Funciona abriendo el fichero con doble clic.
