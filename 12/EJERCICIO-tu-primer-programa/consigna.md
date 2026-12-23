# Ejercicio de clase: tu primer programa en JavaScript

**Clase 12 — Fundamentos de Programación con JS** · Frontend

En `starter/` tenés el `index.html` ya armado y un `app.js` con cuatro `TODO`.
Abrí `index.html` con Live Server y la consola con `F12`.

## Qué hay que hacer

1. Declará una **constante** `nombre` con tu nombre, como texto entre comillas.
2. Declará una **variable** `edad` con `let`, con tu edad, como número y sin comillas.
3. En la línea siguiente, intentá cambiarle el valor a `nombre` con un `=`. Guardá, mirá el
   error rojo en la consola y **leelo**. Después borrá esa línea.
4. Con un **template literal** imprimí:
   `Mi nombre es [tu nombre] y el próximo año tendré [tu edad + 1] años`.
   La suma va **adentro** del `${ }`.

## Qué tiene que verse

Una sola línea en la consola, con tu nombre y tu edad más uno. Si tu edad es 30:

```
Mi nombre es Ana y el próximo año tendré 31 años
```

## El error del punto 3

```
Uncaught TypeError: Assignment to constant variable.
```

Dice exactamente lo que pasó: se intentó asignar a una variable constante. `const` no impide
que el dato cambie — impide que **la etiqueta apunte a otra cosa**. Si el valor tiene que
cambiar, la declaración era `let`.

Es el error que más vas a ver este mes. Vale la pena provocarlo una vez a propósito.

## Dos cosas que suelen fallar

- **La consola está vacía.** El `<script>` tiene que estar al final del `body` y apuntar bien a
  `app.js`. Si está en el `head`, corre antes de que exista el HTML.
- **Se imprime `${edad + 1}` tal cual.** Estás usando comillas normales. Los template literals
  van con **backticks** (`` ` ``), la tecla a la izquierda del 1 o al lado de la Ñ.

## Carpetas

- `starter/` — el punto de partida con los cuatro `TODO`.
- `solucion/` — el mismo, resuelto, para comparar al final.
