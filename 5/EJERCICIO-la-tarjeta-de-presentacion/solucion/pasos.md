# La tarjeta de presentación

Tu propia tarjeta de perfil, **con tus datos**. Practica las tres cosas de la clase:
selectores, especificidad y propiedades de texto.

Abrí VS Code con `index.html` a la izquierda y `styles.css` a la derecha, y el navegador con
Live Server al lado. Cada regla que escribas se tiene que ver al guardar.

## 1. El reset, en la primera línea del CSS

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```

El `*` es el selector universal: le habla a todos los elementos. Los navegadores traen márgenes
propios y esto los borra, para arrancar de cero.

## 2. El HTML

Un `div` con la clase `tarjeta`, y adentro:

| Elemento | Qué lleva |
| :--- | :--- |
| `h2` | tu nombre |
| `p` con clase `rol` | tu profesión |
| `a` con clase `btn-contacto` | el enlace de contacto |

## 3. Selector de etiqueta: el `body`

Una fuente (`font-family`) y un fondo suave (`background-color`). Al ser un selector de
etiqueta, le habla a toda la página.

## 4. Selector de clase: `.tarjeta`

Fondo, `border` y `border-radius: 8px`. Agregale `padding` para que el contenido no quede pegado
al borde.

## 5. Selector descendente: `.tarjeta h2`

Al nombre, un `font-size` grande y un color de acento. `.tarjeta h2` significa *"los h2 que
estén adentro de un .tarjeta"*: no cualquier `h2` de la página.

## 6. El duelo de especificidad

Agregá esto **más abajo** en el archivo:

```css
h2 {
    color: gray;
}
```

> ¿De qué color queda el nombre, y por qué?

Está escrito después, pero `.tarjeta h2` vale 11 puntos (una clase 10 + una etiqueta 1) y `h2`
vale 1. **El orden sólo decide cuando hay empate de puntos.** El nombre sigue con el color de
acento.

## 7. Desafío: que gane el ID

Ponele `id="destacado"` al `p` del rol y hacelo ganar sobre la clase `.rol` **usando sólo el
selector de ID**:

```css
#destacado { color: #c05621; }
```

Un ID vale 100: le gana a cualquier clase. Y por eso mismo se usa con cuidado — una regla con
ID es muy difícil de pisar después.

## Lo que tenés que poder contestar al terminar

- ¿Cuántos puntos vale `.tarjeta h2`? *(11)*
- ¿Y `#destacado`? *(100)*
- ¿Por qué el `h2 { color: gray; }` de abajo no gana?
- ¿Qué heredó el `h2` del `body` sin que lo pidieras? *(la `font-family` y, si no se lo
  cambiabas, el `color`)*

## Si algo falla

| Pasa esto | Qué mirar |
| :--- | :--- |
| no se ve ningún estilo | el `href` del `link` no coincide con el nombre del archivo CSS |
| el color no cambia | hay otra regla más específica ganando: miralo en DevTools → *Styles*, la regla pisada aparece **tachada** |
| la tarjeta ocupa todo el ancho | falta el `max-width` |
| el enlace sigue azul y subrayado | `color` y `text-decoration: none` van en `.btn-contacto` |
