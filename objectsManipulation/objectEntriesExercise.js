import { people, users, personNames } from '../dummyData.js';

// Percorra todas as entradas (chave e valor) de um objeto e imprima no formato: `"chave: valor"`.
people.forEach((person) => {
   Object.entries(person).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
   });
   console.log('------------');
});

// Crie um array de pares `[chave, valor]` do objeto `{ produto: "Caneta", preco: 2.5 }`.
const product = { produto: 'Caneta', preco: 2.5 };
console.log(Object.entries(product));

// Em um objeto de usuários, filtre apenas os que têm `ativo: true` usando `entries` + `filter`.
const validUsers = users.filter((user) => {
   const activeEntry = Object.entries(user).filter(
      ([key, value]) => key === 'active' && value === true
   );
   return activeEntry.length > 0;
});

console.log(validUsers);

// Converta um objeto em um array de objetos do tipo `{ chave, valor }`.
const objArray = Object.entries(personNames).map(([key, value]) => {
   return {
      key: Number(key),
      value,
   };
});

console.log(objArray);

// Inverta as entradas de um objeto simples: `{ nome: "Ana" } → { Ana: "nome" }`.
const simpleObj = { nome: 'Ana' };
const objNameInvert = Object.entries(simpleObj).map(([key, value]) => {
   return {
      [key]: value,
   };
});

console.log(objNameInvert);
