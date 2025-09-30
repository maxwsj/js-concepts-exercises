import { randomNumbers, personNames, people } from './dummyData.js';

// 1. Adicione um número no início de um array.
// console.log(randomNumbers);
// randomNumbers.unshift(11111);
// console.log('-------------');
// console.log(randomNumbers);

// 2. Insira um novo nome no começo do array de nomes.
// console.log(personNames);
// personNames.unshift('Jorge');
// console.log('-------------');
// console.log(personNames);

// 3. Adicione múltiplos itens no início de um array.
// console.log(personNames);
// personNames.unshift('Jorge', 'Steve', 'Fernandinho');
// console.log('-------------');
// console.log(personNames);

// 4. Preencha um array vazio com itens, sempre adicionando no início.

const arr = [];

function arrayFiller(values) {
   return arr.unshift(values);
}

arrayFiller('Teste');
// console.log(arr);
arrayFiller('Outro Teste');
// console.log(arr);

// 5. Adicione um objeto no início do array.
console.log(people);
people.unshift({ name: 'Teste', age: 22 });
console.log('-------------');
console.log(people);
