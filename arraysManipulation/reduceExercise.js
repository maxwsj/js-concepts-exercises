// 1. Some todos os números de um array.
const initialValue = 0;
const sumNumbers = dummyNumbers.reduce(
   (acumulator, currentValue) => acumulator + currentValue,
   initialValue
);

// 2. Multiplique todos os valores de um array.
const initialMultipleValue = 1;
const multipleNumbers = dummyNumbers.reduce(
   (acumulator, currrentValue) => acumulator * currrentValue,
   initialMultipleValue
);

// 3. Conte quantas vezes um nome aparece em um array.

const repeatedName = dummyNames.reduce((accumulator, currentName) => {
   accumulator[currentName] = (accumulator[currentName] || 0) + 1;
   return accumulator;
}, {});

// 4. Crie uma string concatenando todas as palavras de um array.
const words = ['Olá', 'mundo', 'isso', 'é', 'JS'];
const concatString = words.reduce((acc, word) => {
   return acc + ' ' + word;
}, '');

// console.log(concatString.trim());

// 5. A partir de um array de objetos `{ categoria, valor }`, retorne o total por categoria

const totalPerCategory = dummyData.reduce((acc, value) => {
   // procura índice do objeto com a mesma categoria
   const findIndexValue = acc.findIndex(
      (item) => item.categoria === value.categoria
   );
   if (findIndexValue === -1) {
      // categoria ainda não existe → adiciona o objeto
      acc.push({ ...value });
   } else {
      // categoria existe → soma o valor
      acc[findIndexValue].valor = acc[findIndexValue].valor + value.valor;
   }
   return acc;
}, []);

console.log(totalPerCategory);
