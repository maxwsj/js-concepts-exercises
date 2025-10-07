import { cpf, javascript } from '../dummyData.js';

// Pegue os 5 primeiros caracteres de `"JavaScript"`.
console.log(javascript.substring(5));

// Extraia a palavra `"Script"` de `"JavaScript"`.
console.log(javascript.substring(4));

// Pegue os últimos 3 caracteres de uma string.
console.log(javascript.substring(javascript.length - 3));

// Dado um CPF `"12345678900"`, formate para `"123.456.789-00"` usando `substring`.
function formatCPF(cpf) {
   return (
      cpf.substring(0, 3) +
      '.' +
      cpf.substring(3, 6) +
      '.' +
      cpf.substring(6, 9) +
      '-' +
      cpf.substring(9, 11)
   );
}
console.log(formatCPF(cpf));

// Oculte parte de um número de cartão: `slice` para exibir apenas os 4 últimos dígitos.
function cardHidder(card) {
   return card.slice(card.length - 4);
}
console.log(cardHidder(cpf));
