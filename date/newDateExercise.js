// Crie uma data representando o momento atual.
const dateNow = new Date();
// console.log(dateNow);

// Crie uma data com valores específicos: `new Date(2025, 6, 29)` (29 de julho de 2025).
const newDate = new Date(2025, 6, 29);
// console.log(newDate);

// Crie uma data a partir de uma string: `"2024-12-31T23:59:59"`.
const newDateFromString = new Date('2024-12-31T23:59:59');
// console.log(`From String: ${newDateFromString}`);

// Calcule a diferença entre duas datas com `getTime()`.
const date1 = new Date('2025-10-07T10:00:00');
const date2 = new Date('2025-03-10T15:30:00');

const diffMs = date2.getTime() - date1.getTime();
const diffSeconds = Math.floor(diffMs / 1000);
const diffMinutes = Math.floor(diffMs / (1000 * 60));
const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

console.log('Diferença em ms:', diffMs);
console.log('Segundos:', diffSeconds);
console.log('Minutos:', diffMinutes);
console.log('Horas:', diffHours);
console.log('Dias:', diffDays);

// Verifique se uma data de vencimento é anterior à data atual.
const dueDate = new Date('2025-12-05T12:00:00');
const now = new Date();

if (dueDate.getTime() < now.getTime()) {
   console.log('A data de vencimento já passou!');
} else {
   console.log('A data de vencimento ainda não chegou.');
}
