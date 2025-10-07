import { javascript, email, cpf } from '../dummyData.js';

// Verifique se a palavra `"Java"` existe em `"JavaScript"`.
console.log(javascript.includes('Java'));

// Cheque se `"@gmail.com"` existe no e-mail de um usuário.
console.log(email.includes('@gmail.com'));

// Em um texto, veja se contém a palavra `"erro"`.
function errorChecker(value) {
   return value.includes('erro');
}

console.log(errorChecker(cpf));

// Confirme se uma senha contém pelo menos um caractere especial, tipo `"@"`.
function passwordChecker(pass) {
   return pass.includes('@');
}

console.log(passwordChecker(email));
