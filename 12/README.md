# Clase 12 - Fundamentos de Programación con JS

Primera clase del Módulo 2. Hasta ahora las páginas eran estructura (HTML) y aspecto (CSS):
cosas que están ahí, quietas. JavaScript es lo que **decide y cambia**. Antes de hacer que una
página reaccione, hay que saber guardar un dato, preguntarle qué tipo es y operar con él.

No hace falta instalar nada. **Todo corre en el navegador**, no se usa Node.

| Carpeta | Qué es |
| :--- | :--- |
| `demos/` | los archivos que se proyectan en clase: variables, tipos y operadores |
| `LC01-tipos-memoria-y-template-literals` | el Live Coding: 3 huecos |
| `EJERCICIO-tu-primer-programa` | el ejercicio de clase: `starter/` + `consigna.md` |

En el Live Coding:

- `inicio/` — el archivo con los huecos `TODO`: los que completás vos en clase.
- `solucion/` — el mismo ya terminado, para comparar.
- `README.md` — los pasos y lo que tiene que verse.

## Cómo se abre

Clic derecho sobre el `index.html` → **Open with Live Server**, y `F12` → pestaña **Console**.

**La página no muestra nada.** Todo se imprime en la consola: si no abrís F12, parece que no
funciona. Es la diferencia con HTML y CSS, donde el resultado se veía solo.

En `demos/` los cinco archivos se cargan en orden y cada uno arranca con un separador
(`=== 2. var, let y const ===`), para no perderse en la salida.

## Las ideas de hoy

1. **Una variable es una caja con etiqueta.** `const` para lo que no se reasigna, `let` para lo
   que sí. `var` es la forma vieja: se lee para reconocerla, no se usa.
2. **El tipo lo decide el valor, no la declaración.** La misma caja guarda hoy un número y
   mañana un texto. `typeof` te dice qué hay adentro.
3. **Copiar un número no es lo mismo que copiar un objeto.** Un número se copia entero; un
   objeto se comparte. Es la trampa más común del lenguaje.
4. **Los template literals** reemplazan al `+`: backticks y `${ }`, y adentro podés hacer cuentas.

## Valor contra referencia, que es lo que más cuesta

```js
let a = 10;
let b = a;      // se copia el VALOR
b = 99;
console.log(a); // 10 — el original no se tocó

const usuario = { nombre: "Ana" };
const copia = usuario;   // se copia la REFERENCIA: la dirección, no el contenido
copia.nombre = "Luis";
console.log(usuario.nombre); // Luis — ¡cambió el original!
```

Los dos se escriben igual. Lo que cambia es **qué** se copió: en el primero, el dato; en el
segundo, el papelito con la dirección de dónde está el dato. Las dos variables apuntan a la
misma caja.

## Cinco cosas para no olvidarse

1. **`const` no congela el contenido, solo la etiqueta.** A un array declarado con `const` le
   podés hacer `push`; lo que no podés es reasignarlo entero con `=`.
2. **`NaN`, `undefined` y `null` son tres cosas distintas.** `NaN` = la cuenta fracasó.
   `undefined` = nadie guardó nada. `null` = se vació a propósito.
3. **`==` compara valores, `===` compara valor y tipo.** `10 == "10"` es `true`;
   `10 === "10"` es `false`. Usá siempre `===`.
4. **El `<script>` va al final del `body`.** Si lo ponés en el `head`, el JS corre antes de que
   exista el HTML.
5. **`typeof null` devuelve `"object"`.** Es un error histórico del lenguaje que nunca se
   arregló, porque arreglarlo rompería medio internet.

## Cuando algo no anda

| Qué ves | Qué pasó |
| :--- | :--- |
| la página está en blanco y parece rota | es lo esperado: abrí la consola con F12 |
| la consola está vacía | el `<script src="...">` apunta mal, o lo pusiste en el `head` |
| `Uncaught SyntaxError` | casi siempre un paréntesis o una comilla sin cerrar: mirá el número de línea |
| `Assignment to constant variable` | estás reasignando una `const` con `=`. Si querés que cambie, era `let` |
| `is not defined` | la variable se usa antes de declararla, o hay un typo en el nombre |
| cambié el objeto copiado y cambió el original | eso es exactamente copiar por referencia. No es un error |
| sale `NaN` | una cuenta con algo que no es número: `"manzana" / 2` |
| `${}` aparece literal en la pantalla | usaste comillas normales en vez de backticks |
