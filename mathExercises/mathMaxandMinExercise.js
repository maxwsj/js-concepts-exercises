import { products } from '../dummyData.js';

// Encontre o maior valor entre `3, 7, 2, 9, 1`.
const numbers = [3, 7, 2, 9, 1];
// console.log(Math.max(...numbers));

// Encontre o menor número em um array de números.
// console.log(Math.min(...numbers));

// Crie uma função `maiorNota` que retorna a nota mais alta de um array.
const students = [
   { name: 'Alice', grade: 8.5 },
   { name: 'Bruno', grade: 7.2 },
   { name: 'Carla', grade: 11.0 },
   { name: 'Daniel', grade: 11.8 },
];
function gradeCalculator(students) {
   return Math.max(...students.map((student) => student.grade));
}
// console.log(gradeCalculator(students));

// Use `Math.max(...array)` para descobrir o maior preço em uma lista de produtos.
function mostExpensiveProduct(products) {
   return Math.max(...products.map((product) => product.price));
}

console.log(mostExpensiveProduct(products));

// Compare dois números de forma dinâmica para saber qual é menor e qual é maior.
function largerAndSmallerNumber(numA, numB) {
   const larger = Math.max(numA, numB);
   const smaller = Math.min(numA, numB);
   return { larger, smaller };
}

console.log(largerAndSmallerNumber(55, 99));
