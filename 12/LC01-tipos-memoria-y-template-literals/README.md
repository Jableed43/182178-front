# Live Coding: tipos, memoria y template literals

**Clase 12 — Fundamentos de Programación con JS** · Frontend

## Objetivo

Preguntarle a JavaScript qué tipo de dato hay en una variable, entender la diferencia entre copiar por valor y por referencia, y armar frases con template literals.

## Pasos

1. Abrí `fundamentos.js` y corrélo con `node fundamentos.js` (o vinculalo con `<script>` en un HTML y mirá la consola).
2. Usá `typeof` sobre un número, un texto y un booleano, y provocá un `NaN`.
3. Copiá un número a otra variable, cambiá la copia y comprobá que el original no se toca.
4. Copiá un objeto a otra variable, cambiá una propiedad y comprobá que el original sí cambia.
5. Armá una frase con un template literal que haga una cuenta adentro de `${ }`.

## Cómo se corre

```bash
node fundamentos.js
```

## Qué debería verse

`number`, `string`, `NaN`, `undefined` y `null`; luego `10 99` para los primitivos y `Luis` para el objeto compartido; y la frase con el próximo año.

## Carpetas

- `inicio/` — punto de partida con huecos `TODO (Live Coding)`.
- `solucion/` — código completo.
- `fuente/` — código con marcas de hueco.
