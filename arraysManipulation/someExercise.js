// 1. Verifique se existe algum número negativo em um array.

function isNegativeValue(element) {
   return element < 0;
}

// console.log(randomNumbers.some(isNegativeValue));

// 2. Veja se existe alguma pessoa maior de 18 anos no array de idades.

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

console.log(dummyData.some((product) => product.valor > 100));
