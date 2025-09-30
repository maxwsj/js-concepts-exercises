// node --watch mapFunctionsExercise.js

// 1. Dobre todos os números de um array.

const valueDoubler = (arr) => {
   return arr.map((value) => value * 2);
};

// console.log(valueDoubler(arr));

// 2. Transforme um array de nomes em um array de nomes em maiúsculas.

const namesToUpperCase = (arr) => {
   return arr.map((name) => name.toUpperCase());
};

// console.log(namesToUpperCase(possibleNames));

// 3. Converta um array de preços em reais para dólares (cotação fixa).
const DOLAR_COTATION_TO_FIXED = 5.27;

const monetConverted = (money) => {
   const moneys = money.map((value) => {
      return (
         'R$$ ' +
         (Number(value.replace('R$', '')) * DOLAR_COTATION_TO_FIXED).toFixed(2)
      );
   });
   return moneys;
};

// console.log(monetConverted(realData));

// 4. Adicione "Sr." antes de cada nome masculino.

const gentlemanConverter = (names) => {
   return names.map((name) => `Sr. ${name}`);
};

// console.log(gentlemanConverter(maleNames));

// 5. A partir de um array de objetos `{ nome: 'Ana', idade: 30 }`, crie um array só com as idades.

const peopleAge = (people) => {
   return people.map((person) => person.idade);
};

console.log(peopleAge(peopleDummyData));
