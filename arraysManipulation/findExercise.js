const randomNumbers = [42, 6, 88, 13, 56, 91, 24, 63, 5, 77];
// 1. Encontre o primeiro número maior que 50.
const numberHigherThan50 = randomNumbers.find((number) => number > 50);
// console.log(numberHigherThan50);

// 2. Em um array de objetos `{nome, idade}`, encontre a primeira pessoa com mais de 30 anos.
const people = [
   { name: 'Lucas', age: 25 },
   { name: 'Marina', age: 30 },
   { name: 'Felipe', age: 22 },
   { name: 'jenifer', age: 22 },
   { name: 'Ana', age: 28 },
   { name: 'Roberto', age: 35 },
   { name: 'Camila', age: 27 },
   { name: 'Jessica', age: 27 },
   { name: 'Diego', age: 31 },
   { name: 'Isabela', age: 24 },
   { name: 'Rafael', age: 29 },
   { name: 'Bruna', age: 26 },
   { name: 'Janaina', age: 26 },
];

const ageHigherThan30 = people.find((person) => person.age > 30);
// console.log(ageHigherThan30);

// 3. Encontre o primeiro nome que começa com "J".
const firstLetterJ = people.find((person) =>
   person.name.toLowerCase().startsWith('j')
);
// console.log(firstLetterJ);

// 4. Localize o primeiro número ímpar em um array.
const numberIsOdd = randomNumbers.find((number) => number % 2 !== 0);
// console.log(numberIsOdd);

// 5. Em uma lista de produtos com `{nome, estoque}`, encontre o primeiro que está com estoque zerado.
const products = [
   { name: 'Laptop', stock: 12 },
   { name: 'Mouse', stock: 50 },
   { name: 'Keyboard', stock: 30 },
   { name: 'Monitor', stock: 15 },
   { name: 'Headphones', stock: 25 },
   { name: 'USB Cable', stock: 0 },
   { name: 'Webcam', stock: 20 },
   { name: 'Printer', stock: 8 },
   { name: 'Desk Lamp', stock: 18 },
   { name: 'Chair', stock: 10 },
];

const isZeroStockObj = products.find((product) => product.stock === 0);
const isZeroStockPrdName = products.find(
   (product) => product.stock === 0
)?.name;
console.log(isZeroStockPrdName);
