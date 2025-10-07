import { personNames } from '../dummyData.js';

// Converta o texto `"HELLO WORLD"` para minúsculas.
const greetins = 'HELLO WORLD';
console.log(greetins.toLowerCase());

// Normalize um e-mail para minúsculas antes de salvar.
const email = 'TESTE@TESTE.GMAIL.COM';
console.log(email.toLowerCase());

// Converta todas as letras de `"JavaScript"` para minúsculas.
const language = 'JavaScript';
console.log(language.toLowerCase());

// Faça uma busca case insensitive em uma string usando `toLowerCase`.
const text = 'Olá, Mundo!';
const search = 'mundo';
if (text.toLowerCase().includes(search.toLowerCase())) {
   console.log('Encontrou');
}

// Em um array de nomes, transforme todos em minúsculo.
console.log(personNames.map((name) => name.toLowerCase()));
