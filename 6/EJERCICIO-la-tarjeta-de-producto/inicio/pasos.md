# La tarjeta de producto

Una tarjeta de producto de e-commerce: la de cualquier tienda online. Junta las dos cosas de la
clase, el **posicionamiento** y las **transiciones**.

Abrí `index.html` a la izquierda, `styles.css` a la derecha y el navegador con Live Server al
lado. Cada regla que escribas se tiene que ver al guardar.

## 1. El reset y el contenedor

Primera línea del CSS, siempre:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

Después, el contenedor:

```css
.tarjeta {
    position: relative;
    width: 250px;
}
```

> El `position: relative` **no mueve la tarjeta ni un pixel**. Está para otra cosa: ser el ancla
> de la etiqueta de descuento del paso 3. Sin él, la etiqueta se va a la esquina de la página.

## 2. Lo que va adentro

Una imagen, un título, un precio y un botón de compra. Dale a la tarjeta `padding`, `border` y
`border-radius` para que se vea como una caja de verdad.

| Elemento | Clase | Qué lleva |
| :--- | :--- | :--- |
| `img` | — | la foto del producto (con su `alt`) |
| `h2` | `titulo` | el nombre |
| `p` | `precio` | el precio |
| `button` | `boton-compra` | "Comprar" |

Dos cosas que te van a pasar:

- **La imagen se desborda** de la tarjeta → `width: 100%`, para que se adapte al ancho del padre.
- **Queda un espacio raro debajo de la imagen** → la `img` es `inline` y el navegador le reserva
  el espacio de la línea de texto. Se arregla con `display: block`.

## 3. La etiqueta de descuento

Un `span` con la clase `oferta` que diga `20% OFF`, en la esquina superior derecha:

```css
.oferta {
    position: absolute;
    top: 10px;
    right: 10px;
}
```

> **Probá esto:** sacale el `position: relative` a `.tarjeta` y guardá. La etiqueta se va a la
> esquina de **la página**. Eso es el algoritmo de búsqueda: el `absolute` sube buscando un padre
> posicionado y, si no encuentra ninguno, se ancla a la página entera.

## 4. El botón que escala con el mouse

Que el botón crezca un poco al pasar el mouse, **con `transform: scale(1.05)`, no cambiando su
ancho**:

```css
.boton-compra:hover {
    transform: scale(1.05);
}
```

¿Por qué `transform` y no `width`? Porque cambiar el ancho obliga al navegador a recalcular la
geometría de toda la página en cada cuadro de la animación (*reflow*), y eso se ve a los tirones.
El `transform` lo resuelve la placa de video sin tocar el layout.

## 5. Que el cambio sea suave

Sin `transition`, el botón salta de un tamaño al otro de golpe. Con ella, tarda 0.2 segundos:

```css
.boton-compra {
    transition: transform 0.2s;
}
```

> **Dónde va la `transition`:** en el estado **normal**, no adentro del `:hover`. Si la ponés en
> el `:hover`, la entrada es suave pero la salida es de golpe.

## Lo que tenés que poder contestar al terminar

- ¿Para qué está el `position: relative` de la tarjeta, si no la mueve?
- ¿Cuánto mide de ancho la tarjeta en total, con `box-sizing: border-box` y `padding: 16px`? *(250px)*
- ¿Por qué se escala con `transform` y no con `width`?
- ¿Por qué la `transition` va en el estado normal y no en el `:hover`?

## Si algo falla

| Pasa esto | Qué mirar |
| :--- | :--- |
| la etiqueta de descuento está en la esquina de la página | falta el `position: relative` en `.tarjeta` |
| la tarjeta ocupa todo el ancho | falta el `width: 250px` |
| la imagen se sale de la tarjeta | falta el `width: 100%` en la `img` |
| hay un hueco debajo de la imagen | falta el `display: block` en la `img` |
| la tarjeta creció al agregarle padding | falta el `box-sizing: border-box` del reset |
| el botón crece de golpe | la `transition` está adentro del `:hover`, o no está |
| la imagen no carga | es una foto de internet: sin conexión se ve el `alt`, y el ejercicio funciona igual |
