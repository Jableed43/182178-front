# Clase 5 - Introducción a CSS: estilo y cascada

Primera clase de CSS. HTML quedó cerrado la clase pasada: ya saben decir **qué es** cada parte
de la página. Ahora se decide **cómo se ve**.

Tres cosas: escribir reglas y elegir el selector correcto, medir con `rem` en vez de `px`, y
entender quién gana cuando dos reglas se pelean.

Las carpetas se llaman igual que los títulos de las slides. En cada una:

- `inicio/` — los archivos con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — los mismos ya terminados, para comparar.
- `README.md` — los pasos de esa slide.

| Carpeta | Slide | Archivos |
| :--- | :--- | :--- |
| `LC01-de-html-plano-a-una-pagina-con-estilo` | De HTML plano a una página con estilo | `index.html`, `style.css`, `index-noclass.html` |
| `LC02-px-rem-y-em-en-vivo` | px, rem y em en vivo | `unidades.html`, `style.css` |
| `LC03-predeci-quien-gana-el-duelo` | Predecí quién gana el duelo | `duelo.html`, `style.css` |
| `LC04-la-tarjeta-de-presentacion-regla-por-regla` | La tarjeta de presentación, regla por regla | `tarjeta.html`, `style.css` |
| `EJERCICIO-la-tarjeta-de-presentacion` | La tarjeta de presentación | `index.html`, `styles.css` + `pasos.md` |

El **LC 1 es una demo**: sus `inicio/` y `solucion/` son iguales a propósito. Ahí no se completa
nada, se comentan y descomentan reglas para ver qué hace cada una.

## Cómo se abre

Clic derecho sobre el `.html` → **Open with Live Server**, y **dejá el editor y el navegador
lado a lado**. Toda esta clase se trata de guardar y ver el cambio en el momento: si tenés que
alternar de ventana, se pierde la mitad.

El CSS se vincula desde el `head` del HTML, y es el único lugar:

```html
<link rel="stylesheet" href="style.css">
```

## Cinco cosas para no olvidarse

- **La especificidad se suma en puntos**: estilo en línea 1000, ID 100, clase 10, etiqueta 1.
  Gana la de más puntos, **no la que está más abajo**. El orden sólo decide si hay empate.
- **`.tarjeta h2` vale 11** (una clase + una etiqueta) y le gana a `h2`, que vale 1. Por eso el
  `h2 { color: gray; }` del final pierde, aunque esté escrito después.
- **Las tipografías van en `rem`.** El `px` no crece cuando alguien sube el zoom, y el `em` se
  acumula: tres cajas anidadas con `1.5em` dan 24px, 36px y 54px.
- **`color` y `font-family` se heredan; `border`, `padding` y `margin` no.** Si lo heredaran,
  cada hijo tendría el mismo borde y el mismo relleno que el padre: un desastre.
- **Una hoja externa, nunca estilos en línea.** Si pintaste 50 botones con `style=""` y el
  cliente los quiere azules, son 50 ediciones a mano. Con un archivo CSS es una línea.

## Cuando algo no se ve

Abrí las DevTools (F12) → pestaña **Styles**. Las reglas que perdieron el duelo aparecen
**tachadas**, y arriba está la que ganó. Es la forma de depurar CSS: no adivinar, mirar.

Si no se ve **ningún** estilo, el problema casi siempre es el `href` del `link`: tiene que
coincidir exactamente con el nombre del archivo.

## El ejercicio

Está en `EJERCICIO-la-tarjeta-de-presentacion`, con la consigna en `pasos.md`: tu propia tarjeta
de perfil, con tus datos.

Se corrige por cinco cosas: el reset con `*` en la primera línea, los tres tipos de selector
(etiqueta, clase y descendente) cada uno donde corresponde, el `border-radius: 8px`, la
explicación de por qué el `h2` gris pierde, y el desafío del ID ganándole a la clase.
