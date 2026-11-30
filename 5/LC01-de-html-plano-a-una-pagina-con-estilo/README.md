# Live Coding 1: De HTML plano a una página con estilo

**Clase 05 — Introducción a CSS: Estilo y Cascada** · Frontend

## Pasos

1. Abrí `index.html` y quitá el `link` al CSS: así se ve el HTML plano.
2. Volvé a vincular `style.css` y recargá el navegador.
3. Con la pantalla dividida, comentá reglas de `style.css` de a una y mirá qué cambia.
4. Compará con `index-noclass.html`, la misma página sin clases.

## Objetivo

El golpe de efecto que abre la clase: **el mismo HTML**, sin una sola etiqueta cambiada, se ve
como un documento de Word o como un sitio web. Lo único que se mueve es una línea en el `head`.

## Cómo se corre

Abrí `index.html` con Live Server. No hay nada que completar: esta carpeta es una **demo**, y
los archivos están enteros a propósito. Se trabaja comentando y descomentando.

## Qué debería verse

Sin el `link`: texto negro sobre blanco, la navegación como una lista con bullets, la imagen
enorme. Con el `link`: fondo degradado azul, la navegación en una barra negra, todo tipografiado.

## El paso que importa

El paso 3, y hacelo despacio. Comentar `nav { background: black; }` y ver la barra volverse
transparente es lo que hace entender que **cada regla es una instrucción independiente**, no una
receta mágica que funciona entera o no funciona.

> Dejá el navegador y el editor lado a lado. Si tienen que alternar de ventana, se pierde el
> efecto.

## Un detalle para aprovechar

La imagen del `index.html` se carga de una dirección externa. Si el aula no tiene internet, no
carga y aparece el `alt`: es la oportunidad de volver sobre el `alt` de la clase pasada.

## Carpetas

- `inicio/` y `solucion/` son iguales: es una demo, no hay huecos.
- Los mismos archivos viven en `CODIGO/frontend/tema-03-introduccion-css-estilos-basicos/`.
