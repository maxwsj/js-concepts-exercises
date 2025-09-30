import { randomNumbers, personNames, people } from './dummyData.js';

// 1. Pegue os 3 primeiros itens de um array.
console.log(randomNumbers);
const slicedValues = randomNumbers.slice(3);
console.log('-------------');
console.log(slicedValues);

// 2. Copie o array inteiro usando `slice`.
const copiedSlice = randomNumbers.slice();
console.log('-------------');
console.log('copiedSlice -------------');
console.log(copiedSlice);

// 3. Pegue do 2º ao 4º item do array.
const secondToFour = randomNumbers.slice(2, 5);
console.log('-------------');
console.log('secondToFour -------------');
console.log(secondToFour);

// 4. Crie um novo array sem o primeiro e o último item.
const firstAndLast = randomNumbers.slice(1, -1);
console.log('-------------');
console.log('firstAndLast -------------');
console.log(firstAndLast);

// 5. Faça uma cópia parcial de um array de objetos.
const objectParcialCopy = people.slice(Math.floor(people.length / 2));
console.log('-------------');
console.log(people.length);
console.log('-------------');
console.log('objectParcialCopy -------------');
console.log(objectParcialCopy);
console.log(objectParcialCopy.length);
