// 1. Imprima cada item de um array no console.
const array1 = ['a', 'b', 'c'];
// array1.forEach((element) => console.log(element));

// 2. Dado um array de números, exiba se são par ou ímpar.
const randomNumbers = Array.from(
   { length: 10 },
   () => Math.floor(Math.random() * 100) + 1
);

// randomNumbers.forEach((number) =>
//    console.log(number % 2 === 0 ? `PAR: ${number}` : `ÍMPAR: ${number}`)
// );

// 3. Para cada nome de um array, exiba "Bem-vindo, [nome]".
const randomNames = [
   'Lucas',
   'Marina',
   'Felipe',
   'Ana',
   'Roberto',
   'Camila',
   'Diego',
   'Isabela',
   'Rafael',
   'Bruna',
];

// randomNames.forEach((name) => console.log(`Bem vindo, ${name}`));

// 4. Some todos os números de um array usando uma variável externa.
let totalNumbers = 0;
randomNumbers.forEach((number) => (totalNumbers += number));

// console.log(totalNumbers);

// 5. Crie um novo array com o dobro de cada número (sem usar `map`).
const randomNumbers1 = [42, 7, 88, 13, 56, 91, 24, 63, 5, 77];

const arr2 = [];
randomNumbers1.forEach((number) => arr2.push(number * 2));

console.log(arr2);

// Outra forma
let doubledNumbers = [];

// a cada iteração, recriamos o array incluindo o valor dobrado
randomNumbers1.forEach((num) => {
   doubledNumbers = [...doubledNumbers, num * 2];
});

console.log(doubledNumbers);
