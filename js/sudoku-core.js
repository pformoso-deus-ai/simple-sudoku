/* sudoku-core.js — reglas puras del sudoku simple.
   Script clasico (sin modulos ES) para que funcione abriendo el fichero local.
   Vocabulario obligatorio: ver GLOSSARY.md */
(function (global) {
  'use strict';

  var SIZE = 9;
  var CELLS = SIZE * SIZE;

  function indice(fila, columna) { return fila * SIZE + columna; }
  function filaDe(i) { return Math.floor(i / SIZE); }
  function columnaDe(i) { return i % SIZE; }

  /* Pistas (clues) del tablero: casillas con digito != 0. */
  function pistas(tablero) {
    var n = 0;
    for (var i = 0; i < CELLS; i++) if (tablero[i] !== 0) n++;
    return n;
  }

  function esVacio(tablero, i) { return tablero[i] === 0; }

  /* Vecinos: casillas que comparten fila, columna o caja con i. */
  var VECINOS = (function () {
    var v = [];
    for (var i = 0; i < CELLS; i++) {
      var f = filaDe(i), c = columnaDe(i), lista = [];
      for (var j = 0; j < CELLS; j++) {
        if (j === i) continue;
        var f2 = filaDe(j), c2 = columnaDe(j);
        if (f2 === f || c2 === c || (Math.floor(f / 3) === Math.floor(f2 / 3) && Math.floor(c / 3) === Math.floor(c2 / 3))) lista.push(j);
      }
      v.push(lista);
    }
    return v;
  })();

  function vecinosDe(i) { return VECINOS[i]; }

  function cajaDe(i) { return Math.floor(filaDe(i) / 3) * 3 + Math.floor(columnaDe(i) / 3); }

  /* Candidatos: digitos 1..9 que no repiten a nenhum vecino. */
  function candidatos(tablero, i) {
    var usados = {};
    var vs = VECINOS[i];
    for (var k = 0; k < vs.length; k++) {
      var d = tablero[vs[k]];
      if (d !== 0) usados[d] = true;
    }
    var out = [];
    for (var d2 = 1; d2 <= SIZE; d2++) if (!usados[d2]) out.push(d2);
    return out;
  }

  /* Conflictos: indices de casillas con un digito repetido entre vecinos.
     Se derivan del tablero; nunca se guardan. */
  function conflictos(tablero) {
    var mal = [];
    for (var i = 0; i < CELLS; i++) {
      if (tablero[i] === 0) continue;
      var d = tablero[i], vs = VECINOS[i], hay = false;
      for (var k = 0; k < vs.length; k++) if (tablero[vs[k]] === d) { hay = true; break; }
      if (hay) mal.push(i);
    }
    return mal;
  }

  function tieneConflictos(tablero) { return conflictos(tablero).length > 0; }

  function completo(tablero) {
    for (var i = 0; i < CELLS; i++) if (tablero[i] === 0) return false;
    return true;
  }

  /* Victoria: 81 casillas llenas Y cero conflictos. */
  function esVictoria(tablero) { return completo(tablero) && !tieneConflictos(tablero); }

  /* Resolvedor: backtracking con la heuristica de Norvig (casilla con menos candidatos). */
  function resolver(tablero) {
    var b = tablero.slice();
    function rec() {
      var mejor = -1, mejores = null;
      for (var i = 0; i < CELLS; i++) {
        if (b[i] !== 0) continue;
        var c = candidatos(b, i);
        if (c.length === 0) return false;
        if (mejores === null || c.length < mejores.length) { mejores = c; mejor = i; if (c.length === 1) break; }
      }
      if (mejor === -1) return true;
      for (var k = 0; k < mejores.length; k++) {
        b[mejor] = mejores[k];
        if (rec()) return true;
      }
      b[mejor] = 0;
      return false;
    }
    return rec() ? b : null;
  }

  /* Cuenta soluciones hasta `limite` (por defecto 2: basta para saber si es unica). */
  function contarSoluciones(tablero, limite) {
    limite = limite || 2;
    var b = tablero.slice(), total = 0;
    function rec() {
      if (total >= limite) return;
      var mejor = -1, mejores = null;
      for (var i = 0; i < CELLS; i++) {
        if (b[i] !== 0) continue;
        var c = candidatos(b, i);
        if (c.length === 0) return;
        if (mejores === null || c.length < mejores.length) { mejores = c; mejor = i; if (c.length === 1) break; }
      }
      if (mejor === -1) { total++; return; }
      for (var k = 0; k < mejores.length; k++) {
        b[mejor] = mejores[k];
        rec();
        if (total >= limite) { b[mejor] = 0; return; }
      }
      b[mejor] = 0;
    }
    rec();
    return total;
  }

  function solucionUnica(tablero) { return contarSoluciones(tablero, 2) === 1; }

  /* Aleatoriedad con semilla (mulberry32): la misma semilla, siempre lo mismo. */
  function generadorAzar(semilla) {
    var a = semilla >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function mezclar(lista, azar) {
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(azar() * (i + 1));
      var t = lista[i]; lista[i] = lista[j]; lista[j] = t;
    }
    return lista;
  }

  /* Rellena una cuadrícula completa al azar (respetando la semilla). */
  function cuadrículaCompleta(azar) {
    var b = new Array(CELLS).fill(0);
    function rec() {
      var mejor = -1, mejores = null;
      for (var i = 0; i < CELLS; i++) {
        if (b[i] !== 0) continue;
        var c = candidatos(b, i);
        if (c.length === 0) return false;
        if (mejores === null || c.length < mejores.length) { mejores = c; mejor = i; if (c.length === 1) break; }
      }
      if (mejor === -1) return true;
      var orden = mezclar(mejores.slice(), azar);
      for (var k = 0; k < orden.length; k++) {
        b[mejor] = orden[k];
        if (rec()) return true;
      }
      b[mejor] = 0;
      return false;
    }
    return rec() ? b : null;
  }

  /* Bandas de pistas por dificultad. Ver docs/decisions.md: es una heuristica. */
  var DIFICULTADES = {
    facil: { min: 41, max: 45 },
    medio: { min: 33, max: 36 },
    dificil: { min: 27, max: 30 }
  };

  /* Genera un puzzle con solucion unica dentro de la banda de pistas.
     Devuelve { tablero, pistasFijas, dificultad, pistas }. */
  function generar(semilla, dificultad) {
    var banda = DIFICULTADES[dificultad] || DIFICULTADES.medio;
    var azar = generadorAzar(semilla);
    var mejor = null, mejorDelta = Infinity;
    for (var intento = 0; intento < 40; intento++) {
      var completa = cuadrículaCompleta(azar);
      if (!completa) continue;
      var b = completa.slice();
      var objetivo = banda.min + Math.floor(azar() * (banda.max - banda.min + 1));
      var orden = mezclar(new Array(CELLS).fill(0).map(function (_, i) { return i; }), azar);
      for (var k = 0; k < orden.length && pistas(b) > objetivo; k++) {
        var i = orden[k];
        if (b[i] === 0) continue;
        var antes = b[i];
        b[i] = 0;
        if (contarSoluciones(b, 2) !== 1) b[i] = antes;
      }
      var n = pistas(b);
      var delta = n < banda.min ? banda.min - n : (n > banda.max ? n - banda.max : 0);
      if (delta === 0) {
        return { tablero: b, pistasFijas: b.map(function (d) { return d !== 0; }), dificultad: dificultad, pistas: n };
      }
      if (delta < mejorDelta && solucionUnica(b)) { mejorDelta = delta; mejor = b; }
    }
    if (!mejor) return null;
    return { tablero: mejor, pistasFijas: mejor.map(function (d) { return d !== 0; }), dificultad: dificultad, pistas: pistas(mejor) };
  }

  /* Convierte una cadena de 81 caracteres ('.' o '0' = vacio) en tablero. */
  function desdeCadena(texto) {
    var b = [], t = String(texto).replace(/[^0-9.]/g, '');
    for (var i = 0; i < CELLS; i++) {
      var ch = t.charAt(i);
      b.push(ch === '' || ch === '.' || ch === '0' ? 0 : parseInt(ch, 10));
    }
    return b;
  }

  function aCadena(tablero) {
    var s = '';
    for (var i = 0; i < CELLS; i++) s += tablero[i] === 0 ? '.' : String(tablero[i]);
    return s;
  }

  function pistasFijasDe(tablero) {
    return tablero.map(function (d) { return d !== 0; });
  }

  var api = {
    SIZE: SIZE, CELLS: CELLS,
    indice: indice, filaDe: filaDe, columnaDe: columnaDe, cajaDe: cajaDe,
    vecinosDe: vecinosDe, candidatos: candidatos,
    pistas: pistas, conflictos: conflictos, tieneConflictos: tieneConflictos,
    completo: completo, esVictoria: esVictoria,
    resolver: resolver, contarSoluciones: contarSoluciones, solucionUnica: solucionUnica,
    generadorAzar: generadorAzar, cuadrículaCompleta: cuadrículaCompleta, generar: generar,
    desdeCadena: desdeCadena, aCadena: aCadena, pistasFijasDe: pistasFijasDe,
    DIFICULTADES: DIFICULTADES
  };

  global.Sudoku = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
