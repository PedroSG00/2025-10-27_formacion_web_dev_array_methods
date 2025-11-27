// Ejemplos didácticos: forEach, map, filter y copias (superficiales y profundas)

const names = [
    'amazon_Quique',
    'amazon_Mario',
    'amazon_Pedro',
    'google_Monica',
    'google_Barbara',
    'google_Stefan',
    'microsoft_Pipi',
    'microsoft_Noa'
]

const numbers = [1, 2, 3, 4, 5]

console.log('\n--- Datos originales ---')
console.log('names:', names)
console.log('numbers:', numbers)



// 1) Copia de primitivas
let one = 1
let oneCopy = one // copia por valor
oneCopy += 1
console.log('\n--- Copia de primitiva ---')
console.log('oneCopy:', oneCopy) // 2
console.log('one (sin cambios):', one) // 1



// 2) forEach: ejecutar efectos secundarios (no devuelve array)
const numbersPerTwo = []
numbers.forEach(n => {
    numbersPerTwo.push(n * 2)
})
console.log('\n--- forEach ---')
console.log('numbersPerTwo (usando forEach):', numbersPerTwo)



// 3) map: transformar y devolver un nuevo array
const doubled = numbers.map(n => n * 2)
console.log('\n--- map ---')
console.log('doubled (usando map):', doubled)



// 4) map con strings: extraer username sin el prefijo 'empresa_'
const usernames = names.map(name => {
    const underscore = name.indexOf('_')
    return underscore === -1 ? name : name.slice(underscore + 1)
})
console.log('\n--- map (extraer usernames) ---')
console.log('usernames:', usernames)



// 5) filter: seleccionar por condición
const amazonUsers = names.filter(n => n.startsWith('amazon_'))
console.log('\n--- filter ---')
console.log('amazonUsers:', amazonUsers)



// 6) Encadenar filter + map
const amazonUsernames = names
    .filter(n => n.startsWith('amazon_'))
    .map(n => n.slice(n.indexOf('_') + 1))
console.log('\n--- Encadenamiento filter + map ---')
console.log('amazonUsernames:', amazonUsernames)



// 7) Copia superficial (shallow copy) en arrays y objetos
const originalArr = [{ id: 1, nested: { val: 'A' } }, { id: 2, nested: { val: 'B' } }]
const shallowCopyArr = [...originalArr] // nueva referencia al array, pero elementos siguen siendo las mismas referencias

shallowCopyArr[0].nested.val = 'X' // mutamos el objeto interno
console.log('\n--- Copia superficial (arrays/objetos) ---')
console.log('originalArr after nested mutation:', originalArr)
console.log('shallowCopyArr:', shallowCopyArr)



// 8) Copia profunda (deep copy) - método JSON (limitado)
const originalObj = { a: 1, nested: { b: 2 } }
const deepViaJSON = JSON.parse(JSON.stringify(originalObj))
deepViaJSON.nested.b = 99
console.log('\n--- Copia profunda con JSON.parse/stringify ---')
console.log('originalObj (sin cambios):', originalObj)
console.log('deepViaJSON (mutado):', deepViaJSON)



// 9) Copia profunda con structuredClone (si está disponible)
if (typeof structuredClone === 'function') {
    const deepStructured = structuredClone(originalObj)
    deepStructured.nested.b = 123
    console.log('\n--- Copia profunda con structuredClone ---')
    console.log('originalObj (sin cambios):', originalObj)
    console.log('deepStructured (mutado):', deepStructured)
} else {
    console.log('\nstructuredClone no está disponible en este entorno; usar JSON.parse/stringify o librería de clonación para casos complejos.')
}



// 10) Ejercicio práctico sugerido (demostración): cuadrados > 10
const squaresGreaterThan10 = numbers
    .map(n => n * n)
    .filter(n => n > 10)
console.log('\n--- Encadenamiento ejemplo: cuadrados > 10 ---')
console.log('squaresGreaterThan10:', squaresGreaterThan10)
