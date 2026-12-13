# Live Coding 1: Las cuatro transformaciones en vivo

**Clase 09 — CSS Animaciones y Transformaciones** · Frontend

## Pasos

1. Abrí `transformaciones.html` y `style.css`: cinco celdas con borde punteado y una caja azul en cada una.
2. Escribí `translateY(-20px)`, `scale(1.3)`, `rotate(25deg)` y `skew(15deg)`, una por caja.
3. Mirá el borde punteado: es el espacio original, y no se mueve nunca.
4. Combiná dos funciones en una sola declaración: `transform: translateY(-10px) rotate(10deg)`.

## Cómo se corre

Abrí `inicio/transformaciones.html` con Live Server y las DevTools en **Elements**.

## Qué debería verse

Medido en el navegador: las cinco celdas punteadas quedan en `x = 24, 161, 298, 434, 571`, todas de 97×100 y todas a la misma altura, **antes y después** de las cuatro transformaciones. Lo único que cambia es la caja azul de adentro.

| Caja | Qué le pasa | Lo que mide el inspector |
| :--- | :--- | :--- |
| original | nada | `transform: none` |
| `translateY(-20px)` | sube 20px exactos | `matrix(1, 0, 0, 1, 0, -20)` |
| `scale(1.3)` | de 93×96 a 121×125 | `matrix(1.3, 0, 0, 1.3, 0, 0)` |
| `rotate(25deg)` | se inclina | `matrix(0.906, 0.423, -0.423, 0.906, 0, 0)` |
| `skew(15deg)` | se deforma de costado | `matrix(1, 0, 0.268, 1, 0, 0)` |

Esos números del inspector son el coseno y el seno de 25 grados, y la tangente de 15. No hace falta saberlo, pero explica por qué la matriz no es un número redondo.

## El paso que importa

El paso 3. `transform` es la única familia de propiedades que cambia cómo se **ve** un elemento sin tocar el espacio que **ocupa**. Es la razón por la que es la propiedad que se anima: nada de lo que la rodea tiene que recalcularse.
