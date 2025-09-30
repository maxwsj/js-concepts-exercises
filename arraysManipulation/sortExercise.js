// 1. Ordene um array de números do menor para o maior.

// console.log(randomNumbers.sort((a, b) => b - a));

// 2. Organize um array de nomes em ordem alfabética.

const orderedPeople = people.sort((a, b) => a.name.localeCompare(b.name));
// console.log(orderedPeople);

// 3. Ordene um array de objetos por idade.
const orderedAge = people.sort((a, b) => a.age - b.age);
// console.log(orderedAge);

// 4. Organize um array de strings pelo tamanho delas.
const orderedStrings = people.sort((a, b) => a.name.length - b.name.length);
// console.log(orderedStrings);

// 5. Em um array de preços, ordene do maior para o menor.

const orderedPrices = dummyData.sort((a, b) => a.price - b.price);
console.log(orderedPrices);
