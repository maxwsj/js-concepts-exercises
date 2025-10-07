import { people } from '../dummyData.js';

// Liste todas as chaves do objeto `{ nome: "Ana", idade: 28 }`.
const allKeys = people.map((person) => Object.keys(person));

console.log(allKeys);

// Dado um objeto de configurações, exiba todas as propriedades.
const config = {
   theme: 'dark',
   language: 'pt-BR',
   notifications: true,
   version: '1.0.0',
};

console.log(Object.keys(config));

// Crie uma função que retorne as chaves de qualquer objeto.
function keysLogger(obj) {
   return console.log(Object.keys(obj));
}

keysLogger(config);

// Conte quantas propriedades existem em um objeto.
console.log(Object.keys(config).length);

// Dado um objeto com várias propriedades, verifique se uma determinada chave está presente usando `includes` com `Object.keys()`.
function propertyChecker(obj) {
   return Object.keys(obj).includes('teste');
}

console.log(propertyChecker(config));
