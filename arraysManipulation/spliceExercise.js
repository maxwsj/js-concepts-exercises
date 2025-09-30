import { randomNumbers, personNames, people } from './dummyData.js';

// 1. Remova o 2º item de um array.
// console.log(randomNumbers);
// console.log('-------------');
// randomNumbers.splice(1, 1);
// console.log('-------------');
// console.log('secondItem -------------');
// console.log(randomNumbers);

// 2. Insira um item na 3ª posição sem remover nada.
// console.log(randomNumbers);
// console.log('-------------');
// randomNumbers.splice(2, 0, 999999);
// console.log('-------------');
// console.log('thirdPosition -------------');
// console.log(randomNumbers);

// 3. Substitua o 2º item do array por outro.
// console.log(randomNumbers);
// console.log('-------------');
// randomNumbers.splice(1, 1, 999999);
// console.log('-------------');
// console.log('replaceItem -------------');
// console.log(randomNumbers);

// 4. Remova os 2 primeiros itens de um array.
// console.log(randomNumbers);
// console.log('-------------');
// randomNumbers.splice(0, 2);
// console.log('-------------');
// console.log('replaceItem -------------');
// console.log(randomNumbers);

// 5. Em um array de números, remova todos os números pares.
console.log(randomNumbers);
console.log('-------------');
let i = 0;
while (i < randomNumbers.length) {
   if (randomNumbers[i] % 2 === 0) {
      randomNumbers.splice(i, 1); // remove o número par
      // não incrementa i, pois o próximo elemento “cai” para a posição atual
   } else {
      i++; // só avança se não removeu
   }
}
console.log('-------------');
console.log('replaceItem -------------');
console.log(randomNumbers);
