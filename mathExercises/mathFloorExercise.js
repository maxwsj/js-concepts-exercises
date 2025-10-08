import { products } from '../dummyData.js';

// Arredonde para baixo o número `5.9`.
const numberFive = 5.9;
// console.log(Math.floor(numberFive));

// Dado um preço com centavos, mostre apenas a parte inteira.
const integerCents = products.map((product) => {
   return {
      product: product.categoria,
      price: Math.floor(product.price),
   };
});

// console.log(integerCents);

// Em um sistema de paginação, calcule a página anterior com `Math.floor`.
const currentIndex = 37;
const pageSize = 10;

const currentPage = Math.floor(currentIndex / pageSize) + 1;

console.log(currentPage);

// Faça um sorteio aleatório de índice de array com `Math.floor(Math.random() * array.length)`.

const randomProduct = products[Math.floor(Math.random() * products.length)];
console.log(randomProduct);

// Dado um número de minutos (ex: 127), calcule quantas **horas completas** ele representa.

function hourCalculator(minutes) {
   return `Horas: ${Math.floor(minutes / 60)}`;
}

console.log(hourCalculator(127));
