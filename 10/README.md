# Clase 10 - Práctica Integradora de Maquetación

Hoy no hay tema nuevo: **se escribe un sitio desde cero**, en vivo, aplicando todo lo de las
clases 5 a 9. Después arranca el TP: tu portfolio personal.

| Carpeta | Qué es |
| :--- | :--- |
| `inicio/` | **acá tipeás vos.** Las carpetas ya están, el CSS está vacío |
| `solucion/` | el sitio terminado. Para comparar, o para alcanzar si te quedaste atrás |
| `consigna.md` | el TP: las secciones, los requisitos y la rúbrica |

## Cómo se abre

**No sirve el doble clic.** El CSS se arma con `@import` y eso necesita un servidor. Clic derecho
sobre `inicio/index.html` → **Open with Live Server**. O desde la terminal, parado en `inicio/`:

```powershell
python -m http.server 8110
```

y abrís `http://127.0.0.1:8110/`.

**Funciona sin internet:** las fotos, las tipografías y los íconos ya están en `assets/`.

## Qué viene hecho en `inicio/`

- `index.html` con el boilerplate y los `<link>` listos
- `css/styles.css` con los cinco `@import`
- `css/general.css` y `css/pages/*.css` **vacíos**, con un comentario que dice qué paso va en cada uno
- `assets/` completo: 9 fotos, dos tipografías y Font Awesome

Todo lo demás lo escribís vos.

## Los diez pasos

| # | Dónde | Qué |
| :--- | :--- | :--- |
| 1 | `index.html` | el esqueleto: `header`, `main`, `footer` |
| 2 | `general.css` | el reset y las variables de color |
| 3 | `index.html` + `general.css` | el navbar y el footer |
| 4 | `index.html` + `hero.css` | el hero con la foto de fondo |
| 5 | — | clonar a `productos`, `galeria` y `contacto` |
| 6 | `productos.html` + `cards.css` | las tarjetas |
| 7 | `galeria.html` + `gallery.css` | el mosaico de 8 fotos |
| 8 | `contacto.html` + `contact.css` | el formulario |
| 9 | los tres CSS | el pase de responsive |
| 10 | — | la checklist y el TP |

## Seis cosas para no olvidarse

1. **Primero el HTML, después el CSS.** No intentes que se vea lindo en los primeros diez minutos.
2. **Un solo `h1`** en toda la página: el del hero. Varios te rompen el SEO.
3. **`box-sizing: border-box` en el `*`.** Sin eso el `padding` se suma al ancho y todas las
   cuentas te dan mal. Se escribe una vez.
4. **Los colores en variables.** `--color-primary` en `:root`, `var(--color-primary)` donde lo uses.
   Cambiás una línea y cambia el sitio entero.
5. **`flex: 1 1 280px`** = "arrancá en 280px, estirate si sobra, encogete si falta, y si no entrás
   saltá de fila". Con `flex-wrap: wrap` en el contenedor, eso es todo el responsive de las
   tarjetas y la galería.
6. **El TP no está entregado hasta que está en GitHub y publicado.** Cinco commits descriptivos y
   GitHub Pages son parte de la nota.

## El truco del borde rojo

Cuando una caja no aparece donde querés, o sale un scroll horizontal de la nada:

```css
* {
  border: 1px solid red !important;
}
```

Dibuja el límite real de cada caja. Vas a ver al instante cuál se desborda. Después la borrás.

## Cuando algo no anda

| Qué ves | Qué pasó |
| :--- | :--- |
| el sitio sin estilos | doble clic en vez de Live Server, o falta un `@import` |
| cambiaste el CSS y no pasa nada | es la caché: `Ctrl + F5` |
| el hero sin foto | la ruta: desde `css/pages/` son **dos** niveles, `../../assets/` |
| los íconos como cuadraditos | el `<link>` de `assets/iconos/all.min.css` |
| las tarjetas se estiran y se rompen | falta `flex-wrap: wrap` en el contenedor, o el `max-width` |
| el label no enfoca el campo al clickearlo | el `for` del label no coincide con el `id` del input |
| las imágenes se ven estiradas | falta `object-fit: cover` con un `height` fijo |
| te perdiste | abrí el mismo archivo en `solucion/` y seguí desde ahí |

## Antes de entregar

| # | Pregunta |
| :--- | :--- |
| 1 | ¿Un solo `h1`? |
| 2 | ¿`cursor: pointer` en los botones? |
| 3 | ¿`alt` en todas las imágenes? |
| 4 | ¿Sin scroll horizontal al achicar a 360px? |
| 5 | ¿El HTML pasa `validator.w3.org`? |
