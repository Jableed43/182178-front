A continuación tenés ejemplos claros y directos para cada uno de los scopes usando `var`, `let` y `const`.

---

## 1. Global Scope

Variables declaradas fuera de cualquier función o bloque `{}`. Accesibles desde cualquier punto del programa.

```javascript
var globalVar = "Soy global (var)";
let globalLet = "Soy global (let)";
const globalConst = "Soy global (const)";

function probarGlobal() {
  console.log(globalVar);   // Imprime: Soy global (var)
  console.log(globalLet);   // Imprime: Soy global (let)
  console.log(globalConst); // Imprime: Soy global (const)
}

probarGlobal();

```

---

## 2. Local Scope (Function Scope)

Variables declaradas dentro de una función. Solo se pueden usar dentro de ella; fuera tiran error de referencia (`ReferenceError`).

```javascript
function miFuncion() {
  var funcionVar = "Solo existo dentro de la función (var)";
  let funcionLet = "Solo existo dentro de la función (let)";
  const funcionConst = "Solo existo dentro de la función (const)";

  console.log(funcionVar); // Accesible acá
  console.log(funcionLet); // Accesible acá
  console.log(funcionConst); // Accesible acá
}

miFuncion();

// Intentar usarlas afuera tira error:
console.log(funcionVar);   // ReferenceError: funcionVar is not defined
console.log(funcionLet);   // ReferenceError: funcionLet is not defined
console.log(funcionConst); // ReferenceError: funcionConst is not defined

```

---

## 3. Block Scope

Variables declaradas dentro de un bloque de código `{}` (como un `if`, `for` o simple bloque).

* **`let` y `const**` respetan el bloque (tienen Block Scope).
* **`var` no respeta el bloque** (se "escapa" al scope de la función o global).

```javascript
if (true) {
  var varEnBloque = "Puedo salir del bloque";
  let letEnBloque = "Atrapado en el bloque";
  const constEnBloque = "Atrapado en el bloque";
}

console.log(varEnBloque);   // Imprime: Puedo salir del bloque

console.log(letEnBloque);   // ReferenceError: letEnBloque is not defined
console.log(constEnBloque); // ReferenceError: constEnBloque is not defined

```

---

### Resumen visual de alcance

| Tipo | Scope Global | Scope de Función | Scope de Bloque `{}` |
| --- | --- | --- | --- |
| `var` | Sí | Sí | **No** (se escapa) |
| `let` | Sí | Sí | **Sí** |
| `const` | Sí | Sí | **Sí** |