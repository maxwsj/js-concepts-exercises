// Combine dois objetos `{ a: 1 }` e `{ b: 2 }` em um novo.
const objA = { a: 1, c: 1 };
const objB = { b: 2 };
const newObj = Object.assign(objA, objB);
// console.log(newObj);

// Faça uma cópia superficial de um objeto usando `Object.assign`.
const superficialObj = Object.assign({}, objA, objB);
console.log(superficialObj);

// Altere dinamicamente propriedades de um objeto base sem modificá-lo diretamente.
const baseConfig = {
   theme: 'light',
   language: 'pt-BR',
   notifications: true,
};

const newConfig = Object.assign({}, baseConfig, {
   theme: 'dark',
   notifications: false,
});

console.log(newConfig);

// Use `Object.assign` para adicionar propriedades padrão a um objeto incompleto.
const user = {
   name: 'Ana',
};

const defaultProps = {
   age: 18,
   active: true,
   role: 'user',
};

const completeUser = Object.assign({}, user, defaultProps);
console.log(completeUser);

// Mescle configurações de usuário com configurações padrão.
const userSettings = Object.assign({}, user, defaultProps, {
   userConfig: baseConfig,
});
console.log(userSettings);
