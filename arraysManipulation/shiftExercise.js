import { randomNumbers, people } from './dummyData.js';

// 1. Remova o primeiro número de um array.
// randomNumbers.shift();
// console.log(randomNumbers);

// 2. Retire o primeiro nome de um array de nomes.
// console.log(people);
people.shift();
// console.log('.................');
// console.log(people);

// console.log(people);

// 3. Crie uma fila onde o primeiro sempre é removido.
// while (people.length > 0) {
//    //    console.log('Removendo', people.shift());
// }

// console.log('Fila final:', people);

// 4. Use `shift` até o array ficar vazio.
// do {
//    randomNumbers.shift();
// } while (randomNumbers.length > 0);

// console.log(randomNumbers);

// 5. Após remover o primeiro item, adicione outro no final com `push`.
randomNumbers.shift();
console.log(randomNumbers);
randomNumbers.push(2);
console.log(randomNumbers);
