import { personNamesWithSpace } from '../dummyData.js';

// Remova os espaços antes e depois da string `" Olá "`.
const greetings = ' Olá ';
console.log(greetings.trim());

// Valide um input de usuário removendo espaços extras.
const userInput = ' Max William ';
if (userInput.trim() === 'Max William') {
   console.log('Valid user');
}

// Conte o número de caracteres de uma string após usar `trim`.
console.log(greetings.trim().length);

// Crie uma função que limpe espaços em volta de cada item em um array de strings.
function nameNormalizer(arr) {
   return arr.map((name) => name.trim());
}

console.log(nameNormalizer(personNamesWithSpace));

// Faça um sistema que não aceite apenas espaços em um input (verificando com `trim`).
function validateInput(input) {
   const trimmed = input.trim();

   if (trimmed === '') {
      return false;
   }

   return true;
}
console.log(validateInput('a '));
