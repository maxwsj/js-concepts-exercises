// 1. Ordene um array de números do menor para o maior.
const randomNumbers = [10, 7, 88, 13, 56, 91, 24, 63, 5, 77];

// console.log(randomNumbers.sort((a, b) => b - a));

// 2. Organize um array de nomes em ordem alfabética.
const people = [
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

const orderedPeople = people.sort((a, b) => a.name.localeCompare(b.name));
// console.log(orderedPeople);

// 3. Ordene um array de objetos por idade.
const orderedAge = people.sort((a, b) => a.age - b.age);
// console.log(orderedAge);

// 4. Organize um array de strings pelo tamanho delas.
const orderedStrings = people.sort((a, b) => a.name.length - b.name.length);
// console.log(orderedStrings);

// 5. Em um array de preços, ordene do maior para o menor.
const dummyData = [
   { categoria: 'Alimentação', price: 120.5 },
   { categoria: 'Transporte', price: 355.0 },
   { categoria: 'Saúde', price: 89.9 },
   { categoria: 'Lazer', price: 200.0 },
   { categoria: 'Educação', price: 150.75 },
   { categoria: 'Alimentação', price: 60.3 },
   { categoria: 'Transporte', price: 55.2 },
   { categoria: 'Saúde', price: 75.0 },
   { categoria: 'Lazer', price: 99.99 },
   { categoria: 'Educação', price: 120.0 },
];

const orderedPrices = dummyData.sort((a, b) => a.price - b.price);
console.log(orderedPrices);
