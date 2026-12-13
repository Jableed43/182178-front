# Live Coding 4: La galería interactiva y el cargador

**Clase 09 — CSS Animaciones y Transformaciones** · Frontend

## Pasos

1. Abrí `galeria.html` y `style.css`: tres tarjetas con Flexbox y un círculo para el cargador.
2. Escribí `transition: all 0.3s ease` en el estado base de `.tarjeta`.
3. En `.tarjeta:hover`, elevala con `translateY(-12px)` y profundizá la sombra con `box-shadow`.
4. Escribí `@keyframes girar` y aplicalo a `.spinner` con `linear` e `infinite`.

## Cómo se corre

Abrí `inicio/galeria.html` con Live Server. Es la página de la que salen tres capturas del deck.

## Qué debería verse

Medido con el mouse sobre la primera tarjeta:

| | Tarjeta 1 | Tarjetas 2 y 3 |
| :--- | :--- | :--- |
| posición | sube de `y = 93` a `y = 81` | no se mueven: siguen en `x = 247` y `x = 469` |
| `transform` | `matrix(1, 0, 0, 1, 0, -12)` | `none` |
| sombra | `0 14px 24px rgba(0,0,0,0.3)` | `0 2px 4px rgba(0,0,0,0.15)` |

El cargador queda con `animation: 1s linear infinite girar` y no para nunca.

## El paso que importa

El paso 2, por dónde va escrito. La `transition` va en el **estado base**, no en el `:hover`. Si se escribe en el hover, la ida es suave y la vuelta es un golpe seco: al sacar el mouse desaparece la regla que tenía la transición, y con ella la suavidad.
