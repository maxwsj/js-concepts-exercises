const now = new Date();
// Pegue o **ano atual** usando `getFullYear()`.
const currentYear = now.getFullYear();
// console.log(`Current Year: ${currentYear}`);

// Pegue o **mês atual** (lembre-se: `getMonth()` retorna de `0` a `11`).
const currentMonth = now.getMonth();
// console.log(`Current Month: ${currentMonth + 1}`);

// Pegue o **dia do mês** de hoje com `getDate()`.
const currentDay = now.getDate();
// console.log(`Current Day: ${currentDay}`);

// Crie uma função que retorna a data atual no formato `"dd/mm/aaaa"`.
function currentDate() {
   const day = String(now.getDate()).padStart(2, '0');
   const month = String(now.getMonth() + 1).padStart(2, '0');
   const year = now.getFullYear();

   return `${day}/${month}/${year}`;
}

// console.log(currentDate());

// Dada uma data de nascimento, retorne apenas o mês e o ano.
function getMonthAndYear(birthDate) {
   const date = new Date(birthDate);
   const month = String(date.getMonth() + 1).padStart(2, '0');
   const year = date.getFullYear();

   return `${month}/${year}`;
}

console.log(getMonthAndYear('1997/04/11'));
