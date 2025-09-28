// 1. Filtre apenas números maiores que 10 de um array.
const numbers = [5, 12, 23, 34, 45, 56, 67, 78, 89, 100];

const higherThanTen = numbers.filter((number) => number > 10);

// console.log(higherThanTen);

// 2. Dado um array de nomes, filtre os que começam com a letra "A".
const peopleNames = [
   'Liam',
   'Emma',
   'Noah',
   'Olivia',
   'Ava',
   'Sophia',
   'Isabella',
   'Mason',
   'Lucas',
   'Mia',
   'James',
   'Amelia',
   'Ethan',
   'Charlotte',
   'Benjamin',
   'Harper',
   'Elijah',
   'Evelyn',
   'Alexander',
   'Abigail',
   'andressa',
];

const startsWithA = peopleNames.filter((name) =>
   name.toLowerCase().startsWith('a')
);

// console.log(startsWithA);

// 3. Filtre apenas os números pares de um array.
const evenNumbers = numbers.filter((number) => number % 2 === 0);

// console.log(evenNumbers);

// 4. De um array de objetos `{nome, ativo}`, filtre apenas os objetos com `ativo: true`.
const users = [
   { name: 'Lucas', active: true },
   { name: 'Mateus', active: false },
   { name: 'Gabriel', active: true },
   { name: 'Rafael', active: false },
   { name: 'João', active: true },
   { name: 'Pedro', active: true },
   { name: 'Gustavo', active: false },
   { name: 'Felipe', active: true },
   { name: 'André', active: false },
   { name: 'Henrique', active: true },
];

const activeUsers = users.filter((user) => user.active === true);

// console.log(activeUsers);

// 5. Filtre nomes com mais de 5 letras.

const userHasMoreThanFiveLetters = users.filter((user) => user.name.length > 5);

// console.log(userHasMoreThanFiveLetters);
