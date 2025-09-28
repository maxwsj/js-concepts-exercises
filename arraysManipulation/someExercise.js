// 1. Verifique se existe algum número negativo em um array.
const randomNumbers = [42, -7, 88, 13, 56, 91, 24, 63, 5, 77];

function isNegativeValue(element) {
   return element < 0;
}

// console.log(randomNumbers.some(isNegativeValue));

// 2. Veja se existe alguma pessoa maior de 18 anos no array de idades.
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
   { name: 'Isabela', age: 24 },
   { name: 'Rafael', age: null },
   { name: 'Bruna', age: 26 },
   { name: null, age: 26 },
];

// console.log(people.some((person) => person.age > 18));

// 3. Verifique se algum nome no array contém a letra "z".
function zCharCheck(person) {
   return person.name.toLowerCase().includes('z');
}

// console.log(people.some(zCharCheck));

// 4. Veja se há algum valor `null` no array.
function nullishChecker(person) {
   return person.age === null || person.name === null;
}

// console.log(people.some(nullishChecker));

// 5. Cheque se algum produto tem preço acima de R$100.
const dummyData = [
   { categoria: 'Alimentação', valor: 20.5 },
   { categoria: 'Transporte', valor: 45.0 },
   { categoria: 'Saúde', valor: 89.9 },
   { categoria: 'Lazer', valor: 20.0 },
   { categoria: 'Educação', valor: 50.75 },
   { categoria: 'Alimentação', valor: 60.3 },
   { categoria: 'Transporte', valor: 30.2 },
   { categoria: 'Saúde', valor: 75.0 },
   { categoria: 'Lazer', valor: 99.99 },
   { categoria: 'Educação', valor: 20.0 },
];

console.log(dummyData.some((product) => product.valor > 100));
