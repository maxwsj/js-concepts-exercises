// node --watch mapFunctionsExercise.js

// 1. Dobre todos os números de um array.
const arr = [1, 2, 3, 4, 5];

const valueDoubler = (arr) => {
   return arr.map((value) => value * 2);
};

// console.log(valueDoubler(arr));

// 2. Transforme um array de nomes em um array de nomes em maiúsculas.
const possibleNames = [
   'Liam',
   'Emma',
   'Noah',
   'Olivia',
   'Ava',
   'Sophia',
   'Isabella',
   'Mason',
   'Lucas',
   'Mia',
   'James',
   'Amelia',
   'Ethan',
   'Charlotte',
   'Benjamin',
   'Harper',
   'Elijah',
   'Evelyn',
   'Alexander',
   'Abigail',
];

const namesToUpperCase = (arr) => {
   return arr.map((name) => name.toUpperCase());
};

// console.log(namesToUpperCase(possibleNames));

// 3. Converta um array de preços em reais para dólares (cotação fixa).
const DOLAR_COTATION_TO_FIXED = 5.27;
const realData = [
   'R$ 45.32',
   'R$ 399.87',
   'R$ 120.50',
   'R$ 88.10',
   'R$ 310.99',
   'R$ 15.25',
   'R$ 452.70',
   'R$ 200.40',
];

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
const maleNames = [
   'Lucas',
   'Mateus',
   'Gabriel',
   'Rafael',
   'João',
   'Pedro',
   'Gustavo',
   'Felipe',
   'André',
   'Henrique',
   'Bruno',
   'Thiago',
   'Rodrigo',
   'Eduardo',
   'Marcelo',
];

const gentlemanConverter = (names) => {
   return names.map((name) => `Sr. ${name}`);
};

// console.log(gentlemanConverter(maleNames));

// 5. A partir de um array de objetos `{ nome: 'Ana', idade: 30 }`, crie um array só com as idades.
const peopleDummyData = [
   { nome: 'Lucas', idade: 28 },
   { nome: 'Mateus', idade: 34 },
   { nome: 'Gabriel', idade: 22 },
   { nome: 'Rafael', idade: 30 },
   { nome: 'João', idade: 26 },
   { nome: 'Pedro', idade: 31 },
   { nome: 'Gustavo', idade: 29 },
   { nome: 'Felipe', idade: 35 },
   { nome: 'André', idade: 27 },
   { nome: 'Henrique', idade: 33 },
];

const peopleAge = (people) => {
   return people.map((person) => person.idade);
};

console.log(peopleAge(peopleDummyData));
