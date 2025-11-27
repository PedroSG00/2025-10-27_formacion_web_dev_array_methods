# Apuntes: forEach, map, filter y copias en JavaScript

Breve resumen con ejemplos y explicaciones claras sobre el uso de `forEach`, `map`, `filter` y distintos tipos de copias (primitivas, livianas/superficiales y profundas). Los ejemplos están en JavaScript y son aptos para ejecutar en Node.js o en el navegador.

**Índice**
- forEach
- map
- filter
- Copias: valores primitivos, copias livianas (superficiales) y copias profundas

**forEach**: uso y consideraciones
- **Descripción**: Ejecuta una función para cada elemento del array. No devuelve un nuevo array (devuelve `undefined`).
- **Sintaxis**: `arr.forEach((element, index, array) => { /*...*/ })`
- **Notas**: No puede detenerse con `return` o `break` (usa `for...of` o `some/every` si necesitas interrumpir).

Ejemplo:
```js
const nums = [1, 2, 3, 4];

nums.forEach((n, i) => {
  console.log(`idx=${i} value=${n}`);
});

// Salida:
// idx=0 value=1
// idx=1 value=2
// idx=2 value=3
// idx=3 value=4
```

Uso típico: ejecutar efectos colaterales (logs, actualizaciones de DOM, llamadas a funciones que no devuelven array).

**map**: transformar y devolver un nuevo array
- **Descripción**: Crea un nuevo array con los resultados de ejecutar una función sobre cada elemento.
- **Sintaxis**: `const newArr = arr.map((element, index, array) => transform)`
- **Notas**: Mantiene la longitud del array original; es inmutable respecto al array original si la función no lo muta.

Ejemplo sencillo:
```js
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);
console.log(doubled); // [2, 4, 6]
```

Ejemplo con objetos (crear nuevas referencias para evitar mutaciones indirectas):
```js
const users = [
  { name: 'Ana', age: 20 },
  { name: 'Luis', age: 25 }
];

// Crear un nuevo array con edades incrementadas, sin mutar los objetos originales
const older = users.map(u => ({ ...u, age: u.age + 1 }));

console.log(users[0].age); // 20 (no modificado)
console.log(older[0].age); // 21
```

**filter**: seleccionar elementos por condición
- **Descripción**: Devuelve un nuevo array con los elementos que cumplen la condición del predicado.
- **Sintaxis**: `const filtered = arr.filter((element, index, array) => boolean)`

Ejemplo:
```js
const nums = [1, 2, 3, 4, 5, 6];
const evens = nums.filter(n => n % 2 === 0);
console.log(evens); // [2, 4, 6]
```

Encadenamiento map+filter (común):
```js
// Obtener nombres en mayúscula de usuarios mayores de 21
const people = [
  { name: 'Ana', age: 20 },
  { name: 'Luis', age: 25 },
  { name: 'Marta', age: 30 }
];

const names = people
  .filter(p => p.age > 21)
  .map(p => p.name.toUpperCase());

console.log(names); // ['LUIS', 'MARTA']
```

**Copias en JavaScript**

1) Copias de valores primitivos (simples)
- **Descripción**: Valores primitivos (Number, String, Boolean, undefined, null, Symbol, BigInt) se copian por valor. Asignar una variable a otra crea una copia independiente.

Ejemplo:
```js
let a = 10;
let b = a; // copia por valor
b = 20;
console.log(a); // 10
console.log(b); // 20
```

2) Copias livianas / superficiales (shallow copy)
- **Descripción**: Para objetos y arrays, las asignaciones por defecto copian la referencia. Una copia superficial crea una nueva estructura contenedora, pero sus elementos (si son objetos) siguen referenciando los mismos objetos internos.
- **Métodos comunes**:
  - Arrays: `arr.slice()`, `Array.from(arr)`, `[...arr]`
  - Objetos: `Object.assign({}, obj)`, `{ ...obj }`

Ejemplo (shallow copy en arrays):
```js
const original = [{ id: 1, val: 'a' }, { id: 2, val: 'b' }];
const copia = [...original]; // copia superficial

copia[0].val = 'X';
console.log(original[0].val); // 'X' -> porque ambos apuntan al mismo objeto interno
```

Ejemplo (shallow copy en objetos):
```js
const obj = { a: 1, nested: { b: 2 } };
const copiaObj = { ...obj };
copiaObj.nested.b = 99;
console.log(obj.nested.b); // 99 -> se comparte la referencia a `nested`
```

3) Copias profundas (deep copy)
- **Descripción**: Crear copias independientes recursivamente de todos los niveles. Evitar si hay referencias cíclicas o tipos especiales (Date, Map, Set, funciones).
- **Métodos prácticos**:
  - `structuredClone(obj)` (moderno, preserva Date, RegExp, Map/Set en entornos que lo soportan)
  - `JSON.parse(JSON.stringify(obj))` — simple y frecuente, pero pierde funciones, `undefined`, `Symbol`, clases, fechas (convierte a string), y falla con referencias cíclicas.

Ejemplo con JSON (limitado):
```js
const original = { a: 1, nested: { b: 2 } };
const deep = JSON.parse(JSON.stringify(original));
deep.nested.b = 42;
console.log(original.nested.b); // 2 (no cambia)
```

Ejemplo con `structuredClone` (si está disponible):
```js
// node 17+ / navegadores modernos
const deepCopy = structuredClone(original);
```

**Resumen práctico / Buenas prácticas**
- Usa `forEach` para efectos secundarios; usa `map` para transformar y obtener un nuevo array; usa `filter` para obtener subarrays según una condición.
- Prefiere operaciones inmutables: `map`, `filter` y spread son más seguras para evitar efectos colaterales.
- Ten cuidado con copias superficiales cuando trabajas con arrays/objetos que contienen objetos anidados: mutar elementos internos afectará a todas las referencias.
- Para clonar estructuras complejas de forma segura, usa `structuredClone` cuando esté disponible; `JSON.parse(JSON.stringify(...))` funciona para datos simples (sin funciones, fechas o referencias cíclicas).

**Ejercicios sugeridos**
**Ejercicios sugeridos**
- Dado el array `[1,2,3,4,5]`, transforma cada elemento para obtener sus cuadrados y después obtén sólo los que superen 10. (Pista: piensa en "transformar" y luego "seleccionar".)
- Crea un array de objetos `[{name,score}]`. Obtén primero la lista de quienes han superado la nota de corte y, a partir de esa lista, construye un nuevo array con sólo los nombres. (Pista sutil: separa la acción de "filtrar" de la de "extraer".)
- Demuestra con un ejemplo que crear una nueva estructura contenedora no siempre evita que los objetos anidados se compartan entre la copia y el original. Intenta crear una copia, mutar un valor dentro de un objeto anidado y observar el efecto sobre la original. (Pista: la copia puede ser "nueva" sin ser completa.)

---
**Operador spread (`...`)**

- **Descripción breve**: El operador spread (`...`) se usa para "expandir" los elementos de un iterable (como un array) o para clonar/combinar propiedades de un objeto. Crea una nueva estructura superficialmente copiada, muy útil para evitar mutar el original.

- **Uso con arrays**: copiar o concatenar arrays sin mutar el original.

Ejemplo:
```js
const a = [1, 2, 3]
const b = [...a] // copia superficial de `a`
const c = [...a, 4, 5] // concatenar creando nuevo array

b.push(99)
console.log(a) // [1,2,3]
console.log(b) // [1,2,3,99]
```

- **Uso con objetos**: clonar propiedades y sobrescribir valores de forma declarativa.

Ejemplo:
```js
const obj = { name: 'Ana', age: 20 }
const copy = { ...obj, age: 21 } // copia superficial y sobrescribe `age`
console.log(obj) // { name: 'Ana', age: 20 }
console.log(copy) // { name: 'Ana', age: 21 }
```

- **Importante**: la copia que crea el spread es superficial (shallow). Si el array u objeto contiene objetos anidados, esos objetos internos seguirán siendo compartidos entre la copia y el original.