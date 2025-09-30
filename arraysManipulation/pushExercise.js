// 1. Adicione um número ao final do array.
const randomNumbers = [10, 7, 88, 13, 56, 91, 24, 63, 5, 77];
randomNumbers.push(5);

// console.log(randomNumbers);

// 2. Inclua uma nova fruta em um array de frutas.
const fruits = ['apple', 'banana', 'orange', 'grape', 'mango'];

fruits.push('watermelon');

// console.log(fruits);

// 3. Adicione 3 nomes de uma vez a um array de nomes.
const people = [
   'Lucas',
   'Marina',
   'Felipe',
   'Zenifer',
   'Ana',
   'Roberto',
   'Camila',
   'Jessica',
   'Diego',
   'Isabelaaa',
   'Rafaele',
   'Rafael',
   'Ezequiel',
];

people.push('Elivan', 'Peterson', 'Blu');

// console.log(people);

// 4. Insira um novo objeto `{nome, idade}` ao final de um array.
const peoples = [
   { name: 'Lucas', age: 25 },
   { name: 'Marina', age: 30 },
   { name: 'Felipe', age: 22 },
   { name: 'Zenifer', age: 22 },
   { name: 'Ana', age: 28 },
   { name: 'Roberto', age: 35 },
   { name: 'Camila', age: 27 },
   { name: 'Jessica', age: 27 },
   { name: 'Diego', age: 31 },
   { name: 'Isabelaaa', age: 24 },
   { name: 'Rafaele', age: 26 },
   { name: 'Rafael', age: 26 },
   { name: 'Maria', age: 26 },
];

peoples.push(
   { name: 'Blu', age: 30 },
   { name: 'Pet', age: 50 },
   { name: 'Azar', age: 29 }
);

// console.log(peoples);

// 5. Adicione um novo valor, mas só se ele não estiver presente (usando `includes`).

!people.includes('Ezequiel') && people.push('Ezequiel');

console.log(people);
