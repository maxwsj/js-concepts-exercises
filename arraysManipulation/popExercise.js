import { personNames, randomNumbers, people } from './dummyData.js';

// 1. Remova o último item de um array de números.
randomNumbers.pop();

// console.log(randomNumbers);

// 2. Pegue e remova o último nome de um array de nomes.
const person = personNames.pop();

// console.log(person);

// 3. Crie um loop que remova todos os itens de um array com `pop`.
while (personNames.length > 0) {
   personNames.pop();
}

// or
do {
   personNames.pop();
} while (personNames.length > 0);

console.log(personNames);

// 4. Remova o último objeto de um array de objetos.
people.pop();

console.log(people);

// 5. Remova o último item e exiba o array atualizado.
console.log(randomNumbers.pop());
