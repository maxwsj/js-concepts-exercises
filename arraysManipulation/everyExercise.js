// 1. Verifique se todos os números do array são positivos.
const isPositive = (arr) => arr > 0;

// console.log(randomNumbers.every(isPositive));

// 2. Veja se todos os nomes começam com letra maiúscula.
const isFirstLetterUpperCase = (person) => {
   if (!person.name) return false;
   return person.name[0] === person.name[0].toUpperCase();
};

// console.log(people.every(isFirstLetterUpperCase));

// 3. Confirme se todos os objetos em um array têm a propriedade `ativo: true`.

const isUserActive = (user) => user.active === true;

// console.log(users.every(isUserActive));

// 4. Cheque se todas as idades são maiores ou iguais a 18.
const isUserAgeHigherThan18 = (user) => user.age >= 18;

// console.log(people.every(isUserAgeHigherThan18));

// 5. Veja se todos os preços estão abaixo de R$50.

function isBelow50(data) {
   return data.price < 50;
}

console.log(dummyData.every(isBelow50));
