import { people } from '../dummyData.js';

// Liste todos os valores do objeto `{ nome: "Carlos", idade: 35 }`.
const valuesList = people.map((person) => console.log(Object.values(person)));

// Calcule a soma dos valores numéricos de um objeto `{ a: 10, b: 20, c: 30 }`.
const numbers = { a: 10, b: 20, c: 30 };

const numbersSum = Object.values(numbers).reduce(
   (total, value) => total + value
);
console.log(`TOTAL: ${numbersSum}`);

// Crie um array apenas com os nomes dos alunos a partir de `{ aluno1: "Lucas", aluno2: "Maria" }`.
const students = { aluno1: 'Lucas', aluno2: 'Maria' };

const studentsName = Object.values(students);
console.log(studentsName);

// Conte quantos valores são `true` em um objeto `{ a: true, b: false, c: true }`.
const boolValues = { a: true, b: false, d: true, e: true, f: true };

const totalTruthy = Object.values(boolValues).reduce((total, value) => {
   return value ? total + 1 : total + 0;
});

console.log(totalTruthy);

// Converta todos os valores de um objeto para strings.
console.log(Object.values(numbers).toString());
