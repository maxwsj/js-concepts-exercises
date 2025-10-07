import { people } from '../dummyData.js';

// Verifique se o objeto `{ nome: "João" }` possui a chave `"age"`.
const person = { name: 'João' };
console.log(person.hasOwnProperty('age'));

// Crie uma função que recebe um objeto e uma chave e retorna se ela existe.
function objExists(obj, objKey) {
   return obj.hasOwnProperty(objKey);
}

console.log(objExists(person, 'age'));

// Dado um objeto com herança via `Object.create`, garanta que você está acessando apenas as chaves diretas (não herdadas).
const baseUser = {
   role: 'user',
   active: true,
};

const user = Object.create(baseUser);
user.name = 'Ana';
user.age = 28;

for (let key in user) {
   if (user.hasOwnProperty(key)) {
      console.log(`${key}: ${user[key]}`);
   }
}

// Teste se a chave `"password"` existe em um objeto de login antes de processar.
const newUser = {
   name: 'Teste',
   password: 312313141,
};

if (newUser.hasOwnProperty('password')) console.log('Log-in....');
