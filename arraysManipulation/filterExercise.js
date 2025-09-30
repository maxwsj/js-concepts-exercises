// 1. Filtre apenas números maiores que 10 de um array.

const higherThanTen = numbers.filter((number) => number > 10);

// console.log(higherThanTen);

// 2. Dado um array de nomes, filtre os que começam com a letra "A".

const startsWithA = peopleNames.filter((name) =>
   name.toLowerCase().startsWith('a')
);

// console.log(startsWithA);

// 3. Filtre apenas os números pares de um array.
const evenNumbers = numbers.filter((number) => number % 2 === 0);

// console.log(evenNumbers);

// 4. De um array de objetos `{nome, ativo}`, filtre apenas os objetos com `ativo: true`.

const activeUsers = users.filter((user) => user.active === true);

// console.log(activeUsers);

// 5. Filtre nomes com mais de 5 letras.

const userHasMoreThanFiveLetters = users.filter((user) => user.name.length > 5);

// console.log(userHasMoreThanFiveLetters);
