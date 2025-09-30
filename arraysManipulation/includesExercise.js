// 1. Verifique se o número 10 está no array.

// console.log(randomNumbers.includes(10));

// 2. Veja se a palavra "JavaScript" está presente em um array de tecnologias.

const isJavaScript = technologies.some((tech) => {
   return tech.name.includes('JavaScript');
});

// console.log(isJavaScript);

// 3. Cheque se o nome "Maria" existe no array de nomes.
const people = [
   { name: 'Lucas', age: 25 },
   { name: 'Marina', age: 30 },
   { name: 'Felipe', age: 22 },
   { name: 'Zenifer', age: 22 },
   { name: 'Ana', age: 28 },
   { name: 'Roberto', age: 35 },
   { name: 'Camila', age: 27 },
   { name: 'Jessica', age: 27 },
   { name: 'Diego', age: 31 },
   { name: 'Isabela', age: 24 },
   { name: 'Rafael', age: 26 },
   { name: undefined, age: 26 },
   { name: 'Maria', age: 26 },
];

function nameChecker(people) {
   return people.some((person) => {
      if (!person.name) return false;
      return person.name.includes('Maria');
   });
}

// console.log(nameChecker(people));

// 4. Veja se o valor `undefined` aparece no array.
function undefinedChecker(data) {
   return data.some((item) =>
      Object.values(item).some((value) => value === undefined)
   );
}

// console.log(undefinedChecker(people));

// 5. Confirme se um array de cores contém "blue".
const colors = [
   'red',
   'blue',
   'green',
   'yellow',
   'orange',
   'purple',
   'pink',
   'brown',
   'black',
   'white',
   'gray',
   'cyan',
   'magenta',
   'lime',
   'beige',
];

console.log(colors.includes('blue'));
