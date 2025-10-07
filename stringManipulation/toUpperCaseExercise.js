import { personNames } from '../dummyData.js';

// Converta o texto `"bom dia"` para maiúsculas.
const goodMorning = 'Bom dia';
// console.log(goodMorning.toUpperCase());

// Transforme um array de palavras em letras maiúsculas (usando `map` e `toUpperCase`).
const personToUpperCase = personNames.map((name) => name.toUpperCase());
// console.log(personToUpperCase);

// Dado um nome de usuário, normalize ele para maiúsculas antes de comparar.
const usersUpper = ['ALICE', 'BOB', 'CAROL'];
const usersLower = ['alice', 'bob', 'carol'];

const normalizedUpper = usersLower.map((name) => name.toUpperCase());

console.log(normalizedUpper.every((name, index) => name === usersUpper[index]));

// Deixe a string `"javascript"` em letras maiúsculas.
const language = 'javascript';
console.log(language.toUpperCase());

// Converta todas as letras de uma frase para maiúsculas e conte os caracteres.
console.log(goodMorning.toUpperCase().length);
