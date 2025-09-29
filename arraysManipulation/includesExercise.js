// 1. Verifique se o número 10 está no array.
const randomNumbers = [10, 7, 88, 13, 56, 91, 24, 63, 5, 77];

// console.log(randomNumbers.includes(10));

// 2. Veja se a palavra "JavaScript" está presente em um array de tecnologias.
const technologies = [
   { name: 'JavaScript', year: 1995 },
   { name: 'Python', year: 1991 },
   { name: 'Java', year: 1995 },
   { name: 'C', year: 1972 },
   { name: 'C++', year: 1985 },
   { name: 'C#', year: 2000 },
   { name: 'Ruby', year: 1995 },
   { name: 'PHP', year: 1995 },
   { name: 'Go', year: 2009 },
   { name: 'Rust', year: 2010 },
   { name: 'TypeScript', year: 2012 },
   { name: 'Kotlin', year: 2011 },
   { name: 'Swift', year: 2014 },
   { name: 'HTML', year: 1993 },
   { name: 'CSS', year: 1996 },
   { name: 'React', year: 2013 },
   { name: 'Angular', year: 2010 },
   { name: 'Vue.js', year: 2014 },
   { name: 'Node.js', year: 2009 },
];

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
