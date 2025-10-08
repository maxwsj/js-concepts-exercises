import { personNames } from '../dummyData.js';

// Gere um número aleatório entre 0 e 1.
const randomNumber0to1 = Math.floor(Math.random() * 2);

console.log(randomNumber0to1);

// Crie uma função que retorne um número inteiro entre 1 e 10.
function randomIntegerNumbers() {
   return Math.floor(Math.random() * 10) + 1;
}

console.log(randomIntegerNumbers());

// Simule o lançamento de um dado de 6 lados.
function diceSimulator() {
   return Math.floor(Math.random() * 6) + 1;
}
console.log(diceSimulator());

// Sorteie um elemento aleatório de um array.
console.log(personNames[Math.floor(Math.random() * personNames.length)]);

// Gere um número aleatório entre dois valores personalizados (ex: entre 50 e 100).
function randomNumber(min, max) {
   return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log(randomNumber(50, 100));
