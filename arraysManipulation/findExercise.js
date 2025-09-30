// 1. Encontre o primeiro número maior que 50.
const numberHigherThan50 = randomNumbers.find((number) => number > 50);
// console.log(numberHigherThan50);

// 2. Em um array de objetos `{nome, idade}`, encontre a primeira pessoa com mais de 30 anos.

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

const isZeroStockObj = products.find((product) => product.stock === 0);
const isZeroStockPrdName = products.find(
   (product) => product.stock === 0
)?.name;
console.log(isZeroStockPrdName);
