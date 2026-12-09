# Live Coding 3: Unidades fluidas, clamp() e imágenes

**Clase 08 — Responsive Design y Unidades Relativas** · Frontend

## Pasos

1. Abrí `04-unidades-fluidas-clamp/index.html` y escribí el `clamp()` del título. Arrastrá el borde de la ventana y mirá dónde deja de crecer.
2. Escribí las tres cajas de `90%`, `50vw` y `30vh`, y comparalas entre sí mientras cambiás el ancho.
3. Abrí `05-imagenes-responsivas/index.html`: la primera imagen ya desborda a propósito. Escribí la regla de rescate en la segunda.
4. Agregá `object-fit: cover` en la galería, y comentalo y descomentalo para comparar.

## Cómo se corre

`inicio/index.html` es el índice. Esta es la página donde más conviene arrastrar el borde **despacio**: lo que hay que ver es el momento exacto en que un valor toca su techo.

## Qué debería verse

El título con `clamp(1.5rem, 5vw, 3rem)`, medido:

| Ancho de ventana | `font-size` | Quién manda |
| :--- | :--- | :--- |
| 375px | 24px | el **piso** (`1.5rem`) |
| 700px | 35px | el **ideal** (`5vw`) |
| 1300px | 48px | el **techo** (`3rem`) |

O sea: el título es elástico solo **entre 480px y 960px**. Abajo de 480 está clavado en 24px y arriba de 960 está clavado en 48px. Esos dos números no están escritos en ninguna parte del CSS: salen de dividir el piso y el techo por `5vw`.

En `05-imagenes-responsivas`, a 375px de ancho: la imagen sin regla mide 1200px dentro de una caja de 275px (desborda, y la caja punteada la deja scrollear); la de al lado mide 279×186, que es exactamente la proporción 3:2 del original. La galería da cuatro cajas de 200px de alto con cuatro fotos de proporciones distintas.

## El paso que importa

El paso 4 comparado con su propio `inicio/`. **Sin** `object-fit`, las cuatro fotos de la galería se estiran a 167×200 (`object-fit: fill`): una foto vertical de 300×800 queda achatada. **Con** `cover`, se recortan. Es la diferencia entre "deformar" y "encuadrar", y se ve en una foto, no en una explicación.
