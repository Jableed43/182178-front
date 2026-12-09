# Live Coding 2: Sintaxis de media queries y modo oscuro

**Clase 08 — Responsive Design y Unidades Relativas** · Frontend

## Pasos

1. Abrí `03-sintaxis-tradicional-y-moderna/index.html`: la caja de arriba ya cambia con `min-width`, la de abajo no cambia todavía.
2. Escribí la versión moderna (`@media (width >= 768px)`) y comprobá que las dos cajas cambian **juntas**.
3. Escribí el rango `768px – 1200px` con la sintaxis tradicional, y después reescribilo como `(768px <= width <= 1200px)`.
4. Abrí `06-modo-oscuro/index.html` y escribí la regla `prefers-color-scheme: dark`. Para probarla: `Ctrl + Shift + P` → *rendering* → **Emulate CSS prefers-color-scheme**.

## Cómo se corre

`inicio/index.html` es el índice. El modo oscuro no se prueba achicando la ventana: se prueba cambiando la preferencia del sistema o emulándola en las DevTools.

## Qué debería verse

En `03-sintaxis-tradicional-y-moderna`:

| Ancho | Las dos cajas | Caja del rango |
| :--- | :--- | :--- |
| 500px | rosa | gris, `padding: 12px` |
| 900px | verdes | amarilla, `padding: 32px` |
| 1300px | verdes | gris otra vez, `padding: 12px` |

Esa tercera fila es el punto: la caja del rango **vuelve atrás** al pasarse de 1200px. Es lo único que un `min-width` solo no puede hacer.

En `06-modo-oscuro`, con la emulación en *dark*: el `body` pasa a `#121212`, las tarjetas a `#1e1e1e`, los `h2` a verde y el cartel se da vuelta de ☀️ a 🌙. Medido.

## El paso que importa

El paso 4, porque rompe la asociación "media query = ancho de pantalla". Acá el ancho no cambia y la página igual cambia entera: la condición vive en el sistema operativo del usuario, no en la ventana.
