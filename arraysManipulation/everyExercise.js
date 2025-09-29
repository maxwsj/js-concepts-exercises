// 1. Verifique se todos os números do array são positivos.
const randomNumbers = [42, 7, 88, 13, 56, 91, 24, 63, 5, 77];
const isPositive = (arr) => arr > 0;

// console.log(randomNumbers.every(isPositive));

// 2. Veja se todos os nomes começam com letra maiúscula.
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
   { name: 'Rafael', age: 26 },
   { name: 'Bruna', age: 26 },
   { name: null, age: 26 },
];

const isFirstLetterUpperCase = (person) => {
   if (!person.name) return false;
   return person.name[0] === person.name[0].toUpperCase();
};

// console.log(people.every(isFirstLetterUpperCase));

// 3. Confirme se todos os objetos em um array têm a propriedade `ativo: true`.
const users = [
   { name: 'Lucas', active: true },
   { name: 'Mateus', active: true },
   { name: 'Gabriel', active: true },
   { name: 'Rafael', active: true },
   { name: 'João', active: true },
   { name: 'Pedro', active: true },
   { name: 'Gustavo', active: true },
   { name: 'Felipe', active: true },
   { name: 'André', active: true },
   { name: 'Henrique', active: true },
];

const isUserActive = (user) => user.active === true;

// console.log(users.every(isUserActive));

// 4. Cheque se todas as idades são maiores ou iguais a 18.
const isUserAgeHigherThan18 = (user) => user.age >= 18;

// console.log(people.every(isUserAgeHigherThan18));

// 5. Veja se todos os preços estão abaixo de R$50.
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

function isBelow50(data) {
   return data.price < 50;
}

console.log(dummyData.every(isBelow50));
