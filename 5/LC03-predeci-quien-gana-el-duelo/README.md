# Live Coding 3: Predecí quién gana el duelo

**Clase 05 — Introducción a CSS: Estilo y Cascada** · Frontend

## Pasos

1. Abrí `duelo.html` y `style.css`: cuatro párrafos y cuatro reglas.
2. **Antes** de abrir el navegador, anotá de qué color queda cada uno.
3. Escribí las reglas de clase (`.nav-item`) y de ID (`#menu`).
4. Invertí el orden de las reglas en el archivo y comprobá que no cambia nada.

## Objetivo

Que la especificidad deje de ser una tabla de puntos y pase a ser una apuesta: cada uno escribe
su predicción y el navegador la corrige.

## Cómo se corre

Abrí `inicio/duelo.html` con Live Server. **El paso 2 va con el navegador cerrado**: primero se
apuesta, después se mira.

## Qué debería verse

| Párrafo | Qué gana | Puntos |
| :--- | :--- | --: |
| 1. sólo etiqueta | verde | 1 |
| 2. etiqueta + clase | azul | 10 |
| 3. clase + ID | rojo | 100 |
| 4. con estilo en línea | violeta | 1000 |

Verificado: el color que el navegador aplica a cada párrafo es exactamente ese.

## El paso que importa

El paso 4. Dar vuelta el orden de las reglas y ver que **no cambia absolutamente nada** es lo
que mata la idea de "gana la última". El orden sólo decide cuando hay **empate de puntos**.

> Mostralo en las DevTools, pestaña *Styles*: las reglas que perdieron aparecen **tachadas**.
> Ese tachado es la herramienta con la que van a depurar CSS el resto de la carrera.

## Carpetas

- `inicio/` — las reglas de clase e ID como huecos `TODO`.
- `solucion/` — las cuatro reglas, con los puntos comentados.
