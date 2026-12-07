# Ejercicio de clase: La barra de navegación maestra 🧭

**Clase 07 — CSS Flexbox** · Frontend

Una barra de navegación es uno de los componentes más usados de la industria. Se parte del
`starter` con el HTML ya armado y todo el trabajo es CSS, usando solo Flexbox: sin
`position: absolute`, sin `float` y sin Grid.

## Pasos

1. Convertí `.navbar` en un contenedor con `display: flex`.
2. Usá `justify-content: space-between` y `align-items: center` para distribuir y centrar logo, enlaces y botón.
3. Separalos con `gap: 2rem` en lugar de margin, y convertí `.nav-links` en un contenedor flex con `gap: 1.5rem`.
4. Agregá `flex-wrap: wrap` y achicá la ventana para comprobar que pasa a una segunda fila.
5. Hacé crecer el enlace `.buscar` con `flex-grow: 1`, y llevá el `.btn-contacto` al principio con `order: -1`.
6. Desafío: en las DevTools aplicá `flex-direction: column` a la barra y mirá cómo se convierte en la base de un menú para celular.

## Cómo se entrega

Se trabaja en `starter/style.css`. **El HTML no se modifica.** En `starter/style.css` están los
`TODO` marcados clase por clase, y `consigna.md` tiene los requisitos y qué se evalúa.

## Carpetas

- `starter/` — lo que reciben: HTML listo, CSS con los `TODO`.
- `solucion/` — la versión resuelta y comentada. Para corregir, no para copiar.
- `consigna.md` — los puntos a cumplir, las restricciones y el tip por dónde empezar.
